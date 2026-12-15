// Main Curio Desk Controller:
// Responsive 16:9 Scaling, Sculptural Porcelain 6-Key Lock, Brushed Brass Push Bar,
// Physical Paper Slide Transitions (Zero Modals!) & Silent First-Time Prompt Dismissal
(() => {
  const cabinetEl = document.getElementById('cabinet');
  const drawerSheet = document.getElementById('drawer-sheet');
  const layerEnv = document.getElementById('layer-env');
  const layerStatic = document.getElementById('layer-static');
  const layerInteractive = document.getElementById('layer-interactive');

  const srStatus = document.getElementById('sr-status');
  const lockHousing = document.getElementById('lock-housing');
  const bulbs = Array.from(document.querySelectorAll('.bulb'));
  const keycaps = Array.from(document.querySelectorAll('.keycap'));
  const drawerGrid = document.getElementById('drawer-grid');

  const btnReset = document.getElementById('btn-reset');
  const btnHint = document.getElementById('btn-hint');
  const btnMute = document.getElementById('btn-mute');
  const btnClear = document.getElementById('btn-clear');
  const btnUnlock = document.getElementById('btn-unlock');
  const btnHubBack = document.getElementById('btn-hub-back');

  const hubScene = document.getElementById('hub-scene');
  const hubHotspots = document.getElementById('hub-hotspots');
  const hubPips = document.getElementById('hub-pips');
  const hubProgressText = document.getElementById('hub-progress-text');
  const btnHubMute = document.getElementById('btn-hub-mute');
  const btnHubClearSave = document.getElementById('btn-hub-clear-save');

  const verbHint = document.getElementById('verb-hint');
  const galleryWhisper = document.getElementById('gallery-whisper');

  const hintPopover = document.getElementById('hint-popover');
  const hintTierLabel = document.getElementById('hint-tier-label');
  const hintBody = document.getElementById('hint-body');
  const btnMoreHint = document.getElementById('btn-more-hint');
  const btnCloseHint = document.getElementById('btn-close-hint');

  const STORAGE_KEY = 'curio_desk_solved_v1';

  // Exact pixel coordinates matching the 8 physical objects inside the sunlit studio bedroom (assets/bg_hub_room_banana3.jpg 1600x900)
  const HUB_SPOTS = [
    { id: 1, x: 1368, y: 242, w: 420, h: 190, roomLabel: '书架星图手札', beaconPos: 'left:50%;top:54%;transform:translate(-50%,-50%);' },
    { id: 2, x: 814,  y: 284, w: 340, h: 210, roomLabel: '墙面日月版画', beaconPos: 'left:50%;top:54%;transform:translate(-50%,-50%);' },
    { id: 3, x: 162,  y: 462, w: 280, h: 380, roomLabel: '窗边涂鸦画板', beaconPos: 'left:54%;top:52%;transform:translate(-50%,-50%);' },
    { id: 4, x: 1388, y: 778, w: 340, h: 175, roomLabel: '床头光栅书签', beaconPos: 'left:56%;top:56%;transform:translate(-50%,-50%);', capTop: true },
    { id: 5, x: 648,  y: 496, w: 215, h: 108, roomLabel: '桌上废火柴匣', beaconPos: 'left:48%;top:52%;transform:translate(-50%,-50%);', capTop: true },
    { id: 6, x: 822,  y: 552, w: 288, h: 112, roomLabel: '桌面硫酸描纸', beaconPos: 'left:50%;top:52%;transform:translate(-50%,-50%);' },
    { id: 7, x: 382,  y: 432, w: 148, h: 192, roomLabel: '窗台折光棱镜', beaconPos: 'left:48%;top:56%;transform:translate(-50%,-50%);' },
    { id: 8, x: 1056, y: 472, w: 196, h: 280, roomLabel: '立式六象星盘 · 终章', beaconPos: 'left:50%;top:48%;transform:translate(-50%,-50%);' },
  ];

  let currentScale = 1;
  let currentView = 'hub';
  let currentLevelIdx = 0;
  let codeInput = [];
  let activePieces = [];
  let hintStep = 0;
  let isTransitioning = false;
  let seenRotate = false;
  let seenDrag = false;
  let whisperTimer = null;
  let clearSaveArmed = false;
  let clearSaveTimer = null;
  let lastCollectedId = null;

  function loadSolvedIds() {
    const set = new Set();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          parsed.forEach(n => {
            if (typeof n === 'number') set.add(n);
          });
        }
      }
    } catch (_) {
      // Ignore storage errors under strict file:// policies
    }
    return set;
  }

  function persistSolvedIds() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(Array.from(solvedIds)));
    } catch (_) {
      // Ignore storage errors
    }
  }

  const solvedIds = loadSolvedIds();

  function updateResponsiveScale() {
    const pad = 16;
    const sx = (window.innerWidth - pad) / 1600;
    const sy = (window.innerHeight - pad) / 900;
    currentScale = Math.min(sx, sy, 1);
    cabinetEl.style.transform = `translate(-50%, -50%) scale(${currentScale})`;
  }

  function showWhisper(msg, durationMs = 4200) {
    if (!galleryWhisper) return;
    if (whisperTimer !== null) clearTimeout(whisperTimer);
    galleryWhisper.textContent = msg;
    galleryWhisper.classList.add('is-visible');
    whisperTimer = setTimeout(() => {
      galleryWhisper.classList.remove('is-visible');
      whisperTimer = null;
    }, durationMs);
  }

  function handleUserVerb(verb) {
    if (verb === 'rotate') seenRotate = true;
    if (verb === 'drag') seenDrag = true;
    if (seenRotate && seenDrag && verbHint && !verbHint.classList.contains('is-dismissed')) {
      verbHint.classList.add('is-dismissed');
      verbHint.setAttribute('aria-hidden', 'true');
    }
  }

  function renderDrawerPips(celebrateSolved = false) {
    drawerGrid.innerHTML = '';
    // Pure passive recessed brass status pearls (level switching lives exclusively in the Grand Scene!)
    window.CurioLevels.LEVELS.forEach((lvl, idx) => {
      const pip = document.createElement('span');
      pip.className = 'drawer-pip';
      pip.dataset.drawerCode = lvl.code;
      pip.setAttribute('aria-hidden', 'true');
      if (idx === currentLevelIdx) pip.classList.add('is-current');
      if (solvedIds.has(lvl.id)) {
        pip.classList.add('is-solved');
        if (celebrateSolved) {
          pip.style.animationDelay = `${idx * 90}ms`;
          pip.classList.add('is-celebrating');
        }
      }
      drawerGrid.appendChild(pip);
    });
  }

  function refreshLockUI(statusClass = '') {
    bulbs.forEach((b, i) => {
      b.classList.remove('is-lit', 'is-wrong', 'is-ok', 'is-cascade');
      if (statusClass) {
        b.classList.add(statusClass);
      } else if (i < codeInput.length) {
        b.classList.add('is-lit');
      }
    });

    keycaps.forEach(btn => {
      const k = btn.dataset.key;
      btn.classList.toggle('is-entered', codeInput.includes(k));
    });

    btnUnlock.classList.toggle('is-ready', codeInput.length === 4 && !statusClass);

    if (srStatus) {
      srStatus.textContent = codeInput.length
        ? `已输入 ${codeInput.length} 位密码：${codeInput.join(' ')}`
        : '密码输入已清空';
    }
  }

  function clearInput() {
    codeInput = [];
    refreshLockUI();
  }

  function pulseElementPress(el, ms = 115) {
    if (!el) return;
    el.classList.add('is-pressing');
    setTimeout(() => el.classList.remove('is-pressing'), ms);
  }

  function handleKeyInput(letter, keyIdx) {
    if (isTransitioning) return;
    const btn = keycaps[keyIdx];
    pulseElementPress(btn, 110);
    if (codeInput.length >= 4) {
      window.CurioAudio.playDrop();
      return;
    }
    codeInput.push(letter);
    window.CurioAudio.playKeyPress(keyIdx);
    refreshLockUI();
  }

  function mountLevelContent(idx) {
    currentLevelIdx = idx;
    const lvl = window.CurioLevels.LEVELS[idx];
    hintPopover.hidden = true;
    hintStep = 0;
    clearInput();

    // 1. Mount Environmental Accents
    layerEnv.innerHTML = '';
    (lvl.envProps || []).forEach(p => {
      const el = document.createElement('div');
      el.className = 'obj-env';
      el.style.left = `${p.x}px`;
      el.style.top = `${p.y}px`;
      el.style.width = `${p.w}px`;
      el.style.height = `${p.h}px`;
      el.innerHTML = p.svg;
      layerEnv.appendChild(el);
    });

    // 2. Mount Static Puzzle Anchors
    layerStatic.innerHTML = '';
    lvl.staticObjects.forEach(s => {
      const el = document.createElement('div');
      el.className = 'obj-static-puzzle' + (s.paperEdge ? ' has-paper-edge' : '');
      el.dataset.staticId = s.id;
      el.style.left = `${s.x}px`;
      el.style.top = `${s.y}px`;
      el.style.width = `${s.w}px`;
      el.style.height = `${s.h}px`;
      el.innerHTML = s.svg;
      layerStatic.appendChild(el);
    });

    // 3. Mount Interactive Puzzle Objects (strictly Click=Rotate45° / Drag=Move)
    layerInteractive.innerHTML = '';
    const onTransform = typeof lvl.onPieceTransform === 'function' ? lvl.onPieceTransform : null;
    activePieces = lvl.interactiveObjects.map(cfg =>
      window.CurioInteraction.createInteractivePiece(
        cfg,
        layerInteractive,
        () => currentScale,
        onTransform,
        handleUserVerb
      )
    );
    if (typeof lvl.onLevelMount === 'function') {
      lvl.onLevelMount(activePieces);
    }

    renderDrawerPips();
  }

  // Smooth Physical Paper Slide-Out -> Slide-In Choreography (Zero Modals!)
  function transitionToLevel(targetIdx, isUnlockFlow = false) {
    if (isTransitioning) return;
    isTransitioning = true;
    hintPopover.hidden = true;

    window.CurioAudio.playPaperSlide('out');
    drawerSheet.classList.remove('is-sliding-in', 'is-entering-prep');
    drawerSheet.classList.add('is-sliding-out');

    const outMs = isUnlockFlow ? 460 : 340;
    setTimeout(() => {
      mountLevelContent(targetIdx);
      drawerSheet.classList.remove('is-sliding-out');
      drawerSheet.classList.add('is-entering-prep');
      void drawerSheet.offsetWidth;

      window.CurioAudio.playPaperSlide('in');
      drawerSheet.classList.remove('is-entering-prep');
      drawerSheet.classList.add('is-sliding-in');

      setTimeout(() => {
        drawerSheet.classList.remove('is-sliding-in');
        isTransitioning = false;
      }, 490);
    }, outMs);
  }

  function verifyAnswer() {
    if (isTransitioning) return;
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    const entered = codeInput.join('');

    pulseElementPress(btnUnlock, 150);
    window.CurioAudio.playBrassPress();

    if (entered === lvl.answer) {
      isTransitioning = true;
      hintPopover.hidden = true;
      window.CurioAudio.playUnlock();

      const wasAllSolved = window.CurioLevels.LEVELS.filter(l => l.playable).every(l => solvedIds.has(l.id));
      solvedIds.add(lvl.id);
      lastCollectedId = lvl.id;
      persistSolvedIds();
      const isNowAllSolved = window.CurioLevels.LEVELS.filter(l => l.playable).every(l => solvedIds.has(l.id));

      // Watchmaker sequential golden light cascade across the 4 amber jewel pearls!
      bulbs.forEach(b => b.classList.remove('is-lit', 'is-wrong', 'is-ok', 'is-cascade'));
      bulbs.forEach((b, i) => {
        setTimeout(() => {
          b.classList.add('is-ok', 'is-cascade');
        }, i * 95);
      });

      renderDrawerPips(isNowAllSolved && !wasAllSolved);
      renderHub();

      const playableLevels = window.CurioLevels.LEVELS.map((l, i) => ({ l, i })).filter(x => x.l.playable);

      if (isNowAllSolved && !wasAllSolved) {
        if (verbHint) verbHint.classList.add('is-dismissed');
        const totalPlayable = playableLevels.length;
        const codeText = String(totalPlayable).padStart(2, '0');
        showWhisper(`全部 ${codeText} 屉均已启封 · 正在返回房间点亮全套藏品`, 4800);
      } else {
        showWhisper(`第 ${lvl.code} 屉已启封 · 正在返回房间`, 2600);
      }

      // After the 4 amber lights cascade, give a brief savor beat then smoothly pull camera back to the Grand Room!
      setTimeout(() => {
        isTransitioning = false;
        returnToHub(true);
      }, 1200);
    } else {
      window.CurioAudio.playError();
      refreshLockUI('is-wrong');
      lockHousing.classList.remove('is-error');
      void lockHousing.offsetWidth;
      lockHousing.classList.add('is-error');
      setTimeout(() => {
        lockHousing.classList.remove('is-error');
        clearInput();
      }, 460);
    }
  }

  function updateHintPopover() {
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    const maxTier = lvl.hints.length;
    hintTierLabel.textContent = `第 ${lvl.code} 屉 · 提示 ${hintStep + 1} / ${maxTier}`;
    hintBody.textContent = lvl.hints[hintStep];
    btnMoreHint.hidden = hintStep >= maxTier - 1;
  }

  // Bind Ceramic Keycaps A-F
  keycaps.forEach((btn, idx) => {
    btn.addEventListener('click', () => handleKeyInput(btn.dataset.key, idx));
  });

  // Bind Tiny Machined Reset Pin
  btnClear.addEventListener('click', () => {
    if (isTransitioning) return;
    window.CurioAudio.playClear();
    clearInput();
  });

  // Bind Pure Solid Brushed-Brass Push Bar
  btnUnlock.addEventListener('click', () => {
    if (isTransitioning) return;
    if (codeInput.length === 0) {
      pulseElementPress(btnUnlock, 120);
      window.CurioAudio.playBrassPress();
      return;
    }
    verifyAnswer();
  });

  // =========================================================================
  // M3 GRAND SUNLIT DESK INTERACTIVE HUB RENDERER & ZOOM CHOREOGRAPHY
  // =========================================================================
  function getSpotForLevel(levelId) {
    return HUB_SPOTS.find(s => s.id === levelId) || { x: 800, y: 450, w: 240, h: 220 };
  }

  function renderHub(celebrateId = null) {
    if (!hubHotspots || !hubPips || !hubProgressText) return;
    hubHotspots.innerHTML = '';
    hubPips.innerHTML = '';

    const levels = window.CurioLevels.LEVELS;
    const total = levels.filter(l => l.playable).length;
    const solvedCount = levels.filter(l => l.playable && solvedIds.has(l.id)).length;

    levels.forEach((lvl, idx) => {
      const spot = getSpotForLevel(lvl.id);
      const isSolved = solvedIds.has(lvl.id);

      // Hotspot over each physical desk curio
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'hub-spot'
        + (isSolved ? ' is-solved' : '')
        + (celebrateId === lvl.id ? ' just-collected' : '')
        + (spot.capTop ? ' cap-top' : '');
      btn.dataset.drawerCode = lvl.code;
      btn.style.left = `${spot.x}px`;
      btn.style.top = `${spot.y}px`;
      btn.style.width = `${spot.w}px`;
      btn.style.height = `${spot.h}px`;
      const displayLabel = spot.roomLabel || lvl.shortName;
      btn.setAttribute('aria-label', `${displayLabel}（第 ${lvl.code} 屉${isSolved ? '，已启封' : ''}）`);
      btn.innerHTML = `
        <span class="hub-spot-aura" aria-hidden="true"></span>
        <span class="hub-beacon" style="${spot.beaconPos || ''}" aria-hidden="true">
          <span class="hub-ripple-ring"></span>
          <span class="hub-ripple-ring ring-2"></span>
          <span class="hub-ripple-ring ring-3"></span>
          <span class="hub-beacon-dot"></span>
          <svg class="hub-star-seal" viewBox="0 0 24 24" width="28" height="28">
            <path d="M12 2 Q13.4 10.6 22 12 Q13.4 13.4 12 22 Q10.6 13.4 2 12 Q10.6 10.6 12 2 Z" fill="#f3c55a" stroke="#9e6d14" stroke-width="0.9"/>
            <circle cx="12" cy="12" r="2.2" fill="#fffdf3"/>
          </svg>
        </span>
        <span class="hub-caption">
          ${displayLabel}${isSolved ? '<span class="hub-caption-check">✦</span>' : ''}
        </span>
      `;
      btn.addEventListener('pointerenter', () => {
        if (currentView === 'hub' && !isTransitioning && window.CurioAudio.playHubHover) {
          window.CurioAudio.playHubHover();
        }
      });
      btn.addEventListener('click', () => {
        if (currentView === 'hub' && !isTransitioning) {
          enterDrawerFromHub(idx);
        }
      });
      hubHotspots.appendChild(btn);

      // Matching subtle brass progress pip
      const pip = document.createElement('span');
      pip.className = 'hub-pip' + (isSolved ? ' is-solved' : '');
      hubPips.appendChild(pip);
    });

    const totalText = String(total).padStart(2, '0');
    if (solvedCount >= total) {
      hubProgressText.textContent = `✦ 全部 ${totalText} 件藏品均已启封 · 晴日画室圆满收藏 ✦`;
      hubProgressText.classList.add('is-complete');
    } else {
      hubProgressText.textContent = `探索房间物件解开谜匣 · 已启封 ${solvedCount} / ${totalText}`;
      hubProgressText.classList.remove('is-complete');
    }

    if (btnHubClearSave) {
      btnHubClearSave.hidden = solvedCount === 0;
    }
  }

  function enterDrawerFromHub(targetIdx) {
    if (isTransitioning) return;
    isTransitioning = true;
    const lvl = window.CurioLevels.LEVELS[targetIdx];
    const spot = getSpotForLevel(lvl.id);

    mountLevelContent(targetIdx);
    if (window.CurioAudio.playHubZoom) window.CurioAudio.playHubZoom('in');

    hubScene.style.transformOrigin = `${spot.x}px ${spot.y}px`;
    hubScene.classList.remove('is-zooming-out-prep');
    void hubScene.offsetWidth;
    hubScene.classList.add('is-zooming-in');

    setTimeout(() => {
      currentView = 'drawer';
      cabinetEl.classList.remove('view-hub');
      cabinetEl.classList.add('view-drawer');
      hubScene.classList.remove('is-zooming-in');
      isTransitioning = false;
    }, 480);
  }

  function returnToHub(celebrateLatest = false) {
    if (isTransitioning || currentView === 'hub') return;
    isTransitioning = true;
    hintPopover.hidden = true;

    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    const spot = getSpotForLevel(lvl.id);
    renderHub(celebrateLatest ? lastCollectedId : null);

    if (window.CurioAudio.playHubZoom) window.CurioAudio.playHubZoom('out');

    hubScene.style.transformOrigin = `${spot.x}px ${spot.y}px`;
    hubScene.classList.add('is-zooming-out-prep');
    cabinetEl.classList.remove('view-drawer');
    cabinetEl.classList.add('view-hub');
    currentView = 'hub';
    void hubScene.offsetWidth;

    requestAnimationFrame(() => {
      hubScene.classList.remove('is-zooming-out-prep');
    });

    setTimeout(() => {
      isTransitioning = false;
    }, 500);
  }

  function syncMuteUI(isMuted) {
    [btnMute, btnHubMute].forEach(b => {
      if (!b) return;
      b.setAttribute('aria-pressed', String(isMuted));
      b.title = isMuted ? '拟声音效：关' : '拟声音效：开';
    });
  }

  // Keyboard Support Mirroring Physical Hardware Tactility
  window.addEventListener('keydown', (e) => {
    if (isTransitioning) return;
    if (currentView !== 'drawer') return;
    const k = e.key.toUpperCase();
    const valid = ['A', 'B', 'C', 'D', 'E', 'F'];
    if (valid.includes(k)) {
      handleKeyInput(k, valid.indexOf(k));
    } else if (e.key === 'Backspace') {
      if (codeInput.length > 0) {
        codeInput.pop();
        window.CurioAudio.playClear();
        refreshLockUI();
      }
    } else if (e.key === 'Enter') {
      if (codeInput.length > 0) verifyAnswer();
    } else if (e.key === 'Escape') {
      if (!hintPopover.hidden) {
        hintPopover.hidden = true;
      } else {
        returnToHub(false);
      }
    }
  });

  if (btnHubBack) {
    btnHubBack.addEventListener('click', () => returnToHub(false));
  }

  if (btnHubClearSave) {
    btnHubClearSave.addEventListener('click', () => {
      if (!clearSaveArmed) {
        clearSaveArmed = true;
        btnHubClearSave.classList.add('is-armed');
        btnHubClearSave.title = '再点一次确认清空全部进度';
        if (hubProgressText) {
          hubProgressText.textContent = '再轻点一次右上重置图标，清空全部收藏记录';
        }
        if (clearSaveTimer !== null) clearTimeout(clearSaveTimer);
        clearSaveTimer = setTimeout(() => {
          clearSaveArmed = false;
          btnHubClearSave.classList.remove('is-armed');
          btnHubClearSave.title = '清空通关收藏进度';
          renderHub();
        }, 3600);
      } else {
        clearSaveArmed = false;
        if (clearSaveTimer !== null) clearTimeout(clearSaveTimer);
        btnHubClearSave.classList.remove('is-armed');
        btnHubClearSave.title = '清空通关收藏进度';
        solvedIds.clear();
        lastCollectedId = null;
        persistSolvedIds();
        window.CurioAudio.playClear();
        renderDrawerPips();
        renderHub();
      }
    });
  }

  // Frameless Gallery Micro-Controls
  btnReset.addEventListener('click', () => {
    if (isTransitioning) return;
    window.CurioAudio.playPickup();
    activePieces.forEach(p => p.reset());
  });

  btnHint.addEventListener('click', (e) => {
    e.stopPropagation();
    window.CurioAudio.playPickup();
    if (hintPopover.hidden) {
      updateHintPopover();
      hintPopover.hidden = false;
    } else {
      hintPopover.hidden = true;
    }
  });

  btnMoreHint.addEventListener('click', () => {
    const lvl = window.CurioLevels.LEVELS[currentLevelIdx];
    if (hintStep < lvl.hints.length - 1) {
      hintStep += 1;
      window.CurioAudio.playPickup();
      updateHintPopover();
    }
  });

  btnCloseHint.addEventListener('click', () => {
    hintPopover.hidden = true;
  });

  document.addEventListener('pointerdown', (e) => {
    if (!hintPopover.hidden && !hintPopover.contains(e.target) && !btnHint.contains(e.target)) {
      hintPopover.hidden = true;
    }
  });

  [btnMute, btnHubMute].forEach(b => {
    if (!b) return;
    b.addEventListener('click', () => {
      const isMuted = window.CurioAudio.toggleMute();
      syncMuteUI(isMuted);
    });
  });

  window.addEventListener('resize', updateResponsiveScale);
  updateResponsiveScale();
  renderHub();

  // Optional direct-drawer URL param (?drawer=01..08); default lands on M3 Grand Sunlit Desk Hub!
  const urlParams = new URLSearchParams(window.location.search);
  const directCode = urlParams.get('drawer');
  const directIdx = directCode
    ? window.CurioLevels.LEVELS.findIndex(l => l.code === directCode.padStart(2, '0') && l.playable)
    : -1;

  if (directIdx >= 0) {
    currentView = 'drawer';
    cabinetEl.classList.remove('view-hub');
    cabinetEl.classList.add('view-drawer');
    mountLevelContent(directIdx);
  } else {
    currentView = 'hub';
    cabinetEl.classList.remove('view-drawer');
    cabinetEl.classList.add('view-hub');
    mountLevelContent(0);
  }
})();
