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

  initNav();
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
// 1. NAVIGATION — scroll blur & responsive mobile drawer
// ============================================================
function initNav() {
  const nav = document.getElementById('nav');
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  const closeBtn = document.getElementById('mobile-drawer-close');
  const mobileLinks = document.querySelectorAll('.mobile-link');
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
// 2. ARCHITECTURE EXPLORER
// ============================================================
const stages = {
  client: {
    title: "Flutter Client & Local-First Ingestion",
    desc: "Built with Flutter (Web & Mobile) using CanvasKit hardware acceleration. Workout logging saves locally via SharedPreferences (browser localStorage on web) without blocking on network sync.",
    list: [
      "Optimistic UI updates with offline-first persistence",
      "Compiles via shared_preferences_web to browser localStorage",
      "Async background sync to Supabase PostgreSQL via anonymous JWTs",
      "Structured telemetry: reps, weight (kg), RPE, rest times"
    ],
    code: `// lib/features/workout/repositories/workout_history_repository.dart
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
      "HNSW cosine search across Qdrant Cloud collection (latency not benchmarked in CI)",
      "Payload-based keyword indexing on mechanics & intensity",
      "High recall stage — casts a wide net before precision filtering"
    ],
    code: `# retrieve.py - Asymmetric Vector Search
query_vector = genai.embed_content(
    model="models/gemini-embedding-2",
    content=f"Overload for {stats['neglected_groups']}",
    task_type="RETRIEVAL_QUERY"
)["embedding"]

candidates = await qdrant_client.search(
    collection_name="documents",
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
      "Reranks top 25 candidates down to top 3 chunks",
      "Bounds prompt evidence to 3 chunks (falls back to top 3 Qdrant hits if Cohere fails)",
      "Precision reranking stage (MRR/relevance metrics not benchmarked in CI)"
    ],
    code: `# retrieve.py - Cross-Attention Reranking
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
      badgeColor: '#d97777',
      latency: 'Static example · SEC-SECRET-*',
      details: `<div style="margin-bottom:8px;"><strong style="color:#d97777;">Violation:</strong> Hardcoded cloud credentials matched by regex secret rules.</div><div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Framework Controls:</strong> SOC 2 CC6.1, ISO 27001 A.8.24, NIST CSF PR.AC-1.</div><div style="background:rgba(217,119,119,0.08); border:1px solid rgba(217,119,119,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#e5b3b3;">Remediation: Move credentials into environment variables or a secrets manager.</div>`
    },
    sqli: {
      file: 'controllers/auth.js',
      code: `app.post('/api/auth/login', async (req, res) => {\n  const { user, pass } = req.body;\n  // CRITICAL: Unsanitized input concatenation allows authentication bypass!\n  const query = "SELECT * FROM users WHERE username = '" + user + "' AND pass = '" + pass + "'";\n  const result = await db.query(query);\n  res.json(result);\n});`,
      badge: 'SQL INJECTION (CWE-89)',
      badgeColor: '#d97777',
      latency: 'Static example · SEC-SQLI-01 (AST)',
      details: `<div style="margin-bottom:8px;"><strong style="color:#d97777;">Violation:</strong> Direct string concatenation into database query allows SQL syntax injection.</div><div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Framework Controls:</strong> SOC 2 CC6.6, OWASP Top 10 A03:2021-Injection, ISO 27001 A.8.28.</div><div style="background:rgba(217,119,119,0.08); border:1px solid rgba(217,119,119,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#e5b3b3;">Fix: Use parameterized statements ($1, $2) and enforce Row-Level Security (RLS).</div>`
    },
    coppa: {
      file: 'lib/screens/register.dart',
      code: `class RegisterScreen extends StatelessWidget {\n  // CRITICAL: Account creation flow collects PII without minor age gate!\n  void handleRegistration(String email, String password) {\n    AuthService.register(email: email, password: password);\n  }\n}`,
      badge: 'COPPA / MINOR PRIVACY GAP',
      badgeColor: '#c9a25e',
      latency: 'Static example · regex privacy rule',
      details: `<div style="margin-bottom:8px;"><strong style="color:#c9a25e;">Violation:</strong> User onboarding collects identity without Date-of-Birth verification or Parental Consent.</div><div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Regulatory Citation:</strong> US COPPA (15 U.S.C. § 6501), India DPDP 2023 Sec 9, GDPR Art 8.</div><div style="background:rgba(201,162,94,0.08); border:1px solid rgba(201,162,94,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#e3cfa8;">Impact: Flagged by stage1_scanner.py regex privacy rules for manual DOB gate review before launch.</div>`
    },
    fonts: {
      file: 'lib/main.dart',
      code: `import 'package:flutter/material.dart';\nimport 'package:google_fonts/google_fonts.dart';\n\nvoid main() {\n  // CRITICAL: Dynamic runtime font download transmits user IP address to Google\n  runApp(const ProductionApp());\n}`,
      badge: 'GDPR IP EXFILTRATION',
      badgeColor: '#c9a25e',
      latency: 'Static example · regex privacy rule',
      details: `<div style="margin-bottom:8px;"><strong style="color:#c9a25e;">Violation:</strong> Dynamic Google Fonts HTTP requests leak end-user IP addresses without explicit opt-in.</div><div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Regulatory Citation:</strong> Munich Regional Court (Az. 3 O 17493/20), GDPR Art 6(1).</div><div style="background:rgba(201,162,94,0.08); border:1px solid rgba(201,162,94,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#e3cfa8;">Fix: GoogleFonts.config.allowRuntimeFetching = false; Bundle fonts into assets.</div>`
    },
    secure: {
      file: 'services/auth_hardened.js',
      code: `// Parameterized query with bcrypt password hashing\nconst sql = 'SELECT id, email, pass_hash FROM accounts WHERE email = $1';\nconst result = await db.query(sql, [userEmail]);\n\nif (result.rows.length && await bcrypt.compare(pass, result.rows[0].pass_hash)) {\n  return generateSecureToken(result.rows[0].id);\n}`,
      badge: 'CLEAN & COMPLIANT',
      badgeColor: '#7ca98a',
      latency: 'Static example · no rule match',
      details: `<div style="margin-bottom:8px;"><strong style="color:#7ca98a;">Assessment:</strong> Passes the 24 static security rules across Python and JS/TS AST/regex checks.</div><div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Protections:</strong> Parameterized SQL, zero plaintext secret storage, salt-hashed credentials.</div><div style="background:rgba(124,169,138,0.08); border:1px solid rgba(124,169,138,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#b8d4c1;">Verification: PatchGate runs isolated worktree checks and sandboxed pytest before HMAC HITL approval.</div>`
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
      profile: `Candidate Profile:\n- Skills: Vector Search (HNSW, Cosine), Grounded RAG, FastAPI, Python 3.12, Qdrant Cloud\n- Target Level: Backend & AI Evaluation Engineer`,
      latency: 'Static example',
      details: `<div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Matched Role:</strong> AI Evaluation Engineer (Vector Systems)</div><div style="margin-bottom:8px;"><strong style="color:#7ca98a;">Company:</strong> AI Search Platform</div><div style="background:rgba(122,162,196,0.08); border:1px solid rgba(122,162,196,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#c8d8e6;">Pitch: "Engineered two-stage RAG separating Python sports math from Qdrant Cosine HNSW (Top-25) and Cohere rerank-v3.5 (Top-3) retrieval."</div>`
    },
    backend: {
      tag: '768-D Vector (Supabase pgvector)',
      profile: `Candidate Profile:\n- Skills: FastAPI, Pydantic v2, PostgreSQL, Docker\n- Target Level: Python Backend Engineer`,
      latency: 'Static example',
      details: `<div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Matched Role:</strong> Backend Engineer (Python)</div><div style="margin-bottom:8px;"><strong style="color:#7ca98a;">Company:</strong> Cloud Infrastructure</div><div style="background:rgba(122,162,196,0.08); border:1px solid rgba(122,162,196,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#c8d8e6;">Pitch: "Built FastAPI services with Pydantic v2 validation, idempotent split payments, and RLS-enforced Postgres."</div>`
    },
    security: {
      tag: '768-D Vector (SAST + LangGraph + PatchGate)',
      profile: `Candidate Profile:\n- Skills: Polyglot SAST (24 rules: 6 AST-backed across Python ast & Tree-sitter JS/TS, plus 18 regex-only), LangGraph, PatchGate, 12 MCP Tools\n- Target Level: Python Backend & Security Systems Engineer`,
      latency: 'Static example',
      details: `<div style="margin-bottom:8px;"><strong style="color:#7aa2c4;">Matched Role:</strong> Backend Security & AI Evaluation Engineer</div><div style="margin-bottom:8px;"><strong style="color:#7ca98a;">Company:</strong> Developer Security Platform</div><div style="background:rgba(122,162,196,0.08); border:1px solid rgba(122,162,196,0.28); padding:8px 10px; border-radius:6px; font-family:var(--mono); font-size:0.76rem; color:#c8d8e6;">Pitch: "Built compliance-checker & PatchGate: 24-rule static scanner, hybrid LanceDB/pgvector policy RAG (RRF k=60), 12 MCP tools, and --network=none sandbox HITL remediation."</div>`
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


