import type { CustomInput, ExtractedFile } from "./custom";
import type { Dossier } from "./dossier";
import type { Run } from "./engine";

export interface ProfileSnapshot {
  run: Run;
  researched: string[];
  dossier: Dossier;
  customSource: CustomInput | null;
  chosenId: string | null;
  phase: "world" | "debrief";
  savedAt: string;
}

export interface Profile {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  snapshot: ProfileSnapshot | null;
  /** Self-help checklist items gathered for this profile. */
  selfHelp: string[];
}

export interface Store {
  profiles: Profile[];
  activeId: string | null;
}

const STORAGE_KEY = "counsel-profiles-v1";
const LEGACY_SELF_HELP_KEY = "counsel-selfhelp-v1";

function makeId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `profile-${Date.now()}-${Math.round(Math.random() * 1e6)}`;
}

export function loadStore(): Store {
  if (typeof window === "undefined") return { profiles: [], activeId: null };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { profiles: [], activeId: null };
    const parsed = JSON.parse(raw) as Store;
    if (!Array.isArray(parsed.profiles)) return { profiles: [], activeId: null };
    let profiles = parsed.profiles.map((profile) => ({
      ...profile,
      selfHelp: Array.isArray(profile.selfHelp) ? profile.selfHelp : [],
    }));
    const activeId = parsed.activeId ?? profiles[0]?.id ?? null;

    // Move the old global checklist into the active profile once.
    try {
      const legacyRaw = window.localStorage.getItem(LEGACY_SELF_HELP_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw);
        if (Array.isArray(legacy) && legacy.length > 0 && activeId) {
          profiles = profiles.map((profile) =>
            profile.id === activeId && profile.selfHelp.length === 0
              ? { ...profile, selfHelp: legacy.filter((id) => typeof id === "string") }
              : profile,
          );
        }
        window.localStorage.removeItem(LEGACY_SELF_HELP_KEY);
      }
    } catch {
      // A broken legacy value must not stop the profiles from loading.
    }

    return { profiles, activeId };
  } catch {
    return { profiles: [], activeId: null };
  }
}

export function persistStore(store: Store): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (error) {
    console.warn("Could not save profiles", error);
  }
}

export function addProfile(store: Store, name: string): { store: Store; profile: Profile } {
  const now = new Date().toISOString();
  const profile: Profile = {
    id: makeId(),
    name: name.trim() || `Profile ${store.profiles.length + 1}`,
    createdAt: now,
    updatedAt: now,
    snapshot: null,
    selfHelp: [],
  };
  return {
    profile,
    store: { profiles: [...store.profiles, profile], activeId: profile.id },
  };
}

export function removeProfile(store: Store, id: string): Store {
  const profiles = store.profiles.filter((profile) => profile.id !== id);
  const activeId =
    store.activeId === id ? (profiles[0]?.id ?? null) : store.activeId;
  return { profiles, activeId };
}

export function activateProfile(store: Store, id: string): Store {
  if (!store.profiles.some((profile) => profile.id === id)) return store;
  return { ...store, activeId: id };
}

/** Remove object URLs from a run so the snapshot can be stored as text. */
export function serializeRun(run: Run): Run {
  return {
    ...run,
    pack: {
      ...run.pack,
      evidence: run.pack.evidence.map((item) => ({ ...item, image: undefined })),
    },
  };
}

export function stripPreviews(input: CustomInput): CustomInput {
  const files: ExtractedFile[] = input.files.map((file) => ({
    ...file,
    preview: undefined,
  }));
  return { ...input, files };
}

export function setProfileSelfHelp(
  store: Store,
  id: string,
  selfHelp: string[],
): Store {
  return {
    ...store,
    profiles: store.profiles.map((profile) =>
      profile.id === id ? { ...profile, selfHelp } : profile,
    ),
  };
}

export function saveSnapshot(
  store: Store,
  id: string,
  snapshot: ProfileSnapshot,
): Store {
  return {
    ...store,
    profiles: store.profiles.map((profile) =>
      profile.id === id
        ? { ...profile, updatedAt: snapshot.savedAt, snapshot }
        : profile,
    ),
  };
}

export function snapshotSummary(snapshot: ProfileSnapshot): {
  title: string;
  stage: string;
  verdict: boolean;
} {
  const { run } = snapshot;
  const total = run.beats.length;
  return {
    title: run.pack.title,
    stage:
      snapshot.phase === "debrief"
        ? "Verdict reached"
        : `Stage ${run.index + 1} of ${total}`,
    verdict: snapshot.phase === "debrief",
  };
}
