// Data-Driven Museum Craft Level Registry — Elevated Minimalism Edition
// Levels 01-03 fully crafted & playable + Levels 04-08 expansion slots
// Strictly preserves the universal 2-verb law (Click = Rotate 45°, Drag = Move)
window.CurioLevels = (() => {
  // =========================================================================
  // BESPOKE EDITORIAL PRINTMAKING DISPLAY LETTERFORM SYSTEM (A - F)
  // Normalized 100 x 120 sculpted high-contrast Didone/Risograph silhouettes
  // Replaces stiff system fonts across all puzzles while keeping zero-friction legibility!
  // =========================================================================
  const ART_GLYPHS = {
    A: 'M 46,8 L 55,8 L 85,107 Q 87,110 93,110 L 93,113 L 58,113 L 58,110 Q 65,110 63,104 L 58,82 L 31,82 L 23,105 Q 21,110 30,110 L 30,113 L 8,113 L 8,110 Q 15,110 17,104 L 46,8 Z M 49,25 L 33,76 L 57,76 Z',
    B: 'M 14,10 L 56,10 C 74,10 81,20 81,33 C 81,46 73,54 61,57 C 77,60 87,69 87,85 C 87,102 76,112 56,112 L 14,112 L 14,109 Q 24,109 24,101 L 24,21 Q 24,13 14,13 Z M 42,16 L 52,16 C 61,16 64,23 64,34 C 64,45 60,54 50,54 L 42,54 Z M 42,60 L 54,60 C 64,60 68,69 68,84 C 68,99 63,106 52,106 L 42,106 Z',
    C: 'M 83,37 L 83,10 L 79,10 Q 76,17 71,14 C 65,10 58,8 50,8 C 26,8 12,29 12,61 C 12,93 27,114 53,114 C 68,114 80,106 86,91 L 82,88 C 75,100 66,107 55,107 C 39,107 34,90 34,61 C 34,31 40,14 54,14 C 67,14 75,23 79,37 Z',
    D: 'M 14,10 L 49,10 C 75,10 88,28 88,61 C 88,94 75,112 49,112 L 14,112 L 14,109 Q 24,109 24,101 L 24,21 Q 24,13 14,13 Z M 43,16 L 48,16 C 62,16 67,31 67,61 C 67,91 62,106 48,106 L 43,106 Z',
    E: 'M 14,10 L 82,10 L 84,33 L 80,33 C 77,20 71,16 58,16 L 44,16 L 44,57 L 56,57 C 64,57 67,54 68,46 L 72,46 L 72,74 L 68,74 C 67,66 64,63 56,63 L 44,63 L 44,106 L 60,106 C 73,106 79,101 82,86 L 86,86 L 84,112 L 14,112 L 14,109 Q 25,109 25,101 L 25,21 Q 25,13 14,13 Z',
    F: 'M 14,10 L 84,10 L 86,35 L 82,35 C 79,21 73,16 60,16 L 44,16 L 44,58 L 57,58 C 65,58 68,55 69,48 L 73,48 L 73,74 L 69,74 C 68,67 65,64 57,64 L 44,64 L 44,101 Q 44,109 55,109 L 55,112 L 14,112 L 14,109 Q 25,109 25,101 L 25,21 Q 25,13 14,13 Z',
  };

  function renderArtGlyph(letter, { cx, cy, scale = 1, fill = '#2b2723', opacity = 1, rotate = 0 }) {
    const d = ART_GLYPHS[letter];
    if (!d) return '';
    const rot = rotate ? ` rotate(${rotate})` : '';
    return `<path d="${d}" fill="${fill}" fill-rule="evenodd" fill-opacity="${opacity}" transform="translate(${cx} ${cy})${rot} scale(${scale}) translate(-50 -60)" />`;
  }

  // Reusable architectural window path generator for Prussian blue cutout cards
  function windowShapePath(win) {
    const { type, x, y, w, h, r = 0 } = win;
    if (type === 'arch') {
      const rad = w / 2;
      return `M ${x},${y + h} L ${x},${y + rad} A ${rad},${rad} 0 0,1 ${x + w},${y + rad} L ${x + w},${y + h} Z`;
    }
    if (type === 'pill') {
      const rad = Math.min(w / 2, h / 2);
      return `M ${x + rad},${y} L ${x + w - rad},${y} A ${rad},${rad} 0 0,1 ${x + w},${y + rad} L ${x + w},${y + h - rad} A ${rad},${rad} 0 0,1 ${x + w - rad},${y + h} L ${x + rad},${y + h} A ${rad},${rad} 0 0,1 ${x},${y + h - rad} L ${x},${y + rad} A ${rad},${rad} 0 0,1 ${x + rad},${y} Z`;
    }
    if (type === 'squircle') {
      const rad = r || 24;
      return `M ${x + rad},${y} L ${x + w - rad},${y} Q ${x + w},${y} ${x + w},${y + rad} L ${x + w},${y + h - rad} Q ${x + w},${y + h} ${x + w - rad},${y + h} L ${x + rad},${y + h} Q ${x},${y + h} ${x},${y + h - rad} L ${x},${y + rad} Q ${x},${y} ${x + rad},${y} Z`;
    }
    // Crisp gallery rectangle (optional subtle corner radius)
    if (r > 0) {
      return `M ${x + r},${y} L ${x + w - r},${y} A ${r},${r} 0 0,1 ${x + w},${y + r} L ${x + w},${y + h - r} A ${r},${r} 0 0,1 ${x + w - r},${y + h} L ${x + r},${y + h} A ${r},${r} 0 0,1 ${x},${y + h - r} L ${x},${y + r} A ${r},${r} 0 0,1 ${x + r},${y} Z`;
    }
    return `M ${x},${y} L ${x + w},${y} L ${x + w},${y + h} L ${x},${y + h} Z`;
  }

  // Offset outer hairline gold frame path around any window shape
  function windowOuterGoldPath(win, pad = 5) {
    const expanded = {
      ...win,
      x: win.x - pad,
      y: win.y - pad,
      w: win.w + pad * 2,
      h: win.h + pad * 2,
      r: win.r ? win.r + pad * 0.85 : 0,
    };
    return windowShapePath(expanded);
  }

  // Renders true 2mm handmade cardstock inner-wall shadow + double satin gold-foil border + unboxed numeral!
  function buildPrussianWindowDecor(win, clipPrefix) {
    const innerD = windowShapePath(win);
    const outerD = windowOuterGoldPath(win, 5.5);
    const clipId = `${clipPrefix}-wclip-${win.num}`;
    return {
      clipDef: `<clipPath id="${clipId}"><path d="${innerD}"/></clipPath>`,
      maskCut: `<path d="${innerD}" fill="black"/>`,
      decor: `
        <!-- True 2mm cardstock top-left inner wall bevel & recessed cast shadow -->
        <g clip-path="url(#${clipId})">
          <path d="${innerD}" fill="none" stroke="#0c1a30" stroke-opacity="0.46" stroke-width="9" transform="translate(2.2, 3.2)"/>
          <path d="${innerD}" fill="none" stroke="#10213d" stroke-opacity="0.24" stroke-width="15" transform="translate(4.5, 6.2)"/>
          <path d="${innerD}" fill="none" stroke="#5b84bd" stroke-opacity="0.34" stroke-width="2" transform="translate(-1.2, -1.2)"/>
        </g>
        <!-- Museum double hairline satin gold-foil trim -->
        <path d="${outerD}" fill="none" stroke="#cfa958" stroke-opacity="0.72" stroke-width="1.15"/>
        <path d="${innerD}" fill="none" stroke="#e4c578" stroke-opacity="0.92" stroke-width="1.75"/>
        <!-- Unboxed slender debossed gold-foil numeral directly printed on Prussian cotton rag -->
        <text x="${win.numX}" y="${win.numY}" text-anchor="middle"
          font-family="Georgia, 'Times New Roman', serif" font-size="16" font-weight="400"
          fill="#e6c87e" fill-opacity="0.94" letter-spacing="0.5">${win.num}</text>
      `,
    };
  }

  // =========================================================================
  // LEVEL 1: 活版星图手札 (Editorial Constellation Folio + 3 Torn Prussian Stencil Cards)
  // Answer: C A F D
  // =========================================================================
  const L1_GRID = [
    ['B', 'E', 'A', 'D', 'C', 'F'],
    ['F', 'C', 'D', 'B', 'E', 'A'],
    ['D', 'A', 'F', 'E', 'B', 'C'],
    ['E', 'B', 'C', 'A', 'F', 'D'],
  ];

  // Deterministic subtle organic vertical cadence for non-target distractor letters (zero Excel grid!)
  const L1_OFFSET_Y = [
    [-2, 1.5, -1.5, 2, -2, 1],
    [1.5, 0, -2, 1.5, -1, 2],
    [-1.5, 2, 0, -1.5, 2, -1],
    [2, -1.5, 1.5, 0, -2, 0],
  ];

  function buildLevel1FolioSVG() {
    const dx = 74;
    const dy = 74;
    const x0 = 85;
    const y0 = 114;

    let glyphs = '';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 6; c++) {
        const cx = x0 + c * dx;
        const cy = y0 + r * dy + L1_OFFSET_Y[r][c];
        const ch = L1_GRID[r][c];
        // Whisper-delicate letterpress blind impression shadow + rich charcoal editorial glyph
        glyphs += renderArtGlyph(ch, { cx: cx + 1.1, cy: cy + 1.3, scale: 0.37, fill: '#b89f6d', opacity: 0.24 });
        glyphs += renderArtGlyph(ch, { cx, cy, scale: 0.37, fill: '#2c2723', opacity: 0.94 });
      }
    }

    // Refined celestial constellation arcs & tiny brass orbital micro-dots (replacing sterile grid borders!)
    return `
      <svg viewBox="0 0 540 412" width="540" height="412">
        <!-- Archival 600g warm alabaster folio card with double blind-debossed framing -->
        <rect x="2" y="2" width="536" height="408" rx="4" fill="url(#pat-alabaster)" stroke="#d2c7b4" stroke-width="1.4"/>
        <rect x="13" y="13" width="514" height="386" rx="2" fill="none" stroke="#dfd5c3" stroke-width="1"/>
        <rect x="18" y="18" width="504" height="376" rx="1.5" fill="none" stroke="#e9e1d2" stroke-width="0.9"/>

        <!-- Whisper-delicate astronomical star-atlas arcs & gold micro-stars -->
        <g fill="none" stroke="#c5ab76" stroke-opacity="0.30" stroke-width="0.95">
          <path d="M 46,356 A 268,268 0 0,1 482,68" stroke-dasharray="3 5"/>
          <path d="M 76,82 C 188,162 328,236 474,328" stroke-opacity="0.22"/>
          <circle cx="270" cy="224" r="142" stroke-opacity="0.18"/>
          <circle cx="468" cy="48" r="14" stroke="#224a81" stroke-opacity="0.26"/>
          <circle cx="468" cy="48" r="5" stroke="#cfa958" stroke-opacity="0.58"/>
        </g>

        <!-- Minimalist Gold-Foil 4-Point Registration Star ✦ at Top-Left -->
        <g transform="translate(70, 50)">
          <path d="M 0,-13 Q 1.6,-1.6 13,0 Q 1.6,1.6 0,13 Q -1.6,1.6 -13,0 Q -1.6,-1.6 0,-13 Z" fill="#d4a442"/>
          <circle cx="0" cy="0" r="2.2" fill="#fbf7ee"/>
          <circle cx="0" cy="0" r="17" fill="none" stroke="#d4a442" stroke-opacity="0.45" stroke-width="0.9"/>
        </g>
        <text x="102" y="54" font-family="Georgia, 'Times New Roman', serif" font-size="11.5" font-weight="400" fill="#9a8d7a" letter-spacing="3.6">FOLIO · I</text>

        <!-- Tiny constellation calibration micro-dots tucked gracefully between letterpress columns -->
        <g fill="#c9a559" fill-opacity="0.42">
          <circle cx="122" cy="151" r="1.7"/>
          <circle cx="270" cy="151" r="1.7"/>
          <circle cx="418" cy="151" r="1.7"/>
          <circle cx="196" cy="299" r="1.7"/>
          <circle cx="344" cy="299" r="1.7"/>
        </g>

        ${glyphs}
      </svg>`;
  }

  function buildLevel1StencilStripSVG({ maskId, leftSeam, rightSeam, hasStar, windows }) {
    // Strip canvas: 176 x 370 (inner 2-column content spans x: 14..162, y: 8..362)
    // Smooth organic hand-torn cubic bezier vertical seams so the 3 strips interlock like a real torn folio!
    function seamPath(xBase, type, down) {
      if (type === 'straight') {
        return down ? `L ${xBase},362` : `L ${xBase},8`;
      }
      const ptsA = [
        [0, 8], [5, 58], [-4, 112], [6, 168], [-5, 224], [5, 278], [-3, 326], [0, 362],
      ];
      const ptsB = [
        [0, 8], [-5, 62], [4, 118], [-6, 174], [5, 232], [-4, 286], [4, 330], [0, 362],
      ];
      const src = type === 'seamA' ? ptsA : ptsB;
      const ordered = down ? src : [...src].reverse();
      let seg = '';
      for (let i = 1; i < ordered.length; i++) {
        const [px, py] = ordered[i - 1];
        const [cx, cy] = ordered[i];
        const my = (py + cy) / 2;
        seg += ` C ${xBase + px},${my} ${xBase + cx},${my} ${xBase + cx},${cy}`;
      }
      return seg;
    }

    const outerD = `M 14,8 L 162,8 ${seamPath(162, rightSeam, true)} L 14,362 ${seamPath(14, leftSeam, false)} Z`;

    const builtWins = windows.map(w => buildPrussianWindowDecor(w, maskId));
    const clipDefs = builtWins.map(b => b.clipDef).join('');
    const maskCuts = builtWins.map(b => b.maskCut).join('');
    const decorSvg = builtWins.map(b => b.decor).join('');

    // Gold-foil matching 4-point star ✦ emblem at Strip 1 top-left (superimposes exactly on folio's ✦!)
    const starSvg = hasStar
      ? `
        <g transform="translate(36, 26)">
          <path d="M 0,-11 Q 1.4,-1.4 11,0 Q 1.4,1.4 0,11 Q -1.4,1.4 -11,0 Q -1.4,-1.4 0,-11 Z" fill="#e5c372"/>
          <circle cx="0" cy="0" r="1.8" fill="#224a81"/>
          <circle cx="0" cy="0" r="15.5" fill="none" stroke="#d5af5d" stroke-opacity="0.58" stroke-width="0.95"/>
        </g>`
      : '';

    return `
      <svg viewBox="0 0 176 370" width="176" height="370">
        <defs>
          <mask id="${maskId}">
            <rect width="176" height="370" fill="white"/>
            ${maskCuts}
          </mask>
          ${clipDefs}
        </defs>
        <g mask="url(#${maskId})" filter="url(#deckled-edge)">
          <path d="${outerD}" fill="url(#pat-prussian)" stroke="#3b6399" stroke-width="1.2" stroke-linejoin="round"/>
        </g>
        ${starSvg}
        ${decorSvg}
      </svg>`;
  }

  // =========================================================================
  // LEVEL 2: 错位版画卷带 (Hand-Torn Fine-Press Ribbons + Celestial Sun/Moon Seal + Sculptural E B D A)
  // Answer: E B D A
  // =========================================================================
  function buildLevel2MasterArtworkSVG() {
    // Full printmaking bookmark artwork: 516 x 228 (3 horizontal ribbons of 76px height)
    // Sized so even at 45°/135°/315° scrambled angles every ribbon stays 100% inside the deckled cotton paper!
    const PRUSSIAN = '#1f4a84';
    const PERSIMMON = '#de4b32';
    const TURQUOISE = '#18a9be';
    const OCHRE = '#dfa026';

    return `
      <rect x="0" y="0" width="516" height="228" fill="url(#pat-alabaster)"/>
      <!-- Whisper-subtle horizontal fine-press tone washes -->
      <rect x="0" y="0" width="516" height="76" fill="${PERSIMMON}" fill-opacity="0.028"/>
      <rect x="0" y="76" width="516" height="76" fill="${TURQUOISE}" fill-opacity="0.028"/>
      <rect x="0" y="152" width="516" height="76" fill="${OCHRE}" fill-opacity="0.036"/>

      <!-- Delicate blind-debossed double outer margin line along left/right bookmark frame -->
      <rect x="11" y="9" width="494" height="210" rx="2" fill="none" stroke="#d6cab6" stroke-width="1"/>

      <!-- Left Modernist Celestial Sun & Moon Printmaking Seal spanning ALL 3 ribbons (cx=94, cy=114) -->
      <g filter="url(#riso-ink)">
        <!-- Top Ribbon unique gold-foil celestial crown & diamond finial (y: 12..38) -->
        <path d="M 94,12 L 102,26 L 94,35 L 86,26 Z" fill="${OCHRE}"/>
        <path d="M 68,38 A 35,35 0 0,1 120,38" fill="none" stroke="${PRUSSIAN}" stroke-width="1.7"/>

        <!-- Main persimmon solar disc (cx=94, cy=114, r=60) -->
        <circle cx="94" cy="114" r="60" fill="${PERSIMMON}"/>
        <!-- Sweeping turquoise crescent moon overprinting right hemisphere -->
        <path d="M 94,54 A 60,60 0 0,1 154,114 A 49,49 0 0,0 94,148 A 60,60 0 0,1 94,54 Z" fill="${TURQUOISE}"/>
        <!-- Sculpted alabaster solar eye + warm amber heart -->
        <circle cx="94" cy="114" r="31" fill="#f5f0e6"/>
        <circle cx="94" cy="114" r="13" fill="${OCHRE}"/>
        <!-- Fine celestial meridian crosshairs -->
        <line x1="26" y1="114" x2="162" y2="114" stroke="${PRUSSIAN}" stroke-opacity="0.34" stroke-width="1.2"/>
        <circle cx="94" cy="114" r="60" fill="none" stroke="${PRUSSIAN}" stroke-opacity="0.28" stroke-width="1.4"/>

        <!-- Bottom Ribbon unique Prussian architectural pedestal & gold horizon bar -->
        <path d="M 54,189 L 134,189 L 126,201 L 62,201 Z" fill="${PRUSSIAN}"/>
        <line x1="44" y1="209" x2="144" y2="209" stroke="${OCHRE}" stroke-width="2.1"/>
      </g>

      <!-- Architectural Gold-Foil Vertical Divider with Center Lozenge -->
      <line x1="180" y1="20" x2="180" y2="208" stroke="#cfb16e" stroke-opacity="0.65" stroke-width="1.15"/>
      <polygon points="180,108 185,114 180,120 175,114" fill="#d4ad55"/>

      <!-- Right Sculptural Editorial Display Typography "E B D A" spanning ALL 3 ribbons! -->
      <g opacity="0.22">
        ${renderArtGlyph('E', { cx: 230.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('B', { cx: 310.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('D', { cx: 391.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
        ${renderArtGlyph('A', { cx: 468.5, cy: 116.2, scale: 1.35, fill: OCHRE })}
      </g>
      <g filter="url(#riso-ink)">
        ${renderArtGlyph('E', { cx: 228, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('B', { cx: 308, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('D', { cx: 389, cy: 114, scale: 1.35, fill: PRUSSIAN })}
        ${renderArtGlyph('A', { cx: 466, cy: 114, scale: 1.35, fill: PRUSSIAN })}
      </g>
    `;
  }

  function buildLevel2RibbonSliceSVG(sliceIdx) {
    const yOff = sliceIdx * 76;
    const clipId = `l2-clip-${sliceIdx}`;
    const tornRibbonPath = `
      M 6,0.5 L 510,0.5
      Q 514,19 510,38 Q 513,57 509,75.5
      L 7,75.5
      Q 3,57 7,38 Q 4,19 6,0.5 Z
    `;
    return `
      <svg viewBox="0 0 516 76" width="516" height="76">
        <defs>
          <clipPath id="${clipId}">
            <path d="${tornRibbonPath}"/>
          </clipPath>
        </defs>
        <g filter="url(#deckled-ribbon)">
          <g clip-path="url(#${clipId})">
            <g transform="translate(0, -${yOff})">
              ${buildLevel2MasterArtworkSVG()}
            </g>
          </g>
          <path d="${tornRibbonPath}" fill="none" stroke="#c8bc9f" stroke-opacity="0.72" stroke-width="1.2"/>
        </g>
        <line x1="7" y1="1.2" x2="509" y2="1.2" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1"/>
        <line x1="7" y1="75" x2="509" y2="75" stroke="#9e917d" stroke-opacity="0.34" stroke-width="1"/>
      </svg>`;
  }

  function buildLevel2MatSVG() {
    // Blind-debossed bookbinder alignment bed (580 x 284, centered at 448,344 -> x=158, y=202)
    return `
      <svg viewBox="0 0 580 284" width="580" height="284">
        <rect x="28" y="24" width="524" height="236" rx="3" fill="none" stroke="#d5cbb9" stroke-width="1.15"/>
        <rect x="29" y="25" width="522" height="234" rx="2.5" fill="none" stroke="#fbf8f1" stroke-opacity="0.85" stroke-width="1"/>

        <!-- Fine brass-gold corner printmaker registration L-ticks -->
        <g stroke="#cda85b" stroke-opacity="0.72" stroke-width="1.4" fill="none">
          <path d="M 18,34 L 18,16 L 36,16"/>
          <path d="M 544,16 L 562,16 L 562,34"/>
          <path d="M 18,250 L 18,268 L 36,268"/>
          <path d="M 544,268 L 562,268 L 562,250"/>
        </g>

        <!-- Faint blind-pressed track dividers for the 3 ribbons -->
        <line x1="36" y1="104" x2="544" y2="104" stroke="#ded5c4" stroke-width="0.95"/>
        <line x1="36" y1="180" x2="544" y2="180" stroke="#ded5c4" stroke-width="0.95"/>

        <!-- Faint blind-pressed celestial alignment ring & top gold diamond pip -->
        <circle cx="126" cy="142" r="60" fill="none" stroke="#d3b488" stroke-opacity="0.42" stroke-width="1.2"/>
        <path d="M 126,40 L 133,52 L 126,60 L 119,52 Z" fill="#d9ad4c" fill-opacity="0.48"/>
      </svg>`;
  }

  // =========================================================================
  // LEVEL 3: 满幅三色野生涂鸦 × 非对称四窗蓝卡 × 珠宝三色消色片
  // Genuine Banana3 3-Layer Aerosol Wildstyle Graffiti Tapestry (2x Transparent PNG Plates)
  //   - Equal-density interwoven Red / Cyan / Yellow wildstyle lines, arrows, drips & spray mist
  //   - Balanced per-window interleaving guarantees 100% naked-eye optical camouflage (zero readable letters!)
  //   - Stacking any 2 jewel acetates dissolves 2 colors in real time via 60fps SVG <mask>, revealing hand-sprayed F/E/D/B!
  // =========================================================================
  const L3_MURAL_X = 74;
  const L3_MURAL_Y = 106;
  const L3_ERASER_PANE_W = 288;
  const L3_ERASER_PANE_H = 294;

  function buildLevel3MuralSVG() {
    // 680 x 476 Full-Bleed 3-Color Banana3 Wildstyle Graffiti printed directly onto spotless 600g cotton paper
    // Exact Window Mural-Local Zones (Prussian frame 344x380 snapped at stage 376,344 -> mural origin 130,48):
    //   Win 1 (Arch):     x: 172..284, y:  84..224 -> Cyan   graffiti 'F'
    //   Win 2 (Tall):     x: 310..424, y:  84..266 -> Yellow graffiti 'E'
    //   Win 3 (Squircle): x: 170..284, y: 252..364 -> Red    graffiti 'D'
    //   Win 4 (Wide):     x: 310..430, y: 292..364 -> Cyan   graffiti 'B'
    return `
      <svg id="l3-mural-svg" viewBox="0 0 680 476" width="680" height="476">
        <defs>
          <!-- Live 60fps SVG Eraser Masks controlling ALL interleaved passes of each color simultaneously! -->
          <mask id="l3-mask-red" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-red" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>
          <mask id="l3-mask-cyan" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-cyan" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>
          <mask id="l3-mask-yellow" maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width="680" height="476" fill="white"/>
            <rect id="l3-eraser-rect-yellow" x="-999" y="-999" width="${L3_ERASER_PANE_W}" height="${L3_ERASER_PANE_H}" rx="10" fill="black"/>
          </mask>

          <!-- Per-window interleave clips so EVERY target letter is physically criss-crossed OVER by the other 2 spray colors -->
          <clipPath id="l3-clip-win14">
            <path d="M 172,224 L 172,140 A 56,56 0 0,1 284,140 L 284,224 Z"/>
            <rect x="310" y="292" width="120" height="72"/>
          </clipPath>
          <clipPath id="l3-clip-win3">
            <rect x="170" y="252" width="114" height="112" rx="22"/>
          </clipPath>
        </defs>

        <!-- Ultra-subtle museum printmaker gold-hairline corner alignment ticks for the Prussian Blue Frame (x:130..474, y:48..428) -->
        <g stroke="#cda95c" stroke-opacity="0.72" stroke-width="1.35" fill="none">
          <path d="M 122,58 L 122,40 L 140,40"/>
          <path d="M 464,40 L 482,40 L 482,58"/>
          <path d="M 122,418 L 122,436 L 140,436"/>
          <path d="M 464,436 L 482,436 L 482,418"/>
          <polygon points="302,27 306.5,32.5 302,38 297.5,32.5" fill="#d4af5c" fill-opacity="0.78" stroke="none"/>
        </g>

        <!-- 3-Layer Authentic Banana3 Aerosol Wildstyle Graffiti (Balanced Interleaved Optical Camouflage) -->
        <g>
          <g mask="url(#l3-mask-yellow)" opacity="0.95">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-cyan)" opacity="0.95">
            <image href="assets/l3_graffiti_cyan.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <!-- Yellow wildstyle strokes cross OVER Cyan F/B inside Win 1 & Win 4 before Red -->
          <g mask="url(#l3-mask-yellow)" clip-path="url(#l3-clip-win14)" opacity="0.72">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-red)" opacity="0.95">
            <image href="assets/l3_graffiti_red.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <!-- Yellow & Cyan wildstyle strokes cross OVER Red D inside Win 3 -->
          <g mask="url(#l3-mask-yellow)" clip-path="url(#l3-clip-win3)" opacity="0.62">
            <image href="assets/l3_graffiti_yellow.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
          <g mask="url(#l3-mask-cyan)" clip-path="url(#l3-clip-win3)" opacity="0.90">
            <image href="assets/l3_graffiti_cyan.png" x="0" y="0" width="680" height="476" preserveAspectRatio="none"/>
          </g>
        </g>
      </svg>`;
  }

  function buildLevel3PrussianFrameSVG() {
    // 344 x 380 Deckled 2mm Prussian-Blue 4-Asymmetric-Window Viewfinder Card
    // Matches docs/concepts/02_redesign_mural_and_hardware_banana3.jpg proportions!
    const windows = [
      { num: '1', type: 'arch',     x: 42,  y: 36,  w: 112, h: 140, numX: 27,  numY: 178 },
      { num: '2', type: 'rect',     x: 180, y: 36,  w: 114, h: 182, r: 2,  numX: 311, numY: 220 },
      { num: '3', type: 'squircle', x: 40,  y: 204, w: 114, h: 112, r: 22, numX: 148, numY: 342 },
      { num: '4', type: 'rect',     x: 180, y: 244, w: 120, h: 72,  r: 2,  numX: 296, numY: 342 },
    ];

    const built = windows.map(w => buildPrussianWindowDecor(w, 'l3f'));
    const clipDefs = built.map(b => b.clipDef).join('');
    const maskCuts = built.map(b => b.maskCut).join('');
    const decorSvg = built.map(b => b.decor).join('');

    return `
      <svg viewBox="0 0 344 380" width="344" height="380">
        <defs>
          <mask id="l3-prussian-mask">
            <rect width="344" height="380" fill="white"/>
            ${maskCuts}
          </mask>
          ${clipDefs}
        </defs>

        <!-- Handmade 2mm deckled Prussian-blue cotton-rag board -->
        <g mask="url(#l3-prussian-mask)" filter="url(#deckled-edge)">
          <rect x="6" y="6" width="332" height="368" rx="2" fill="url(#pat-prussian)" stroke="#3a6398" stroke-width="1.4"/>
        </g>

        <!-- Subtle top-center gold registration diamond matching mural top-center tick -->
        <polygon points="172,13 176,18 172,23 168,18" fill="#e2c072" fill-opacity="0.88"/>

        ${decorSvg}
      </svg>`;
  }

  function buildJewelAcetateSVG(color) {
    // 296 x 302 Sleek Museum Optical Jewel Acetate Filter Sheet (ZERO clipping inside oak tray!)
    // Rich luminous jewel color when fanned on paper, crisp high-transmission optical clarity when snapped flat!
    const palette = {
      red: {
        base: '#e14428',
        rimLight: '#ff967d',
        rimDark: '#99210e',
        sheen: '#fff2ec',
        notchX: 24,
        notchY: 24,
      },
      cyan: {
        base: '#12a4bc',
        rimLight: '#7ce7f5',
        rimDark: '#096272',
        sheen: '#ebfcff',
        notchX: 272,
        notchY: 24,
      },
      yellow: {
        base: '#e8a418',
        rimLight: '#ffe07d',
        rimDark: '#966208',
        sheen: '#fffceb',
        notchX: 272,
        notchY: 278,
      },
    }[color];

    const gradId = `acetate-grad-${color}`;
    const sheenId = `acetate-sheen-${color}`;
    // Crisp chamfered studio gel card outline (288 x 294 inside 296 x 302 viewBox)
    const cardD = 'M 14,4 L 282,4 L 292,14 L 292,288 L 282,298 L 14,298 L 4,288 L 4,14 Z';
    const innerRimD = 'M 15.5,6.5 L 280.5,6.5 L 289.5,15.5 L 289.5,286.5 L 280.5,295.5 L 15.5,295.5 L 6.5,286.5 L 6.5,15.5 Z';

    return `
      <svg viewBox="0 0 296 302" width="296" height="302">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.rimLight}" stop-opacity="0.38"/>
            <stop offset="48%" stop-color="${palette.base}" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="${palette.rimDark}" stop-opacity="0.44"/>
          </linearGradient>
          <linearGradient id="${sheenId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="${palette.sheen}" stop-opacity="0.50"/>
            <stop offset="34%" stop-color="${palette.sheen}" stop-opacity="0.12"/>
            <stop offset="100%" stop-color="${palette.sheen}" stop-opacity="0"/>
          </linearGradient>
        </defs>

        <!-- Saturated jewel optical pane (auto-brightens to high-transmission clarity via .acetate-fill when flat-snapped!) -->
        <path class="acetate-fill" d="${cardD}" fill="url(#${gradId})"/>

        <!-- Always-crisp refracted acrylic frame & optical glass specular sweep -->
        <path d="${cardD}" fill="none" stroke="${palette.rimDark}" stroke-opacity="0.82" stroke-width="2.4"/>
        <path d="M 14,4 L 128,4 L 4,128 L 4,14 Z" fill="url(#${sheenId})"/>
        <path d="M 154,4 L 184,4 L 4,184 L 4,154 Z" fill="${palette.sheen}" fill-opacity="0.14"/>

        <!-- Thick 3D refracted acrylic inner bevel highlights -->
        <path d="${innerRimD}" fill="none" stroke="${palette.rimLight}" stroke-opacity="0.78" stroke-width="1.5"/>
        <path d="M 289.5,18 L 289.5,286.5 L 280.5,295.5 L 18,295.5" fill="none" stroke="${palette.rimDark}" stroke-opacity="0.72" stroke-width="2.6"/>

        <!-- Architectural studio-gel precision corner pinhole micro-notch -->
        <g transform="translate(${palette.notchX}, ${palette.notchY})">
          <circle cx="0" cy="0" r="4.6" fill="#fbf7ee" fill-opacity="0.70" stroke="${palette.rimDark}" stroke-opacity="0.78" stroke-width="1.4"/>
          <circle cx="0" cy="0" r="2.0" fill="none" stroke="${palette.rimLight}" stroke-opacity="0.85" stroke-width="0.9"/>
        </g>
      </svg>`;
  }

  // Real-time 60fps SVG Eraser Mask sync hook for Level 3!
  function syncLevel3Eraser(cfg, state) {
    if (!cfg.eraseColor) return;
    const rectEl = document.getElementById(`l3-eraser-rect-${cfg.eraseColor}`);
    if (!rectEl) return;
    const localCx = state.x - L3_MURAL_X;
    const localCy = state.y - L3_MURAL_Y;
    rectEl.setAttribute('x', (localCx - L3_ERASER_PANE_W / 2).toFixed(2));
    rectEl.setAttribute('y', (localCy - L3_ERASER_PANE_H / 2).toFixed(2));
    rectEl.setAttribute('transform', `rotate(${state.angle.toFixed(2)} ${localCx.toFixed(2)} ${localCy.toFixed(2)})`);
  }

  // =========================================================================
  // EXPORTED 8-DRAWER REGISTRY (01-03 Playable Museum Demo + 04-08 Expansion Slots)
  // Cotton Paper Center in .drawer-well (896 x 677) = (448, 344)
  // =========================================================================
  const LEVELS = [
    {
      id: 1,
      code: '01',
      shortName: '活版星图手札',
      answer: 'CAFD',
      playable: true,
      hints: [
        '桌面中央的活版星图手札固定不动；四周 3 张歪斜的普鲁士蓝手撕厚卡均可点击旋转 45° 或拖拽移动。',
        '先将 3 张普鲁士蓝厚卡转正，让左上角带金色 ✦ 星标的卡对齐手札左上 ✦，再顺着手撕毛边将三张卡严丝合缝拼合。',
        '拼齐后按普鲁士蓝纸面上的烫金序号 1 → 2 → 3 → 4 依次读取窗内艺术字母，密码为：C A F D。',
      ],
      envProps: [],
      staticObjects: [
        { id: 'l1-folio', x: 178, y: 138, w: 540, h: 412, paperEdge: true, svg: buildLevel1FolioSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l1-strip-1',
          w: 176, h: 370,
          initX: 246, initY: 280, initAngle: 45,
          snapX: 300, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-1',
            leftSeam: 'straight',
            rightSeam: 'seamA',
            hasStar: true,
            windows: [
              // Frames (r=1, c=1) = 'C' at local (125, 164)
              { num: '1', type: 'arch', x: 94, y: 130, w: 62, h: 68, numX: 80, numY: 198 },
            ],
          }),
        },
        {
          id: 'l1-strip-2',
          w: 176, h: 370,
          initX: 652, initY: 404, initAngle: 225,
          snapX: 448, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-2',
            leftSeam: 'seamA',
            rightSeam: 'seamB',
            hasStar: false,
            windows: [
              // Frames (r=2, c=2) = 'F' at local (51, 238)
              { num: '3', type: 'pill', x: 22, y: 204, w: 58, h: 68, numX: 93, numY: 270 },
              // Frames (r=3, c=3) = 'A' at local (125, 312)
              { num: '2', type: 'squircle', x: 94, y: 281, w: 62, h: 62, r: 16, numX: 80, numY: 343 },
            ],
          }),
        },
        {
          id: 'l1-strip-3',
          w: 176, h: 370,
          initX: 284, initY: 442, initAngle: 135,
          snapX: 596, snapY: 347, targetAngle: 0,
          svg: buildLevel1StencilStripSVG({
            maskId: 'l1-mask-3',
            leftSeam: 'seamB',
            rightSeam: 'straight',
            hasStar: false,
            windows: [
              // Frames (r=3, c=5) = 'D' at local (125, 312)
              { num: '4', type: 'rect', x: 94, y: 279, w: 62, h: 66, r: 8, numX: 80, numY: 344 },
            ],
          }),
        },
      ],
    },
    {
      id: 2,
      code: '02',
      shortName: '错位版画卷带',
      answer: 'EBDA',
      playable: true,
      hints: [
        '这 3 条手撕毛边版画长带原是一张完整印版，被横切为上、中、下三段并旋转打乱。',
        '点击旋转 45° 将三条长带摆正（带金色菱形冠的在最上，带普鲁士蓝底座的在最下），拖入中央盲压对位槽将左侧日月印章拼圆。',
        '日月印章拼合完整的瞬间，从左到右直读右侧普鲁士蓝艺术大字：E B D A。',
      ],
      envProps: [],
      staticObjects: [
        { id: 'l2-mat', x: 158, y: 202, w: 580, h: 284, svg: buildLevel2MatSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l2-ribbon-top',
          w: 516, h: 76,
          initX: 300, initY: 266, initAngle: 135,
          snapX: 448, snapY: 268, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(0),
        },
        {
          id: 'l2-ribbon-mid',
          w: 516, h: 76,
          initX: 596, initY: 312, initAngle: 315,
          snapX: 448, snapY: 344, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(1),
        },
        {
          id: 'l2-ribbon-bot',
          w: 516, h: 76,
          initX: 382, initY: 428, initAngle: 45,
          snapX: 448, snapY: 420, targetAngle: 0,
          svg: buildLevel2RibbonSliceSVG(2),
        },
      ],
    },
    {
      id: 3,
      code: '03',
      shortName: '满幅涂鸦与三色消色',
      answer: 'FEDB',
      playable: true,
      hints: [
        '先将普鲁士蓝四窗取景卡转正，对齐满幅三色涂鸦四角的金色细线刻度，把涂鸦裁切为 1、2、3、4 四个局部画幅。',
        '右侧三张红、青、黄透明光学片覆盖画面时，会真正「擦除」与自身同色的喷漆涂鸦层！尝试两两叠放组合：红+黄留纯青（显出 1 号 F 与 4 号 B），红+青留纯黄（显出 2 号 E），青+黄留纯红（显出 3 号 D）。',
        '按普鲁士蓝取景卡上的烫金序号 1 → 2 → 3 → 4 依次读取浮现的手喷涂鸦字母，密码为：F E D B。',
      ],
      onPieceTransform: syncLevel3Eraser,
      envProps: [],
      staticObjects: [
        { id: 'l3-mural', x: L3_MURAL_X, y: L3_MURAL_Y, w: 680, h: 476, svg: buildLevel3MuralSVG() },
      ],
      interactiveObjects: [
        {
          id: 'l3-frame',
          w: 344, h: 380,
          initX: 288, initY: 348, initAngle: 315,
          snapX: 376, snapY: 344, targetAngle: 0,
          zBoost: 0,
          svg: buildLevel3PrussianFrameSVG(),
        },
        {
          id: 'l3-eraser-red',
          eraseColor: 'red',
          extraClass: 'eraser-red',
          w: 296, h: 302,
          initX: 644, initY: 238, initAngle: 45,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('red'),
        },
        {
          id: 'l3-eraser-cyan',
          eraseColor: 'cyan',
          extraClass: 'eraser-cyan',
          w: 296, h: 302,
          initX: 662, initY: 338, initAngle: 315,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('cyan'),
        },
        {
          id: 'l3-eraser-yellow',
          eraseColor: 'yellow',
          extraClass: 'eraser-yellow',
          w: 296, h: 302,
          initX: 638, initY: 438, initAngle: 135,
          snapX: 374, snapY: 330, targetAngle: 'any90',
          zBoost: 40,
          svg: buildJewelAcetateSVG('yellow'),
        },
      ],
    },
    // =========================================================================
    // LEVEL 04 (M2A GREYBOX v2): 雕版光栅书签 · 45° 三相位光学百叶显字 (Answer: D B F A)
    //   - ZERO broken-letter guessing: each bookmark uses 3-phase equal-density copperplate hatching
    //     (Phase 0 = True Letter, Phase 1 = Exact Inverse, Phase 2 = Bold Decoy) -> 100% unreadable naked-eye!
    //   - 4 interchangeable circular optical louver cards contain ONLY parallel slits (0% letter info!)
    //   - Rotate each louver by 45° to match the bookmark's engraving angle (0°/45°/90°/135°) -> letter pops out!
    // =========================================================================
    ...(() => {
      const BASE_X = 128;
      const BASE_Y = 112;
      const PITCH = 12;
      const L4_ITEMS = [
        { num: '1', letter: 'D', decoy: 'B', angle: 0,   initX: 204, initY: 486, initAngle: 45 },
        { num: '2', letter: 'B', decoy: 'A', angle: 45,  initX: 366, initY: 504, initAngle: 135 },
        { num: '3', letter: 'F', decoy: 'D', angle: 90,  initX: 528, initY: 486, initAngle: 225 },
        { num: '4', letter: 'A', decoy: 'E', angle: 135, initX: 690, initY: 504, initAngle: 315 },
      ];

      // Stage centers for all 4 bookmark medallions
      const L4_SNAP_TARGETS = L4_ITEMS.map((item, i) => ({
        x: BASE_X + 16 + i * 156 + 66,
        y: BASE_Y + 20 + 114,
        targetAngle: [item.angle, (item.angle + 180) % 360],
        snapPosOnly: true,
        snapRadius: 44,
      }));

      function stripeRects(offset, width) {
        let out = '';
        for (let k = -7; k <= 7; k++) {
          const x = (k * PITCH + offset).toFixed(2);
          out += `<rect x="${x}" y="-86" width="${width}" height="172"/>`;
        }
        return out;
      }

      function buildLevel4BaseSVG() {
        let defs = '';
        let cards = '';
        L4_ITEMS.forEach((item, i) => {
          const bx = 16 + i * 156;
          const by = 20;
          const medClip = `l4-med-clip-${i}`;
          const p0Clip = `l4-p0-${i}`;
          const p1Clip = `l4-p1-${i}`;
          const p2Clip = `l4-p2-${i}`;
          const invMask = `l4-inv-${i}`;
          const angRad = item.angle * Math.PI / 180;
          const tx1 = +(66 + 56 * Math.sin(angRad)).toFixed(1);
          const ty1 = +(114 - 56 * Math.cos(angRad)).toFixed(1);
          const tx2 = +(66 - 56 * Math.sin(angRad)).toFixed(1);
          const ty2 = +(114 + 56 * Math.cos(angRad)).toFixed(1);

          defs += `
            <clipPath id="${medClip}"><circle cx="66" cy="114" r="50"/></clipPath>
            <mask id="${p0Clip}">
              <g transform="translate(66, 114) rotate(${item.angle})" fill="white">${stripeRects(-2.05, 4.1)}</g>
            </mask>
            <mask id="${p1Clip}">
              <g transform="translate(66, 114) rotate(${item.angle})" fill="white">${stripeRects(2.3, 3.7)}</g>
            </mask>
            <mask id="${p2Clip}">
              <g transform="translate(66, 114) rotate(${item.angle})" fill="white">${stripeRects(6.1, 3.7)}</g>
            </mask>
            <mask id="${invMask}">
              <rect x="0" y="0" width="132" height="208" fill="white"/>
              ${renderArtGlyph(item.letter, { cx: 66, cy: 114, scale: 0.68, fill: '#000000' })}
            </mask>
          `;

          // Corner-notched museum Ex-Libris double gold-foil bookmark border (matches M2B concept!)
          const exOuter = 'M 14,9 L 118,9 Q 118,14 123,14 L 123,194 Q 118,194 118,199 L 14,199 Q 14,194 9,194 L 9,14 Q 14,14 14,9 Z';
          const exInner = 'M 17,13 L 115,13 Q 115,17 119,17 L 119,191 Q 115,191 115,195 L 17,195 Q 17,191 13,191 L 13,17 Q 17,17 17,13 Z';

          cards += `
            <g transform="translate(${bx}, ${by})">
              <!-- Grounded subtle cotton-rag bookmark paper shadow -->
              <rect x="2" y="3" width="132" height="208" rx="4" fill="#3a2d1c" fill-opacity="0.11"/>
              <!-- Archival vertical 600g Ex-Libris bookmark -->
              <rect x="0" y="0" width="132" height="208" rx="4" fill="url(#pat-alabaster)" stroke="#cbbba0" stroke-width="1.4"/>
              <path d="${exOuter}" fill="none" stroke="#c8a256" stroke-opacity="0.78" stroke-width="1.25"/>
              <path d="${exInner}" fill="none" stroke="#dec386" stroke-opacity="0.62" stroke-width="0.8"/>

              <!-- Top blind-debossed brass ribbon eyelet + numeral -->
              <circle cx="66" cy="24" r="5" fill="#e6dcc9" stroke="#c7a256" stroke-width="1.2"/>
              <circle cx="66" cy="24" r="2.2" fill="#d7cbb4"/>
              <text x="66" y="48" text-anchor="middle" font-family="Georgia, serif" font-size="14.5" fill="#b99242" letter-spacing="1">${item.num}</text>

              <!-- Recessed Copperplate Engraving Medallion Ring + 2 Orientation Axis Brass Pips -->
              <circle cx="66" cy="114" r="54.5" fill="#f7f2e7" stroke="#c8a256" stroke-opacity="0.72" stroke-width="1.35"/>
              <circle cx="66" cy="114" r="50.8" fill="none" stroke="#224a81" stroke-opacity="0.34" stroke-width="1.1"/>
              <circle cx="${tx1}" cy="${ty1}" r="3.1" fill="#cfa653" stroke="#7d5d21" stroke-width="0.7"/>
              <circle cx="${tx2}" cy="${ty2}" r="3.1" fill="#cfa653" stroke="#7d5d21" stroke-width="0.7"/>

              <!-- 3-Phase Equal-Density Copperplate Optical Hatching (100% Unreadable Naked-Eye!) -->
              <g clip-path="url(#${medClip})">
                <rect x="14" y="62" width="104" height="104" fill="#f7f2e7"/>
                <g filter="url(#riso-ink)">
                  <!-- Phase 0: True Letter (revealed cleanly through the matching 45° louver slits!) -->
                  <g mask="url(#${p0Clip})">
                    ${renderArtGlyph(item.letter, { cx: 66, cy: 114, scale: 0.68, fill: '#1e4478' })}
                  </g>
                  <!-- Phase 1: Exact Spatial Inverse of True Letter (erases all figure-ground silhouette!) -->
                  <g mask="url(#${p1Clip})">
                    <rect x="14" y="62" width="104" height="104" fill="#1e4478" mask="url(#${invMask})"/>
                  </g>
                  <!-- Phase 2: Bold Conflicting Decoy Glyph + Counter-Noise -->
                  <g mask="url(#${p2Clip})">
                    ${renderArtGlyph(item.decoy, { cx: 66, cy: 114, scale: 0.72, fill: '#1e4478', rotate: 180 })}
                    <circle cx="66" cy="114" r="48" fill="none" stroke="#1e4478" stroke-width="7"/>
                  </g>
                </g>
              </g>

              <!-- Delicate bottom Ex-Libris brass diamond micro-finial -->
              <polygon points="66,178 69.5,182 66,186 62.5,182" fill="#cfa653" fill-opacity="0.72"/>
            </g>`;
        });
        return `<svg viewBox="0 0 640 248" width="640" height="248"><defs>${defs}</defs>${cards}</svg>`;
      }

      // Single Hero Knurled Brushed-Brass Optical Louver Lens (116x116, ZERO letter info!)
      // Warm alabaster opaque bars (#f4efe4) mask Phase 1 & Phase 2 seamlessly into clean cream paper!
      function buildLevel4LouverSVG(idx) {
        const cid = `l4-louver-clip-${idx}`;
        let bars = '';
        for (let k = -6; k <= 5; k++) {
          const x = (58 + k * PITCH + 2.0).toFixed(2);
          bars += `
            <rect x="${x}" y="0" width="8.0" height="116" fill="#f3ede1"/>
            <line x1="${x}" y1="0" x2="${x}" y2="116" stroke="#d4c5aa" stroke-width="0.65"/>
            <line x1="${(58 + k * PITCH + 10.0).toFixed(2)}" y1="0" x2="${(58 + k * PITCH + 10.0).toFixed(2)}" y2="116" stroke="#d4c5aa" stroke-width="0.65"/>
          `;
        }
        // 48 fine radial watchmaker knurling ticks along outer brushed-brass bezel
        let knurls = '';
        for (let n = 0; n < 48; n++) {
          const rad = (n * 7.5) * Math.PI / 180;
          const x1 = (58 + 52.2 * Math.sin(rad)).toFixed(1);
          const y1 = (58 - 52.2 * Math.cos(rad)).toFixed(1);
          const x2 = (58 + 56.6 * Math.sin(rad)).toFixed(1);
          const y2 = (58 - 56.6 * Math.cos(rad)).toFixed(1);
          knurls += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#6b4e19" stroke-opacity="0.34" stroke-width="0.9"/>`;
        }
        return `
          <svg viewBox="0 0 116 116" width="116" height="116">
            <defs>
              <clipPath id="${cid}"><circle cx="58" cy="58" r="50.5"/></clipPath>
              <linearGradient id="l4-brass-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f4e0a6"/>
                <stop offset="38%" stop-color="#d2ad5f"/>
                <stop offset="72%" stop-color="#a88035"/>
                <stop offset="100%" stop-color="#78581d"/>
              </linearGradient>
              <linearGradient id="l4-glass-glint" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.32"/>
                <stop offset="35%" stop-color="#ffffff" stop-opacity="0.06"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
            </defs>
            <!-- Parallel warm-ivory optical barrier bars (even-symmetric at 0° & 180°!) -->
            <g clip-path="url(#${cid})">
              ${bars}
              <!-- Delicate diagonal optical glass lens reflection sheen -->
              <polygon points="4,4 74,4 4,74" fill="url(#l4-glass-glint)"/>
            </g>
            <!-- Sculpted Knurled Watchmaker Brushed-Brass Bezel + 2 Directional Ivory-Gold Axis Pearls -->
            <circle cx="58" cy="58" r="53.6" fill="none" stroke="url(#l4-brass-ring)" stroke-width="6.4"/>
            ${knurls}
            <circle cx="58" cy="58" r="56.4" fill="none" stroke="#f0dba0" stroke-opacity="0.72" stroke-width="1"/>
            <circle cx="58" cy="58" r="50.5" fill="none" stroke="#6d4f1a" stroke-opacity="0.78" stroke-width="1.3"/>
            <circle cx="58" cy="4.8"   r="3.2" fill="#fffaf0" stroke="#78571c" stroke-width="1.15"/>
            <circle cx="58" cy="111.2" r="3.2" fill="#fffaf0" stroke="#78571c" stroke-width="1.15"/>
          </svg>`;
      }

      return [{
        id: 4,
        code: '04',
        shortName: '雕版光栅书签',
        answer: 'DBFA',
        playable: true,
        hints: [
          '上方 4 枚书签的圆形雕版纹路分别倾斜在 0°、45°、90°、135° 四个角度，裸眼完全无法辨认；下方这 1 枚圆形黄铜光栅偏光镜可通用解码全部 4 枚书签。',
          '将这枚偏光镜依次拖到书签圆框上（会自动居中），再原地点击旋转 45°，让光栅平行细缝与书签雕版纹路及边缘金点对齐！',
          '每对齐 1 枚书签便会清晰浮现对应的普鲁士蓝字母，按 1 → 2 → 3 → 4 顺序读取（也可边看边按右侧陶瓷键），密码为：D B F A。',
        ],
        envProps: [],
        staticObjects: [
          { id: 'l4-base', x: BASE_X, y: BASE_Y, w: 640, h: 248, paperEdge: true, svg: buildLevel4BaseSVG() },
        ],
        interactiveObjects: [
          {
            id: 'l4-louver-1',
            extraClass: 'is-circular is-louver',
            w: 116, h: 116,
            initX: 448, initY: 494, initAngle: 45,
            snapTargets: L4_SNAP_TARGETS,
            svg: buildLevel4LouverSVG(0),
          },
        ],
      }];
    })(),

    // =========================================================================
    // LEVEL 05 (M2A GREYBOX v2): 废火柴谜匣 · E 格预清空无字示范 + 压盖防直读 (Answer: A C E D)
    //   - Box 3 ('E') starts ALREADY CLEAN, with its 2 discarded charred black matches sitting inside the
    //     bottom-right brass ash dish -> instant 0.5-second zero-word tutorial ("remove the black sticks!")
    //   - Boxes 1, 2, 4 have thicker charred black splints physically criss-crossing OVER red-head junctions
    //     so players genuinely must drag them into the dish to read A, C, D!
    // =========================================================================
    ...(() => {
      const TRAY_X = 108;
      const TRAY_Y = 148;
      const DISH_STAGE_X = TRAY_X + 596; // 704
      const DISH_STAGE_Y = TRAY_Y + 308; // 456

      function matchStickSVG(x0, y0, x1, y1, burnt = false) {
        const dx = x1 - x0;
        const dy = y1 - y0;
        const ang = (Math.atan2(dy, dx) * 180) / Math.PI;
        if (!burnt) {
          // Grained square-cut birch wood matchstick + glossy dipped persimmon-vermilion sulfur head!
          return `
            <g>
              <!-- Soft 35° wood contact shadow -->
              <line x1="${x0 + 1.4}" y1="${y0 + 2.1}" x2="${x1 + 1.4}" y2="${y1 + 2.1}" stroke="#3e2c16" stroke-opacity="0.22" stroke-width="8.5" stroke-linecap="butt"/>
              <!-- Square-cut birch shaft with warm highlight bevel -->
              <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#a7814b" stroke-width="8.2" stroke-linecap="butt"/>
              <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#e4c58e" stroke-width="6.0" stroke-linecap="butt"/>
              <line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="#f5e2ba" stroke-opacity="0.72" stroke-width="2.1" stroke-linecap="butt" transform="translate(-0.7, -0.8)"/>
              <!-- Elongated oval dipped persimmon-vermilion sulfur head -->
              <g transform="translate(${x1}, ${y1}) rotate(${ang.toFixed(1)})">
                <ellipse cx="1" cy="1.6" rx="7.6" ry="5.6" fill="#3a2010" fill-opacity="0.24"/>
                <ellipse cx="0" cy="0" rx="7.6" ry="5.4" fill="#c93922" stroke="#8f2110" stroke-width="0.9"/>
                <ellipse cx="-0.6" cy="-0.8" rx="6.0" ry="3.8" fill="#e55137"/>
                <ellipse cx="-1.6" cy="-1.6" rx="2.6" ry="1.3" fill="#ffad94" fill-opacity="0.78"/>
              </g>
            </g>`;
        }
        // Realistically warped, blistered, charred black burnt matchstick with carbonized head & soot!
        const mx = (x0 + x1) / 2;
        const my = (y0 + y1) / 2 - 2.4;
        return `
          <g>
            <!-- Soft charcoal soot smudge aura underneath charred splint -->
            <path d="M ${x0},${y0} Q ${mx},${my} ${x1},${y1}" fill="none" stroke="#181310" stroke-opacity="0.28" stroke-width="21" stroke-linecap="round"/>
            <!-- Slightly bent charred wood shaft (scorched tan-to-ebony) -->
            <path d="M ${x0},${y0} Q ${mx},${my} ${x1},${y1}" fill="none" stroke="#161210" stroke-width="11.5" stroke-linecap="round"/>
            <path d="M ${x0},${y0} Q ${mx},${my} ${x1},${y1}" fill="none" stroke="#352d28" stroke-width="8.2" stroke-linecap="round"/>
            <!-- Unburnt pale wood stub near tail end for instant tactile authenticity -->
            <line x1="${x0}" y1="${y0}" x2="${x0 + dx * 0.24}" y2="${y0 + dy * 0.24}" stroke="#b99768" stroke-width="6.2" stroke-linecap="butt"/>
            <line x1="${x0}" y1="${y0}" x2="${x0 + dx * 0.20}" y2="${y0 + dy * 0.20}" stroke="#d8b989" stroke-width="2.4" stroke-linecap="butt"/>
            <!-- Blistered carbonized black charcoal head with faint ash rim -->
            <g transform="translate(${x1}, ${y1}) rotate(${ang.toFixed(1)})">
              <ellipse cx="0" cy="0" rx="8.6" ry="6.2" fill="#181412" stroke="#0c0a09" stroke-width="1"/>
              <circle cx="-1.8" cy="-1.6" r="2.2" fill="#4f4842" fill-opacity="0.75"/>
              <circle cx="2.5" cy="1.2" r="1.4" fill="#6b645c" fill-opacity="0.55"/>
            </g>
          </g>`;
      }

      // 4 Compartments inside 680x380 tray: origins x = 52, 186, 320, 454; y = 80
      function buildLevel5TraySVG() {
        const boxes = [
          // 1: A (6 fixed red-head birch matches)
          {
            num: '1', x: 52, y: 80,
            segs: [
              [8, 0, 72, 0],
              [0, 12, 0, 62],
              [80, 12, 80, 62],
              [8, 68, 72, 68],
              [0, 78, 0, 128],
              [80, 78, 80, 128],
            ],
          },
          // 2: C (4 fixed good matches)
          {
            num: '2', x: 186, y: 80,
            segs: [
              [8, 0, 72, 0],
              [0, 12, 0, 62],
              [0, 78, 0, 128],
              [8, 136, 72, 136],
            ],
          },
          // 3: E (5 fixed good matches — PRE-CLEARED AT START as instant wordless tutorial!)
          {
            num: '3', x: 320, y: 80,
            segs: [
              [8, 0, 72, 0],
              [0, 12, 0, 62],
              [8, 68, 66, 68],
              [0, 78, 0, 128],
              [8, 136, 72, 136],
            ],
          },
          // 4: D (distinct beveled right arch so 0% confusion with O/0!)
          {
            num: '4', x: 454, y: 80,
            segs: [
              [0, 8, 0, 64],
              [0, 74, 0, 130],
              [8, 0, 56, 8],
              [62, 14, 78, 68],
              [78, 68, 62, 122],
              [8, 136, 56, 128],
            ],
          },
        ];

        let compSvg = '';
        boxes.forEach(b => {
          compSvg += `
            <g transform="translate(${b.x}, ${b.y})">
              <!-- Recessed archival linen-lined matchbox compartment -->
              <rect x="-15" y="-26" width="110" height="178" rx="4" fill="#efe7d8" stroke="#bfa886" stroke-width="1.3"/>
              <rect x="-13" y="-24" width="106" height="174" rx="3" fill="none" stroke="#9e825a" stroke-opacity="0.34" stroke-width="1.2"/>
              <text x="40" y="-9" text-anchor="middle" font-family="Georgia, serif" font-size="13.5" fill="#9f7a38" letter-spacing="1">${b.num}</text>
              ${b.segs.map(s => matchStickSVG(s[0], s[1], s[2], s[3], false)).join('')}
            </g>`;
        });

        return `
          <svg viewBox="0 0 680 380" width="680" height="380">
            <defs>
              <linearGradient id="l5-oak-frame" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#c9ad84"/>
                <stop offset="50%" stop-color="#a8885d"/>
                <stop offset="100%" stop-color="#876942"/>
              </linearGradient>
              <linearGradient id="l5-brass-corner" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f2dca0"/>
                <stop offset="52%" stop-color="#c8a04d"/>
                <stop offset="100%" stop-color="#866424"/>
              </linearGradient>
              <radialGradient id="l5-dish-rim" cx="35%" cy="32%" r="70%">
                <stop offset="0%" stop-color="#f5e1a8"/>
                <stop offset="48%" stop-color="#c9a252"/>
                <stop offset="100%" stop-color="#7c5b20"/>
              </radialGradient>
              <radialGradient id="l5-dish-bowl" cx="62%" cy="62%" r="65%">
                <stop offset="0%" stop-color="#e3c882"/>
                <stop offset="54%" stop-color="#b99244"/>
                <stop offset="100%" stop-color="#78581d"/>
              </radialGradient>
            </defs>

            <!-- Vintage Smoked-Oak & Brass-Cornered 4-Compartment Wooden Matchbox Tray -->
            <rect x="20" y="34" width="548" height="224" rx="7" fill="url(#l5-oak-frame)" stroke="#755a37" stroke-width="1.8"/>
            <rect x="28" y="42" width="532" height="208" rx="4" fill="#d9c3a2" stroke="#8e7048" stroke-width="1.1"/>
            <!-- 4 Inlaid Brushed-Brass Corner Brackets (matches M2B concept!) -->
            <path d="M 20,58 L 20,37 Q 20,34 23,34 L 44,34 L 44,41 L 27,41 L 27,58 Z" fill="url(#l5-brass-corner)" stroke="#6d501b" stroke-width="0.8"/>
            <path d="M 544,34 L 565,34 Q 568,34 568,37 L 568,58 L 561,58 L 561,41 L 544,41 Z" fill="url(#l5-brass-corner)" stroke="#6d501b" stroke-width="0.8"/>
            <path d="M 20,234 L 20,255 Q 20,258 23,258 L 44,258 L 44,251 L 27,251 L 27,234 Z" fill="url(#l5-brass-corner)" stroke="#6d501b" stroke-width="0.8"/>
            <path d="M 544,258 L 565,258 Q 568,258 568,255 L 568,234 L 561,234 L 561,251 L 544,251 Z" fill="url(#l5-brass-corner)" stroke="#6d501b" stroke-width="0.8"/>
            ${compSvg}

            <!-- Sculpted Concave Turned Brushed-Brass Ash Saucer (Bottom-Right Target for Burnt Matches!) -->
            <g transform="translate(596, 308)">
              <!-- Grounded 35° top-left cast shadow -->
              <circle cx="5" cy="7" r="66" fill="#322310" fill-opacity="0.22"/>
              <circle cx="0" cy="0" r="66" fill="url(#l5-dish-rim)" stroke="#72531c" stroke-width="1.6"/>
              <circle cx="0" cy="0" r="56" fill="url(#l5-dish-bowl)" stroke="#6b4e1a" stroke-opacity="0.55" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="46" fill="none" stroke="#f6e3aa" stroke-opacity="0.32" stroke-width="0.9"/>
              <!-- Subtle realistic scattered charcoal ash specks at the bottom of the brass saucer -->
              <g fill="#2b2520" fill-opacity="0.45">
                <circle cx="-14" cy="10" r="1.8"/>
                <circle cx="-8"  cy="14" r="1.2"/>
                <circle cx="15"  cy="-8" r="1.6"/>
                <circle cx="8"   cy="-14" r="1.1"/>
                <circle cx="2"   cy="6"   r="1.4"/>
                <circle cx="-4"  cy="-4"  r="1.0"/>
                <ellipse cx="-10" cy="12" rx="9" ry="5" fill="#2a241f" fill-opacity="0.14"/>
              </g>
            </g>
          </svg>`;
      }

      // Realistically curved charred black burnt matchstick piece (100x30)
      function buildBurntMatchPieceSVG() {
        return `
          <svg viewBox="0 0 100 30" width="100" height="30">
            ${matchStickSVG(12, 16, 84, 15, true)}
            <path d="M 40,11 L 46,18 M 58,10 L 63,18" stroke="#0f0c0a" stroke-opacity="0.7" stroke-width="1.4" stroke-linecap="round"/>
          </svg>`;
      }

      const burntPieces = [
        // Over Box 1 ('A'): closes bottom + two criss-cross charred splints physically covering mid & upper junctions!
        { id: 'l5-burnt-1', initX: TRAY_X + 52 + 40,  initY: TRAY_Y + 80 + 136, initAngle: 0 },
        { id: 'l5-burnt-2', initX: TRAY_X + 52 + 40,  initY: TRAY_Y + 80 + 48,  initAngle: 45 },
        { id: 'l5-burnt-3', initX: TRAY_X + 52 + 42,  initY: TRAY_Y + 80 + 96,  initAngle: 135 },
        // Over Box 2 ('C'): closes right side + mid bar + diagonal overlay obscuring left spine!
        { id: 'l5-burnt-4', initX: TRAY_X + 186 + 40, initY: TRAY_Y + 80 + 68,  initAngle: 0 },
        { id: 'l5-burnt-5', initX: TRAY_X + 186 + 80, initY: TRAY_Y + 80 + 36,  initAngle: 90 },
        { id: 'l5-burnt-6', initX: TRAY_X + 186 + 80, initY: TRAY_Y + 80 + 102, initAngle: 90 },
        { id: 'l5-burnt-7', initX: TRAY_X + 186 + 34, initY: TRAY_Y + 80 + 68,  initAngle: 45 },
        // Box 3 ('E') is PRE-CLEARED! Its 2 charred black matches start ALREADY in the brass ash dish!
        { id: 'l5-burnt-e1', initX: DISH_STAGE_X - 10, initY: DISH_STAGE_Y - 12, initAngle: 315, initSnapped: true },
        { id: 'l5-burnt-e2', initX: DISH_STAGE_X + 12, initY: DISH_STAGE_Y + 12, initAngle: 45,  initSnapped: true },
        // Over Box 4 ('D'): mid bar + twin criss-cross charred splints covering right arch & center!
        { id: 'l5-burnt-8',  initX: TRAY_X + 454 + 38, initY: TRAY_Y + 80 + 68,  initAngle: 0 },
        { id: 'l5-burnt-9',  initX: TRAY_X + 454 + 44, initY: TRAY_Y + 80 + 46,  initAngle: 45 },
        { id: 'l5-burnt-10', initX: TRAY_X + 454 + 44, initY: TRAY_Y + 80 + 94,  initAngle: 135 },
      ];

      return [{
        id: 5,
        code: '05',
        shortName: '废火柴谜匣',
        answer: 'ACED',
        playable: true,
        hints: [
          '注意第 3 格已经清干净——露出的纯木色红头好火柴拼出「E」，而原本压在它上面的黑色焦柴就躺在右下角黄铜碟里！',
          '照着第 3 格的样子，把压在第 1、2、4 格上方的所有黑色焦断废火柴一根根拖出火柴盒，丢进右下角的黄铜废柴碟。',
          '清掉全部黑色废柴后，留下的红头好火柴按 1 → 2 → 3 → 4 清晰拼出密码：A C E D。',
        ],
        envProps: [],
        staticObjects: [
          { id: 'l5-tray', x: TRAY_X, y: TRAY_Y, w: 680, h: 380, paperEdge: true, svg: buildLevel5TraySVG() },
        ],
        interactiveObjects: burntPieces.map(p => ({
          id: p.id,
          extraClass: 'is-match',
          soundProfile: 'match',
          w: 100, h: 30,
          initX: p.initX, initY: p.initY, initAngle: p.initAngle,
          initSnapped: Boolean(p.initSnapped),
          dropZone: { x: DISH_STAGE_X, y: DISH_STAGE_Y, r: 96 },
          svg: buildBurntMatchPieceSVG(),
        })),
      }];
    })(),

    // =========================================================================
    // LEVEL 06 (M2A GREYBOX v2): 硫酸纸套印 · 三版均衡分笔加法显字 (Answer: B F C E)
    //   - Hardened anti-guess stroke partition: NO single sheet reveals a legible letter alone!
    // =========================================================================
    ...(() => {
      const PX = 228;
      const PY = 112;

      function regCrossesSVG(strokeCol) {
        const pts = [[20, 20], [420, 20], [20, 172], [420, 172]];
        return pts.map(([cx, cy]) => `
          <g stroke="${strokeCol}" stroke-width="1.35" fill="none">
            <circle cx="${cx}" cy="${cy}" r="6.5"/>
            <line x1="${cx - 10}" y1="${cy}" x2="${cx + 10}" y2="${cy}"/>
            <line x1="${cx}" y1="${cy - 10}" x2="${cx}" y2="${cy + 10}"/>
          </g>`).join('');
      }

      function buildLevel6BaseSVG() {
        return `
          <svg viewBox="0 0 440 192" width="440" height="192">
            <!-- Archival Blind-Debossed Fine-Press Proof Plate -->
            <rect x="2" y="2" width="436" height="188" rx="5" fill="url(#pat-alabaster)" stroke="#c4b397" stroke-width="1.6"/>
            <rect x="9" y="9" width="422" height="174" rx="3" fill="none" stroke="#dfd4c0" stroke-width="1"/>
            <rect x="13" y="13" width="414" height="166" rx="2" fill="none" stroke="#ebe2d3" stroke-width="0.8"/>
            ${regCrossesSVG('#c79f4a')}
            <g font-family="Georgia, serif" font-size="13" fill="#b99242" text-anchor="middle" letter-spacing="0.8">
              <text x="74" y="33">1</text>
              <text x="170" y="33">2</text>
              <text x="270" y="33">3</text>
              <text x="366" y="33">4</text>
            </g>
            <!-- Delicate printmaker baseline/capline/x-height calibration hairlines -->
            <line x1="36" y1="58"  x2="406" y2="58"  stroke="#ded3bf" stroke-width="0.85" stroke-dasharray="3 4"/>
            <line x1="36" y1="106" x2="406" y2="106" stroke="#ded3bf" stroke-width="0.85" stroke-dasharray="3 4"/>
            <line x1="36" y1="154" x2="406" y2="154" stroke="#ded3bf" stroke-width="0.85" stroke-dasharray="3 4"/>
            <!-- Layer 1 (Prussian Blue Risograph Base — Sculpted Serif Printmaking Fragments, Unreadable Alone!) -->
            <g filter="url(#riso-ink)" fill="none" stroke="#20477d" stroke-linecap="square" stroke-linejoin="round">
              <!-- 1 (B): upper thick vertical spine + top serif + short mid crossbar -->
              <path d="M 52,58 L 52,106 L 78,106" stroke-width="12.5"/>
              <line x1="43" y1="58" x2="62" y2="58" stroke-width="4.5"/>
              <!-- 2 (F): lower vertical stem + sculpted bottom foot serif -->
              <path d="M 150,106 L 150,154" stroke-width="12.5"/>
              <line x1="141" y1="154" x2="164" y2="154" stroke-width="4.5"/>
              <!-- 3 (C): upper-left curved belly stroke -->
              <path d="M 244,106 C 244,78 256,64 274,60" stroke-width="13" stroke-linecap="round"/>
              <!-- 4 (E): middle horizontal crossbar + crisp serif finial -->
              <path d="M 344,106 L 382,106" stroke-width="10.5"/>
              <line x1="382" y1="98" x2="382" y2="114" stroke-width="4.2"/>
            </g>
          </svg>`;
      }

      function buildLevel6VellumSVG(variant) {
        const isA = variant === 'A';
        const ink = isA ? '#d9452c' : '#d9981e';
        const gradId = `l6-vellum-grad-${variant}`;
        const strokes = isA
          ? `
            <!-- Layer 2 (Persimmon Red Risograph Vellum A — Unreadable Alone!) -->
            <!-- 1 (B): lower spine + upper curved bowl + bottom-left serif -->
            <path d="M 52,106 L 52,154" stroke-width="12.5"/>
            <line x1="43" y1="154" x2="62" y2="154" stroke-width="4.5"/>
            <path d="M 52,58 L 76,58 C 102,58 102,106 78,106" stroke-width="11" stroke-linecap="round"/>
            <!-- 2 (F): top bar + graceful hanging top-right serif -->
            <path d="M 150,58 L 198,58" stroke-width="11"/>
            <line x1="198" y1="58" x2="198" y2="71" stroke-width="4.2"/>
            <!-- 3 (C): lower-left curved belly stroke -->
            <path d="M 244,106 C 244,134 256,148 274,152" stroke-width="13" stroke-linecap="round"/>
            <!-- 4 (E): lower vertical spine + bottom bar + upward serif -->
            <path d="M 344,106 L 344,154 L 394,154" stroke-width="11.5"/>
            <line x1="394" y1="154" x2="394" y2="141" stroke-width="4.2"/>
          `
          : `
            <!-- Layer 3 (Ochre Gold Risograph Vellum B — Unreadable Alone!) -->
            <!-- 1 (B): lower curved belly + bottom bar -->
            <path d="M 78,106 C 108,106 108,154 78,154 L 52,154" stroke-width="11.5" stroke-linecap="round"/>
            <!-- 2 (F): upper vertical spine + middle crossbar + finial -->
            <path d="M 150,58 L 150,106 L 188,106" stroke-width="11.5"/>
            <line x1="188" y1="99" x2="188" y2="113" stroke-width="4.2"/>
            <!-- 3 (C): upper & lower right calligraphic crescent tips -->
            <path d="M 274,60 C 285,58 293,64 298,75 M 274,152 C 285,154 293,148 298,137" stroke-width="10.5" stroke-linecap="round"/>
            <!-- 4 (E): upper vertical spine + top bar + downward serif -->
            <path d="M 344,106 L 344,58 L 392,58" stroke-width="11.5"/>
            <line x1="392" y1="58" x2="392" y2="70" stroke-width="4.2"/>
          `;
        return `
          <svg viewBox="0 0 440 192" width="440" height="192">
            <defs>
              <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.46"/>
                <stop offset="45%" stop-color="#faf6ec" stop-opacity="0.30"/>
                <stop offset="100%" stop-color="#f2ead9" stop-opacity="0.42"/>
              </linearGradient>
            </defs>
            <!-- Frosted Translucent Archival Cotton Vellum Tracing Sheet -->
            <rect x="2" y="2" width="436" height="188" rx="5" fill="url(#${gradId})" stroke="${ink}" stroke-opacity="0.52" stroke-width="1.5"/>
            <rect x="4" y="4" width="432" height="184" rx="4" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1"/>
            <!-- Soft translucent vellum diagonal sheen & curled corner catchlight -->
            <polygon points="8,3 88,3 3,88 3,8" fill="#ffffff" fill-opacity="0.36"/>
            <polygon points="437,154 437,187 404,187" fill="#ffffff" fill-opacity="0.28"/>
            ${regCrossesSVG(ink)}
            <g filter="url(#riso-ink)" fill="none" stroke="${ink}" stroke-linecap="square" stroke-linejoin="round" stroke-opacity="0.92" style="mix-blend-mode:multiply">
              ${strokes}
            </g>
          </svg>`;
      }

      return [{
        id: 6,
        code: '06',
        shortName: '硫酸纸套印',
        answer: 'BFCE',
        playable: true,
        hints: [
          '上方底版只印着普鲁士蓝色的残缺短笔；下方有两张歪斜的半透明硫酸描图纸（柿红版与琥珀金版），三张单独看都无法成字。',
          '将两张硫酸纸点击旋转 45° 转正，并拖拽对齐底版四角的烫金十字套准星 ⊕，三版油墨会叠加互补！',
          '蓝、红、金三层套印严丝合缝后，按 1 → 2 → 3 → 4 直读完整字母，密码为：B F C E。',
        ],
        envProps: [],
        staticObjects: [
          { id: 'l6-base', x: PX, y: PY, w: 440, h: 192, paperEdge: true, svg: buildLevel6BaseSVG() },
        ],
        interactiveObjects: [
          {
            id: 'l6-vellum-a',
            extraClass: 'is-vellum',
            w: 440, h: 192,
            initX: 298, initY: 408, initAngle: 315,
            snapX: 448, snapY: 208, targetAngle: 0,
            zBoost: 10,
            svg: buildLevel6VellumSVG('A'),
          },
          {
            id: 'l6-vellum-b',
            extraClass: 'is-vellum',
            w: 440, h: 192,
            initX: 598, initY: 406, initAngle: 45,
            snapX: 448, snapY: 208, targetAngle: 0,
            zBoost: 20,
            svg: buildLevel6VellumSVG('B'),
          },
        ],
      }];
    })(),

    // =========================================================================
    // LEVEL 07A (M2A GREYBOX): 午后棱镜引光 · 60fps 实时日光折射解谜 (Answer: F A D C)
    //   - ZERO broken letters & ZERO overlap with Levels 01-06 & 08!
    //   - 7x5 brass optical lattice with 14 complete crystal A-F medallions, 4 obsidian pillars,
    //     6 mirror pin-sockets, 1 sunlit emitter (0,0 -> East), and 1 final Sun-Gem receiver (6,4).
    //   - Drag 4 interchangeable brass mirrors into the unique unobstructed sockets & click 45° to bounce
    //     the live golden afternoon sunbeam into the Sun-Gem; the 4 crystals lit in ray travel order = F A D C!
    // =========================================================================
    ...(() => {
      const BOARD_X = 76;
      const BOARD_Y = 108;
      const OX = 66;
      const OY = 82;
      const CELL = 76;
      const COLS = 7;
      const ROWS = 5;

      function cellXY(c, r) {
        return [OX + c * CELL, OY + r * CELL];
      }

      const OBSTACLES = [
        [6, 0], [1, 1], [5, 2], [4, 3],
      ];
      const OBSTACLE_SET = new Set(OBSTACLES.map(([c, r]) => `${c},${r}`));

      // 6 brass pin-sockets (4 real solution nodes: S2, S3, S4, S5 + 2 tempting dead-end decoys: S1, S6)
      const SOCKETS = [
        { id: 's1', c: 1, r: 0 },
        { id: 's2', c: 4, r: 0 }, // Real M1: 45° (\) -> E to S
        { id: 's3', c: 4, r: 2 }, // Real M2: 135° (/) -> S to W
        { id: 's4', c: 1, r: 2 }, // Real M3: 135° (/) -> W to S
        { id: 's5', c: 1, r: 4 }, // Real M4: 45° (\) -> S to E -> Receiver (6,4)!
        { id: 's6', c: 5, r: 0 },
      ];
      const mirrorTrack = new Map();
      let wasReceiverLit = false;

      const SOCKET_SNAP_TARGETS = SOCKETS.map(s => {
        const [lx, ly] = cellXY(s.c, s.r);
        const sx = BOARD_X + lx;
        const sy = BOARD_Y + ly;
        return {
          x: sx,
          y: sy,
          targetAngle: 'any45',
          snapRadius: 34,
          // Prevent two mirrors from stacking on top of the exact same brass socket!
          isAvailable(selfId) {
            for (const [id, st] of mirrorTrack.entries()) {
              if (id === selfId) continue;
              if (Math.hypot(st.x - sx, st.y - sy) < 18) return false;
            }
            return true;
          },
        };
      });

      // 14 Complete Crystal Letter Medallions (4 on the unique solution beam = F -> A -> D -> C, plus 10 complete decoys!)
      const CRYSTALS = [
        { c: 2, r: 0, ch: 'F' }, // Real #1 (also lit on Frame 0 as instant wordless tutorial!)
        { c: 4, r: 1, ch: 'A' }, // Real #2
        { c: 2, r: 2, ch: 'D' }, // Real #3
        { c: 4, r: 4, ch: 'C' }, // Real #4
        // Complete Decoy Crystal Medallions (zero guessing without solving the real beam!)
        { c: 0, r: 1, ch: 'E' },
        { c: 2, r: 1, ch: 'C' },
        { c: 3, r: 1, ch: 'D' },
        { c: 5, r: 1, ch: 'B' },
        { c: 0, r: 2, ch: 'A' },
        { c: 6, r: 2, ch: 'F' },
        { c: 2, r: 3, ch: 'B' },
        { c: 5, r: 3, ch: 'D' },
        { c: 0, r: 4, ch: 'E' },
        { c: 6, r: 3, ch: 'A' },
      ];
      const CRYSTAL_MAP = new Map(CRYSTALS.map(item => [`${item.c},${item.r}`, item]));

      function buildLevel7BoardSVG() {
        // Whisper-delicate etched optical lattice hairlines + 19th-century concentric brass astronomical compass arcs!
        let gridLines = '';
        for (let c = 0; c < COLS; c++) {
          const x = OX + c * CELL;
          gridLines += `<line x1="${x}" y1="${OY - 22}" x2="${x}" y2="${OY + (ROWS - 1) * CELL + 22}" stroke="#d5c6ab" stroke-opacity="0.34" stroke-width="0.9"/>`;
        }
        for (let r = 0; r < ROWS; r++) {
          const y = OY + r * CELL;
          gridLines += `<line x1="${OX - 22}" y1="${y}" x2="${OX + (COLS - 1) * CELL + 22}" y2="${y}" stroke="#d5c6ab" stroke-opacity="0.34" stroke-width="0.9"/>`;
        }

        // 4 Sculpted Smoked-Walnut & Brushed-Brass-Capped Obsidian Optical Pillars
        const obstaclesSvg = OBSTACLES.map(([c, r]) => {
          const [x, y] = cellXY(c, r);
          return `
            <g transform="translate(${x}, ${y})">
              <!-- Grounded 35° top-left sunlight cast shadow -->
              <rect x="-18" y="-17" width="43" height="43" rx="6" fill="#2a1e12" fill-opacity="0.22"/>
              <!-- Beveled smoked-walnut wooden block body -->
              <rect x="-21" y="-21" width="42" height="42" rx="5.5" fill="url(#l7-walnut)" stroke="#241a12" stroke-width="1.4"/>
              <rect x="-18.5" y="-18.5" width="37" height="37" rx="4" fill="none" stroke="#856b52" stroke-opacity="0.45" stroke-width="1"/>
              <!-- Recessed satin-brass top finial cap -->
              <rect x="-12" y="-12" width="24" height="24" rx="3" fill="url(#l7-brass-v)" stroke="#6c501e" stroke-width="1.1"/>
              <circle cx="0" cy="0" r="5" fill="#463423" stroke="#d9bc7a" stroke-width="1"/>
            </g>`;
        }).join('');

        // 6 Machined Recessed Brushed-Brass Optical Mirror Sockets with 45° detent ticks
        const socketsSvg = SOCKETS.map(s => {
          const [x, y] = cellXY(s.c, s.r);
          let nTicks = '';
          for (let k = 0; k < 8; k++) {
            const rad = (k * 45) * Math.PI / 180;
            nTicks += `<line x1="${(18.5 * Math.sin(rad)).toFixed(1)}" y1="${(-18.5 * Math.cos(rad)).toFixed(1)}" x2="${(23.5 * Math.sin(rad)).toFixed(1)}" y2="${(-23.5 * Math.cos(rad)).toFixed(1)}" stroke="#b89143" stroke-opacity="0.65" stroke-width="1.15" stroke-linecap="round"/>`;
          }
          return `
            <g transform="translate(${x}, ${y})">
              <circle cx="0" cy="0" r="24" fill="#ece3d0" stroke="#c8a256" stroke-width="1.4"/>
              <circle cx="0" cy="0" r="18" fill="#e4d8c0" stroke="#b9944c" stroke-opacity="0.55" stroke-width="1"/>
              ${nTicks}
              <circle cx="0" cy="0" r="6.5" fill="url(#l7-brass-v)" stroke="#7b5c22" stroke-width="1"/>
              <circle cx="0" cy="0" r="2.2" fill="#4a3715"/>
            </g>`;
        }).join('');

        // 14 Frosted Beveled Optical Glass Crystal Letter Medallions (bloom warmly when struck by the sunbeam!)
        const crystalsSvg = CRYSTALS.map(item => {
          const [x, y] = cellXY(item.c, item.r);
          const key = `${item.c}-${item.r}`;
          return `
            <g id="l7-crystal-${key}" class="l7-crystal" transform="translate(${x}, ${y})">
              <circle class="l7-c-halo" cx="0" cy="0" r="30" fill="url(#l7-caustic)" fill-opacity="0"/>
              <!-- Soft optical glass shadow -->
              <circle cx="2" cy="3" r="22.5" fill="#3a2d1c" fill-opacity="0.14"/>
              <circle class="l7-c-body" cx="0" cy="0" r="22.5" fill="url(#l7-glass-off)" stroke="#c5b89d" stroke-width="1.4"/>
              <circle cx="0" cy="0" r="18.2" fill="none" stroke="#ffffff" stroke-opacity="0.68" stroke-width="1"/>
              <!-- Curved top-left beveled crystal specular arc -->
              <path d="M -14,-7 A 16,16 0 0,1 6,-15 A 14,14 0 0,0 -11,-4 Z" fill="#ffffff" fill-opacity="0.55"/>
              <g class="l7-c-glyph" opacity="0.54">
                ${renderArtGlyph(item.ch, { cx: 0, cy: 0.5, scale: 0.27, fill: '#4b4032' })}
              </g>
              <g id="l7-order-g-${key}" opacity="0">
                <circle cx="17.5" cy="-17.5" r="8.8" fill="url(#l7-brass-v)" stroke="#fff7df" stroke-width="1.3"/>
                <text id="l7-order-t-${key}" x="17.5" y="-14" text-anchor="middle" font-family="Georgia, serif" font-size="10.5" font-weight="700" fill="#3d2908"></text>
              </g>
            </g>`;
        }).join('');

        const [emX, emY] = cellXY(0, 0);
        const [rcX, rcY] = cellXY(6, 4);
        const cornerBolts = [[22, 22], [566, 22], [22, 446], [566, 446]].map(([bx, by]) => `
          <g transform="translate(${bx}, ${by})">
            <circle cx="1.2" cy="1.8" r="7.5" fill="#2c2010" fill-opacity="0.22"/>
            <circle cx="0" cy="0" r="7.5" fill="url(#l7-brass-v)" stroke="#7b5c22" stroke-width="1.1"/>
            <line x1="-4.5" y1="-2" x2="4.5" y2="2" stroke="#684c18" stroke-width="1.2" stroke-linecap="round"/>
          </g>`).join('');

        return `
          <svg id="l7-board-svg" viewBox="0 0 588 468" width="588" height="468">
            <defs>
              <filter id="l7-sun-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="5.5" result="blur"/>
                <feMerge>
                  <feMergeNode in="blur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
              <linearGradient id="l7-brass-v" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f2dda0"/>
                <stop offset="45%" stop-color="#cca556"/>
                <stop offset="100%" stop-color="#8b6928"/>
              </linearGradient>
              <linearGradient id="l7-walnut" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#5a4738"/>
                <stop offset="52%" stop-color="#3a2d22"/>
                <stop offset="100%" stop-color="#221912"/>
              </linearGradient>
              <radialGradient id="l7-glass-off" cx="35%" cy="32%" r="70%">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
                <stop offset="58%" stop-color="#efeae0" stop-opacity="0.92"/>
                <stop offset="100%" stop-color="#dcd3c1" stop-opacity="0.95"/>
              </radialGradient>
              <radialGradient id="l7-glass-on" cx="38%" cy="35%" r="68%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="45%" stop-color="#fff4cc"/>
                <stop offset="100%" stop-color="#f0cd74"/>
              </radialGradient>
              <radialGradient id="l7-caustic" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stop-color="#ffe58c" stop-opacity="0.88"/>
                <stop offset="55%" stop-color="#f2b22c" stop-opacity="0.38"/>
                <stop offset="100%" stop-color="#f2b22c" stop-opacity="0"/>
              </radialGradient>
              <radialGradient id="l7-gem-off" cx="38%" cy="34%" r="68%">
                <stop offset="0%" stop-color="#ebe3d2"/>
                <stop offset="62%" stop-color="#c4b392"/>
                <stop offset="100%" stop-color="#867353"/>
              </radialGradient>
              <radialGradient id="l7-gem-on" cx="38%" cy="34%" r="68%">
                <stop offset="0%" stop-color="#ffffff"/>
                <stop offset="32%" stop-color="#ffea96"/>
                <stop offset="74%" stop-color="#e89a16"/>
                <stop offset="100%" stop-color="#a85a06"/>
              </radialGradient>
            </defs>

            <!-- 19th-Century Brushed-Brass Trimmed Ivory Optical Experiment Cabinet Plate -->
            <rect x="2" y="2" width="584" height="464" rx="10" fill="url(#pat-alabaster)" stroke="#b89348" stroke-width="2.6"/>
            <rect x="7" y="7" width="574" height="454" rx="7" fill="none" stroke="#e4cb8c" stroke-width="1.1"/>
            <rect x="13" y="13" width="562" height="442" rx="5" fill="none" stroke="#d9ccb4" stroke-width="1"/>

            <!-- Delicate Etched Astronomical Optical Compass Arcs (Dieter Rams x Antique Optics!) -->
            <g fill="none" stroke="#c8a866" stroke-opacity="0.30" stroke-width="1">
              <circle cx="294" cy="234" r="196"/>
              <circle cx="294" cy="234" r="168" stroke-dasharray="3 5"/>
              <circle cx="294" cy="234" r="108"/>
              <line x1="294" y1="30"  x2="294" y2="438" stroke-opacity="0.18"/>
              <line x1="44"  y1="234" x2="544" y2="234" stroke-opacity="0.18"/>
            </g>

            ${gridLines}
            ${cornerBolts}
            ${socketsSvg}
            ${obstaclesSvg}

            <!-- Live 60fps Golden Afternoon Sunbeam Layer + Drifting Light Dust Motes + Mirror Star Flares -->
            <g pointer-events="none">
              <polyline id="l7-beam-halo"  points="" fill="none" stroke="#f5b832" stroke-opacity="0.36" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" filter="url(#l7-sun-glow)"/>
              <polyline id="l7-beam-mid"   points="" fill="none" stroke="#f2b22c" stroke-opacity="0.88" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline id="l7-beam-core"  points="" fill="none" stroke="#fffbe6" stroke-opacity="0.98" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
              <polyline id="l7-beam-motes" class="l7-beam-motes" points="" fill="none" stroke="#ffffff" stroke-opacity="0.85" stroke-width="3.2" stroke-linecap="round"/>
              <g id="l7-flares"></g>
            </g>

            <!-- Complete Frosted Optical Crystal Letter Medallions -->
            ${crystalsSvg}

            <!-- Top-Left Sculpted Brushed-Brass Solar Aperture Emitter (0, 0 -> firing East) -->
            <g transform="translate(${emX}, ${emY})">
              <circle cx="2" cy="3" r="25" fill="#2e200d" fill-opacity="0.22"/>
              <circle cx="0" cy="0" r="25" fill="url(#l7-brass-v)" stroke="#795a20" stroke-width="1.8"/>
              <circle cx="0" cy="0" r="18.5" fill="#f7e7b4" stroke="#b98e3c" stroke-width="1.3"/>
              <path d="M 16,-9.5 L 31,0 L 16,9.5 Z" fill="url(#l7-brass-v)" stroke="#75561c" stroke-width="1.2"/>
              <circle cx="0" cy="0" r="9.5" fill="url(#l7-gem-on)"/>
              <circle cx="-2.5" cy="-2.5" r="3" fill="#ffffff" fill-opacity="0.85"/>
            </g>

            <!-- Bottom-Right Target Faceted Sun-Gem Receiver (6, 4) -->
            <g id="l7-receiver" transform="translate(${rcX}, ${rcY})">
              <circle id="l7-rc-halo" cx="0" cy="0" r="40" fill="url(#l7-caustic)" fill-opacity="0"/>
              <circle cx="2" cy="3" r="26.5" fill="#2e200d" fill-opacity="0.22"/>
              <circle cx="0" cy="0" r="26.5" fill="url(#l7-brass-v)" stroke="#795a20" stroke-width="1.8"/>
              <circle cx="0" cy="0" r="21" fill="#5e4519" fill-opacity="0.4"/>
              <circle id="l7-rc-gem" cx="0" cy="0" r="18.5" fill="url(#l7-gem-off)" stroke="#8d6d2e" stroke-width="1.3"/>
              <path d="M 0,-12 Q 2.2,-2.2 12,0 Q 2.2,2.2 0,12 Q -2.2,2.2 -12,0 Q -2.2,-2.2 0,-12 Z" fill="#fffdf4" fill-opacity="0.88"/>
              <circle cx="-5.5" cy="-5.5" r="3.2" fill="#ffffff" fill-opacity="0.58"/>
            </g>
          </svg>`;
      }

      // Sculpted Circular Brushed-Brass Optical Swivel Mirror (64x64, blade horizontal at angle=0°)
      function buildLevel7MirrorSVG() {
        return `
          <svg viewBox="0 0 64 64" width="64" height="64">
            <defs>
              <linearGradient id="l7-m-brass" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f5e3ad"/>
                <stop offset="48%" stop-color="#cca352"/>
                <stop offset="100%" stop-color="#7c5b20"/>
              </linearGradient>
              <linearGradient id="l7-m-glass" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#d4e6ec"/>
                <stop offset="35%" stop-color="#ffffff"/>
                <stop offset="68%" stop-color="#e3f1f5"/>
                <stop offset="100%" stop-color="#bfd7e0"/>
              </linearGradient>
            </defs>
            <!-- Translucent optical reticle bezel ring -->
            <circle cx="32" cy="32" r="26.5" fill="#fbf6ea" fill-opacity="0.22" stroke="url(#l7-m-brass)" stroke-width="3.2"/>
            <circle cx="32" cy="32" r="23.2" fill="none" stroke="#fff6db" stroke-opacity="0.68" stroke-width="0.9"/>
            <!-- Sculpted double-sided optical mirror housing & cool beveled silver glass blade (0° horizontal) -->
            <rect x="6.5" y="26.5" width="51" height="11" rx="5.5" fill="url(#l7-m-brass)" stroke="#5c4214" stroke-width="1.2"/>
            <rect x="8.5" y="28.6" width="47" height="6.8" rx="3.4" fill="url(#l7-m-glass)"/>
            <line x1="10.5" y1="31.5" x2="53.5" y2="31.5" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>
            <!-- Machined brass center pivot screw & twin end caps -->
            <circle cx="32" cy="32" r="5" fill="url(#l7-m-brass)" stroke="#5c4214" stroke-width="1.2"/>
            <circle cx="32" cy="32" r="1.8" fill="#fff6da"/>
            <circle cx="9.5" cy="32" r="2.7" fill="#dfba68" stroke="#614515" stroke-width="1"/>
            <circle cx="54.5" cy="32" r="2.7" fill="#dfba68" stroke="#614515" stroke-width="1"/>
          </svg>`;
      }

      function updateLevel7Ray() {
        const haloEl = document.getElementById('l7-beam-halo');
        const midEl = document.getElementById('l7-beam-mid');
        const coreEl = document.getElementById('l7-beam-core');
        const motesEl = document.getElementById('l7-beam-motes');
        const flaresEl = document.getElementById('l7-flares');
        if (!haloEl || !midEl || !coreEl) return;

        // Map seated mirrors to their socket (c, r)
        const activeMirrors = new Map();
        for (const st of mirrorTrack.values()) {
          for (const s of SOCKETS) {
            const [lx, ly] = cellXY(s.c, s.r);
            const sx = BOARD_X + lx;
            const sy = BOARD_Y + ly;
            if (Math.hypot(st.x - sx, st.y - sy) <= 24) {
              const norm = (((Math.round(st.logicalAngle / 45) * 45) % 180) + 180) % 180;
              activeMirrors.set(`${s.c},${s.r}`, norm);
              break;
            }
          }
        }

        const dirVec = {
          0:   [1, 0],
          90:  [0, 1],
          180: [-1, 0],
          270: [0, -1],
        };

        let c = 0;
        let r = 0;
        let dir = 0; // Starts shooting East from Emitter (0, 0)
        const pts = [cellXY(0, 0)];
        const bouncePts = [];
        const litOrder = [];
        const litSet = new Set();
        let receiverHit = false;

        for (let step = 0; step < 36; step++) {
          const [dc, dr] = dirVec[dir];
          const nc = c + dc;
          const nr = r + dr;

          if (nc < 0 || nc >= COLS || nr < 0 || nr >= ROWS) {
            const [cx, cy] = cellXY(c, r);
            pts.push([cx + dc * 44, cy + dr * 44]);
            break;
          }

          if (OBSTACLE_SET.has(`${nc},${nr}`)) {
            const [ox, oy] = cellXY(nc, nr);
            pts.push([ox - dc * 22, oy - dr * 22]);
            break;
          }

          c = nc;
          r = nr;
          const key = `${c},${r}`;
          pts.push(cellXY(c, r));

          if (c === 6 && r === 4) {
            receiverHit = true;
            break;
          }

          if (CRYSTAL_MAP.has(key) && !litSet.has(key)) {
            litSet.add(key);
            litOrder.push(key);
          }

          if (activeMirrors.has(key)) {
            const theta = activeMirrors.get(key);
            if ((dir % 180) === theta) {
              break;
            }
            const nextDir = ((2 * theta - dir) % 360 + 360) % 360;
            if (!(nextDir in dirVec)) break;
            bouncePts.push(cellXY(c, r));
            dir = nextDir;
          }
        }

        const polyStr = pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
        haloEl.setAttribute('points', polyStr);
        midEl.setAttribute('points', polyStr);
        coreEl.setAttribute('points', polyStr);
        if (motesEl) motesEl.setAttribute('points', polyStr);

        // Render delicate golden 4-point specular star-flares at every live mirror reflection point!
        if (flaresEl) {
          flaresEl.innerHTML = bouncePts.map(([fx, fy]) => `
            <g transform="translate(${fx.toFixed(1)}, ${fy.toFixed(1)})">
              <circle cx="0" cy="0" r="11" fill="url(#l7-caustic)" fill-opacity="0.72"/>
              <path d="M 0,-12 Q 1.6,-1.6 12,0 Q 1.6,1.6 0,12 Q -1.6,1.6 -12,0 Q -1.6,-1.6 0,-12 Z" fill="#fffdf0" fill-opacity="0.92"/>
            </g>`).join('');
        }

        // Update all 14 crystal medallions' glow & dynamic beam-order badges
        CRYSTALS.forEach(item => {
          const mapKey = `${item.c},${item.r}`;
          const domKey = `${item.c}-${item.r}`;
          const grp = document.getElementById(`l7-crystal-${domKey}`);
          const ordG = document.getElementById(`l7-order-g-${domKey}`);
          const ordT = document.getElementById(`l7-order-t-${domKey}`);
          if (!grp) return;
          const idx = litOrder.indexOf(mapKey);
          const isLit = idx !== -1;
          const halo = grp.querySelector('.l7-c-halo');
          const body = grp.querySelector('.l7-c-body');
          const glyph = grp.querySelector('.l7-c-glyph');
          if (halo) halo.setAttribute('fill-opacity', isLit ? '0.82' : '0');
          if (body) {
            body.setAttribute('fill', isLit ? 'url(#l7-glass-on)' : 'url(#l7-glass-off)');
            body.setAttribute('stroke', isLit ? '#d9981e' : '#c5b89d');
            body.setAttribute('stroke-width', isLit ? '2.2' : '1.4');
          }
          if (glyph) glyph.setAttribute('opacity', isLit ? '1' : '0.46');
          if (ordG && ordT) {
            ordG.setAttribute('opacity', isLit ? '1' : '0');
            ordT.textContent = isLit ? String(idx + 1) : '';
          }
        });

        // Update Receiver Sun-Gem ignition!
        const rcHalo = document.getElementById('l7-rc-halo');
        const rcGem = document.getElementById('l7-rc-gem');
        if (rcHalo && rcGem) {
          rcHalo.setAttribute('fill-opacity', receiverHit ? '0.95' : '0');
          rcGem.setAttribute('fill', receiverHit ? 'url(#l7-gem-on)' : 'url(#l7-gem-off)');
        }
        if (receiverHit && !wasReceiverLit && window.CurioAudio) {
          if (window.CurioAudio.playSunGemIgnite) {
            window.CurioAudio.playSunGemIgnite();
          } else {
            window.CurioAudio.playSnap();
          }
        }
        wasReceiverLit = receiverHit;
      }

      function syncLevel7Mirror(cfg, state) {
        mirrorTrack.set(cfg.id, state);
        updateLevel7Ray();
      }

      function mountLevel7(pieces) {
        mirrorTrack.clear();
        wasReceiverLit = false;
        pieces.forEach(p => mirrorTrack.set(p.cfg.id, {
          x: p.state.x,
          y: p.state.y,
          logicalAngle: p.state.angle,
        }));
        updateLevel7Ray();
      }

      return [{
        id: 7,
        code: '07',
        shortName: '午后棱镜引光',
        answer: 'FADC',
        playable: true,
        onPieceTransform: syncLevel7Mirror,
        onLevelMount: mountLevel7,
        hints: [
          '开局右上角轴孔里已经插着 1 枚黄铜反光镜（将午后金光折向「B」后被黑柱挡住）；把它和右侧另外 3 枚通用黄铜反光镜拖进盘面正确轴孔并点击旋转 45°。',
          '绕开 4 根黑色遮挡柱，将 4 枚镜子放入 4 个正确轴孔并调成 45°（\\）或 135°（/），让唯一通路的金色光线成功点亮右下角聚光宝石！',
          '光路连通点亮右下角宝石后，沿着金光依次穿透并点亮的 4 枚水晶字母（1 → 2 → 3 → 4）即为密码：F A D C。',
        ],
        envProps: [],
        staticObjects: [
          { id: 'l7-board', x: BOARD_X, y: BOARD_Y, w: 588, h: 468, paperEdge: true, svg: buildLevel7BoardSVG() },
        ],
        interactiveObjects: [
          // Mirror 1 starts pre-seated in decoy socket S6 (5, 0) at 45° (\) as instant zero-word optical tutorial!
          { id: 'l7-mirror-1', initX: BOARD_X + OX + 5 * CELL, initY: BOARD_Y + OY, initAngle: 45, initSnapped: true },
          { id: 'l7-mirror-2', initX: 754, initY: 286, initAngle: 90 },
          { id: 'l7-mirror-3', initX: 754, initY: 386, initAngle: 0 },
          { id: 'l7-mirror-4', initX: 754, initY: 486, initAngle: 90 },
        ].map(m => ({
          id: m.id,
          extraClass: 'is-circular is-mirror',
          soundProfile: 'mirror',
          w: 64, h: 64,
          initX: m.initX, initY: m.initY, initAngle: m.initAngle,
          initSnapped: Boolean(m.initSnapped),
          snapTargets: SOCKET_SNAP_TARGETS,
          zBoost: 30,
          svg: buildLevel7MirrorSVG(),
        })),
      }];
    })(),

    // =========================================================================
    // LEVEL 08 (M2B FINAL): 六象星盘终章 · 固定 60° 单窗蓝盘 × 同色青蓝 E 跨象限陷阱 (Answer: C A E B)
    //   - Enlarged 520x520 circular wildstyle graffiti astrolabe + 552x552 PINNED 60° Prussian-blue dial!
    //   - 6 spokes at 30°, 90°, 150°, 210°, 270°, 330° (60° x 6 sectors; click dial -> rotate +60°, cannot drag!)
    //   - Sector 1 (330°–30°):   Cyan   '1' + 'C'
    //   - Sector 2 (30°–90°):    Cyan   '3' + upper/stem 'F' flush on horizontal 90° spoke (FALSE-F TRAP!)
    //   - Sector 3 (90°–150°):   SAME CYAN/BLUE bottom L-corner+bar '└────' flush beneath 90° spoke (NO duplicate '3'!)
    //                            => With Red+Yellow lenses stacked, clicking the pinned dial +60° from Sector 2 -> 3
    //                               instantly reveals the matching blue bottom bar -> F + └──── = E!
    //   - Sector 4 (150°–210°):  Yellow '2' + 'A'
    //   - Sector 5 (210°–270°):  Empty wildstyle constellation decoy (dial starts here at 240°!)
    //   - Sector 6 (270°–330°):  Red    '4' + 'B'
    // =========================================================================
    ...(() => {
      const L8_SIZE = 480;
      const L8_HALF = L8_SIZE / 2; // 240
      const L8_X = 28;
      const L8_Y = 98;
      const L8_CX = L8_X + L8_HALF; // 268
      const L8_CY = L8_Y + L8_HALF; // 338
      const L8_ERASE_R = 198; // Strictly > 194.8 scaled graffiti outer radius -> 100% edge-to-edge erasure & 11-27px clear of parked lenses!

      // Concentric stepped circular jewel lenses (404/412/420px) -> leave 42px+ of 512px blue dial outer rim always clickable!
      const L8_LENS_SPEC = {
        cyan:   { r: 198, size: 404 },
        red:    { r: 202, size: 412 },
        yellow: { r: 206, size: 420 },
      };

      // Annular pie-wedge path helper around (cx, cy) — supports arbitrary arc span (e.g., 60° or 180°)
      function wedgePath(cx, cy, rIn, rOut, degStart, degEnd) {
        const a0 = (degStart * Math.PI) / 180;
        const a1 = (degEnd * Math.PI) / 180;
        const largeArc = Math.abs(degEnd - degStart) > 180 ? 1 : 0;
        const x0Out = (cx + rOut * Math.sin(a0)).toFixed(2);
        const y0Out = (cy - rOut * Math.cos(a0)).toFixed(2);
        const x1Out = (cx + rOut * Math.sin(a1)).toFixed(2);
        const y1Out = (cy - rOut * Math.cos(a1)).toFixed(2);
        const x1In = (cx + rIn * Math.sin(a1)).toFixed(2);
        const y1In = (cy - rIn * Math.cos(a1)).toFixed(2);
        const x0In = (cx + rIn * Math.sin(a0)).toFixed(2);
        const y0In = (cy - rIn * Math.cos(a0)).toFixed(2);
        return `M ${x0Out},${y0Out} A ${rOut},${rOut} 0 ${largeArc},1 ${x1Out},${y1Out} L ${x1In},${y1In} A ${rIn},${rIn} 0 ${largeArc},0 ${x0In},${y0In} Z`;
      }

      // Genuine Banana3 3-Color 6-Sector (60°) Circular Wildstyle Aerosol Graffiti Astrolabe (480x480, 2x Retina 1040px PNGs!)
      function buildLevel8AstrolabeSVG() {
        // 6 radial spokes at exact 30°, 90°, 150°, 210°, 270°, 330° (horizontal 90° spoke = y: 240!)
        let spokes = '';
        for (let k = 0; k < 6; k++) {
          const ang = (k * 60 + 30) * Math.PI / 180;
          const x2 = (L8_HALF + 218 * Math.sin(ang)).toFixed(1);
          const y2 = (L8_HALF - 218 * Math.cos(ang)).toFixed(1);
          spokes += `<line x1="${L8_HALF}" y1="${L8_HALF}" x2="${x2}" y2="${y2}" stroke="#cbb892" stroke-opacity="0.78" stroke-width="1.1"/>`;
        }
        // 72 fine astronomical outer degree hairlines along the brass astrolabe ring
        let degTicks = '';
        for (let d = 0; d < 72; d++) {
          const rad = (d * 5) * Math.PI / 180;
          const major = d % 12 === 6; // aligns with 30°, 90°, 150°, 210°, 270°, 330°
          const rIn = major ? 207 : 212;
          const x1 = (L8_HALF + rIn * Math.sin(rad)).toFixed(1);
          const y1 = (L8_HALF - rIn * Math.cos(rad)).toFixed(1);
          const x2 = (L8_HALF + 220 * Math.sin(rad)).toFixed(1);
          const y2 = (L8_HALF - 220 * Math.cos(rad)).toFixed(1);
          degTicks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#c7a359" stroke-opacity="${major ? 0.78 : 0.34}" stroke-width="${major ? 1.3 : 0.7}"/>`;
        }

        // Exact 60°-sector interleave clips (ZERO rectangular seams, ZERO 3-way multiply burnout!)
        const cyanOwnerD = wedgePath(L8_HALF, L8_HALF, 22, 209, -30, 150); // Sectors 1, 2, 3 (330°..150°)
        const redOwnerD  = wedgePath(L8_HALF, L8_HALF, 22, 209, 270, 330); // Sector 6 (270°..330°)

        return `
          <svg id="l8-astrolabe-svg" viewBox="0 0 ${L8_SIZE} ${L8_SIZE}" width="${L8_SIZE}" height="${L8_SIZE}">
            <defs>
              <mask id="l8-mask-red" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" fill="white"/>
                <circle id="l8-eraser-circle-red" cx="-999" cy="-999" r="${L8_ERASE_R}" fill="black"/>
              </mask>
              <mask id="l8-mask-cyan" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" fill="white"/>
                <circle id="l8-eraser-circle-cyan" cx="-999" cy="-999" r="${L8_ERASE_R}" fill="black"/>
              </mask>
              <mask id="l8-mask-yellow" maskUnits="userSpaceOnUse">
                <rect x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" fill="white"/>
                <circle id="l8-eraser-circle-yellow" cx="-999" cy="-999" r="${L8_ERASE_R}" fill="black"/>
              </mask>
              <clipPath id="l8-clip-cyan-owner"><path d="${cyanOwnerD}"/></clipPath>
              <clipPath id="l8-clip-red-owner"><path d="${redOwnerD}"/></clipPath>
            </defs>

            <!-- Enlarged Archival Museum Circular Star-Chart Astrolabe Base Plate (Zero external numbers!) -->
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="229" fill="url(#pat-alabaster)" stroke="#bfa87e" stroke-width="1.8"/>
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="220" fill="none" stroke="#d1b578" stroke-width="1.2"/>
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="207" fill="none" stroke="#e2d5bd" stroke-width="0.9"/>
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="54"  fill="none" stroke="#d8c8a8" stroke-width="1"/>
            ${degTicks}
            ${spokes}

            <!-- 3-Layer Authentic Banana3 60°-Sector Wildstyle Graffiti (Balanced Radial-Wedge Interleaving) -->
            <g>
              <g mask="url(#l8-mask-yellow)" opacity="0.96">
                <image href="assets/l8_graffiti_yellow.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
              <g mask="url(#l8-mask-cyan)" opacity="0.96">
                <image href="assets/l8_graffiti_cyan.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
              <!-- Yellow wildstyle strokes cross OVER Cyan 1:C & 3:E inside 330°..150° -->
              <g mask="url(#l8-mask-yellow)" clip-path="url(#l8-clip-cyan-owner)" opacity="0.80">
                <image href="assets/l8_graffiti_yellow.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
              <g mask="url(#l8-mask-red)" opacity="0.96">
                <image href="assets/l8_graffiti_red.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
              <!-- Yellow & Cyan wildstyle strokes cross OVER Red 4:B inside 270°..330° -->
              <g mask="url(#l8-mask-yellow)" clip-path="url(#l8-clip-red-owner)" opacity="0.72">
                <image href="assets/l8_graffiti_yellow.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
              <g mask="url(#l8-mask-cyan)" clip-path="url(#l8-clip-red-owner)" opacity="0.90">
                <image href="assets/l8_graffiti_cyan.png?v=6" x="0" y="0" width="${L8_SIZE}" height="${L8_SIZE}" preserveAspectRatio="none"/>
              </g>
            </g>

            <!-- Center Brushed-Brass Astrolabe Compass Pivot Axle -->
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="18" fill="#f3ebd8" stroke="#c39c4e" stroke-width="2"/>
            <circle cx="${L8_HALF}" cy="${L8_HALF}" r="12" fill="none" stroke="#dfd0b2" stroke-width="0.9"/>
            <path d="M ${L8_HALF},${L8_HALF - 10} Q ${L8_HALF + 1.5},${L8_HALF - 1.5} ${L8_HALF + 10},${L8_HALF} Q ${L8_HALF + 1.5},${L8_HALF + 1.5} ${L8_HALF},${L8_HALF + 10} Q ${L8_HALF - 1.5},${L8_HALF + 1.5} ${L8_HALF - 10},${L8_HALF} Q ${L8_HALF - 1.5},${L8_HALF - 1.5} ${L8_HALF},${L8_HALF - 10} Z" fill="#cca144"/>
          </svg>`;
      }

      function buildLevel8BlueDialSVG() {
        // 512 x 512 Enlarged Museum-Grade PINNED Prussian-Blue Astrolabe Dial with SINGLE 60° Pie-Wedge Window (-29.5°..+29.5°)!
        // At 0°: 330°..30° (1:C); 60°: 30°..90° (3:F); 120°: 90°..150° (Cyan └────!); 180°: 150°..210° (2:A); 240°: empty; 300°: 270°..330° (4:B)
        const DS = 512;
        const DC = DS / 2; // 256
        const winD = wedgePath(DC, DC, 54, 205, -29.5, 29.5);
        const outerGoldD = wedgePath(DC, DC, 49, 210, -30.3, 30.3);
        let fineTicks = '';
        for (let d = 0; d < 72; d++) {
          const rad = (d * 5) * Math.PI / 180;
          const major = d % 12 === 0; // 6 crisp 60° detent markers!
          const r1 = major ? 224 : 232;
          const r2 = major ? 243 : 240;
          const x1 = (DC + r1 * Math.sin(rad)).toFixed(1);
          const y1 = (DC - r1 * Math.cos(rad)).toFixed(1);
          const x2 = (DC + r2 * Math.sin(rad)).toFixed(1);
          const y2 = (DC - r2 * Math.cos(rad)).toFixed(1);
          fineTicks += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e8ca80" stroke-opacity="${major ? 0.90 : 0.36}" stroke-width="${major ? 2.1 : 0.9}" stroke-linecap="round"/>`;
        }
        // 6 subtle brass grip rivets along the exposed 42px outer bezel (always clickable even when 2 lenses are stacked!)
        let gripRivets = '';
        for (let k = 0; k < 6; k++) {
          const rad = (k * 60 + 30) * Math.PI / 180;
          const rx = (DC + 233 * Math.sin(rad)).toFixed(1);
          const ry = (DC - 233 * Math.cos(rad)).toFixed(1);
          gripRivets += `<circle cx="${rx}" cy="${ry}" r="4.2" fill="#e5c576" stroke="#6f521a" stroke-width="1"/>`;
        }

        return `
          <svg viewBox="0 0 ${DS} ${DS}" width="${DS}" height="${DS}">
            <defs>
              <mask id="l8-dial-mask">
                <rect width="${DS}" height="${DS}" fill="white"/>
                <path d="${winD}" fill="black"/>
                <circle cx="${DC}" cy="${DC}" r="18" fill="black"/>
              </mask>
              <clipPath id="l8-wedge-clip">
                <path d="${winD}"/>
              </clipPath>
            </defs>

            <!-- Handmade 2mm Deckled Prussian-Blue Cotton-Rag 60° Astrolabe Disc -->
            <g mask="url(#l8-dial-mask)" filter="url(#deckled-edge)">
              <circle cx="${DC}" cy="${DC}" r="248" fill="url(#pat-prussian)" stroke="#3b639a" stroke-width="1.6"/>
              <circle cx="${DC}" cy="${DC}" r="172" fill="none" stroke="#d9b76a" stroke-opacity="0.22" stroke-width="1"/>
              <circle cx="${DC}" cy="${DC}" r="116" fill="none" stroke="#d9b76a" stroke-opacity="0.20" stroke-width="0.9" stroke-dasharray="3 5"/>
            </g>

            <!-- Exposed 42px Brushed-Brass & Prussian Grip Bezel + 60° Detent Notches -->
            <circle cx="${DC}" cy="${DC}" r="244" fill="none" stroke="#cfa958" stroke-opacity="0.78" stroke-width="1.6"/>
            <circle cx="${DC}" cy="${DC}" r="218" fill="none" stroke="#d5b162" stroke-opacity="0.52" stroke-width="1.1"/>
            ${fineTicks}
            ${gripRivets}
            <!-- Machined Brass Center Axle Collar (Visually communicates PINNED / ROTATE-ONLY pivot!) -->
            <circle cx="${DC}" cy="${DC}" r="20" fill="none" stroke="#e4c476" stroke-width="2.5"/>
            <circle cx="${DC}" cy="${DC}" r="25" fill="none" stroke="#cfa958" stroke-opacity="0.58" stroke-width="1"/>
            <!-- Gold Pointer Diamond centered at 12 o'clock above the 60° wedge aperture -->
            <polygon points="${DC},13 ${DC + 7.5},24 ${DC},33 ${DC - 7.5},24" fill="#f5de9a" stroke="#7d5d21" stroke-width="1"/>

            <!-- True 2mm Cardstock Inner Wall Bevel Shadow + Double Gold-Foil Arc Frame -->
            <g clip-path="url(#l8-wedge-clip)">
              <path d="${winD}" fill="none" stroke="#0c1a30" stroke-opacity="0.48" stroke-width="9.5" transform="translate(2.5, 3)"/>
              <path d="${winD}" fill="none" stroke="#10213d" stroke-opacity="0.24" stroke-width="15" transform="translate(4.5, 5.5)"/>
              <path d="${winD}" fill="none" stroke="#5b84bd" stroke-opacity="0.32" stroke-width="1.8" transform="translate(-1.2, -1.2)"/>
            </g>
            <path d="${outerGoldD}" fill="none" stroke="#cfa958" stroke-opacity="0.72" stroke-width="1.15"/>
            <path d="${winD}"       fill="none" stroke="#e4c578" stroke-opacity="0.95" stroke-width="2.1"/>
          </svg>`;
      }

      function buildLevel8JewelLensSVG(color) {
        const pal = {
          red:    { base: '#e14428', hi: '#ff967d', lo: '#99210e', sheen: '#fff2ec', beadAng: -30 },
          cyan:   { base: '#12a4bc', hi: '#7ce7f5', lo: '#096272', sheen: '#ebfcff', beadAng: 90 },
          yellow: { base: '#e8a418', hi: '#ffe07d', lo: '#966208', sheen: '#fffceb', beadAng: 210 },
        }[color];
        const { r, size } = L8_LENS_SPEC[color];
        const c = size / 2;
        const gid = `l8-lens-grad-${color}`;
        const brad = (pal.beadAng * Math.PI) / 180;
        const bx = (c + (r - 12) * Math.sin(brad)).toFixed(1);
        const by = (c - (r - 12) * Math.cos(brad)).toFixed(1);
        return `
          <svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">
            <defs>
              <linearGradient id="${gid}" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="${pal.hi}" stop-opacity="0.36"/>
                <stop offset="50%" stop-color="${pal.base}" stop-opacity="0.30"/>
                <stop offset="100%" stop-color="${pal.lo}" stop-opacity="0.40"/>
              </linearGradient>
            </defs>
            <circle class="acetate-fill" cx="${c}" cy="${c}" r="${r}" fill="url(#${gid})"/>
            <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${pal.lo}" stroke-opacity="0.84" stroke-width="2.6"/>
            <circle cx="${c}" cy="${c}" r="${r - 4}" fill="none" stroke="${pal.hi}" stroke-opacity="0.72" stroke-width="1.4"/>
            <path d="M ${c - r * 0.72},${c - r * 0.54} A ${r * 0.88},${r * 0.88} 0 0,1 ${c - r * 0.08},${c - r * 0.88} A ${r * 0.82},${r * 0.82} 0 0,0 ${c - r * 0.65},${c - r * 0.45} Z" fill="${pal.sheen}" fill-opacity="0.36"/>
            <circle cx="${bx}" cy="${by}" r="5.5" fill="#fbf7ee" fill-opacity="0.82" stroke="${pal.lo}" stroke-width="1.5"/>
          </svg>`;
      }

      function syncLevel8Eraser(cfg, state) {
        if (!cfg.eraseColor) return;
        const circleEl = document.getElementById(`l8-eraser-circle-${cfg.eraseColor}`);
        if (!circleEl) return;
        const localCx = state.x - L8_X;
        const localCy = state.y - L8_Y;
        circleEl.setAttribute('cx', localCx.toFixed(2));
        circleEl.setAttribute('cy', localCy.toFixed(2));
      }

      return [{
        id: 8,
        code: '08',
        shortName: '六象星盘终章',
        answer: 'CAEB',
        playable: true,
        onPieceTransform: syncLevel8Eraser,
        hints: [
          '普鲁士蓝 60° 单扇窗星盘固定在中心轴上不可拖离，轻点蓝盘外缘每次顺时针旋转 60°（共 6 个方向）；把右侧红、青、黄三张圆形消色镜片两两叠放至星盘中心，依次扫出隐藏在同色涂鸦中的字母与序号 1~4。',
          '小心跨扇区假解陷阱！叠放红+黄消色镜片留出纯青/蓝色时，在右上扇区（30°–90°）会看到非常逼真的「3: F」——别停手，再轻点一次蓝盘外缘顺时针转 60° 到右下扇区（90°–150°），紧贴水平 90° 分界线正下方藏着同一抹青蓝色的底横折脚「└────」！',
          '原来星盘分界线把同一个青蓝色字母「E」横切在了相邻两扇区（F + └──── = E）！整理全部 4 位隐墨序号：1(青)=C、2(黄)=A、3(青·跨两区)=E、4(红)=B，终极密码为：C A E B。',
        ],
        envProps: [],
        staticObjects: [
          { id: 'l8-astrolabe', x: L8_X, y: L8_Y, w: L8_SIZE, h: L8_SIZE, paperEdge: true, svg: buildLevel8AstrolabeSVG() },
        ],
        interactiveObjects: [
          {
            id: 'l8-dial',
            extraClass: 'is-circular',
            draggable: false,
            rotateStep: 60,
            w: 512, h: 512,
            initX: L8_CX, initY: L8_CY, initAngle: 240,
            initSnapped: true,
            zBoost: 0,
            svg: buildLevel8BlueDialSVG(),
          },
          {
            id: 'l8-lens-cyan',
            eraseColor: 'cyan',
            extraClass: 'eraser-cyan is-circular',
            w: L8_LENS_SPEC.cyan.size, h: L8_LENS_SPEC.cyan.size,
            initX: 688, initY: 452, initAngle: 315,
            snapX: L8_CX, snapY: L8_CY, snapRadius: 48,
            targetAngle: 'any45',
            zBoost: 38,
            svg: buildLevel8JewelLensSVG('cyan'),
          },
          {
            id: 'l8-lens-red',
            eraseColor: 'red',
            extraClass: 'eraser-red is-circular',
            w: L8_LENS_SPEC.red.size, h: L8_LENS_SPEC.red.size,
            initX: 684, initY: 338, initAngle: 45,
            snapX: L8_CX, snapY: L8_CY, snapRadius: 48,
            targetAngle: 'any45',
            zBoost: 40,
            svg: buildLevel8JewelLensSVG('red'),
          },
          {
            id: 'l8-lens-yellow',
            eraseColor: 'yellow',
            extraClass: 'eraser-yellow is-circular',
            w: L8_LENS_SPEC.yellow.size, h: L8_LENS_SPEC.yellow.size,
            initX: 680, initY: 224, initAngle: 135,
            snapX: L8_CX, snapY: L8_CY, snapRadius: 48,
            targetAngle: 'any45',
            zBoost: 42,
            svg: buildLevel8JewelLensSVG('yellow'),
          },
        ],
      }];
    })(),
  ];

  return { LEVELS };
})();
