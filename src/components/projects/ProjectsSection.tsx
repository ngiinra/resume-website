import useProjectsSection from "./useProjectsSection";
import type { ProjectType } from "./ProjectType";
import ProjectItemInSection from "../project/ProjectItemInSection";

function ProjectsSection({
  activeMenu,
  projects,
}: {
  activeMenu: string;
  projects: ProjectType[];
}) {
  const { content } = useProjectsSection(activeMenu, projects);
  return (
    <div className="flex flex-wrap m-auto overflow-hidden gap-1 p-4">
      {content.map((card) => (
        <ProjectItemInSection
          id={card.id}
          key={card.id}
          img={card.img}
          desc={card.desc}
          tags={card.tags}
        />
      ))}
    </div>
  );
}

export default ProjectsSection;
