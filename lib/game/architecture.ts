import * as THREE from "three";

export type FacadeStyle = "civic" | "brick" | "residential" | "diner" | "market" | "police" | "motel";

export interface FacadeOptions {
  width: number;
  depth: number;
  height: number;
  wall: number;
  roof: number;
  trim?: number;
  rotation?: number;
  doorOffsetX?: number;
  style: FacadeStyle;
}

const standard = (color: number, roughness = 0.82, metalness = 0) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

/** Rounded, detailed architectural shell. Local entrance side is -Z. */
export function buildFacade(options: FacadeOptions): THREE.Group {
  const { width, depth, height, rotation = 0, style } = options;
  const root = new THREE.Group();
  root.rotation.y = rotation;
  const wall = standard(options.wall, 0.9);
  const trim = standard(options.trim ?? 0x554c49, 0.78);
  const roof = standard(options.roof, 0.88);
  const glass = new THREE.MeshStandardMaterial({
    color: 0x243749,
    roughness: 0.2,
    metalness: 0.12,
    emissive: 0x17212e,
    emissiveIntensity: 0.34,
  });

  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(-width / 2, 0);
  bodyShape.lineTo(width / 2, 0);
  bodyShape.lineTo(width / 2, height);
  bodyShape.lineTo(-width / 2, height);
  bodyShape.closePath();
  const bodyGeometry = new THREE.ExtrudeGeometry(bodyShape, {
    depth,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.11,
    bevelThickness: 0.12,
    curveSegments: 4,
  });
  bodyGeometry.translate(0, 0.5, -depth / 2);
  const body = new THREE.Mesh(bodyGeometry, wall);
  body.castShadow = true;
  body.receiveShadow = true;
  root.add(body);

  const foundation = new THREE.Mesh(new THREE.BoxGeometry(width + 0.7, 0.42, depth + 0.7), standard(0x34343a, 0.95));
  foundation.position.set(0, 0.25, 0);
  foundation.castShadow = true;
  foundation.receiveShadow = true;
  root.add(foundation);

  if (style === "civic" || style === "police") {
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(width + 0.75, 0.42, depth + 0.55), trim);
    cornice.position.set(0, height + 0.72, 0);
    cornice.castShadow = true;
    root.add(cornice);
    if (style === "civic") {
      for (const x of [-width * 0.36, -width * 0.22, -width * 0.08, width * 0.08, width * 0.22, width * 0.36]) {
        const column = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, height - 0.45, 12), standard(0xb4aa97, 0.82));
        column.position.set(x, height / 2 + 0.62, -depth / 2 - 0.22);
        column.castShadow = true;
        root.add(column);
      }
      const pediment = new THREE.Mesh(new THREE.ConeGeometry(width * 0.54, 2.9, 3), trim);
      pediment.rotation.y = Math.PI / 2;
      pediment.position.set(0, height + 2.1, -depth / 2 - 0.32);
      pediment.castShadow = true;
      root.add(pediment);
    }
  } else if (style === "residential" || style === "diner" || style === "market" || style === "motel") {
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-width * 0.58, 0);
    roofShape.lineTo(width * 0.58, 0);
    roofShape.lineTo(0, Math.min(3.6, height * 0.48));
    roofShape.closePath();
    const roofGeometry = new THREE.ExtrudeGeometry(roofShape, { depth: depth + 1, bevelEnabled: true, bevelSegments: 2, bevelSize: 0.08, bevelThickness: 0.08 });
    roofGeometry.translate(0, height + 0.5, -depth / 2 - 0.5);
    const roofMesh = new THREE.Mesh(roofGeometry, roof);
    roofMesh.castShadow = true;
    root.add(roofMesh);
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(width + 0.35, 0.3, 0.32), trim);
    fascia.position.set(0, height + 0.52, -depth / 2 - 0.12);
    root.add(fascia);
  } else {
    const parapet = new THREE.Mesh(new THREE.BoxGeometry(width + 0.45, 0.82, depth + 0.45), trim);
    parapet.position.set(0, height + 0.84, 0);
    parapet.castShadow = true;
    root.add(parapet);
  }

  const front = -depth / 2 - 0.14;
  const windowCount = Math.max(2, Math.floor(width / (style === "civic" ? 4.6 : 3.8)));
  for (let i = 0; i < windowCount; i += 1) {
    const x = -width * 0.38 + (width * 0.76 * i) / Math.max(1, windowCount - 1);
    const isStorefront = style === "diner" || style === "market";
    const w = isStorefront ? Math.min(3.8, width / (windowCount + 0.5)) : 1.45;
    const h = isStorefront ? 2.25 : 1.72;
    const y = isStorefront ? height * 0.55 : height * 0.62;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.26, h + 0.24, 0.18), trim);
    frame.position.set(x, y, front);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(w, h), glass);
    pane.position.set(x, y, front - 0.105);
    root.add(frame, pane);
    if (style === "police") {
      for (let bar = -1; bar <= 1; bar += 1) {
        const grille = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, h, 6), standard(0x20262d, 0.7, 0.45));
        grille.position.set(x + bar * (w / 3), y, front - 0.16);
        root.add(grille);
      }
    }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.38, 0.12, 0.35), trim);
    sill.position.set(x, y - h / 2 - 0.12, front - 0.05);
    root.add(sill);
  }

  const doorX = options.doorOffsetX ?? (style === "civic" ? 0 : width * 0.24);
  const door = new THREE.Mesh(new THREE.BoxGeometry(style === "civic" ? 2 : 1.45, 3.25, 0.24), standard(style === "police" ? 0x243644 : 0x34261f, 0.72));
  door.position.set(doorX, 2.1, front - 0.04);
  door.castShadow = true;
  root.add(door);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 8), standard(0xc8a24a, 0.32, 0.7));
  knob.position.set(doorX + 0.43, 2.05, front - 0.19);
  root.add(knob);
  const step = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.28, 0.8), standard(0x77716b, 0.9));
  step.position.set(doorX, 0.47, front - 0.46);
  root.add(step);

  if (style === "market" || style === "diner") {
    const awningMat = standard(style === "diner" ? 0x7d3a3c : 0x52614d, 0.8);
    const awning = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92, 0.22, 1.15), awningMat);
    awning.position.set(0, height * 0.72, front - 0.52);
    root.add(awning);
    for (let i = 0; i < 7; i += 1) {
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(width * 0.92 / 7, 0.025, 1.08), standard(i % 2 ? 0xe0d2bb : (style === "diner" ? 0x7d3a3c : 0x52614d), 0.8));
      stripe.position.set(-width * 0.46 + width * (i + 0.5) / 7, height * 0.72 + 0.13, front - 0.52);
      root.add(stripe);
    }
  }

  return root;
}
