/* Unit 9 Interactive Labs — Lessons 9.1 through 9.6 (Data, Bits, Compression, Metadata, Datasets, Bias) */
(function () {
  'use strict';

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        if (k === 'className') node.className = attrs[k];
        else if (k === 'text') node.textContent = attrs[k];
        else if (k === 'html') node.innerHTML = attrs[k];
        else if (k.startsWith('on') && typeof attrs[k] === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else {
          node.setAttribute(k, attrs[k]);
        }
      }
    }
    if (children) {
      for (const c of children) {
        if (c == null) continue;
        node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
      }
    }
    return node;
  }

  function makeShell(host, kicker, title, tabSpecs) {
    host.innerHTML = '';
    const head = el('div', { className: 'u9-head' });
    const titleWrap = el('div', { className: 'u9-title-wrap' }, [
      el('span', { className: 'u9-kicker', text: kicker }),
      el('h3', { className: 'u9-title', text: title }),
    ]);
    const tabsEl = el('div', { className: 'u9-tabs' });
    const body = el('div', { className: 'u9-body' });
    head.appendChild(titleWrap);
    if (tabSpecs && tabSpecs.length) head.appendChild(tabsEl);
    host.appendChild(head);
    host.appendChild(body);
    return { tabsEl, body };
  }

  /* =========================================================================
   * 9.1 — Binary Arcade & Overflow Odometer
   * ========================================================================= */
  function mountBinary(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.1', 'Binary Bit-Flipper & Overflow Breaker', [1, 2]);
    let tab = 'arcade';
    let bits = [0, 0, 0, 0, 1, 1, 0, 1]; // 13
    let width = 8;
    let target = 42;
    let streak = 0;
    let best = 0;
    let signedMode = false;
    let odoVal = 253;
    let odoBits = 8;
    let overflowAlert = '';

    function valueOfBits() {
      const start = 8 - width;
      let sum = 0;
      for (let i = start; i < 8; i++) sum = sum * 2 + bits[i];
      return sum;
    }

    function newTarget() {
      const max = (1 << width) - 1;
      let next = Math.floor(Math.random() * max) + 1;
      if (next === target) next = (next % max) + 1;
      target = next;
    }

    function render() {
      tabsEl.innerHTML = '';
      [
        ['arcade', 'Bit Flipper + Speed Challenge'],
        ['overflow', 'Overflow Odometer'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'arcade') {
        const val = valueOfBits();
        const binStr = bits.slice(8 - width).join('');
        const hexStr = '0x' + val.toString(16).toUpperCase().padStart(2, '0');
        const ascii = val >= 32 && val <= 126 ? String.fromCharCode(val) : '—';
        const matched = val === target;

        const topRow = el('div', { className: 'u9-row' }, [
          el('span', { className: 'u9-mono', text: 'Target:' }),
          el('strong', { className: 'u9-mono', style: 'font-size:1.15rem;color:var(--warn);', text: String(target) }),
          el('button', {
            type: 'button',
            className: 'u9-btn primary',
            text: 'New Target',
            onClick: () => { newTarget(); render(); },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: width === 8 ? 'Switch to 4-bit (0-15)' : 'Switch to 8-bit (0-255)',
            onClick: () => {
              width = width === 8 ? 4 : 8;
              bits = [0, 0, 0, 0, 0, 0, 0, 0];
              newTarget();
              render();
            },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: 'Clear Bits',
            onClick: () => { bits = [0, 0, 0, 0, 0, 0, 0, 0]; render(); },
          }),
          el('span', { className: 'u9-mono', style: 'margin-left:auto;color:var(--guide);', text: `Streak: ${streak} (Best: ${best})` }),
        ]);
        body.appendChild(topRow);

        const bitGrid = el('div', { className: 'u9-bits' + (width === 4 ? ' bits-4' : '') });
        const start = 8 - width;
        for (let i = start; i < 8; i++) {
          const place = 1 << (7 - i);
          const on = bits[i] === 1;
          bitGrid.appendChild(el('button', {
            type: 'button',
            className: 'u9-bit' + (on ? ' on' : ''),
            onClick: () => {
              bits[i] = on ? 0 : 1;
              if (valueOfBits() === target) {
                streak++;
                if (streak > best) best = streak;
              }
              render();
            },
          }, [
            el('span', { className: 'u9-bit-place', text: String(place) + 's' }),
            el('span', { className: 'u9-bit-val', text: on ? '1' : '0' }),
          ]));
        }
        body.appendChild(bitGrid);

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Decimal' }), el('div', { className: 'u9-kpi-val', text: String(val) })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Binary' }), el('div', { className: 'u9-kpi-val', text: binStr })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Hex' }), el('div', { className: 'u9-kpi-val', text: hexStr })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'ASCII' }), el('div', { className: 'u9-kpi-val', text: ascii })]),
        ]));

        if (matched) {
          body.appendChild(el('div', { className: 'u9-banner ok' }, [
            el('strong', { text: 'Target matched! ' }),
            document.createTextNode(`${target} = ${binStr}₂. `),
            el('button', {
              type: 'button',
              className: 'u9-btn good',
              style: 'margin-left:0.5rem;',
              text: 'Next Challenge →',
              onClick: () => { newTarget(); render(); },
            }),
          ]));
        } else {
          const diff = target - val;
          body.appendChild(el('div', {
            className: 'u9-banner',
            text: diff > 0
              ? `You have ${val}. Need +${diff} more to hit ${target}.`
              : `You have ${val}. Overshot ${target} by ${Math.abs(diff)} — turn off a high bit.`,
          }));
        }
      } else {
        const mod = 1 << odoBits;
        const maxUnsigned = mod - 1;
        const raw = ((odoVal % mod) + mod) % mod;
        const signed = raw >= mod / 2 ? raw - mod : raw;
        const shown = signedMode ? signed : raw;
        const bin = raw.toString(2).padStart(odoBits, '0');

        const step = (delta) => {
          const before = signedMode ? signed : raw;
          odoVal = (raw + delta + mod * 8) % mod;
          const nextRaw = odoVal;
          const nextShown = signedMode ? (nextRaw >= mod / 2 ? nextRaw - mod : nextRaw) : nextRaw;
          if ((delta > 0 && nextShown < before) || (delta < 0 && nextShown > before)) {
            overflowAlert = `OVERFLOW! ${before} ${delta >= 0 ? '+' : ''}${delta} could not fit in ${odoBits} ${signedMode ? 'signed' : 'unsigned'} bits, so it wrapped to ${nextShown}.`;
          } else {
            overflowAlert = '';
          }
          render();
        };

        body.appendChild(el('div', { className: 'u9-row' }, [
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: odoBits === 8 ? '8-bit (0..255)' : '4-bit (0..15)',
            onClick: () => { odoBits = odoBits === 8 ? 4 : 8; odoVal = odoBits === 8 ? 253 : 13; overflowAlert = ''; render(); },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: signedMode ? 'Mode: Signed (Two\'s Complement)' : 'Mode: Unsigned',
            onClick: () => { signedMode = !signedMode; odoVal = signedMode ? (1 << (odoBits - 1)) - 2 : (1 << odoBits) - 3; overflowAlert = ''; render(); },
          }),
        ]));

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: signedMode ? 'Signed Value' : 'Unsigned Value' }), el('div', { className: 'u9-kpi-val', text: String(shown) })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Raw Bits' }), el('div', { className: 'u9-kpi-val', text: bin })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Range' }), el('div', { className: 'u9-kpi-val', text: signedMode ? `${-(mod / 2)}..${mod / 2 - 1}` : `0..${maxUnsigned}` })]),
        ]));

        body.appendChild(el('div', { className: 'u9-row' }, [
          el('button', { type: 'button', className: 'u9-btn', text: '-10', onClick: () => step(-10) }),
          el('button', { type: 'button', className: 'u9-btn', text: '-1', onClick: () => step(-1) }),
          el('button', { type: 'button', className: 'u9-btn primary', text: '+1', onClick: () => step(1) }),
          el('button', { type: 'button', className: 'u9-btn primary', text: '+10', onClick: () => step(10) }),
          el('button', { type: 'button', className: 'u9-btn warn', text: 'Jump Near Max', onClick: () => { odoVal = signedMode ? (mod / 2) - 2 : maxUnsigned - 2; overflowAlert = ''; render(); } }),
        ]));

        if (overflowAlert) {
          body.appendChild(el('div', { className: 'u9-banner bad', text: overflowAlert }));
        } else {
          body.appendChild(el('div', { className: 'u9-banner', text: 'Push +1 past the maximum to watch fixed-width hardware wrap around.' }));
        }
      }
    }
    render();
  }

  /* =========================================================================
   * 9.2 — Hex Color Hacker & Data Abstraction Switcher
   * ========================================================================= */
  function mountHex(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.2', 'RGB Hex Mixer & Same-Bits Abstraction Lab', [1, 2]);
    let tab = 'mixer';
    let r = 108, g = 178, b = 255;
    let target = { r: 224, g: 85, b: 85 };
    let scoreMsg = '';
    let byteVal = 65; // 'A'

    const toHex = (n) => n.toString(16).toUpperCase().padStart(2, '0');
    const toBin = (n) => n.toString(2).padStart(8, '0').replace(/(.{4})/, '$1 ');
    const lum = (rr, gg, bb) => (0.299 * rr + 0.587 * gg + 0.114 * bb) > 140 ? '#111' : '#fff';

    function newColorTarget() {
      const snap = () => Math.floor(Math.random() * 16) * 17;
      target = { r: snap(), g: snap(), b: snap() };
      scoreMsg = '';
    }

    function render() {
      tabsEl.innerHTML = '';
      [
        ['mixer', 'RGB / Hex Color Hacker'],
        ['abstract', 'Same 8 Bits, 4 Meanings'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'mixer') {
        const hex = `#${toHex(r)}${toHex(g)}${toHex(b)}`;
        const tHex = `#${toHex(target.r)}${toHex(target.g)}${toHex(target.b)}`;
        const grid = el('div', { className: 'u9-grid-2' });

        const left = el('div', { className: 'u9-card' });
        left.appendChild(el('h4', { text: 'Your 24-Bit Color' }));
        left.appendChild(el('div', {
          className: 'u9-swatch',
          style: `background:${hex};color:${lum(r, g, b)};`,
          text: `${hex}  ·  new Color32(${r}, ${g}, ${b}, 255)`,
        }));

        [['Red', r, (v) => { r = v; }], ['Green', g, (v) => { g = v; }], ['Blue', b, (v) => { b = v; }]].forEach(([lbl, val, set]) => {
          const row = el('div', { className: 'u9-slider-row' });
          const numLbl = el('span', { className: 'u9-mono', text: `${val} (${toHex(val)})` });
          const slider = el('input', {
            type: 'range', min: '0', max: '255', value: String(val),
            onInput: (e) => { set(Number(e.target.value)); render(); },
          });
          row.appendChild(el('strong', { text: lbl }));
          row.appendChild(slider);
          row.appendChild(numLbl);
          left.appendChild(row);
        });
        left.appendChild(el('div', {
          className: 'u9-mono',
          style: 'margin-top:0.5rem;color:var(--muted);',
          text: `24 bits: [${toBin(r)}] [${toBin(g)}] [${toBin(b)}]`,
        }));

        const right = el('div', { className: 'u9-card' });
        right.appendChild(el('h4', { text: 'Hex Match Challenge' }));
        right.appendChild(el('div', {
          className: 'u9-swatch',
          style: `background:${tHex};color:${lum(target.r, target.g, target.b)};margin-bottom:0.65rem;`,
          text: `Target Swatch — match me with your sliders!`,
        }));
        right.appendChild(el('div', { className: 'u9-row' }, [
          el('button', {
            type: 'button',
            className: 'u9-btn primary',
            text: 'Check My Match',
            onClick: () => {
              const dist = Math.abs(r - target.r) + Math.abs(g - target.g) + Math.abs(b - target.b);
              const pct = Math.max(0, Math.round(100 - (dist / 765) * 100));
              scoreMsg = `${pct}% match! Target was ${tHex} (${target.r}, ${target.g}, ${target.b}); yours was ${hex}.`;
              render();
            },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: 'New Target Color',
            onClick: () => { newColorTarget(); render(); },
          }),
        ]));
        if (scoreMsg) {
          right.appendChild(el('div', { className: 'u9-banner ok', text: scoreMsg }));
        } else {
          right.appendChild(el('div', { className: 'u9-banner', text: 'Slide Red, Green, and Blue until your swatch matches the target, then click Check My Match.' }));
        }
        grid.appendChild(left);
        grid.appendChild(right);
        body.appendChild(grid);
      } else {
        const bitsRow = el('div', { className: 'u9-bits' });
        for (let i = 7; i >= 0; i--) {
          const on = (byteVal & (1 << i)) !== 0;
          bitsRow.appendChild(el('button', {
            type: 'button',
            className: 'u9-bit' + (on ? ' on' : ''),
            onClick: () => { byteVal ^= (1 << i); render(); },
          }, [
            el('span', { className: 'u9-bit-place', text: `bit ${i}` }),
            el('span', { className: 'u9-bit-val', text: on ? '1' : '0' }),
          ]));
        }
        body.appendChild(bitsRow);

        const ascii = byteVal >= 32 && byteVal <= 126
          ? `'${String.fromCharCode(byteVal)}'`
          : `control (${byteVal})`;
        const flagNames = ['DoubleJump', 'HasAxe', 'Shield', 'Dash', 'Magnet', 'Invincible', 'Turbo', 'BossKey'];
        const activeFlags = flagNames.filter((_, idx) => (byteVal & (1 << idx)) !== 0);

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'As Unsigned int' }), el('div', { className: 'u9-kpi-val', text: String(byteVal) })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'As ASCII char' }), el('div', { className: 'u9-kpi-val', text: ascii })]),
          el('div', { className: 'u9-kpi' }, [
            el('div', { className: 'u9-kpi-label', text: 'As Grayscale Pixel' }),
            el('div', {
              className: 'u9-kpi-val',
              style: `background:rgb(${byteVal},${byteVal},${byteVal});color:${byteVal > 130 ? '#111' : '#fff'};padding:0.15rem 0.4rem;border-radius:4px;margin-top:0.15rem;`,
              text: `#${toHex(byteVal).repeat(3)}`,
            }),
          ]),
        ]));
        body.appendChild(el('div', {
          className: 'u9-banner',
          text: `As 8 Player Power-Up Flags (bitmask): ${activeFlags.length ? activeFlags.join(', ') : 'none equipped'}`,
        }));
      }
    }
    render();
  }

  /* =========================================================================
   * 9.3 — Pixel Art RLE Compressor & Lossy Crusher
   * ========================================================================= */
  function mountCompress(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.3', 'RLE Pixel Compressor & Lossy Quality Crusher', [1, 2]);
    let tab = 'rle';
    let brush = 1;
    let lossyQ = 85;
    const PALETTE = [
      { id: 0, name: 'Void', hex: '#14171f' },
      { id: 1, name: 'Cyan', hex: '#5cafff' },
      { id: 2, name: 'Gold', hex: '#e8b84b' },
    ];
    const PRESETS = {
      smiley: [
        0,0,2,2,2,2,0,0,
        0,2,2,2,2,2,2,0,
        2,2,0,2,2,0,2,2,
        2,2,2,2,2,2,2,2,
        2,0,2,2,2,2,0,2,
        2,2,0,0,0,0,2,2,
        0,2,2,2,2,2,2,0,
        0,0,2,2,2,2,0,0,
      ],
      stripes: Array.from({ length: 64 }, (_, i) => Math.floor(i / 8) % 2 === 0 ? 1 : 0),
      checker: Array.from({ length: 64 }, (_, i) => ((Math.floor(i / 8) + (i % 8)) % 2 === 0) ? 1 : 2),
      solid: Array(64).fill(1),
    };
    let pixels = [...PRESETS.smiley];

    function rleEncode(arr) {
      const runs = [];
      let cur = arr[0], count = 1;
      for (let i = 1; i < arr.length; i++) {
        if (arr[i] === cur) count++;
        else { runs.push([count, cur]); cur = arr[i]; count = 1; }
      }
      runs.push([count, cur]);
      return runs;
    }

    function drawLossyPreview(canvas, quality) {
      const ctx = canvas.getContext('2d');
      const w = canvas.width, h = canvas.height;
      const step = Math.max(1, Math.round((100 - quality) / 5) + 1);
      const levels = Math.max(2, Math.round((quality / 100) * 32));
      const quant = (v) => Math.round((v / 255) * (levels - 1)) * Math.round(255 / (levels - 1));

      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const nx = x / w, ny = y / h;
          let cr = 24 + ny * 40, cg = 36 + ny * 70, cb = 75 + ny * 110;
          // Draw a 3D-shaded marble + ground horizon
          const dx = (x - w * 0.52), dy = (y - h * 0.45);
          const dist = Math.hypot(dx, dy);
          if (dist < 58) {
            const shade = Math.max(0.15, 1 - Math.hypot(dx + 18, dy + 20) / 85);
            cr = Math.round(45 + 190 * shade);
            cg = Math.round(130 + 115 * shade);
            cb = Math.round(215 + 40 * shade);
          } else if (ny > 0.72) {
            const tile = ((Math.floor(nx * 10) + Math.floor(ny * 10)) % 2) ? 72 : 48;
            cr = tile; cg = tile + 12; cb = tile + 20;
          }
          ctx.fillStyle = `rgb(${quant(cr)},${quant(cg)},${quant(cb)})`;
          ctx.fillRect(x, y, step, step);
        }
      }
    }

    function render() {
      tabsEl.innerHTML = '';
      [
        ['rle', '8×8 Pixel RLE Lab'],
        ['lossy', 'Lossy Quality Crusher'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'rle') {
        const runs = rleEncode(pixels);
        const rawBytes = 64;
        const rleBytes = runs.length * 2; // 1 count byte + 1 color byte per run
        const ratio = Math.round(((rawBytes - rleBytes) / rawBytes) * 100);

        const row = el('div', { className: 'u9-row' });
        PALETTE.forEach((p) => {
          row.appendChild(el('button', {
            type: 'button',
            className: 'u9-btn' + (brush === p.id ? ' primary' : ''),
            text: `Brush: ${p.name}`,
            onClick: () => { brush = p.id; render(); },
          }));
        });
        Object.keys(PRESETS).forEach((name) => {
          row.appendChild(el('button', {
            type: 'button',
            className: 'u9-btn',
            text: name[0].toUpperCase() + name.slice(1),
            onClick: () => { pixels = [...PRESETS[name]]; render(); },
          }));
        });
        body.appendChild(row);

        const split = el('div', { className: 'u9-grid-2' });
        const left = el('div', { className: 'u9-card' });
        left.appendChild(el('h4', { text: 'Click pixels to paint' }));
        const grid = el('div', { className: 'u9-pixel-grid' });
        pixels.forEach((val, idx) => {
          grid.appendChild(el('div', {
            className: 'u9-px',
            style: `background:${PALETTE[val].hex};`,
            title: `Pixel ${idx}`,
            onClick: () => { pixels[idx] = brush; render(); },
          }));
        });
        left.appendChild(grid);

        const right = el('div', { className: 'u9-card' });
        right.appendChild(el('h4', { text: 'Lossless RLE Output (Count + Color)' }));
        right.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Raw (64 px)' }), el('div', { className: 'u9-kpi-val', text: `${rawBytes} B` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'RLE Size' }), el('div', { className: 'u9-kpi-val', style: `color:${rleBytes <= rawBytes ? 'var(--guide)' : 'var(--trap)'};`, text: `${rleBytes} B` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Space Saved' }), el('div', { className: 'u9-kpi-val', text: `${ratio}%` })]),
        ]));
        right.appendChild(el('div', {
          className: 'u9-mono',
          style: 'background:#141414;padding:0.6rem;border-radius:5px;border:1px solid var(--border);max-height:110px;overflow:auto;word-break:break-word;',
          text: runs.map(([c, col]) => `${c}×${PALETTE[col].name[0]}`).join('  '),
        }));
        right.appendChild(el('div', {
          className: 'u9-banner ' + (rleBytes > rawBytes ? 'bad' : 'ok'),
          text: rleBytes > rawBytes
            ? 'RLE BLOATED! Checkerboard alternates every pixel, turning 64 pixels into 64 runs × 2 bytes = 128 bytes.'
            : 'Lossless win: identical adjacent pixels collapsed into short (count, color) pairs with zero lost detail.',
        }));
        split.appendChild(left);
        split.appendChild(right);
        body.appendChild(split);
      } else {
        const slider = el('div', { className: 'u9-slider-row' }, [
          el('strong', { text: 'Quality' }),
          el('input', {
            type: 'range', min: '5', max: '100', value: String(lossyQ),
            onInput: (e) => { lossyQ = Number(e.target.value); render(); },
          }),
          el('span', { className: 'u9-mono', text: `${lossyQ}%` }),
        ]);
        body.appendChild(slider);
        const estKB = Math.max(4, Math.round(240 * Math.pow(lossyQ / 100, 1.5)));
        const canvas = el('canvas', { className: 'u9-canvas', width: '320', height: '180' });
        body.appendChild(el('div', { className: 'u9-row' }, [
          canvas,
          el('div', { className: 'u9-card', style: 'flex:1;min-width:200px;' }, [
            el('h4', { text: 'Lossy Trade-Off' }),
            el('p', { className: 'u9-mono', text: `Estimated file size: ${estKB} KB (vs. 240 KB lossless PNG)` }),
            el('p', {
              style: 'font-size:13.5px;color:var(--muted);',
              text: lossyQ < 30
                ? 'Heavy blockiness and color banding — notice how once discarded, those smooth highlights cannot be recovered.'
                : 'Drag Quality down to 10–25% to see color banding and pixel blocks appear as size drops.',
            }),
          ]),
        ]));
        drawLossyPreview(canvas, lossyQ);
      }
    }
    render();
  }

  /* =========================================================================
   * 9.4 — Unity Scene YAML & EXIF Metadata Forensics
   * ========================================================================= */
  function mountMetadata(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.4', 'Unity .meta Breaker & EXIF Forensics Lab', [1, 2]);
    let tab = 'yaml';
    let guidBroken = false;
    let playerX = 2.5;
    let playerY = 1.0;
    let exifIdx = 0;
    let exifScrubbed = false;

    const PHOTOS = [
      { title: 'Photo A: Mystery Park Bench', device: 'iPhone 15 Pro', gps: '45.4892° N, 122.7104° W', time: '2026-10-14 15:42:11', app: 'Camera 18.1', clue: 'GPS pinpoints Ida B. Wells HS courtyard right after school!' },
      { title: 'Photo B: Boss Screenshot', device: 'Windows 11 Snipping Tool', gps: 'None', time: '2026-11-08 23:18:04', app: 'Unity Editor 6000.0', clue: 'No GPS, but timestamp reveals a midnight cram edit.' },
      { title: 'Photo C: Exported Web Sprite', device: 'Stripped', gps: 'None', time: 'None', app: 'pngcrush (scrubbed)', clue: 'Safe to share publicly — only pixel dimensions (512×512) remain.' },
    ];

    function render() {
      tabsEl.innerHTML = '';
      [
        ['yaml', 'Unity Scene + .meta Breaker'],
        ['exif', 'Photo EXIF Privacy Lab'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'yaml') {
        const controls = el('div', { className: 'u9-row' }, [
          el('button', {
            type: 'button',
            className: 'u9-btn ' + (guidBroken ? 'good' : 'danger'),
            text: guidBroken ? 'Restore .meta GUID' : 'Delete / Corrupt .meta GUID',
            onClick: () => { guidBroken = !guidBroken; render(); },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: 'Nudge YAML m_LocalPosition.x +1',
            onClick: () => { playerX = Number((playerX + 1 > 6 ? -6 : playerX + 1).toFixed(1)); render(); },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn',
            text: 'Nudge YAML m_LocalPosition.y +1',
            onClick: () => { playerY = Number((playerY + 1 > 4 ? 0 : playerY + 1).toFixed(1)); render(); },
          }),
        ]);
        body.appendChild(controls);

        const guid = guidBroken ? '0000000000000000deadbeef00000000' : '54f2fe71921990e48b811a0b3b35835f';
        const split = el('div', { className: 'u9-grid-2' });
        const left = el('div', { className: 'u9-card' });
        left.appendChild(el('h4', { text: 'Live .unity Scene Data (YAML)' }));
        left.appendChild(el('pre', {
          className: 'u9-mono',
          style: 'margin:0;padding:0.6rem;font-size:12px;',
          text: `Transform:\n  m_LocalPosition: {x: ${playerX}, y: ${playerY}, z: 0}\nMeshRenderer:\n  m_Materials:\n  - {fileID: 2100000, guid: ${guid}}`,
        }));

        const right = el('div', { className: 'u9-card' });
        right.appendChild(el('h4', { text: 'Rendered Game View' }));
        const stage = el('div', {
          style: 'position:relative;height:140px;background:#12161e;border:1px solid var(--border);border-radius:6px;overflow:hidden;',
        });
        const pxLeft = Math.round(((playerX + 6) / 12) * 80 + 10);
        const pxBottom = Math.round((playerY / 5) * 65 + 15);
        stage.appendChild(el('div', {
          style: `position:absolute;left:${pxLeft}%;bottom:${pxBottom}%;width:38px;height:38px;border-radius:6px;transform:translate(-50%,0);background:${guidBroken ? '#ff00ff' : '#4fc98a'};display:flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;color:#111;border:2px solid #fff;`,
          text: guidBroken ? 'MISS' : 'BALL',
        }));
        right.appendChild(stage);
        right.appendChild(el('div', {
          className: 'u9-banner ' + (guidBroken ? 'bad' : 'ok'),
          text: guidBroken
            ? 'Magenta Missing Material! The PNG/Material file was untouched, but breaking its .meta GUID severed the metadata link.'
            : 'GUID matched! Unity uses .meta GUIDs (metadata), not filenames, to link assets to scene objects.',
        }));
        split.appendChild(left);
        split.appendChild(right);
        body.appendChild(split);
      } else {
        const p = PHOTOS[exifIdx];
        body.appendChild(el('div', { className: 'u9-row' }, [
          ...PHOTOS.map((ph, i) => el('button', {
            type: 'button',
            className: 'u9-btn' + (exifIdx === i ? ' primary' : ''),
            text: ph.title.split(':')[0],
            onClick: () => { exifIdx = i; exifScrubbed = false; render(); },
          })),
          el('button', {
            type: 'button',
            className: 'u9-btn ' + (exifScrubbed ? 'good' : 'warn'),
            text: exifScrubbed ? 'Restore Original EXIF' : 'Scrub Private Metadata',
            onClick: () => { exifScrubbed = !exifScrubbed; render(); },
          }),
        ]));
        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Device' }), el('div', { className: 'u9-kpi-val', style: 'font-size:0.9rem;', text: exifScrubbed ? 'Stripped' : p.device })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'GPS Coordinates' }), el('div', { className: 'u9-kpi-val', style: 'font-size:0.9rem;', text: exifScrubbed ? 'Removed' : p.gps })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Timestamp' }), el('div', { className: 'u9-kpi-val', style: 'font-size:0.9rem;', text: exifScrubbed ? 'Removed' : p.time })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Software' }), el('div', { className: 'u9-kpi-val', style: 'font-size:0.9rem;', text: exifScrubbed ? 'Removed' : p.app })]),
        ]));
        body.appendChild(el('div', {
          className: 'u9-banner ' + (exifScrubbed ? 'ok' : 'warn'),
          text: exifScrubbed ? 'Image pixels are 100% identical, while hidden EXIF location and device metadata are gone.' : `Forensic clue: ${p.clue}`,
        }));
      }
    }
    render();
  }

  /* =========================================================================
   * 9.5 — Interactive Playtest Dataset Explorer
   * ========================================================================= */
  const FALLBACK_CSV = `section,run_id,player_id,deaths,deaths_by_spikes,deaths_by_enemy,deaths_by_fall,time_seconds,coins_missed,jumps,distance_to_boss_start,completed_boss,rating,comment
1,R001,P01,2,1,1,0,184,3,42,7.5,TRUE,3,spikes feel unfair in the narrow hall
1,R002,P02,0,0,0,0,121,0,28,7.5,TRUE,5,loved the double jump section
1,R003,P03,4,2,1,1,236,6,61,7.5,FALSE,2,too long between checkpoints
1,R004,P04,1,0,1,0,165,2,35,7.5,TRUE,4,boss phase 2 is chaos
2,R005,P01,1,1,0,0,172,4,47,9.1,TRUE,4,the ladder is confusing
2,R006,P05,0,0,0,0,133,1,30,9.1,TRUE,5,fluent - no notes
2,R007,P02,3,1,1,1,228,5,58,9.1,FALSE,3,fell in the pit with no way out
2,R008,P06,2,0,2,0,199,3,44,9.1,TRUE,3,enemy camp near the boots
3,R009,P03,2,2,0,0,210,7,52,6.4,TRUE,3,secret felt great but too hidden
3,R010,P06,1,0,0,1,157,2,39,6.4,TRUE,4,coyote time saved me twice
3,R011,P04,0,0,0,0,118,0,25,6.4,TRUE,5,smooth
3,R012,P07,5,1,2,2,271,8,73,6.4,FALSE,2,gave up at phase 3 of the gauntlet
3,R013,P08,3,3,0,0,244,6,66,6.4,FALSE,3,spike ceilings are brutal
3,R014,P07,1,0,0,1,148,2,33,6.4,TRUE,4,second run much better
4,R015,P08,2,0,1,1,196,4,49,8.8,TRUE,4,boss took me three tries
4,R016,P05,0,0,0,0,131,1,27,8.8,TRUE,5,tuned boss is fair now
4,R017,P01,1,1,0,0,163,2,36,8.8,TRUE,4,nice ramp
4,R018,P08,4,2,1,1,259,7,71,8.8,FALSE,2,minions plus volley is too much
4,R019,P06,2,1,1,0,203,3,45,8.8,TRUE,4,
4,R020,P02,1,0,1,0,171,2,38,8.8,TRUE,5,best fight in the game
5,R021,P03,0,0,0,0,124,0,26,10.2,TRUE,5,flow state
5,R022,P04,2,2,0,0,207,5,43,10.2,TRUE,3,ice tiles surprised me
5,R023,P05,1,0,0,1,158,3,34,10.2,TRUE,4,one softlock behind the waterfall
5,R024,P07,3,1,1,1,232,6,60,10.2,FALSE,3,rating after fix should improve
5,R025,P08,1,1,0,0,166,2,37,10.2,TRUE,4,
5,R026,P01,0,0,0,0,119,0,24,10.2,TRUE,5,clean run
6,R027,P02,2,0,2,0,188,3,41,11.5,TRUE,4,final climb is tense
6,R028,P03,1,0,1,0,175,2,40,11.5,TRUE,4,
6,R029,P04,3,1,1,1,241,5,57,11.5,FALSE,3,ran out of patience not health
6,R030,P05,0,0,0,0,129,1,29,11.5,TRUE,5,
6,R031,P06,2,1,0,1,214,4,48,11.5,TRUE,3,ladder dismount clipped me
6,R032,P07,1,0,1,0,162,2,35,11.5,TRUE,4,third run felt awesome`;

  function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/);
    const headers = lines[0].split(',');
    return lines.slice(1).map((line) => {
      const cols = line.split(',');
      const obj = {};
      headers.forEach((h, i) => {
        const v = (cols[i] ?? '').trim();
        if (v === 'TRUE') obj[h] = true;
        else if (v === 'FALSE') obj[h] = false;
        else if (v !== '' && !Number.isNaN(Number(v))) obj[h] = Number(v);
        else obj[h] = v;
      });
      return obj;
    });
  }

  function mountDatasets(host) {
    const { body } = makeShell(host, 'Interactive Lab 9.5', 'Playtest Dataset Explorer (Live Filter, Sort & Chart)');
    let rows = parseCsv(FALLBACK_CSV);
    let secFilter = 'ALL';
    let compFilter = 'ALL';
    let maxDeaths = 5;
    let sortKey = 'run_id';
    let sortAsc = true;
    let chartMode = 'causes';

    if (typeof fetch === 'function' && location.protocol !== 'file:') {
      fetch('../data/playtests.csv')
        .then((r) => (r.ok ? r.text() : ''))
        .then((txt) => { if (txt && txt.includes('run_id')) { rows = parseCsv(txt); render(); } })
        .catch(() => {});
    }

    function render() {
      const filtered = rows.filter((r) => {
        if (secFilter !== 'ALL' && String(r.section) !== secFilter) return false;
        if (compFilter === 'TRUE' && !r.completed_boss) return false;
        if (compFilter === 'FALSE' && r.completed_boss) return false;
        if (r.deaths > maxDeaths) return false;
        return true;
      }).slice().sort((a, b) => {
        const av = a[sortKey], bv = b[sortKey];
        if (av === bv) return 0;
        return (av > bv ? 1 : -1) * (sortAsc ? 1 : -1);
      });

      const n = filtered.length;
      const avgTime = n ? Math.round(filtered.reduce((s, r) => s + r.time_seconds, 0) / n) : 0;
      const avgDeaths = n ? (filtered.reduce((s, r) => s + r.deaths, 0) / n).toFixed(2) : '0';
      const clearRate = n ? Math.round((filtered.filter((r) => r.completed_boss).length / n) * 100) : 0;
      const avgRating = n ? (filtered.reduce((s, r) => s + r.rating, 0) / n).toFixed(2) : '0';

      body.innerHTML = '';
      const controls = el('div', { className: 'u9-row' }, [
        el('label', { className: 'u9-mono', text: 'Section: ' }),
      ]);
      const secSel = el('select', {
        className: 'u9-select',
        onChange: (e) => { secFilter = e.target.value; render(); },
      }, ['ALL', '1', '2', '3', '4', '5', '6'].map((v) => {
        const o = el('option', { value: v, text: v === 'ALL' ? 'All Sections' : `Section ${v}` });
        if (v === secFilter) o.selected = true;
        return o;
      }));
      controls.appendChild(secSel);

      ['ALL', 'TRUE', 'FALSE'].forEach((c) => {
        controls.appendChild(el('button', {
          type: 'button',
          className: 'u9-btn' + (compFilter === c ? ' primary' : ''),
          text: c === 'ALL' ? 'All Runs' : (c === 'TRUE' ? 'Cleared Only' : 'Failed Only'),
          onClick: () => { compFilter = c; render(); },
        }));
      });

      controls.appendChild(el('label', { className: 'u9-mono', text: `Max Deaths: ${maxDeaths}` }));
      controls.appendChild(el('input', {
        type: 'range', min: '0', max: '5', value: String(maxDeaths),
        onInput: (e) => { maxDeaths = Number(e.target.value); render(); },
      }));
      body.appendChild(controls);

      body.appendChild(el('div', { className: 'u9-kpis' }, [
        el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Matching Runs' }), el('div', { className: 'u9-kpi-val', text: `${n} / ${rows.length}` })]),
        el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Avg Time' }), el('div', { className: 'u9-kpi-val', text: `${avgTime}s` })]),
        el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Avg Deaths' }), el('div', { className: 'u9-kpi-val', text: String(avgDeaths) })]),
        el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Clear Rate' }), el('div', { className: 'u9-kpi-val', text: `${clearRate}%` })]),
        el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Avg Rating' }), el('div', { className: 'u9-kpi-val', text: `${avgRating} ★` })]),
      ]));

      // Chart
      const chartCard = el('div', { className: 'u9-card' });
      const chartRow = el('div', { className: 'u9-row', style: 'margin-top:0;' }, [
        el('h4', { style: 'margin:0;margin-right:auto;', text: 'Live Aggregation Chart' }),
        el('button', { type: 'button', className: 'u9-btn' + (chartMode === 'causes' ? ' primary' : ''), text: 'Deaths by Cause', onClick: () => { chartMode = 'causes'; render(); } }),
        el('button', { type: 'button', className: 'u9-btn' + (chartMode === 'sections' ? ' primary' : ''), text: 'Avg Time by Section', onClick: () => { chartMode = 'sections'; render(); } }),
      ]);
      chartCard.appendChild(chartRow);

      let bars = [];
      if (chartMode === 'causes') {
        bars = [
          ['Spikes', filtered.reduce((s, r) => s + r.deaths_by_spikes, 0), 'var(--trap)'],
          ['Enemies', filtered.reduce((s, r) => s + r.deaths_by_enemy, 0), 'var(--orange)'],
          ['Falls', filtered.reduce((s, r) => s + r.deaths_by_fall, 0), 'var(--purple)'],
        ];
      } else {
        bars = ['1', '2', '3', '4', '5', '6'].map((s) => {
          const sub = filtered.filter((r) => String(r.section) === s);
          const avg = sub.length ? Math.round(sub.reduce((acc, r) => acc + r.time_seconds, 0) / sub.length) : 0;
          return [`Section ${s}`, avg, 'var(--accent)'];
        });
      }
      const maxBar = Math.max(1, ...bars.map((b) => b[1]));
      bars.forEach(([lbl, v, col]) => {
        const pct = Math.round((v / maxBar) * 100);
        chartCard.appendChild(el('div', { className: 'u9-bar-row' }, [
          el('span', { className: 'u9-mono', text: lbl }),
          el('div', { className: 'u9-meter' }, [el('div', { className: 'u9-meter-fill', style: `width:${pct}%;background:${col};` })]),
          el('span', { className: 'u9-mono', text: chartMode === 'sections' ? `${v}s` : String(v) }),
        ]));
      });
      body.appendChild(chartCard);

      // Sortable table
      const cols = ['run_id', 'section', 'player_id', 'deaths', 'time_seconds', 'completed_boss', 'rating', 'comment'];
      const table = el('table');
      const thead = el('tr');
      cols.forEach((c) => {
        thead.appendChild(el('th', {
          text: c + (sortKey === c ? (sortAsc ? ' ▲' : ' ▼') : ''),
          onClick: () => { if (sortKey === c) sortAsc = !sortAsc; else { sortKey = c; sortAsc = true; } render(); },
        }));
      });
      table.appendChild(thead);
      filtered.forEach((r) => {
        const tr = el('tr');
        cols.forEach((c) => tr.appendChild(el('td', { text: String(r[c] ?? '') })));
        table.appendChild(tr);
      });
      body.appendChild(el('div', { className: 'u9-table-wrap' }, [table]));
    }
    render();
  }

  /* =========================================================================
   * 9.6 — Sampling Bias & Diagnostic Simulator
   * ========================================================================= */
  function mountBias(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.6', 'Sampling Bias Simulator & Bias Detective', [1, 2]);
    let tab = 'sim';
    let policy = 'hardcore';
    let quizIdx = 0;
    let quizPick = null;

    // Ground truth population: 100 testers
    const TRUE_POP = { casual: { count: 40, clear: 45, rating: 2.9 }, mid: { count: 40, clear: 78, rating: 3.9 }, hardcore: { count: 20, clear: 98, rating: 4.8 } };
    const POLICIES = {
      hardcore: { name: 'Only Playtest Friends / Gamers', desc: 'You only invite experienced gamers from robotics club.', weights: { casual: 0.05, mid: 0.25, hardcore: 0.70 } },
      survivors: { name: 'Drop Incomplete / Quit Runs', desc: 'You clean out every FALSE row because "they did not finish."', weights: { casual: 0.12, mid: 0.48, hardcore: 0.40 }, forceClear: true },
      voluntary: { name: 'Optional Discord Feedback Form', desc: 'Only players angry or thrilled enough to click a link respond.', weights: { casual: 0.45, mid: 0.10, hardcore: 0.45 } },
      stratified: { name: 'Random Stratified Class Sample', desc: 'Equal random sample across Casual, Mid, and Hardcore players, keeping quits.', weights: { casual: 0.40, mid: 0.40, hardcore: 0.20 } },
    };

    const CASES = [
      {
        q: 'A studio removes every run where the player quit before Stage 2 as "incomplete noise," then celebrates a 96% satisfaction rate.',
        choices: ['Survivorship bias — dropping quitters hides the hardest bugs', 'Integer overflow in the database', 'Lossy compression artifact'],
        ans: 0,
        why: 'Players who quit are telling you the most important data: where the game broke or felt unfair!',
      },
      {
        q: 'A voice-recognition game is trained on 95% adult male voices from one city and fails constantly for middle-schoolers.',
        choices: ['DNS routing delay', 'Sampling / representation bias in training data', 'Symmetric encryption mismatch'],
        ans: 1,
        why: 'When training data underrepresents whole groups of users, the resulting model fails on those users.',
      },
      {
        q: 'Two sections with more coins missed also had longer completion times, so a designer claims "coins make players run slower."',
        choices: ['Correlation mistaken for causation (a confounding hard level causes both)', 'Metadata corruption', 'Valid randomized experiment'],
        ans: 0,
        why: 'Observational playtest data shows correlation, not causation—harder geometry slows players down AND makes them skip risky coins.',
      },
    ];

    function render() {
      tabsEl.innerHTML = '';
      [
        ['sim', 'Sampling Policy Simulator'],
        ['quiz', 'Spot the Bias Detective'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'sim') {
        const p = POLICIES[policy];
        const trueClear = Math.round(0.40 * TRUE_POP.casual.clear + 0.40 * TRUE_POP.mid.clear + 0.20 * TRUE_POP.hardcore.clear);
        const trueRating = (0.40 * TRUE_POP.casual.rating + 0.40 * TRUE_POP.mid.rating + 0.20 * TRUE_POP.hardcore.rating).toFixed(2);
        const sampClear = p.forceClear
          ? 100
          : Math.round(p.weights.casual * TRUE_POP.casual.clear + p.weights.mid * TRUE_POP.mid.clear + p.weights.hardcore * TRUE_POP.hardcore.clear);
        const sampRating = (p.weights.casual * TRUE_POP.casual.rating + p.weights.mid * TRUE_POP.mid.rating + p.weights.hardcore * TRUE_POP.hardcore.rating).toFixed(2);

        const row = el('div', { className: 'u9-row' });
        Object.keys(POLICIES).forEach((k) => {
          row.appendChild(el('button', {
            type: 'button',
            className: 'u9-btn' + (policy === k ? ' primary' : ''),
            text: POLICIES[k].name,
            onClick: () => { policy = k; render(); },
          }));
        });
        body.appendChild(row);

        body.appendChild(el('div', { className: 'u9-banner', text: p.desc }));
        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'True Clear Rate' }), el('div', { className: 'u9-kpi-val', text: `${trueClear}%` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Sample Clear Rate' }), el('div', { className: 'u9-kpi-val', style: `color:${Math.abs(sampClear - trueClear) > 10 ? 'var(--trap)' : 'var(--guide)'};`, text: `${sampClear}%` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'True Avg Rating' }), el('div', { className: 'u9-kpi-val', text: `${trueRating} ★` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Sample Avg Rating' }), el('div', { className: 'u9-kpi-val', text: `${sampRating} ★` })]),
        ]));

        const chart = el('div', { className: 'u9-card' });
        chart.appendChild(el('h4', { text: 'Who Actually Made It Into Your Dataset?' }));
        [['Casual (40% of real players)', p.weights.casual, 'var(--orange)'], ['Mid-skill (40% of real players)', p.weights.mid, 'var(--accent)'], ['Hardcore (20% of real players)', p.weights.hardcore, 'var(--purple)']].forEach(([lbl, w, col]) => {
          const pct = Math.round(w * 100);
          chart.appendChild(el('div', { className: 'u9-bar-row' }, [
            el('span', { className: 'u9-mono', text: lbl.split(' ')[0] }),
            el('div', { className: 'u9-meter' }, [el('div', { className: 'u9-meter-fill', style: `width:${pct}%;background:${col};` })]),
            el('span', { className: 'u9-mono', text: `${pct}%` }),
          ]));
        });
        body.appendChild(chart);
      } else {
        const c = CASES[quizIdx];
        body.appendChild(el('div', { className: 'u9-row' }, [
          el('strong', { text: `Case ${quizIdx + 1} of ${CASES.length}:` }),
          el('span', { text: c.q }),
        ]));
        c.choices.forEach((ch, idx) => {
          const cls = quizPick === null ? 'u9-btn' : (idx === c.ans ? 'u9-btn good' : (idx === quizPick ? 'u9-btn danger' : 'u9-btn'));
          body.appendChild(el('div', { style: 'margin:0.35rem 0;' }, [
            el('button', {
              type: 'button',
              className: cls,
              style: 'width:100%;text-align:left;',
              text: ch,
              onClick: () => { quizPick = idx; render(); },
            }),
          ]));
        });
        if (quizPick !== null) {
          body.appendChild(el('div', {
            className: 'u9-banner ' + (quizPick === c.ans ? 'ok' : 'bad'),
            text: (quizPick === c.ans ? 'Nailed it! ' : 'Not quite — ') + c.why,
          }));
        }
        body.appendChild(el('div', { className: 'u9-row' }, [
          el('button', {
            type: 'button',
            className: 'u9-btn primary',
            text: 'Next Case →',
            onClick: () => { quizIdx = (quizIdx + 1) % CASES.length; quizPick = null; render(); },
          }),
        ]));
      }
    }
    render();
  }

  const REGISTRY = {
    binary: mountBinary,
    hex: mountHex,
    compress: mountCompress,
    metadata: mountMetadata,
    datasets: mountDatasets,
    bias: mountBias,
  };

  function boot() {
    document.querySelectorAll('[data-u9-lab]').forEach((node) => {
      const kind = node.getAttribute('data-u9-lab');
      if (kind && REGISTRY[kind]) REGISTRY[kind](node);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
