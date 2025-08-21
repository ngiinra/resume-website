import { useEffect, useState } from "react";
import type { ProjectType } from "./ProjectType";

export default function useProjectsSection(
  activeMenu: string,
  projects: ProjectType[]
) {
  const [content, setContent] = useState<Array<ProjectType>>(projects);

  useEffect(() => {
    if (activeMenu === "همه") {
      setContent(projects);
    } else {
      setContent(projects.filter((proj) => proj.cat === activeMenu));
    }
  }, [activeMenu, projects]);

  return { content };
}
