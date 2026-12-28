import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import avatarHeadSrc from '../../assets/avatarHead.avif';
import avatarBodySrc from '../../assets/avatarBody.avif';
import avatarUpperSleeveSrc from '../../assets/avatarUpperSleeve.avif';
import avatarArmSrc from '../../assets/avatarArm.avif';
import avatarHandFrontSrc from '../../assets/avatarHandFront.avif';

// Logical Retina canvas dimensions (420x620)
const STAGE_W = 420;
const STAGE_H = 620;

// Exact verified image layout inside 420x620 stage
const BODY_X = 70;
const BODY_Y = 238;
const BODY_W = 248.4;
const BODY_H = 372.6;

// Local landmarks inside the 248.4 x 372.6 shared body/sleeve/arm/handFront frame
const SHOULDER_LOCAL_X = 242 * 0.46; // 111.32 (anatomical left shoulder ball-joint pivot)
const SHOULDER_LOCAL_Y = 134 * 0.46; // 61.64
const CUFF_LOCAL_X = 156 * 0.46; // 71.76 (dead center of rolled cuff opening)
const CUFF_LOCAL_Y = 224 * 0.46; // 103.04
// Exact seated card center inside the cupped palm behind foreground ring + pinky fingers: frame (64, 138)
const PALM_LOCAL_X = 64 * 0.46;  // 29.44
const PALM_LOCAL_Y = 138 * 0.46; // 63.48
const NECK_LOCAL_X = 351 * 0.46; // 161.46
const NECK_LOCAL_Y = 6 * 0.46;   // 2.76

// 2-joint FK bone vectors in unrotated rest pose
const CUFF_FROM_SH_X = CUFF_LOCAL_X - SHOULDER_LOCAL_X; // -39.56
const CUFF_FROM_SH_Y = CUFF_LOCAL_Y - SHOULDER_LOCAL_Y; // +41.40
const PALM_OFFSET_X = PALM_LOCAL_X - CUFF_LOCAL_X; // -40.48
const PALM_OFFSET_Y = PALM_LOCAL_Y - CUFF_LOCAL_Y; // -35.42

const HEAD_W = 152;
const HEAD_H = 248;

// Exact eye socket centers in head-local coordinates (scaled from 480x784 PNG to 152x248)
const LEFT_EYE = {
  x: -HEAD_W / 2 + (153 * HEAD_W) / 480,
  y: -(HEAD_H - 6) + (400 * HEAD_H) / 784
};
const RIGHT_EYE = {
  x: -HEAD_W / 2 + (332 * HEAD_W) / 480,
  y: -(HEAD_H - 6) + (397 * HEAD_H) / 784
};

const NUM_BODY_STRIPS = 40;

const smoothstep = (edge0, edge1, x) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

// Critically-damped harmonic spring step
const stepSpring = (s, target, stiffness, damping, dt) => {
  const force = (target - s.val) * stiffness;
  s.vel += (force - s.vel * damping) * dt;
  s.val += s.vel * dt;
};

const roundRectPath = (ctx, x, y, w, h, r) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
};

/**
 * Draws the hand-proportioned Design Tokens swatch card (42x38) directly onto Canvas 2D at (0, 0).
 */
const drawTokensCard = (ctx, withShadow = true) => {
  ctx.save();
  if (withShadow) {
    ctx.shadowColor = 'rgba(15, 23, 42, 0.26)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
  }

  roundRectPath(ctx, -21, -19, 42, 38, 7.5);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1.55;
  ctx.stroke();

  // Semantic colour token swatches
  roundRectPath(ctx, -16.6, -14.6, 10.6, 18.6, 2.8);
  ctx.fillStyle = '#2563EB';
  ctx.fill();

  roundRectPath(ctx, -5.3, -14.6, 10.6, 18.6, 2.8);
  ctx.fillStyle = '#38BDF8';
  ctx.fill();

  roundRectPath(ctx, 6.0, -14.6, 10.6, 18.6, 2.8);
  ctx.fillStyle = '#F97316';
  ctx.fill();

  // Crisp token label lines
  roundRectPath(ctx, -16.6, 8.0, 17.2, 3.1, 1.55);
  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.fill();

  roundRectPath(ctx, 3.9, 8.0, 12.7, 3.1, 1.55);
  ctx.fillStyle = 'rgba(100, 116, 139, 0.62)';
  ctx.fill();

  roundRectPath(ctx, -16.6, 13.0, 11.8, 2.3, 1.15);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.75)';
  ctx.fill();

  ctx.restore();
};

/**
 * Draws a subtle, editorial upward toss motion trail behind the rising Tokens card:
 * 1. Tapered translucent token-palette ribbon + delicate flanking speed-arcs.
 * 2. Softly spaced, shadow-free ghost echoes fading organically along the launch arc.
 */
const drawTossMotionTrail = (ctx, trail) => {
  if (!trail || trail.length < 2) return;

  const n = trail.length;
  const tail = trail[0];
  const head = trail[n - 1];
  const headFade = Math.max(0, 1 - head.age / head.life);
  if (headFade <= 0.02) return;

  // Build perpendicular normals along the arc for a soft air-wake ribbon & parallel speed whispers
  const leftPts = [];
  const rightPts = [];
  const outerLeft = [];
  const outerRight = [];
  for (let i = 0; i < n; i++) {
    const prev = trail[Math.max(0, i - 1)];
    const next = trail[Math.min(n - 1, i + 1)];
    let dx = next.x - prev.x;
    let dy = next.y - prev.y;
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const nx = -dy;
    const ny = dx;

    const progress = i / (n - 1);
    const pointFade = Math.max(0, 1 - trail[i].age / trail[i].life);
    const ribbonHalfW = (5.5 + progress * 12.5) * Math.pow(pointFade, 0.45) * trail[i].upwardWeight;
    leftPts.push({ x: trail[i].x + nx * ribbonHalfW, y: trail[i].y + ny * ribbonHalfW });
    rightPts.push({ x: trail[i].x - nx * ribbonHalfW, y: trail[i].y - ny * ribbonHalfW });

    // Gently curved, nearly parallel air-wake lines flanking the card width (no sharp cone pinch)
    const wakeHalfW = 13.5 + progress * 3.5;
    outerLeft.push({ x: trail[i].x + nx * wakeHalfW, y: trail[i].y + ny * wakeHalfW });
    outerRight.push({ x: trail[i].x - nx * wakeHalfW, y: trail[i].y - ny * wakeHalfW });
  }

  ctx.save();
  // 1a. Soft air-wake ribbon in the Tokens card's cobalt/cyan/orange palette
  ctx.beginPath();
  ctx.moveTo(leftPts[0].x, leftPts[0].y);
  for (let i = 1; i < n; i++) {
    ctx.lineTo(leftPts[i].x, leftPts[i].y);
  }
  for (let i = n - 1; i >= 0; i--) {
    ctx.lineTo(rightPts[i].x, rightPts[i].y);
  }
  ctx.closePath();

  const ribbonGrad = ctx.createLinearGradient(tail.x, tail.y, head.x, head.y);
  ribbonGrad.addColorStop(0, 'rgba(37, 99, 235, 0)');
  ribbonGrad.addColorStop(0.45, `rgba(56, 189, 248, ${0.09 * headFade})`);
  ribbonGrad.addColorStop(0.8, `rgba(37, 99, 235, ${0.13 * headFade})`);
  ribbonGrad.addColorStop(1, `rgba(249, 115, 22, ${0.1 * headFade})`);
  ctx.fillStyle = ribbonGrad;
  ctx.fill();

  // 1b. Two delicate curved air-wake whispers flanking the toss path
  const drawEdgeArc = (pts, strokeColor, lineWidth) => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) {
      ctx.lineTo(pts[i].x, pts[i].y);
    }
    const lineGrad = ctx.createLinearGradient(pts[0].x, pts[0].y, pts[pts.length - 1].x, pts[pts.length - 1].y);
    lineGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
    lineGrad.addColorStop(0.55, strokeColor);
    lineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  drawEdgeArc(outerLeft, `rgba(56, 189, 248, ${0.24 * headFade})`, 1.25);
  drawEdgeArc(outerRight, `rgba(249, 115, 22, ${0.2 * headFade})`, 1.15);
  ctx.restore();

  // 2. Softly spaced ghost card afterimages along the upward trajectory (newest omitted so it doesn't stack under live card)
  let lastDrawnX = head.x;
  let lastDrawnY = head.y;
  let ghostsDrawn = 0;
  for (let i = n - 2; i >= 0 && ghostsDrawn < 3; i--) {
    const tr = trail[i];
    const dist = Math.hypot(tr.x - lastDrawnX, tr.y - lastDrawnY);
    if (dist < 22) continue;
    const fade = Math.max(0, 1 - tr.age / tr.life) * tr.upwardWeight;
    if (fade < 0.08) continue;

    const progress = i / (n - 1);
    const ghostAlpha = fade * fade * (0.12 + progress * 0.16);
    const ghostScale = 0.85 + progress * 0.09;

    ctx.save();
    ctx.globalAlpha = ghostAlpha;
    ctx.translate(tr.x, tr.y);
    ctx.rotate((tr.rot * Math.PI) / 180);
    ctx.scale(ghostScale, ghostScale);
    drawTokensCard(ctx, false);
    ctx.restore();

    lastDrawnX = tr.x;
    lastDrawnY = tr.y;
    ghostsDrawn++;
  }
};

/**
 * Renders a realistic multi-layer studio shadow on the ground plane:
 * 1. Live projected silhouette of the actual moving body, upper sleeve, forearm, head, and flying Tokens card
 *    flattened onto the floor with soft distance falloff & penumbra blur.
 * 2. Crisp per-sneaker contact occlusion shadows directly under both rubber soles.
 */
const drawRealisticGroundShadow = (
  ctx,
  shadowCanvas,
  blurCanvas,
  {
    bodyImg,
    sleeveImg,
    armImg,
    headImg,
    torsoTilt,
    torsoSquash,
    shoulderWX,
    shoulderWY,
    totalUpperRad,
    cuffWX,
    cuffWY,
    totalArmRad,
    headPivotX,
    headPivotY,
    totalHeadRad,
    propX,
    propY,
    propRot,
    propScaleX,
    propScaleY
  }
) => {
  const sCtx = shadowCanvas.getContext('2d');
  const bCtx = blurCanvas.getContext('2d');
  if (sCtx && bCtx) {
    const sw = shadowCanvas.width;
    const sh = shadowCanvas.height;
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    sCtx.clearRect(0, 0, sw, sh);
    sCtx.save();
    sCtx.scale(0.5, 0.5);

    // Project character + moving whole arm + head + flying tokens card onto the ground plane (y = 598)
    // Studio key light from front-left-above -> negative skewX casts shadow cleanly right & behind feet (inside 420px stage!)
    const groundY = 598;
    const pivotX = 228;
    sCtx.translate(pivotX, groundY);
    sCtx.transform(1, 0.015, -0.24, 0.19, 0, 0);
    sCtx.translate(-pivotX, -groundY);

    // Subtle body shift mirrored into cast silhouette
    sCtx.save();
    sCtx.translate(torsoTilt * 1.6, torsoSquash * 0.8);
    sCtx.drawImage(bodyImg, BODY_X, BODY_Y, BODY_W, BODY_H);
    sCtx.restore();

    // Live moving upper sleeve silhouette
    sCtx.save();
    sCtx.translate(shoulderWX, shoulderWY);
    sCtx.rotate(totalUpperRad);
    sCtx.drawImage(sleeveImg, -SHOULDER_LOCAL_X, -SHOULDER_LOCAL_Y, BODY_W, BODY_H);
    sCtx.restore();

    // Live moving forearm + hand silhouette
    sCtx.save();
    sCtx.translate(cuffWX, cuffWY);
    sCtx.rotate(totalArmRad);
    sCtx.drawImage(armImg, -CUFF_LOCAL_X, -CUFF_LOCAL_Y, BODY_W, BODY_H);
    sCtx.restore();

    // Live nodding head silhouette
    sCtx.save();
    sCtx.translate(headPivotX, headPivotY);
    sCtx.rotate(totalHeadRad);
    sCtx.drawImage(headImg, -HEAD_W / 2, -(HEAD_H - 6), HEAD_W, HEAD_H);
    sCtx.restore();

    // Live flying Colour Tokens card silhouette (fades slightly at higher altitude)
    const altitude = Math.max(0, BODY_Y + PALM_LOCAL_Y - propY);
    const propShadowAlpha = Math.max(0.32, 1 - altitude / 240);
    sCtx.save();
    sCtx.globalAlpha = propShadowAlpha;
    sCtx.translate(propX, propY);
    sCtx.rotate((propRot * Math.PI) / 180);
    sCtx.scale(propScaleX, propScaleY);
    roundRectPath(sCtx, -21, -19, 42, 38, 7.5);
    sCtx.fillStyle = '#000000';
    sCtx.fill();
    sCtx.restore();

    // Tint entire silhouette with realistic distance falloff gradient (darker near feet, softer far away)
    sCtx.globalCompositeOperation = 'source-in';
    sCtx.setTransform(1, 0, 0, 1, 0, 0);
    const falloffGrad = sCtx.createLinearGradient(105, 304, 178, 248);
    falloffGrad.addColorStop(0, 'rgba(8, 13, 26, 0.30)');
    falloffGrad.addColorStop(0.45, 'rgba(8, 13, 26, 0.16)');
    falloffGrad.addColorStop(1, 'rgba(8, 13, 26, 0.04)');
    sCtx.fillStyle = falloffGrad;
    sCtx.fillRect(0, 0, sw, sh);
    sCtx.restore();

    // Blur strictly on the tiny half-res offscreen buffer (~10x faster than blurring the full Retina canvas!)
    bCtx.clearRect(0, 0, sw, sh);
    bCtx.save();
    if ('filter' in bCtx) {
      bCtx.filter = 'blur(2.75px)';
    }
    bCtx.drawImage(shadowCanvas, 0, 0, sw, sh);
    bCtx.restore();

    // Composite pre-blurred shadow onto main canvas with zero filter cost on the main context
    ctx.drawImage(blurCanvas, 0, 0, STAGE_W, STAGE_H);
  }

  // Crisp per-sneaker contact occlusion shadows (sharpest & darkest right under the rubber soles)
  const contactBoost = 1 + torsoSquash * 0.05;

  // Left sneaker sole contact shadow (163..220, sloped gently from toe y=595 to heel y=587)
  ctx.save();
  ctx.translate(192, 592.5);
  ctx.rotate(-0.145);
  const leftContact = ctx.createRadialGradient(0, 0, 5, 0, 0, 34);
  leftContact.addColorStop(0, `rgba(6, 10, 20, ${0.42 * contactBoost})`);
  leftContact.addColorStop(0.6, `rgba(6, 10, 20, ${0.16 * contactBoost})`);
  leftContact.addColorStop(1, 'rgba(6, 10, 20, 0)');
  ctx.fillStyle = leftContact;
  ctx.beginPath();
  ctx.ellipse(0, 0, 34, 6.0, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Right sneaker sole contact shadow (254..289, grounded firmly at y=603)
  ctx.save();
  ctx.translate(271.5, 603.5);
  const rightContact = ctx.createRadialGradient(0, 0, 4, 0, 0, 25);
  rightContact.addColorStop(0, `rgba(6, 10, 20, ${0.46 * contactBoost})`);
  rightContact.addColorStop(0.62, `rgba(6, 10, 20, ${0.18 * contactBoost})`);
  rightContact.addColorStop(1, 'rgba(6, 10, 20, 0)');
  ctx.fillStyle = rightContact;
  ctx.beginPath();
  ctx.ellipse(0, 0, 25, 5.8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
};

/**
 * Renders centered realistic eyes with a subtle natural blink curtain
 * BEHIND avatarHead.png's real illustrated eyelids & eyelashes.
 */
const drawEyesWithBlink = (ctx, blinkAmount) => {
  const eyes = [LEFT_EYE, RIGHT_EYE];

  for (const eye of eyes) {
    ctx.save();
    ctx.translate(eye.x, eye.y);

    // Warm sclera backdrop behind cutout window
    const scleraGrad = ctx.createLinearGradient(0, -7, 0, 7);
    scleraGrad.addColorStop(0, '#DFCFC5');
    scleraGrad.addColorStop(0.38, '#F6EFEA');
    scleraGrad.addColorStop(1, '#F2E8E2');
    ctx.fillStyle = scleraGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 13, 6.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Centered rich dark-brown iris + warm lower crescent + deep pupil + crisp catchlights
    ctx.fillStyle = '#362014';
    ctx.beginPath();
    ctx.arc(0, 0, 5.1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(94, 57, 33, 0.72)';
    ctx.beginPath();
    ctx.ellipse(0, 1.3, 3.3, 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#110A07';
    ctx.beginPath();
    ctx.arc(0, 0, 2.7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.beginPath();
    ctx.arc(-1.6, -1.6, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.beginPath();
    ctx.arc(1.4, 1.1, 0.65, 0, Math.PI * 2);
    ctx.fill();

    // Natural subtle blink curtain descending behind real eyelashes
    if (blinkAmount > 0.01) {
      ctx.fillStyle = '#DCA282';
      ctx.fillRect(-14, -8, 28, 16 * blinkAmount);
    }

    ctx.restore();
  }
};

const Caricature = ({
  className = '',
  canvasClassName = 'w-[clamp(405px,46vw,475px)] 2xl:w-[485px]'
}) => {
  const prefersReducedMotion = useReducedMotion();
  const canvasRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const simRef = useRef({
    headImg: null,
    bodyImg: null,
    sleeveImg: null,
    armImg: null,
    handFrontImg: null,
    time: 0,
    phase: 'IDLE', // IDLE | ANTICIPATION | FLIGHT | CATCH
    phaseTimer: 0,
    // Natural blink timer
    nextBlinkAt: 3.6,
    blinkTimer: -1,
    // Refined, critically damped springs (zero jelly wobble!)
    // Coupled 2-joint whole-arm rig: shoulder drives the upper sleeve, forearm adds synchronized follow-through
    shoulderDeg: { val: 0, vel: 0 },
    forearmDeg: { val: 0, vel: 0 },
    torsoTilt: { val: 0, vel: 0 },
    torsoSquash: { val: 0, vel: 0 },
    clothSway: { val: 0, vel: 0 },
    headTilt: { val: 0, vel: 0 },
    // Projectile physics for the tossed Tokens swatch
    propX: BODY_X + PALM_LOCAL_X,
    propY: BODY_Y + PALM_LOCAL_Y,
    propVx: 0,
    propVy: 0,
    propRot: 14,
    propVRot: 0,
    propScaleX: 1,
    propScaleY: 1,
    trail: [],
    catchBurst: 0
  });

  // Load illustrated PNG layers & run 60fps HTML5 Canvas renderer
  useEffect(() => {
    const sim = simRef.current;
    let rafId = 0;
    let observer = null;
    let cancelled = false;

    const loadImg = (src) =>
      new Promise((resolve, reject) => {
        const img = new Image();
        img.decoding = 'async';
        img.fetchPriority = 'high';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });

    Promise.all([
      loadImg(avatarHeadSrc),
      loadImg(avatarBodySrc),
      loadImg(avatarUpperSleeveSrc),
      loadImg(avatarArmSrc),
      loadImg(avatarHandFrontSrc)
    ]).then(([headImg, bodyImg, sleeveImg, armImg, handFrontImg]) => {
      if (cancelled) return;
      sim.headImg = headImg;
      sim.bodyImg = bodyImg;
      sim.sleeveImg = sleeveImg;
      sim.armImg = armImg;
      sim.handFrontImg = handFrontImg;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
      canvas.width = Math.round(STAGE_W * dpr);
      canvas.height = Math.round(STAGE_H * dpr);

      const shadowCanvas = document.createElement('canvas');
      shadowCanvas.width = STAGE_W / 2;
      shadowCanvas.height = STAGE_H / 2;
      const blurCanvas = document.createElement('canvas');
      blurCanvas.width = STAGE_W / 2;
      blurCanvas.height = STAGE_H / 2;

      let lastTime = performance.now();

      /**
       * Subtle, natural torso & jacket cloth response (critically damped, zero jelly wobble).
       */
      const sampleBodyDeform = (u, breath) => {
        // Sneakers & lower shins remain 100% grounded
        const hipUp = smoothstep(0.22, 0.58, u);
        const torsoUp = smoothstep(0.4, 0.88, u);
        // Subtle bell curve over the open chore jacket hem
        const hemBell = Math.sin(Math.PI * smoothstep(0.36, 0.76, u));

        const dx = torsoUp * (sim.torsoTilt.val * 1.6) + hemBell * sim.clothSway.val;
        const dy = hipUp * sim.torsoSquash.val + torsoUp * (-breath * 0.75);
        const scaleX = 1 + torsoUp * (breath * 0.0028);
        const rotRad = torsoUp * (sim.torsoTilt.val * 0.009);

        return { dx, dy, scaleX, rotRad };
      };

      /**
       * 2-joint hierarchical forward kinematics:
       * Torso deformation -> Shoulder joint -> Upper sleeve -> Live Cuff -> Forearm + Open Hand -> Seated Palm.
       */
      const computeArmFK = (shoulderDegVal, forearmDegVal, breath) => {
        const uShoulder = 1 - SHOULDER_LOCAL_Y / BODY_H;
        const shDef = sampleBodyDeform(uShoulder, breath);
        const shoulderWX = BODY_X + SHOULDER_LOCAL_X + shDef.dx;
        const shoulderWY = BODY_Y + SHOULDER_LOCAL_Y + shDef.dy;
        const totalUpperRad = (shoulderDegVal * Math.PI) / 180 + shDef.rotRad;

        const cosU = Math.cos(totalUpperRad);
        const sinU = Math.sin(totalUpperRad);
        const cuffWX = shoulderWX + CUFF_FROM_SH_X * cosU - CUFF_FROM_SH_Y * sinU;
        const cuffWY = shoulderWY + CUFF_FROM_SH_X * sinU + CUFF_FROM_SH_Y * cosU;

        const totalArmRad = totalUpperRad + (forearmDegVal * Math.PI) / 180;
        const cosA = Math.cos(totalArmRad);
        const sinA = Math.sin(totalArmRad);
        const palmWX = cuffWX + PALM_OFFSET_X * cosA - PALM_OFFSET_Y * sinA;
        const palmWY = cuffWY + PALM_OFFSET_X * sinA + PALM_OFFSET_Y * cosA;

        return {
          shoulderWX,
          shoulderWY,
          totalUpperRad,
          cuffWX,
          cuffWY,
          totalArmRad,
          palmWX,
          palmWY
        };
      };

      const renderFrame = (now) => {
        if (cancelled || !isVisible) {
          rafId = 0;
          return;
        }
        const dt = Math.min(0.033, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (!prefersReducedMotion) {
          sim.time += dt;
          sim.phaseTimer += dt;
        }

        const t = sim.time;
        const breath = prefersReducedMotion ? 0 : Math.sin(t * 1.85);

        // ------------------------------------------------------------
        // 1. STATE MACHINE + SYNCHRONIZED 2-JOINT WHOLE-ARM SPRINGS
        // ------------------------------------------------------------
        let shoulderTarget = breath * 0.42;
        let forearmTarget = breath * 0.42;
        let torsoTiltTarget = 0;
        let torsoSquashTarget = 0;
        let clothTarget = 0;
        let headTarget = breath * 0.35;

        if (!prefersReducedMotion) {
          if (sim.phase === 'IDLE') {
            if (sim.phaseTimer >= 0.85) {
              sim.phase = 'ANTICIPATION';
              sim.phaseTimer = 0;
            }
          } else if (sim.phase === 'ANTICIPATION') {
            // Whole arm dips together from the shoulder down through the elbow & wrist
            shoulderTarget = -4.8;
            forearmTarget = -5.6;
            torsoTiltTarget = -0.55;
            torsoSquashTarget = 0.85;
            clothTarget = -0.8;
            headTarget = 1.1;

            if (sim.phaseTimer >= 0.25) {
              sim.phase = 'FLIGHT';
              sim.phaseTimer = 0;
              sim.trail = [];

              // Synchronized whole-arm upward launch impulse (shoulder initiates, forearm whips cleanly in sync)
              sim.shoulderDeg.vel += 58;
              sim.forearmDeg.vel += 78;
              sim.torsoTilt.vel += 1.6;
              sim.torsoSquash.vel -= 5.0;
              sim.clothSway.vel += 4.2;
              sim.headTilt.vel -= 6.5;

              const launchFK = computeArmFK(sim.shoulderDeg.val, sim.forearmDeg.val, breath);
              const totalArmDeg = sim.shoulderDeg.val + sim.forearmDeg.val;
              const LAUNCH_VY = -450;
              const GRAVITY = 730;
              // Exact 360° flip matched to parabolic flight duration so landing aligns seamlessly with rest angle
              const estFlightTime = (2 * Math.abs(LAUNCH_VY)) / GRAVITY;

              sim.propX = launchFK.palmWX;
              sim.propY = launchFK.palmWY;
              sim.propVx = -9;
              sim.propVy = LAUNCH_VY;
              sim.propRot = 14 + totalArmDeg;
              sim.propVRot = 360 / estFlightTime;
            }
          } else if (sim.phase === 'FLIGHT') {
            if (sim.phaseTimer < 0.24) {
              // Full whole-arm follow-through lifting smoothly from shoulder through cuff to hand
              shoulderTarget = 6.4;
              forearmTarget = 7.6;
              torsoTiltTarget = 0.42;
              torsoSquashTarget = -0.58;
              clothTarget = 0.8;
              headTarget = -2.0;
            } else {
              // Smoothly settle into a ready catch pose matching the start of CATCH deceleration
              const readyBlend = smoothstep(0.24, 0.85, sim.phaseTimer);
              shoulderTarget = 6.4 * (1 - readyBlend) + 0.8 * readyBlend;
              forearmTarget = 7.6 * (1 - readyBlend) + 1.0 * readyBlend;
              torsoTiltTarget = 0.42 * (1 - readyBlend) + 0.05 * readyBlend;
              torsoSquashTarget = -0.58 * (1 - readyBlend);
              clothTarget = 0.8 * (1 - readyBlend) + 0.08 * readyBlend;
              headTarget = -2.0 * (1 - readyBlend) - 0.8 * readyBlend;
            }
          } else if (sim.phase === 'CATCH') {
            // Smooth bell-shaped cushion wave that begins and ends at zero (no abrupt step back to IDLE!)
            const p = Math.min(1, sim.phaseTimer / 0.56);
            const cushion = Math.sin(Math.PI * Math.pow(p, 0.72));
            shoulderTarget = -2.8 * cushion + breath * 0.42 * p;
            forearmTarget = -3.6 * cushion + breath * 0.42 * p;
            torsoTiltTarget = -0.28 * cushion;
            torsoSquashTarget = 0.65 * cushion;
            clothTarget = -0.55 * cushion;
            headTarget = 0.85 * cushion + breath * 0.35 * p;

            if (sim.phaseTimer >= 0.56) {
              sim.phase = 'IDLE';
              sim.phaseTimer = 0;
            }
          }

          // Critically-damped coupled springs (whole arm moves as one fluid kinetic chain, zero jelly!)
          stepSpring(sim.shoulderDeg, shoulderTarget, 150, 18.5, dt);
          sim.shoulderDeg.val = Math.max(-5.8, Math.min(7.6, sim.shoulderDeg.val));
          stepSpring(sim.forearmDeg, forearmTarget, 195, 19.5, dt);
          sim.forearmDeg.val = Math.max(-7.0, Math.min(8.8, sim.forearmDeg.val));
          stepSpring(sim.torsoTilt, torsoTiltTarget, 115, 21, dt);
          stepSpring(sim.torsoSquash, torsoSquashTarget, 125, 23, dt);
          stepSpring(sim.clothSway, clothTarget, 95, 19, dt);
          stepSpring(sim.headTilt, headTarget, 115, 17, dt);

          // Subtle natural blink every ~4.5-6.5s
          if (sim.blinkTimer < 0 && t >= sim.nextBlinkAt) {
            sim.blinkTimer = 0;
            sim.nextBlinkAt = t + 4.4 + (Math.sin(t * 3.7) * 0.5 + 0.5) * 2.4;
          }
          if (sim.blinkTimer >= 0) {
            sim.blinkTimer += dt;
            if (sim.blinkTimer > 0.14) sim.blinkTimer = -1;
          }

          if (sim.catchBurst > 0) {
            sim.catchBurst = Math.max(0, sim.catchBurst - dt * 2.6);
          }
        }

        // Compute blink amount (0 = open, 1 = closed)
        let blinkAmount = 0;
        if (!prefersReducedMotion && sim.blinkTimer >= 0) {
          const half = 0.07;
          blinkAmount =
            sim.blinkTimer < half
              ? sim.blinkTimer / half
              : Math.max(0, 1 - (sim.blinkTimer - half) / half);
        }

        // ------------------------------------------------------------
        // 2. LIVE WORLD LANDMARKS (2-Joint Whole-Arm FK + Torso/Cloth)
        // ------------------------------------------------------------
        const {
          shoulderWX,
          shoulderWY,
          totalUpperRad,
          cuffWX,
          cuffWY,
          totalArmRad,
          palmWX,
          palmWY
        } = computeArmFK(sim.shoulderDeg.val, sim.forearmDeg.val, breath);
        const totalArmDeg = sim.shoulderDeg.val + sim.forearmDeg.val;

        const neckDef = sampleBodyDeform(1.0, breath);
        const neckWX = BODY_X + NECK_LOCAL_X + neckDef.dx;
        const neckWY = BODY_Y + NECK_LOCAL_Y + neckDef.dy;

        // ------------------------------------------------------------
        // 3. PROJECTILE PHYSICS FOR THE TOKENS CARD
        // ------------------------------------------------------------
        if (prefersReducedMotion) {
          sim.propX = palmWX;
          sim.propY = palmWY;
          sim.propRot = 14;
          sim.propScaleX = 1;
          sim.propScaleY = 1;
        } else if (sim.phase === 'FLIGHT') {
          const GRAVITY = 730;
          if (sim.propVy > 0) {
            sim.propVx += (palmWX - sim.propX) * 6.5 * dt;
            sim.propVx *= 0.94;
          }
          sim.propX += sim.propVx * dt;
          sim.propVy += GRAVITY * dt;
          sim.propY += sim.propVy * dt;
          sim.propRot += sim.propVRot * dt;

          const speedStretch = Math.min(0.06, Math.abs(sim.propVy) / 6200);
          sim.propScaleX += (1 - speedStretch - sim.propScaleX) * Math.min(1, dt * 12);
          sim.propScaleY += (1 + speedStretch - sim.propScaleY) * Math.min(1, dt * 12);

          // Record distance-spaced upward motion trail samples (frame-rate independent!)
          if (sim.propVy < 85) {
            const prev = sim.trail[sim.trail.length - 1];
            const distFromPrev = prev
              ? Math.hypot(sim.propX - prev.x, sim.propY - prev.y)
              : Infinity;
            if (distFromPrev >= 7.5) {
              const upwardWeight = Math.max(0.28, Math.min(1, (-sim.propVy + 85) / 510));
              sim.trail.push({
                x: sim.propX,
                y: sim.propY,
                rot: sim.propRot,
                age: 0,
                life: 0.38,
                upwardWeight
              });
              if (sim.trail.length > 16) sim.trail.shift();
            }
          }

          const catchY = palmWY;
          if (sim.propVy > 0 && sim.propY >= catchY) {
            sim.propX = palmWX;
            sim.propY = catchY;
            sim.propVx = 0;
            sim.propVy = 0;

            // Normalize rotation via shortest angular distance so the card NEVER snaps on landing
            const restRot = 14 + totalArmDeg;
            const deltaRot = ((((sim.propRot - restRot) % 360) + 540) % 360) - 180;
            sim.propRot = restRot + deltaRot;

            // Gentle, cushioned catch absorption (smooth hand deceleration, zero jerk!)
            sim.shoulderDeg.vel -= 24;
            sim.forearmDeg.vel -= 38;
            sim.torsoSquash.vel += 4.5;
            sim.torsoTilt.vel -= 0.7;
            sim.clothSway.vel -= 3.0;
            sim.headTilt.vel += 3.5;
            sim.catchBurst = 1.0;

            sim.phase = 'CATCH';
            sim.phaseTimer = 0;
          }
        } else {
          // Seated cleanly inside the cupped palm behind the foreground ring & pinky fingers
          sim.propX = palmWX;
          sim.propY = palmWY;
          const restRot = 14 + totalArmDeg;
          sim.propRot += (restRot - sim.propRot) * Math.min(1, dt * 12);

          // Smooth bell-shaped squash during catch & anticipation (no sudden pop on landing frame)
          let squash = 0;
          if (sim.phase === 'CATCH') {
            const p = Math.min(1, sim.phaseTimer / 0.28);
            squash = Math.sin(Math.PI * p) * 0.055;
          } else if (sim.phase === 'ANTICIPATION') {
            const p = Math.min(1, sim.phaseTimer / 0.25);
            squash = Math.sin(Math.PI * p) * 0.032;
          }
          sim.propScaleX += (1 + squash - sim.propScaleX) * Math.min(1, dt * 14);
          sim.propScaleY += (1 - squash - sim.propScaleY) * Math.min(1, dt * 14);
        }

        // Smoothly age and dissolve existing trail samples (never abruptly disappears!)
        if (!prefersReducedMotion && sim.trail.length > 0) {
          for (const tr of sim.trail) tr.age += dt;
          sim.trail = sim.trail.filter((tr) => tr.age < tr.life);
        } else if (prefersReducedMotion) {
          sim.trail = [];
        }

        // ------------------------------------------------------------
        // 4. RENDER COMPOSITE AT RETINA DPI ON HTML5 CANVAS
        // ------------------------------------------------------------
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, STAGE_W, STAGE_H);
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';

        // Compute live head transform up front so both the projected floor shadow and foreground head share exact values
        const headPivotX = neckWX;
        const headPivotY = neckWY + 10;
        const totalHeadRad = (sim.headTilt.val * Math.PI) / 180 + neckDef.rotRad * 0.8;

        // 4a. Live Projected Silhouette + Per-Sneaker Contact Ground Shadow (half-res offscreen blur for 60fps scroll smoothness)
        drawRealisticGroundShadow(ctx, shadowCanvas, blurCanvas, {
          bodyImg: sim.bodyImg,
          sleeveImg: sim.sleeveImg,
          armImg: sim.armImg,
          headImg: sim.headImg,
          torsoTilt: sim.torsoTilt.val,
          torsoSquash: sim.torsoSquash.val,
          shoulderWX,
          shoulderWY,
          totalUpperRad,
          cuffWX,
          cuffWY,
          totalArmRad,
          headPivotX,
          headPivotY,
          totalHeadRad,
          propX: sim.propX,
          propY: sim.propY,
          propRot: sim.propRot,
          propScaleX: sim.propScaleX,
          propScaleY: sim.propScaleY
        });

        // 4b. Dark Navy Rolled-Cuff Interior Back Wall (seals full cuff opening behind seamless forearm cylinder)
        ctx.save();
        ctx.translate(cuffWX, cuffWY);
        ctx.rotate(totalUpperRad);
        ctx.translate(1.4, 0.7);
        ctx.rotate(0.22);
        ctx.fillStyle = '#1A253A';
        ctx.beginPath();
        ctx.ellipse(0, 0, 8.5, 14.0, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // 4c. Articulated Forearm + Open Hand (BEHIND rolled sleeve cuff, locked to live moving cuff!)
        ctx.save();
        ctx.translate(cuffWX, cuffWY);
        ctx.rotate(totalArmRad);
        ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetY = 5;
        ctx.drawImage(sim.armImg, -CUFF_LOCAL_X, -CUFF_LOCAL_Y, BODY_W, BODY_H);
        ctx.restore();

        // 4d. Articulated Upper Sleeve (pivots from shoulder ball-joint, sits OVER forearm plug & BEHIND torso shoulder seam!)
        ctx.save();
        ctx.translate(shoulderWX, shoulderWY);
        ctx.rotate(totalUpperRad);
        ctx.drawImage(sim.sleeveImg, -SHOULDER_LOCAL_X, -SHOULDER_LOCAL_Y, BODY_W, BODY_H);
        ctx.restore();

        // 4e. Subtle Cloth-Reactive Torso + Right Arm + Brushes + Sneakers (40 seamless horizontal strips)
        const srcW = sim.bodyImg.naturalWidth;
        const srcH = sim.bodyImg.naturalHeight;
        const srcSliceH = srcH / NUM_BODY_STRIPS;
        const dstSliceH = BODY_H / NUM_BODY_STRIPS;
        const centerLocalX = BODY_W * 0.56;

        for (let i = 0; i < NUM_BODY_STRIPS; i++) {
          const y0Local = i * dstSliceH;
          const u = 1 - (y0Local + dstSliceH * 0.5) / BODY_H;
          const def = sampleBodyDeform(u, breath);

          const overlapSrc = i < NUM_BODY_STRIPS - 1 ? 1.6 : 0;
          const overlapDst = i < NUM_BODY_STRIPS - 1 ? 1.15 : 0;

          ctx.save();
          ctx.translate(BODY_X + centerLocalX + def.dx, BODY_Y + y0Local + def.dy);
          ctx.rotate(def.rotRad);
          ctx.scale(def.scaleX, 1);
          ctx.drawImage(
            sim.bodyImg,
            0,
            i * srcSliceH,
            srcW,
            srcSliceH + overlapSrc,
            -centerLocalX,
            0,
            BODY_W,
            dstSliceH + overlapDst
          );
          ctx.restore();
        }

        // 4d. Head + Subtle Blinking Eyes (drawn BEHIND head PNG's real eyelids/lashes)
        ctx.save();
        ctx.translate(headPivotX, headPivotY);
        ctx.rotate(totalHeadRad);

        // Draw calm centered eyes + periodic blink behind eyelid cutouts
        drawEyesWithBlink(ctx, blinkAmount);

        // Draw real illustrated head (eyelids, lashes, clean beard) over the eyes
        ctx.shadowColor = 'rgba(15, 23, 42, 0.2)';
        ctx.shadowBlur = 14;
        ctx.shadowOffsetY = 8;
        ctx.drawImage(sim.headImg, -HEAD_W / 2, -(HEAD_H - 6), HEAD_W, HEAD_H);
        ctx.restore();

        // 4e. Delicate Catch Ring Sparkle at Open Palm
        if (sim.catchBurst > 0.01) {
          const p = 1 - sim.catchBurst;
          const ringR = 12 + p * 22;
          ctx.save();
          ctx.translate(palmWX, palmWY);
          ctx.globalAlpha = sim.catchBurst * 0.75;
          ctx.strokeStyle = '#38BDF8';
          ctx.lineWidth = 1.8;
          ctx.setLineDash([4, 5]);
          ctx.beginPath();
          ctx.arc(0, 0, ringR, 0, Math.PI * 2);
          ctx.stroke();

          ctx.setLineDash([]);
          for (let s = 0; s < 4; s++) {
            const ang = (s * Math.PI) / 2 + Math.PI / 4;
            const d = 14 + p * 22;
            ctx.fillStyle = s % 2 === 0 ? '#38BDF8' : '#818CF8';
            ctx.beginPath();
            ctx.arc(Math.cos(ang) * d, Math.sin(ang) * d, 2.1 * sim.catchBurst, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        // 4f. Subtle Editorial Upward Toss Motion Trail (ribbon + flanking arcs + spaced ghost echoes)
        drawTossMotionTrail(ctx, sim.trail);

        // 4g. Crisp Tossed Colour Tokens Swatch Card
        ctx.save();
        ctx.translate(sim.propX, sim.propY);
        ctx.rotate((sim.propRot * Math.PI) / 180);
        ctx.scale(sim.propScaleX, sim.propScaleY);
        drawTokensCard(ctx);
        ctx.restore();

        // 4h. Foreground Curled Pinky Finger & Lower Palm Lip OVER the card
        //     Makes the card sit physically INSIDE the cupped hand (thumb & back fingers behind, pinky in front!)
        ctx.save();
        ctx.translate(cuffWX, cuffWY);
        ctx.rotate(totalArmRad);
        ctx.drawImage(sim.handFrontImg, -CUFF_LOCAL_X, -CUFF_LOCAL_Y, BODY_W, BODY_H);
        ctx.restore();

        if (!prefersReducedMotion && isVisible) {
          rafId = requestAnimationFrame(renderFrame);
        } else {
          rafId = 0;
        }
      };

      // Pause the 60fps canvas animation only when scrolled offscreen
      let isVisible = true;

      const resumeIfReady = () => {
        if (isVisible && !prefersReducedMotion && !rafId && !cancelled) {
          lastTime = performance.now();
          rafId = requestAnimationFrame(renderFrame);
        }
      };

      const pauseNow = () => {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      };

      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          if (isVisible) {
            resumeIfReady();
          } else {
            pauseNow();
          }
        },
        { rootMargin: '120px 0px' }
      );
      observer.observe(canvas);

      // Render first frame immediately, then reveal & loop while visible
      let revealed = false;
      const wrappedFirstFrame = (now) => {
        renderFrame(now);
        if (!revealed && !cancelled) {
          revealed = true;
          setIsLoaded(true);
        }
      };
      rafId = requestAnimationFrame(wrappedFirstFrame);
    });

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div
      role="img"
      aria-label="Animated illustrated avatar of Awais Waheed tossing a colour tokens card"
      className={`relative select-none ${className}`}
    >
      <AnimatePresence>
        {!isLoaded && (
          <motion.div
            key="caricature-loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-hidden="true"
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
          >
            <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 border-hairline border-t-accent-cyan animate-spin" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.canvas
        ref={canvasRef}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        animate={
          isLoaded
            ? { opacity: 1, y: 0 }
            : prefersReducedMotion
              ? { opacity: 0 }
              : { opacity: 0, y: 28 }
        }
        transition={
          prefersReducedMotion
            ? { duration: 0.15 }
            : { duration: 0.65, ease: [0.22, 1, 0.36, 1] }
        }
        className={`will-change-transform block aspect-[420/620] h-auto max-w-none mx-auto ${canvasClassName}`}
      />
    </div>
  );
};

export default Caricature;
