"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ChargeCategory, CourtLevel, RunConfig, TrialMode } from "@/lib/types";
import { CATEGORY_META, CATEGORY_ORDER } from "@/lib/types";
import { STATES } from "@/lib/states";
import { matchPack, packsFor, ALL_PACKS } from "@/lib/scenarios";
import { detectMatter, matchMatter, type CustomInput, type ExtractedFile } from "@/lib/custom";
import { Panel, Rule, Wordmark } from "./ui";

const STEPS = ["Jurisdiction", "Method", "Case", "Review"];

export default function Intake({
  onBegin,
  onBack,
  onOpenGuide,
}: {
  onBegin: (config: RunConfig, custom?: CustomInput) => void;
  onBack: () => void;
  onOpenGuide: (stateId: string) => void;
}) {
  const [step, setStep] = useState(0);
  const [proSe, setProSe] = useState(false);
  const [court, setCourt] = useState<CourtLevel>("general");
  const [trial, setTrial] = useState<TrialMode>("jury");
  const [student, setStudent] = useState("");
  const [stateId, setStateId] = useState("ca");
  const [mode, setMode] = useState<"random" | "specific" | "custom">("specific");
  const [category, setCategory] = useState<ChargeCategory>("dui");
  const [matterType, setMatterType] = useState("");
  const [suggestedMatter, setSuggestedMatter] = useState<{
    category: ChargeCategory;
    label: string;
  } | null>(null);
  const [query, setQuery] = useState("");
  const [selectedPackId, setSelectedPackId] = useState<string>("");
  const [customFiles, setCustomFiles] = useState<ExtractedFile[]>([]);
  const [clientName, setClientName] = useState("");
  const [notes, setNotes] = useState("");
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const dragDepth = useRef(0);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploadNote, setUploadNote] = useState<string | null>(null);
  const [pickerNote, setPickerNote] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const dropZoneRef = useRef<HTMLDivElement | null>(null);
  const fileLimit = 12;
  const fileSlotsLeft = Math.max(0, fileLimit - customFiles.length);

  // A file dropped outside the upload box would make the browser open it and
  // leave the intake. Stop that, and let only the box take file drops.
  useEffect(() => {
    const hasFiles = (event: DragEvent) =>
      Array.from(event.dataTransfer?.types ?? []).includes("Files");

    function onDragOver(event: DragEvent) {
      if (!hasFiles(event)) return;
      // The box sets its own cursor; anywhere else shows that a drop is refused.
      const target = event.target as Node | null;
      if (target && dropZoneRef.current?.contains(target)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = "none";
    }

    function onDrop(event: DragEvent) {
      if (!hasFiles(event)) return;
      // The box must keep the browser's own drop, which fills the file input.
      const target = event.target as Node | null;
      if (target && dropZoneRef.current?.contains(target)) return;
      event.preventDefault();
    }

    window.addEventListener("dragover", onDragOver);
    window.addEventListener("drop", onDrop);
    return () => {
      window.removeEventListener("dragover", onDragOver);
      window.removeEventListener("drop", onDrop);
    };
  }, []);

  const state = useMemo(
    () => STATES.find((s) => s.id === stateId) ?? STATES[0],
    [stateId],
  );
  const packs = packsFor(category);
  const matched = useMemo(
    () => (query.trim() ? matchPack(query, category) : null),
    [query, category],
  );

  const activePack = useMemo(() => {
    if (mode === "random") return null;
    if (selectedPackId) {
      const found = packs.find((p) => p.id === selectedPackId);
      if (found) return found;
    }
    return matched?.pack ?? packs[0] ?? ALL_PACKS[0];
  }, [mode, selectedPackId, packs, matched]);

  function begin() {
    const config: RunConfig = {
      studentName: student.trim(),
      stateId,
      mode,
      requestedCharge: query.trim() || notes.trim(),
      category,
      packId: mode === "specific" && activePack ? activePack.id : "",
      proSe,
      court,
      trial,
    };
    if (mode === "custom") {
      onBegin(config, {
        files: customFiles,
        category,
        matterType,
        clientName,
        notes,
        state,
      });
      return;
    }
    onBegin(config);
  }

  // Open the browser's file window. showPicker() is the direct way; some
  // browsers refuse it, so fall back to a plain click on the input.
  function openFilePicker() {
    const input = fileInputRef.current;
    if (!input) return;
    setPickerNote(null);
    try {
      input.showPicker();
      return;
    } catch {
      // Not allowed here. Try the older path below.
    }
    try {
      input.click();
    } catch {
      // Keep going: the note below covers a refusal that stays silent.
    }
    if (typeof window !== "undefined" && window.self !== window.top) {
      setPickerNote(
        "This frame blocks the browser file window. Open the site in its own tab, or drag the files onto the box.",
      );
    }
  }

  async function handleFiles(list: FileList | null) {
    if (!list || list.length === 0 || uploading) return;
    setUploadError(null);
    setUploadNote(null);
    setPickerNote(null);

    const requested = Array.from(list);
    const remaining = fileLimit - customFiles.length;
    if (remaining <= 0) {
      setUploadError("The case file is full (12 files). Remove a file to add another.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    const sameNameAndSize = (name: string, size: number) => (file: ExtractedFile) =>
      file.name.trim().toLowerCase() === name.trim().toLowerCase() && file.size === size;

    const fresh = requested.filter(
      (file) => !customFiles.some(sameNameAndSize(file.name, file.size)),
    );
    const picked = fresh.slice(0, remaining);

    if (picked.length === 0) {
      setUploadNote("Those files are already in the case file.");
      if (fileInputRef.current) fileInputRef.current.value = "";
      return;
    }

    setUploading(true);
    const form = new FormData();
    picked.forEach((file) => form.append("files", file));
    const stop = new AbortController();
    const timer = window.setTimeout(() => stop.abort(), 60_000);
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        body: form,
        signal: stop.signal,
      });
      if (!response.ok) throw new Error("Upload failed");
      const data = (await response.json()) as {
        files: Array<{
          name: string;
          type: string;
          kind: "document" | "image" | "other";
          text: string;
          size: number;
        }>;
      };
      const candidates: ExtractedFile[] = data.files.map((item, index) => ({
        ...item,
        preview: picked[index]?.type.startsWith("image/")
          ? URL.createObjectURL(picked[index])
          : undefined,
      }));
      // Drop duplicates that arrive in the same batch as well.
      const uniqueNew = candidates.filter(
        (item, index) =>
          !customFiles.some(sameNameAndSize(item.name, item.size)) &&
          candidates.findIndex(
            (other) =>
              other.name.trim().toLowerCase() === item.name.trim().toLowerCase() &&
              other.size === item.size,
          ) === index,
      );
      const accepted = uniqueNew.slice(0, remaining);
      setCustomFiles((current) => [...current, ...accepted].slice(0, fileLimit));

      const skipped = requested.length - accepted.length;
      if (skipped > 0) {
        setUploadNote(
          `${skipped} ${skipped === 1 ? "file was" : "files were"} skipped: duplicates or the 12-file limit.`,
        );
      }

      // Name the matter from the new text, unless the player already typed one.
      const combined = [...customFiles, ...accepted].map((item) => item.text).join(" ");
      if (combined.trim().length > 20) {
        const detected = detectMatter(combined);
        setSuggestedMatter(detected);
        setCategory(detected.category);
        setMatterType((current) => (current.trim() ? current : detected.label));
      }
    } catch {
      setUploadError("Could not read those files. Try smaller files or another format.");
    } finally {
      window.clearTimeout(timer);
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }

  return (
    <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6 py-8 sm:py-12">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="text-left" aria-label="Back to start">
          <Wordmark small />
        </button>
        <div className="flex items-center gap-5">
          <button
            onClick={() => onOpenGuide(stateId)}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass transition hover:text-[#d8b25a]"
          >
            Self-help guide
          </button>
          <button
            onClick={onBack}
            className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition hover:text-parchment"
          >
            Exit intake
          </button>
        </div>
      </div>

      {/* Progress */}
      <div className="mt-10 flex items-center gap-3 sm:gap-4">
        {STEPS.map((label, i) => (
          <div key={label} className="flex flex-1 items-center gap-3">
            <div className="flex-1">
              <div
                className={`h-[2px] w-full ${
                  i <= step ? "bg-brass" : "bg-line-soft"
                }`}
              />
              <div
                className={`mt-2 font-mono text-[9px] uppercase tracking-[0.16em] ${
                  i === step ? "text-brass" : i < step ? "text-parchment-dim" : "text-muted/60"
                }`}
              >
                {String(i + 1).padStart(2, "0")} {label}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fade-rise mt-10 flex-1">
        {step === 0 && (
          <div>
            <h2 className="font-serif text-3xl text-parchment sm:text-4xl">
              Where are you practicing?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              The simulation loads that state&apos;s statutes and criminal procedure:
              arraignment timing, bail practice, discovery duties, and trial deadlines.
              Pick the jurisdiction you are studying.
            </p>

            <div className="mt-7 font-mono text-[9px] uppercase tracking-[0.16em] text-brass">
              Your role
            </div>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2">
              <button
                onClick={() => setProSe(false)}
                className={`rounded-md border p-4 text-left transition ${
                  !proSe
                    ? "border-brass bg-brass/[0.07]"
                    : "border-line-soft bg-panel/70 hover:border-line"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-lg text-parchment">
                    Law student or attorney
                  </span>
                  {!proSe && <span className="font-mono text-[9px] text-brass">SELECTED</span>}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  Play as defense counsel. The objectives follow a lawyer&apos;s steps.
                </p>
              </button>
              <button
                onClick={() => {
                  setProSe(true);
                  onOpenGuide(stateId);
                }}
                className={`rounded-md border p-4 text-left transition ${
                  proSe
                    ? "border-brass bg-brass/[0.07]"
                    : "border-line-soft bg-panel/70 hover:border-line"
                }`}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-serif text-lg text-parchment">Representing myself</span>
                  {proSe && <span className="font-mono text-[9px] text-brass">SELECTED</span>}
                </div>
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  The objectives change to the steps you must do yourself. The self-help
                  guide opens.
                </p>
              </button>
            </div>

            <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {STATES.map((s) => {
                const active = s.id === stateId;
                return (
                  <button
                    key={s.id}
                    onClick={() => {
                      setStateId(s.id);
                      setSelectedPackId("");
                    }}
                    className={`group rounded-md border p-4 text-left transition ${
                      active
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft bg-panel/70 hover:border-line"
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-serif text-lg text-parchment">{s.name}</span>
                      <span
                        className={`font-mono text-[10px] tracking-widest ${
                          active ? "text-brass" : "text-muted"
                        }`}
                      >
                        {s.abbr}
                      </span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted">{s.trialCourt}</div>
                    <div className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-muted/70">
                      {s.statutes.dui.length +
                        s.statutes.theft.length +
                        s.statutes.drug.length +
                        s.statutes.assault.length}{" "}
                      statutes loaded
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 grid gap-6 lg:grid-cols-2">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass">
                  Court
                </div>
                <div className="mt-2 space-y-2">
                  <button
                    onClick={() => setCourt("general")}
                    className={`w-full rounded-md border p-4 text-left transition ${
                      court === "general"
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft bg-panel/70 hover:border-line"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg text-parchment">{state.trialCourt}</span>
                      {court === "general" && (
                        <span className="font-mono text-[9px] text-brass">SELECTED</span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      General jurisdiction. Felonies and serious charges go here.
                    </p>
                  </button>
                  <button
                    onClick={() => setCourt("limited")}
                    className={`w-full rounded-md border p-4 text-left transition ${
                      court === "limited"
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft bg-panel/70 hover:border-line"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg text-parchment">
                        {state.limitedCourt}
                      </span>
                      {court === "limited" && (
                        <span className="font-mono text-[9px] text-brass">SELECTED</span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      {state.id === "nv"
                        ? "Limited jurisdiction. Nevada justice courts hear misdemeanors and hold the first hearing in a felony."
                        : "Limited jurisdiction. Lesser charges start in this court."}
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass">
                  Trial
                </div>
                <div className="mt-2 space-y-2">
                  <button
                    onClick={() => setTrial("jury")}
                    className={`w-full rounded-md border p-4 text-left transition ${
                      trial === "jury"
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft bg-panel/70 hover:border-line"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg text-parchment">Jury trial</span>
                      {trial === "jury" && (
                        <span className="font-mono text-[9px] text-brass">SELECTED</span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      A jury decides the facts. The verdict must be unanimous.
                    </p>
                  </button>
                  <button
                    onClick={() => setTrial("bench")}
                    className={`w-full rounded-md border p-4 text-left transition ${
                      trial === "bench"
                        ? "border-brass bg-brass/[0.07]"
                        : "border-line-soft bg-panel/70 hover:border-line"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-serif text-lg text-parchment">Bench trial</span>
                      {trial === "bench" && (
                        <span className="font-mono text-[9px] text-brass">SELECTED</span>
                      )}
                    </div>
                    <p className="mt-1 text-[11px] leading-relaxed text-muted">
                      The judge decides the facts alone. No jury is seated.
                    </p>
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-7 max-w-md">
              <label htmlFor="student" className="rule-label mb-2 block text-muted">
                Your name (optional)
              </label>
              <input
                id="student"
                value={student}
                onChange={(e) => setStudent(e.target.value)}
                placeholder="Counselor"
                className="w-full rounded-sm border border-line-soft bg-ink-2 px-3 py-2.5 text-sm text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <h2 className="font-serif text-3xl text-parchment sm:text-4xl">
              How should the docket read?
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              You can draw a case at random, or choose the charge you want to work on.
              Either way, the intake and every decision that follows are yours.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              <button
                onClick={() => setMode("random")}
                className={`rounded-md border p-6 text-left transition ${
                  mode === "random"
                    ? "border-brass bg-brass/[0.07]"
                    : "border-line-soft bg-panel/70 hover:border-line"
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  01 · Random docket
                </div>
                <div className="mt-3 font-serif text-2xl text-parchment">Take what comes</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  A case is drawn from the {state.name} files. You learn the charge when
                  the client sits down.
                </p>
              </button>

              <button
                onClick={() => setMode("specific")}
                className={`rounded-md border p-6 text-left transition ${
                  mode === "specific"
                    ? "border-brass bg-brass/[0.07]"
                    : "border-line-soft bg-panel/70 hover:border-line"
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  02 · Specific case
                </div>
                <div className="mt-3 font-serif text-2xl text-parchment">Choose the charge</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Name a charge or issue you are studying, and the simulation builds
                  around it.
                </p>
              </button>

              <button
                onClick={() => setMode("custom")}
                className={`rounded-md border p-6 text-left transition ${
                  mode === "custom"
                    ? "border-brass bg-brass/[0.07]"
                    : "border-line-soft bg-panel/70 hover:border-line"
                }`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                  03 · Your files
                </div>
                <div className="mt-3 font-serif text-2xl text-parchment">Build from evidence</div>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Upload reports, statements, or photos. The case is built around your
                  material.
                </p>
              </button>
            </div>

            <Panel className="mt-6 p-5">
              <Rule className="text-muted">What the intake controls</Rule>
              <div className="mt-3 grid gap-3 text-xs leading-relaxed text-parchment-dim sm:grid-cols-3">
                <div>
                  <span className="text-brass">Law.</span> Statutes, elements, and
                  deadlines from {state.name}.
                </div>
                <div>
                  <span className="text-brass">Facts.</span> The client, the arrest, and
                  the evidence in the file.
                </div>
                <div>
                  <span className="text-brass">Path.</span> Nine stages, each with
                  decisions that carry forward.
                </div>
              </div>
            </Panel>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="font-serif text-3xl text-parchment sm:text-4xl">
              {mode === "random"
                ? "The docket is open."
                : mode === "custom"
                  ? "Build the case from your files."
                  : "What are you studying?"}
            </h2>

            {mode === "custom" ? (
              <div className="mt-6 grid gap-4 lg:grid-cols-[1.35fr_0.65fr]">
                <div>
                  <div
                    ref={dropZoneRef}
                    role="button"
                    tabIndex={-1}
                    aria-label="Upload case files"
                    className={`relative mt-4 block rounded-md border border-dashed p-6 text-center transition focus-within:border-brass/70 ${
                      dragging
                        ? "border-brass bg-brass/[0.09]"
                        : uploading
                          ? "border-brass/60 bg-brass/[0.04]"
                          : "border-line hover:border-brass/50"
                    }`}
                  >
                    {/* The real file input covers the box. A click lands on the
                        input, so the system picker opens, and a dropped file is
                        taken by the input itself. */}
                    <input
                      ref={fileInputRef}
                      id="custom-files"
                      type="file"
                      multiple
                      disabled={uploading || fileSlotsLeft === 0}
                      aria-label="Choose case files"
                      className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
                      onChange={(event) => void handleFiles(event.target.files)}
                      onDragEnter={() => {
                        if (uploading || fileSlotsLeft === 0) return;
                        dragDepth.current += 1;
                        setDragging(true);
                      }}
                      onDragOver={() => {
                        if (uploading || fileSlotsLeft === 0) return;
                        setDragging(true);
                      }}
                      onDragLeave={() => {
                        dragDepth.current = Math.max(0, dragDepth.current - 1);
                        if (dragDepth.current === 0) setDragging(false);
                      }}
                      onDrop={() => {
                        dragDepth.current = 0;
                        setDragging(false);
                      }}
                    />
                    {/* A label, so the box opens the file window even when a
                        script click is refused. */}
                    <label
                      htmlFor="custom-files"
                      className="relative z-20 block cursor-pointer font-serif text-lg text-parchment"
                    >
                      {uploading
                        ? "Reading your files…"
                        : fileSlotsLeft === 0
                          ? "The case file is full"
                          : dragging
                            ? "Release to add these files"
                            : "Drop files here, or click to choose"}
                    </label>
                    <div className="mt-1 text-[11px] leading-relaxed text-muted">
                      {fileSlotsLeft === 0
                        ? "Remove a file to add another. The limit is 12 files."
                        : `PDF, DOCX, TXT, MD, CSV, HTML, RTF and photos. ${fileSlotsLeft} ${fileSlotsLeft === 1 ? "slot" : "slots"} left, 50 MB each.`}
                    </div>
                    {/* A second way in, in case the browser ignores a click on the
                        file input itself. */}
                    <button
                      type="button"
                      onClick={(event) => {
                        event.preventDefault();
                        event.stopPropagation();
                        if (uploading) return;
                        if (fileSlotsLeft === 0) {
                          setUploadError(
                            "The case file is full (12 files). Remove a file to add another.",
                          );
                          return;
                        }
                        openFilePicker();
                      }}
                      className="relative z-20 mt-3 rounded-sm border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-parchment-dim transition hover:border-brass/60 hover:text-parchment"
                    >
                      Choose files
                    </button>
                    {/* The browser's own control, in case a panel or a browser
                        will not open the picker from the box. */}
                    <div className="relative z-20 mt-2 text-[10px] leading-relaxed text-muted/80">
                      <span className="mr-2">Or use the browser button:</span>
                      <input
                        type="file"
                        multiple
                        disabled={uploading || fileSlotsLeft === 0}
                        aria-label="Browser file picker"
                        onChange={(event) => void handleFiles(event.target.files)}
                        className="inline-block max-w-full align-middle text-[10px] text-muted file:mr-2 file:cursor-pointer file:rounded-sm file:border file:border-line-soft file:bg-ink-2 file:px-2 file:py-1 file:font-mono file:text-[9px] file:uppercase file:tracking-[0.12em] file:text-parchment-dim hover:file:border-brass/50"
                      />
                    </div>
                    {pickerNote && (
                      <div className="relative z-20 mt-2 rounded-sm border border-oxblood/40 bg-oxblood/[0.06] px-2 py-1.5 text-left text-[10px] leading-relaxed text-oxblood">
                        {pickerNote}
                      </div>
                    )}
                  </div>

                  {uploadError && (
                    <p className="mt-2 text-[11px] text-oxblood">{uploadError}</p>
                  )}
                  {uploadNote && (
                    <p className="mt-2 text-[11px] text-brass/90">{uploadNote}</p>
                  )}

                  {customFiles.length > 0 && (
                    <div className="mt-3 space-y-1.5">
                      {customFiles.map((file, index) => (
                        <div
                          key={`${file.name}-${index}`}
                          className="flex items-center gap-3 rounded-sm border border-line-soft bg-panel/70 px-3 py-2"
                        >
                          {file.preview && (
                            <img
                              src={file.preview}
                              alt=""
                              className="h-8 w-8 rounded-[2px] object-cover"
                            />
                          )}
                          <div className="min-w-0 flex-1">
                            <div className="truncate text-[11px] text-parchment">
                              {file.name}
                            </div>
                            <div className="font-mono text-[8px] uppercase tracking-[0.12em] text-muted">
                              {file.kind} · {" "}
                              {Math.max(1, Math.round(file.size / 1024))} KB
                              {file.kind === "document" && file.text
                                ? ` · ${file.text.length.toLocaleString()} characters read`
                                : file.kind === "image"
                                  ? " · photo exhibit"
                                  : " · name only"}
                            </div>
                          </div>
                          <button
                            onClick={() =>
                              setCustomFiles((current) =>
                                current.filter((_, i) => i !== index),
                              )
                            }
                            className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted transition hover:text-oxblood"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="custom-client" className="rule-label mb-2 block text-muted">
                        Client name
                      </label>
                      <input
                        id="custom-client"
                        value={clientName}
                        onChange={(event) => setClientName(event.target.value)}
                        placeholder="e.g. Jordan Ellis"
                        className="w-full rounded-sm border border-line-soft bg-ink-2 px-3 py-2.5 text-sm text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="custom-matter" className="rule-label mb-2 block text-muted">
                        Matter type
                      </label>
                      <input
                        id="custom-matter"
                        value={matterType}
                        onChange={(event) => {
                          const value = event.target.value;
                          setMatterType(value);
                          // A typed matter names the law too, when it is one we know.
                          const matchedMatter = matchMatter(value);
                          if (matchedMatter) setCategory(matchedMatter.category);
                        }}
                        placeholder={`e.g. ${CATEGORY_META[category].label}`}
                        className="w-full rounded-sm border border-line-soft bg-ink-2 px-3 py-2.5 text-sm text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
                      />
                      <div className="mt-1.5 flex flex-wrap items-center gap-2 text-[10px] leading-relaxed text-muted">
                        <span>
                          {suggestedMatter
                            ? `Read from your files: ${suggestedMatter.label}`
                            : "Add files to read a matter type, or type your own."}
                        </span>
                        {suggestedMatter && suggestedMatter.label !== matterType.trim() && (
                          <button
                            onClick={() => {
                              setMatterType(suggestedMatter.label);
                              setCategory(suggestedMatter.category);
                            }}
                            className="font-mono text-[9px] uppercase tracking-[0.12em] text-brass hover:text-[#d8b25a]"
                          >
                            Use it
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3">
                    <label htmlFor="custom-notes" className="rule-label mb-2 block text-muted">
                      What should the simulation focus on? (optional)
                    </label>
                    <textarea
                      id="custom-notes"
                      rows={3}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder="e.g. The search of the car, the missing body camera footage, and a client who wants to keep their job."
                      className="w-full resize-none rounded-sm border border-line-soft bg-ink-2 px-3 py-2.5 text-sm leading-relaxed text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
                    />
                  </div>
                </div>

                <Panel className="p-4">
                  <Rule className="text-muted">How the file is used</Rule>
                  <ul className="mt-2 space-y-2 text-[11px] leading-relaxed text-muted">
                    <li>
                      Text from PDFs, DOCX and plain text becomes the facts, the case
                      theory, and the exhibit list.
                    </li>
                    <li>Photos are filed as exhibits and shown in the case file.</li>
                    <li>
                      Files in other formats are kept by name and treated as exhibits.
                    </li>
                    <li>The charge and statutes come from {state.name}.</li>
                  </ul>
                  <div className="mt-4 border-t border-line-soft pt-3">
                    <div className="font-mono text-[8px] uppercase tracking-[0.14em] text-brass/80">
                      In the file
                    </div>
                    <div className="mt-1 font-serif text-2xl text-parchment">
                      {customFiles.length}
                      <span className="text-sm text-muted"> / {fileLimit}</span>
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">
                      files
                    </div>
                  </div>
                  <p className="mt-3 text-[10px] leading-relaxed text-muted/80">
                    Files are read for this session only. Do not upload confidential
                    material you are not allowed to share.
                  </p>
                </Panel>
              </div>
            ) : mode === "random" ? (
              <div className="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
                <Panel className="p-6">
                  <Rule>Random draw</Rule>
                  <p className="mt-3 font-serif text-xl leading-snug text-parchment">
                    One case will be drawn from {state.name}, with no preview of the
                    charge.
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Random draws are the closest thing to a public defender&apos;s
                    morning calendar. You will still see the client&apos;s file before
                    your first decision.
                  </p>
                </Panel>
                <Panel className="p-5">
                  <Rule className="text-muted">Also on the calendar</Rule>
                  <ul className="mt-3 space-y-2">
                    {ALL_PACKS.slice(0, 6).map((pack) => (
                      <li key={pack.id} className="flex items-baseline justify-between gap-3">
                        <span className="truncate text-xs text-parchment-dim">{pack.title}</span>
                        <span className="font-mono text-[9px] uppercase tracking-widest text-muted">
                          {CATEGORY_META[pack.category].short}
                        </span>
                      </li>
                    ))}
                  </ul>
                </Panel>
              </div>
            ) : (
              <div className="mt-6">
                <div className="flex flex-wrap gap-2">
                  {CATEGORY_ORDER.map((key) => (
                    <button
                      key={key}
                      onClick={() => {
                        setCategory(key);
                        setSelectedPackId("");
                      }}
                      className={`rounded-full border px-4 py-1.5 text-xs transition ${
                        category === key
                          ? "border-brass bg-brass/10 text-brass"
                          : "border-line-soft text-muted hover:border-line hover:text-parchment"
                      }`}
                    >
                      {CATEGORY_META[key].label}
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  <label htmlFor="charge" className="rule-label mb-2 block text-muted">
                    Describe the charge or issue
                  </label>
                  <input
                    id="charge"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSelectedPackId("");
                    }}
                    placeholder={
                      category === "dui"
                        ? "e.g. second DUI, breath test refusal"
                        : category === "theft"
                          ? "e.g. shoplifting, employee theft, burglary"
                          : category === "drug"
                            ? "e.g. possession, car search, warrant"
                            : "e.g. bar fight, self-defense, domestic call"
                    }
                    className="w-full rounded-sm border border-line-soft bg-ink-2 px-3 py-3 text-sm text-parchment placeholder:text-muted/50 focus:border-brass/60 focus:outline-none"
                  />
                  {query.trim() && (
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em]">
                      {matched ? (
                        <span className="text-sage">
                          Match found · {matched.pack.title}
                        </span>
                      ) : (
                        <span className="text-brass">
                          No exact case on file. Closest: {packs[0]?.title}
                        </span>
                      )}
                    </p>
                  )}
                </div>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {packs.map((pack) => {
                    const active = activePack?.id === pack.id;
                    return (
                      <button
                        key={pack.id}
                        onClick={() => {
                          setSelectedPackId(pack.id);
                          setQuery(pack.title);
                        }}
                        className={`rounded-md border p-4 text-left transition ${
                          active
                            ? "border-brass bg-brass/[0.07]"
                            : "border-line-soft bg-panel/70 hover:border-line"
                        }`}
                      >
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="font-serif text-lg text-parchment">
                            {pack.title}
                          </span>
                          <span className="shrink-0 font-mono text-[9px] uppercase tracking-widest text-muted">
                            {CATEGORY_META[pack.category].short}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-muted">
                          {pack.tagline}
                        </p>
                        <div className="mt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-brass/80">
                          {pack.client.name} · {pack.client.age}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="font-serif text-3xl text-parchment sm:text-4xl">
              Ready to take the case.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
              These facts are fictional, but the procedure and statutes come from{" "}
              {state.name}. Check them as you go.
            </p>

            <Panel className="mt-7 overflow-hidden">
              <div className="grid divide-y divide-line-soft sm:grid-cols-2 sm:divide-x sm:divide-y-0">
                <div className="p-6">
                  <Rule>Jurisdiction</Rule>
                  <div className="mt-3 font-serif text-2xl text-parchment">{state.name}</div>
                  <div className="mt-1 text-xs text-muted">
                    {court === "limited" ? state.limitedCourt : state.trialCourt} ·{" "}
                    {state.prosecutor}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-brass/90">
                    {trial === "bench" ? "Bench trial · judge alone" : "Jury trial"}
                  </div>
                  <a
                    href={state.codeSource.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-block border-b border-brass/40 pb-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-brass/90 hover:text-brass"
                  >
                    Official code ↗
                  </a>
                </div>
                <div className="p-6">
                  <Rule>Representation</Rule>
                  <div className="mt-3 font-serif text-2xl text-parchment">
                    {mode === "random"
                      ? "Random docket"
                      : mode === "custom"
                        ? "Built from your files"
                        : activePack?.title}
                  </div>
                  <div className="mt-1 text-xs text-muted">
                    {mode === "random"
                      ? `One case drawn from ${ALL_PACKS.length} files`
                      : mode === "custom"
                        ? `${customFiles.length} ${customFiles.length === 1 ? "file" : "files"} · ${matterType.trim() || CATEGORY_META[category].label}`
                        : activePack?.tagline}
                  </div>
                  {proSe && (
                    <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-brass">
                      Self-represented · no lawyer
                    </div>
                  )}
                  {student.trim() && (
                    <div className="mt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                      {proSe ? "Self-represented" : "Attorney"} · {student.trim()}
                    </div>
                  )}
                </div>
              </div>
              <div className="border-t border-line-soft bg-ink-2/60 px-6 py-4">
                <div className="grid gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:grid-cols-3">
                  <div>9 stages</div>
                  <div>9 decisions · 3 options each</div>
                  <div>1 written debrief</div>
                </div>
              </div>
            </Panel>

            <p className="mt-4 text-[11px] leading-relaxed text-muted/80">
              Study aid only, not legal advice. Penalties and procedure are simplified
              for teaching. Verify each citation against the official code before you
              rely on it.
            </p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="mt-10 flex items-center justify-between border-t border-line-soft pt-5">
        <button
          onClick={() => (step === 0 ? onBack() : setStep(step - 1))}
          className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted transition hover:text-parchment"
        >
          {step === 0 ? "Cancel" : "← Back"}
        </button>
        <div className="flex items-center gap-5">
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-muted sm:inline">
            {step + 1} / 4
          </span>
          {step < 3 ? (
            <button
              onClick={() => setStep(step + 1)}
              disabled={step === 2 && mode === "custom" && customFiles.length === 0}
              className="rounded-sm bg-brass px-6 py-2.5 text-sm font-medium text-ink transition enabled:hover:bg-[#d8b25a] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Continue
            </button>
          ) : (
            <button
              onClick={begin}
              className="rounded-sm bg-brass px-6 py-2.5 text-sm font-medium text-ink transition hover:bg-[#d8b25a]"
            >
              Begin representation
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
