import { OverlayProvider } from "../context/OverlayContext";
import ProjectPrePage from "../components/prePage/ProjectPrePage";

function ProjectPage() {
  return (
    <div>
      <OverlayProvider>
        <ProjectPrePage />
      </OverlayProvider>
    </div>
  );
}

export default ProjectPage;
