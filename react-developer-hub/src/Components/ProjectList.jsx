import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";

export default function ProjectList(){
    return(
        <div className="flex flex-row place-content-center gap-x-15">
            {(projects.map(project =>
                <ProjectCard key={project.id}
                title={project.title}
                technology={project.technology}
                completed={project.completed}/>
            ))}
        </div>
    )
}