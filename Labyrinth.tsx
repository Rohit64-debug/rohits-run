"use client";

import { useEffect, useRef } from "react";
import { mountGame } from "./game";

export default function Labyrinth() {
  const container = useRef<HTMLDivElement>(null);
  useEffect(() => mountGame(container.current!), []);
  return <div ref={container} />;
}
