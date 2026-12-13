import * as THREE from "three";
import { adTexture, sealTexture, signTexture, surface } from "./textures";
import { buildFacade } from "./architecture";
import type { Collider } from "./buildings";

// Storefronts and street furniture around the square.
// Everything is built from boxes and flat textures to hold the PS2-era look.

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

function sign(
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
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({
      map: signTexture(text, { width: 256, height: 64, sub }),
    }),
  );
  mesh.position.set(x, y, z);
  mesh.rotation.y = rotY;
  parent.add(mesh);
}

function shadow(radius: number): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.CircleGeometry(radius, 10),
    new THREE.MeshBasicMaterial({
      color: 0x0a0d0a,
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
    }),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  return mesh;
}

function parkedCar(
  parent: THREE.Object3D,
  x: number,
  z: number,
  colour: number,
  rotY: number,
): void {
  const g = new THREE.Group();
  addBox(g, 3.8, 0.75, 1.75, lambert(colour), 0, 0.6, 0);
  addBox(g, 2.0, 0.65, 1.55, lambert(0x2c3a40), -0.2, 1.25, 0);
  addBox(g, 1.9, 0.05, 1.45, lambert(0xa8bcc0), -0.2, 1.6, 0);
  const wheelGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.22, 8);
  const wheelMat = lambert(0x14171a);
  for (const wx of [-1.2, 1.2]) {
    for (const wz of [-0.9, 0.9]) {
      const wheel = new THREE.Mesh(wheelGeo, wheelMat);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(wx, 0.32, wz);
      g.add(wheel);
    }
  }
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  g.add(shadow(2));
  parent.add(g);
}

function powerPole(parent: THREE.Object3D, x: number, z: number): THREE.Vector3 {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 9, 5), lambert(0x4a3b2c));
  pole.position.y = 4.5;
  g.add(pole);
  addBox(g, 2.4, 0.14, 0.14, lambert(0x3c3126), 0, 8.2, 0);
  addBox(g, 1.6, 0.12, 0.12, lambert(0x3c3126), 0, 7.4, 0);
  g.position.set(x, 0, z);
  g.add(shadow(0.6));
  parent.add(g);
  return new THREE.Vector3(x, 8.2, z);
}

function waterTower(parent: THREE.Object3D, x: number, z: number): void {
  const g = new THREE.Group();
  for (const [lx, lz] of [
    [-1.6, -1.6],
    [1.6, -1.6],
    [-1.6, 1.6],
    [1.6, 1.6],
  ] as const) {
    addBox(g, 0.3, 9, 0.3, lambert(0x6a6257), lx, 4.5, lz);
  }
  const tank = new THREE.Mesh(
    new THREE.CylinderGeometry(3.1, 3.1, 3.6, 8),
    textured("siding", 4, 2, 0x9a8f78),
  );
  tank.position.y = 10.4;
  g.add(tank);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.6, 8), lambert(0x5c4a3a));
  roof.position.y = 12.9;
  g.add(roof);
  const band = new THREE.Mesh(new THREE.TorusGeometry(3.12, 0.09, 4, 12), lambert(0xc8a24a));
  band.rotation.x = Math.PI / 2;
  band.position.y = 10.4;
  g.add(band);
  g.position.set(x, 0, z);
  g.add(shadow(3.2));
  parent.add(g);
}

export function buildStreet(scene: THREE.Scene): Collider[] {
  const colliders: Collider[] = [];
  const group = new THREE.Group();
  scene.add(group);

  /* Diner ------------------------------------------------------------ */
  const diner = new THREE.Group();
  diner.position.set(-24, 0, 40);
  group.add(diner);
  diner.add(buildFacade({ width: 18, depth: 10, height: 5, wall: 0x86775f, roof: 0x49383b, trim: 0xd3c19e, style: "diner", doorOffsetX: 0 }));
  addBox(diner, 16.4, 0.18, 2.4, lambert(0x8a3a30), 0, 3.55, -5.9).rotation.x = -0.22;
  const dinerGlass = new THREE.MeshBasicMaterial({ color: 0x2b3f45 });
  addBox(diner, 5.6, 2.4, 0.2, dinerGlass, -4.6, 2.5, -5.05);
  addBox(diner, 4.6, 2.4, 0.2, dinerGlass, 4.4, 2.5, -5.05);
  addBox(diner, 2.4, 3.3, 0.25, lambert(0x3a2a20), 0, 1.65, -5.05);
  addBox(diner, 0.14, 1.0, 0.14, lambert(0xc8a24a), 0.9, 1.9, -5.2);
  sign(diner, "Copper Kettle", "Diner · all day breakfast", 13, 1.8, 0, 4.35, -5.2, Math.PI);
  colliders.push({ minX: -34.2, maxX: -13.8, minZ: 34.0, maxZ: 46.0 });

  /* Market ----------------------------------------------------------- */
  const market = new THREE.Group();
  market.position.set(24, 0, 40);
  group.add(market);
  market.add(buildFacade({ width: 16, depth: 10, height: 4.6, wall: 0x665c50, roof: 0x354448, trim: 0xc4b79d, style: "market", doorOffsetX: 0 }));
  addBox(market, 15, 2.2, 0.2, dinerGlass, 0, 2.2, -5.05);
  addBox(market, 2.2, 3.0, 0.25, lambert(0x2a3530), 0, 1.5, -5.05);
  sign(market, "Rite Stop", "Open 24 hours", 11, 1.6, 0, 3.9, -5.2, Math.PI);
  // Sale posters taped inside the glass.
  const poster = new THREE.MeshBasicMaterial({ map: adTexture() });
  for (const px of [-5.4, 5.2]) {
    const board = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.4), poster);
    board.position.set(px, 2.3, -5.18);
    board.rotation.y = Math.PI;
    market.add(board);
  }
  colliders.push({ minX: 14.8, maxX: 33.2, minZ: 34.0, maxZ: 46.0 });

  /* Police station --------------------------------------------------- */
  const police = new THREE.Group();
  police.position.set(-48, 0, -24);
  group.add(police);
  police.add(buildFacade({ width: 14, depth: 12, height: 6, wall: 0x555e61, roof: 0x303a43, trim: 0x9d988e, style: "police", doorOffsetX: 0 }));
  const policeGlass = new THREE.MeshBasicMaterial({ color: 0x25333a });
  addBox(police, 0.2, 1.8, 3.2, policeGlass, 7.05, 3.6, -2.4);
  addBox(police, 0.2, 1.8, 3.2, policeGlass, 7.05, 3.6, 2.4);
  // Bars on the windows.
  for (const bz of [-2.4, 2.4]) {
    for (let i = -1; i <= 1; i++) {
      addBox(police, 0.12, 1.9, 0.1, lambert(0x1c2428), 7.1, 3.6, bz + i * 0.9);
    }
  }
  addBox(police, 0.3, 3.6, 2.6, lambert(0x2a3a44), 7.05, 1.8, 0);
  addBox(police, 0.5, 0.4, 4, lambert(0x3b4f6b), 6.8, 6.7, 0);
  sign(police, "Police", "County patrol · district 4", 7, 1.2, 7.25, 5.3, 0, Math.PI / 2);
  colliders.push({ minX: -56.0, maxX: -40.0, minZ: -31.0, maxZ: -17.0 });

  /* Motel ------------------------------------------------------------ */
  const motel = new THREE.Group();
  motel.position.set(48, 0, -24);
  group.add(motel);
  motel.add(buildFacade({ width: 16, depth: 12, height: 4.8, wall: 0x706b66, roof: 0x332f3b, trim: 0xb19c83, style: "motel", doorOffsetX: -5.5 }));
  for (let i = 0; i < 4; i++) {
    const dz = -4.2 + i * 2.8;
    addBox(motel, 0.25, 3.0, 1.6, lambert(0x4a3526), -8.05, 1.5, dz);
    addBox(motel, 0.2, 1.4, 1.4, motelGlass(dinerGlass), -8.05, 3.4, dz);
  }
  sign(motel, "Sunset Motel", "Vacancy · color tv", 9, 1.5, -8.25, 4.0, 0, -Math.PI / 2);
  colliders.push({ minX: 39.0, maxX: 57.0, minZ: -31.0, maxZ: -17.0 });

  /* Billboard -------------------------------------------------------- */
  const billboard = new THREE.Group();
  billboard.position.set(4, 0, 56);
  group.add(billboard);
  for (const px of [-3.6, 3.6]) {
    addBox(billboard, 0.35, 7, 0.35, lambert(0x4a4038), px, 3.5, 0);
  }
  addBox(billboard, 12, 5, 0.3, lambert(0x6b5f50), 0, 8, 0);
  const ad = new THREE.Mesh(
    new THREE.PlaneGeometry(11.4, 4.4),
    new THREE.MeshBasicMaterial({ map: adTexture() }),
  );
  ad.position.set(0, 8, -0.2);
  ad.rotation.y = Math.PI;
  billboard.add(ad);
  colliders.push({ minX: 0.2, maxX: 7.8, minZ: 55.6, maxZ: 56.4 });

  /* Street furniture ------------------------------------------------ */
  // Fire hydrant
  const hydrant = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.8, 6), lambert(0x8a3a34));
  body.position.y = 0.4;
  hydrant.add(body);
  addBox(hydrant, 0.7, 0.16, 0.2, lambert(0x8a3a34), 0, 0.6, 0);
  addBox(hydrant, 0.3, 0.14, 0.14, lambert(0xc8a24a), 0, 0.85, 0);
  hydrant.position.set(8, 0, 11);
  group.add(hydrant);
  colliders.push({ minX: 7.45, maxX: 8.55, minZ: 10.45, maxZ: 11.55 });

  // Mailbox and newspaper boxes
  const mailbox = new THREE.Group();
  addBox(mailbox, 0.9, 0.9, 1.2, lambert(0x2f4a63), 0, 1.2, 0);
  addBox(mailbox, 0.9, 0.1, 1.2, lambert(0x3b5a75), 0, 1.7, 0);
  addBox(mailbox, 0.16, 0.8, 0.16, lambert(0x2a3036), -0.3, 0.4, 0);
  addBox(mailbox, 0.16, 0.8, 0.16, lambert(0x2a3036), 0.3, 0.4, 0);
  mailbox.position.set(-8, 0, 4);
  group.add(mailbox);
  colliders.push({ minX: -9, maxX: -7, minZ: 3.2, maxZ: 4.8 });

  const newsBox = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    addBox(newsBox, 0.7, 1.1, 0.7, lambert([0x8a3a34, 0x3d4f63, 0x6b6257][i]), i * 0.8, 0.6, 0);
    addBox(newsBox, 0.5, 0.4, 0.06, lambert(0x2a3036), i * 0.8, 0.95, -0.37);
  }
  newsBox.position.set(11, 0, 4.6);
  newsBox.position.set(11, 0, 4.6);
  group.add(newsBox);
  colliders.push({ minX: 10.5, maxX: 13.2, minZ: 4.0, maxZ: 5.2 });

  // Trash cans
  for (const [bx, bz] of [
    [13.5, 8],
    [-12, 9.5],
    [9, -17],
  ] as const) {
    const bin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.36, 1.1, 7),
      textured("gravel", 1, 1, 0x555a52),
    );
    bin.position.set(bx, 0.55, bz);
    bin.add(shadow(0.5));
    group.add(bin);
    colliders.push({ minX: bx - 0.48, maxX: bx + 0.48, minZ: bz - 0.48, maxZ: bz + 0.48 });
  }

  // Phone booth
  const booth = new THREE.Group();
  addBox(booth, 1.3, 2.6, 1.3, lambert(0x2f3f38), 0, 1.3, 0);
  addBox(booth, 1.0, 1.8, 0.06, new THREE.MeshBasicMaterial({ color: 0x3d5058 }), 0, 1.5, -0.67);
  addBox(booth, 1.2, 0.2, 1.2, lambert(0x2a3a33), 0, 2.7, 0);
  addBox(booth, 0.28, 0.34, 0.08, lambert(0xc8bfae), 0, 1.5, -0.72);
  booth.position.set(18, 0, 2);
  booth.rotation.y = Math.PI / 2;
  booth.add(shadow(1));
  group.add(booth);
  colliders.push({ minX: 17.2, maxX: 18.8, minZ: 1.2, maxZ: 2.8 });

  // Bus shelter
  const shelter = new THREE.Group();
  for (const sx of [-2.4, 2.4]) {
    addBox(shelter, 0.16, 2.8, 0.16, lambert(0x2a3036), sx, 1.4, 0.6);
    addBox(shelter, 0.16, 2.8, 0.16, lambert(0x2a3036), sx, 1.4, -0.6);
  }
  addBox(shelter, 5.2, 0.18, 1.8, lambert(0x3d4a52), 0, 2.9, 0);
  addBox(shelter, 4.6, 0.16, 0.6, lambert(0x3b3f3a), 0, 0.55, 0.2);
  addBox(shelter, 4.6, 0.6, 0.14, lambert(0x3b3f3a), 0, 0.9, 0.5);
  addBox(shelter, 4.9, 1.8, 0.08, new THREE.MeshBasicMaterial({ color: 0x33454c }), 0, 1.6, -0.8);
  shelter.position.set(-16, 0, 22);
  shelter.add(shadow(2.4));
  group.add(shelter);
  colliders.push({ minX: -18.8, maxX: -13.2, minZ: 20.8, maxZ: 22.6 });

  // Court planters
  for (const px of [-13, 13]) {
    const planter = new THREE.Group();
    addBox(planter, 3, 0.8, 1.4, textured("stone", 2, 1), 0, 0.4, 0);
    addBox(planter, 2.6, 0.3, 1.0, lambert(0x4a3a28), 0, 0.85, 0);
    const shrub = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 0), lambert(0x4d6b3f));
    shrub.position.y = 1.5;
    planter.add(shrub);
    planter.position.set(px, 0, -22);
    group.add(planter);
    colliders.push({ minX: px - 1.7, maxX: px + 1.7, minZ: -22.8, maxZ: -21.2 });
  }

  // Dumpster behind the diner
  const dumpster = new THREE.Group();
  addBox(dumpster, 3.4, 1.6, 1.8, lambert(0x3f5548), 0, 0.85, 0);
  addBox(dumpster, 3.4, 0.18, 1.9, lambert(0x30463a), 0, 1.75, 0);
  dumpster.position.set(-33, 0, 47);
  dumpster.add(shadow(2));
  group.add(dumpster);
  colliders.push({ minX: -34.9, maxX: -31.1, minZ: 46, maxZ: 48 });

  // Police cruiser
  parkedCar(group, -44, -12, 0x2f3f55, Math.PI / 2);
  const lightBar = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.18, 0.5), lambert(0x6a7f9a));
  lightBar.position.set(-44, 1.62, -12);
  group.add(lightBar);

  // Parked cars on the square
  parkedCar(group, 32, 12, 0x6b5c48, Math.PI / 2);
  parkedCar(group, -30, 8, 0x4a5560, -Math.PI / 2);

  // Crosswalk on the path to the courthouse
  for (let i = -3; i <= 3; i++) {
    addBox(group, 0.9, 0.02, 3.2, lambert(0xd8d2c0), i * 1.3, 0.03, 2);
  }

  // Street name signs
  const streetSign = new THREE.Group();
  addBox(streetSign, 0.14, 4.2, 0.14, lambert(0x3a444a), 0, 2.1, 0);
  const mainSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.5),
    new THREE.MeshBasicMaterial({
      map: signTexture("Main St", { width: 256, height: 64, bg: "#1e3a2a" }),
    }),
  );
  mainSign.position.set(1.1, 3.9, 0);
  streetSign.add(mainSign);
  const courtSign = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 0.5),
    new THREE.MeshBasicMaterial({
      map: signTexture("Court Sq", { width: 256, height: 64, bg: "#1e3a2a" }),
    }),
  );
  courtSign.position.set(0, 3.4, 1.1);
  courtSign.rotation.y = Math.PI / 2;
  streetSign.add(courtSign);
  streetSign.position.set(15, 0, 6);
  group.add(streetSign);

  // Flagpole by the courthouse
  const flag = new THREE.Group();
  addBox(flag, 0.14, 9, 0.14, lambert(0x9a8f78), 0, 4.5, 0);
  addBox(flag, 2.0, 1.2, 0.06, lambert(0x7a3a34), 1.05, 8.1, 0);
  addBox(flag, 2.0, 0.5, 0.07, lambert(0x2f3f55), 1.05, 8.45, 0);
  flag.position.set(21, 0, -29);
  group.add(flag);

  // Power poles and lines
  const poleA = powerPole(group, -60, 12);
  const poleB = powerPole(group, -60, -24);
  const poleC = powerPole(group, 60, 12);
  const poleD = powerPole(group, 60, -24);
  const wireMat = new THREE.LineBasicMaterial({ color: 0x2a2a28 });
  const wire = (a: THREE.Vector3, b: THREE.Vector3) => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      points.push(
        new THREE.Vector3(
          a.x + (b.x - a.x) * t,
          a.y + (b.y - a.y) * t - Math.sin(t * Math.PI) * 0.9,
          a.z + (b.z - a.z) * t,
        ),
      );
    }
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), wireMat));
  };
  wire(poleA, poleB);
  wire(poleC, poleD);
  wire(poleA, poleC);
  wire(poleB, poleD);

  // Water tower on the skyline
  waterTower(group, -66, 42);

  // Gravel pads for the police station and motel
  for (const [px, pz] of [
    [-48, -24],
    [48, -24],
  ] as const) {
    const pad = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 16),
      new THREE.MeshLambertMaterial({ map: surface("gravel", 6, 5) }),
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(px, 0.012, pz);
    group.add(pad);
  }

  return colliders;
}

function motelGlass(base: THREE.MeshBasicMaterial): THREE.MeshBasicMaterial {
  return base;
}

export function courtSealTexture(): THREE.Texture {
  return sealTexture();
}
