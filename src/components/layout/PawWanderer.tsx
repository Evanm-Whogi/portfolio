"use client";

import { useEffect, useState } from "react";

type Print = { id: number; x: number; y: number; deg: number };

const STEP_MS = 400;
const STRIDE = 42;
const MAX_PRINTS = 14; // older prints fade out over MAX_PRINTS * STEP_MS

// One set of paw prints wandering randomly around the screen, wrapping at the edges.
export default function PawWanderer() {
    const [prints, setPrints] = useState<Print[]>([]);

    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        let x = Math.random() * window.innerWidth;
        let y = Math.random() * window.innerHeight;
        let heading = Math.random() * Math.PI * 2;
        let id = 0;
        const timer = setInterval(() => {
            heading += (Math.random() - 0.5) * 0.7; // gentle random turns
            const w = window.innerWidth, h = window.innerHeight;
            x = (((x + Math.cos(heading) * STRIDE) % w) + w) % w;
            y = (((y + Math.sin(heading) * STRIDE) % h) + h) % h;
            // left/right feet sit either side of the walking line
            const side = id % 2 ? 9 : -9;
            const print = {
                id: id++,
                x: x - Math.sin(heading) * side,
                y: y + Math.cos(heading) * side,
                deg: (heading * 180) / Math.PI + 90, // paw svg's toes point up
            };
            setPrints((p) => [...p.slice(1 - MAX_PRINTS), print]);
        }, STEP_MS);
        return () => clearInterval(timer);
    }, []);

    return prints.map((p) => (
        <svg
            key={p.id}
            viewBox="0 0 24 24"
            className="paw-print absolute size-8"
            style={{ left: p.x - 16, top: p.y - 16, rotate: `${p.deg}deg`, animationDuration: `${MAX_PRINTS * STEP_MS}ms` }}
        >
            <ellipse cx="12" cy="16" rx="5" ry="4.5" />
            <ellipse cx="5" cy="9" rx="1.6" ry="2.6" />
            <ellipse cx="8.5" cy="5.5" rx="1.6" ry="2.6" />
            <ellipse cx="12" cy="4.5" rx="1.6" ry="2.6" />
            <ellipse cx="15.5" cy="5.5" rx="1.6" ry="2.6" />
            <ellipse cx="19" cy="9" rx="1.6" ry="2.6" />
        </svg>
    ));
}
