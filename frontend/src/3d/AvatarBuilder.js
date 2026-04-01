import * as THREE from 'three';

/**
 * Create a 3D avatar geometry based on user measurements and body shape
 * @param {object} measurements - User measurements (shoulder, height)
 * @param {object} bodyShape - Body shape data from API
 * @returns {THREE.Group} - Avatar group with all components
 */
export function createAvatarGeometry(measurements, bodyShape) {
  const avatarGroup = new THREE.Group();

  const { shoulder, height } = measurements;
  const { parameters } = bodyShape;

  // Calculate scale factors
  const scale = height / 170; // Normalize to 170cm
  const shoulderScale = shoulder / 38; // Normalize shoulder width

  // Create body parts
  const head = createHead(scale, parameters);
  const torso = createTorso(scale, shoulderScale, parameters);
  const leftArm = createArm(scale, parameters, true);
  const rightArm = createArm(scale, parameters, false);
  const leftLeg = createLeg(scale, parameters, true);
  const rightLeg = createLeg(scale, parameters, false);

  // Position body parts
  head.position.y = scale * (0.85);
  torso.position.y = scale * 0.35;
  leftArm.position.y = scale * 0.55;
  leftArm.position.x = -scale * 0.4;
  rightArm.position.y = scale * 0.55;
  rightArm.position.x = scale * 0.4;
  leftLeg.position.x = -scale * 0.15;
  leftLeg.position.y = -scale * 0.25;
  rightLeg.position.x = scale * 0.15;
  rightLeg.position.y = -scale * 0.25;

  // Add all body parts to group
  avatarGroup.add(head);
  avatarGroup.add(torso);
  avatarGroup.add(leftArm);
  avatarGroup.add(rightArm);
  avatarGroup.add(leftLeg);
  avatarGroup.add(rightLeg);

  // Enable shadows
  avatarGroup.castShadow = true;
  avatarGroup.receiveShadow = true;
  avatarGroup.traverse(child => {
    if (child instanceof THREE.Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  return avatarGroup;
}

/**
 * Create head geometry
 */
function createHead(scale, parameters) {
  const headGeometry = new THREE.SphereGeometry(scale * 0.15, 32, 32);
  const headMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const head = new THREE.Mesh(headGeometry, headMaterial);
  head.castShadow = true;
  head.receiveShadow = true;
  return head;
}

/**
 * Create torso geometry
 */
function createTorso(scale, shoulderScale, parameters) {
  const group = new THREE.Group();

  // Chest
  const chestGeometry = new THREE.BoxGeometry(
    scale * 0.35 * shoulderScale * parameters.chest,
    scale * 0.4 * parameters.torsoHeight,
    scale * 0.2
  );
  const chestMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const chest = new THREE.Mesh(chestGeometry, chestMaterial);
  chest.position.y = scale * 0.1;
  chest.castShadow = true;
  chest.receiveShadow = true;

  // Waist
  const waistGeometry = new THREE.BoxGeometry(
    scale * 0.3 * shoulderScale * parameters.waist,
    scale * 0.3,
    scale * 0.18
  );
  const waistMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const waist = new THREE.Mesh(waistGeometry, waistMaterial);
  waist.position.y = -scale * 0.15;
  waist.castShadow = true;
  waist.receiveShadow = true;

  // Hips
  const hipGeometry = new THREE.BoxGeometry(
    scale * 0.32 * shoulderScale * parameters.hips,
    scale * 0.25,
    scale * 0.2
  );
  const hipMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const hips = new THREE.Mesh(hipGeometry, hipMaterial);
  hips.position.y = -scale * 0.35;
  hips.castShadow = true;
  hips.receiveShadow = true;

  group.add(chest);
  group.add(waist);
  group.add(hips);

  return group;
}

/**
 * Create arm geometry
 */
function createArm(scale, parameters, isLeft) {
  const group = new THREE.Group();

  // Upper arm
  const upperArmGeometry = new THREE.CylinderGeometry(
    scale * 0.08,
    scale * 0.07,
    scale * 0.3,
    16
  );
  const armMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const upperArm = new THREE.Mesh(upperArmGeometry, armMaterial);
  upperArm.castShadow = true;
  upperArm.receiveShadow = true;

  // Lower arm
  const lowerArmGeometry = new THREE.CylinderGeometry(
    scale * 0.07,
    scale * 0.06,
    scale * 0.3,
    16
  );
  const lowerArm = new THREE.Mesh(lowerArmGeometry, armMaterial);
  lowerArm.position.y = -scale * 0.3;
  lowerArm.castShadow = true;
  lowerArm.receiveShadow = true;

  // Hand
  const handGeometry = new THREE.SphereGeometry(scale * 0.06, 16, 16);
  const hand = new THREE.Mesh(handGeometry, armMaterial);
  hand.position.y = -scale * 0.6;
  hand.castShadow = true;
  hand.receiveShadow = true;

  group.add(upperArm);
  group.add(lowerArm);
  group.add(hand);

  // Slight angle variation for natural look
  if (isLeft) {
    group.rotation.z = scale * 0.1;
  } else {
    group.rotation.z = -scale * 0.1;
  }

  return group;
}

/**
 * Create leg geometry
 */
function createLeg(scale, parameters, isLeft) {
  const group = new THREE.Group();

  // Thigh
  const thighGeometry = new THREE.CylinderGeometry(
    scale * 0.1,
    scale * 0.09,
    scale * 0.35,
    16
  );
  const legMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4a460,
    metalness: 0,
    roughness: 0.8,
  });
  const thigh = new THREE.Mesh(thighGeometry, legMaterial);
  thigh.castShadow = true;
  thigh.receiveShadow = true;

  // Calf
  const calfGeometry = new THREE.CylinderGeometry(
    scale * 0.08,
    scale * 0.07,
    scale * 0.35,
    16
  );
  const calf = new THREE.Mesh(calfGeometry, legMaterial);
  calf.position.y = -scale * 0.35;
  calf.castShadow = true;
  calf.receiveShadow = true;

  // Foot
  const footGeometry = new THREE.BoxGeometry(scale * 0.12, scale * 0.08, scale * 0.18);
  const foot = new THREE.Mesh(footGeometry, legMaterial);
  foot.position.y = -scale * 0.7;
  foot.castShadow = true;
  foot.receiveShadow = true;

  group.add(thigh);
  group.add(calf);
  group.add(foot);

  return group;
}
