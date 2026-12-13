import * as THREE from "three";
import {
  buildCharacter,
  buildWorld,
  type BuiltWorld,
  type CharacterRig,
  type Collider,
  type InteriorId,
  type Interactable,
  type LocationId,
} from "./buildings";
import { NPCS, type NpcDef } from "./npcs";
import { createAmbientSound, type AmbientSound, suspenseCue, type StoryMilestone } from "./atmosphere";

export type ViewMode = "third" | "first";

export interface WorldEvents {
  onPrompt: (label: string | null) => void;
  onLocation: (location: LocationId) => void;
  onStation: (station: "library" | "home" | "court") => void;
  onNpc: (npcId: string) => void;
  onLock: (locked: boolean) => void;
  onView: (view: ViewMode) => void;
  onStoryCue?: (milestone: StoryMilestone, text: string) => void;
  isNpcSpeaking?: (npcId: string) => boolean;
  isLocationUnlocked: (location: LocationId) => boolean;
  lockedLocationReason: (location: LocationId) => string | null;
}

export interface WorldHandle {
  dispose: () => void;
  setPaused: (paused: boolean) => void;
  travel: (location: LocationId) => void;
  toggleView: () => void;
  getView: () => ViewMode;
  lock: () => void;
  playStoryCue: (milestone: StoryMilestone) => void;
  playClueCue: () => void;
  setSoundEnabled: (enabled: boolean) => void;
}

const PLAYER_RADIUS = 0.45;
const NO_COLLIDERS: Collider[] = [];
const TOWN_SPAWN = { x: 0, z: 16, yaw: 0 };
const RETURN_POINTS: Record<InteriorId, { x: number; z: number; yaw: number }> = {
  library: { x: -27.2, z: -2, yaw: -Math.PI / 2 },
  home: { x: 32.6, z: 2, yaw: Math.PI / 2 },
  court: { x: 0, z: -24.2, yaw: Math.PI },
  diner: { x: -24, z: 33.4, yaw: Math.PI },
  market: { x: 24, z: 33.4, yaw: Math.PI },
  police: { x: -39.4, z: -24, yaw: Math.PI / 2 },
  motel: { x: 38.4, z: -24, yaw: -Math.PI / 2 },
};

const INTERIOR_IDS: InteriorId[] = [
  "library",
  "home",
  "court",
  "diner",
  "market",
  "police",
  "motel",
];

export function createWorld(canvas: HTMLCanvasElement, events: WorldEvents): WorldHandle {
  const audio: AmbientSound | null = createAmbientSound();
  let lastCue: StoryMilestone | null = null;
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.52;

  const scene = new THREE.Scene();
  const sky = new THREE.Color(0x273240);
  scene.background = sky;
  scene.fog = new THREE.FogExp2(0x3d4a57, 0.004);

  const camera = new THREE.PerspectiveCamera(64, 1, 0.1, 300);
  camera.rotation.order = "YXZ";

  scene.add(new THREE.HemisphereLight(0xb8c7dc, 0x4a5059, 1.28));
  const sun = new THREE.DirectionalLight(0xe8c9a2, 1.02);
  sun.position.set(-28, 18, -35);
  scene.add(sun);

  const starPositions: number[] = [];
  let starSeed = 47291;
  const starRandom = () => {
    starSeed = (starSeed * 1664525 + 1013904223) % 4294967296;
    return starSeed / 4294967296;
  };
  for (let i = 0; i < 150; i += 1) {
    const theta = starRandom() * Math.PI * 2;
    const y = 30 + starRandom() * 95;
    const radius = 145 + starRandom() * 20;
    starPositions.push(Math.cos(theta) * radius, y, Math.sin(theta) * radius);
  }
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xd7d9df, size: 0.65, transparent: true, opacity: 0.7, sizeAttenuation: false }));
  scene.add(stars);
  const moon = new THREE.Mesh(new THREE.SphereGeometry(3.2, 16, 12), new THREE.MeshBasicMaterial({ color: 0xe4d9c2 }));
  moon.position.set(-62, 47, -112);
  scene.add(moon);
  const moonGlow = new THREE.PointLight(0x9eabc2, 18, 85, 2);
  moonGlow.position.copy(moon.position);
  scene.add(moonGlow);

  const built: BuiltWorld = buildWorld(scene);
  scene.add(built.character.group);

  // People
  const npcs: { def: NpcDef; rig: CharacterRig; baseY: number }[] = NPCS.map((def) => {
    const rig = buildCharacter(def.palette);
    const baseY = def.pose === "sit" ? (def.sitY ?? -0.28) : 0;
    if (def.pose === "sit") {
      rig.leftLeg.rotation.x = -1.45;
      rig.rightLeg.rotation.x = -1.45;
      rig.leftArm.rotation.x = -0.3;
      rig.rightArm.rotation.x = -0.3;
    }
    rig.group.position.set(def.x, baseY, def.z);
    rig.group.rotation.y = def.yaw;
    scene.add(rig.group);
    return { def, rig, baseY };
  });

  const npcInteractables: Interactable[] = npcs.map(({ def }) => ({
    id: `npc-${def.id}`,
    label: `Talk to ${def.name} · ${def.role}`,
    kind: "npc",
    location: def.location,
    x: def.x,
    z: def.z,
    radius: 2.9,
    npcId: def.id,
  }));

  // Wayfinding markers on doors and desks.
  const markers: { mesh: THREE.Mesh; baseY: number; phase: number }[] = [];
  const ringMat = new THREE.MeshBasicMaterial({
    color: 0xc8a24a,
    transparent: true,
    opacity: 0.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const diamondMat = new THREE.MeshBasicMaterial({ color: 0xe3c274 });
  // People block the player, so nobody walks through anybody.
  for (const npc of npcs) {
    const footprint = {
      minX: npc.def.x - 0.42,
      maxX: npc.def.x + 0.42,
      minZ: npc.def.z - 0.42,
      maxZ: npc.def.z + 0.42,
    };
    if (npc.def.location === "town") {
      built.colliders.push(footprint);
    } else {
      const spec = built.interiors[npc.def.location];
      spec.colliders = spec.colliders ?? [];
      spec.colliders.push(footprint);
    }
  }

  const allInteractables: Interactable[] = [
    ...built.interactables,
    ...Object.values(built.interiors).flatMap((i) =>
      i.station ? [i.station, i.exit] : [i.exit],
    ),
    ...npcInteractables,
  ];
  for (const item of allInteractables) {
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.15, 14), ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(item.x, 0.04, item.z);
    scene.add(ring);

    if (item.kind === "enter" || item.kind === "station") {
      const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), diamondMat);
      const baseY = 3.1;
      diamond.position.set(item.x, baseY, item.z);
      scene.add(diamond);
      markers.push({ mesh: diamond, baseY, phase: item.x + item.z });
    }
  }

  const player = {
    x: TOWN_SPAWN.x,
    z: TOWN_SPAWN.z,
    yaw: TOWN_SPAWN.yaw,
    pitch: 0.02,
    walkPhase: 0,
    speedBlend: 0,
  };
  let location: LocationId = "town";
  let paused = false;
  let view: ViewMode = "third";
  let locked = false;
  let promptLabel: string | null = null;
  let active: Interactable | null = null;

  const keys = new Set<string>();
  const clock = new THREE.Clock();

  function currentInteractables(): Interactable[] {
    const people = npcInteractables.filter((item) => item.location === location);
    const list =
      location === "town"
        ? [...built.interactables, ...people]
        : [built.interiors[location].station, built.interiors[location].exit, ...people].filter(
            (item): item is Interactable => Boolean(item),
          );
    const unlocked = list.map((item) => {
      if (item.kind !== "enter" || events.isLocationUnlocked(item.location)) return item;
      const reason = events.lockedLocationReason(item.location);
      return reason ? { ...item, label: `${item.label} · ${reason}` } : item;
    });
    return unlocked;
  }

  function boundsFor(loc: LocationId) {
    if (loc === "town") return { minX: -78, maxX: 78, minZ: -78, maxZ: 78 };
    return built.interiors[loc].bounds;
  }

  function blocked(x: number, z: number): boolean {
    const b = boundsFor(location);
    if (x < b.minX + PLAYER_RADIUS || x > b.maxX - PLAYER_RADIUS) return true;
    if (z < b.minZ + PLAYER_RADIUS || z > b.maxZ - PLAYER_RADIUS) return true;
    if (location !== "town") {
      for (const c of built.interiors[location].colliders ?? NO_COLLIDERS) {
        if (
          x > c.minX - PLAYER_RADIUS &&
          x < c.maxX + PLAYER_RADIUS &&
          z > c.minZ - PLAYER_RADIUS &&
          z < c.maxZ + PLAYER_RADIUS
        ) {
          return true;
        }
      }
      for (const npc of npcs) {
        if (npc.def.location !== location) continue;
        const radius = 0.48;
        if (Math.hypot(x - npc.def.x, z - npc.def.z) < PLAYER_RADIUS + radius) return true;
      }
      return false;
    }
    for (const c of built.colliders) {
      if (
        x > c.minX - PLAYER_RADIUS &&
        x < c.maxX + PLAYER_RADIUS &&
        z > c.minZ - PLAYER_RADIUS &&
        z < c.maxZ + PLAYER_RADIUS
      ) {
        return true;
      }
    }
    for (const npc of npcs) {
      if (npc.def.location !== "town") continue;
      const radius = 0.48;
      if (Math.hypot(x - npc.def.x, z - npc.def.z) < PLAYER_RADIUS + radius) return true;
    }
    return false;
  }

  function setPrompt(label: string | null) {
    if (label === promptLabel) return;
    promptLabel = label;
    events.onPrompt(label);
  }

  function findActive(): Interactable | null {
    let best: Interactable | null = null;
    let bestDist = Infinity;
    for (const item of currentInteractables()) {
      const d = Math.hypot(item.x - player.x, item.z - player.z);
      if (d <= item.radius && d < bestDist) {
        best = item;
        bestDist = d;
      }
    }
    return best;
  }

  // Point lights are global to the scene, so only the current room keeps them on.
  const interiorLights: Record<InteriorId, THREE.PointLight[]> = {
    library: [],
    home: [],
    court: [],
    diner: [],
    market: [],
    police: [],
    motel: [],
  };
  for (const key of INTERIOR_IDS) {
    built.interiors[key].group.traverse((object) => {
      if ((object as THREE.PointLight).isPointLight) {
        interiorLights[key].push(object as THREE.PointLight);
      }
    });
    for (const light of interiorLights[key]) light.visible = false;
  }

  function syncRoomLights() {
    for (const key of INTERIOR_IDS) {
      for (const light of interiorLights[key]) light.visible = location === key;
    }
  }

  function applyLocation(loc: LocationId) {
    const previousLocation = location;
    location = loc;
    camera.fov = loc === "town" ? 64 : 74;
    const mood = loc === "police" ? 0x354652 : loc === "motel" ? 0x4b3f4b : loc === "court" ? 0x3f404e : 0x40505f;
    scene.fog = new THREE.FogExp2(mood, loc === "town" ? 0.003 : 0.006);
    camera.updateProjectionMatrix();
    syncRoomLights();
    events.onLocation(loc);
    audio?.setLocation(loc);
    if (previousLocation !== loc && audio?.isEnabled() && (loc === "police" || loc === "motel")) {
      const cueId = loc === "police" ? "police-arrival" : "motel-arrival";
      const cue = suspenseCue(cueId);
      audio.playCue(cueId);
      events.onStoryCue?.(cueId, cue.text);
    }
    events.onPrompt(null);
    promptLabel = null;
    active = null;
    keys.clear();
  }

  function travel(loc: LocationId) {
    if (loc === "town") {
      const from = location === "town" ? null : RETURN_POINTS[location];
      const point = from ?? TOWN_SPAWN;
      player.x = point.x;
      player.z = point.z;
      player.yaw = point.yaw;
    } else {
      const spec = built.interiors[loc];
      player.x = spec.spawn.x;
      player.z = spec.spawn.z;
      player.yaw = 0;
    }
    player.pitch = 0.02;
    applyLocation(loc);
    // Snap camera so the transition does not sweep across the world.
    updateCamera(1);
  }

  function interact() {
    if (paused) return;
    if (!active) return;
    if (active.kind === "enter") {
      if (!events.isLocationUnlocked(active.location)) {
        events.onPrompt(events.lockedLocationReason(active.location) ?? "This lead is not open yet");
        return;
      }
      travel(active.location);
      return;
    }
    if (active.kind === "exit") {
      travel("town");
      return;
    }
    if (active.kind === "npc" && active.npcId) {
      events.onNpc(active.npcId);
      return;
    }
    events.onStation(active.location as "library" | "home" | "court");
  }

  function updateCamera(dt: number) {
    if (view === "first") {
      camera.position.set(player.x, 1.62, player.z);
      camera.rotation.set(player.pitch, player.yaw, 0);
      return;
    }
    const distance = location === "town" ? 4.4 : 3.4;
    const elevation = (location === "town" ? 0.2 : 0.42) + player.pitch * 0.55;
    const cos = Math.cos(elevation);
    let targetX = player.x + Math.sin(player.yaw) * distance * cos;
    let targetZ = player.z + Math.cos(player.yaw) * distance * cos;
    if (location !== "town") {
      const b = built.interiors[location].bounds;
      targetX = Math.max(b.minX + 0.4, Math.min(b.maxX - 0.4, targetX));
      targetZ = Math.max(b.minZ + 0.4, Math.min(b.maxZ - 0.4, targetZ));
    }
    // In a tight room the camera lifts instead of sitting in the player's back.
    const camDistXZ = Math.hypot(targetX - player.x, targetZ - player.z);
    const lift = Math.max(0, distance - camDistXZ) * 0.55;
    const targetY = 1.15 + Math.sin(elevation) * camDistXZ + lift;
    const smooth = 1 - Math.exp(-dt * 12);
    camera.position.x += (targetX - camera.position.x) * smooth;
    camera.position.y += (targetY - camera.position.y) * smooth;
    camera.position.z += (targetZ - camera.position.z) * smooth;
    camera.lookAt(player.x, 1.35, player.z);
  }

  function step(dt: number) {
    if (!paused) {
      // WASD turns the view. Arrow keys move the player.
      const lookSpeed = 1.9;
      if (keys.has("KeyA")) player.yaw += lookSpeed * dt;
      if (keys.has("KeyD")) player.yaw -= lookSpeed * dt;
      if (keys.has("KeyW")) player.pitch += lookSpeed * 0.6 * dt;
      if (keys.has("KeyS")) player.pitch -= lookSpeed * 0.6 * dt;
      player.pitch = Math.max(-0.55, Math.min(0.62, player.pitch));

      let forward = 0;
      let strafe = 0;
      if (keys.has("ArrowUp") || keys.has("Numpad8") || keys.has("Up")) forward += 1;
      if (keys.has("ArrowDown") || keys.has("Numpad2") || keys.has("Down")) forward -= 1;
      if (keys.has("ArrowLeft") || keys.has("Numpad4") || keys.has("Left")) strafe -= 1;
      if (keys.has("ArrowRight") || keys.has("Numpad6") || keys.has("Right")) strafe += 1;
      if (keys.has("Numpad7")) { forward += 1; strafe -= 1; }
      if (keys.has("Numpad9")) { forward += 1; strafe += 1; }
      if (keys.has("Numpad1")) { forward -= 1; strafe -= 1; }
      if (keys.has("Numpad3")) { forward -= 1; strafe += 1; }

      const sprint = keys.has("ShiftLeft") || keys.has("ShiftRight");
      const speed = sprint ? 7.2 : 4.1;
      let moving = false;

      if (forward !== 0 || strafe !== 0) {
        const len = Math.hypot(forward, strafe);
        forward /= len;
        strafe /= len;
        const sin = Math.sin(player.yaw);
        const cos = Math.cos(player.yaw);
        // Camera forward is (-sin, -cos); right is (cos, -sin).
        const dx = (-sin * forward + cos * strafe) * speed * dt;
        const dz = (-cos * forward - sin * strafe) * speed * dt;

        if (!blocked(player.x + dx, player.z)) player.x += dx;
        if (!blocked(player.x, player.z + dz)) player.z += dz;
        moving = true;

        const targetFacing = Math.atan2(dx, dz);
        let delta = targetFacing - built.character.group.rotation.y;
        delta = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
        built.character.group.rotation.y +=
          (Math.abs(delta) > Math.PI ? delta + Math.PI * 2 : delta) * Math.min(1, dt * 12);
      }

      player.speedBlend += ((moving ? (sprint ? 1.35 : 1) : 0) - player.speedBlend) * Math.min(1, dt * 8);
      player.walkPhase += dt * (moving ? (sprint ? 11 : 8) : 0);

      const swing = Math.sin(player.walkPhase) * 0.65 * Math.min(1, player.speedBlend);
      built.character.leftLeg.rotation.x = swing;
      built.character.rightLeg.rotation.x = -swing;
      built.character.leftArm.rotation.x = -swing * 0.8;
      built.character.rightArm.rotation.x = swing * 0.8;
      built.character.torso.position.y = Math.abs(Math.cos(player.walkPhase)) * 0.03 * player.speedBlend;

      if (!moving) {
        const idle = 1 - Math.min(1, dt * 6);
        built.character.leftLeg.rotation.x *= idle;
        built.character.rightLeg.rotation.x *= idle;
        built.character.leftArm.rotation.x *= idle;
        built.character.rightArm.rotation.x *= idle;
      }

      built.character.group.position.set(player.x, 0, player.z);
      if (!moving) {
        let delta = player.yaw + Math.PI - built.character.group.rotation.y;
        delta = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
        built.character.group.rotation.y += delta * Math.min(1, dt * 6);
      }
      built.character.group.visible = view === "third";

      active = findActive();
      setPrompt(active ? `${active.label}` : null);

      updateCamera(dt);
    }

    const t = clock.elapsedTime;
    for (const npc of npcs) {
      const distance = Math.hypot(npc.def.x - player.x, npc.def.z - player.z);
      // A seated person stays on the seat and keeps facing the table.
      if (npc.def.pose !== "sit") {
        if (distance < 7) {
          const target = Math.atan2(player.x - npc.def.x, player.z - npc.def.z);
          let delta = target - npc.rig.group.rotation.y;
          delta = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
          npc.rig.group.rotation.y += delta * Math.min(1, dt * 4);
        } else {
          let delta = npc.def.yaw - npc.rig.group.rotation.y;
          delta = ((delta + Math.PI) % (Math.PI * 2)) - Math.PI;
          npc.rig.group.rotation.y += delta * Math.min(1, dt * 1.5);
        }
      }
      npc.rig.group.position.y = npc.baseY + Math.sin(t * 1.3 + npc.def.x) * 0.012;
      const speaking = events.isNpcSpeaking?.(npc.def.id) ?? false;
      const attentive = distance < 7 || speaking;
      const blink = Math.sin(t * (speaking ? 4.2 : 1.1) + npc.def.x * 2.1) > 0.992;
      const eyeScale = blink ? 0.12 : attentive ? 1 : 0.82;
      for (const eye of npc.rig.eyes) eye.scale.y += (eyeScale - eye.scale.y) * Math.min(1, dt * 18);
      npc.rig.mouth.scale.y += ((speaking ? 1.55 : 1) - npc.rig.mouth.scale.y) * Math.min(1, dt * 12);
      npc.rig.mouth.scale.x += ((attentive ? 1.18 : 0.9) - npc.rig.mouth.scale.x) * Math.min(1, dt * 5);
      npc.rig.brows.forEach((brow, index) => {
        const target = speaking ? (index === 0 ? -0.12 : 0.12) : attentive ? 0 : (index === 0 ? -0.05 : 0.05);
        brow.rotation.z += (target - brow.rotation.z) * Math.min(1, dt * 6);
      });
    }
    for (const marker of markers) {
      marker.mesh.position.y = marker.baseY + Math.sin(t * 2 + marker.phase) * 0.12;
      marker.mesh.rotation.y += dt * 1.2;
    }
    ringMat.opacity = 0.3 + Math.sin(t * 2.4) * 0.12;
  }

  const CONTROL_KEYS = [
    "ArrowUp",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "Numpad1",
    "Numpad2",
    "Numpad3",
    "Numpad4",
    "Numpad6",
    "Numpad7",
    "Numpad8",
    "Numpad9",
    "KeyW",
    "KeyA",
    "KeyS",
    "KeyD",
    "Space",
  ];

  // Some browsers and keyboards report no event.code. Fall back to event.key.
  function keyCode(event: KeyboardEvent): string {
    if (event.code) return event.code;
    const key = event.key;
    if (!key) return "";
    if (key === " ") return "Space";
    if (key.length === 1) return `Key${key.toUpperCase()}`;
    return key;
  }

  function onKeyDown(event: KeyboardEvent) {
    if (paused) return;
    const code = keyCode(event);
    if (CONTROL_KEYS.includes(code)) event.preventDefault();
    // The first control key press also starts play, so the keys answer at once.
    if (!locked) {
      if (!CONTROL_KEYS.includes(code) && code !== "KeyV") return;
      lock();
    }
    if (code === "Space") {
      audio?.start();
      interact();
      return;
    }
    if (code === "KeyV") {
      audio?.start();
      toggleView();
      return;
    }
    keys.add(code);
  }

  function onKeyUp(event: KeyboardEvent) {
    keys.delete(keyCode(event));
  }

  function lock() {
    if (locked) return;
    locked = true;
    events.onLock(true);
  }

  function toggleView() {
    view = view === "third" ? "first" : "third";
    built.character.group.visible = view === "third";
    events.onView(view);
    updateCamera(1);
  }

  function onResize() {
    const parent = canvas.parentElement;
    const width = parent?.clientWidth ?? window.innerWidth;
    const height = parent?.clientHeight ?? window.innerHeight;
    renderer.setSize(width, height, false);
    camera.aspect = width / Math.max(1, height);
    camera.updateProjectionMatrix();
  }

  window.addEventListener("keydown", onKeyDown, true);
  window.addEventListener("keyup", onKeyUp, true);
  window.addEventListener("resize", onResize);

  const observer =
    typeof ResizeObserver !== "undefined" ? new ResizeObserver(onResize) : null;
  if (canvas.parentElement && observer) observer.observe(canvas.parentElement);

  onResize();
  updateCamera(1);

  let frame = 0;
  let running = true;

  function loop() {
    if (!running) return;
    frame = requestAnimationFrame(loop);
    const dt = Math.min(0.05, clock.getDelta());
    step(dt);
    renderer.render(scene, camera);
  }
  loop();

  return {
    dispose() {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("keyup", onKeyUp, true);
      window.removeEventListener("resize", onResize);
      observer?.disconnect();
      audio?.dispose();
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        const material = mesh.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(material)) {
          material.forEach((m) => {
            const map = (m as THREE.MeshLambertMaterial).map;
            if (map) map.dispose();
            m.dispose();
          });
        } else if (material) {
          const map = (material as THREE.MeshLambertMaterial).map;
          if (map) map.dispose();
          material.dispose();
        }
      });
      renderer.dispose();
    },
    setPaused(next: boolean) {
      paused = next;
      if (next) {
        keys.clear();
        setPrompt(null);
      } else {
        active = findActive();
        setPrompt(active ? active.label : null);
      }
    },
    travel,
    toggleView,
    getView: () => view,
    lock,
    playStoryCue(milestone) {
      if (lastCue === milestone) return;
      lastCue = milestone;
      const cue = suspenseCue(milestone);
      audio?.playCue(milestone);
      events.onStoryCue?.(milestone, cue.text);
    },
    playClueCue() {
      if (!audio?.isEnabled()) return;
      const cue = suspenseCue("clue");
      audio.playCue("clue");
      events.onStoryCue?.("clue", cue.text);
    },
    setSoundEnabled(enabled) {
      audio?.setEnabled(enabled);
      if (enabled) audio?.start();
    },
  };
}
