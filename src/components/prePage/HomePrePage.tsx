import { useEffect } from "react";
import { useOverlay } from "../../context/OverlayContext";
import Overlay from "../overlay";
import CardGalleryProvider from "../../context/useCardGallery";
import Intro from "../home/Intro";
import Skills from "../home/Skills";
import LatestProjects from "../home/LatestProjects";
import WorkHistory from "../home/WorkHistory";

function HomePrePage() {
  const { showOverlay, handleNavigation } = useOverlay();
  useEffect(() => {
    const loadData = async () => await new Promise((r) => setTimeout(r, 50));
    handleNavigation(loadData);
  }, []);
  return (
    <div className="min-h-screen p-5 lg:p-0">
      <Overlay showOverlay={showOverlay} />
      {!showOverlay && (
        <CardGalleryProvider>
          <Intro />
          <Skills />
          <LatestProjects />
          <WorkHistory />
        </CardGalleryProvider>
      )}
    </div>
  );
}

export default HomePrePage;
