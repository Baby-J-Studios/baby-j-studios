import { clients, commissions, invoices, projects, services } from "./reports-data";

export const dateRanges = ["Last Month", "Last 3 Months", "Last 6 Months", "This Year", "All Time"] as const;
export type DateRange = (typeof dateRanges)[number];
type Period = { start: string | null; end: string };
type DatedValue = { date: string; value: number };

export const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
export const preciseCurrency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", year: "numeric", timeZone: "UTC" });

function monthStart(year: number, month: number) {
	return new Date(Date.UTC(year, month, 1)).toISOString().slice(0, 10);
}

function periodFor(range: DateRange, today: string): Period {
	const year = Number(today.slice(0, 4));
	const month = Number(today.slice(5, 7)) - 1;
	if (range === "All Time") return { start: null, end: today };
	if (range === "This Year") return { start: monthStart(year, 0), end: today };
	if (range === "Last Month") {
		return { start: monthStart(year, month - 1), end: new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10) };
	}
	return { start: monthStart(year, month - (range === "Last 3 Months" ? 2 : 5)), end: today };
}

function inPeriod(date: string, period: Period) {
	return (!period.start || date >= period.start) && date <= period.end;
}

function monthlyTotals(items: readonly DatedValue[]) {
	const months = new Map<string, number>();
	for (const item of items) {
		const month = item.date.slice(0, 7);
		months.set(month, (months.get(month) ?? 0) + item.value);
	}
	return Array.from(months).sort(([a], [b]) => a.localeCompare(b)).map(([month, value]) => ({
		label: monthFormat.format(new Date(`${month}-01T00:00:00Z`)),
		value,
	}));
}

function total(items: readonly { amount: number }[]) {
	return items.reduce((sum, item) => sum + item.amount, 0);
}

function percentChange(current: number, previous: number) {
	if (previous === 0) return undefined;
	const change = Math.round(((current - previous) / previous) * 100);
	return `${change > 0 ? "+" : ""}${change}%`;
}

export function calculateReports(range: DateRange, today: string) {
	const period = periodFor(range, today);
	const filteredInvoices = invoices.filter((invoice) => inPeriod(invoice.date, period));
	const paidInvoices = filteredInvoices.filter((invoice) => invoice.status === "Paid");
	const filteredProjects = projects.filter((project) => inPeriod(project.date, period));
	const filteredClients = clients.filter((client) => inPeriod(client.date, period));
	const filteredCommissions = commissions.filter((commission) => inPeriod(commission.date, period));
	const revenue = total(paidInvoices);
	const commissionTotal = total(filteredCommissions);

	const serviceData = services.map((service) => {
		const value = total(paidInvoices.filter((invoice) => invoice.service === service.label));
		return { ...service, value, detail: `${revenue ? Math.round((value / revenue) * 100) : 0}%` };
	});

	const revenueByClient = clients.flatMap((client) => {
		const clientInvoices = filteredInvoices.filter((invoice) => invoice.client === client.name);
		if (!clientInvoices.length) return [];
		return [{
			name: client.name,
			shortName: client.shortName,
			invoices: clientInvoices.length,
			revenue: total(clientInvoices.filter((invoice) => invoice.status === "Paid")),
		}];
	});

	const statusData = [
		{ label: "Active", fill: "var(--chart-1)" },
		{ label: "Completed", fill: "var(--chart-2)" },
		{ label: "Planning", fill: "var(--chart-3)" },
	].map((status) => {
		const value = filteredProjects.filter((project) => project.status === status.label).length;
		return { ...status, value, detail: String(value) };
	});

	const clientMonths = [...new Set(filteredClients.map((client) => client.date.slice(0, 7)))].sort();
	const clientGrowth = clientMonths.map((month) => ({
		label: monthFormat.format(new Date(`${month}-01T00:00:00Z`)),
		value: clients.filter((client) => client.date.slice(0, 7) <= month && client.date <= period.end).length,
	}));

	let revenueComparison: string | undefined;
	let projectComparison: string | undefined;
	let clientComparison: string | undefined;
	if (range === "Last Month" && period.start && period.start >= "2026-11-01" && period.end <= "2026-12-31") {
		const year = Number(period.start.slice(0, 4));
		const month = Number(period.start.slice(5, 7)) - 1;
		const previous = { start: monthStart(year, month - 1), end: new Date(Date.UTC(year, month, 0)).toISOString().slice(0, 10) };
		const previousRevenue = total(invoices.filter((invoice) => invoice.status === "Paid" && inPeriod(invoice.date, previous)));
		const previousProjects = projects.filter((project) => inPeriod(project.date, previous)).length;
		const previousClients = clients.filter((client) => inPeriod(client.date, previous)).length;
		revenueComparison = percentChange(revenue, previousRevenue);
		const projectChange = filteredProjects.length - previousProjects;
		projectComparison = `${projectChange > 0 ? "+" : ""}${projectChange}`;
		clientComparison = percentChange(filteredClients.length, previousClients);
	}

	return {
		revenue,
		outstanding: total(filteredInvoices.filter((invoice) => invoice.status !== "Paid")),
		averageInvoice: filteredInvoices.length ? total(filteredInvoices) / filteredInvoices.length : 0,
		revenueTrend: monthlyTotals(paidInvoices.map((invoice) => ({ date: invoice.date, value: invoice.amount }))),
		serviceData,
		revenueByClient,
		projects: filteredProjects,
		statusData,
		projectTrend: monthlyTotals(filteredProjects.map((project) => ({ date: project.date, value: 1 }))),
		clients: filteredClients,
		clientGrowth,
		commissions: filteredCommissions,
		commissionTotal,
		paidCommissions: total(filteredCommissions.filter((commission) => commission.status === "Paid")),
		pendingCommissions: total(filteredCommissions.filter((commission) => commission.status === "Pending")),
		commissionTrend: monthlyTotals(filteredCommissions.map((commission) => ({ date: commission.date, value: commission.amount }))),
		revenueComparison,
		projectComparison,
		clientComparison,
	};
}

export type ReportData = ReturnType<typeof calculateReports>;
