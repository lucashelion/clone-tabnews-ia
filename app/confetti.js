"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carregado sob demanda: fica fora do bundle inicial e nem é baixado
// quando o usuário prefere movimento reduzido.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;

    function updateSize() {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    }

    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });
    return () => window.removeEventListener("resize", updateSize);
  }, [done]);

  if (!size || done) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={300}
      recycle={false}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2 }}
    />
  );
}
