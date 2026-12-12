/* Unit 9 Interactive Labs — Lessons 9.7 through 9.10 (Systems, Internet, Encryption, Impact & Licenses) */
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

  function svgEl(tag, attrs, children) {
    const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    if (attrs) {
      for (const k of Object.keys(attrs)) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k.startsWith('on') && typeof attrs[k] === 'function') {
          node.addEventListener(k.slice(2).toLowerCase(), attrs[k]);
        } else {
          node.setAttribute(k, attrs[k]);
        }
      }
    }
    if (children) {
      for (const c of children) if (c != null) node.appendChild(c);
    }
    return node;
  }

  function makeShell(host, kicker, title, hasTabs) {
    host.innerHTML = '';
    const head = el('div', { className: 'u9-head' });
    head.appendChild(el('div', { className: 'u9-title-wrap' }, [
      el('span', { className: 'u9-kicker', text: kicker }),
      el('h3', { className: 'u9-title', text: title }),
    ]));
    const tabsEl = el('div', { className: 'u9-tabs' });
    if (hasTabs) head.appendChild(tabsEl);
    const body = el('div', { className: 'u9-body' });
    host.appendChild(head);
    host.appendChild(body);
    return { tabsEl, body };
  }

  /* =========================================================================
   * 9.7 — 60 FPS Frame-Budget Stress Tester & Parallel Core Scheduler
   * ========================================================================= */
  function mountSystems(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.7', '60 FPS Frame-Budget Stress Tester & Parallel Cores', true);
    let tab = 'fps';
    let cores = 2;
    let seqSetup = 4; // sequential seconds that cannot be parallelized
    let parWork = 24; // parallelizable task-seconds
    let rafId = null;

    const loads = {
      getComp: false,
      findObj: false,
      physics: false,
      shadows: false,
      cached: false,
    };

    function computeMs() {
      let cpu = 3.2;
      let gpu = 3.8;
      if (loads.getComp) cpu += loads.cached ? 0.3 : 6.4;
      if (loads.findObj) cpu += loads.cached ? 0.2 : 9.5;
      if (loads.physics) cpu += 6.2;
      if (loads.shadows) gpu += 8.4;
      return { cpu: Number(cpu.toFixed(1)), gpu: Number(gpu.toFixed(1)), total: Number((cpu + gpu).toFixed(1)) };
    }

    function stopAnim() {
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    }

    function render() {
      stopAnim();
      tabsEl.innerHTML = '';
      [
        ['fps', '60 FPS Frame Budget Lab'],
        ['parallel', 'Parallel Core Speedup'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'fps') {
        const { cpu, gpu, total } = computeMs();
        const fps = Math.min(60, Math.max(5, Math.round(1000 / Math.max(16.67, total))));
        const over = total > 16.67;

        const toggles = el('div', { className: 'u9-row' });
        [
          ['getComp', 'GetComponent() in Update() (+6.4ms CPU)'],
          ['findObj', 'FindFirstObjectByType() per frame (+9.5ms CPU)'],
          ['physics', '200 Dynamic 3D Cubes (+6.2ms CPU)'],
          ['shadows', '4K Soft Shadows (+8.4ms GPU)'],
          ['cached', 'Cache Lookups in Start() (Fixes CPU spike!)'],
        ].forEach(([k, label]) => {
          toggles.appendChild(el('button', {
            type: 'button',
            className: 'u9-btn' + (loads[k] ? (k === 'cached' ? ' good' : ' warn') : ''),
            text: (loads[k] ? '✓ ' : '+ ') + label,
            onClick: () => { loads[k] = !loads[k]; render(); },
          }));
        });
        body.appendChild(toggles);

        const pct = Math.min(100, Math.round((total / 33.3) * 100));
        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'CPU Time' }), el('div', { className: 'u9-kpi-val', text: `${cpu} ms` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'GPU Time' }), el('div', { className: 'u9-kpi-val', text: `${gpu} ms` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Total Frame' }), el('div', { className: 'u9-kpi-val', style: `color:${over ? 'var(--trap)' : 'var(--guide)'};`, text: `${total} / 16.67 ms` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Live FPS' }), el('div', { className: 'u9-kpi-val', style: `color:${fps < 55 ? 'var(--trap)' : 'var(--guide)'};`, text: `${fps} FPS` })]),
        ]));

        const meter = el('div', { className: 'u9-meter', style: 'height:18px;margin-bottom:0.75rem;' }, [
          el('div', { className: 'u9-meter-fill', style: `width:${pct}%;background:${over ? 'var(--trap)' : 'var(--guide)'};` }),
          el('div', { style: 'position:absolute;left:50%;top:0;bottom:0;width:2px;background:#fff;opacity:0.85;', title: '16.67 ms (60 FPS budget)' }),
        ]);
        body.appendChild(meter);

        const canvas = el('canvas', { className: 'u9-canvas', width: '560', height: '110' });
        body.appendChild(canvas);
        body.appendChild(el('div', {
          className: 'u9-banner ' + (over ? 'bad' : 'ok'),
          text: over
            ? `STUTTER! Frame took ${total} ms (over the 16.67 ms 60-FPS budget), dropping the rolling ball below to ${fps} FPS.`
            : `Smooth 60 FPS! Total frame (${total} ms) fits comfortably inside the 16.67 ms budget.`,
        }));

        // Animate a rolling 3D-shaded ball throttled to simulated FPS
        const ctx = canvas.getContext('2d');
        let lastDraw = performance.now();
        let x = 40;
        let dir = 1;
        const stepMs = 1000 / fps;
        function tick(now) {
          if (!document.body.contains(canvas)) return;
          if (now - lastDraw >= stepMs) {
            const dt = Math.min(0.1, (now - lastDraw) / 1000);
            lastDraw = now;
            x += dir * 180 * dt;
            if (x > canvas.width - 30) { x = canvas.width - 30; dir = -1; }
            if (x < 30) { x = 30; dir = 1; }
            ctx.fillStyle = '#12151c';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            ctx.strokeStyle = '#2d3544';
            ctx.beginPath(); ctx.moveTo(0, 84); ctx.lineTo(canvas.width, 84); ctx.stroke();
            const grad = ctx.createRadialGradient(x - 6, 54, 4, x, 62, 22);
            grad.addColorStop(0, '#9bd2ff');
            grad.addColorStop(1, over ? '#c94c4c' : '#2a68b8');
            ctx.fillStyle = grad;
            ctx.beginPath(); ctx.arc(x, 62, 22, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#9aa8bd';
            ctx.font = '12px monospace';
            ctx.fillText(`Simulated Viewport: ${fps} FPS`, 12, 20);
          }
          rafId = requestAnimationFrame(tick);
        }
        rafId = requestAnimationFrame(tick);
      } else {
        const seqTotal = seqSetup + parWork;
        const parTotal = Number((seqSetup + parWork / cores).toFixed(2));
        const speedup = (seqTotal / parTotal).toFixed(2);

        body.appendChild(el('div', { className: 'u9-row' }, [
          el('span', { className: 'u9-mono', text: 'CPU Cores:' }),
          ...[1, 2, 4, 8].map((c) => el('button', {
            type: 'button',
            className: 'u9-btn' + (cores === c ? ' primary' : ''),
            text: `${c} Core${c > 1 ? 's' : ''}`,
            onClick: () => { cores = c; render(); },
          })),
        ]));

        body.appendChild(el('div', { className: 'u9-slider-row' }, [
          el('strong', { text: 'Serial part' }),
          el('input', { type: 'range', min: '0', max: '12', value: String(seqSetup), onInput: (e) => { seqSetup = Number(e.target.value); render(); } }),
          el('span', { className: 'u9-mono', text: `${seqSetup}s` }),
        ]));
        body.appendChild(el('div', { className: 'u9-slider-row' }, [
          el('strong', { text: 'Parallel' }),
          el('input', { type: 'range', min: '8', max: '48', step: '4', value: String(parWork), onInput: (e) => { parWork = Number(e.target.value); render(); } }),
          el('span', { className: 'u9-mono', text: `${parWork}s` }),
        ]));

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: '1-Core Time' }), el('div', { className: 'u9-kpi-val', text: `${seqTotal}s` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: `${cores}-Core Time` }), el('div', { className: 'u9-kpi-val', style: 'color:var(--guide);', text: `${parTotal}s` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Speedup' }), el('div', { className: 'u9-kpi-val', style: 'color:var(--accent);', text: `${speedup}×` })]),
        ]));

        body.appendChild(el('div', {
          className: 'u9-banner',
          text: `Amdahl's Law in action: even with 8 cores, the ${seqSetup}s sequential bottleneck cannot be split—so speedup caps below 8×!`,
        }));
      }
    }
    render();
  }

  /* =========================================================================
   * 9.8 — Clickable Packet-Switching & Cable-Cut Network Simulator
   * ========================================================================= */
  function mountInternet(host) {
    const { body } = makeShell(host, 'Interactive Lab 9.8', 'Packet-Switching & Cable-Cut Fault-Tolerance Simulator', false);
    const NODES = {
      PC:  { x: 60,  y: 130, label: 'Your PC' },
      R1:  { x: 185, y: 55,  label: 'R1' },
      R2:  { x: 185, y: 205, label: 'R2' },
      R3:  { x: 325, y: 55,  label: 'R3' },
      R4:  { x: 325, y: 130, label: 'R4' },
      R5:  { x: 325, y: 205, label: 'R5' },
      SRV: { x: 470, y: 130, label: 'GitHub' },
    };
    const LINKS = [
      ['PC', 'R1'], ['PC', 'R2'],
      ['R1', 'R3'], ['R1', 'R4'],
      ['R2', 'R4'], ['R2', 'R5'],
      ['R3', 'R4'], ['R4', 'R5'],
      ['R3', 'SRV'], ['R4', 'SRV'], ['R5', 'SRV'],
    ];
    let cutSet = new Set();
    let proto = 'TCP';
    let domain = 'aramansell.github.io';
    let logLines = ['Click any gray cable line to CUT or RESTORE it, then click Send 4 Packets.'];
    let activePaths = [];

    function findAllPaths() {
      const paths = [];
      const adj = {};
      Object.keys(NODES).forEach((k) => { adj[k] = []; });
      LINKS.forEach(([a, b], idx) => {
        if (!cutSet.has(idx)) { adj[a].push(b); adj[b].push(a); }
      });
      function dfs(cur, target, visited, path) {
        if (paths.length > 24 || path.length > 6) return;
        if (cur === target) { paths.push([...path]); return; }
        for (const nxt of adj[cur]) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            path.push(nxt);
            dfs(nxt, target, visited, path);
            path.pop();
            visited.delete(nxt);
          }
        }
      }
      dfs('PC', 'SRV', new Set(['PC']), ['PC']);
      paths.sort((a, b) => a.length - b.length);
      return paths;
    }

    function sendPackets() {
      const paths = findAllPaths();
      activePaths = [];
      const dnsIp = '185.199.108.153';
      if (paths.length === 0) {
        logLines = [
          `DNS lookup for ${domain} -> ${dnsIp}`,
          'ROUTING FAILED: Zero connected paths from Your PC to GitHub! Every route was severed.',
        ];
        render();
        return;
      }

      logLines = [`DNS resolved ${domain} -> ${dnsIp} (TTL cached). Sending 4 packets via ${proto}:`];
      for (let p = 1; p <= 4; p++) {
        const chosen = paths[(p - 1) % Math.min(3, paths.length)];
        activePaths.push(chosen);
        const dropUdp = proto === 'UDP' && p === 3 && Math.random() < 0.7;
        if (dropUdp) {
          logLines.push(`Packet #${p}/4 (${chosen.join(' → ')}) — DROPPED in transit (UDP skips resend!)`);
        } else {
          logLines.push(`Packet #${p}/4 (${chosen.join(' → ')}) — arrived${proto === 'TCP' ? ' + ACK confirmed' : ''}`);
        }
      }
      if (proto === 'TCP') {
        logLines.push('TCP reassembled packets [1, 2, 3, 4] in exact order even across different paths!');
      } else {
        logLines.push('UDP delivered lowest latency, with no guarantee of order or lost packet #3.');
      }
      render();
    }

    function render() {
      body.innerHTML = '';
      const controls = el('div', { className: 'u9-row' }, [
        el('input', {
          type: 'text',
          className: 'u9-input',
          value: domain,
          onInput: (e) => { domain = e.target.value; },
        }),
        ['TCP', 'UDP'].map((m) => el('button', {
          type: 'button',
          className: 'u9-btn' + (proto === m ? ' primary' : ''),
          text: m === 'TCP' ? 'TCP (Reliable + Reorder)' : 'UDP (Fast / Lossy)',
          onClick: () => { proto = m; render(); },
        })),
        el('button', { type: 'button', className: 'u9-btn good', text: 'Send 4 Packets', onClick: sendPackets }),
        el('button', { type: 'button', className: 'u9-btn', text: 'Repair All Cables', onClick: () => { cutSet.clear(); activePaths = []; logLines = ['All links restored.']; render(); } }),
      ].flat());
      body.appendChild(controls);

      const svg = svgEl('svg', { className: 'u9-net-svg', viewBox: '0 0 540 260' });
      LINKS.forEach(([a, b], idx) => {
        const na = NODES[a], nb = NODES[b];
        const isCut = cutSet.has(idx);
        const onActive = !isCut && activePaths.some((p) => {
          for (let i = 0; i < p.length - 1; i++) {
            if ((p[i] === a && p[i + 1] === b) || (p[i] === b && p[i + 1] === a)) return true;
          }
          return false;
        });
        const line = svgEl('line', {
          x1: String(na.x), y1: String(na.y), x2: String(nb.x), y2: String(nb.y),
          class: 'u9-link-line' + (isCut ? ' cut' : ''),
          style: onActive ? 'stroke:#4fc98a;stroke-width:5;' : '',
          onClick: () => {
            if (cutSet.has(idx)) cutSet.delete(idx);
            else cutSet.add(idx);
            activePaths = [];
            render();
          },
        });
        svg.appendChild(line);
      });

      Object.keys(NODES).forEach((k) => {
        const n = NODES[k];
        const isEnd = k === 'PC' || k === 'SRV';
        svg.appendChild(svgEl('circle', {
          cx: String(n.x), cy: String(n.y), r: isEnd ? '24' : '18',
          fill: k === 'PC' ? '#2c5a8a' : (k === 'SRV' ? '#2b6e4e' : '#252a34'),
          stroke: '#8ab4e8', 'stroke-width': '2',
        }));
        svg.appendChild(svgEl('text', {
          x: String(n.x), y: String(n.y + 4),
          'text-anchor': 'middle', fill: '#fff', 'font-size': '11', 'font-family': 'sans-serif', 'font-weight': '700',
          text: n.label,
        }));
      });
      body.appendChild(svg);

      const pathsNow = findAllPaths();
      body.appendChild(el('div', {
        className: 'u9-banner ' + (pathsNow.length === 0 ? 'bad' : 'ok'),
        text: pathsNow.length === 0
          ? `DISCONNECTED! You cut ${cutSet.size} cable(s) and severed every path to GitHub.`
          : `Fault-tolerance check: ${pathsNow.length} valid route(s) still exist (${cutSet.size} cable(s) cut). Challenge: what is the MINIMUM number of cuts to isolate GitHub?`,
      }));

      const logBox = el('div', {
        className: 'u9-mono',
        style: 'background:#13151a;border:1px solid var(--border);border-radius:6px;padding:0.65rem 0.8rem;',
      });
      logLines.forEach((l) => logBox.appendChild(el('div', { text: l })));
      body.appendChild(logBox);
    }
    render();
  }

  /* =========================================================================
   * 9.9 — Codebreaker & Public-Key Padlock Sandbox
   * ========================================================================= */
  function mountEncryption(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.9', 'Codebreaker Brute-Force & Public-Key Padlock Lab', true);
    let tab = 'caesar';
    let plain = 'UNITY ROCKS';
    let shift = 5;
    let bruteShow = false;
    let padlockStep = 0;
    let tlsStep = 0;

    function caesar(str, k) {
      return str.toUpperCase().replace(/[A-Z]/g, (ch) =>
        String.fromCharCode(((ch.charCodeAt(0) - 65 + k + 26) % 26) + 65)
      );
    }

    const PADLOCK_STEPS = [
      { title: '1. Bob creates two linked keys', desc: 'Bob keeps his PRIVATE key in his pocket (never sent over the wire) and makes copies of his OPEN PUBLIC PADLOCK for anyone.' },
      { title: '2. Bob sends his open Public Padlock over the internet', desc: 'Eve intercepts the wire and sees the open padlock! Can Eve read anything yet? No—it is just an empty open lock.' },
      { title: '3. Alice locks her secret ("HP=100") with Bob\'s Public Padlock', desc: 'Alice snaps Bob\'s public padlock shut on the box. Once locked, NOT EVEN ALICE can unlock it with the public key!' },
      { title: '4. Eve intercepts the locked box in transit', desc: 'Eve has the locked box AND a copy of Bob\'s public padlock—still useless! Only Bob\'s private key turns the tumblers.' },
      { title: '5. Bob opens the box with his Private Key', desc: 'Bob never had to meet Alice in person to share a secret password. Public key locks; Private key unlocks.' },
    ];

    const TLS_STEPS = [
      '1. ClientHello: Your browser connects to github.com and asks for a secure TLS session.',
      '2. Certificate: GitHub sends its TLS certificate + PUBLIC key, signed by a trusted Certificate Authority (not a fake impostor).',
      '3. Key Exchange: Your browser creates a fast random SYMMETRIC session key, locks it with GitHub\'s PUBLIC key, and sends it.',
      '4. Encrypted Tunnel: GitHub unlocks the session key with its PRIVATE key. Now both sides encrypt fast using that shared session key!',
    ];

    function render() {
      tabsEl.innerHTML = '';
      [
        ['caesar', 'Symmetric + Brute Force'],
        ['padlock', 'Public-Key Padlock'],
        ['tls', 'HTTPS / TLS Handshake'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'caesar') {
        const cipher = caesar(plain, shift);
        body.appendChild(el('div', { className: 'u9-row' }, [
          el('label', { className: 'u9-mono', text: 'Message:' }),
          el('input', {
            type: 'text', className: 'u9-input', value: plain,
            onInput: (e) => { plain = e.target.value; render(); },
          }),
          el('label', { className: 'u9-mono', text: `Shift Key: +${shift}` }),
          el('input', {
            type: 'range', min: '1', max: '25', value: String(shift),
            onInput: (e) => { shift = Number(e.target.value); render(); },
          }),
          el('button', {
            type: 'button',
            className: 'u9-btn danger',
            text: bruteShow ? 'Hide Brute Force' : 'Brute-Force All 25 Keys!',
            onClick: () => { bruteShow = !bruteShow; render(); },
          }),
        ]));

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Plaintext' }), el('div', { className: 'u9-kpi-val', text: plain.toUpperCase() || '—' })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Ciphertext' }), el('div', { className: 'u9-kpi-val', style: 'color:var(--warn);', text: cipher || '—' })]),
        ]));

        if (bruteShow) {
          const list = el('div', { className: 'u9-table-wrap', style: 'max-height:170px;padding:0.5rem 0.75rem;' });
          for (let k = 1; k <= 25; k++) {
            const guess = caesar(cipher, -k);
            const hit = k === shift;
            list.appendChild(el('div', {
              className: 'u9-mono',
              style: hit ? 'color:var(--guide);font-weight:700;' : 'color:var(--muted);',
              text: `Try shift -${String(k).padStart(2, '0')}: ${guess}${hit ? '   <-- CRACKED!' : ''}`,
            }));
          }
          body.appendChild(list);
          body.appendChild(el('div', {
            className: 'u9-banner bad',
            text: 'Only 25 possible keys! A computer tests all 25 in microseconds. AES-256 uses 2^256 keys—too huge to brute force.',
          }));
        }
      } else if (tab === 'padlock') {
        const st = PADLOCK_STEPS[padlockStep];
        body.appendChild(el('div', { className: 'u9-row' }, PADLOCK_STEPS.map((_, idx) => el('button', {
          type: 'button',
          className: 'u9-btn' + (padlockStep === idx ? ' primary' : ''),
          text: `Step ${idx + 1}`,
          onClick: () => { padlockStep = idx; render(); },
        }))));

        const stage = el('div', { className: 'u9-grid-2' }, [
          el('div', { className: 'u9-card' }, [
            el('h4', { text: 'Alice (Sender)' }),
            el('p', { className: 'u9-mono', text: padlockStep >= 2 ? 'Locked "HP=100" using Bob\'s Public Key' : 'Holds secret: "HP=100"' }),
          ]),
          el('div', { className: 'u9-card' }, [
            el('h4', { text: 'Eve (Eavesdropper on Wire)' }),
            el('p', {
              className: 'u9-mono',
              style: 'color:' + (padlockStep >= 3 ? 'var(--guide)' : 'var(--muted)') + ';',
              text: padlockStep === 0 ? 'Waiting...' : (padlockStep < 3 ? 'Sees Bob\'s open Public Lock' : 'Has locked box + Public Lock — STILL CANNOT OPEN IT!'),
            }),
          ]),
          el('div', { className: 'u9-card' }, [
            el('h4', { text: 'Bob (Receiver)' }),
            el('p', {
              className: 'u9-mono',
              style: 'color:' + (padlockStep === 4 ? 'var(--guide)' : 'var(--accent)') + ';',
              text: padlockStep === 4 ? 'Unlocked with Private Key -> "HP=100"!' : 'Keeps Private Key secret in pocket',
            }),
          ]),
        ]);
        body.appendChild(stage);
        body.appendChild(el('div', { className: 'u9-banner ok' }, [
          el('strong', { text: st.title + ': ' }),
          document.createTextNode(st.desc),
        ]));
      } else {
        body.appendChild(el('div', { className: 'u9-row' }, TLS_STEPS.map((_, i) => el('button', {
          type: 'button',
          className: 'u9-btn' + (tlsStep === i ? ' primary' : ''),
          text: `Step ${i + 1}`,
          onClick: () => { tlsStep = i; render(); },
        }))));
        TLS_STEPS.forEach((txt, i) => {
          body.appendChild(el('div', {
            className: 'u9-banner ' + (i === tlsStep ? 'ok' : ''),
            style: i === tlsStep ? '' : 'opacity:0.55;',
            text: txt,
          }));
        });
      }
    }
    render();
  }

  /* =========================================================================
   * 9.10 — Open-Source License Checker & Studio Ethics Simulator
   * ========================================================================= */
  function mountEthics(host) {
    const { tabsEl, body } = makeShell(host, 'Interactive Lab 9.10', 'License Verdict Checker & Game Studio Ethics Lab', true);
    let tab = 'license';
    let lic = 'MIT';
    let useCase = 'commercial_closed';

    const LICENSES = {
      MIT: { name: 'MIT License', allowClosed: true, shareAlike: false, commercial: true, needsCredit: true },
      Apache: { name: 'Apache 2.0', allowClosed: true, shareAlike: false, commercial: true, needsCredit: true },
      GPL3: { name: 'GNU GPL v3', allowClosed: false, shareAlike: true, commercial: true, needsCredit: true },
      CCBY: { name: 'CC BY 4.0', allowClosed: true, shareAlike: false, commercial: true, needsCredit: true },
      CCBYNC: { name: 'CC BY-NC (Non-Commercial)', allowClosed: true, shareAlike: false, commercial: false, needsCredit: true },
      ARR: { name: 'All Rights Reserved (No License)', allowClosed: false, shareAlike: false, commercial: false, needsCredit: true },
    };

    const USES = [
      ['commercial_closed', 'Sell game commercially (closed source, WITH credit)'],
      ['open_fork', 'Fork publicly on GitHub WITH credit & license file'],
      ['no_credit', 'Copy & ship WITHOUT crediting the original author'],
      ['free_mod', 'Release a free modified build WITH credit'],
    ];

    const toggles = {
      a11y: true,
      credits: true,
      lootbox: false,
      telemetry: false,
      drm: false,
      uncreditedAi: false,
    };

    function evaluateLicense() {
      const L = LICENSES[lic];
      if (lic === 'ARR') {
        return { ok: false, msg: 'NOT ALLOWED: A public GitHub repo with no license file defaults to All Rights Reserved copyright. Ask permission before copying.' };
      }
      if (useCase === 'no_credit') {
        return { ok: false, msg: `VIOLATION: ${L.name} requires preserving copyright/attribution notices. Removing credit violates the license.` };
      }
      if (useCase === 'commercial_closed') {
        if (!L.commercial) return { ok: false, msg: `VIOLATION: ${L.name} forbids commercial sales!` };
        if (L.shareAlike) return { ok: false, msg: `VIOLATION (Copyleft): ${L.name} lets you sell, but you MUST release your game's modified source code under GPL too.` };
        return { ok: true, msg: `ALLOWED: ${L.name} permits commercial & closed-source builds as long as you keep the license/attribution notice.` };
      }
      return { ok: true, msg: `ALLOWED: ${L.name} permits modifying and sharing with attribution!` };
    }

    function render() {
      tabsEl.innerHTML = '';
      [
        ['license', 'Open-Source License Checker'],
        ['studio', 'Ship-It Studio Ethics Sim'],
      ].forEach(([id, label]) => {
        tabsEl.appendChild(el('button', {
          type: 'button',
          className: 'u9-tab' + (tab === id ? ' active' : ''),
          text: label,
          onClick: () => { tab = id; render(); },
        }));
      });

      body.innerHTML = '';
      if (tab === 'license') {
        body.appendChild(el('div', { className: 'u9-row' }, [
          el('strong', { text: '1. Asset / Repo License:' }),
          ...Object.keys(LICENSES).map((k) => el('button', {
            type: 'button',
            className: 'u9-btn' + (lic === k ? ' primary' : ''),
            text: LICENSES[k].name,
            onClick: () => { lic = k; render(); },
          })),
        ]));
        body.appendChild(el('div', { className: 'u9-row' }, [
          el('strong', { text: '2. What You Want to Do:' }),
          ...USES.map(([u, label]) => el('button', {
            type: 'button',
            className: 'u9-btn' + (useCase === u ? ' primary' : ''),
            text: label,
            onClick: () => { useCase = u; render(); },
          })),
        ]));
        const res = evaluateLicense();
        body.appendChild(el('div', { className: 'u9-banner ' + (res.ok ? 'ok' : 'bad'), text: res.msg }));
      } else {
        const items = [
          ['a11y', 'Colorblind Shapes + Remappable Keys (+Accessibility, +Trust)'],
          ['credits', 'Full Credits Screen for Borrowed Assets (+Trust, -Legal Risk)'],
          ['lootbox', 'Paid Random Loot Boxes Aimed at Teens (-Trust, +Legal Risk)'],
          ['telemetry', 'Collect Background GPS Location Silently (-Privacy, -Trust)'],
          ['drm', 'Always-Online DRM for Single-Player Game (-Accessibility/Divide, -Trust)'],
          ['uncreditedAi', 'Ship Scraped Uncredited Art/Code (-Trust, +Legal Risk)'],
        ];
        items.forEach(([k, lbl]) => {
          body.appendChild(el('div', { style: 'margin:0.3rem 0;' }, [
            el('button', {
              type: 'button',
              className: 'u9-btn' + (toggles[k] ? (k === 'a11y' || k === 'credits' ? ' good' : ' danger') : ''),
              text: (toggles[k] ? 'ENABLED: ' : 'DISABLED: ') + lbl,
              onClick: () => { toggles[k] = !toggles[k]; render(); },
            }),
          ]));
        });

        let trust = 60, a11y = 50, privacy = 85, risk = 15;
        if (toggles.a11y) { a11y += 45; trust += 15; }
        if (toggles.credits) { trust += 15; risk -= 10; }
        if (toggles.lootbox) { trust -= 25; risk += 35; }
        if (toggles.telemetry) { privacy -= 65; trust -= 20; risk += 30; }
        if (toggles.drm) { a11y -= 25; trust -= 20; }
        if (toggles.uncreditedAi) { trust -= 20; risk += 40; }
        const clamp = (v) => Math.max(0, Math.min(100, v));

        body.appendChild(el('div', { className: 'u9-kpis' }, [
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Player Trust' }), el('div', { className: 'u9-kpi-val', text: `${clamp(trust)}%` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Accessibility' }), el('div', { className: 'u9-kpi-val', text: `${clamp(a11y)}%` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Privacy Safety' }), el('div', { className: 'u9-kpi-val', text: `${clamp(privacy)}%` })]),
          el('div', { className: 'u9-kpi' }, [el('div', { className: 'u9-kpi-label', text: 'Legal / Ethical Risk' }), el('div', { className: 'u9-kpi-val', style: `color:${clamp(risk) > 40 ? 'var(--trap)' : 'var(--guide)'};`, text: `${clamp(risk)}%` })]),
        ]));
      }
    }
    render();
  }

  const REGISTRY = {
    systems: mountSystems,
    internet: mountInternet,
    encryption: mountEncryption,
    ethics: mountEthics,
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
