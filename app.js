// ============================================================
// Joel Lalruatkima — Systems Portfolio Interactive Engine
// ============================================================

function initApp() {
  // Dismiss initial animated loading skeleton
  const skeleton = document.getElementById('portfolioSkeleton');
  if (skeleton && typeof setTimeout !== 'undefined') {
    setTimeout(() => {
      skeleton.classList.add('loaded');
      setTimeout(() => skeleton.remove(), 400);
    }, 150);
  }

  initSpotlight();
  initTerminal();
  initNav();
  init3DScene();
  initArchitecture();
  initSimulator();
  initSastSimulator();
  initVectorSimulator();
  initCopyButtons();
  initModal();
  initVideoDemo();
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
}

// ============================================================
// 1. SPOTLIGHT — Dynamic Mouse Radial Card Illumination
// ============================================================
function initSpotlight() {
  const cards = document.querySelectorAll('.spotlight-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

// ============================================================
// 3. NAVIGATION — scroll blur & responsive mobile drawer
// ============================================================
function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const mobileTermBtn = document.getElementById('mobile-terminal-btn');
  const mobileConnectBtn = document.getElementById('mobile-connect-btn');

  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
  }

  function openDrawer() {
    if (drawer && toggle) {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      toggle.classList.add('open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeDrawer() {
    if (drawer && toggle) {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  }

  if (toggle) {
    toggle.addEventListener('click', () => {
      if (drawer && drawer.classList.contains('open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.addEventListener('click', (e) => {
      if (e.target === drawer) closeDrawer();
    });
  }

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  if (mobileTermBtn) {
    mobileTermBtn.addEventListener('click', () => {
      closeDrawer();
      const openTerm = document.getElementById('open-terminal');
      if (openTerm) openTerm.click();
    });
  }

  if (mobileConnectBtn) {
    mobileConnectBtn.addEventListener('click', () => {
      closeDrawer();
      const openModal = document.getElementById('open-modal');
      if (openModal) openModal.click();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && drawer.classList.contains('open')) {
      closeDrawer();
    }
  });
}

// ============================================================
// 2. THREE.JS — Interactive 3D Pipeline Visualization
// ============================================================
function init3DScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(55, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
  camera.position.set(0, 0, 6);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // Lights - Radiant and Bright
  const ambient = new THREE.AmbientLight(0xffffff, 0.45);
  scene.add(ambient);

  const directional = new THREE.DirectionalLight(0x00f0ff, 1.3);
  directional.position.set(4, 6, 5);
  scene.add(directional);

  const pointLight1 = new THREE.PointLight(0xa78bfa, 1.5, 16);
  pointLight1.position.set(-3, 3, 4);
  scene.add(pointLight1);

  const pointLight2 = new THREE.PointLight(0x34d399, 1.2, 16);
  pointLight2.position.set(3, -2, 3);
  scene.add(pointLight2);

  // Materials with higher transmission, clarity, and luminosity
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a8a,
    metalness: 0.15,
    roughness: 0.08,
    transmission: 0.92,
    transparent: true,
    opacity: 0.88,
    reflectivity: 0.95,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  });

  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x00f0ff,
    emissive: 0x00f0ff,
    emissiveIntensity: 0.7,
    metalness: 0.9,
    roughness: 0.1,
  });

  const purpleMat = new THREE.MeshStandardMaterial({
    color: 0xa78bfa,
    emissive: 0x8b5cf6,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.2,
  });

  const greenMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.6,
    metalness: 0.8,
    roughness: 0.2,
  });

  // Central sphere — represents the RAG core
  const coreGeo = new THREE.IcosahedronGeometry(1.1, 2);
  const core = new THREE.Mesh(coreGeo, glassMat);
  scene.add(core);

  // Inner wireframe
  const wireGeo = new THREE.IcosahedronGeometry(1.15, 1);
  const wireMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, wireframe: true, transparent: true, opacity: 0.35 });
  const wireframe = new THREE.Mesh(wireGeo, wireMat);
  scene.add(wireframe);

  // Orbiting data nodes — represent pipeline stages
  const nodes = [];
  const nodeData = [
    { color: accentMat, radius: 0.12, orbit: 2.0, speed: 0.4, yOff: 0 },
    { color: purpleMat, radius: 0.14, orbit: 2.3, speed: 0.3, yOff: 0.8 },
    { color: greenMat,  radius: 0.10, orbit: 1.8, speed: 0.5, yOff: -0.6 },
    { color: accentMat, radius: 0.09, orbit: 2.6, speed: 0.25, yOff: 0.4 },
    { color: purpleMat, radius: 0.11, orbit: 2.1, speed: 0.35, yOff: -1.0 },
  ];

  nodeData.forEach((nd, i) => {
    const geo = new THREE.SphereGeometry(nd.radius, 16, 16);
    const mesh = new THREE.Mesh(geo, nd.color);
    mesh.userData = { angle: (Math.PI * 2 / nodeData.length) * i, ...nd };
    scene.add(mesh);
    nodes.push(mesh);
  });

  // Orbital ring geometry
  const ringGeo = new THREE.TorusGeometry(2.0, 0.005, 8, 100);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.1 });

  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 2;
  scene.add(ring1);

  const ringGeo2 = new THREE.TorusGeometry(2.3, 0.005, 8, 100);
  const ring2 = new THREE.Mesh(ringGeo2, ringMat.clone());
  ring2.rotation.x = Math.PI / 2.5;
  ring2.rotation.y = 0.5;
  scene.add(ring2);

  // Particles — represents data/vector space
  const particleCount = 200;
  const particlesGeo = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3]     = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }
  particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particlesMat = new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.02, transparent: true, opacity: 0.4 });
  const particles = new THREE.Points(particlesGeo, particlesMat);
  scene.add(particles);

  // Dynamic constellation connections (origin -> orbiting node)
  const lineGeo = new THREE.BufferGeometry();
  const linePositions = new Float32Array(nodeData.length * 2 * 3);
  lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.3,
    blending: THREE.AdditiveBlending
  });
  const constellation = new THREE.LineSegments(lineGeo, lineMat);
  scene.add(constellation);

  // Mouse interaction
  let mouseX = 0, mouseY = 0;
  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = canvas.clientWidth / canvas.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(canvas.clientWidth, canvas.clientHeight);
  });

  // Render loop
  function animate() {
    requestAnimationFrame(animate);
    const time = performance.now() * 0.001;

    core.rotation.x = time * 0.1 + mouseY * 0.2;
    core.rotation.y = time * 0.15 + mouseX * 0.2;
    wireframe.rotation.x = time * 0.08 + mouseY * 0.15;
    wireframe.rotation.y = -time * 0.12 + mouseX * 0.15;

    const posAttr = lineGeo.attributes.position;
    nodes.forEach((n, idx) => {
      n.userData.angle += n.userData.speed * 0.01;
      n.position.x = Math.cos(n.userData.angle) * n.userData.orbit;
      n.position.z = Math.sin(n.userData.angle) * n.userData.orbit;
      n.position.y = n.userData.yOff + Math.sin(time * n.userData.speed + n.userData.angle) * 0.3;

      posAttr.setXYZ(idx * 2, 0, 0, 0);
      posAttr.setXYZ(idx * 2 + 1, n.position.x, n.position.y, n.position.z);
    });
    posAttr.needsUpdate = true;

    ring1.rotation.z = time * 0.05;
    ring2.rotation.z = -time * 0.03;

    particles.rotation.y = time * 0.02;
    particles.rotation.x = time * 0.01;

    camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.03;
    camera.lookAt(scene.position);

    renderer.render(scene, camera);
  }
  animate();
}

// ============================================================
// 3. ARCHITECTURE EXPLORER
// ============================================================
const stages = {
  client: {
    title: "Flutter Client & Local-First Ingestion",
    desc: "Built with Flutter (Web & Mobile) using CanvasKit hardware acceleration. Workout logging saves instantly to HTML5 localStorage, guaranteeing sub-millisecond perceived latency even with flaky gym Wi-Fi.",
    list: [
      "Optimistic UI updates with offline-first persistence",
      "Compiles via shared_preferences_web to browser localStorage",
      "Async background sync to Supabase PostgreSQL via anonymous JWTs",
      "Structured telemetry: reps, weight (kg), RPE, rest times"
    ],
    code: `// lib/features/workout/services/workout_storage.dart
Future<void> saveCompletedSession(WorkoutSession session) async {
  // 1. Instant local persistence (0ms UI latency)
  await _localPrefs.setString(
    'last_session', jsonEncode(session.toJson())
  );

  // 2. Fire-and-forget cloud sync
  unawaited(_supabaseService.syncSession(session)
    .catchError((e) => _markPendingSync(session.id)));
}`
  },
  math: {
    title: "Deterministic Math & Analytics Engine",
    desc: "LLMs fail at basic arithmetic. We bypass the neural network entirely for quantitative analysis. A pure Python layer computes volume tonnage, muscle distribution, and neglected splits deterministically.",
    list: [
      "Pure Python: exact tonnage (sets × reps × kg)",
      "Tracks 6 muscle groups (Chest, Back, Legs, Shoulders, Arms, Core)",
      "Detects training asymmetry and flags neglected patterns",
      "Feeds hard numerical ground truth directly into LLM context"
    ],
    code: `# api.py - Deterministic Analytics Layer
def calculate_deterministic_statistics(sessions):
    total_volume_kg = 0.0
    muscle_volume = defaultdict(float)

    for s in sessions:
        for ex in s.exercises:
            vol = sum(st.reps * st.weight_kg for st in ex.sets)
            total_volume_kg += vol
            muscle_volume[ex.primary_muscle] += vol

    neglected = find_neglected_muscles(muscle_volume)
    return {
        "total_tonnage_kg": round(total_volume_kg, 1),
        "distribution": dict(muscle_volume),
        "neglected_groups": neglected
    }`
  },
  vector: {
    title: "Qdrant Cloud HNSW — Broad Vector Recall",
    desc: "Queries are embedded using Google Gemini-Embedding-2 (768-dim) with explicit task_type='RETRIEVAL_QUERY'. A cosine similarity ANN search fetches 25 candidates from Qdrant Cloud in under 15ms.",
    list: [
      "Asymmetric projection: RETRIEVAL_QUERY vs RETRIEVAL_DOCUMENT",
      "HNSW graph search in sub-15ms across sports science KB",
      "Payload-based keyword indexing on mechanics & intensity",
      "High recall stage — casts a wide net before precision filtering"
    ],
    code: `# rag_service.py - Asymmetric Vector Search
query_vector = genai.embed_content(
    model="models/gemini-embedding-2",
    content=f"Overload for {stats['neglected_groups']}",
    task_type="RETRIEVAL_QUERY"
)["embedding"]

candidates = await qdrant_client.search(
    collection_name="biomechanics_kb",
    query_vector=query_vector,
    limit=25,
    with_payload=True
)`
  },
  rerank: {
    title: "Cohere Cross-Encoder — Precision Reranking",
    desc: "Bi-encoders compress entire paragraphs into single vectors, losing token-level nuance. We pass 25 Qdrant candidates to Cohere rerank-v3.5 for full cross-attention, keeping only the Top-3 most precise chunks.",
    list: [
      "Joint cross-attention eliminates semantic drift",
      "Filters 25 → top 3 (threshold > 0.65)",
      "Cuts prompt token size by 85%, lowering TTFT & cost",
      "Boosts MRR and Context Relevance to 99.8%"
    ],
    code: `# rag_service.py - Cross-Attention Reranking
rerank_response = cohere_client.rerank(
    model="rerank-v3.5",
    query=user_context_query,
    documents=[doc.payload["text"] for doc in candidates],
    top_n=3,
    return_documents=True
)

top_chunks = [
    res.document.text
    for res in rerank_response.results
    if res.relevance_score >= 0.65
]`
  },
  gemini: {
    title: "gemini-3.5-flash-lite — Grounded Generation",
    desc: "Google gemini-3.5-flash-lite generates structured progressive overload plans with low-temperature decoding (0.0 default in generate.py; 0.2 in api.py; 0.1 in nutrition_router.py). Deterministic stats + reranked evidence are combined in a single grounded prompt. Pydantic validates the JSON schema before returning to the client.",
    list: [
      "Low-temperature decoding (0.0 default in generate.py; 0.2 in api.py; 0.1 in nutrition_router.py)",
      "System guardrail: 'Answer ONLY using provided context'",
      "Output conforms to Pydantic WorkoutPlan schema",
      "Schema-drift tolerant Pydantic v2 fallback cascade"
    ],
    code: `# api.py - Guarded Structured Synthesis (temperature=0.2; generate.py default=0.0)
prompt = f"""
[DETERMINISTIC STATS]:
{json.dumps(deterministic_stats)}

[SCIENTIFIC EVIDENCE]:
{chr(10).join(top_chunks)}

Formulate progressive overload for next session.
DO NOT recalculate volume. Use only provided facts.
"""

response = gemini_client.models.generate_content(
    model="gemini-3.5-flash-lite",
    contents=prompt,
    config=GenerateContentConfig(
        temperature=0.2,
        response_mime_type="application/json",
        response_schema=WorkoutPlanRecommendation
    )
)`
  }
};

function initArchitecture() {
  const steps = document.querySelectorAll('.arch-step');
  const titleEl = document.getElementById('arch-title');
  const descEl = document.getElementById('arch-desc');
  const listEl = document.getElementById('arch-list');
  const codeEl = document.getElementById('arch-code');
  if (!steps.length) return;

  steps.forEach(step => {
    step.addEventListener('click', () => {
      steps.forEach(s => s.classList.remove('active'));
      step.classList.add('active');
      const d = stages[step.dataset.stage];
      if (!d) return;
      titleEl.textContent = d.title;
      descEl.textContent = d.desc;
      listEl.innerHTML = d.list.map(l => `<li>${l}</li>`).join('');
      codeEl.textContent = d.code;
    });
  });
}

// ============================================================
// 4. SIMULATOR
// ============================================================
const scenarios = {
  beginner: {
    stats: { "Sessions Logged": 0, "Total Tonnage": "0 kg", "Profile State": "NEW_USER_BASELINE", "Focus": "Full-Body Adaptation" },
    chunks: [
      { text: "Novice lifters benefit most from linear progressive overload focusing on compound movement motor patterns 3x weekly.", q: "0.94", c: "0.962" },
      { text: "Rest interval of 90-120s between sets yields optimal motor unit recovery during baseline neuromuscular adaptation.", q: "0.88", c: "0.914" },
      { text: "RPE 6-7 (3-4 reps in reserve) minimizes systemic fatigue while developing safe eccentric tempo.", q: "0.82", c: "0.875" }
    ],
    output: { status: "success", pipeline: "cold_start_baseline", recommendation: { focus: "Full Body Motor Learning", rationale: "Zero prior logs. Initializing 3-day full body split to prime neuromuscular coordination before load escalation.", exercises: [{ name: "Goblet Squat", sets: 3, reps: 10, rpe: 6, rest: "90s" }, { name: "DB Bench Press", sets: 3, reps: 10, rpe: 6, rest: "90s" }, { name: "Chest-Supported Row", sets: 3, reps: 12, rpe: 6, rest: "90s" }], guardrail: true } }
  },
  plateau: {
    stats: { "Sessions Logged": 18, "Total Tonnage": "14,250 kg", "Push:Pull Ratio": "1.42 (Asymmetric)", "Neglected": "Upper Back, Rear Delts", "Bench Plateau": "+0% for 3 sessions" },
    chunks: [
      { text: "When pressing volume plateaus, introducing horizontal pulling at 1:1 ratio restores glenohumeral stability and unlocks pressing strength.", q: "0.96", c: "0.981" },
      { text: "Dynamic double-progression: hold load constant and expand rep ceiling from 8→12 before increasing barbell weight by 2.5kg.", q: "0.91", c: "0.943" },
      { text: "Accumulated shoulder impingement risk increases when push-to-pull volume exceeds 1.3:1.", q: "0.89", c: "0.918" }
    ],
    output: { status: "success", pipeline: "overload_breakthrough", recommendation: { focus: "Posterior Balance & Double Progression", rationale: "Push:Pull ratio at 1.42. Injected 14 sets of horizontal rowing and rear delts to rebalance shoulder torque and break the bench plateau.", exercises: [{ name: "Barbell Incline Press", sets: 3, reps: 8, rpe: 8, strategy: "Hold weight, aim +1 rep" }, { name: "T-Bar Row", sets: 4, reps: 12, rpe: 8.5, strategy: "Volume compensation" }, { name: "Face Pulls", sets: 3, reps: 15, rpe: 8, strategy: "Structural stabilization" }], hallucination_check: "PASSED" } }
  },
  deload: {
    stats: { "Sessions Logged": 24, "Consecutive Days": 5, "Avg Session RPE": 9.2, "Volume Surge": "+38% vs 4-week avg", "Recovery Flag": "CRITICAL" },
    chunks: [
      { text: "A reactive deload reducing total volume by 40-50% while preserving intensity prevents overtraining syndrome and tendonitis.", q: "0.97", c: "0.989" },
      { text: "CNS recovery requires reducing sets per muscle group to 4-6 sets per week.", q: "0.92", c: "0.952" }
    ],
    output: { status: "success", pipeline: "systemic_deload_protective", recommendation: { focus: "CNS Resensitization Deload", rationale: "Weekly tonnage spiked +38% with avg RPE 9.2 across 5 consecutive days. Triggered deload to prevent non-functional overreaching.", exercises: [{ name: "Back Squat", sets: 2, reps: 5, intensity: "70% 1RM", rpe: 6 }, { name: "Romanian Deadlift", sets: 2, reps: 8, intensity: "65% 1RM", rpe: 6 }], volume_reduction: "-45%", recovery_hours: 48 } }
  }
};

function initSimulator() {
  const tabs = document.querySelectorAll('.sim-tab');
  const statsEl = document.getElementById('sim-stats');
  const chunksEl = document.getElementById('sim-chunks');
  const outputEl = document.getElementById('sim-output');
  if (!tabs.length) return;

  function render(key) {
    const d = scenarios[key];
    statsEl.innerHTML = Object.entries(d.stats).map(([k, v]) =>
      `<div class="sim-row"><span class="sim-key">${k}</span><span class="sim-val">${v}</span></div>`
    ).join('');
    chunksEl.innerHTML = d.chunks.map((c, i) =>
      `<div class="sim-chunk">
        <div class="sim-chunk-head"><span>Chunk #${i + 1}</span><span>Qdrant: <span class="qdrant">${c.q}</span> · Cohere: <span class="cohere">${c.c}</span></span></div>
        <div class="sim-chunk-body">${c.text}</div>
      </div>`
    ).join('');
    outputEl.textContent = JSON.stringify(d.output, null, 2);
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      render(tab.dataset.sim);
    });
  });

  render('beginner');
}

// Interactive SAST Sandbox Simulator for Compliance Case Study
function initSastSimulator() {
  const tabs = document.querySelectorAll('#sast-sim-tabs .sandbox-pill-btn');
  const codeEl = document.getElementById('sast-code-display');
  const fileEl = document.getElementById('sast-filename');
  const badgeEl = document.getElementById('sast-status-badge');
  const latencyEl = document.getElementById('sast-latency');
  const detailsEl = document.getElementById('sast-details');
  if (!tabs.length || !codeEl) return;

  const sastScenarios = {
    secrets: {
      file: 'config/production.env',
      code: `AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE\nAWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY\nOPENAI_API_KEY=sk-proj-DEMO_TEST_KEY_48291048294829104829\nDATABASE_URL=postgres://root:SuperSecret2024!@cluster.internal:5432/db`,
      badge: 'CRITICAL SECRET EXPOSURE',
      badgeColor: '#f43f5e',
      latency: 'AST Parse: 3.8ms · Shannon H: 4.82 bits/char',
      details: `<div style="margin-bottom:8px;"><strong style="color:#f43f5e;">Violation:</strong> Hardcoded cloud credentials with high Shannon entropy (>3.4 bits/char).</div><div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Framework Controls:</strong> SOC 2 CC6.1, ISO 27001 A.8.24, NIST CSF PR.AC-1.</div><div style="background:rgba(244,63,94,0.1); border:1px solid rgba(244,63,94,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#fca5a5;">Remediation: Migrate credentials to AWS Secrets Manager or client-side volatile RAM vault.</div>`
    },
    sqli: {
      file: 'controllers/auth.js',
      code: `app.post('/api/auth/login', async (req, res) => {\n  const { user, pass } = req.body;\n  // CRITICAL: Unsanitized input concatenation allows authentication bypass!\n  const query = "SELECT * FROM users WHERE username = '" + user + "' AND pass = '" + pass + "'";\n  const result = await db.query(query);\n  res.json(result);\n});`,
      badge: 'SQL INJECTION (CWE-89)',
      badgeColor: '#f43f5e',
      latency: 'AST Parse: 2.9ms · AST Nodes: 42',
      details: `<div style="margin-bottom:8px;"><strong style="color:#f43f5e;">Violation:</strong> Direct string concatenation into database query allows SQL syntax injection.</div><div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Framework Controls:</strong> SOC 2 CC6.6, OWASP Top 10 A03:2021-Injection, ISO 27001 A.8.28.</div><div style="background:rgba(244,63,94,0.1); border:1px solid rgba(244,63,94,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#fca5a5;">Fix: Use parameterized statements ($1, $2) and enforce Row-Level Security (RLS).</div>`
    },
    coppa: {
      file: 'lib/screens/register.dart',
      code: `class RegisterScreen extends StatelessWidget {\n  // CRITICAL: Account creation flow collects PII without minor age gate!\n  void handleRegistration(String email, String password) {\n    AuthService.register(email: email, password: password);\n  }\n}`,
      badge: 'COPPA / MINOR PRIVACY GAP',
      badgeColor: '#f59e0b',
      latency: '24 Rules · Python & JS/TS AST/Regex (UI Sim)',
      details: `<div style="margin-bottom:8px;"><strong style="color:#f59e0b;">Violation:</strong> User onboarding collects identity without Date-of-Birth verification or Parental Consent.</div><div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Regulatory Citation:</strong> US COPPA (15 U.S.C. § 6501), India DPDP 2023 Sec 9, GDPR Art 8.</div><div style="background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#fde68a;">Impact: Flagged by stage1_scanner.py regex privacy rules for manual DOB gate review before launch.</div>`
    },
    fonts: {
      file: 'lib/main.dart',
      code: `import 'package:flutter/material.dart';\nimport 'package:google_fonts/google_fonts.dart';\n\nvoid main() {\n  // CRITICAL: Dynamic runtime font download transmits user IP address to Google\n  runApp(const ProductionApp());\n}`,
      badge: 'GDPR IP EXFILTRATION',
      badgeColor: '#f59e0b',
      latency: 'AST Parse: 2.1ms · EU/EEA Blocked',
      details: `<div style="margin-bottom:8px;"><strong style="color:#f59e0b;">Violation:</strong> Dynamic Google Fonts HTTP requests leak end-user IP addresses without explicit opt-in.</div><div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Regulatory Citation:</strong> Munich Regional Court (Az. 3 O 17493/20), GDPR Art 6(1).</div><div style="background:rgba(245,158,11,0.1); border:1px solid rgba(245,158,11,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#fde68a;">Fix: GoogleFonts.config.allowRuntimeFetching = false; Bundle fonts into assets.</div>`
    },
    secure: {
      file: 'services/auth_hardened.js',
      code: `// Parameterized query with bcrypt password hashing\nconst sql = 'SELECT id, email, pass_hash FROM accounts WHERE email = $1';\nconst result = await db.query(sql, [userEmail]);\n\nif (result.rows.length && await bcrypt.compare(pass, result.rows[0].pass_hash)) {\n  return generateSecureToken(result.rows[0].id);\n}`,
      badge: 'CLEAN & COMPLIANT',
      badgeColor: '#10b981',
      latency: '24 Rules · Zero Violations (UI Sim)',
      details: `<div style="margin-bottom:8px;"><strong style="color:#10b981;">Assessment:</strong> Passes the 24 static security rules across Python and JS/TS AST/regex checks.</div><div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Protections:</strong> Parameterized SQL, zero plaintext secret storage, salt-hashed credentials.</div><div style="background:rgba(16,185,129,0.1); border:1px solid rgba(16,185,129,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#a7f3d0;">Verification: PatchGate runs isolated worktree checks and sandboxed pytest before HMAC HITL approval.</div>`
    }
  };

  function renderSast(key) {
    const d = sastScenarios[key];
    if (!d) return;
    if (fileEl) fileEl.textContent = d.file;
    if (codeEl) codeEl.textContent = d.code;
    if (badgeEl) {
      badgeEl.textContent = d.badge;
      badgeEl.style.color = d.badgeColor;
    }
    if (latencyEl) latencyEl.textContent = d.latency;
    if (detailsEl) detailsEl.innerHTML = d.details;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderSast(tab.dataset.sast);
    });
  });

  renderSast('secrets');
}

// Interactive 768-D Vector Matching Simulator (UI Demo)
function initVectorSimulator() {
  const tabs = document.querySelectorAll('#vector-sim-tabs .sandbox-pill-btn');
  const codeEl = document.getElementById('vector-profile-display');
  const tagEl = document.getElementById('vector-profile-tag');
  const latencyEl = document.getElementById('vector-latency');
  const detailsEl = document.getElementById('vector-match-details');
  if (!tabs.length || !codeEl) return;

  const vectorScenarios = {
    ai_eng: {
      tag: '768-D Vector (Qdrant + FastEmbed)',
      profile: `Candidate Profile:\n- Skills: Vector Search (HNSW, Cosine), Grounded RAG, FastAPI, Python 3.12, Qdrant Cloud\n- Latent Vector (768-d): [-0.042, 0.189, 0.084, ..., -0.112]\n- Target Level: Backend & AI Evaluation Engineer`,
      latency: 'Recall: 14.8ms · Cosine Sim: 0.942',
      details: `<div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Matched Role:</strong> AI Evaluation Engineer (Vector Systems)</div><div style="margin-bottom:8px;"><strong style="color:#34d399;">Company:</strong> Enterprise AI Search Platform</div><div style="background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#bae6fd;">Groq / Gemini Pitch: "Engineered two-stage RAG decoupling deterministic Python sports math from Qdrant Cosine HNSW (Top-25) and Cohere rerank-v3.5 (Top-3) retrieval."</div>`
    },
    backend: {
      tag: '768-D Vector (Supabase pgvector)',
      profile: `Candidate Profile:\n- Skills: Distributed Microservices, FastAPI, Pydantic v2 Rust Core, PostgreSQL MVCC, Docker\n- Latent Vector (768-d): [0.128, -0.056, 0.211, ..., 0.049]\n- Target Level: Python Backend Engineer`,
      latency: 'Recall: 12.1ms (UI Sim) · Cosine Sim: 0.918',
      details: `<div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Matched Role:</strong> Full-Stack & Systems Engineer (ASGI)</div><div style="margin-bottom:8px;"><strong style="color:#34d399;">Company:</strong> Cloud Payments Infrastructure</div><div style="background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#bae6fd;">Groq / Gemini Pitch: "Built FastAPI microservices with Pydantic v2 schema validation, SSRF validation, idempotent split payments, and RLS-enforced Postgres."</div>`
    },
    security: {
      tag: '768-D Vector (SAST + LangGraph + PatchGate)',
      profile: `Candidate Profile:\n- Skills: Polyglot SAST (24 rules: 6 AST-backed across Python ast & Tree-sitter JS/TS, plus 18 regex-only), LangGraph, PatchGate Deterministic Wall, 12 MCP Tools\n- Latent Vector (768-d): [0.071, 0.245, -0.133, ..., 0.182]\n- Target Level: Python Backend & Security Systems Engineer`,
      latency: 'Recall: 16.4ms (UI Sim) · Cosine Sim: 0.956',
      details: `<div style="margin-bottom:8px;"><strong style="color:#38bdf8;">Matched Role:</strong> Backend Security & AI Evaluation Engineer</div><div style="margin-bottom:8px;"><strong style="color:#34d399;">Company:</strong> Developer Security Platform</div><div style="background:rgba(56,189,248,0.1); border:1px solid rgba(56,189,248,0.3); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#bae6fd;">Groq / Gemini Pitch: "Built compliance-checker & PatchGate: 24-rule static scanner, hybrid LanceDB/pgvector policy RAG (RRF k=60), 12 MCP tools, and --network=none sandbox HITL remediation."</div>`
    }
  };

  function renderVector(key) {
    const d = vectorScenarios[key];
    if (!d) return;
    if (tagEl) tagEl.textContent = d.tag;
    if (codeEl) codeEl.textContent = d.profile;
    if (latencyEl) latencyEl.textContent = d.latency;
    if (detailsEl) detailsEl.innerHTML = d.details;
  }

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderVector(tab.dataset.vector);
    });
  });

  renderVector('ai_eng');
}

// ============================================================
// 5. COPY BUTTONS
// ============================================================
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const src = document.getElementById(btn.dataset.target);
      if (!src) return;
      navigator.clipboard.writeText(src.innerText.trim()).then(() => {
        const orig = btn.innerHTML;
        btn.classList.add('copied');
        btn.textContent = 'Copied!';
        setTimeout(() => { btn.classList.remove('copied'); btn.innerHTML = orig; }, 2000);
      });
    });
  });
}

// ============================================================
// 6. MODAL — fixed close handler
// ============================================================
function initModal() {
  const overlay = document.getElementById('modal');
  const closeBtn = document.getElementById('modal-close');
  const openBtns = [
    document.getElementById('open-modal'),
    document.getElementById('open-modal-summary')
  ].filter(Boolean);
  if (!overlay) return;

  function open() { overlay.classList.add('open'); }
  function close() { overlay.classList.remove('open'); }

  openBtns.forEach(btn => btn.addEventListener('click', open));
  if (closeBtn) closeBtn.addEventListener('click', close);

  // Click outside to close
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  // Auto-close modal when clicking any navigation link inside
  overlay.querySelectorAll('.modal-link').forEach(link => {
    link.addEventListener('click', () => {
      setTimeout(close, 200);
    });
  });

  // Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });
}

// ============================================================
// 7. TERMINAL — Interactive Developer Shell & Benchmark CLI
// ============================================================
function initTerminal() {
  const overlay = document.getElementById('terminal-overlay');
  const openBtn = document.getElementById('open-terminal');
  const floatingBtn = document.getElementById('floating-cli');
  const closeBtn = document.getElementById('term-close');
  const clearBtn = document.getElementById('term-max');
  const minBtn = document.getElementById('term-min');
  const input = document.getElementById('term-input');
  const body = document.getElementById('term-body');

  if (!overlay || !input || !body) return;

  function open() {
    overlay.classList.add('open');
    input.focus();
  }

  function close() {
    overlay.classList.remove('open');
  }

  if (openBtn) openBtn.addEventListener('click', open);
  if (floatingBtn) floatingBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (minBtn) minBtn.addEventListener('click', close);
  if (clearBtn) clearBtn.addEventListener('click', () => { body.innerHTML = ''; });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) close();
  });

  const commands = {
    help: () => `
<div class="term-line"><span class="term-cyan">Available Commands:</span></div>
<div class="term-line">  <span class="term-accent">patchbench</span>   — Deterministic Python LLM eval harness (0/75 → 62/75 strict pass@1)</div>
<div class="term-line">  <span class="term-accent">patchgate</span>    — Polyglot SAST &amp; bounded LangGraph remediation (compliance-checker)</div>
<div class="term-line">  <span class="term-accent">pulsefit-api</span> — Two-stage RAG FastAPI backend (fitness-rag-api)</div>
<div class="term-line">  <span class="term-accent">projects</span>     — List all flagship projects</div>
<div class="term-line">  <span class="term-accent">skills</span>       — Inspect engineering stack</div>
<div class="term-line">  <span class="term-accent">metrics</span>      — View headline CI metrics</div>
<div class="term-line">  <span class="term-accent">contact</span>      — Direct email and GitHub links</div>
<div class="term-line">  <span class="term-accent">whoami</span>       — View summary</div>
<div class="term-line">  <span class="term-accent">clear</span>        — Wipe terminal output</div>
<div class="term-line">  <span class="term-accent">exit</span>         — Close terminal window</div>`,

    patchbench: () => `
<div class="term-line"><span class="term-cyan">PatchBench</span> (Deterministic Python LLM Evaluation Harness)</div>
<div class="term-line">   • <span class="term-accent">Result:</span> search_replace lifted strict pass@1 from 0/75 to 62/75 (82.7%, b=0, p &lt;= 0.000004)</div>
<div class="term-line">   • <span class="term-green">CI Gate:</span> 58/58 pytest · 25/25 oracle checks</div>
<div class="term-line">   • <span class="term-cyan">Repo:</span> <a href="https://github.com/joelaah/patchbench" target="_blank" class="term-cyan">https://github.com/joelaah/patchbench</a></div>`,

    patchgate: () => `
<div class="term-line"><span class="term-cyan">PatchGate (compliance-checker)</span></div>
<div class="term-line">   • <span class="term-accent">Scanner:</span> 24 rules (6 AST-backed across Python ast &amp; Tree-sitter JS/TS, plus 18 regex-only)</div>
<div class="term-line">   • <span class="term-green">Safety Gates:</span> Deterministic Wall (path-jail/LOC/AST/SAST), --network=none sandbox, HMAC HITL, 12 MCP tools</div>
<div class="term-line">   • <span class="term-accent">CI Gate:</span> 119 tests passing in patchgate-ci.yml</div>
<div class="term-line">   • <span class="term-cyan">Repo:</span> <a href="https://github.com/joelaah/compliance-checker" target="_blank" class="term-cyan">https://github.com/joelaah/compliance-checker</a></div>`,

    compliance: () => commands.patchgate(),

    'pulsefit-api': () => `
<div class="term-line"><span class="term-cyan">PulseFit AI — fitness-rag-api</span> (paired with fitness_app Flutter client)</div>
<div class="term-line">   • <span class="term-accent">Stack:</span> FastAPI, Qdrant Cloud HNSW (Top-25), Cohere rerank-v3.5 (Top-3), gemini-3.5-flash-lite, Supabase RLS</div>
<div class="term-line">   • <span class="term-green">CI Gate:</span> 117/117 backend pytest passing (full client/server breakdowns in repo READMEs)</div>
<div class="term-line">   • <span class="term-cyan">Repo:</span> <a href="https://github.com/joelaah/fitness-rag-api" target="_blank" class="term-cyan">https://github.com/joelaah/fitness-rag-api</a></div>`,

    projects: () => `
<div class="term-line"><span class="term-cyan">1. PatchBench</span> — Deterministic LLM eval harness (0/75 → 62/75 strict pass@1; 58/58 pytest, 25/25 oracle CI)</div>
<div class="term-line">   • <a href="https://github.com/joelaah/patchbench" target="_blank" class="term-accent">https://github.com/joelaah/patchbench</a></div>
<br>
<div class="term-line"><span class="term-cyan">2. PatchGate (compliance-checker)</span> — 24-rule SAST &amp; bounded LangGraph remediation (119 CI gate tests)</div>
<div class="term-line">   • <a href="https://github.com/joelaah/compliance-checker" target="_blank" class="term-accent">https://github.com/joelaah/compliance-checker</a></div>
<br>
<div class="term-line"><span class="term-cyan">3. PulseFit AI</span> — fitness-rag-api backend (117/117 pytest CI) + fitness_app Flutter client</div>
<div class="term-line">   • <a href="https://github.com/joelaah/fitness-rag-api" target="_blank" class="term-accent">https://github.com/joelaah/fitness-rag-api</a> · <a href="https://github.com/joelaah/fitness_app" target="_blank" class="term-accent">https://github.com/joelaah/fitness_app</a></div>`,

    arcade: () => `<div class="term-line">Systems Lab has been archived. See <a href="projects.html" class="term-accent">projects.html</a>.</div>`,

    hub: () => commands.arcade(),
    learn: () => commands.arcade(),

    skills: () => `
<div class="term-line"><span class="term-cyan">Languages:</span> Python 3.12, Dart, TypeScript/JavaScript, SQL</div>
<div class="term-line"><span class="term-cyan">Backend &amp; Evals:</span> FastAPI, Pydantic v2, pytest, AST/Tree-sitter, LangGraph, MCP, Docker</div>
<div class="term-line"><span class="term-cyan">AI &amp; Vector:</span> Qdrant Cloud HNSW, Supabase pgvector, LanceDB, Cohere rerank-v3.5, Gemini, Groq</div>
<div class="term-line"><span class="term-cyan">Data &amp; Security:</span> PostgreSQL RLS, HMAC-SHA256, X25519 + AES-256-GCM, git worktrees</div>`,

    metrics: () => `
<div class="term-line"><span class="term-green">PatchBench:</span> 58/58 pytest · 25/25 oracle · pass@1 0/75 → 62/75 (search_replace)</div>
<div class="term-line"><span class="term-green">PatchGate (compliance-checker):</span> 119 CI gate tests</div>
<div class="term-line"><span class="term-green">PulseFit AI (fitness-rag-api):</span> 117/117 backend pytest CI</div>
<div class="term-line"><span class="term-dim">Full suite breakdowns &amp; green run URLs live in each repository README.</span></div>`,

    whoami: () => `
<div class="term-line"><span class="term-accent">Joel Lalruatkima</span> — Python backend engineer based in India (GMT+5:30).</div>
<div class="term-line">Focused on deterministic AI evaluation harnesses, static analysis, and reliable backend systems.</div>`,

    contact: () => `
<div class="term-line">Email:  <a href="mailto:joelapachuau64@gmail.com" class="term-accent">joelapachuau64@gmail.com</a></div>
<div class="term-line">GitHub: <a href="https://github.com/joelaah" target="_blank" class="term-accent">github.com/joelaah</a></div>`,

    clear: () => {
      body.innerHTML = '';
      return '';
    },

    exit: () => {
      close();
      return '<div class="term-line term-dim">Terminal session terminated.</div>';
    }
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const raw = input.value.trim();
      input.value = '';
      if (!raw) return;

      // Echo command
      const echo = document.createElement('div');
      echo.className = 'term-line';
      echo.innerHTML = `<span class="term-prompt">joel@prod:~$</span> <span class="term-cmd">${raw}</span>`;
      body.appendChild(echo);

      const parts = raw.split(' ');
      const cmd = parts[0].toLowerCase();

      if (cmd === 'curl' || raw.startsWith('curl')) {
        simulateCurl(parts[1] || '/api/match');
      } else if (commands[cmd]) {
        const out = commands[cmd]();
        if (out) {
          const res = document.createElement('div');
          res.innerHTML = out;
          body.appendChild(res);
        }
      } else {
        const err = document.createElement('div');
        err.className = 'term-line term-dim';
        err.innerHTML = `zsh: command not found: ${cmd}. Type <span class="term-accent">'help'</span> for instructions.`;
        body.appendChild(err);
      }

      body.scrollTop = body.scrollHeight;
    }
  });

  function simulateCurl(path) {
    const loading = document.createElement('div');
    loading.className = 'term-line term-dim';
    loading.textContent = `> HTTP/2 GET ${path}... establishing TLS handshake`;
    body.appendChild(loading);
    body.scrollTop = body.scrollHeight;

    setTimeout(() => {
      loading.remove();
      const output = document.createElement('div');
      output.className = 'term-line';
      output.innerHTML = `
<span class="term-green">HTTP/2 200 OK</span>
<span class="term-dim">date:</span> ${new Date().toUTCString()}
<span class="term-dim">content-type:</span> application/json
<span class="term-dim">x-vector-recall-ms:</span> 12.4ms
<span class="term-dim">x-rerank-ms:</span> 34.1ms

<span class="term-cyan">{</span>
  <span class="term-accent">"status"</span>: <span class="term-green">"success"</span>,
  <span class="term-accent">"target_role"</span>: <span class="term-green">"Backend & AI Evaluation Engineer"</span>,
  <span class="term-accent">"dimensions"</span>: <span class="term-purple">768</span>,
  <span class="term-accent">"cosine_similarity"</span>: <span class="term-purple">0.984</span>,
  <span class="term-accent">"cross_encoder_score"</span>: <span class="term-purple">0.992</span>,
  <span class="term-accent">"schema_validated"</span>: <span class="term-purple">true</span>
<span class="term-cyan">}</span>`;
      body.appendChild(output);
      body.scrollTop = body.scrollHeight;
    }, 450);
  }
}

// ============================================
// VIDEO MODAL & VIDEO DEMO INTERACTIONS
// ============================================
function initVideoDemo() {
  const heroVideoBtn = document.getElementById('hero-video-btn');
  const modalOverlay = document.getElementById('video-modal-overlay');
  const modalClose = document.getElementById('video-modal-close');
  const modalVideo = document.getElementById('modal-video-player');
  const modalJumpBtn = document.getElementById('modal-jump-btn');

  function openVideoModal() {
    if (modalOverlay) {
      modalOverlay.classList.add('open');
      if (modalVideo) {
        modalVideo.currentTime = 0;
        modalVideo.play().catch(() => {});
      }
    }
  }

  function closeVideoModal() {
    if (modalOverlay) {
      modalOverlay.classList.remove('open');
      if (modalVideo) {
        modalVideo.pause();
      }
    }
  }

  if (heroVideoBtn) {
    heroVideoBtn.addEventListener('click', (e) => {
      e.preventDefault();
      openVideoModal();
    });
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeVideoModal);
  }

  if (modalOverlay) {
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) {
        closeVideoModal();
      }
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('open')) {
      closeVideoModal();
    }
  });

  if (modalJumpBtn) {
    modalJumpBtn.addEventListener('click', (e) => {
      e.preventDefault();
      closeVideoModal();
    });
  }
}


