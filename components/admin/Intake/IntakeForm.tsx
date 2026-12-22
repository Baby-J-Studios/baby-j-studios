"use client";
import { leads } from "@/components/admin/Leads/leads-data";
import GoogleFormCard from "./GoogleFormCard";
import RecentSubmissions from "./RecentSubmissions";

type IntakeFormProps = {
	setActiveTab: (tab: string) => void;
};

export default function IntakeForm({ setActiveTab }: IntakeFormProps) {
	const leadsInDiscovery = leads.filter(lead => lead.status === "Discovery");
    // TODO: eventually make this a dynamic link based on what is in settings 
    const googleFormUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeUPKL_ECyGqsxTSVCEVjLY8lwBgA9o8W38SYf_Ti2wbrqVsg/viewform?usp=header";
	

	return (
		<div className="flex flex-row gap-3">
            <GoogleFormCard
                url={googleFormUrl}
                leadsInDiscovery={leadsInDiscovery}
            />
            <RecentSubmissions setActiveTab={setActiveTab} />
        </div>
	);
}