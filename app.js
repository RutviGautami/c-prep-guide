(function () {
  const DATA = window.PREP_DATA;
  const STORAGE_KEY = "c_prep_status_v1";
  const SCRATCH_KEY = "c_prep_scratch_v1";

  let statusMap = loadJSON(STORAGE_KEY, {});
  let selectedProblemId = DATA.problems[0]?.id || null;
  let activeMockIdx = 0;
  let timerSeconds = DATA.mocks[0].minutes * 60;
  let timerInterval = null;

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveStatus() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(statusMap));
  }

  function getStatus(id) {
    return statusMap[id] || "todo";
  }

  function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._tid);
    t._tid = setTimeout(() => t.classList.remove("show"), 1600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast("Copied to clipboard!"));
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast("Copied to clipboard!");
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // ---------------- Navigation ----------------
  const viewMeta = {
    dashboard: ["Dashboard & 5-Day Study Plan", "Pure C preparation across Basic (59), DSA (37), and Company Asked (69) problems."],
    problems: ["All Problems Explorer", "Filter by sheet, topic, day, or status. Zero built-in C functions allowed."],
    patterns: ["Interactive Pattern Studio", "Adjust N and inspect exact loop spacing and pure C implementation side-by-side."],
    toolkit: ["Zero-Builtin C Helper Toolkit", "Drop-in <stdio.h>-only helpers replacing <string.h>, <math.h>, <ctype.h>, and qsort."],
    mocks: ["Timed Mock Test Arena", "Practice under real test conditions with hints, solutions, and an auto-saved C scratchpad."]
  };

  function switchView(viewName) {
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });
    const [title, sub] = viewMeta[viewName];
    document.getElementById("viewTitle").textContent = title;
    document.getElementById("viewSubtitle").textContent = sub;
  }

  document.getElementById("navLinks").addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-btn");
    if (btn) switchView(btn.dataset.view);
  });

  // ---------------- Progress & Dashboard ----------------
  function updateProgressUI() {
    const total = DATA.problems.length;
    const solved = DATA.problems.filter((p) => getStatus(p.id) === "solved").length;
    const pct = total ? Math.round((solved / total) * 100) : 0;

    document.getElementById("totalCountPill").textContent = total;
    document.getElementById("overallPct").textContent = `${pct}%`;
    document.getElementById("overallFill").style.width = `${pct}%`;
    document.getElementById("overallSub").textContent = `${solved} / ${total} solved`;

    const sources = ["Basic", "DSA", "Company"];
    const reviewCount = DATA.problems.filter((p) => getStatus(p.id) === "review").length;

    const statsHTML = sources.map((src) => {
      const list = DATA.problems.filter((p) => p.source === src);
      const done = list.filter((p) => getStatus(p.id) === "solved").length;
      const pPct = Math.round((done / list.length) * 100);
      return `
        <div class="stat-card">
          <div class="stat-label">${src} Sheet</div>
          <div class="stat-value">${done} / ${list.length}</div>
          <div class="stat-meta">${pPct}% complete</div>
        </div>`;
    }).join("") + `
      <div class="stat-card">
        <div class="stat-label">Needs Revision</div>
        <div class="stat-value">${reviewCount}</div>
        <div class="stat-meta">Flagged for re-practice</div>
      </div>`;
    document.getElementById("statsGrid").innerHTML = statsHTML;

    const roadmapHTML = DATA.roadmap.map((r) => {
      const dayProbs = DATA.problems.filter((p) => p.day === r.day);
      const done = dayProbs.filter((p) => getStatus(p.id) === "solved").length;
      return `
        <div class="day-card" data-day="${r.day}">
          <h4>${escapeHTML(r.title)}</h4>
          <p>${escapeHTML(r.desc)}</p>
          <div class="progress-header">
            <span class="muted">${done} / ${dayProbs.length} solved</span>
            <span class="tag tag-accent">Open Day ${r.day}</span>
          </div>
        </div>`;
    }).join("");
    document.getElementById("roadmapGrid").innerHTML = roadmapHTML;

    document.getElementById("overlapList").innerHTML = DATA.overlaps
      .map((item) => `<div class="overlap-item">${escapeHTML(item)}</div>`)
      .join("");
  }

  document.getElementById("roadmapGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".day-card");
    if (!card) return;
    document.getElementById("dayFilter").value = card.dataset.day;
    document.getElementById("sourceFilter").value = "all";
    document.getElementById("categoryFilter").value = "all";
    document.getElementById("statusFilter").value = "all";
    renderProblems();
    switchView("problems");
  });

  document.getElementById("resetProgressBtn").addEventListener("click", () => {
    if (confirm("Reset all solved/review progress?")) {
      statusMap = {};
      saveStatus();
      updateProgressUI();
      renderProblems();
      renderDetail();
      showToast("Progress reset");
    }
  });

  // ---------------- Problems Explorer ----------------
  function populateCategories() {
    const cats = [...new Set(DATA.problems.map((p) => p.category))].sort();
    const sel = document.getElementById("categoryFilter");
    cats.forEach((c) => {
      const opt = document.createElement("option");
      opt.value = c;
      opt.textContent = c;
      sel.appendChild(opt);
    });
  }

  function getFilteredProblems() {
    const q = document.getElementById("searchInput").value.trim().toLowerCase();
    const src = document.getElementById("sourceFilter").value;
    const cat = document.getElementById("categoryFilter").value;
    const day = document.getElementById("dayFilter").value;
    const st = document.getElementById("statusFilter").value;

    return DATA.problems.filter((p) => {
      if (src !== "all" && p.source !== src) return false;
      if (cat !== "all" && p.category !== cat) return false;
      if (day !== "all" && String(p.day) !== day) return false;
      if (st !== "all" && getStatus(p.id) !== st) return false;
      if (q) {
        const hay = `${p.id} ${p.source} #${p.num} ${p.title} ${p.category} ${p.statement} ${p.approach}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderProblems() {
    const list = getFilteredProblems();
    const container = document.getElementById("problemsList");
    if (list.length === 0) {
      container.innerHTML = `<div class="card empty-state">No problems match your filters.</div>`;
      return;
    }

    if (!list.some((p) => p.id === selectedProblemId)) {
      selectedProblemId = list[0].id;
    }

    container.innerHTML = list.map((p) => {
      const st = getStatus(p.id);
      const badgeText = st === "solved" ? "Solved" : st === "review" ? "Review" : "To Do";
      return `
        <div class="problem-row ${p.id === selectedProblemId ? "selected" : ""}" data-id="${p.id}">
          <div>
            <div class="problem-row-title">${escapeHTML(p.source)} #${p.num}: ${escapeHTML(p.title)}</div>
            <div class="problem-row-meta">${escapeHTML(p.category)} • Day ${p.day}</div>
          </div>
          <span class="status-badge status-${st}">${badgeText}</span>
        </div>`;
    }).join("");

    renderDetail();
  }

  function renderDetail() {
    const p = DATA.problems.find((x) => x.id === selectedProblemId);
    const box = document.getElementById("problemDetail");
    if (!p) return;

    const st = getStatus(p.id);
    const defaultCode = p.code || `// Pure C (<stdio.h> only) outline for ${p.source} #${p.num}: ${p.title}\n// Approach: ${p.approach}`;

    box.innerHTML = `
      <div class="card-header" style="align-items:flex-start;">
        <div>
          <span class="tag tag-accent">${escapeHTML(p.source)} #${p.num}</span>
          <span class="tag tag-warn">Day ${p.day} • ${escapeHTML(p.category)}</span>
          <h3 style="margin-top:8px;">${escapeHTML(p.title)}</h3>
        </div>
        <div style="display:flex; gap:6px; flex-wrap:wrap;">
          <button class="${st === "solved" ? "btn-primary" : "btn-secondary"} btn-sm" data-set-status="solved">✓ Solved</button>
          <button class="${st === "review" ? "btn-primary" : "btn-secondary"} btn-sm" data-set-status="review">★ Review</button>
          <button class="btn-ghost btn-sm" data-set-status="todo">Reset</button>
        </div>
      </div>

      <div class="detail-section">
        <h4>Problem Statement</h4>
        <p>${escapeHTML(p.statement)}</p>
      </div>

      <div class="detail-section">
        <h4>Sample Input / Output</h4>
        <div class="sample-box">${escapeHTML(p.sample)}</div>
      </div>

      <div class="detail-section">
        <h4>Pure C Approach (Zero Built-ins)</h4>
        <p>${escapeHTML(p.approach)}</p>
      </div>

      <div class="detail-section">
        <div class="card-header" style="margin-bottom:6px;">
          <h4 style="margin:0;">Pure C Code</h4>
          <button class="btn-secondary btn-sm" id="copyDetailCode">Copy Code</button>
        </div>
        <pre class="code-block"><code>${escapeHTML(defaultCode)}</code></pre>
      </div>
    `;

    box.querySelectorAll("[data-set-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        statusMap[p.id] = btn.dataset.setStatus;
        saveStatus();
        updateProgressUI();
        renderProblems();
      });
    });

    document.getElementById("copyDetailCode").addEventListener("click", () => copyText(defaultCode));
  }

  document.getElementById("problemsList").addEventListener("click", (e) => {
    const row = e.target.closest(".problem-row");
    if (!row) return;
    selectedProblemId = row.dataset.id;
    renderProblems();
  });

  ["searchInput", "sourceFilter", "categoryFilter", "dayFilter", "statusFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderProblems);
    document.getElementById(id).addEventListener("change", renderProblems);
  });

  // ---------------- Pattern Studio ----------------
  const PATTERNS = {
    b24: {
      gen(n) {
        let out = "";
        for (let i = 1; i <= n; i++) {
          for (let j = 1; j <= i; j++) out += j + (j < i ? " " : "");
          out += "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("%d ", j);
        printf("\\n");
    }
}`
    },
    b25: {
      gen(n) {
        let out = "";
        for (let i = n; i >= 1; i--) {
          out += " ".repeat(n - i) + "*".repeat(2 * i - 1) + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) {
    for (int i = n; i >= 1; i--) {
        for (int s = 0; s < n - i; s++) printf(" ");
        for (int j = 0; j < 2 * i - 1; j++) printf("*");
        printf("\\n");
    }
}`
    },
    b26: {
      gen(n) {
        let out = "*".repeat(2 * n - 1) + "\n";
        for (let i = 1; i < n; i++) {
          out += "*".repeat(n - i) + " ".repeat(2 * i - 1) + "*".repeat(n - i) + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) {
    for (int j = 0; j < 2 * n - 1; j++) printf("*");
    printf("\\n");
    for (int i = 1; i < n; i++) {
        for (int j = 0; j < n - i; j++) printf("*");
        for (int j = 0; j < 2 * i - 1; j++) printf(" ");
        for (int j = 0; j < n - i; j++) printf("*");
        printf("\\n");
    }
}`
    },
    b27: {
      gen(n) {
        let out = "";
        const size = 2 * n - 1;
        for (let i = 0; i < size; i++) {
          const row = [];
          for (let j = 0; j < size; j++) {
            const d = Math.min(i, j, size - 1 - i, size - 1 - j);
            row.push(n - d);
          }
          out += row.join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) {
    int size = 2 * n - 1;
    for (int i = 0; i < size; i++) {
        for (int j = 0; j < size; j++) {
            int d = i < j ? i : j;
            if (size - 1 - i < d) d = size - 1 - i;
            if (size - 1 - j < d) d = size - 1 - j;
            printf("%d ", n - d);
        }
        printf("\\n");
    }
}`
    },
    b28: {
      gen(n) {
        let out = "";
        for (let i = 0; i < n; i++) {
          const parts = [];
          for (let k = 0; k <= i; k++) parts.push(2 * k + 1);
          for (let k = i - 1; k >= 0; k--) parts.push(2 * k + 1);
          out += parts.join(" * ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) {
    for (int i = 0; i < n; i++) {
        for (int k = 0; k <= i; k++) {
            printf("%d", 2 * k + 1);
            if (i > 0) printf(" * ");
        }
        for (int k = i - 1; k >= 0; k--) {
            printf("%d", 2 * k + 1);
            if (k > 0) printf(" * ");
        }
        printf("\\n");
    }
}`
    },
    b29: {
      gen(n) {
        const size = n % 2 === 0 ? n + 1 : n;
        let out = "";
        for (let i = 0; i < size; i++) {
          const row = [];
          for (let j = 0; j < size; j++) {
            row.push(i === 0 || i === size - 1 || i === j || i + j === size - 1 ? "*" : " ");
          }
          out += row.join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pattern(int n) { // n odd (e.g., 7)
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || i == j || i + j == n - 1)
                printf("* ");
            else
                printf("  ");
        }
        printf("\\n");
    }
}`
    },
    c16: {
      gen(n) {
        let out = "";
        for (let i = 1; i <= n; i++) out += "*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i) + "\n";
        for (let i = n - 1; i >= 1; i--) out += "*".repeat(i) + " ".repeat(2 * (n - i)) + "*".repeat(i) + "\n";
        return out;
      },
      code: `#include <stdio.h>
void butterfly(int n) {
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i; j++) printf("*");
        for (int j = 1; j <= 2 * (n - i); j++) printf(" ");
        for (int j = 1; j <= i; j++) printf("*");
        printf("\\n");
    }
    for (int i = n - 1; i >= 1; i--) {
        for (int j = 1; j <= i; j++) printf("*");
        for (int j = 1; j <= 2 * (n - i); j++) printf(" ");
        for (int j = 1; j <= i; j++) printf("*");
        printf("\\n");
    }
}`
    },
    c32: {
      gen(n) {
        let out = "";
        for (let i = 1; i <= n; i++) {
          out += " ".repeat(n - i) + Array(i).fill("*").join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pyramid(int n) {
    for (int i = 1; i <= n; i++) {
        for (int s = 0; s < n - i; s++) printf(" ");
        for (int j = 0; j < i; j++) printf("* ");
        printf("\\n");
    }
}`
    },
    c38: {
      gen(n) {
        const size = n % 2 === 0 ? n + 1 : n;
        const mid = Math.floor(size / 2);
        let out = "";
        for (let i = 0; i < size; i++) {
          const row = [];
          for (let j = 0; j < size; j++) {
            const star = i === mid || j === mid ||
              (i === 0 && j > mid) || (i === size - 1 && j < mid) ||
              (j === 0 && i < mid) || (j === size - 1 && i > mid);
            row.push(star ? "*" : " ");
          }
          out += row.join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void swastika(int n) { // n must be odd
    int mid = n / 2;
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            int star = (i == mid || j == mid ||
                        (i == 0 && j > mid) || (i == n - 1 && j < mid) ||
                        (j == 0 && i < mid) || (j == n - 1 && i > mid));
            printf(star ? "* " : "  ");
        }
        printf("\\n");
    }
}`
    },
    c39: {
      gen(n) {
        let out = "";
        for (let i = 0; i < n; i++) {
          let val = 1;
          const row = [];
          for (let j = 0; j <= i; j++) {
            row.push(val);
            val = (val * (i - j)) / (j + 1);
          }
          out += " ".repeat(n - 1 - i) + row.join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void pascal(int n) {
    for (int i = 0; i < n; i++) {
        for (int s = 0; s < n - 1 - i; s++) printf(" ");
        long long val = 1;
        for (int j = 0; j <= i; j++) {
            printf("%lld ", val);
            val = val * (i - j) / (j + 1);
        }
        printf("\\n");
    }
}`
    },
    c63: {
      gen(n) {
        let out = "";
        for (let i = 0; i < n; i++) {
          const row = [];
          for (let j = 0; j < n; j++) {
            if (i === 0 || i === n - 1 || j === 0 || j === n - 1) {
              row.push(i + 1);
            } else {
              const d = Math.min(i, j, n - 1 - i, n - 1 - j);
              row.push(String.fromCharCode(65 + d - 1));
            }
          }
          out += row.join(" ") + "\n";
        }
        return out;
      },
      code: `#include <stdio.h>
void concentricAlpha(int n) {
    for (int i = 0; i < n; i++) {
        for (int j = 0; j < n; j++) {
            if (i == 0 || i == n - 1 || j == 0 || j == n - 1) {
                printf("%d ", i + 1);
            } else {
                int d = i < j ? i : j;
                if (n - 1 - i < d) d = n - 1 - i;
                if (n - 1 - j < d) d = n - 1 - j;
                printf("%c ", 'A' + (d - 1));
            }
        }
        printf("\\n");
    }
}`
    }
  };

  function renderPattern() {
    const key = document.getElementById("patternSelect").value;
    const n = parseInt(document.getElementById("patternSize").value, 10);
    document.getElementById("patternSizeVal").textContent = n;
    const adjusted = (key === "b29" || key === "c38") && n % 2 === 0 ? `${n} (odd -> ${n + 1})` : `${n}`;
    document.getElementById("patternDims").textContent = `N = ${adjusted}`;
    document.getElementById("patternOutput").textContent = PATTERNS[key].gen(n);
    document.getElementById("patternCode").textContent = PATTERNS[key].code;
  }

  document.getElementById("patternSelect").addEventListener("change", renderPattern);
  document.getElementById("patternSize").addEventListener("input", renderPattern);
  document.getElementById("copyPatternCode").addEventListener("click", () => {
    copyText(document.getElementById("patternCode").textContent);
  });

  // ---------------- Toolkit ----------------
  function renderToolkit() {
    document.getElementById("toolkitGrid").innerHTML = DATA.toolkit.map((item, idx) => `
      <div class="card">
        <div class="card-header">
          <h3>${escapeHTML(item.title)}</h3>
          <button class="btn-secondary btn-sm" data-tk-idx="${idx}">Copy</button>
        </div>
        <pre class="code-block"><code>${escapeHTML(item.code)}</code></pre>
      </div>`).join("");

    document.getElementById("toolkitGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-tk-idx]");
      if (btn) copyText(DATA.toolkit[Number(btn.dataset.tkIdx)].code);
    });
  }

  // ---------------- Mock Tests ----------------
  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function updateTimerUI() {
    document.getElementById("timerDisplay").textContent = formatTime(timerSeconds);
  }

  function renderMock() {
    const mock = DATA.mocks[activeMockIdx];
    document.querySelectorAll(".mock-switch").forEach((b) => {
      const isAct = Number(b.dataset.mock) === activeMockIdx;
      b.className = `${isAct ? "btn-primary" : "btn-secondary"} mock-switch`;
    });

    document.getElementById("mockQuestions").innerHTML = mock.questions.map((q) => `
      <div class="card">
        <span class="tag tag-accent">${escapeHTML(q.tag)}</span>
        <h3 style="margin:8px 0 6px;">${escapeHTML(q.id)}: ${escapeHTML(q.title)}</h3>
        <p class="muted" style="color:var(--text);">${escapeHTML(q.prompt)}</p>
        <div style="display:flex; gap:8px; margin-top:12px; flex-wrap:wrap;">
          <button class="btn-secondary btn-sm" data-toggle="hint-${q.id}">Toggle Hint</button>
          <button class="btn-ghost btn-sm" data-toggle="sol-${q.id}">Toggle Pure C Solution</button>
        </div>
        <div id="hint-${q.id}" class="sample-box" style="display:none; margin-top:10px;">Hint: ${escapeHTML(q.hint)}</div>
        <pre id="sol-${q.id}" class="code-block" style="display:none; margin-top:10px;"><code>${escapeHTML(q.code)}</code></pre>
      </div>`).join("");
  }

  document.getElementById("mockQuestions").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-toggle]");
    if (!btn) return;
    const el = document.getElementById(btn.dataset.toggle);
    el.style.display = el.style.display === "none" ? "block" : "none";
  });

  document.querySelectorAll(".mock-switch").forEach((btn) => {
    btn.addEventListener("click", () => {
      clearInterval(timerInterval);
      timerInterval = null;
      activeMockIdx = Number(btn.dataset.mock);
      timerSeconds = DATA.mocks[activeMockIdx].minutes * 60;
      updateTimerUI();
      renderMock();
    });
  });

  document.getElementById("timerStartBtn").addEventListener("click", () => {
    if (timerInterval) return;
    timerInterval = setInterval(() => {
      if (timerSeconds > 0) {
        timerSeconds--;
        updateTimerUI();
      } else {
        clearInterval(timerInterval);
        timerInterval = null;
        showToast("Time is up!");
      }
    }, 1000);
  });

  document.getElementById("timerPauseBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
  });

  document.getElementById("timerResetBtn").addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = DATA.mocks[activeMockIdx].minutes * 60;
    updateTimerUI();
  });

  const scratch = document.getElementById("scratchpadArea");
  scratch.value = localStorage.getItem(SCRATCH_KEY) || "";
  scratch.addEventListener("input", () => {
    localStorage.setItem(SCRATCH_KEY, scratch.value);
  });
  document.getElementById("clearScratchpadBtn").addEventListener("click", () => {
    scratch.value = "";
    localStorage.removeItem(SCRATCH_KEY);
  });

  // ---------------- Init ----------------
  populateCategories();
  updateProgressUI();
  renderProblems();
  renderPattern();
  renderToolkit();
  renderMock();
  updateTimerUI();
})();
