import CardGalleryProvider from "../../context/useCardGallery";
import Overlay from "../overlay";
import Project from "../project/Project";
import ProjectGallery from "../project/ProjectGallery";
import useProjectPage from "../project/useProjectPage";

export default function ProjectPrePage() {
  const { showOverlay, project, err } = useProjectPage();
  if (err) return <div>خطا در برقراری ارتباط با سرور.</div>;
  return (
    <div className="min-h-screen">
      <Overlay showOverlay={showOverlay} />
      {!showOverlay && project && (
        <div>
          <CardGalleryProvider>
            <Project projectData={project} />
            <ProjectGallery projectData={project} />
          </CardGalleryProvider>
        </div>
      )}
    </div>
  );
}
