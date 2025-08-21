import { Link } from "react-router-dom";
import type { CardState } from "../../hooks/useCardsSection";
import CardsView from "../CardsView";
import { useCardGalleryData } from "../../context/useCardGallery";
import { useEffect } from "react";
import axios from "axios";

const initialCards: CardState[] = [
  { id: "card1", position: "left", src: "pics/Rick_Sanchez.webp" },
  { id: "card2", position: "center", src: "pics/job.jpg" },
  { id: "card3", position: "right", src: "pics/cube.jpg" },
];

const positionStyles = {
  center: { top: "50%", left: "50%", zIndex: 20, scale: 1 },
  left: { top: "50%", left: "30%", zIndex: 10, scale: 0.85 },
  right: { top: "50%", left: "70%", zIndex: 10, scale: 0.85 },
};

export default function LatestProjects() {
  const { setCardsData } = useCardGalleryData();
  useEffect(() => {
    const getData = async () => {
      const { data } = await axios.get("http://localhost:5000/projects");
      const projects = await data.slice(-3);
      setCardsData(projects);
    };
    getData();
  }, []);

  return (
    <div className="w-full mx-auto min-h-screen max-w-7xl text-[var(--bg-text)] overflow-hidden p-1 bg-[url('pics/bg2.svg')] bg-cover bg-no-repeat rounded-lg ">
      <h1 className="font-khodkar text-5xl mb-5 pb-2 text-right w-full max-w-5xl mx-auto py-3">
        آخرین پروژه ها:
      </h1>
      <CardsView initialCards={initialCards} positionStyles={positionStyles} />
      <Link
        className="text-center w-full m-auto block text-stone-500 transition-all duration-200 hover:text-blue-800 hover:scale-110"
        to="/projects"
      >
        مشاهده همه پروژه ها ←
      </Link>
    </div>
  );
}
