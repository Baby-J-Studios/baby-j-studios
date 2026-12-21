import type { ClientRecord } from "../clients-data";

export default function ClientInvoicesPanel({ client }: { client: ClientRecord }) {
	return (
		<section className="rounded-xl border bg-card p-4">
			<h2 className="font-semibold">Invoices</h2>
			{client.invoices.length > 0 ? (
				<div className="mt-4 overflow-x-auto">
					<table className="w-full text-left text-sm">
						<thead className="text-muted-foreground">
							<tr>
								<th className="py-2 pr-4 font-medium">Invoice</th>
								<th className="py-2 pr-4 font-medium">Description</th>
								<th className="py-2 pr-4 font-medium">Due</th>
								<th className="py-2 pr-4 font-medium">Status</th>
								<th className="py-2 text-right font-medium">Amount</th>
							</tr>
						</thead>
						<tbody className="divide-y">
							{client.invoices.map((invoice) => (
								<tr key={invoice.number}>
									<td className="py-3 pr-4 font-medium">{invoice.number}</td>
									<td className="py-3 pr-4">{invoice.title}</td>
									<td className="py-3 pr-4">{invoice.dueDate}</td>
									<td className="py-3 pr-4">{invoice.status}</td>
									<td className="py-3 text-right tabular-nums">
										${invoice.amount.toLocaleString()}
									</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			) : (
				<p className="mt-3 text-sm text-muted-foreground">
					No invoices have been recorded for this client.
				</p>
			)}
		</section>
	);
}
