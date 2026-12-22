"use client";
import { leads } from "@/components/admin/Leads/leads-data";
import GoogleFormCard from "./GoogleFormCard";

export default function IntakeForm() {
	const leadsInDiscovery = leads.filter(lead => lead.status === "Discovery");
    const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeUPKL_ECyGqsxTSVCEVjLY8lwBgA9o8W38SYf_Ti2wbrqVsg/viewform?usp=header";
	

	return (
		<div className="flex flex-row gap-3">
            <GoogleFormCard
                url={googleFormUrl}
                leadsInDiscovery={leadsInDiscovery}
            />
        </div>
	);
}