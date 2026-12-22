"use client";
import { useState, useMemo } from "react";
import ProjectsToolbar from "@/components/admin/Projects/ProjectsToolbar";
import ProjectsTable from "@/components/admin/Projects/ProjectsTable";
import { Project } from "@/components/admin/Projects/projects-data";

type ProjectsViewProps = {
	projects: Project[];
};



export default function ProjectsView({ projects }: ProjectsViewProps){
    
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<"Completed" | "In Progress" | "Pending" | "All">("All");
    const [sort, setSort] = useState<"name" | "client" | "progress" | "dueDate" | "status">("dueDate");

    const filteredProjects = useMemo(() => {
        const normalizedSearch = search.toLowerCase();
        let matchingProjects = projects
        if (normalizedSearch) {
            matchingProjects = matchingProjects.filter(project =>
                project.name.toLowerCase().includes(normalizedSearch)
            );
        }
        if (status !== "All") {
            matchingProjects = matchingProjects.filter(project => project.status === status);
        }
        return matchingProjects;
    }, [projects, search, status]);
    
    return (
        <div>
            <ProjectsToolbar search={search} setSearch={setSearch} status={status} setStatus={setStatus} sort={sort} setSort={setSort} />
			<ProjectsTable projects={filteredProjects} />
        </div>
    )
}