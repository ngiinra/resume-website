import { createContext, useContext, useState } from "react";

const OverlayContext = createContext<any>(null);

export function OverlayProvider({ children }: { children: React.ReactNode }) {
  const [showOverlay, setShowOverlay] = useState(false);

  const handleNavigation = async (loadData: () => Promise<any>) => {
    setShowOverlay(true);
    try {
      await loadData();
      await new Promise((r) => setTimeout(r, 1000));
    } finally {
      setShowOverlay(false);
    }
  };

  return (
    <OverlayContext.Provider value={{ showOverlay, handleNavigation }}>
      {children}
    </OverlayContext.Provider>
  );
}

export const useOverlay = () => {
  const context = useContext(OverlayContext);
  if (context) return context;
  else throw Error("useOverlay must be used within a OverlayProvider");
};
