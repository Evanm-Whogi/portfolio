"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import PawWanderer from "./PawWanderer";
import { useBackdropSettings } from "./backdropSettings";

type Crumb = { delay: number; x: number; up: number; cx: number; cy: number };
type Visit = { style: CSSProperties; dx: number; snack: string | null; crumbs: Crumb[] };

const SNACKS = ["🍕", "🍪", "🍩", "🍎", "🌽", "🍟"];
const START: Visit = { style: { bottom: 0, right: 24 }, dx: 0, snack: null, crumbs: [] };

// Bite times within the 16s loop: the nibble dips at 69/73/77/81%, then the final-bite burst at 83%.
const BITES_MS = [11040, 11680, 12320, 12960, 13280];

// Minecraft-style eating particles: each crumb is a small random square of the snack emoji
// thrown up and out, then falling back. cx/cy pick which part of the emoji it shows.
function makeCrumbs(): Crumb[] {
    return BITES_MS.flatMap((delay, i) =>
        Array.from({ length: i === BITES_MS.length - 1 ? 9 : 4 }, () => ({
            delay,
            x: (Math.random() - 0.5) * 120,
            up: 18 + Math.random() * 30,
            cx: 3 + Math.random() * 14,
            cy: 3 + Math.random() * 14,
        })),
    );
}

// Where the raccoon peeks from. The image's bottom (its chin) always sits on the screen edge:
// side spots rotate the wrapper around its bottom corner so that edge lies along the left/right of the screen.
// dx is the hop along that edge (in the wrapper's own, possibly rotated, x axis) towards the snack.
function randomVisit(): Visit {
    const topPct = 20 + Math.random() * 50;
    const top = `${topPct}%`;
    const down = topPct < 45;
    const snack = Math.random() < 0.35 ? SNACKS[Math.floor(Math.random() * SNACKS.length)] : null;
    const hop = 140 + Math.random() * 140;
    // shortcut: hop is capped by rough screen fractions, so on very small screens the snack can sit partly off-screen.
    const across = Math.max(0, Math.min(hop, window.innerWidth - 220));
    const along = Math.min(hop, window.innerHeight * 0.2);
    const dx = (n: number) => (snack ? n : 0);
    const base = { snack, crumbs: snack ? makeCrumbs() : [] };
    switch (Math.floor(Math.random() * 4)) {
        case 0: return { ...base, dx: dx(across), style: { bottom: 0, left: 24 } };
        // rotate(90deg): local +x points down the screen
        case 1: return { ...base, dx: dx(down ? along : -along), style: { left: 0, top, transformOrigin: "bottom left", transform: "rotate(90deg)" } };
        // rotate(-90deg): local +x points up the screen
        case 2: return { ...base, dx: dx(down ? -along : along), style: { right: 0, top, transformOrigin: "bottom right", transform: "rotate(-90deg)" } };
        default: return { ...base, dx: dx(-across), style: { bottom: 0, right: 24 } };
    }
}

// Decorative only: drifting paw-print trail + a raccoon that peeks in from a random screen edge,
// sometimes hopping over to eat a snack. Clicking it startles it ("!!") and it runs off.
export default function RaccoonBackdrop() {
    const [visit, setVisit] = useState<Visit>(START);
    const [cycle, setCycle] = useState(0);
    const [scared, setScared] = useState<{ x: number; y: number } | null>(null);
    const { paws, raccoon } = useBackdropSettings();

    return (
        <>
            <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
                {paws === "wander" ? [0, 1, 2].map((i) => <PawWanderer key={i} />) : <div className="paw-trail absolute -inset-[400px]" />}
            </div>
            {/* Own layer above page content (below the z-40 navbar) so the raccoon can be clicked */}
            {raccoon && <div aria-hidden className="pointer-events-none fixed inset-0 z-30 overflow-hidden motion-reduce:hidden">
                {/* key: a fresh element (and so fresh animations) per visit. Chrome runs the transform animation on the
                    compositor with the --dx it started with, so updating --dx under a running animation sends him to the old snack. */}
                <div key={cycle} className="absolute" style={visit.style}>
                    <Image
                        src="/images/raccoon-peek.webp"
                        alt=""
                        width={331}
                        height={163}
                        draggable={false}
                        style={{ "--dx": `${visit.dx}px`, "--dir": Math.sign(visit.dx) } as CSSProperties}
                        onClick={(e) => {
                            if (scared) return;
                            // Start the flee (and place the "!!") from the raccoon's current mid-animation position.
                            const transform = getComputedStyle(e.currentTarget).transform;
                            const m = new DOMMatrix(transform);
                            e.currentTarget.style.setProperty("--from", transform);
                            setScared({ x: m.m41, y: m.m42 });
                        }}
                        // Each loop starts and ends hidden past the edge, so starting a new visit here is never visible.
                        onAnimationIteration={() => { setVisit(randomVisit()); setCycle((c) => c + 1); }}
                        // Flee finished: restarting the loop keeps it hidden for a while before the next peek.
                        onAnimationEnd={() => { setScared(null); setVisit(randomVisit()); setCycle((c) => c + 1); }}
                        className={`raccoon-peek pointer-events-auto block w-32 md:w-40 cursor-pointer select-none ${scared ? "raccoon-flee" : visit.snack ? "raccoon-snack" : ""}`}
                    />
                    {visit.snack && !scared && (
                        <>
                            <span className="snack absolute bottom-1 text-2xl md:text-3xl leading-none" style={{ left: `calc(50% + ${visit.dx}px)` }}>
                                {visit.snack}
                            </span>
                            {visit.crumbs.map((c, i) => (
                                <span
                                    key={i}
                                    className="crumb absolute bottom-3.5 size-2 md:size-2.5 overflow-hidden"
                                    style={{ left: `calc(50% + ${visit.dx}px)`, animationDelay: `${c.delay}ms`, "--x": `${c.x}px`, "--up": `${-c.up}px` } as CSSProperties}
                                >
                                    <span className="absolute text-2xl md:text-3xl leading-none" style={{ left: -c.cx, top: -c.cy }}>{visit.snack}</span>
                                </span>
                            ))}
                        </>
                    )}
                    {scared && (
                        <span
                            className="raccoon-alert absolute text-2xl md:text-3xl font-black leading-none text-yellow-400 [text-shadow:0_0_3px_#000,0_2px_0_#000]"
                            style={{ left: `calc(50% + ${scared.x}px)`, bottom: `calc(100% - ${scared.y}px + 4px)` }}
                        >
                            !!
                        </span>
                    )}
                </div>
            </div>}
        </>
    );
}
