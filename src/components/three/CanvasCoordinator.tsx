"use client";

import React, { createContext, useCallback, useContext, useState } from "react";

interface ActiveCanvasContextValue {
  activeId: string;
  setSectionVisible: (id: string, visible: boolean) => void;
}

const ActiveCanvasContext = createContext<ActiveCanvasContextValue>({
  activeId: "hero",
  setSectionVisible: () => {},
});

const PRIORITY_ORDER = ["hero", "product", "ingredients"] as const;

export function ActiveCanvasProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [visibleMap, setVisibleMap] = useState<Record<string, boolean>>({
    hero: false,
    product: false,
    ingredients: false,
  });

  const setSectionVisible = useCallback((id: string, visible: boolean) => {
    setVisibleMap((prev) => {
      if (prev[id] === visible) return prev;
      return { ...prev, [id]: visible };
    });
  }, []);

  const activeId =
    PRIORITY_ORDER.find((key) => visibleMap[key]) ?? "none";

  return (
    <ActiveCanvasContext.Provider value={{ activeId, setSectionVisible }}>
      {children}
    </ActiveCanvasContext.Provider>
  );
}

export function useActiveCanvas(id: string) {
  const { activeId, setSectionVisible } = useContext(ActiveCanvasContext);
  return {
    isActiveCanvas: activeId === id,
    setSectionVisible,
  };
}
