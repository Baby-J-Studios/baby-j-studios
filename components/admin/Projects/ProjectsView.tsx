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
        return [...matchingProjects].sort((a, b) => {
            if (sort === "name") {
                return a.name.localeCompare(b.name);
            }
            if (sort === "client") {
                return a.client.localeCompare(b.client);
            }
            if (sort === "progress") {
                return a.progress - b.progress;
            }
            if (sort === "dueDate") {
                return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
            }
            if (sort === "status") {
                return a.status.localeCompare(b.status);
            }
            return 0;
        });
    }, [projects, search, status, sort]);
    
    return (
        <div>
            <ProjectsToolbar search={search} setSearch={setSearch} status={status} setStatus={setStatus} sort={sort} setSort={setSort} />
			<ProjectsTable projects={filteredProjects} />
        </div>
    )
}