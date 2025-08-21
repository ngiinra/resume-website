import { useCardGalleryData } from "../context/useCardGallery";
import {
  useCardsSection,
  type CardState,
  type PositionStyleMap,
} from "../hooks/useCardsSection";
import useIsMobileView from "../hooks/useIsMobileView";
import useObsserver from "../hooks/useObserver";
import LatestProjectCard from "./home/LatestProject";

function CardsView({
  initialCards,
  positionStyles,
}: {
  initialCards: CardState[];
  positionStyles: PositionStyleMap;
}) {
  const { cards, rotateCards } = useCardsSection(initialCards);
  const { isVisible, ref } = useObsserver();
  const { cardsData } = useCardGalleryData();
  const isMobile = useIsMobileView();
  return (
    <div
      className={`flex flex-wrap gap-2 items-center justify-center md:relative w-full md:h-[80vh] md:flex md:items-center md:justify-center duration-700 transition-all ${
        isVisible ? "translate-0 opacity-100" : "translate-y-40 opacity-0"
      }`}
      ref={ref}
    >
      {cards.map((card, index) => {
        const style = positionStyles[card.position];
        const data = cardsData[index];
        if (!data) return null;
        return (
          <div
            key={card.id}
            className="md:absolute transition-all duration-500 cursor-pointer"
            style={
              isMobile
                ? {}
                : {
                    top: style.top,
                    left: style.left,
                    zIndex: style.zIndex,
                    transform: `translate(-50%, -50%) scale(${style.scale})`,
                  }
            }
            onClick={() => rotateCards(card.id)}
          >
            <LatestProjectCard
              width={cardsData[index].width}
              img={cardsData[index].img}
              title={cardsData[index].title}
              desc={cardsData[index].desc}
              page={cardsData[index].page}
            />
          </div>
        );
      })}
    </div>
  );
}

export default CardsView;
