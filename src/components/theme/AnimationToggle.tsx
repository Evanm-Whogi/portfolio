'use client';
import { useRef } from 'react';
import { Icon } from '@iconify/react';
import { setBackdropSettings, useBackdropSettings } from '@/components/layout/backdropSettings';

// Few scattered prints to hint at the wandering backdrop in its preview tile.
const WANDER_PREVIEW = [
    { left: '14%', top: '58%', rotate: '30deg' },
    { left: '34%', top: '30%', rotate: '55deg' },
    { left: '56%', top: '48%', rotate: '100deg' },
    { left: '74%', top: '22%', rotate: '70deg' },
];

const PAW_OPTIONS = [
    {
        value: 'wander',
        label: 'Wandering',
        hint: 'Paws roam the page',
        preview: WANDER_PREVIEW.map((p, i) => (
            <Icon key={i} icon="mdi:paw" className="absolute size-4 text-(--paw-color)" style={p} />
        )),
    },
    {
        value: 'drift',
        label: 'Drifting',
        hint: 'A trail floats by',
        preview: <div className="paw-trail absolute -inset-100 opacity-60!" />,
    },
] as const;

export default function AnimationToggle() {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const { paws, raccoon } = useBackdropSettings();

    return (
        <>
            <button
                type="button"
                onClick={() => dialogRef.current?.showModal()}
                aria-label="Animation settings"
                title="Animation settings"
                className="p-1 rounded-md bg-foreground border border-borders text-primary hover:text-accent cursor-pointer"
            >
                <Icon icon="mdi:paw" className="size-5" />
            </button>

            {/* Native modal dialog: Escape-to-close and focus trapping for free; clicking the backdrop closes it */}
            <dialog
                ref={dialogRef}
                aria-labelledby="animation-settings-title"
                onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
                className="anim-dialog m-auto w-[min(22rem,calc(100vw-2rem))] p-0 rounded-2xl bg-background border border-borders text-primary shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
            >
                <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 border-b border-borders">
                    <div className="flex items-center gap-3">
                        <span className="grid place-items-center size-9 rounded-xl bg-foreground border border-borders">
                            <Icon icon="mdi:paw" className="size-5" />
                        </span>
                        <div>
                            <h2 id="animation-settings-title" className="text-base font-semibold leading-tight">Animations</h2>
                            <p className="text-xs text-muted">Pick how the background behaves</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={() => dialogRef.current?.close()}
                        aria-label="Close"
                        className="p-1 -m-1 rounded-md text-muted hover:text-primary hover:bg-foreground cursor-pointer"
                    >
                        <Icon icon="mdi:close" className="size-5" />
                    </button>
                </div>

                <div className="p-5 space-y-5">
                    <fieldset>
                        <legend className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Background</legend>
                        <div className="grid grid-cols-2 gap-3">
                            {PAW_OPTIONS.map((o) => (
                                <label key={o.value} className="group cursor-pointer">
                                    <input
                                        type="radio"
                                        name="paws"
                                        checked={paws === o.value}
                                        onChange={() => setBackdropSettings({ paws: o.value })}
                                        className="peer sr-only"
                                    />
                                    <div className="relative rounded-xl border border-borders bg-foreground p-2 transition-colors group-hover:border-muted peer-checked:border-primary peer-checked:ring-1 peer-checked:ring-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                                        <div className="relative h-16 overflow-hidden rounded-lg bg-background">{o.preview}</div>
                                        <div className="mt-2 px-0.5">
                                            <div className="text-sm font-medium">{o.label}</div>
                                            <div className="text-xs text-muted">{o.hint}</div>
                                        </div>
                                        <Icon
                                            icon="mdi:check-circle"
                                            className={`absolute top-3 right-3 size-4 transition-opacity ${paws === o.value ? 'opacity-100' : 'opacity-0'}`}
                                        />
                                    </div>
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <label className="flex items-center justify-between gap-4 rounded-xl border border-borders bg-foreground px-4 py-3 cursor-pointer">
                        <span>
                            <span className="block text-sm font-medium">Raccoon peeking</span>
                            <span className="block text-xs text-muted">A curious visitor at the edges</span>
                        </span>
                        <input
                            type="checkbox"
                            role="switch"
                            checked={raccoon}
                            onChange={(e) => setBackdropSettings({ raccoon: e.target.checked })}
                            className="peer sr-only"
                        />
                        <span
                            aria-hidden
                            className="relative shrink-0 h-6 w-11 rounded-full bg-borders transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-foreground after:absolute after:top-1 after:left-1 after:size-4 after:rounded-full after:bg-background after:shadow after:transition-transform peer-checked:after:translate-x-5"
                        />
                    </label>
                </div>
            </dialog>
        </>
    );
}
