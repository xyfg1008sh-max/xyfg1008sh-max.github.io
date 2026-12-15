// Universal 2-Verb Tactile Interaction Engine (Decoupled 35° Top-Left Light-Locked Shadows):
// Strictly ONLY 2 player actions for every interactive puzzle piece:
//   1. Click (pointer movement <= 6px) -> Tactile lift + clockwise 45° spring rotation
//   2. Drag  (pointer movement > 6px)  -> Free movement with ±2.5° velocity inertia tilt & magnetic snap
// Outer .piece-root NEVER rotates, keeping dual contact/cast & caustic shadows 100% locked to bottom-right!
window.CurioInteraction = (() => {
  const STAGE_W = 896;
  const STAGE_H = 677;
  const CLICK_THRESHOLD = 6;
  const SNAP_RADIUS = 36;

  let zCounter = 50;

  function normalizeAngle(deg) {
    return ((deg % 360) + 360) % 360;
  }

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function isAngleAligned(deg, targetAngle) {
    const norm = normalizeAngle(deg);
    if (Array.isArray(targetAngle)) {
      return targetAngle.some(t => norm === normalizeAngle(t));
    }
    if (targetAngle === 'any45') {
      return norm % 45 === 0;
    }
    if (targetAngle === 'any60') {
      return norm % 60 === 0;
    }
    if (targetAngle === 'any90') {
      return norm % 90 === 0;
    }
    if (typeof targetAngle === 'number') {
      return norm === normalizeAngle(targetAngle);
    }
    return false;
  }

  function createInteractivePiece(cfg, containerEl, getStageScale, onTransformChange, onUserVerb) {
    // Non-rotating outer shadow/position wrapper (screen-space 35° sunlight lock!)
    const rootEl = document.createElement('div');
    rootEl.className = 'piece-root';
    if (cfg.extraClass) {
      cfg.extraClass.trim().split(/\s+/).forEach(cls => {
        if (cls) rootEl.classList.add(cls);
      });
    }
    rootEl.dataset.pieceId = cfg.id;
    rootEl.style.width = `${cfg.w}px`;
    rootEl.style.height = `${cfg.h}px`;

    // Inner rotating interactive body
    const bodyEl = document.createElement('div');
    bodyEl.className = 'piece-body';
    bodyEl.dataset.pieceId = cfg.id;
    bodyEl.innerHTML = cfg.svg;
    rootEl.appendChild(bodyEl);
    containerEl.appendChild(rootEl);

    const state = {
      x: cfg.initX,
      y: cfg.initY,
      angle: cfg.initAngle,
      renderAngle: cfg.initAngle,
      tilt: 0,
      scale: 1,
      snapped: Boolean(cfg.initSnapped),
    };
    if (state.snapped) {
      rootEl.classList.add('is-snapped');
    }

    let tiltRafId = null;
    let spinRafId = null;
    let liftTimer = null;
    let snapTimer = null;
    let shimmerTimer = null;

    function notifyTransform() {
      if (typeof onTransformChange === 'function') {
        onTransformChange(cfg, {
          x: state.x,
          y: state.y,
          angle: state.renderAngle + state.tilt,
          logicalAngle: state.angle,
          snapped: state.snapped,
        });
      }
    }

    function applyTransform() {
      const tx = state.x - cfg.w / 2;
      const ty = state.y - cfg.h / 2;
      // Outer wrapper ONLY translates — never rotates — locking CSS drop-shadow to bottom-right!
      rootEl.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0)`;
      // Inner body handles rotation + velocity inertia tilt + pickup scale
      const visualAngle = state.angle + state.tilt;
      bodyEl.style.transform = `rotate(${visualAngle.toFixed(2)}deg) scale(${state.scale.toFixed(4)})`;

      rootEl.dataset.cx = String(Math.round(state.x));
      rootEl.dataset.cy = String(Math.round(state.y));
      rootEl.dataset.angle = String(normalizeAngle(state.angle));
      rootEl.dataset.snapped = state.snapped ? 'true' : 'false';
      notifyTransform();
    }

    function cancelAnimations() {
      if (tiltRafId !== null) {
        cancelAnimationFrame(tiltRafId);
        tiltRafId = null;
      }
      if (spinRafId !== null) {
        cancelAnimationFrame(spinRafId);
        spinRafId = null;
      }
      if (liftTimer !== null) {
        clearTimeout(liftTimer);
        liftTimer = null;
      }
    }

    function triggerGoldSnapShimmer() {
      if (shimmerTimer !== null) clearTimeout(shimmerTimer);
      rootEl.classList.remove('just-snapped');
      void rootEl.offsetWidth;
      rootEl.classList.add('just-snapped');
      shimmerTimer = setTimeout(() => {
        rootEl.classList.remove('just-snapped');
        shimmerTimer = null;
      }, 390);
    }

    function trySnap() {
      // Optional soft drop-zone snap (e.g., Level 05 burnt matches tossed into brass dish)
      if (cfg.dropZone) {
        const dz = cfg.dropZone;
        const dDist = Math.hypot(state.x - dz.x, state.y - dz.y);
        if (dDist <= dz.r) {
          state.snapped = true;
          rootEl.classList.add('is-snapped');
          applyTransform();
          if (cfg.soundProfile === 'match' && window.CurioAudio.playMatchClink) {
            window.CurioAudio.playMatchClink();
          } else {
            window.CurioAudio.playSnap();
          }
          return true;
        }
        state.snapped = false;
        rootEl.classList.remove('is-snapped');
        return false;
      }

      // Optional multi-slot interchangeable snap targets (e.g., Level 04 louvers & Level 07 mirrors)
      const candidates = Array.isArray(cfg.snapTargets) && cfg.snapTargets.length
        ? cfg.snapTargets
        : (typeof cfg.snapX === 'number' && typeof cfg.snapY === 'number'
            ? [{ x: cfg.snapX, y: cfg.snapY, targetAngle: cfg.targetAngle, snapPosOnly: cfg.snapPosOnly, snapRadius: cfg.snapRadius }]
            : []);

      if (!candidates.length) return false;

      let best = null;
      let bestDist = Infinity;
      for (const cand of candidates) {
        if (typeof cand.isAvailable === 'function' && !cand.isAvailable(cfg.id)) continue;
        const rad = cand.snapRadius || cfg.snapRadius || SNAP_RADIUS;
        const d = Math.hypot(state.x - cand.x, state.y - cand.y);
        if (d <= rad && d < bestDist) {
          best = cand;
          bestDist = d;
        }
      }

      if (best) {
        const angleOk = isAngleAligned(state.angle, best.targetAngle !== undefined ? best.targetAngle : cfg.targetAngle);
        if (angleOk) {
          state.x = best.x;
          state.y = best.y;
          state.tilt = 0;
          state.renderAngle = state.angle;
          state.snapped = true;
          rootEl.classList.add('is-snapping', 'is-snapped');
          bodyEl.classList.add('is-settling');
          applyTransform();
          triggerGoldSnapShimmer();
          window.CurioAudio.playSnap();
          if (snapTimer !== null) clearTimeout(snapTimer);
          snapTimer = setTimeout(() => {
            rootEl.classList.remove('is-snapping');
            bodyEl.classList.remove('is-settling');
            snapTimer = null;
          }, 250);
          return true;
        }

        // Optional seat-first snap (center in slot even before angle aligns, allowing in-place 45° clicks!)
        if (best.snapPosOnly || cfg.snapPosOnly) {
          state.x = best.x;
          state.y = best.y;
          state.tilt = 0;
          state.renderAngle = state.angle;
          state.snapped = false;
          rootEl.classList.remove('is-snapped');
          rootEl.classList.add('is-snapping');
          bodyEl.classList.add('is-settling');
          applyTransform();
          window.CurioAudio.playDrop();
          if (snapTimer !== null) clearTimeout(snapTimer);
          snapTimer = setTimeout(() => {
            rootEl.classList.remove('is-snapping');
            bodyEl.classList.remove('is-settling');
            snapTimer = null;
          }, 220);
          return true;
        }
      }

      state.snapped = false;
      rootEl.classList.remove('is-snapped');
      return false;
    }

    // Smoothly sync live SVG masks (e.g. Level 3) during 45° click-rotation tween
    function runSpinMaskSync(fromDeg, toDeg, durationMs) {
      if (typeof onTransformChange !== 'function') {
        state.renderAngle = toDeg;
        return;
      }
      if (spinRafId !== null) cancelAnimationFrame(spinRafId);
      const t0 = performance.now();
      function step(now) {
        const u = clamp((now - t0) / durationMs, 0, 1);
        // Subtle ease-out matching the CSS spring feel
        const eased = 1 - Math.pow(1 - u, 3);
        state.renderAngle = fromDeg + (toDeg - fromDeg) * eased;
        notifyTransform();
        if (u < 1) {
          spinRafId = requestAnimationFrame(step);
        } else {
          state.renderAngle = toDeg;
          notifyTransform();
          spinRafId = null;
        }
      }
      spinRafId = requestAnimationFrame(step);
    }

    // Smoothly relax inertia tilt back toward 0 when drag velocity slows down
    function scheduleTiltDecay() {
      if (tiltRafId !== null) return;
      function decay() {
        state.tilt *= 0.80;
        if (Math.abs(state.tilt) < 0.04) {
          state.tilt = 0;
          tiltRafId = null;
        } else {
          tiltRafId = requestAnimationFrame(decay);
        }
        applyTransform();
      }
      tiltRafId = requestAnimationFrame(decay);
    }

    // Preserve logical layer boost (e.g., Level 3/8 jewel acetates above Prussian frame/pinned dial)
    const isPinned = cfg.draggable === false;
    const rotateStep = cfg.rotateStep || 45;
    if (isPinned) rootEl.classList.add('is-pinned');
    zCounter += 1;
    const zBoost = cfg.zBoost || 0;
    rootEl.style.zIndex = String(isPinned ? (10 + zBoost) : (zCounter + zBoost));
    applyTransform();

    let pointerId = null;
    let startClientX = 0;
    let startClientY = 0;
    let startPieceX = 0;
    let startPieceY = 0;
    let prevPieceX = 0;
    let dragged = false;

    bodyEl.addEventListener('pointerenter', () => {
      if (pointerId === null && !state.snapped) {
        rootEl.classList.add('is-hovering');
      }
    });

    bodyEl.addEventListener('pointerleave', () => {
      rootEl.classList.remove('is-hovering');
    });

    bodyEl.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      cancelAnimations();

      pointerId = e.pointerId;
      bodyEl.setPointerCapture(pointerId);

      startClientX = e.clientX;
      startClientY = e.clientY;
      startPieceX = state.x;
      startPieceY = state.y;
      prevPieceX = state.x;
      dragged = false;

      if (!isPinned) {
        zCounter += 1;
        rootEl.style.zIndex = String(zCounter + zBoost);
      }
      rootEl.classList.remove('is-hovering', 'is-snapping');
      if (!isPinned) rootEl.classList.remove('is-snapped');
      bodyEl.classList.remove('is-rotating', 'is-settling');
      rootEl.classList.add('is-lifting');
      state.scale = isPinned ? 1.008 : 1.028;
      state.tilt = 0;
      state.renderAngle = state.angle;
      applyTransform();
      window.CurioAudio.playPickup();
    });

    bodyEl.addEventListener('pointermove', (e) => {
      if (e.pointerId !== pointerId || isPinned) return;
      const dxScreen = e.clientX - startClientX;
      const dyScreen = e.clientY - startClientY;
      if (!dragged && Math.hypot(dxScreen, dyScreen) > CLICK_THRESHOLD) {
        dragged = true;
      }
      if (dragged) {
        const sc = getStageScale();
        const nx = clamp(startPieceX + dxScreen / sc, 72, STAGE_W - 72);
        const ny = clamp(startPieceY + dyScreen / sc, 66, STAGE_H - 66);
        const vx = nx - prevPieceX;
        prevPieceX = nx;

        // Soft physical drag inertia tilt capped at ±2.5°
        state.tilt = clamp(state.tilt * 0.62 + vx * 0.24, -2.5, 2.5);
        state.x = nx;
        state.y = ny;
        state.snapped = false;
        applyTransform();
        scheduleTiltDecay();
      }
    });

    function finishPointer(e) {
      if (e.pointerId !== pointerId) return;
      if (bodyEl.hasPointerCapture(pointerId)) {
        bodyEl.releasePointerCapture(pointerId);
      }
      pointerId = null;

      if (tiltRafId !== null) {
        cancelAnimationFrame(tiltRafId);
        tiltRafId = null;
      }

      if (!dragged) {
        // CLICK -> Tactile micro-lift + clockwise spring twist (45° default, or 60° for Level 08 astrolabe!)
        const prevAngle = state.angle;
        state.angle += rotateStep;
        state.tilt = 0;
        state.scale = isPinned ? 1.008 : 1.022;
        bodyEl.classList.add('is-rotating');
        applyTransform();
        runSpinMaskSync(prevAngle, state.angle, 205);
        if (cfg.soundProfile === 'mirror' && window.CurioAudio.playMirrorClick) {
          window.CurioAudio.playMirrorClick();
        } else {
          window.CurioAudio.playRotate();
        }
        if (typeof onUserVerb === 'function') onUserVerb('rotate');

        // Settle cleanly back onto the 600g cotton paper midway through the twist
        liftTimer = setTimeout(() => {
          rootEl.classList.remove('is-lifting');
          state.scale = 1;
          applyTransform();
          liftTimer = setTimeout(() => {
            bodyEl.classList.remove('is-rotating');
            liftTimer = null;
            if (!isPinned) trySnap();
          }, 135);
        }, 85);
      } else {
        // DRAG END -> Gentle tilt unwind + drop or magnetic snap
        rootEl.classList.remove('is-lifting');
        state.scale = 1;
        state.tilt = 0;
        state.renderAngle = state.angle;
        bodyEl.classList.add('is-settling');
        applyTransform();
        if (typeof onUserVerb === 'function') onUserVerb('drag');

        if (!trySnap()) {
          window.CurioAudio.playDrop();
          setTimeout(() => bodyEl.classList.remove('is-settling'), 220);
        }
      }
    }

    bodyEl.addEventListener('pointerup', finishPointer);
    bodyEl.addEventListener('pointercancel', finishPointer);

    return {
      el: rootEl,
      bodyEl,
      cfg,
      state,
      sync: notifyTransform,
      reset() {
        cancelAnimations();
        state.x = cfg.initX;
        state.y = cfg.initY;
        state.angle = cfg.initAngle;
        state.renderAngle = cfg.initAngle;
        state.tilt = 0;
        state.scale = 1;
        state.snapped = Boolean(cfg.initSnapped);
        rootEl.classList.remove('is-lifting', 'is-hovering', 'is-snapped', 'just-snapped');
        if (state.snapped) rootEl.classList.add('is-snapped');
        rootEl.classList.add('is-snapping');
        bodyEl.classList.add('is-settling');
        applyTransform();
        setTimeout(() => {
          rootEl.classList.remove('is-snapping');
          bodyEl.classList.remove('is-settling');
        }, 240);
      },
    };
  }

  return { createInteractivePiece };
})();
