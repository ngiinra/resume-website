import ProjectsPrePage from "../components/prePage/ProjectsPrePage";
import { OverlayProvider } from "../context/OverlayContext";

function Projects() {
  return (
    <OverlayProvider>
      <ProjectsPrePage />
    </OverlayProvider>
  );
}
export default Projects;
