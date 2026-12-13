"use client";

import type { CaseScene } from "@/lib/game/cutscenes";
import { Panel, Rule } from "./ui";

export default function CaseCutscene({
  scene,
  index,
  count,
  onPrevious,
  onContinue,
  onClose,
}: {
  scene: CaseScene;
  index: number;
  count: number;
  onPrevious: () => void;
  onContinue: () => void;
  onClose: () => void;
}) {
  return (
    <div className={`absolute inset-0 z-[60] flex items-center justify-center overflow-hidden px-5 py-8 ${scene.visual === "courtroom" ? "bg-[#05070df7]" : "bg-[#07090df2]"}`}>
      <div className={`absolute inset-0 overflow-hidden scene-${scene.visual}`} aria-hidden>
        <div className="scene-lightning" />
        <div className="scene-beam" />
        <div className="scene-silhouette" />
        <div className="scene-particles" />
      </div>
      <Panel className="cutscene-card fade-rise relative z-10 max-h-full w-full max-w-3xl overflow-y-auto border-brass/45 bg-[#0b111af2] p-6 shadow-[0_30px_100px_rgba(0,0,0,0.84)] sm:p-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass to-transparent" />
        <div className="flex items-center justify-between gap-4">
          <Rule className="text-brass">{scene.chapter} · case scene</Rule>
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted">{index + 1} / {count}</span>
        </div>
        <h2 className="mt-5 font-serif text-3xl leading-tight text-parchment sm:text-5xl">{scene.title}</h2>
        <p className="mt-3 border-l border-oxblood/70 pl-3 font-serif text-base italic text-parchment-dim">{scene.mood}</p>
        <div className="mt-7 space-y-4">
          {scene.narration.map((line, i) => <p key={i} className="max-w-2xl text-sm leading-relaxed text-parchment-dim sm:text-base">{line}</p>)}
        </div>
        <div className="mt-8 rounded-sm border border-sage/30 bg-sage/[0.05] p-4">
          <Rule className="text-sage">Practice note</Rule>
          <p className="mt-2 text-xs leading-relaxed text-parchment-dim sm:text-sm">{scene.practiceNote}</p>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line-soft pt-5">
          <button onClick={onPrevious} disabled={index === 0} className="rounded-sm border border-line px-4 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-parchment-dim enabled:hover:border-brass/60 disabled:opacity-30">Previous</button>
          <div className="flex gap-2">
            <button onClick={onClose} className="rounded-sm border border-line px-4 py-2 text-xs text-muted hover:text-parchment">Close scenes</button>
            <button onClick={onContinue} disabled={index + 1 >= count} className="rounded-sm bg-brass px-5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] text-ink enabled:hover:bg-[#d8b25a] disabled:opacity-40">Continue</button>
          </div>
        </div>
        <p className="mt-4 text-[9px] leading-relaxed text-muted/80">The cinematic staging is fictional atmosphere, not evidence. Base case decisions on the uploaded record, admitted evidence, and current court rules.</p>
      </Panel>
      <style jsx>{`
        .scene-rain, .scene-headlights, .scene-evidence, .scene-streetlight, .scene-courtroom, .scene-epilogue { position:absolute; inset:0; perspective:900px; overflow:hidden; }
        .scene-rain { background: linear-gradient(155deg,#172333 0%,#080b12 72%); }
        .scene-rain::before { content:""; position:absolute; inset:-50%; background-image:repeating-linear-gradient(105deg,transparent 0 23px,rgba(176,203,225,.38) 24px,transparent 25px 38px); animation: rain 1.1s linear infinite; transform:translateX(-8%); }
        .scene-headlights { background:linear-gradient(180deg,#101722,#11110f 58%,#050608); }
        .scene-headlights .scene-beam { position:absolute; left:12%; bottom:4%; width:72%; height:78%; background:linear-gradient(12deg,rgba(255,203,115,.45),transparent 58%); clip-path:polygon(44% 100%,56% 100%,100% 0,0 0); animation: sweep 5s ease-in-out infinite alternate; }
        .scene-headlights .scene-silhouette { position:absolute; bottom:-8%; left:0; width:100%; height:39%; background:linear-gradient(165deg,transparent 0 27%,#07090c 28%); clip-path:polygon(0 32%,24% 12%,44% 32%,69% 8%,100% 30%,100% 100%,0 100%); }
        .scene-evidence { background:radial-gradient(ellipse at 50% 48%,rgba(214,177,101,.26),transparent 52%),linear-gradient(180deg,#101722,#07090d); }
        .scene-evidence .scene-beam { position:absolute; left:35%; top:-25%; width:30%; height:85%; background:linear-gradient(rgba(239,225,184,.36),transparent); transform:rotate(7deg); animation: flicker 4s steps(2,end) infinite; }
        .scene-streetlight { background:radial-gradient(ellipse at 70% 42%,rgba(231,188,112,.32),transparent 38%),linear-gradient(160deg,#17202c,#07090e 72%); }
        .scene-streetlight .scene-beam { position:absolute; right:8%; top:0; width:48%; height:90%; background:linear-gradient(180deg,rgba(244,212,148,.25),transparent); clip-path:polygon(38% 0,62% 0,100% 100%,0 100%); animation: flicker 3s steps(2,end) infinite; }
        .scene-courtroom { background:linear-gradient(90deg,#03050a,#1b1b1d 48%,#03050a); }
        .scene-courtroom .scene-silhouette { position:absolute; inset:12% 7% 0; border-top:2px solid rgba(214,177,101,.55); background:repeating-linear-gradient(90deg,transparent 0 18%,rgba(196,167,112,.10) 18.3% 18.7%,transparent 19% 100%); transform:perspective(500px) rotateX(9deg); }
        .scene-epilogue { background:radial-gradient(ellipse at 50% 85%,rgba(202,158,85,.32),transparent 46%),linear-gradient(180deg,#101621,#05070b); }
        .scene-epilogue .scene-particles { position:absolute; bottom:-15%; left:15%; width:70%; height:70%; background:radial-gradient(circle,rgba(244,197,116,.55) 0 2px,transparent 3px); background-size:46px 38px; animation: embers 5s linear infinite; }
        .scene-lightning { position:absolute; inset:0; opacity:0; background:rgba(205,223,241,.22); pointer-events:none; }
        .scene-rain .scene-lightning { animation: lightning 7s linear infinite; }
        .cutscene-card { animation: cinematic-enter .55s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes rain { to { transform:translate3d(14%,24%,0); } }
        @keyframes sweep { to { transform:translateX(17%) rotate(4deg); opacity:.55; } }
        @keyframes flicker { 0%,92%,100% { opacity:.55; } 94% { opacity:1; } 96% { opacity:.35; } }
        @keyframes lightning { 0%,91%,94%,100% { opacity:0; } 92% { opacity:.65; } 93% { opacity:.08; } }
        @keyframes embers { to { transform:translateY(-35%); opacity:.4; } }
        @keyframes cinematic-enter { from { transform:translateY(24px) scale(.97); opacity:0; } to { transform:translateY(0) scale(1); opacity:1; } }
        @media (prefers-reduced-motion: reduce) { .scene-rain::before,.scene-beam,.scene-lightning,.scene-particles,.cutscene-card { animation:none !important; } }
      `}</style>
    </div>
  );
}
