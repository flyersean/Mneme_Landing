/* =========================================================
   Mneme Landing Page — Interactive Substrate Animations
   ========================================================= */

// 1. Background animated vector-memory constellation
(() => {
  const canvas = document.getElementById('memory-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, nodes;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
    const count = Math.min(54, Math.floor((w * h) / 26000));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: 1.3 + Math.random() * 1.6,
      hue: Math.random() > 0.78 ? '#f59e0b' : '#22d3ee'
    }));
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145) {
          ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dist / 145) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = a.hue;
      ctx.globalAlpha = 0.65;
      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    requestAnimationFrame(draw);
  };

  window.addEventListener('resize', resize);
  resize();
  draw();
})();

// 2. Hero live telemetry log stream
(() => {
  const el = document.getElementById('hero-log');
  if (!el) return;
  const events = [
    { cls: 'tag-mem', tag: '[FAISS]', msg: 'sim=0.78 >= floor(0.45) -> injected mem_179626 [src:user]' },
    { cls: 'tag-tool', tag: '[TOOLS]', msg: 'parallel read_file + search_memory completed in 42ms' },
    { cls: 'tag-jev', tag: '[DECIDE]', msg: 'typesafe/jev-1.13 -> belief_supersession: KEEP (p=0.94)' },
    { cls: 'tag-grade', tag: '[GRADE:A]', msg: 'all specific claims sourced; 0 fabrications detected' },
    { cls: 'tag-mem', tag: '[MODEL]', msg: 'models.dev cache fresh · swapped to ollama/qwen3:32b' },
    { cls: 'tag-tool', tag: '[HARNESS]', msg: 'run_8f42a1 stage 02_build -> check.md PASS' }
  ];

  let idx = 0;
  const pushRow = () => {
    const item = events[idx % events.length];
    idx++;
    const row = document.createElement('div');
    row.className = 'log-row';
    row.innerHTML = `<span class="log-tag ${item.cls}">${item.tag}</span><span>${item.msg}</span>`;
    el.appendChild(row);
    while (el.children.length > 5) el.removeChild(el.firstChild);
  };

  for (let i = 0; i < 4; i++) pushRow();
  setInterval(pushRow, 2400);
})();

// 3. Interactive Architecture Flow Diagram
(() => {
  const flows = {
    memory: {
      edges: ['path-client-proxy', 'path-proxy-memory', 'path-proxy-model'],
      nodes: ['client', 'proxy', 'memory', 'model'],
      steps: [
        '1. Client sends /v1/chat/completions',
        '2. FAISS queries 1024-dim index (>= inject_min_similarity)',
        '3. Provenance tags attached ([src:user] vs [UNVERIFIED])',
        '4. Model responds & turn is labeled + archived'
      ]
    },
    tools: {
      edges: ['path-client-proxy', 'path-proxy-model', 'path-proxy-disk'],
      nodes: ['client', 'proxy', 'model', 'disk'],
      steps: [
        '1. Model emits parallel read-only tool calls',
        '2. Proxy executes bash / read_file / web_search / MCP',
        '3. Results tagged [src:tool] and fed back in same turn',
        '4. Provenance grader verifies citations before saving'
      ]
    },
    harness: {
      edges: ['path-client-proxy', 'path-proxy-disk', 'path-proxy-model'],
      nodes: ['client', 'proxy', 'disk', 'model'],
      steps: [
        '1. /run <goal> creates ICM folder + harness.db ledger',
        '2. Stages run with scoped workspace/ cwd + CONTEXT.md',
        '3. Verification gate writes check.md (PASS / FAIL)',
        '4. Checkpoints survive restarts, pauses, and replans'
      ]
    },
    swarm: {
      edges: ['path-client-proxy', 'path-proxy-model', 'path-proxy-disk'],
      nodes: ['client', 'proxy', 'model', 'disk'],
      steps: [
        '1. swarm_orchestrator reads swarm_config.yaml',
        '2. Agents talk over HTTP to separate model proxies',
        '3. Shared blackboard files on disk pass state cleanly',
        '4. goto / if branching loops until critic approves'
      ]
    }
  };

  const traceEl = document.getElementById('arch-trace');
  const btns = document.querySelectorAll('.arch-btn');
  const allEdges = document.querySelectorAll('.arch-edge');
  const allNodes = document.querySelectorAll('.arch-node');
  const pkts = [
    document.getElementById('pkt-1'),
    document.getElementById('pkt-2'),
    document.getElementById('pkt-3')
  ];

  let activeEdges = flows.memory.edges;

  const setFlow = (key) => {
    const f = flows[key];
    activeEdges = f.edges;
    btns.forEach(b => {
      const on = b.dataset.flow === key;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on);
    });
    allEdges.forEach(e => e.classList.toggle('active-edge', f.edges.includes(e.id)));
    allNodes.forEach(n => n.classList.toggle('highlight', f.nodes.includes(n.dataset.node)));
    traceEl.innerHTML = f.steps.map(s => `<span class="trace-step">${s}</span>`).join('');
  };

  btns.forEach(b => b.addEventListener('click', () => setFlow(b.dataset.flow)));
  setFlow('memory');

  // Animate glowing packets along active SVG paths
  let t = 0;
  const tick = () => {
    t = (t + 0.008) % 1;
    pkts.forEach((pkt, i) => {
      const edgeId = activeEdges[i % activeEdges.length];
      const path = document.getElementById(edgeId);
      if (!path || !pkt) return;
      const len = path.getTotalLength();
      const pt = path.getPointAtLength(((t + i * 0.33) % 1) * len);
      pkt.setAttribute('cx', pt.x);
      pkt.setAttribute('cy', pt.y);
      pkt.style.opacity = '1';
    });
    requestAnimationFrame(tick);
  };
  tick();
})();

// 4. Interactive Memory & Provenance Floor Lab
(() => {
  const chunks = [
    {
      id: 'mem_1796701',
      sim: 0.79,
      src: 'src:user',
      unverified: false,
      flagged: false,
      text: 'Reference similarity floors: qwen3-embedding-8b ~0.45, voyage-4-lite ~0.62, snowflake-arctic-embed2 ~0.45.'
    },
    {
      id: 'mem_1796420',
      sim: 0.61,
      src: 'src:page:docs',
      unverified: false,
      flagged: false,
      text: 'Keep strategy_min_similarity below inject_min_similarity so learned directives still surface during recall.'
    },
    {
      id: 'mem_1795884',
      sim: 0.49,
      src: 'src:model',
      unverified: true,
      flagged: false,
      text: 'Model claim from prior session: "Setting floor to 0.30 usually helps with broad brainstorming." Re-injected as [UNVERIFIED] so it cannot bootstrap into fact.'
    },
    {
      id: 'mem_1794102',
      sim: 0.34,
      src: 'src:model',
      unverified: true,
      flagged: true,
      text: 'Unrelated tangent about Docker networking ports on a remote pod — blocked by the similarity floor.'
    }
  ];

  const slider = document.getElementById('sim-slider');
  const valEl = document.getElementById('sim-value');
  const listEl = document.getElementById('chunk-list');
  const sumEl = document.getElementById('lab-summary');
  if (!slider || !listEl) return;

  const render = () => {
    const floor = parseFloat(slider.value);
    valEl.textContent = floor.toFixed(2);
    let injected = 0;

    listEl.innerHTML = chunks.map(c => {
      const pass = c.sim >= floor;
      if (pass) injected++;
      return `
        <div class="chunk-card ${pass ? 'injected' : 'filtered'}">
          <div class="chunk-meta">
            <span class="pill pill-sim">sim:${c.sim.toFixed(2)}</span>
            <span class="pill pill-obs">[${c.src}]</span>
            ${c.unverified ? '<span class="pill pill-unv">[UNVERIFIED]</span>' : ''}
            ${c.flagged ? '<span class="pill pill-flag">[FLAGGED]</span>' : ''}
            <span class="${pass ? 'pill-status-in' : 'pill-status-out'}">${pass ? '✓ INJECTED' : '✕ BLOCKED'}</span>
          </div>
          <p class="chunk-text">${c.text}</p>
        </div>
      `;
    }).join('');

    sumEl.innerHTML = `At floor <strong>${floor.toFixed(2)}</strong>: <strong>${injected} of ${chunks.length}</strong> chunks enter context. ${
      floor < 0.36
        ? 'Low floor admits noisy or unrelated chunks.'
        : floor > 0.65
          ? 'Strict floor keeps only near-exact matches.'
          : 'Sweet spot: high-signal memory enters, irrelevant recall stays out.'
    }`;
  };

  slider.addEventListener('input', render);
  render();
})();

// 5. Real Screenshots Gallery + Lightbox
(() => {
  const shots = {
    chat: {
      url: 'http://localhost:8080/chat',
      live: 'http://localhost:8080/chat',
      img: 'assets/chat.png',
      title: 'Chat Workspace (/chat)',
      desc: 'Live model badge, 25 proxy-intercepted slash commands, a file browser, an instant model switcher, and capped DOM history for long coding sessions.',
      pills: ['Slash Commands', 'Model Switcher', 'Capped DOM']
    },
    dashboard: {
      url: 'http://localhost:8080/',
      live: 'http://localhost:8080/',
      img: 'assets/dashboard.png',
      title: 'System Dashboard (/)',
      desc: 'Live model, embedder, and chunk-health status, with one-click navigation to every subsystem page.',
      pills: ['Live Status', '13 UI Pages', 'Themeable']
    },
    memory: {
      url: 'http://localhost:8080/memory',
      live: 'http://localhost:8080/memory',
      img: 'assets/memory.png',
      title: 'Memory & Curation (/memory)',
      desc: 'Search, filter, inspect provenance grades, flag suspect claims, and reversibly remove stored chunks with a full audit log.',
      pills: ['FAISS Search', 'Provenance', 'Reversible Curation']
    },
    runs: {
      url: 'http://localhost:8080/runs/ui',
      live: 'http://localhost:8080/runs/ui',
      img: 'assets/runs.png',
      title: 'Agent Harness (/runs/ui)',
      desc: 'Inspect durable multi-step runs, ICM stage folders, verification gates, event logs, approvals, and cron-style scheduled jobs.',
      pills: ['ICM Workspace', 'Checkpoints', 'Scheduler']
    },
    skills: {
      url: 'http://localhost:8080/skills/ui',
      live: 'http://localhost:8080/skills/ui',
      img: 'assets/skills.png',
      title: 'Skills & 40 Tools (/skills/ui)',
      desc: 'Manage 19 versioned SKILL.md playbooks, toggle any of the 40 built-in tools live, inspect saved scripts, and hot-add MCP servers.',
      pills: ['40 Built-in Tools', '19 Skills', 'Live MCP']
    },
    canvas: {
      url: 'http://localhost:9090/',
      live: 'http://localhost:9090/',
      img: 'assets/canvas.png',
      title: 'Canvas IDE Extension (:9090)',
      desc: 'Browser code editor with a live HTML/asset preview, a Python runner, console-error capture into Problems, multi-file scaffolding, and a split AI diff.',
      pills: ['Live Preview', 'Problems Panel', 'Split Diff']
    }
  };

  const tabs = document.querySelectorAll('.shot-tab');
  const img = document.getElementById('shot-img');
  const urlEl = document.getElementById('shot-url');
  const titleEl = document.getElementById('shot-title');
  const descEl = document.getElementById('shot-desc');
  const pillsEl = document.getElementById('shot-pills');
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');

  const showShot = (key) => {
    const s = shots[key];
    if (!s) return;
    tabs.forEach(t => t.classList.toggle('active', t.dataset.shot === key));
    img.style.opacity = '0.25';
    setTimeout(() => {
      img.src = s.img;
      img.alt = `${s.title} screenshot`;
      urlEl.textContent = s.url;
      urlEl.href = s.live || s.url;
      urlEl.title = `Open ${s.live || s.url} (requires Mneme running on your machine)`;
      titleEl.textContent = s.title;
      descEl.textContent = s.desc;
      pillsEl.innerHTML = s.pills.map(p => `<span>${p}</span>`).join('');
      img.style.opacity = '1';
    }, 110);
  };

  tabs.forEach(t => t.addEventListener('click', () => showShot(t.dataset.shot)));
  showShot('chat');

  const openLb = () => {
    lbImg.src = img.src;
    lightbox.hidden = false;
  };
  document.getElementById('shot-viewport')?.addEventListener('click', openLb);
  document.getElementById('shot-zoom-btn')?.addEventListener('click', openLb);
  document.getElementById('lightbox-close')?.addEventListener('click', () => (lightbox.hidden = true));
  lightbox?.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.hidden = true; });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lightbox.hidden = true; });
})();

// 6. ICM Workspace File Explorer
(() => {
  const files = {
    project: {
      name: 'PROJECT.md',
      role: 'High-level run index',
      body: `# Run run_8f42a1\nGoal: Benchmark local qwen3:32b vs deepseek on tool-use suite\nStatus: RUNNING (stage 03/04)\n\n| Stage | Folder | Gate |\n|-------|--------|------|\n| 01 | stages/01_plan/ | PASS |\n| 02 | stages/02_build/ | PASS |\n| 03 | stages/03_verify/ | RUNNING |`
    },
    shared: {
      name: '_shared/schema.json',
      role: 'Immutable references — untouched by retries',
      body: `{\n  "suite": "tool_use_v2",\n  "metrics": ["pass_rate", "citation_honesty", "p95_latency_ms"],\n  "embedder": "qwen/qwen3-embedding-8b",\n  "inject_min_similarity": 0.45\n}`
    },
    workspace: {
      name: 'workspace/',
      role: 'Scoped cwd for bash / write / edit_file',
      body: `$ pwd\n/home/sean/mneme/runs/run_8f42a1/workspace\n\n# During a run, all file writes and shell commands\n# are automatically scoped to this working directory.`
    },
    context: {
      name: 'stages/01_build/CONTEXT.md',
      role: 'Scoped task contract & verify rules',
      body: `## Task: Implement benchmark runner\n- Read _shared/schema.json\n- Write harness_bench.py inside workspace/\n- Verify: pytest -q passes with 0 failures`
    },
    check: {
      name: 'stages/01_build/check.md',
      role: 'Verification gate result',
      body: `PASS\n\nEvidence:\n- pytest -q -> 14 passed in 1.82s\n- Output artifact written to stages/01_build/output/results.json`
    },
    artifacts: {
      name: 'artifacts/report.md',
      role: 'Final deliverable produced by the run',
      body: `# Benchmark Summary\n- Local Ollama qwen3:32b: 92% pass, Grade A honesty\n- Hosted DeepSeek: 95% pass, Grade A honesty\n- Full trace archived in harness.db`
    }
  };

  const items = document.querySelectorAll('.tree-item');
  const nameEl = document.getElementById('icm-filename');
  const roleEl = document.getElementById('icm-role');
  const codeEl = document.getElementById('icm-code');

  const show = (key) => {
    const f = files[key];
    if (!f) return;
    items.forEach(i => i.classList.toggle('active', i.dataset.file === key));
    nameEl.textContent = f.name;
    roleEl.textContent = f.role;
    codeEl.textContent = f.body;
  };

  items.forEach(i => i.addEventListener('click', () => show(i.dataset.file)));
  show('project');
})();

// 7. Quickstart Tabs & Copy Buttons
(() => {
  const snippets = {
    local: `# 1. Install (prompts y/N before optional Ollama, Chromium, Hound)\ncurl -sSL -o /tmp/install.sh https://raw.githubusercontent.com/flyersean/Mneme/main/scripts/install.sh \\\n  && MNEME_BRANCH=main bash /tmp/install.sh\n\n# 2. Configure provider, models, and start the proxy\ncurl -sSL -o /tmp/setup.py https://raw.githubusercontent.com/flyersean/Mneme/main/scripts/mneme_setup.py \\\n  && MNEME_BRANCH=main python3 /tmp/setup.py\n\n# 3. Open the web workbench\nopen http://localhost:8080/chat`,
    pod: `# Run install + setup on your remote GPU pod, then on your laptop:\ncurl -sSL -o /tmp/mneme_connect.py https://raw.githubusercontent.com/flyersean/Mneme/main/scripts/mneme_connect.py \\\n  && python3 /tmp/mneme_connect.py\n\n# Opens a stay-alive SSH tunnel and prints your local URLs.`,
    sdk: `from openai import OpenAI\n\n# Point any OpenAI SDK at your local Mneme proxy\nclient = OpenAI(base_url="http://localhost:8080/v1", api_key="local")\n\nresp = client.chat.completions.create(\n    model="auto",  # uses your active Ollama or hosted model\n    messages=[{"role": "user", "content": "What did we decide about FAISS floors?"}]\n)\nprint(resp.choices[0].message.content)`
  };

  const tabs = document.querySelectorAll('.quick-tab');
  const codeEl = document.getElementById('quick-code');
  const copyBtn = document.getElementById('quick-copy');

  const setTab = (key) => {
    tabs.forEach(t => t.classList.toggle('active', t.dataset.quick === key));
    codeEl.textContent = snippets[key];
  };

  tabs.forEach(t => t.addEventListener('click', () => setTab(t.dataset.quick)));
  setTab('local');

  const copyText = (text, btn) => {
    const done = () => {
      const orig = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = orig), 1500);
    };
    const fallback = () => {
      // Clipboard API needs a secure context (https / localhost). Fall back for plain http hosts.
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (_) {
        btn.textContent = 'Select & copy';
      }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  };

  copyBtn?.addEventListener('click', () => copyText(codeEl.textContent, copyBtn));
  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', () => copyText(btn.dataset.copy, btn));
  });
})();

// 8. Smooth Menu Anchor Navigation + Active Scroll-Spy (works in srcdoc/iframe preview too)
(() => {
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .hero-actions a[href^="#"], .brand[href="#"]'));
  const topbar = document.querySelector('.topbar');
  const offset = () => (topbar ? topbar.getBoundingClientRect().height + 12 : 76);

  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;
      e.preventDefault();
      if (href === '#') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      const top = target.getBoundingClientRect().top + window.scrollY - offset();
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      try { history.replaceState(null, '', href); } catch (_) {}
    });
  });

  // Scroll-spy for top nav
  const menuLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const sections = menuLinks
    .map(a => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
    .filter(x => x.el);

  const updateActive = () => {
    const y = window.scrollY + offset() + 40;
    let current = null;
    for (const s of sections) {
      if (s.el.offsetTop <= y) current = s;
    }
    menuLinks.forEach(a => a.classList.toggle('active', current && a === current.link));
  };

  window.addEventListener('scroll', updateActive, { passive: true });
  updateActive();
})();
