import React, { createContext, useContext, useState, ReactNode } from 'react';

type UnitContextType = {
  selectedUnit: string;
  setSelectedUnit: (unit: string) => void;
};

const UnitContext = createContext<UnitContextType | undefined>(undefined);

export const UnitProvider = ({ children }: { children: ReactNode }) => {
  const [selectedUnit, setSelectedUnit] = useState("all");

  return (
    <UnitContext.Provider value={{ selectedUnit, setSelectedUnit }}>
      {children}
    </UnitContext.Provider>
  );
};

export const useUnit = () => {
  const context = useContext(UnitContext);
  if (!context) throw new Error("useUnit must be used within a UnitProvider");
  return context;
};