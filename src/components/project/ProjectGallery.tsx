import CardsView from "../CardsView";
import type { CardState } from "../../hooks/useCardsSection";
import { useCardGalleryData } from "../../context/useCardGallery";
import { useEffect } from "react";
import type { ProjectType } from "../projects/ProjectType";

type ProjectCard = {
  id: string;
  img: string;
  width: string;
  title: string;
  desc: string;
  page: string;
};

const initialCards: CardState[] = [
  { id: "card1", position: "left", src: "/pics/Rick_Sanchez.webp" },
  { id: "card2", position: "center", src: "/pics/job.jpg" },
  { id: "card3", position: "right", src: "/pics/cube.jpg" },
];

const positionStyles = {
  center: { top: "50%", left: "50%", zIndex: 20, scale: 1 },
  left: { top: "50%", left: "35%", zIndex: 10, scale: 0.8 },
  right: { top: "50%", left: "75%", zIndex: 10, scale: 0.8 },
};

function ProjectGallery({ projectData }: { projectData: ProjectType }) {
  const { setCardsData } = useCardGalleryData();
  useEffect(() => {
    const cards: ProjectCard[] = projectData.gallery.map(
      (img: string, index: number) => ({
        id: index.toString(),
        img,
        width: "",
        title: "",
        desc: "",
        page: "",
      })
    );
    setCardsData(cards);
  }, [projectData]);

  return (
    <div className="w-full mx-auto min-h-screen max-w-7xl text-[var(--bg-text)] overflow-hidden p-1 bg-[url('pics/bg2.svg')] bg-cover bg-no-repeat rounded-lg mt-5">
      <h1 className="font-khodkar text-5xl mb-5 pb-2 text-right w-full py-3">
        گالری
      </h1>
      <CardsView initialCards={initialCards} positionStyles={positionStyles} />
    </div>
  );
}

export default ProjectGallery;
