import * as THREE from 'three';

export interface GymMaterialPalette {
  chromeSteel: THREE.MeshStandardMaterial;
  knurledSteel: THREE.MeshStandardMaterial;
  brushedGold: THREE.MeshStandardMaterial;
  matteCharcoalIron: THREE.MeshStandardMaterial;
  darkRubber: THREE.MeshStandardMaterial;
  stitchedLeather: THREE.MeshStandardMaterial;
  plateFace: THREE.MeshStandardMaterial;
  treadmillBelt: THREE.MeshStandardMaterial;
  consoleGlass: THREE.MeshStandardMaterial;
  goldEmissive: THREE.MeshStandardMaterial;
}

/**
 * Calibrated MeshStandardMaterial palette tuned for RoomEnvironment IBL.
 * Runs 3-4x faster on Android, Apple WebKit, and laptop GPUs than MeshPhysicalMaterial anisotropy/clearcoat.
 */
export function createGymMaterialPalette(textures: {
  knurlTex: THREE.CanvasTexture;
  brushedTex: THREE.CanvasTexture;
  plateFaceTex: THREE.CanvasTexture;
  beltTex: THREE.CanvasTexture;
}): GymMaterialPalette {
  return {
    chromeSteel: new THREE.MeshStandardMaterial({
      color: 0xd4d7dd,
      metalness: 0.94,
      roughness: 0.18,
      envMapIntensity: 1.15,
    }),
    knurledSteel: new THREE.MeshStandardMaterial({
      color: 0xb0b5be,
      metalness: 0.9,
      roughness: 0.36,
      bumpMap: textures.knurlTex,
      bumpScale: 0.015,
      envMapIntensity: 1.0,
    }),
    brushedGold: new THREE.MeshStandardMaterial({
      color: 0xe94b4b,
      metalness: 0.76,
      roughness: 0.24,
      envMapIntensity: 1.2,
    }),
    matteCharcoalIron: new THREE.MeshStandardMaterial({
      color: 0x151515,
      map: textures.brushedTex,
      metalness: 0.62,
      roughness: 0.48,
      envMapIntensity: 0.9,
    }),
    darkRubber: new THREE.MeshStandardMaterial({
      color: 0x0b0b0b,
      metalness: 0.08,
      roughness: 0.85,
    }),
    stitchedLeather: new THREE.MeshStandardMaterial({
      color: 0x151515,
      metalness: 0.1,
      roughness: 0.58,
    }),
    plateFace: new THREE.MeshStandardMaterial({
      map: textures.plateFaceTex,
      metalness: 0.68,
      roughness: 0.36,
    }),
    treadmillBelt: new THREE.MeshStandardMaterial({
      map: textures.beltTex,
      metalness: 0.12,
      roughness: 0.78,
    }),
    consoleGlass: new THREE.MeshStandardMaterial({
      color: 0x0a0b0d,
      metalness: 0.45,
      roughness: 0.12,
    }),
    goldEmissive: new THREE.MeshStandardMaterial({
      color: 0xe94b4b,
      emissive: 0xe94b4b,
      emissiveIntensity: 1.1,
      metalness: 0.3,
      roughness: 0.25,
    }),
  };
}

function createLathePlateGeometry(
  outerR: number,
  innerR: number,
  halfThickness: number,
  axis: 'x' | 'y' = 'x',
  segments = 32
): THREE.LatheGeometry {
  const bevel = 0.032;
  const lipR = outerR * 0.82;
  const recess = halfThickness * 0.58;
  const pts = [
    new THREE.Vector2(innerR, -halfThickness),
    new THREE.Vector2(innerR + 0.06, -halfThickness),
    new THREE.Vector2(innerR + 0.08, -recess),
    new THREE.Vector2(lipR - 0.04, -recess),
    new THREE.Vector2(lipR, -halfThickness),
    new THREE.Vector2(outerR - bevel, -halfThickness),
    new THREE.Vector2(outerR, -halfThickness + bevel),
    new THREE.Vector2(outerR, halfThickness - bevel),
    new THREE.Vector2(outerR - bevel, halfThickness),
    new THREE.Vector2(lipR, halfThickness),
    new THREE.Vector2(lipR - 0.04, recess),
    new THREE.Vector2(innerR + 0.08, recess),
    new THREE.Vector2(innerR + 0.06, halfThickness),
    new THREE.Vector2(innerR, halfThickness),
    new THREE.Vector2(innerR, -halfThickness),
  ];
  const geo = new THREE.LatheGeometry(pts, segments);
  if (axis === 'x') {
    geo.rotateZ(Math.PI / 2);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildHeroDumbbell(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const shaftPts = [
    new THREE.Vector2(0.0, -0.82),
    new THREE.Vector2(0.115, -0.82),
    new THREE.Vector2(0.125, -0.68),
    new THREE.Vector2(0.145, -0.35),
    new THREE.Vector2(0.155, 0.0),
    new THREE.Vector2(0.145, 0.35),
    new THREE.Vector2(0.125, 0.68),
    new THREE.Vector2(0.115, 0.82),
    new THREE.Vector2(0.0, 0.82),
  ];
  const shaftGeo = new THREE.LatheGeometry(shaftPts, 24);
  shaftGeo.rotateZ(Math.PI / 2);
  group.add(new THREE.Mesh(shaftGeo, mats.knurledSteel));

  const collarGeo = new THREE.CylinderGeometry(0.22, 0.2, 0.14, 24);
  collarGeo.rotateZ(Math.PI / 2);
  const goldRingGeo = new THREE.TorusGeometry(0.215, 0.022, 10, 28);
  goldRingGeo.rotateY(Math.PI / 2);

  [-0.84, 0.84].forEach((xPos) => {
    const collar = new THREE.Mesh(collarGeo, mats.chromeSteel);
    collar.position.x = xPos;
    group.add(collar);

    const ring = new THREE.Mesh(goldRingGeo, mats.brushedGold);
    ring.position.x = xPos > 0 ? xPos - 0.05 : xPos + 0.05;
    group.add(ring);
  });

  const innerPlateGeo = createLathePlateGeometry(0.86, 0.14, 0.135, 'x', 32);
  const outerPlateGeo = createLathePlateGeometry(0.76, 0.14, 0.115, 'x', 32);
  const faceDiscGeo = new THREE.CylinderGeometry(0.64, 0.64, 0.02, 32);
  faceDiscGeo.rotateZ(Math.PI / 2);
  const outerGoldBezelGeo = new THREE.TorusGeometry(0.79, 0.024, 10, 32);
  outerGoldBezelGeo.rotateY(Math.PI / 2);
  const hexBoltGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.1, 6);
  hexBoltGeo.rotateZ(Math.PI / 2);
  const sleeveGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.6, 20);
  sleeveGeo.rotateZ(Math.PI / 2);

  [-1, 1].forEach((dir) => {
    const sideGroup = new THREE.Group();
    sideGroup.position.x = dir * 1.18;

    sideGroup.add(new THREE.Mesh(sleeveGeo, mats.chromeSteel));

    const plateA = new THREE.Mesh(innerPlateGeo, mats.matteCharcoalIron);
    plateA.position.x = -dir * 0.145;
    sideGroup.add(plateA);

    const plateB = new THREE.Mesh(outerPlateGeo, mats.matteCharcoalIron);
    plateB.position.x = dir * 0.145;
    sideGroup.add(plateB);

    sideGroup.add(new THREE.Mesh(outerGoldBezelGeo, mats.brushedGold));

    const faceCap = new THREE.Mesh(faceDiscGeo, mats.plateFace);
    faceCap.position.x = dir * 0.275;
    sideGroup.add(faceCap);

    const hexBolt = new THREE.Mesh(hexBoltGeo, mats.brushedGold);
    hexBolt.position.x = dir * 0.325;
    sideGroup.add(hexBolt);

    group.add(sideGroup);
  });

  return group;
}

export function buildBarbellGroup(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const barGeo = new THREE.CylinderGeometry(0.032, 0.032, 2.5, 16);
  barGeo.rotateZ(Math.PI / 2);
  const bar = new THREE.Mesh(barGeo, mats.knurledSteel);
  bar.position.y = 0.56;
  group.add(bar);

  const sleeveGeo = new THREE.CylinderGeometry(0.055, 0.055, 0.62, 16);
  sleeveGeo.rotateZ(Math.PI / 2);
  const stopRingGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16);
  stopRingGeo.rotateZ(Math.PI / 2);
  const bigPlateGeo = createLathePlateGeometry(0.55, 0.06, 0.058, 'x', 24);
  const midPlateGeo = createLathePlateGeometry(0.46, 0.06, 0.048, 'x', 24);
  const lockCollarGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.09, 16);
  lockCollarGeo.rotateZ(Math.PI / 2);
  const plateRingGeo = new THREE.TorusGeometry(0.42, 0.015, 8, 24);
  plateRingGeo.rotateY(Math.PI / 2);

  [-1, 1].forEach((dir) => {
    const sleeve = new THREE.Mesh(sleeveGeo, mats.chromeSteel);
    sleeve.position.set(dir * 1.54, 0.56, 0);
    group.add(sleeve);

    const stop = new THREE.Mesh(stopRingGeo, mats.chromeSteel);
    stop.position.set(dir * 1.24, 0.56, 0);
    group.add(stop);

    const p1 = new THREE.Mesh(bigPlateGeo, mats.matteCharcoalIron);
    p1.position.set(dir * 1.36, 0.56, 0);
    group.add(p1);

    const p2 = new THREE.Mesh(midPlateGeo, mats.matteCharcoalIron);
    p2.position.set(dir * 1.49, 0.56, 0);
    group.add(p2);

    const accent = new THREE.Mesh(plateRingGeo, mats.brushedGold);
    accent.position.set(dir * 1.545, 0.56, 0);
    group.add(accent);

    const lock = new THREE.Mesh(lockCollarGeo, mats.brushedGold);
    lock.position.set(dir * 1.62, 0.56, 0);
    group.add(lock);
  });

  return group;
}

export function buildDumbbellPairGroup(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const handleGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.38, 14);
  handleGeo.rotateZ(Math.PI / 2);
  const hexGeo = new THREE.CylinderGeometry(0.21, 0.21, 0.16, 6);
  hexGeo.rotateZ(Math.PI / 2);
  const goldBandGeo = new THREE.CylinderGeometry(0.215, 0.215, 0.022, 6);
  goldBandGeo.rotateZ(Math.PI / 2);

  const makeSingleHex = () => {
    const db = new THREE.Group();
    const handle = new THREE.Mesh(handleGeo, mats.knurledSteel);
    handle.position.y = 0.21;
    db.add(handle);

    [-0.26, 0.26].forEach((x) => {
      const head = new THREE.Mesh(hexGeo, mats.darkRubber);
      head.position.set(x, 0.21, 0);
      db.add(head);

      const band = new THREE.Mesh(goldBandGeo, mats.brushedGold);
      band.position.set(x > 0 ? x - 0.05 : x + 0.05, 0.21, 0);
      db.add(band);
    });
    return db;
  };

  const d1 = makeSingleHex();
  d1.position.set(-0.36, 0, 0.18);
  d1.rotation.y = 0.38;
  group.add(d1);

  const d2 = makeSingleHex();
  d2.position.set(0.36, 0, -0.18);
  d2.rotation.y = -0.25;
  group.add(d2);

  return group;
}

export function buildBenchGroup(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 1.85), mats.matteCharcoalIron);
  spine.position.set(0, 0.36, 0);
  group.add(spine);

  const crossBarGeo = new THREE.BoxGeometry(0.75, 0.07, 0.12);
  const postGeo = new THREE.BoxGeometry(0.1, 0.32, 0.1);
  const footPadGeo = new THREE.BoxGeometry(0.14, 0.05, 0.16);
  [-0.75, 0.72].forEach((zPos) => {
    const cross = new THREE.Mesh(crossBarGeo, mats.matteCharcoalIron);
    cross.position.set(0, 0.06, zPos);
    group.add(cross);

    const post = new THREE.Mesh(postGeo, mats.matteCharcoalIron);
    post.position.set(0, 0.21, zPos);
    group.add(post);

    [-0.34, 0.34].forEach((xPad) => {
      const foot = new THREE.Mesh(footPadGeo, mats.darkRubber);
      foot.position.set(xPad, 0.025, zPos);
      group.add(foot);
    });
  });

  const seat = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.11, 0.48), mats.stitchedLeather);
  seat.position.set(0, 0.47, 0.56);
  seat.rotation.x = -0.12;
  group.add(seat);

  const backGroup = new THREE.Group();
  backGroup.position.set(0, 0.43, 0.24);
  backGroup.rotation.x = 0.52;
  const backPad = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.11, 1.08), mats.stitchedLeather);
  backPad.position.set(0, 0.05, -0.54);
  backGroup.add(backPad);

  const hingePin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.24, 14),
    mats.brushedGold
  );
  hingePin.rotation.z = Math.PI / 2;
  backGroup.add(hingePin);
  group.add(backGroup);

  const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.56, 12), mats.brushedGold);
  strut.position.set(0, 0.52, -0.38);
  strut.rotation.x = -0.35;
  group.add(strut);

  return group;
}

export function buildTreadmillGroup(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const frame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.16, 2.35), mats.matteCharcoalIron);
  frame.position.set(0, 0.14, 0);
  frame.rotation.x = 0.04;
  group.add(frame);

  const belt = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.03, 1.95), mats.treadmillBelt);
  belt.position.set(0, 0.23, 0.12);
  belt.rotation.x = 0.04;
  group.add(belt);

  const hood = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.24, 0.48), mats.darkRubber);
  hood.position.set(0, 0.27, -0.92);
  group.add(hood);

  const uprightGeo = new THREE.BoxGeometry(0.1, 1.38, 0.16);
  const armGeo = new THREE.BoxGeometry(0.07, 0.07, 0.58);
  [-0.5, 0.5].forEach((xPos) => {
    const post = new THREE.Mesh(uprightGeo, mats.matteCharcoalIron);
    post.position.set(xPos, 0.85, -0.84);
    post.rotation.x = 0.16;
    group.add(post);

    const arm = new THREE.Mesh(armGeo, mats.darkRubber);
    arm.position.set(xPos, 1.06, -0.54);
    arm.rotation.x = 0.15;
    group.add(arm);
  });

  const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(1.14, 0.42, 0.18), mats.matteCharcoalIron);
  consoleBox.position.set(0, 1.48, -0.7);
  consoleBox.rotation.x = -0.45;
  group.add(consoleBox);

  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.28, 0.03), mats.consoleGlass);
  screen.position.set(0, 1.5, -0.61);
  screen.rotation.x = -0.45;
  group.add(screen);

  const goldBar = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.025, 0.035), mats.goldEmissive);
  goldBar.position.set(0, 1.56, -0.57);
  goldBar.rotation.x = -0.45;
  group.add(goldBar);

  return group;
}

export function buildPlateStackGroup(mats: GymMaterialPalette): THREE.Group {
  const group = new THREE.Group();

  const baseDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.48, 0.05, 24),
    mats.darkRubber
  );
  baseDisc.position.y = 0.025;
  group.add(baseDisc);

  const pin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.045, 0.68, 16),
    mats.chromeSteel
  );
  pin.position.y = 0.34;
  group.add(pin);

  const radii = [0.52, 0.45, 0.38];
  const heights = [0.105, 0.225, 0.345];
  radii.forEach((r, idx) => {
    const pGeo = createLathePlateGeometry(r, 0.055, 0.052, 'y', 24);
    const plate = new THREE.Mesh(pGeo, idx === 0 ? mats.matteCharcoalIron : mats.plateFace);
    plate.position.y = heights[idx];
    group.add(plate);

    const goldRing = new THREE.Mesh(
      new THREE.TorusGeometry(r * 0.72, 0.012, 8, 24),
      mats.brushedGold
    );
    goldRing.rotation.x = Math.PI / 2;
    goldRing.position.y = heights[idx] + 0.055;
    group.add(goldRing);
  });

  return group;
}
