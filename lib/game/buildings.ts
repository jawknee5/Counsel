import * as THREE from "three";
import { sealTexture, signTexture, surface } from "./textures";
import { buildStreet } from "./street";

export const LOCATION_LABEL: Record<LocationId, string> = {
  town: "Town square",
  library: "Law library",
  home: "Your home",
  court: "County courthouse",
  diner: "Copper Kettle diner",
  market: "Rite Stop market",
  police: "Police station",
  motel: "Sunset Motel",
};

export type LocationId =
  | "town"
  | "library"
  | "home"
  | "court"
  | "diner"
  | "market"
  | "police"
  | "motel";

export type InteriorId = Exclude<LocationId, "town">;

export interface Collider {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
}

export interface Interactable {
  id: string;
  label: string;
  kind: "enter" | "exit" | "station" | "npc";
  location: LocationId;
  x: number;
  z: number;
  radius: number;
  npcId?: string;
}

export interface InteriorSpec {
  group: THREE.Group;
  spawn: { x: number; z: number };
  bounds: { minX: number; maxX: number; minZ: number; maxZ: number };
  station?: Interactable;
  exit: Interactable;
  colliders?: Collider[];
}

export interface CharacterRig {
  group: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  torso: THREE.Group;
}

export interface BuiltWorld {
  colliders: Collider[];
  interactables: Interactable[];
  interiors: Record<InteriorId, InteriorSpec>;
  character: CharacterRig;
}

function lambert(color: number): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ color });
}

function textured(name: string, rx: number, ry: number, tint = 0xffffff): THREE.MeshLambertMaterial {
  return new THREE.MeshLambertMaterial({ map: surface(name, rx, ry), color: tint });
}

function box(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.position.set(x, y, z);
  return mesh;
}

function addBox(
  parent: THREE.Object3D,
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x = 0,
  y = 0,
  z = 0,
  rotY = 0,
): THREE.Mesh {
  const mesh = box(w, h, d, mat, x, y, z);
  mesh.rotation.y = rotY;
  parent.add(mesh);
  return mesh;
}

function signBoard(
  parent: THREE.Object3D,
  text: string,
  sub: string,
  w: number,
  h: number,
  x: number,
  y: number,
  z: number,
  rotY = 0,
): void {
  const tex = signTexture(text, { width: 256, height: 64, sub });
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: tex }),
  );
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  parent.add(mesh);
}

function fakeShadow(radius: number): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 12),
    new THREE.MeshBasicMaterial({
      color: 0x0a0d0a,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.02;
  return mesh;
}

function tree(x: number, z: number, scale: number, parent: THREE.Group): void {
  const g = new THREE.Group();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(0.23, 0.32, 2.4, 5),
    lambert(0x5a4330),
  );
  trunk.position.y = 1.2;
  g.add(trunk);
  const leafMat = lambert(0x4d6b3f);
  const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(1.9, 0), leafMat);
  canopy.position.y = 3.4;
  canopy.rotation.set(0.3, 0.7, 0.1);
  g.add(canopy);
  const canopy2 = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), lambert(0x577743));
  canopy2.position.set(0.9, 4.3, 0.3);
  g.add(canopy2);
  g.position.set(x, 0, z);
  g.scale.setScalar(scale);
  g.add(fakeShadow(1.6));
  parent.add(g);
}

function lamp(x: number, z: number, parent: THREE.Group): void {
  const g = new THREE.Group();
  addBox(g, 0.18, 4.6, 0.18, lambert(0x24282a), 0, 2.3, 0);
  addBox(g, 1.1, 0.14, 0.14, lambert(0x24282a), 0.5, 4.55, 0);
  const bulb = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.3, 0.42),
    new THREE.MeshBasicMaterial({ color: 0xffe6ae }),
  );
  bulb.position.set(1.02, 4.4, 0);
  g.add(bulb);
  g.position.set(x, 0, z);
  g.add(fakeShadow(0.5));
  parent.add(g);
}

function car(x: number, z: number, colour: number, parent: THREE.Group): void {
  const g = new THREE.Group();
  addBox(g, 3.9, 0.8, 1.8, lambert(colour), 0, 0.62, 0);
  addBox(g, 2.1, 0.7, 1.6, lambert(0x2c3a40), -0.2, 1.3, 0);
  addBox(g, 2.0, 0.06, 1.5, lambert(0xa8bcc0), -0.2, 1.66, 0);
  const wheelGeo = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 8);
  const wheelMat = lambert(0x14171a);
  for (const wx of [-1.25, 1.25]) {
    for (const wz of [-0.92, 0.92]) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.34, wz);
      g.add(wheel);
    }
  }
  g.position.set(x, 0, z);
  g.rotation.y = Math.PI / 2;
  g.add(fakeShadow(2));
  parent.add(g);
}

function pediment(w: number, h: number, d: number, mat: THREE.Material): THREE.Mesh {
  const shape = new THREE.Shape();
  shape.moveTo(-w / 2, 0);
  shape.lineTo(w / 2, 0);
  shape.lineTo(0, h);
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, { depth: d, bevelEnabled: false });
  geo.translate(0, 0, -d / 2);
  return new THREE.Mesh(geo, mat);
}

/* ------------------------------------------------------------------ */
/* Outside                                                             */
/* ------------------------------------------------------------------ */

function buildTown(scene: THREE.Scene): {
  colliders: Collider[];
  interactables: Interactable[];
} {
  const colliders: Collider[] = [];
  const interactables: Interactable[] = [];
  const town = new THREE.Group();
  scene.add(town);

  // Ground
  const grass = new THREE.Mesh(
    new THREE.PlaneGeometry(220, 220),
    new THREE.MeshLambertMaterial({ map: surface("lawn", 56, 56) }),
  );
  grass.rotation.x = -Math.PI / 2;
  town.add(grass);

  // Plaza and road
  const plaza = new THREE.Mesh(
    new THREE.PlaneGeometry(86, 86),
    new THREE.MeshLambertMaterial({ map: surface("concrete", 22, 22) }),
  );
  plaza.rotation.x = -Math.PI / 2;
  plaza.position.set(0, 0.01, 0);
  town.add(plaza);

  const walk = new THREE.Mesh(
    new THREE.PlaneGeometry(8, 78),
    new THREE.MeshLambertMaterial({ map: surface("asphalt", 2, 18) }),
  );
  walk.rotation.x = -Math.PI / 2;
  walk.position.set(0, 0.02, -14);
  town.add(walk);

  // Fountain
  const fountain = new THREE.Group();
  const ring = new THREE.Mesh(
    new THREE.CylinderGeometry(4.2, 4.4, 0.7, 12),
    textured("stone", 3, 1),
  );
  ring.position.y = 0.35;
  fountain.add(ring);
  const water = new THREE.Mesh(
    new THREE.CylinderGeometry(3.7, 3.7, 0.18, 12),
    new THREE.MeshBasicMaterial({ color: 0x4a6f78 }),
  );
  water.position.y = 0.72;
  fountain.add(water);
  const column = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.7, 2.1, 8),
    textured("stone", 1, 1),
  );
  column.position.y = 1.6;
  fountain.add(column);
  const bowl = new THREE.Mesh(
    new THREE.CylinderGeometry(1.3, 0.6, 0.35, 8),
    textured("stone", 1, 1),
  );
  bowl.position.y = 2.6;
  fountain.add(bowl);
  // Off the central path, so the walk to the courthouse stays clear.
  fountain.position.set(-13, 0, -10);
  town.add(fountain);
  colliders.push({ minX: -17.6, maxX: -8.4, minZ: -14.6, maxZ: -5.4 });

  // Courthouse
  const court = new THREE.Group();
  court.position.set(0, 0, -38);
  town.add(court);

  addBox(court, 34, 1.2, 22, textured("stone", 8, 4), 0, 0.6, 0);
  addBox(court, 30, 10, 18, textured("stone", 6, 4), 0, 6.2, 0);
  addBox(court, 31, 0.8, 19, textured("stone", 6, 4), 0, 11.6, 0);

  // Facade windows
  const windowMat = new THREE.MeshBasicMaterial({ color: 0x25333a });
  for (const wx of [-10.5, -4, 4, 10.5]) {
    addBox(court, 2.4, 3.2, 0.2, windowMat, wx, 5.4, 9.05);
  }

  // Columns
  const colMat = textured("stone", 1, 3);
  for (let i = 0; i < 6; i++) {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.6, 8.2, 6), colMat);
    col.position.set(-11 + i * 4.4, 5.3, 10.4);
    court.add(col);
  }

  const ped = pediment(30.4, 3.6, 2.2, textured("stone", 5, 1));
  ped.position.set(0, 12, 9.4);
  court.add(ped);

  // Steps
  addBox(court, 24, 0.4, 3.2, textured("stone", 6, 1), 0, 0.2, 12.2);
  addBox(court, 22, 0.4, 2.4, textured("stone", 6, 1), 0, 0.6, 11.4);
  addBox(court, 20, 0.4, 1.8, textured("stone", 6, 1), 0, 1.0, 10.8);

  // Door
  addBox(court, 3.6, 4.4, 0.3, lambert(0x2a2018), 0, 3.4, 9.1);
  addBox(court, 0.25, 4.4, 0.25, lambert(0xc8a24a), 0, 3.4, 9.28);
  signBoard(court, "County Courthouse", "Department 4", 17, 1.7, 0, 10.35, 9.3);

  colliders.push({ minX: -17.4, maxX: 17.4, minZ: -49.4, maxZ: -27 });
  interactables.push({
    id: "door-court",
    label: "Enter the courthouse",
    kind: "enter",
    location: "court",
    x: 0,
    z: -26,
    radius: 4.5,
  });

  // Library
  const library = new THREE.Group();
  library.position.set(-40, 0, -2);
  town.add(library);

  addBox(library, 20, 8, 14, textured("brick", 7, 3), 0, 4, 0);
  addBox(library, 21, 0.7, 15, textured("stone", 6, 2), 0, 8.35, 0);
  addBox(library, 1.6, 0.5, 6, textured("stone", 2, 1), 10.3, 0.25, 0);

  const libGlass = new THREE.MeshBasicMaterial({ color: 0x31454b });
  for (const wz of [-4.2, 4.2]) {
    addBox(library, 0.25, 3.4, 3.4, libGlass, 9.9, 4.4, wz);
    addBox(library, 0.35, 3.7, 0.22, lambert(0xc8bfae), 9.95, 4.4, wz);
  }
  addBox(library, 0.3, 4.2, 3.2, lambert(0x2a2018), 10.0, 2.4, 0);
  signBoard(library, "Law Library", "Open to the public", 10, 1.5, 10.15, 6.9, 0, Math.PI / 2);

  colliders.push({ minX: -50.2, maxX: -30, minZ: -9.2, maxZ: 5.2 });
  interactables.push({
    id: "door-library",
    label: "Enter the law library",
    kind: "enter",
    location: "library",
    x: -28.6,
    z: -2,
    radius: 4.5,
  });

  // Home
  const home = new THREE.Group();
  home.position.set(40, 0, 2);
  town.add(home);

  addBox(home, 14, 5.4, 10, textured("siding", 6, 3), 0, 2.7, 0);
  const roof = new THREE.Mesh(
    new THREE.ConeGeometry(10.3, 3.6, 4),
    textured("brick", 4, 1, 0x6b6257),
  );
  roof.position.y = 7.1;
  roof.rotation.y = Math.PI / 4;
  roof.scale.z = 0.72;
  home.add(roof);
  addBox(home, 0.3, 4.2, 2.4, lambert(0x51372a), -7.05, 2.2, 0);
  addBox(home, 3, 0.3, 4, textured("wood", 2, 2), -8.4, 0.2, 0);
  const homeGlass = new THREE.MeshBasicMaterial({ color: 0x31454b });
  for (const wz of [-3.2, 3.2]) {
    addBox(home, 0.25, 2.4, 2.6, homeGlass, -7.05, 3.0, wz);
  }
  addBox(home, 0.35, 1.4, 2.2, lambert(0xd8cfb8), -7.15, 4.6, 0);
  addBox(home, 0.1, 0.16, 0.16, lambert(0xc8a24a), -7.25, 2.2, 0.7);

  colliders.push({ minX: 33, maxX: 47.2, minZ: -3.2, maxZ: 7.2 });
  interactables.push({
    id: "door-home",
    label: "Go home",
    kind: "enter",
    location: "home",
    x: 31.4,
    z: 2,
    radius: 4.5,
  });

  // Storefront and service doors. Every building can be walked into.
  interactables.push(
    {
      id: "door-diner",
      label: "Enter the Copper Kettle",
      kind: "enter",
      location: "diner",
      x: -24,
      z: 34.9,
      radius: 4.5,
    },
    {
      id: "door-market",
      label: "Enter the Rite Stop",
      kind: "enter",
      location: "market",
      x: 24,
      z: 34.9,
      radius: 4.5,
    },
    {
      id: "door-police",
      label: "Enter the police station",
      kind: "enter",
      location: "police",
      x: -40.8,
      z: -24,
      radius: 4.5,
    },
    {
      id: "door-motel",
      label: "Enter the Sunset Motel",
      kind: "enter",
      location: "motel",
      x: 39.8,
      z: -24,
      radius: 4.5,
    },
  );

  // Street furniture
  tree(-18, -18, 1.1, town);
  tree(19, -20, 1.25, town);
  tree(-22, 16, 1.0, town);
  tree(24, 18, 1.15, town);
  tree(-54, 18, 1.3, town);
  tree(56, -14, 1.2, town);
  tree(-56, -18, 1.1, town);

  lamp(-13, 12, town);
  lamp(13, 12, town);
  lamp(-13, -16, town);
  lamp(13, -16, town);

  car(-22, 14, 0x5c4a3a, town);
  car(24, 12, 0x3d4c58, town);
  car(-26, -20, 0x4a4a44, town);

  // Benches
  for (const [bx, bz, rot] of [
    [7, 2, 0],
    [-7, 2, 0],
    [7, -6, Math.PI],
  ] as const) {
    const bench = new THREE.Group();
    addBox(bench, 2.6, 0.18, 0.7, textured("wood", 2, 1), 0, 0.5, 0);
    addBox(bench, 2.6, 0.7, 0.16, textured("wood", 2, 1), 0, 0.85, 0.3);
    addBox(bench, 0.16, 0.5, 0.6, lambert(0x33352f), -1.1, 0.25, 0);
    addBox(bench, 0.16, 0.5, 0.6, lambert(0x33352f), 1.1, 0.25, 0);
    bench.position.set(bx, 0, bz);
    bench.rotation.y = rot;
    town.add(bench);
    colliders.push({ minX: bx - 1.5, maxX: bx + 1.5, minZ: bz - 0.6, maxZ: bz + 0.6 });
  }

  // Hills and clouds
  const hillMat = new THREE.MeshLambertMaterial({ color: 0x6e7f6a });
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 + 0.2;
    const dist = 84 + (i % 3) * 9;
    const hill = new THREE.Mesh(new THREE.ConeGeometry(18 + (i % 4) * 5, 12 + (i % 3) * 6, 5), hillMat);
    hill.position.set(Math.cos(angle) * dist, 0, Math.sin(angle) * dist);
    town.add(hill);
  }
  const cloudMat = new THREE.MeshBasicMaterial({ color: 0xe4e9e4 });
  for (let i = 0; i < 7; i++) {
    const cloud = new THREE.Mesh(new THREE.IcosahedronGeometry(5 + (i % 3) * 2, 0), cloudMat);
    cloud.position.set(-60 + i * 20, 32 + (i % 3) * 6, -70 + (i % 4) * 30);
    cloud.scale.y = 0.45;
    cloud.userData.cloud = true;
    town.add(cloud);
  }

  return { colliders, interactables };
}

/* ------------------------------------------------------------------ */
/* Interiors                                                           */
/* ------------------------------------------------------------------ */

function interiorShell(
  group: THREE.Group,
  w: number,
  d: number,
  h: number,
  floorTex: string,
  wallTex: string,
  wallTint = 0xffffff,
): void {
  const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshLambertMaterial({ map: surface(floorTex, w / 3, d / 3) }),
  );
  floor.rotation.x = -Math.PI / 2;
  group.add(floor);

  const ceiling = box(w, 0.3, d, lambert(0x5b554a), 0, h, 0);
  group.add(ceiling);

  // Room fill so the interior reads as its own lit space.
  const fill = new THREE.PointLight(0xfff2d8, 70, Math.max(w, d) * 1.4, 1.5);
  fill.position.set(0, h - 0.9, 0);
  group.add(fill);

  const wallMat = textured(wallTex, w / 4, h / 4, wallTint);
  const shortMat = textured(wallTex, d / 4, h / 4, wallTint);
  addBox(group, w, h, 0.3, wallMat, 0, h / 2, -d / 2);
  addBox(group, w, h, 0.3, shortMat, 0, h / 2, d / 2);
  addBox(group, 0.3, h, d, shortMat, -w / 2, h / 2, 0);
  addBox(group, 0.3, h, d, shortMat, w / 2, h / 2, 0);
}

function windowBay(
  parent: THREE.Object3D,
  x: number,
  y: number,
  z: number,
  w: number,
  h: number,
  rotY: number,
): void {
  const frame = new THREE.Group();
  const pane = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ color: 0xdfe9ee }),
  );
  pane.position.z = 0.03;
  frame.add(pane);
  const barMat = lambert(0x2c2118);
  frame.add(box(0.07, h, 0.06, barMat, 0, 0, 0.06));
  frame.add(box(w, 0.07, 0.06, barMat, 0, 0, 0.06));
  frame.add(box(w + 0.28, 0.16, 0.14, barMat, 0, h / 2, 0.06));
  frame.add(box(w + 0.28, 0.16, 0.14, barMat, 0, -h / 2, 0.06));
  frame.add(box(0.16, h, 0.14, barMat, -w / 2, 0, 0.06));
  frame.add(box(0.16, h, 0.14, barMat, w / 2, 0, 0.06));
  frame.position.set(x, y, z);
  frame.rotation.y = rotY;
  parent.add(frame);
}

function pendantLamp(
  parent: THREE.Object3D,
  x: number,
  z: number,
  ceiling: number,
  color: number,
  intensity: number,
): void {
  addBox(parent, 0.04, 0.8, 0.04, lambert(0x2a2a26), x, ceiling - 0.4, z);
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.62, 0.5, 8),
    new THREE.MeshBasicMaterial({ color: 0xf4e7c4 }),
  );
  shade.position.set(x, ceiling - 0.95, z);
  shade.rotation.x = Math.PI;
  parent.add(shade);
  const light = new THREE.PointLight(color, intensity, 16, 2);
  light.position.set(x, ceiling - 1.15, z);
  parent.add(light);
}

/** Furniture footprints in room-local units, moved into world space. */
function roomColliders(
  offsetX: number,
  offsetZ: number,
  rects: [cx: number, cz: number, halfW: number, halfD: number][],
): Collider[] {
  return rects.map(([cx, cz, halfW, halfD]) => ({
    minX: offsetX + cx - halfW,
    maxX: offsetX + cx + halfW,
    minZ: offsetZ + cz - halfD,
    maxZ: offsetZ + cz + halfD,
  }));
}

function buildLibraryInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(-300, 0, 0);
  interiorShell(group, 22, 16, 5, "wood", "brick", 0x8f8577);

  // Shelving
  for (const sx of [-7.2, 0, 7.2]) {
    const shelf = new THREE.Group();
    addBox(shelf, 6, 3.4, 0.7, textured("books", 3, 1), 0, 1.7, 0);
    addBox(shelf, 6.2, 0.16, 0.84, textured("wood", 2, 1), 0, 3.45, 0);
    addBox(shelf, 6.2, 0.16, 0.84, textured("wood", 2, 1), 0, 0.08, 0);
    shelf.position.set(sx, 0, -7.2);
    group.add(shelf);
  }

  // Reading tables
  for (const tx of [-4.4, 4.4]) {
    addBox(group, 4.2, 0.16, 2.0, textured("wood", 2, 1), tx, 0.92, -1.6);
    addBox(group, 0.2, 0.9, 0.2, lambert(0x3a2a1c), tx - 1.8, 0.45, -2.3);
    addBox(group, 0.2, 0.9, 0.2, lambert(0x3a2a1c), tx + 1.8, 0.45, -2.3);
    addBox(group, 0.2, 0.9, 0.2, lambert(0x3a2a1c), tx - 1.8, 0.45, -0.9);
    addBox(group, 0.2, 0.9, 0.2, lambert(0x3a2a1c), tx + 1.8, 0.45, -0.9);
    addBox(group, 0.5, 0.06, 0.7, textured("papers", 1, 1), tx - 0.6, 1.03, -1.6);
    addBox(group, 0.6, 0.5, 0.6, lambert(0x3b3f3a), tx, 0.25, -0.4);
    addBox(group, 0.6, 0.5, 0.6, lambert(0x3b3f3a), tx, 0.25, 0.4);
  }

  // Front desk
  addBox(group, 5.2, 1.1, 1.8, textured("wood", 2, 1), 0, 0.55, 4.6);
  addBox(group, 5.4, 0.12, 2.0, lambert(0x241a12), 0, 1.16, 4.6);
  addBox(group, 0.7, 0.06, 0.9, textured("papers", 1, 1), -1.2, 1.24, 4.6);
  addBox(group, 0.5, 0.3, 0.4, lambert(0x1d2620), 1.2, 1.36, 4.6);
  addBox(group, 6.4, 1.6, 0.24, textured("books", 4, 1), 0, 3.1, 7.3);

  // Green reading lamps
  for (const tx of [-4.4, 4.4]) {
    addBox(group, 0.06, 0.9, 0.06, lambert(0x2a2f28), tx + 1.3, 1.4, -1.6);
    addBox(group, 0.7, 0.18, 0.4, lambert(0x3f5a3d), tx + 1.6, 1.85, -1.6);
  }

  // Card catalog, globe, plants, and framed county seals.
  addBox(group, 1.0, 2.6, 4.4, textured("wood", 2, 2), 10.2, 1.3, -1.2);
  for (let i = 0; i < 5; i++) {
    addBox(group, 0.06, 0.26, 0.9, lambert(0x2a1c12), 9.66, 0.62 + i * 0.42, -1.2);
  }
  addBox(group, 0.14, 1.1, 0.14, lambert(0x3a2a1c), 9.7, 0.55, 4.6);
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.42, 8, 6), lambert(0x5f7a6a));
  globe.position.set(9.7, 1.55, 4.6);
  group.add(globe);
  for (const px of [-10.1, 9.9]) {
    addBox(group, 0.7, 0.7, 0.7, lambert(0x5a4632), px, 0.35, 3.4);
    const plant = new THREE.Mesh(new THREE.IcosahedronGeometry(0.55, 0), lambert(0x4d6b3f));
    plant.position.set(px, 1.05, 3.4);
    group.add(plant);
  }
  const sealMat = new THREE.MeshBasicMaterial({ map: sealTexture() });
  for (const pz of [-3.4, 0.2]) {
    const frame = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.8), sealMat);
    frame.position.set(-10.78, 2.9, pz);
    frame.rotation.y = Math.PI / 2;
    group.add(frame);
  }
  const quiet = new THREE.Mesh(
    new THREE.PlaneGeometry(2.4, 0.8),
    new THREE.MeshBasicMaterial({
      map: signTexture("Quiet please", { width: 256, height: 64, bg: "#2a2018" }),
    }),
  );
  quiet.position.set(0, 4.1, 7.75);
  quiet.rotation.y = Math.PI;
  group.add(quiet);
  addBox(group, 2.2, 0.9, 1.1, textured("wood", 1, 1), -8.4, 0.45, 1.2);
  addBox(group, 2.0, 0.7, 0.9, textured("books", 1, 1), -8.4, 1.25, 1.2);

  // Tall daylight windows on both side walls.
  for (const wz of [-4, 0, 4]) {
    windowBay(group, -10.82, 3.25, wz, 2.0, 2.6, Math.PI / 2);
    windowBay(group, 10.82, 3.25, wz, 2.0, 2.6, -Math.PI / 2);
  }

  // Exposed ceiling beams and hanging reading lamps.
  for (const bz of [-6, -3, 0, 3, 6]) {
    addBox(group, 21.6, 0.26, 0.34, textured("wood", 6, 1), 0, 4.72, bz);
  }
  pendantLamp(group, -4.4, -1.6, 5, 0xffe6bc, 40);
  pendantLamp(group, 4.4, -1.6, 5, 0xffe6bc, 40);
  pendantLamp(group, 0, 3.2, 5, 0xe6eef2, 30);

  // Reading rug, chairs, and a low atlas stand.
  const readingRug = new THREE.Mesh(
    new THREE.PlaneGeometry(10.4, 3.8),
    new THREE.MeshLambertMaterial({ map: surface("carpet", 4, 2), color: 0x6a7460 }),
  );
  readingRug.rotation.x = -Math.PI / 2;
  readingRug.position.set(0, 0.02, -1.6);
  group.add(readingRug);
  for (const tx of [-4.4, 4.4]) {
    for (const cz of [-3.0, -0.2]) {
      addBox(group, 0.9, 0.12, 0.9, lambert(0x4a3a28), tx, 0.52, cz);
      addBox(group, 0.9, 1.0, 0.14, lambert(0x4a3a28), tx, 1.02, cz + (cz < -1 ? -0.38 : 0.38));
      addBox(group, 0.12, 0.46, 0.12, lambert(0x2c2018), tx, 0.23, cz);
    }
  }
  addBox(group, 2.2, 0.9, 1.1, textured("wood", 1, 1), 7.9, 0.45, 1.4);
  addBox(group, 1.8, 0.5, 0.8, textured("books", 1, 1), 7.9, 1.15, 1.4);

  // Rolling ladder on the shelves.
  for (const lx of [5.0, 5.5]) {
    addBox(group, 0.1, 3.7, 0.1, textured("wood", 1, 3), lx, 1.85, -6.2);
  }
  for (let r = 0; r < 6; r++) {
    addBox(group, 0.62, 0.08, 0.12, textured("wood", 1, 1), 5.25, 0.55 + r * 0.6, -6.2);
  }
  addBox(group, 0.9, 0.06, 0.1, lambert(0x8a7440), 5.25, 3.72, -6.2);

  // Book cart and a wastebasket.
  addBox(group, 1.3, 0.08, 0.7, textured("wood", 1, 1), -9.4, 0.86, 5.4);
  addBox(group, 1.3, 0.08, 0.7, textured("wood", 1, 1), -9.4, 0.44, 5.4);
  for (const cx of [-9.95, -8.85]) {
    addBox(group, 0.07, 0.9, 0.07, lambert(0x3a3f42), cx, 0.45, 5.75);
  }
  addBox(group, 1.1, 0.34, 0.5, textured("books", 1, 1), -9.4, 1.1, 5.4);
  const basket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.3, 0.24, 0.55, 8),
    lambert(0x3d453e),
  );
  basket.position.set(8.9, 0.28, 6.2);
  group.add(basket);

  const station: Interactable = {
    id: "station-library",
    label: "Review the statute volumes",
    kind: "station",
    location: "library",
    x: -300,
    z: 3.4,
    radius: 3.2,
  };
  const exit: Interactable = {
    id: "exit-library",
    label: "Leave the library",
    kind: "exit",
    location: "library",
    x: -300,
    z: 7.4,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: -300, z: -0.3 },
    bounds: { minX: -310.2, maxX: -289.8, minZ: -7.3, maxZ: 7.2 },
    station,
    exit,
    colliders: roomColliders(-300, 0, [
      [-7.2, -7.2, 3.1, 0.5],
      [0, -7.2, 3.1, 0.5],
      [7.2, -7.2, 3.1, 0.5],
      [-4.4, -1.6, 2.1, 2.0],
      [4.4, -1.6, 2.1, 2.0],
      [0, 4.6, 2.7, 1.0],
      [10.2, -1.2, 0.55, 2.2],
      [7.9, 1.4, 1.1, 0.6],
      [5.25, -6.2, 0.4, 0.25],
      [-9.4, 5.4, 0.7, 0.45],
      [8.9, 6.2, 0.35, 0.35],
    ]),
  };
}

function buildHomeInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 300);
  interiorShell(group, 15, 12, 4.6, "carpet", "siding", 0x9a9484);

  // Couch
  addBox(group, 4.2, 0.8, 1.6, lambert(0x4c5a4a), -3.4, 0.5, -2.6);
  addBox(group, 4.2, 1.1, 0.4, lambert(0x43503f), -3.4, 1.0, -3.35);
  addBox(group, 0.4, 0.9, 1.6, lambert(0x43503f), -5.4, 0.85, -2.6);

  // Rug
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 4.4),
    new THREE.MeshLambertMaterial({ map: surface("carpet", 3, 2), color: 0x8a5a4a }),
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.6, 0.02, 0.4);
  group.add(rug);

  // Coffee table
  addBox(group, 2.6, 0.12, 1.4, textured("wood", 2, 1), 0.6, 0.5, 0.4);
  addBox(group, 0.14, 0.45, 0.14, lambert(0x342318), -0.5, 0.25, -0.2);
  addBox(group, 0.14, 0.45, 0.14, lambert(0x342318), 1.7, 0.25, -0.2);
  addBox(group, 0.14, 0.45, 0.14, lambert(0x342318), -0.5, 0.25, 1.0);
  addBox(group, 0.14, 0.45, 0.14, lambert(0x342318), 1.7, 0.25, 1.0);

  // Desk with the case file
  addBox(group, 3.8, 0.14, 1.7, textured("wood", 2, 1), 4.4, 0.82, -2.8);
  addBox(group, 0.16, 0.8, 0.16, lambert(0x3a2a1c), 2.8, 0.4, -3.4);
  addBox(group, 0.16, 0.8, 0.16, lambert(0x3a2a1c), 6.0, 0.4, -3.4);
  addBox(group, 0.16, 0.8, 0.16, lambert(0x3a2a1c), 2.8, 0.4, -2.2);
  addBox(group, 0.16, 0.8, 0.16, lambert(0x3a2a1c), 6.0, 0.4, -2.2);
  addBox(group, 1.4, 0.1, 1.0, textured("papers", 1, 1), 4.2, 0.95, -2.8);
  addBox(group, 0.7, 0.32, 0.5, lambert(0x20262a), 5.4, 1.1, -2.5);
  addBox(group, 0.34, 0.24, 0.34, lambert(0xc8a24a), 3.2, 1.06, -2.4);

  // Chair
  addBox(group, 0.8, 0.12, 0.8, lambert(0x3a3f44), 4.3, 0.55, -1.2);
  addBox(group, 0.7, 0.9, 0.14, lambert(0x3a3f44), 4.3, 1.0, -0.85);
  addBox(group, 0.12, 0.5, 0.12, lambert(0x24282a), 4.3, 0.25, -1.2);

  // Bed
  addBox(group, 4.4, 0.5, 6.2, textured("siding", 2, 2, 0x6f6a5c), -5.2, 0.5, 2.2);
  addBox(group, 4.0, 0.35, 5.6, lambert(0x6a7078), -5.2, 0.88, 2.4);
  addBox(group, 2.2, 0.3, 1.2, lambert(0xc9c2b2), -5.2, 1.08, 0.4);
  addBox(group, 4.5, 2.2, 0.3, textured("wood", 2, 1), -5.2, 1.1, 5.3);

  // Warm lamp
  addBox(group, 0.34, 0.12, 0.34, lambert(0x2b2b28), 6.6, 0.06, 3.6);
  addBox(group, 0.1, 1.7, 0.1, lambert(0x2b2b28), 6.6, 0.95, 3.6);
  const shade = new THREE.Mesh(
    new THREE.ConeGeometry(0.65, 0.7, 6),
    new THREE.MeshBasicMaterial({ color: 0xf0dca8 }),
  );
  shade.position.set(6.6, 2.0, 3.6);
  group.add(shade);

  // Bookshelf
  addBox(group, 2.4, 3.2, 0.5, textured("books", 2, 1), 2.6, 1.6, 5.5);

  // Kitchen, refrigerator, television, and wall pieces.
  addBox(group, 6.6, 0.9, 1.2, textured("siding", 3, 1, 0xb8ae96), -0.6, 0.45, -5.2);
  addBox(group, 1.6, 0.1, 0.9, lambert(0x8f9490), -1.8, 0.92, -5.2);
  addBox(group, 6.6, 1.2, 0.6, textured("siding", 3, 1, 0x9c9380), -0.6, 3.7, -5.5);
  for (const dx of [-2.9, -1.5, 0.1, 1.7]) {
    addBox(group, 1.3, 0.95, 0.06, lambert(0x8b8371), dx, 3.7, -5.18);
    addBox(group, 0.16, 0.05, 0.08, lambert(0x3a3a34), dx + 0.45, 3.4, -5.14);
  }
  addBox(group, 1.5, 3.3, 1.4, lambert(0xcfc7b4), 5.9, 1.65, -5.1);
  addBox(group, 1.2, 0.08, 0.08, lambert(0x6a6257), 5.9, 2.4, -4.38);
  addBox(group, 2.8, 0.7, 0.9, textured("wood", 2, 1), 1.4, 0.35, 4.7);
  addBox(group, 2.3, 1.3, 0.24, lambert(0x20262a), 1.4, 1.35, 4.7);
  const tvScreen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.9, 1.0),
    new THREE.MeshBasicMaterial({ color: 0x2b4046 }),
  );
  tvScreen.position.set(1.4, 1.35, 4.55);
  tvScreen.rotation.y = Math.PI;
  group.add(tvScreen);
  const homeClock = new THREE.Mesh(
    new THREE.CircleGeometry(0.45, 12),
    new THREE.MeshBasicMaterial({ color: 0xd8d2c0 }),
  );
  homeClock.position.set(4.1, 3.35, -5.72);
  group.add(homeClock);
  addBox(group, 0.06, 0.3, 0.03, lambert(0x20262a), 0, 3.5, -5.7);
  addBox(group, 0.2, 0.28, 0.03, lambert(0x20262a), 0.06, 3.34, -5.7);
  for (const pz of [-2.2, 0.4, 2.6]) {
    addBox(group, 0.06, 0.8, 1.1, lambert(0x2a2018), 7.42, 2.5, pz);
    addBox(group, 0.03, 0.62, 0.9, textured("carpet", 1, 1, 0x7a8a7a), 7.37, 2.5, pz);
  }

  // Evening windows on the side wall, with a curtain on the living-room one.
  windowBay(group, -7.32, 2.9, -1.4, 2.2, 2.0, Math.PI / 2);
  windowBay(group, -7.32, 2.9, 3.2, 2.2, 2.0, Math.PI / 2);
  for (const cx of [-6.5, -6.0]) {
    addBox(group, 0.1, 2.3, 0.08, lambert(0x7b4a3a), cx, 2.9, -0.3);
  }

  // Ceiling light and warm room glow.
  addBox(group, 0.06, 0.5, 0.06, lambert(0x2b2b28), 0.6, 4.15, -0.6);
  const homeShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.55, 0.42, 8),
    new THREE.MeshBasicMaterial({ color: 0xffe9be }),
  );
  homeShade.position.set(0.6, 3.82, -0.6);
  homeShade.rotation.x = Math.PI;
  group.add(homeShade);
  const homeLight = new THREE.PointLight(0xffd9a3, 45, 18, 1.6);
  homeLight.position.set(0.6, 3.6, -0.6);
  group.add(homeLight);
  const kitchenLight = new THREE.PointLight(0xffe6bc, 30, 12, 1.6);
  kitchenLight.position.set(-0.6, 3.2, -4.6);
  group.add(kitchenLight);

  // Kitchen island, stools, and counter clutter.
  addBox(group, 3.0, 0.16, 1.5, textured("wood", 2, 1), -2.2, 0.92, -2.4);
  addBox(group, 2.7, 0.9, 1.2, textured("siding", 2, 1, 0xa8a08c), -2.2, 0.45, -2.4);
  addBox(group, 1.2, 0.1, 0.7, lambert(0x9aa3a6), -2.6, 1.03, -2.7);
  addBox(group, 0.4, 0.28, 0.4, lambert(0x6b6f6a), -1.4, 1.1, -2.2);
  for (const sx of [-3.2, -1.2]) {
    const stool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.26, 0.1, 8),
      lambert(0x4a3a28),
    );
    stool.position.set(sx, 0.62, -1.6);
    group.add(stool);
    addBox(group, 0.08, 0.6, 0.08, lambert(0x33352f), sx, 0.3, -1.6);
  }

  // Framed photos above the couch.
  for (const [px, pw] of [
    [-4.7, 0.9],
    [-3.4, 1.2],
  ] as const) {
    addBox(group, pw + 0.14, 0.8, 0.06, lambert(0x2a2018), px, 2.6, -5.86);
    addBox(group, pw, 0.66, 0.04, lambert(0x9aa39a), px, 2.6, -5.8);
  }

  // Laundry basket and a plant by the door.
  const laundry = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.34, 0.8, 8),
    lambert(0xb0a48e),
  );
  laundry.position.set(6.4, 0.4, 4.6);
  group.add(laundry);
  addBox(group, 0.55, 0.55, 0.55, lambert(0x5a4632), -6.6, 0.28, 5.0);
  const homePlant = new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 0), lambert(0x4d6b3f));
  homePlant.position.set(-6.6, 0.95, 5.0);
  group.add(homePlant);

  const station: Interactable = {
    id: "station-home",
    label: "Work on the case file",
    kind: "station",
    location: "home",
    x: 4.4,
    z: 298.4,
    radius: 3.0,
  };
  const exit: Interactable = {
    id: "exit-home",
    label: "Leave home",
    kind: "exit",
    location: "home",
    x: 0,
    z: 305.4,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: 0, z: 302.6 },
    bounds: { minX: -6.8, maxX: 6.8, minZ: 294.6, maxZ: 305.3 },
    station,
    exit,
    colliders: roomColliders(0, 300, [
      [-3.4, -2.6, 2.2, 0.95],
      [0.6, 0.4, 1.4, 0.8],
      [4.4, -2.8, 2.0, 0.95],
      [-5.2, 2.2, 2.3, 3.2],
      [-0.6, -5.2, 3.4, 0.65],
      [-2.2, -2.4, 1.6, 0.8],
      [5.9, -5.1, 0.8, 0.75],
      [1.4, 4.7, 1.5, 0.5],
      [2.6, 5.5, 1.3, 0.35],
      [-6.6, 5.0, 0.35, 0.35],
    ]),
  };
}

function buildCourtInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 600);
  interiorShell(group, 22, 28, 8, "stone", "wood", 0x8f8375);

  // Judge's bench
  addBox(group, 12, 0.6, 4.2, textured("wood", 3, 1), 0, 0.3, -10.6);
  addBox(group, 10, 2.6, 2.0, textured("wood", 3, 1), 0, 1.9, -9.6);
  addBox(group, 10.4, 0.2, 2.2, lambert(0x2b1d13), 0, 3.28, -9.6);
  addBox(group, 9, 5.4, 0.3, textured("wood", 3, 2), 0, 3.6, -13.2);
  addBox(group, 1.2, 1.2, 0.14, lambert(0xc8a24a), 0, 5.4, -13.0);
  addBox(group, 2.4, 1.4, 2.4, lambert(0x3a3f44), 0, 2.0, -12.0);

  // Witness stand
  addBox(group, 3.0, 1.7, 3.0, textured("wood", 2, 1), -6.4, 0.85, -6.4);
  addBox(group, 1.8, 1.0, 1.8, lambert(0x2b1d13), -6.4, 2.2, -6.4);

  // Clerk and court reporter desks
  addBox(group, 6, 1.2, 1.8, textured("wood", 3, 1), 0, 0.6, -3.4);
  addBox(group, 2.2, 0.2, 1.0, lambert(0x20262a), 0, 1.3, -3.4);
  addBox(group, 2.6, 1.2, 1.6, textured("wood", 2, 1), 6.4, 0.6, -3.0);
  addBox(group, 0.9, 0.16, 0.5, textured("papers", 1, 1), 6.4, 1.3, -3.0);

  // Jury box: two rows of seats
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 6; i++) {
      addBox(
        group,
        1.05,
        0.9,
        0.9,
        lambert(0x42504a),
        4.6 + i * 1.15,
        0.45 + row * 0.95,
        -4.4 + row * 1.3,
      );
    }
  }
  addBox(group, 7.4, 1.9, 0.3, textured("wood", 3, 1), 7.6, 1.4, -1.6);

  // Gallery benches, split by a centre aisle.
  for (let row = 0; row < 4; row++) {
    const z = 3.4 + row * 2.0;
    for (const bx of [-3.9, 3.9]) {
      addBox(group, 4.6, 0.7, 0.9, textured("wood", 2, 1), bx, 0.45, z);
      addBox(group, 4.6, 0.9, 0.2, textured("wood", 2, 1), bx, 0.9, z + 0.5);
    }
  }

  // Bar rail
  addBox(group, 0.16, 1.6, 0.16, textured("wood", 1, 1), -2.6, 0.8, -0.2);
  addBox(group, 0.16, 1.6, 0.16, textured("wood", 1, 1), 2.6, 0.8, -0.2);

  // Lectern
  addBox(group, 1.7, 1.1, 1.1, textured("wood", 1, 1), 0, 0.55, -1.0);
  addBox(group, 1.9, 0.1, 1.3, textured("wood", 1, 1), 0, 1.2, -1.1);
  addBox(group, 0.8, 0.06, 0.6, textured("papers", 1, 1), 0, 1.28, -1.1);

  // Flags
  for (const fx of [-9.4, 9.4]) {
    addBox(group, 0.12, 6.0, 0.12, lambert(0x8a7440), fx, 3.0, -11.2);
    addBox(group, 1.9, 1.2, 0.08, lambert(fx < 0 ? 0x3b4f6b : 0x6b3a3a), fx + 0.95, 5.2, -11.2);
  }

  // Public gallery seating (wooden, warm)
  addBox(group, 18, 0.3, 8, textured("stone", 6, 3), 0, 0.15, 6.6);

  // Seal, clock, microphones, water, and the bailiff's post.
  const benchSeal = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 2.6),
    new THREE.MeshBasicMaterial({ map: sealTexture() }),
  );
  benchSeal.position.set(0, 5.6, -13.22);
  group.add(benchSeal);
  const courtClock = new THREE.Mesh(
    new THREE.CircleGeometry(0.55, 12),
    new THREE.MeshBasicMaterial({ color: 0xd8d2c0 }),
  );
  courtClock.position.set(10.72, 5.6, 1.4);
  courtClock.rotation.y = -Math.PI / 2;
  group.add(courtClock);
  for (const [mx, my, mz] of [
    [0.3, 3.55, -9.1],
    [0.45, 1.75, -1.2],
  ] as const) {
    addBox(group, 0.04, 0.55, 0.04, lambert(0x20262a), mx, my, mz);
    const mic = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), lambert(0x1a1f22));
    mic.position.set(mx, my + 0.32, mz);
    group.add(mic);
  }
  const pitcher = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.2, 0.4, 7),
    new THREE.MeshBasicMaterial({ color: 0x9fb4b8 }),
  );
  pitcher.position.set(-1.1, 3.5, -9.5);
  group.add(pitcher);
  addBox(group, 2.4, 1.1, 1.2, textured("wood", 2, 1), 8.6, 0.55, 11.4);
  addBox(group, 1.9, 0.1, 1.4, lambert(0x2b1d13), 8.6, 1.15, 11.4);
  addBox(group, 0.7, 0.8, 0.7, lambert(0x343a3f), 8.6, 1.6, 12.4);

  // Tall windows, dark wainscot, and ceiling beams.
  for (const wz of [-7, -1, 5]) {
    windowBay(group, -10.82, 5.2, wz, 2.2, 3.0, Math.PI / 2);
    windowBay(group, 10.82, 5.2, wz, 2.2, 3.0, -Math.PI / 2);
  }
  for (const wx of [-10.68, 10.68]) {
    addBox(group, 0.18, 1.5, 26, textured("wood", 8, 1), wx, 0.75, 0);
  }
  addBox(group, 21.4, 1.5, 0.18, textured("wood", 6, 1), 0, 0.75, -13.7);
  for (const bz of [-10, -6, -2, 2, 6, 10]) {
    addBox(group, 21.4, 0.3, 0.4, textured("wood", 8, 1), 0, 7.7, bz);
  }
  pendantLamp(group, 0, -9, 8, 0xffe2b0, 55);
  pendantLamp(group, 0, -1, 8, 0xffe2b0, 55);
  pendantLamp(group, 0, 6, 8, 0xffe2b0, 40);

  // Counsel tables with chairs, on both sides of the well.
  for (const tx of [-4.8, 4.8]) {
    addBox(group, 3.6, 0.14, 1.6, textured("wood", 2, 1), tx, 0.86, 1.2);
    for (const [lx, lz] of [
      [-1.5, -0.6],
      [1.5, -0.6],
      [-1.5, 0.6],
      [1.5, 0.6],
    ] as const) {
      addBox(group, 0.12, 0.8, 0.12, lambert(0x2b1d13), tx + lx, 0.42, 1.2 + lz);
    }
    addBox(group, 1.1, 0.08, 0.7, textured("papers", 1, 1), tx - 0.7, 0.98, 1.2);
    addBox(group, 0.5, 0.3, 0.4, lambert(0x20262a), tx + 0.9, 1.06, 1.2);
    for (const cz of [2.4]) {
      addBox(group, 0.9, 0.12, 0.9, lambert(0x3d4a44), tx, 0.5, cz);
      addBox(group, 0.9, 1.0, 0.14, lambert(0x3d4a44), tx, 1.0, cz + 0.4);
    }
  }

  // Carpet runner down the aisle.
  const runner = new THREE.Mesh(
    new THREE.PlaneGeometry(2.6, 4.4),
    new THREE.MeshLambertMaterial({ map: surface("carpet", 2, 2), color: 0x6b3a3a }),
  );
  runner.rotation.x = -Math.PI / 2;
  runner.position.set(0, 0.03, 0.4);
  group.add(runner);

  // Seat cushions in the jury box and the gallery.
  for (let row = 0; row < 2; row++) {
    for (let i = 0; i < 6; i++) {
      addBox(
        group,
        0.95,
        0.1,
        0.8,
        lambert(0x5c3232),
        4.6 + i * 1.15,
        0.93 + row * 0.95,
        -4.4 + row * 1.3,
      );
    }
  }
  for (let row = 0; row < 4; row++) {
    for (const bx of [-3.9, 3.9]) {
      addBox(group, 4.4, 0.1, 0.8, lambert(0x5c3232), bx, 0.83, 3.4 + row * 2.0);
    }
  }

  // Bailiff's stool, coat rack, and water station.
  for (const sx of [9.4, 9.9]) {
    addBox(group, 0.09, 0.55, 0.09, lambert(0x343a3f), sx, 0.28, -6.2);
  }
  addBox(group, 0.75, 0.1, 0.75, lambert(0x343a3f), 9.65, 0.58, -6.2);
  addBox(group, 0.1, 2.0, 0.1, lambert(0x3a2a1c), -9.4, 1.0, 11.2);
  addBox(group, 0.9, 0.12, 0.12, lambert(0x8a7440), -9.0, 1.85, 11.2);
  addBox(group, 1.4, 0.08, 0.6, textured("wood", 1, 1), 7.2, 1.12, 10.6);
  addBox(group, 0.26, 0.42, 0.26, lambert(0x9fb4b8), 7.2, 1.36, 10.6);

  const courtGlow = new THREE.PointLight(0xfff0d2, 45, 22, 1.6);
  courtGlow.position.set(0, 6.4, 4);
  group.add(courtGlow);

  // Brass wall sconces along the gallery.
  for (const [sx, sz] of [
    [-10.55, -4],
    [10.55, -4],
    [-10.55, 3],
    [10.55, 3],
    [-10.55, 9],
    [10.55, 9],
  ] as const) {
    addBox(group, 0.14, 0.5, 0.14, lambert(0x8a7440), sx, 3.2, sz);
    const glow = new THREE.Mesh(
      new THREE.SphereGeometry(0.2, 8, 6),
      new THREE.MeshBasicMaterial({ color: 0xffe6b8 }),
    );
    glow.position.set(sx + (sx < 0 ? 0.16 : -0.16), 3.5, sz);
    group.add(glow);
  }
  for (const [sx, sz] of [
    [-8.8, -4],
    [8.8, 3],
  ] as const) {
    const sconceLight = new THREE.PointLight(0xffdca8, 26, 14, 1.6);
    sconceLight.position.set(sx, 3.5, sz);
    group.add(sconceLight);
  }

  const station: Interactable = {
    id: "station-court",
    label: "Take the lectern",
    kind: "station",
    location: "court",
    x: 0,
    z: 599,
    radius: 3.2,
  };
  const exit: Interactable = {
    id: "exit-court",
    label: "Leave the courtroom",
    kind: "exit",
    location: "court",
    x: 0,
    z: 612.4,
    radius: 2.4,
  };
  return {
    group,
    spawn: { x: 0, z: 607.6 },
    bounds: { minX: -10.3, maxX: 10.3, minZ: 587.6, maxZ: 612.2 },
    station,
    exit,
    colliders: roomColliders(0, 600, [
      [0, -10.0, 6.0, 2.0],
      [-6.4, -6.4, 1.6, 1.6],
      [0, -3.4, 3.1, 1.0],
      [6.4, -3.0, 1.4, 0.9],
      [7.4, -3.8, 3.2, 1.6],
      [-3.9, 3.4, 2.4, 1.0],
      [3.9, 3.4, 2.4, 1.0],
      [-3.9, 5.4, 2.4, 1.0],
      [3.9, 5.4, 2.4, 1.0],
      [-3.9, 7.4, 2.4, 1.0],
      [3.9, 7.4, 2.4, 1.0],
      [-3.9, 9.4, 2.4, 1.0],
      [3.9, 9.4, 2.4, 1.0],
      [4.8, 1.2, 1.9, 1.0],
      [-4.8, 1.2, 1.9, 1.0],
      [0, -1.0, 0.95, 0.65],
      [9.65, -6.2, 0.45, 0.45],
      [7.2, 10.6, 0.7, 0.4],
      [-9.4, 11.2, 0.5, 0.4],
    ]),
  };
}

function buildDinerInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 900);
  interiorShell(group, 18, 12, 4.2, "concrete", "siding", 0xcdbba2);

  // Front windows and door glass.
  for (const wx of [-5.6, 0, 5.6]) {
    windowBay(group, wx, 2.3, 5.82, 3.0, 2.0, Math.PI);
  }

  // Counter, stools, and the kitchen pass.
  addBox(group, 12, 0.16, 1.2, textured("wood", 3, 1), 0, 1.06, -3.2);
  addBox(group, 11.6, 0.94, 1.0, textured("siding", 4, 1, 0xb8a88e), 0, 0.47, -3.2);
  addBox(group, 12.2, 0.1, 1.3, lambert(0x8a3a30), 0, 1.16, -3.2);
  for (const sx of [-4.2, -1.6, 1.6, 4.2]) {
    const stool = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.3, 0.12, 8),
      lambert(0x5a2f2a),
    );
    stool.position.set(sx, 0.72, -2.1);
    group.add(stool);
    addBox(group, 0.1, 0.7, 0.1, lambert(0x33352f), sx, 0.35, -2.1);
  }
  addBox(group, 12, 0.3, 1.2, textured("siding", 4, 1, 0x9c9380), 0, 1.9, -5.4);
  addBox(group, 9, 1.2, 0.2, lambert(0x2a2018), 0, 2.9, -5.7);

  // Pie case and coffee machine.
  addBox(group, 1.6, 0.9, 0.9, lambert(0xb8b0a0), -4.8, 1.6, -3.2);
  addBox(group, 1.4, 0.5, 0.7, lambert(0xd8cfae), -4.8, 2.2, -3.2);
  addBox(group, 0.7, 0.8, 0.6, lambert(0x3a3f42), 4.6, 1.6, -3.4);

  // Booths along the side wall.
  for (const bz of [-1.4, 1.8, 4.4]) {
    addBox(group, 1.8, 0.12, 1.2, textured("wood", 1, 1), 6.4, 0.8, bz);
    addBox(group, 1.8, 0.1, 1.0, lambert(0x8a3a30), 6.4, 1.0, bz);
    for (const bzz of [bz - 1.0, bz + 1.0]) {
      addBox(group, 1.6, 0.45, 0.4, lambert(0x7d3a30), 6.4, 0.5, bzz);
      addBox(group, 1.6, 0.7, 0.18, lambert(0x8a3a30), 6.4, 0.9, bzz);
    }
  }

  // Jukebox, floor tiles, and lights.
  addBox(group, 1.2, 1.9, 0.8, lambert(0x4a3a5a), -7.6, 0.95, 3.4);
  addBox(group, 1.0, 0.8, 0.1, new THREE.MeshBasicMaterial({ color: 0xf0dca8 }), -7.6, 1.7, 3.0);
  const checker = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 7),
    new THREE.MeshLambertMaterial({ map: surface("concrete", 5, 3), color: 0xa89c88 }),
  );
  checker.rotation.x = -Math.PI / 2;
  checker.position.set(0, 0.02, 1.6);
  group.add(checker);
  pendantLamp(group, -4, -2.4, 4.2, 0xffe0a8, 32);
  pendantLamp(group, 4, -2.4, 4.2, 0xffe0a8, 32);
  const dinerGlow = new THREE.PointLight(0xffd9a0, 26, 14, 1.6);
  dinerGlow.position.set(0, 3.4, 2.4);
  group.add(dinerGlow);

  const exit: Interactable = {
    id: "exit-diner",
    label: "Leave the diner",
    kind: "exit",
    location: "diner",
    x: 0,
    z: 905.4,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: 0, z: 901.2 },
    bounds: { minX: -8.4, maxX: 8.4, minZ: 894.6, maxZ: 905.4 },
    exit,
    colliders: roomColliders(0, 900, [
      [0, -3.2, 6.0, 0.65],
      [-4.2, -2.1, 0.36, 0.36],
      [-1.6, -2.1, 0.36, 0.36],
      [1.6, -2.1, 0.36, 0.36],
      [4.2, -2.1, 0.36, 0.36],
      [6.4, 1.2, 1.0, 4.2],
      [-7.6, 3.4, 0.6, 0.4],
    ]),
  };
}

function buildMarketInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 1200);
  interiorShell(group, 16, 14, 4, "concrete", "concrete", 0xc4bcae);

  windowBay(group, -4.6, 2.2, 6.82, 4.4, 1.8, Math.PI);
  windowBay(group, 4.6, 2.2, 6.82, 4.4, 1.8, Math.PI);

  // Aisles of shelves.
  for (const sx of [-3.6, 0, 3.6]) {
    addBox(group, 0.9, 0.3, 5.0, lambert(0x8f8a7c), sx, 0.15, -3.4);
    addBox(group, 0.9, 2.0, 5.0, textured("books", 1, 1), sx, 1.0, -3.4);
    for (const sy of [0.55, 1.1, 1.65]) {
      addBox(group, 1.0, 0.06, 5.0, lambert(0x6f6a5e), sx, sy, -3.4);
    }
    addBox(group, 0.9, 0.1, 5.0, lambert(0x9a9484), sx, 2.05, -3.4);
  }

  // Checkout, fridge wall, and crates.
  addBox(group, 3.4, 0.16, 1.2, textured("wood", 2, 1), -5.0, 0.98, 3.4);
  addBox(group, 3.2, 0.9, 1.0, lambert(0x7f857c), -5.0, 0.45, 3.4);
  addBox(group, 0.6, 0.5, 0.5, lambert(0x2b3238), -5.6, 1.2, 3.4);
  addBox(group, 0.5, 0.4, 0.6, lambert(0xc8a24a), -4.2, 1.2, 3.4);
  addBox(group, 7.2, 2.4, 1.0, lambert(0x3d4a52), 0, 1.2, -6.3);
  for (const fx of [-2.2, 0, 2.2]) {
    addBox(
      group,
      2.0,
      1.8,
      0.08,
      new THREE.MeshBasicMaterial({ color: 0x5f7f88 }),
      fx,
      1.3,
      -5.78,
    );
    addBox(group, 2.0, 0.06, 0.1, lambert(0x9aa3a6), fx, 1.1, -5.74);
    addBox(group, 2.0, 0.06, 0.1, lambert(0x9aa3a6), fx, 1.6, -5.74);
  }
  addBox(group, 1.4, 1.2, 1.4, textured("wood", 1, 1), 6.2, 0.6, 4.6);
  addBox(group, 1.1, 0.8, 1.1, textured("wood", 1, 1), 6.2, 1.4, 4.6);

  // Ceiling strip lights and a poster wall.
  for (const lx of [-4, 0, 4]) {
    addBox(group, 2.6, 0.1, 0.5, new THREE.MeshBasicMaterial({ color: 0xf2f0e2 }), lx, 3.9, 0.8);
  }
  addBox(group, 5, 2, 0.2, lambert(0x8a3a34), 4.6, 2.4, -6.8);
  const marketLight = new THREE.PointLight(0xf0f4f2, 34, 18, 1.6);
  marketLight.position.set(0, 3.4, 0.8);
  group.add(marketLight);

  const exit: Interactable = {
    id: "exit-market",
    label: "Leave the market",
    kind: "exit",
    location: "market",
    x: 0,
    z: 1207.0,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: 0, z: 1203.6 },
    bounds: { minX: -7.4, maxX: 7.4, minZ: 1193.0, maxZ: 1207.0 },
    exit,
    colliders: roomColliders(0, 1200, [
      [-3.6, -3.4, 0.5, 2.5],
      [0, -3.4, 0.5, 2.5],
      [3.6, -3.4, 0.5, 2.5],
      [-5.0, 3.4, 1.7, 0.6],
      [6.2, 4.6, 0.75, 0.75],
      [0, -6.3, 3.5, 0.5],
    ]),
  };
}

function buildPoliceInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 1500);
  interiorShell(group, 14, 12, 3.8, "concrete", "brick", 0xa89c90);

  windowBay(group, -3.4, 2.4, 5.82, 2.4, 1.6, Math.PI);
  windowBay(group, 3.4, 2.4, 5.82, 2.4, 1.6, Math.PI);

  // Front desk and counter.
  addBox(group, 5.4, 0.16, 1.2, textured("wood", 2, 1), 0, 1.02, -1.6);
  addBox(group, 5.2, 0.96, 1.0, lambert(0x59635e), 0, 0.48, -1.6);
  addBox(group, 0.7, 0.5, 0.5, lambert(0x2b3238), -1.6, 1.3, -1.6);
  addBox(group, 0.7, 0.1, 0.5, textured("papers", 1, 1), 1.4, 1.1, -1.6);

  // Benches, chairs, and files.
  for (const bx of [-4.6, 4.6]) {
    addBox(group, 3.0, 0.16, 0.8, textured("wood", 2, 1), bx, 0.55, 2.4);
    addBox(group, 3.0, 0.8, 0.16, textured("wood", 2, 1), bx, 0.95, 2.75);
    addBox(group, 0.16, 0.5, 0.7, lambert(0x33352f), bx - 1.2, 0.25, 2.4);
    addBox(group, 0.16, 0.5, 0.7, lambert(0x33352f), bx + 1.2, 0.25, 2.4);
  }
  for (const fx of [-5.6, 5.6]) {
    addBox(group, 1.0, 1.6, 0.7, lambert(0x6b6a62), fx, 0.8, -3.6);
  }
  addBox(group, 2.0, 0.6, 0.7, lambert(0x3d453e), 5.2, 0.55, -3.6);
  addBox(group, 0.9, 1.6, 0.12, lambert(0x8a3a34), 0, 2.6, -5.7);
  addBox(group, 0.7, 1.1, 0.06, lambert(0xd8d2c0), 0, 2.6, -5.6);

  // Holding-cell door and notice board.
  addBox(group, 2.0, 2.6, 0.24, lambert(0x3a4450), 5.9, 1.3, 5.75);
  for (let i = 0; i < 4; i++) {
    addBox(group, 1.8, 0.05, 0.06, lambert(0x1c2428), 5.9, 0.5 + i * 0.5, 5.62);
  }
  addBox(group, 0.12, 2.2, 4.0, lambert(0x6b5a44), -6.88, 2.1, 0.2);
  for (const [nz, ny] of [
    [-1.2, 2.5],
    [0.4, 2.3],
    [1.6, 1.6],
  ] as const) {
    addBox(group, 0.04, 0.5, 0.6, lambert(0xd8d2c0), -6.8, ny, nz);
  }

  addBox(group, 2.2, 0.1, 0.5, new THREE.MeshBasicMaterial({ color: 0xf2f0e2 }), 0, 3.7, 0.4);
  const policeLight = new THREE.PointLight(0xeef2f0, 30, 16, 1.6);
  policeLight.position.set(0, 3.2, 0.6);
  group.add(policeLight);

  const exit: Interactable = {
    id: "exit-police",
    label: "Leave the police station",
    kind: "exit",
    location: "police",
    x: 0,
    z: 1505.4,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: 0, z: 1502.4 },
    bounds: { minX: -6.4, maxX: 6.4, minZ: 1494.6, maxZ: 1505.4 },
    exit,
    colliders: roomColliders(0, 1500, [
      [0, -1.6, 2.7, 0.6],
      [-4.6, 2.4, 1.5, 0.45],
      [4.6, 2.4, 1.5, 0.45],
      [-5.6, -3.6, 0.5, 0.4],
      [5.2, -3.6, 1.0, 0.35],
    ]),
  };
}

function buildMotelInterior(): InteriorSpec {
  const group = new THREE.Group();
  group.position.set(0, 0, 1800);
  interiorShell(group, 14, 10, 3.6, "carpet", "siding", 0xb8a88e);

  windowBay(group, -3.2, 2.2, 4.82, 2.6, 1.6, Math.PI);
  windowBay(group, 3.2, 2.2, 4.82, 2.6, 1.6, Math.PI);

  // Reception desk with a key rack.
  addBox(group, 4.6, 0.16, 1.1, textured("wood", 2, 1), 0, 1.0, -2.0);
  addBox(group, 4.4, 0.94, 0.9, textured("wood", 2, 1), 0, 0.47, -2.0);
  addBox(group, 4.6, 1.6, 0.2, textured("wood", 2, 1), 0, 2.2, -4.75);
  for (let i = 0; i < 4; i++) {
    for (let j = 0; j < 3; j++) {
      addBox(
        group,
        0.22,
        0.22,
        0.06,
        lambert(0xc8a24a),
        -1.2 + i * 0.75,
        1.9 + j * 0.45,
        -4.62,
      );
    }
  }
  addBox(group, 0.5, 0.7, 0.4, lambert(0x2b3238), 1.6, 1.4, -2.0);

  // Lobby chairs, plant, vending machine.
  for (const cx of [-4.4, 4.4]) {
    addBox(group, 1.2, 0.14, 1.2, lambert(0x5a4632), cx, 0.5, 1.0);
    addBox(group, 1.2, 0.9, 0.14, lambert(0x5a4632), cx, 1.0, 1.55);
    addBox(group, 0.14, 0.5, 0.14, lambert(0x3a2a1c), cx, 0.25, 1.0);
  }
  addBox(group, 0.8, 0.6, 0.8, lambert(0x5a4632), -6.0, 0.3, 3.9);
  const lobbyPlant = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6, 0), lambert(0x4d6b3f));
  lobbyPlant.position.set(-6.0, 1.05, 3.9);
  group.add(lobbyPlant);
  addBox(group, 1.2, 1.9, 0.9, lambert(0x5c3a3a), 5.9, 0.95, 3.4);
  addBox(group, 1.0, 1.2, 0.1, new THREE.MeshBasicMaterial({ color: 0x3b4c58 }), 5.9, 1.2, 2.92);

  // Rug, pendant, and a warm light.
  const lobbyRug = new THREE.Mesh(
    new THREE.PlaneGeometry(7, 5),
    new THREE.MeshLambertMaterial({ map: surface("carpet", 3, 2), color: 0x6b4a3a }),
  );
  lobbyRug.rotation.x = -Math.PI / 2;
  lobbyRug.position.set(0, 0.02, 1.2);
  group.add(lobbyRug);
  addBox(
    group,
    1.4,
    0.08,
    0.8,
    new THREE.MeshBasicMaterial({ color: 0xf4e7c4 }),
    0,
    3.52,
    1.0,
  );
  const motelLight = new THREE.PointLight(0xffe0b0, 30, 14, 1.6);
  motelLight.position.set(0, 3.2, 1.0);
  group.add(motelLight);

  const exit: Interactable = {
    id: "exit-motel",
    label: "Leave the motel",
    kind: "exit",
    location: "motel",
    x: 0,
    z: 1804.4,
    radius: 2.2,
  };
  return {
    group,
    spawn: { x: 0, z: 1800.8 },
    bounds: { minX: -6.4, maxX: 6.4, minZ: 1795.6, maxZ: 1804.4 },
    exit,
    colliders: roomColliders(0, 1800, [
      [0, -2.0, 2.3, 0.55],
      [-4.4, 1.0, 0.65, 0.65],
      [4.4, 1.0, 0.65, 0.65],
      [-6.0, 3.9, 0.4, 0.4],
      [5.9, 3.4, 0.6, 0.45],
    ]),
  };
}

/* ------------------------------------------------------------------ */
/* Character                                                           */
/* ------------------------------------------------------------------ */

export interface CharacterPalette {
  suit: number;
  shirt: number;
  skin: number;
  hair: number;
  tie: number;
  legs: number;
  cap?: boolean;
  longHair?: boolean;
  glasses?: boolean;
  apron?: number;
  robe?: boolean;
  scale?: number;
}

const DEFAULT_PALETTE: CharacterPalette = {
  suit: 0x2b3446,
  shirt: 0xd6cfbd,
  skin: 0xc09068,
  hair: 0x241c17,
  tie: 0x7d3a32,
  legs: 0x24292f,
};

export function buildCharacter(palette: CharacterPalette = DEFAULT_PALETTE): CharacterRig {
  const group = new THREE.Group();
  const suit = lambert(palette.suit);
  const shirt = lambert(palette.shirt);
  const skin = lambert(palette.skin);
  const hair = lambert(palette.hair);
  const shoe = lambert(0x14171a);
  const tie = lambert(palette.tie);
  const legs = lambert(palette.legs);

  const torso = new THREE.Group();
  addBox(torso, 0.62, 0.78, 0.34, suit, 0, 1.28, 0);
  addBox(torso, 0.26, 0.62, 0.06, shirt, 0, 1.34, 0.18);
  addBox(torso, 0.1, 0.5, 0.05, tie, 0, 1.28, 0.21);
  group.add(torso);

  addBox(group, 0.34, 0.34, 0.32, skin, 0, 1.82, 0);
  addBox(group, 0.37, 0.12, 0.35, hair, 0, 1.98, 0);
  addBox(group, 0.37, 0.1, 0.06, hair, 0, 1.89, -0.15);
  addBox(group, 0.07, 0.09, 0.06, lambert(0x1a1410), -0.15, 1.79, 0.14);
  addBox(group, 0.07, 0.09, 0.06, lambert(0x1a1410), 0.15, 1.79, 0.14);
  if (palette.cap) {
    addBox(group, 0.4, 0.1, 0.36, lambert(0x1c2733), 0, 2.02, 0);
    addBox(group, 0.34, 0.04, 0.16, lambert(0x1c2733), 0, 1.98, 0.24);
  }
  if (palette.longHair) {
    addBox(group, 0.4, 0.44, 0.14, hair, 0, 1.72, -0.2);
    addBox(group, 0.08, 0.34, 0.22, hair, -0.22, 1.78, -0.05);
    addBox(group, 0.08, 0.34, 0.22, hair, 0.22, 1.78, -0.05);
  }
  if (palette.glasses) {
    addBox(group, 0.11, 0.06, 0.02, lambert(0x161a1c), -0.09, 1.82, 0.17);
    addBox(group, 0.11, 0.06, 0.02, lambert(0x161a1c), 0.09, 1.82, 0.17);
    addBox(group, 0.06, 0.02, 0.02, lambert(0x161a1c), 0, 1.82, 0.17);
  }
  if (palette.apron) {
    addBox(group, 0.46, 0.74, 0.04, lambert(palette.apron), 0, 1.18, 0.19);
  }
  if (palette.robe) {
    addBox(group, 0.86, 1.1, 0.46, suit, 0, 0.68, 0);
  }
  if (palette.scale) group.scale.setScalar(palette.scale);

  function limb(
    x: number,
    y: number,
    length: number,
    thickness: number,
    material: THREE.Material,
    endMaterial?: THREE.Material,
  ): THREE.Group {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    const mesh = box(thickness, length, thickness, material, 0, -length / 2, 0);
    pivot.add(mesh);
    if (endMaterial) {
      const end = box(thickness * 1.05, thickness * 1.1, thickness * 1.3, endMaterial, 0, -length + thickness * 0.2, 0.06);
      pivot.add(end);
    }
    group.add(pivot);
    return pivot;
  }

  const leftLeg = limb(-0.17, 0.88, 0.86, 0.24, legs, shoe);
  const rightLeg = limb(0.17, 0.88, 0.86, 0.24, legs, shoe);
  const leftArm = limb(-0.4, 1.6, 0.64, 0.17, suit, skin);
  const rightArm = limb(0.4, 1.6, 0.64, 0.17, suit, skin);

  group.add(fakeShadow(0.55));

  return { group, torso, leftLeg, rightLeg, leftArm, rightArm };
}

export function buildWorld(scene: THREE.Scene): BuiltWorld {
  const { colliders, interactables } = buildTown(scene);
  colliders.push(...buildStreet(scene));
  const library = buildLibraryInterior();
  const home = buildHomeInterior();
  const court = buildCourtInterior();
  const diner = buildDinerInterior();
  const market = buildMarketInterior();
  const police = buildPoliceInterior();
  const motel = buildMotelInterior();
  scene.add(library.group, home.group, court.group);
  scene.add(diner.group, market.group, police.group, motel.group);

  return {
    colliders,
    interactables,
    interiors: { library, home, court, diner, market, police, motel },
    character: buildCharacter(),
  };
}

