"use client";

import { useState } from "react";
import type { Store } from "@/lib/profiles";
import { snapshotSummary } from "@/lib/profiles";
import { Panel, Rule } from "./ui";

export default function ProfileModal({
  store,
  onSwitch,
  onCreate,
  onDelete,
  onClose,
}: {
  store: Store;
  onSwitch: (id: string) => void;
  onCreate: (name: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  function create() {
    if (!name.trim()) return;
    onCreate(name.trim());
    setName("");
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/90 px-4 py-8 backdrop-blur-sm">
      <div className="fade-rise mx-auto w-full max-w-lg">
        <Panel className="overflow-hidden">
          <div className="flex items-start justify-between gap-4 border-b border-line-soft bg-ink-2/60 p-5">
            <div>
              <Rule>Saved profiles</Rule>
              <h2 className="mt-1 font-serif text-2xl text-parchment">Who is practicing?</h2>
              <p className="mt-1 text-[11px] text-muted">
                Each profile keeps its own case, research, and notes.
              </p>
            </div>
            <button
              onClick={onClose}
              className="rounded-sm border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
            >
              Close
            </button>
          </div>

          <div className="space-y-2 p-4">
            {store.profiles.map((profile) => {
              const active = profile.id === store.activeId;
              const summary = profile.snapshot ? snapshotSummary(profile.snapshot) : null;
              return (
                <div
                  key={profile.id}
                  className={`rounded-sm border p-3 ${
                    active ? "border-brass/60 bg-brass/[0.06]" : "border-line-soft"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="truncate font-serif text-base text-parchment">
                          {profile.name}
                        </span>
                        {active && (
                          <span className="rounded-[2px] border border-brass/40 px-1.5 py-0.5 font-mono text-[8px] uppercase tracking-[0.12em] text-brass">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="mt-0.5 text-[10px] text-muted">
                        {summary
                          ? `${summary.title} · ${summary.stage}`
                          : "No case saved yet"}
                        {" · "}
                        {new Date(profile.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() => onSwitch(profile.id)}
                        className="rounded-sm bg-brass px-3 py-1.5 text-[11px] font-medium text-ink transition hover:bg-[#d8b25a]"
                      >
                        {active ? "Resume" : "Open"}
                      </button>
                      {profile.id !== store.activeId && (
                        <button
                          onClick={() =>
                            setConfirmId(confirmId === profile.id ? null : profile.id)
                          }
                          className="rounded-sm border border-line px-2 py-1.5 text-[10px] text-muted transition hover:border-oxblood/50 hover:text-oxblood"
                        >
                          {confirmId === profile.id ? "Sure?" : "Delete"}
                        </button>
                      )}
                      {confirmId === profile.id && profile.id !== store.activeId && (
                        <button
                          onClick={() => {
                            onDelete(profile.id);
                            setConfirmId(null);
                          }}
                          className="rounded-sm border border-oxblood/60 px-2 py-1.5 text-[10px] text-oxblood transition hover:bg-oxblood/10"
                        >
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="border-t border-line-soft p-4">
            <label htmlFor="profile-name" className="rule-label mb-2 block text-muted">
              New profile
            </label>
            <div className="flex gap-2">
              <input
                id="profile-name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") create();
                }}
                placeholder="e.g. Defense seminar, or Casey"
                className="min-w-0 flex-1 rounded-sm border border-line-soft bg-ink-2 px-3 py-2 text-sm text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
              />
              <button
                onClick={create}
                disabled={!name.trim()}
                className="rounded-sm bg-brass px-4 py-2 text-sm font-medium text-ink transition enabled:hover:bg-[#d8b25a] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Create
              </button>
            </div>
            <p className="mt-3 text-[10px] leading-relaxed text-muted/80">
              Profiles are stored in this browser only. Switching profiles saves the case
              you are on and loads the other one.
            </p>
          </div>
        </Panel>
      </div>
    </div>
  );
}
