import { createContext, useContext, useState } from "react";
type CardGalleryContextType = {
  cardsData: any[]; // or a more specific type like CardData[]
  setCardsData: React.Dispatch<React.SetStateAction<any[]>>;
};

const CardGalleryContext = createContext<CardGalleryContextType | undefined>(
  undefined
);

export default function CardGalleryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cardsData, setCardsData] = useState<any[]>([]);
  return (
    <CardGalleryContext.Provider value={{ cardsData, setCardsData }}>
      {children}
    </CardGalleryContext.Provider>
  );
}

export function useCardGalleryData() {
  const context = useContext(CardGalleryContext);
  if (!context) {
    throw new Error(
      "useCardGalleryData must be used within a CardGalleryProvider"
    );
  }
  return context;
}
