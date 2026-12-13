import type { LocationId } from "./buildings";

export type StoryMilestone = "intake" | "discovery" | "investigation" | "trial" | "verdict" | "clue" | "police-arrival" | "motel-arrival";

export interface SuspenseCue {
  id: string;
  text: string;
  tones: [number, number];
}

const CUES: Record<StoryMilestone, SuspenseCue> = {
  intake: { id: "case-opened", text: "The file opens. Every claim needs a source.", tones: [196, 146.83] },
  discovery: { id: "records-arrive", text: "A new record enters the file. Compare it before drawing conclusions.", tones: [220, 164.81] },
  investigation: { id: "lead-found", text: "A lead points beyond the paperwork. Verify it before treating it as evidence.", tones: [246.94, 185] },
  trial: { id: "court-bell", text: "The courtroom settles. The record, not the atmosphere, decides the case.", tones: [293.66, 220] },
  verdict: { id: "verdict", text: "The room goes quiet. Listen carefully to what the court actually decides.", tones: [174.61, 130.81] },
  clue: { id: "clue-found", text: "A new detail enters the file. Check the original source before treating it as proof.", tones: [207.65, 155.56] },
  "police-arrival": { id: "police-threshold", text: "The station door opens after discovery. Preserve requests and compare the records you receive.", tones: [164.81, 123.47] },
  "motel-arrival": { id: "motel-threshold", text: "The motel lead is open. Separate what a guest observed from what the log can verify.", tones: [146.83, 110] },
};

export function suspenseCue(milestone: StoryMilestone): SuspenseCue {
  return CUES[milestone];
}

export function milestoneFromProgress(stages: string[], done: boolean): StoryMilestone {
  if (done) return "verdict";
  if (stages.includes("trial")) return "trial";
  if (stages.includes("investigation")) return "investigation";
  if (stages.includes("discovery")) return "discovery";
  return "intake";
}

export interface AmbientSound {
  start(): void;
  isEnabled(): boolean;
  setLocation(location: LocationId): void;
  setEnabled(enabled: boolean): void;
  playCue(milestone: StoryMilestone): void;
  dispose(): void;
}

export function createAmbientSound(): AmbientSound | null {
  if (typeof window === "undefined") return null;
  const AudioCtor = window.AudioContext ?? (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtor) return null;

  const context = new AudioCtor();
  const master = context.createGain();
  const lowpass = context.createBiquadFilter();
  const drone = context.createOscillator();
  const overtone = context.createOscillator();
  lowpass.type = "lowpass";
  lowpass.frequency.value = 360;
  drone.type = "sine";
  drone.frequency.value = 52;
  overtone.type = "triangle";
  overtone.frequency.value = 78;
  master.gain.value = 0;
  drone.connect(lowpass);
  overtone.connect(lowpass);
  lowpass.connect(master);
  master.connect(context.destination);
  drone.start();
  overtone.start();

  const rooms: Record<LocationId, { frequency: number; overtone: number; filter: number; gain: number }> = {
    town: { frequency: 48, overtone: 73, filter: 330, gain: 0.024 },
    library: { frequency: 43, overtone: 65, filter: 240, gain: 0.016 },
    home: { frequency: 52, overtone: 78, filter: 420, gain: 0.012 },
    court: { frequency: 46, overtone: 69, filter: 280, gain: 0.02 },
    diner: { frequency: 58, overtone: 87, filter: 520, gain: 0.018 },
    market: { frequency: 61, overtone: 92, filter: 560, gain: 0.015 },
    police: { frequency: 41, overtone: 62, filter: 230, gain: 0.027 },
    motel: { frequency: 38, overtone: 57, filter: 190, gain: 0.03 },
  };
  let enabled = true;
  let started = false;
  let currentLocation: LocationId = "town";

  return {
    start() {
      started = true;
      void context.resume();
      master.gain.setTargetAtTime(enabled ? rooms[currentLocation].gain : 0, context.currentTime, 0.7);
    },
    isEnabled() {
      return enabled;
    },
    setLocation(location) {
      currentLocation = location;
      const mood = rooms[location];
      drone.frequency.setTargetAtTime(mood.frequency, context.currentTime, 0.9);
      overtone.frequency.setTargetAtTime(mood.overtone, context.currentTime, 0.9);
      lowpass.frequency.setTargetAtTime(mood.filter, context.currentTime, 0.9);
      if (started) master.gain.setTargetAtTime(enabled ? mood.gain : 0, context.currentTime, 0.8);
    },
    setEnabled(next) {
      enabled = next;
      if (started) master.gain.setTargetAtTime(enabled ? rooms[currentLocation].gain : 0, context.currentTime, 0.4);
    },
    playCue(milestone) {
      if (!started || !enabled) return;
      const cue = CUES[milestone];
      cue.tones.forEach((frequency, index) => {
        const tone = context.createOscillator();
        const volume = context.createGain();
        tone.type = "sine";
        tone.frequency.value = frequency;
        const start = context.currentTime + index * 0.16;
        volume.gain.setValueAtTime(0.0001, start);
        volume.gain.exponentialRampToValueAtTime(0.035, start + 0.04);
        volume.gain.exponentialRampToValueAtTime(0.0001, start + 0.7);
        tone.connect(volume);
        volume.connect(master);
        tone.start(start);
        tone.stop(start + 0.75);
      });
    },
    dispose() {
      drone.stop();
      overtone.stop();
      void context.close();
    },
  };
}
