const TOOLS = [
  { id: "roots-affixes", group: "formation", zh: "詞根與字綴", en: "Roots & Affixes", code: "FORM · 01", file: "content/root%20and%20affix/index.html", color: "#d7e8ff" },
  { id: "polysemes", group: "formation", zh: "常用一詞多義", en: "Common Polysemes", code: "FORM · 02", file: "content/polysemy.html", color: "#46d2a8" },
  { id: "phrases", group: "meaning", zh: "常用片語", en: "Common Phrases", code: "MEAN · 01", file: "content/phrases.html", color: "#69a4ff" },
  { id: "collocations", group: "meaning", zh: "常用搭配", en: "Common Collocations", code: "MEAN · 02", file: "content/collocations.html", color: "#c87aee" },
  { id: "buzzwords", group: "applied", zh: "流行術語", en: "Buzz Words", code: "USE · 01", file: "content/buzzwords.html", color: "#ffad2f" },
  { id: "toeic-vocabulary", group: "applied", zh: "TOEIC 多益核心單字", en: "TOEIC Vocabulary", code: "USE · 02", file: "content/TOEIC%20vocab.html", color: "#f2c14e" },
  { id: "word-self-practice", group: "applied", zh: "自主單字練習", en: "Word Self-Practice", code: "USE · 03", file: "content/word-self-practice/entry.html", color: "#29c8b2" }
];

const GROUP_LABELS = { formation: "Word formation", meaning: "Meaning & phrases", applied: "Applied vocabulary" };
const state = { tool: "roots-affixes", loadTimer: null, resizeObserver: null };
const el = {
  formation: document.querySelector("#formationTools"),
  meaning: document.querySelector("#meaningTools"),
  applied: document.querySelector("#appliedTools"),
  directory: document.querySelector("#toolDirectory"),
  stage: document.querySelector("#practiceStage"),
  frame: document.querySelector("#practiceFrame"),
  loading: document.querySelector("#loadingState"),
  error: document.querySelector("#errorState"),
  retry: document.querySelector("#retryButton"),
  activeCode: document.querySelector("#activeCode"),
  activeName: document.querySelector("#activeName"),
  activeCollection: document.querySelector("#activeCollection")
};

function requestedTool() {
  const requested = new URLSearchParams(location.search).get("tool");
  return TOOLS.some(item => item.id === requested) ? requested : TOOLS[0].id;
}

function toolLink(tool) {
  const active = tool.id === state.tool;
  return `
    <a
      class="tool-link"
      href="?tool=${encodeURIComponent(tool.id)}"
      data-tool="${tool.id}"
      ${active ? 'aria-current="page"' : ""}
      style="--tool-color:${tool.color}"
    >
      <span class="tool-index">${tool.code.split(" · ").at(-1)}</span>
      <span class="tool-copy"><strong>${tool.en}</strong><small>${tool.zh}</small></span>
      <span class="tool-action" aria-hidden="true">OPEN →</span>
    </a>`;
}

function renderDirectory() {
  el.formation.innerHTML = TOOLS.filter(tool => tool.group === "formation").map(toolLink).join("");
  el.meaning.innerHTML = TOOLS.filter(tool => tool.group === "meaning").map(toolLink).join("");
  el.applied.innerHTML = TOOLS.filter(tool => tool.group === "applied").map(toolLink).join("");
}

function updateURL(toolId, push) {
  const url = new URL(location.href);
  url.searchParams.set("tool", toolId);
  history[push ? "pushState" : "replaceState"]({ tool: toolId }, "", url);
}

function setStageState(mode) {
  el.loading.hidden = mode !== "loading";
  el.error.hidden = mode !== "error";
  el.frame.hidden = mode !== "ready";
  el.stage.setAttribute("aria-busy", String(mode === "loading"));
}

function disconnectFrameObserver() {
  state.resizeObserver?.disconnect();
  state.resizeObserver = null;
}

function syncFrameHeight() {
  try {
    const frameDocument = el.frame.contentDocument;
    if (!frameDocument?.documentElement || !frameDocument.body) return;
    const height = Math.max(frameDocument.documentElement.scrollHeight, frameDocument.body.scrollHeight, 720);
    el.frame.style.height = `${height}px`;
  } catch (error) {
    el.frame.style.height = "960px";
  }
}

function observeFrameSize() {
  disconnectFrameObserver();
  try {
    const frameDocument = el.frame.contentDocument;
    if (!frameDocument?.body || !("ResizeObserver" in window)) return;
    state.resizeObserver = new ResizeObserver(syncFrameHeight);
    state.resizeObserver.observe(frameDocument.body);
  } catch (error) {
    disconnectFrameObserver();
  }
}

function loadTool(toolId, options = {}) {
  const { push = true, moveToStage = false, force = false } = options;
  const tool = TOOLS.find(item => item.id === toolId) || TOOLS[0];
  const sameTool = state.tool === tool.id;
  state.tool = tool.id;
  renderDirectory();
  el.activeCode.textContent = tool.code;
  el.activeName.textContent = `${tool.en} · ${tool.zh}`;
  el.activeCollection.textContent = GROUP_LABELS[tool.group];
  el.frame.title = `${tool.en} ${tool.zh}`;
  document.title = `${tool.en}｜E Vocabulary`;
  updateURL(tool.id, push);

  if (!sameTool || force || !el.frame.getAttribute("src")) {
    clearTimeout(state.loadTimer);
    disconnectFrameObserver();
    setStageState("loading");
    el.frame.style.height = "720px";
    const source = force ? `${tool.file}?reload=${Date.now()}` : tool.file;
    el.frame.setAttribute("src", source);
    state.loadTimer = setTimeout(() => setStageState("error"), 15000);
  }

  if (moveToStage) {
    el.stage.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
  }
}

function reducedMotion() {
  return matchMedia("(prefers-reduced-motion: reduce)").matches;
}

el.directory.addEventListener("click", event => {
  const link = event.target.closest("[data-tool]");
  if (!link) return;
  event.preventDefault();
  loadTool(link.dataset.tool, { push: true, moveToStage: true });
});

el.frame.addEventListener("load", () => {
  clearTimeout(state.loadTimer);
  setStageState("ready");
  syncFrameHeight();
  observeFrameSize();
});

el.frame.addEventListener("error", () => {
  clearTimeout(state.loadTimer);
  setStageState("error");
});

el.retry.addEventListener("click", () => loadTool(state.tool, { push: false, force: true }));
window.addEventListener("popstate", () => loadTool(requestedTool(), { push: false }));
window.addEventListener("resize", syncFrameHeight);

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: .1 });

document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));
loadTool(requestedTool(), { push: false, force: true });
