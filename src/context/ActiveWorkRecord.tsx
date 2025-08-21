import React, { createContext, useContext, useState } from "react";

type WorkRecordContextType = {
  activeCont: number;
  setActiveCont: React.Dispatch<React.SetStateAction<number>>;
};

const WorkRecordContext = createContext<WorkRecordContextType | null>(null);

export default function WorkRecordContextProveider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeCont, setActiveCont] = useState(1);
  return (
    <WorkRecordContext.Provider value={{ activeCont, setActiveCont }}>
      {children}
    </WorkRecordContext.Provider>
  );
}

export function useWorkRecordContext() {
  const context = useContext(WorkRecordContext);
  if (!context) {
    throw new Error(
      "useWorkRecordContext must be used within a WorkRecordContextProvider"
    );
  }
  return context;
}
