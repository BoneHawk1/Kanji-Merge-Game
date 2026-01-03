const GRID_START = { rows: 5, cols: 5 };
const GRID_EXPANSIONS = [
  { threshold: 12, rows: 5, cols: 6 },
  { threshold: 20, rows: 6, cols: 6 },
];

const STORAGE_KEY = "kanji-merge-farm-v1";

const SEED_SPAWN_INTERVAL = 30_000;
const SEED_CAP = 3;
const SEED_GROWTH = 15_000;
const SEED_RRTK_CHANCE = 0.5;
const FERTILIZER_BONUS = 0.2;
const FERTILIZER_DURATION = 60_000;

const READING_DECAY_RATE = 1 / 3;
const MEANING_DECAY_RATE = 1 / 4;
const DECAY_PAUSE_MS = 5_000;

const DUE_THRESHOLD = 60;
const URGENT_THRESHOLD = 30;

const SEED_UNLOCKS = [
  { threshold: 0, ids: ["人", "木", "水", "火", "口", "日"] },
  { threshold: 6, ids: ["月", "女", "子"] },
  { threshold: 12, ids: ["心", "田", "力"] },
];

const BASE_ENTITIES = [
  // Tier 0 radicals (also base kanji)
  {
    id: "人",
    glyph: "人",
    tier: 0,
    meanings: ["person", "human"],
    readings: ["ひと", "じん", "にん"],
    components: [],
  },
  {
    id: "木",
    glyph: "木",
    tier: 0,
    meanings: ["tree", "wood"],
    readings: ["き", "もく", "ぼく"],
    components: [],
  },
  {
    id: "水",
    glyph: "水",
    tier: 0,
    meanings: ["water"],
    readings: ["みず", "すい"],
    components: [],
  },
  {
    id: "火",
    glyph: "火",
    tier: 0,
    meanings: ["fire"],
    readings: ["ひ", "か"],
    components: [],
  },
  {
    id: "口",
    glyph: "口",
    tier: 0,
    meanings: ["mouth"],
    readings: ["くち", "こう", "く"],
    components: [],
  },
  {
    id: "日",
    glyph: "日",
    tier: 0,
    meanings: ["sun", "day"],
    readings: ["ひ", "にち", "じつ"],
    components: [],
  },
  {
    id: "月",
    glyph: "月",
    tier: 0,
    meanings: ["moon", "month"],
    readings: ["つき", "げつ", "がつ"],
    components: [],
  },
  {
    id: "女",
    glyph: "女",
    tier: 0,
    meanings: ["woman", "female"],
    readings: ["おんな", "じょ"],
    components: [],
  },
  {
    id: "子",
    glyph: "子",
    tier: 0,
    meanings: ["child", "kid"],
    readings: ["こ", "し"],
    components: [],
  },
  {
    id: "心",
    glyph: "心",
    tier: 0,
    meanings: ["heart", "mind"],
    readings: ["こころ", "しん"],
    components: [],
  },
  {
    id: "田",
    glyph: "田",
    tier: 0,
    meanings: ["field", "rice field"],
    readings: ["た", "でん"],
    components: [],
  },
  {
    id: "力",
    glyph: "力",
    tier: 0,
    meanings: ["power", "strength"],
    readings: ["ちから", "りょく", "りき"],
    components: [],
  },
  // Tier 1 base kanji
  {
    id: "休",
    glyph: "休",
    tier: 1,
    meanings: ["rest", "break"],
    readings: ["やすむ", "きゅう"],
    components: ["人", "木"],
  },
  {
    id: "明",
    glyph: "明",
    tier: 1,
    meanings: ["bright", "clear"],
    readings: ["あかるい", "めい"],
    components: ["日", "月"],
  },
  {
    id: "好",
    glyph: "好",
    tier: 1,
    meanings: ["like", "fond"],
    readings: ["すき", "こう"],
    components: ["女", "子"],
  },
  {
    id: "林",
    glyph: "林",
    tier: 1,
    meanings: ["woods", "grove"],
    readings: ["はやし", "りん"],
    components: ["木", "木"],
  },
  {
    id: "炎",
    glyph: "炎",
    tier: 1,
    meanings: ["flame", "blaze"],
    readings: ["ほのお", "えん"],
    components: ["火", "火"],
  },
  {
    id: "男",
    glyph: "男",
    tier: 1,
    meanings: ["man", "male"],
    readings: ["おとこ", "だん"],
    components: ["田", "力"],
  },
  {
    id: "思",
    glyph: "思",
    tier: 1,
    meanings: ["think", "thought"],
    readings: ["おもう", "し"],
    components: ["田", "心"],
  },
  {
    id: "加",
    glyph: "加",
    tier: 1,
    meanings: ["add", "increase"],
    readings: ["くわえる", "か"],
    components: ["力", "口"],
  },
  // Tier 2 advanced kanji
  {
    id: "森",
    glyph: "森",
    tier: 2,
    meanings: ["forest", "woods"],
    readings: ["もり", "しん"],
    components: ["林", "木"],
  },
  {
    id: "回",
    glyph: "回",
    tier: 2,
    meanings: ["turn", "return"],
    readings: ["まわる", "かい"],
    components: ["口", "口"],
  },
  {
    id: "品",
    glyph: "品",
    tier: 2,
    meanings: ["goods", "item", "quality"],
    readings: ["しな", "ひん"],
    components: ["回", "口"],
  },
  {
    id: "昌",
    glyph: "昌",
    tier: 2,
    meanings: ["prosper", "bright"],
    readings: ["しょう"],
    components: ["日", "日"],
  },
  {
    id: "晶",
    glyph: "晶",
    tier: 2,
    meanings: ["sparkle", "crystal"],
    readings: ["しょう"],
    components: ["昌", "日"],
  },
  {
    id: "朋",
    glyph: "朋",
    tier: 2,
    meanings: ["friend", "companion"],
    readings: ["とも", "ほう"],
    components: ["月", "月"],
  },
  {
    id: "努",
    glyph: "努",
    tier: 2,
    meanings: ["effort", "strive"],
    readings: ["つとめる", "ど"],
    components: ["女", "力"],
  },
  {
    id: "畑",
    glyph: "畑",
    tier: 2,
    meanings: ["field", "farm"],
    readings: ["はたけ"],
    components: ["田", "火"],
  },
];

const RRTK_ENTITIES = window.RRTK_ENTITIES || [];
const RRTK_ORDER = window.RRTK_ORDER || [];
const RRTK_SET = new Set(RRTK_ORDER);

const ENTITIES = mergeEntities(BASE_ENTITIES, RRTK_ENTITIES);

const RECIPES = [
  { inputs: ["人", "木"], output: "休" },
  { inputs: ["日", "月"], output: "明" },
  { inputs: ["女", "子"], output: "好" },
  { inputs: ["木", "木"], output: "林" },
  { inputs: ["火", "火"], output: "炎" },
  { inputs: ["田", "力"], output: "男" },
  { inputs: ["田", "心"], output: "思" },
  { inputs: ["力", "口"], output: "加" },
  { inputs: ["林", "木"], output: "森" },
  { inputs: ["口", "口"], output: "回" },
  { inputs: ["回", "口"], output: "品" },
  { inputs: ["日", "日"], output: "昌" },
  { inputs: ["昌", "日"], output: "晶" },
  { inputs: ["月", "月"], output: "朋" },
  { inputs: ["女", "力"], output: "努" },
  { inputs: ["田", "火"], output: "畑" },
];

function mergeEntities(baseEntities, rrtkEntities) {
  const map = new Map();
  rrtkEntities.forEach((entry) => {
    map.set(entry.id, { ...entry });
  });
  baseEntities.forEach((entry) => {
    const existing = map.get(entry.id);
    if (existing) {
      const readings = mergeUnique(entry.readings, existing.readings);
      const meanings = mergeUnique(entry.meanings, existing.meanings);
      map.set(entry.id, {
        ...existing,
        ...entry,
        readings,
        meanings,
        components: entry.components && entry.components.length ? entry.components : existing.components || [],
      });
    } else {
      map.set(entry.id, entry);
    }
  });
  return Array.from(map.values());
}

function mergeUnique(primary = [], secondary = []) {
  const merged = new Set();
  primary.forEach((item) => merged.add(item));
  secondary.forEach((item) => merged.add(item));
  return Array.from(merged);
}

const ENTITY_MAP = new Map(ENTITIES.map((entry) => [entry.id, entry]));
const RECIPE_MAP = new Map();
for (const recipe of RECIPES) {
  const key = getRecipeKey(recipe.inputs);
  RECIPE_MAP.set(key, recipe.output);
}

const gridEl = document.getElementById("grid");
const seedCountEl = document.getElementById("seed-count");
const seedTimerEl = document.getElementById("seed-timer");
const streakEl = document.getElementById("streak");
const fertilizerEl = document.getElementById("fertilizer");
const codexCountEl = document.getElementById("codex-count");
const gridSizeEl = document.getElementById("grid-size");
const plantModeBtn = document.getElementById("plant-mode");
const clearSelectionBtn = document.getElementById("clear-selection");
const clearSaveBtn = document.getElementById("clear-save");
const modeIndicator = document.getElementById("mode-indicator");

const promptPanel = document.getElementById("prompt-panel");
const promptGlyphEl = document.getElementById("prompt-glyph");
const promptTextEl = document.getElementById("prompt-text");
const promptInput = document.getElementById("prompt-input");
const promptSubmit = document.getElementById("prompt-submit");
const promptGiveUp = document.getElementById("prompt-giveup");
const promptFeedback = document.getElementById("prompt-feedback");

const codexSearch = document.getElementById("codex-search");
const codexListEl = document.getElementById("codex-list");
const codexDetailEl = document.getElementById("codex-detail");
const codexProgressEl = document.getElementById("codex-progress");

let isComposing = false;

const state = {
  rows: GRID_START.rows,
  cols: GRID_START.cols,
  tiles: [],
  seedBank: {
    count: 1,
    lastSpawn: performance.now(),
  },
  plantingMode: false,
  selectedIndex: null,
  dragIndex: null,
  discovered: new Set(),
  codexOrder: [],
  codexCache: { query: "", size: 0 },
  prompt: null,
  promptJustShown: false,
  streak: 0,
  fertilizerUntil: 0,
  lastTick: performance.now(),
};

resetState();
loadState();
initEvents();
updateUnlocks();
render();
setInterval(tick, 1000);

function initGrid() {
  state.tiles = new Array(state.rows * state.cols).fill(null);
}

function resetState() {
  const now = performance.now();
  state.rows = GRID_START.rows;
  state.cols = GRID_START.cols;
  initGrid();
  state.seedBank = {
    count: 1,
    lastSpawn: now,
  };
  state.plantingMode = false;
  state.selectedIndex = null;
  state.dragIndex = null;
  state.discovered = new Set();
  state.codexOrder = [];
  state.codexCache = { query: "", size: 0 };
  state.prompt = null;
  state.promptJustShown = false;
  state.streak = 0;
  state.fertilizerUntil = 0;
  state.lastTick = now;
  promptInput.value = "";
  promptFeedback.textContent = "";
  codexSearch.value = "";
  renderCodexDetailPlaceholder();
}

function initEvents() {
  plantModeBtn.addEventListener("click", () => {
    if (state.seedBank.count <= 0) {
      return;
    }
    state.plantingMode = !state.plantingMode;
    if (state.plantingMode) {
      state.selectedIndex = null;
    }
    render();
  });

  clearSelectionBtn.addEventListener("click", () => {
    state.selectedIndex = null;
    state.plantingMode = false;
    render();
  });

  clearSaveBtn.addEventListener("click", () => {
    const confirmed = window.confirm("Clear saved game and restart?");
    if (!confirmed) {
      return;
    }
    localStorage.removeItem(STORAGE_KEY);
    resetState();
    updateUnlocks();
    render();
  });

  gridEl.addEventListener("click", (event) => {
    const tileEl = event.target.closest(".tile");
    if (!tileEl) {
      return;
    }
    const index = Number(tileEl.dataset.index);
    handleTileClick(index);
  });

  gridEl.addEventListener("dragstart", (event) => {
    const tileEl = event.target.closest(".tile");
    if (!tileEl) {
      return;
    }
    const index = Number(tileEl.dataset.index);
    const tile = state.tiles[index];
    if (!tile || tile.kind === "seed" || tileCooldownActive(tile)) {
      event.preventDefault();
      return;
    }
    if (tile.state !== "healthy") {
      event.preventDefault();
      return;
    }
    state.dragIndex = index;
  });

  gridEl.addEventListener("dragover", (event) => {
    event.preventDefault();
  });

  gridEl.addEventListener("drop", (event) => {
    event.preventDefault();
    const tileEl = event.target.closest(".tile");
    if (!tileEl || state.dragIndex === null) {
      return;
    }
    const targetIndex = Number(tileEl.dataset.index);
    handleDrop(state.dragIndex, targetIndex);
    state.dragIndex = null;
  });

  promptSubmit.addEventListener("click", () => submitPrompt(false));
  promptGiveUp.addEventListener("click", () => submitPrompt(true));
  promptInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      submitPrompt(false);
    }
  });

  promptInput.addEventListener("compositionstart", () => {
    isComposing = true;
  });
  promptInput.addEventListener("compositionend", () => {
    isComposing = false;
    maybeConvertInput();
  });
  promptInput.addEventListener("input", () => {
    maybeConvertInput();
  });

  codexSearch.addEventListener("input", () => {
    renderCodexList(true);
  });
}

function tick() {
  const now = performance.now();
  const deltaSeconds = (now - state.lastTick) / 1000;
  state.lastTick = now;

  updateSeedBank(now);
  updateSeeds(now);
  updateBars(now, deltaSeconds);
  updatePrompt(now);
  updateUnlocks();
  render();
  saveState();
}

function updateSeedBank(now) {
  if (state.seedBank.count < SEED_CAP) {
    const elapsed = now - state.seedBank.lastSpawn;
    if (elapsed >= SEED_SPAWN_INTERVAL) {
      state.seedBank.count += 1;
      state.seedBank.lastSpawn = now;
    }
  }
}

function updateSeeds(now) {
  state.tiles.forEach((tile, index) => {
    if (!tile || tile.kind !== "seed") {
      return;
    }
    if (now - tile.plantedAt >= tile.growthDuration) {
      const seedId = getRandomUnlockedSeed();
      state.tiles[index] = createTile(seedId, now);
      discoverEntity(seedId);
    }
  });
}

function updateBars(now, deltaSeconds) {
  state.tiles.forEach((tile) => {
    if (!tile || tile.kind === "seed") {
      return;
    }
    if (tile.readingBar > 0 && now > tile.readingPauseUntil) {
      tile.readingBar = clamp(tile.readingBar - READING_DECAY_RATE * deltaSeconds, 0, 100);
    }
    if (tile.meaningBar > 0 && now > tile.meaningPauseUntil) {
      tile.meaningBar = clamp(tile.meaningBar - MEANING_DECAY_RATE * deltaSeconds, 0, 100);
    }
    tile.state = getTileState(tile);
  });
}

function updatePrompt() {
  if (state.prompt) {
    return;
  }
  const dueTiles = [];
  state.tiles.forEach((tile, index) => {
    if (!tile || tile.kind === "seed") {
      return;
    }
    if (tile.readingBar <= DUE_THRESHOLD || tile.meaningBar <= DUE_THRESHOLD) {
      dueTiles.push({ index, tile, dueLevel: Math.min(tile.readingBar, tile.meaningBar) });
    }
  });
  if (dueTiles.length === 0) {
    return;
  }
  dueTiles.sort((a, b) => a.dueLevel - b.dueLevel);
  const pick = dueTiles[0];
  state.prompt = buildPromptForTile(pick.index, pick.tile);
  state.promptJustShown = true;
  promptFeedback.textContent = "";
}

function updateUnlocks() {
  const count = state.discovered.size;
  for (const unlock of GRID_EXPANSIONS) {
    if (count >= unlock.threshold) {
      if (state.rows !== unlock.rows || state.cols !== unlock.cols) {
        expandGrid(unlock.rows, unlock.cols);
      }
    }
  }
}

function expandGrid(rows, cols) {
  const newTiles = new Array(rows * cols).fill(null);
  for (let r = 0; r < state.rows; r += 1) {
    for (let c = 0; c < state.cols; c += 1) {
      newTiles[r * cols + c] = state.tiles[r * state.cols + c];
    }
  }
  state.rows = rows;
  state.cols = cols;
  state.tiles = newTiles;
}

function buildPromptForTile(index, tile) {
  const readingDue = tile.readingBar <= DUE_THRESHOLD;
  const meaningDue = tile.meaningBar <= DUE_THRESHOLD;
  const dueBar = pickDueBar(readingDue, meaningDue, tile);

  if (dueBar === "meaning") {
    return {
      index,
      tileId: tile.entity.id,
      type: "meaning",
      targetBar: "meaning",
      promptText: "Meaning prompt: enter the English meaning",
      expects: tile.entity.meanings,
    };
  }

  return {
    index,
    tileId: tile.entity.id,
    type: "reading",
    targetBar: "reading",
    promptText: "Reading prompt: enter the hiragana reading",
    expects: tile.entity.readings,
  };
}

function pickDueBar(readingDue, meaningDue, tile) {
  if (readingDue && meaningDue) {
    if (tile.readingBar === tile.meaningBar) {
      return Math.random() < 0.5 ? "reading" : "meaning";
    }
    return tile.readingBar < tile.meaningBar ? "reading" : "meaning";
  }
  if (readingDue) {
    return "reading";
  }
  if (meaningDue) {
    return "meaning";
  }
  return tile.readingBar <= tile.meaningBar ? "reading" : "meaning";
}

function handleTileClick(index) {
  const tile = state.tiles[index];
  if (state.plantingMode) {
    if (!tile && state.seedBank.count > 0) {
      plantSeedAt(index);
      state.plantingMode = false;
    }
    render();
    return;
  }

  if (state.selectedIndex === null) {
    if (!tile) {
      return;
    }
    state.selectedIndex = index;
    render();
    return;
  }

  if (state.selectedIndex === index) {
    state.selectedIndex = null;
    render();
    return;
  }

  handleDrop(state.selectedIndex, index);
  state.selectedIndex = null;
}

function handleDrop(sourceIndex, targetIndex) {
  const source = state.tiles[sourceIndex];
  const target = state.tiles[targetIndex];
  if (!source || source.kind === "seed") {
    return;
  }
  if (tileCooldownActive(source) || source.state !== "healthy") {
    return;
  }

  if (!target) {
    state.tiles[targetIndex] = source;
    state.tiles[sourceIndex] = null;
    return;
  }

  if (target.kind === "seed") {
    return;
  }
  if (tileCooldownActive(target) || target.state !== "healthy") {
    return;
  }

  if (tryMerge(sourceIndex, targetIndex)) {
    return;
  }

  applyInvalidMergePenalty(source, target);
}

function tryMerge(sourceIndex, targetIndex) {
  const source = state.tiles[sourceIndex];
  const target = state.tiles[targetIndex];
  const outputId = getRecipeOutput(source.entity.id, target.entity.id);
  if (!outputId) {
    return false;
  }
  const now = performance.now();
  const outputTile = createTile(outputId, now);
  discoverEntity(outputId);
  state.tiles[targetIndex] = outputTile;
  state.tiles[sourceIndex] = null;
  return true;
}

function applyInvalidMergePenalty(source, target) {
  const now = performance.now();
  source.cooldownUntil = now + 2_000;
  target.cooldownUntil = now + 2_000;
  if (source.entity.tier > 0) {
    source.readingBar = clamp(source.readingBar - 5, 0, 100);
    source.meaningBar = clamp(source.meaningBar - 5, 0, 100);
  }
  if (target.entity.tier > 0) {
    target.readingBar = clamp(target.readingBar - 5, 0, 100);
    target.meaningBar = clamp(target.meaningBar - 5, 0, 100);
  }
  source.state = getTileState(source);
  target.state = getTileState(target);
}

function plantSeedAt(index) {
  if (state.tiles[index]) {
    return;
  }
  const now = performance.now();
  state.seedBank.count -= 1;
  const growthDuration = SEED_GROWTH * (isFertilizerActive(now) ? 1 - FERTILIZER_BONUS : 1);
  state.tiles[index] = {
    kind: "seed",
    plantedAt: now,
    growthDuration,
  };
}

function createTile(entityId, now) {
  const entity = ENTITY_MAP.get(entityId);
  return {
    kind: "kanji",
    entity,
    readingBar: 100,
    meaningBar: 100,
    readingPauseUntil: 0,
    meaningPauseUntil: 0,
    cooldownUntil: 0,
    dormantStreak: 0,
    state: "healthy",
    createdAt: now,
  };
}

function discoverEntity(entityId) {
  if (state.discovered.has(entityId)) {
    return;
  }
  state.discovered.add(entityId);
  state.codexOrder.push(entityId);
  updateUnlocks();
}

function submitPrompt(forceWrong) {
  if (!state.prompt) {
    return;
  }
  const prompt = state.prompt;
  const tile = state.tiles[prompt.index];
  if (!tile || tile.entity.id !== prompt.tileId) {
    state.prompt = null;
    render();
    return;
  }

  const rawInput = promptInput.value.trim();
  const normalizedInput = normalizeInput(rawInput, prompt.type);
  const expects = prompt.expects.map((entry) => normalizeInput(entry, prompt.type));

  const correct = !forceWrong && expects.includes(normalizedInput);

  if (correct) {
    handleCorrectAnswer(tile, prompt);
    promptFeedback.textContent = "Correct!";
    updateStreak(true);
  } else {
    handleWrongAnswer(tile, prompt);
    promptFeedback.textContent = forceWrong ? "Marked incorrect." : "Not quite.";
    updateStreak(false);
  }

  promptInput.value = "";
  state.prompt = null;
}

function handleCorrectAnswer(tile, prompt) {
  const now = performance.now();
  if (tile.state === "dormant") {
    tile.dormantStreak += 1;
    if (tile.dormantStreak >= 2) {
      tile.readingBar = 80;
      tile.meaningBar = 80;
      tile.readingPauseUntil = now + DECAY_PAUSE_MS;
      tile.meaningPauseUntil = now + DECAY_PAUSE_MS;
      tile.dormantStreak = 0;
    }
    tile.state = getTileState(tile);
    return;
  }

  if (prompt.targetBar === "reading") {
    tile.readingBar = 100;
    tile.readingPauseUntil = now + DECAY_PAUSE_MS;
  } else {
    tile.meaningBar = 100;
    tile.meaningPauseUntil = now + DECAY_PAUSE_MS;
  }
  tile.state = getTileState(tile);
}

function handleWrongAnswer(tile, prompt) {
  if (tile.state === "dormant") {
    tile.dormantStreak = 0;
    return;
  }
  if (prompt.targetBar === "reading") {
    tile.readingBar = clamp(tile.readingBar - 15, 0, 100);
  } else {
    tile.meaningBar = clamp(tile.meaningBar - 15, 0, 100);
  }
  tile.state = getTileState(tile);
}

function updateStreak(isCorrect) {
  if (!isCorrect) {
    state.streak = 0;
    return;
  }
  state.streak += 1;
  if (state.streak === 3) {
    state.seedBank.count = Math.min(SEED_CAP, state.seedBank.count + 1);
  }
  if (state.streak === 5) {
    state.fertilizerUntil = performance.now() + FERTILIZER_DURATION;
  }
}

function render() {
  seedCountEl.textContent = state.seedBank.count;
  seedTimerEl.textContent = formatSeedTimer();
  streakEl.textContent = state.streak;
  fertilizerEl.textContent = isFertilizerActive(performance.now())
    ? "Fertilizer: active"
    : "Fertilizer: off";
  const totalKanji = RRTK_ORDER.length ? RRTK_ORDER.length : ENTITIES.length;
  const discoveredCount = RRTK_ORDER.length
    ? Array.from(state.discovered).filter((id) => RRTK_SET.has(id)).length
    : state.discovered.size;
  const remaining = Math.max(0, totalKanji - discoveredCount);
  codexCountEl.textContent = discoveredCount;
  codexProgressEl.textContent = `Discovered ${discoveredCount} / ${totalKanji} • Remaining ${remaining}`;
  gridSizeEl.textContent = `Grid ${state.rows}x${state.cols}`;
  plantModeBtn.disabled = state.seedBank.count <= 0;
  plantModeBtn.textContent = state.plantingMode ? "Planting..." : "Plant Seed";
  modeIndicator.textContent = state.plantingMode
    ? "Select an empty tile to plant"
    : "Drag to merge or tap to select";

  renderGrid();
  renderPrompt();
  renderCodexList();
}

function renderGrid() {
  gridEl.style.gridTemplateColumns = `repeat(${state.cols}, minmax(0, 1fr))`;
  const fragments = document.createDocumentFragment();
  for (let i = 0; i < state.tiles.length; i += 1) {
    const tile = state.tiles[i];
    const tileEl = document.createElement("div");
    tileEl.className = "tile";
    tileEl.dataset.index = i;

    if (!tile) {
      tileEl.classList.add("empty");
      tileEl.textContent = state.plantingMode ? "+" : "";
      if (state.plantingMode) {
        tileEl.setAttribute("aria-label", "Plant seed here");
      }
      fragments.appendChild(tileEl);
      continue;
    }

    if (tile.kind === "seed") {
      tileEl.classList.add("seed");
      const remaining = Math.max(0, tile.growthDuration - (performance.now() - tile.plantedAt));
      tileEl.innerHTML = `Seed<br><span>${formatCountdown(remaining)}</span>`;
      fragments.appendChild(tileEl);
      continue;
    }

    tileEl.textContent = tile.entity.glyph;
    if (state.selectedIndex === i) {
      tileEl.classList.add("selected");
    }
    if (state.prompt && state.prompt.index === i) {
      tileEl.classList.add("prompt-target");
    }
    tileEl.setAttribute("draggable", true);
    tileEl.classList.toggle("withering", tile.state === "withering");
    tileEl.classList.toggle("dormant", tile.state === "dormant");
    tileEl.classList.toggle("cooldown", tileCooldownActive(tile));

    const tag = document.createElement("div");
    tag.className = "tag";
    tag.textContent = tile.entity.tier === 0 ? "radical" : `tier ${tile.entity.tier}`;
    tileEl.appendChild(tag);

    const bars = document.createElement("div");
    bars.className = "bars";
    const reading = document.createElement("div");
    reading.className = "bar reading";
    reading.style.setProperty("--level", (tile.readingBar / 100).toFixed(2));
    const meaning = document.createElement("div");
    meaning.className = "bar meaning";
    meaning.style.setProperty("--level", (tile.meaningBar / 100).toFixed(2));
    bars.appendChild(reading);
    bars.appendChild(meaning);
    tileEl.appendChild(bars);

    if (tileCooldownActive(tile)) {
      const cooldown = document.createElement("div");
      cooldown.className = "cooldown-timer";
      cooldown.textContent = `${Math.ceil((tile.cooldownUntil - performance.now()) / 1000)}s`;
      tileEl.appendChild(cooldown);
    }

    fragments.appendChild(tileEl);
  }
  gridEl.innerHTML = "";
  gridEl.appendChild(fragments);
}

function renderPrompt() {
  if (!state.prompt) {
    promptPanel.classList.add("hidden");
    return;
  }
  promptPanel.classList.remove("hidden");
  const tile = state.tiles[state.prompt.index];
  promptGlyphEl.textContent = tile ? tile.entity.glyph : "?";
  promptTextEl.textContent = state.prompt.promptText;
  promptInput.dataset.mode = state.prompt.type === "reading" ? "kana" : "latin";
  if (state.promptJustShown) {
    promptInput.focus();
    state.promptJustShown = false;
  }
}

function renderCodexList(force = false) {
  const query = codexSearch.value.trim().toLowerCase();
  if (!force && state.codexCache.query === query && state.codexCache.size === state.discovered.size) {
    return;
  }
  state.codexCache = { query, size: state.discovered.size };
  codexListEl.innerHTML = "";

  const items = Array.from(state.discovered)
    .map((id) => ENTITY_MAP.get(id))
    .filter(Boolean)
    .sort((a, b) => {
      const aIndex = a.rtkIndex ?? Number.POSITIVE_INFINITY;
      const bIndex = b.rtkIndex ?? Number.POSITIVE_INFINITY;
      if (aIndex !== bIndex) {
        return aIndex - bIndex;
      }
      if (a.tier !== b.tier) {
        return a.tier - b.tier;
      }
      return a.glyph.localeCompare(b.glyph);
    });

  items
    .filter((entry) => {
      if (!query) {
        return true;
      }
      return (
        entry.glyph.includes(query) ||
        entry.meanings.some((meaning) => meaning.toLowerCase().includes(query))
      );
    })
    .forEach((entry) => {
      const item = document.createElement("div");
      item.className = "codex-item";
      item.innerHTML = `<div class="codex-glyph">${entry.glyph}</div>
        <div>
          <div>${entry.meanings[0]}</div>
          <div class="stat-sub">${entry.readings.join(" / ")}</div>
        </div>`;
      item.addEventListener("click", () => {
        renderCodexDetail(entry);
      });
      codexListEl.appendChild(item);
    });
}

function renderCodexDetail(entry) {
  codexDetailEl.innerHTML = `
    <div class="codex-glyph">${entry.glyph}</div>
    <div class="codex-meta"><strong>Readings:</strong> ${entry.readings.join(", ")}</div>
    <div class="codex-meta"><strong>Meanings:</strong> ${entry.meanings.join(", ")}</div>
    <div class="codex-meta"><strong>Components:</strong> ${entry.components.length ? entry.components.join(" + ") : "—"}</div>
  `;
}

function renderCodexDetailPlaceholder() {
  codexDetailEl.innerHTML = `
    <div class="codex-glyph">?</div>
    <div class="codex-meta">Discover a kanji to see details.</div>
  `;
}

function getRecipeOutput(a, b) {
  return RECIPE_MAP.get(getRecipeKey([a, b]));
}

function getRecipeKey(inputs) {
  return [...inputs].sort().join("+");
}

function tileCooldownActive(tile) {
  return performance.now() < tile.cooldownUntil;
}

function getTileState(tile) {
  if (tile.readingBar <= 0 && tile.meaningBar <= 0) {
    return "dormant";
  }
  if (tile.readingBar <= 0 || tile.meaningBar <= 0) {
    return "withering";
  }
  return "healthy";
}

function normalizeInput(value, type) {
  if (!value) {
    return "";
  }
  if (type === "meaning") {
    return value.trim().toLowerCase();
  }
  if (type === "reading") {
    return romajiToHiragana(value.trim());
  }
  return value.trim();
}

function formatCountdown(ms) {
  const seconds = Math.ceil(ms / 1000);
  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function formatSeedTimer() {
  if (state.seedBank.count >= SEED_CAP) {
    return "Ready";
  }
  const now = performance.now();
  const elapsed = now - state.seedBank.lastSpawn;
  const remaining = Math.max(0, SEED_SPAWN_INTERVAL - elapsed);
  return formatCountdown(remaining);
}

function isFertilizerActive(now) {
  return now < state.fertilizerUntil;
}

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function getRandomUnlockedSeed() {
  const basePool = getBaseSeedPool();
  const rrtkPool = RRTK_ORDER.length ? RRTK_ORDER : [];
  if (!basePool.length && rrtkPool.length) {
    return randomFrom(rrtkPool);
  }
  if (!rrtkPool.length && basePool.length) {
    return randomFrom(basePool);
  }
  const useRrtk = Math.random() < SEED_RRTK_CHANCE;
  return randomFrom(useRrtk ? rrtkPool : basePool);
}

function getBaseSeedPool() {
  const unlocked = [];
  const count = state.discovered.size;
  for (const unlock of SEED_UNLOCKS) {
    if (count >= unlock.threshold) {
      unlocked.push(...unlock.ids);
    }
  }
  return unlocked;
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function saveState() {
  if (!window.localStorage) {
    return;
  }
  const now = performance.now();
  const seedSpawnRemaining =
    state.seedBank.count >= SEED_CAP
      ? 0
      : Math.max(0, SEED_SPAWN_INTERVAL - (now - state.seedBank.lastSpawn));
  const payload = {
    version: 1,
    rows: state.rows,
    cols: state.cols,
    seedBank: {
      count: state.seedBank.count,
      seedSpawnRemaining,
    },
    tiles: state.tiles.map((tile) => serializeTile(tile, now)),
    discovered: Array.from(state.discovered),
    codexOrder: [...state.codexOrder],
    streak: state.streak,
    fertilizerRemaining: Math.max(0, state.fertilizerUntil - now),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn("Failed to save game state", error);
  }
}

function loadState() {
  if (!window.localStorage) {
    return false;
  }
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    return false;
  }
  try {
    const data = JSON.parse(raw);
    if (!data || data.version !== 1) {
      return false;
    }
    const now = performance.now();
    state.rows = Number(data.rows) || GRID_START.rows;
    state.cols = Number(data.cols) || GRID_START.cols;
    state.tiles = new Array(state.rows * state.cols).fill(null);

    const storedTiles = Array.isArray(data.tiles) ? data.tiles : [];
    for (let i = 0; i < state.tiles.length && i < storedTiles.length; i += 1) {
      state.tiles[i] = hydrateTile(storedTiles[i], now);
    }

    const storedSeedBank = data.seedBank || {};
    const seedSpawnRemaining = clamp(Number(storedSeedBank.seedSpawnRemaining) || 0, 0, SEED_SPAWN_INTERVAL);
    const seedCount = clamp(Number(storedSeedBank.count) || 0, 0, SEED_CAP);
    state.seedBank = {
      count: seedCount,
      lastSpawn: now - (SEED_SPAWN_INTERVAL - seedSpawnRemaining),
    };

    const discovered = new Set((data.discovered || []).filter((id) => ENTITY_MAP.has(id)));
    state.tiles.forEach((tile) => {
      if (tile && tile.kind === "kanji") {
        discovered.add(tile.entity.id);
      }
    });
    state.discovered = discovered;
    const codexOrder = Array.isArray(data.codexOrder) ? data.codexOrder : [];
    state.codexOrder = codexOrder.filter((id) => discovered.has(id));

    if (state.codexOrder.length === 0 && discovered.size > 0) {
      state.codexOrder = [...discovered];
    }

    state.streak = Number(data.streak) || 0;
    state.fertilizerUntil = now + (Number(data.fertilizerRemaining) || 0);
    state.prompt = null;
    state.promptJustShown = false;
    state.lastTick = now;
    promptInput.value = "";
    promptFeedback.textContent = "";
    codexSearch.value = "";
    renderCodexDetailPlaceholder();
    return true;
  } catch (error) {
    console.warn("Failed to load game state", error);
    return false;
  }
}

function serializeTile(tile, now) {
  if (!tile) {
    return null;
  }
  if (tile.kind === "seed") {
    return {
      kind: "seed",
      growthDuration: tile.growthDuration,
      growthRemaining: Math.max(0, tile.growthDuration - (now - tile.plantedAt)),
    };
  }
  return {
    kind: "kanji",
    id: tile.entity.id,
    readingBar: tile.readingBar,
    meaningBar: tile.meaningBar,
    readingPauseRemaining: Math.max(0, tile.readingPauseUntil - now),
    meaningPauseRemaining: Math.max(0, tile.meaningPauseUntil - now),
    cooldownRemaining: Math.max(0, tile.cooldownUntil - now),
    dormantStreak: tile.dormantStreak,
  };
}

function hydrateTile(data, now) {
  if (!data || !data.kind) {
    return null;
  }
  if (data.kind === "seed") {
    const growthDuration = Number(data.growthDuration) || SEED_GROWTH;
    const growthRemaining = Number(data.growthRemaining) || growthDuration;
    return {
      kind: "seed",
      plantedAt: now - (growthDuration - growthRemaining),
      growthDuration,
    };
  }
  if (data.kind === "kanji") {
    const entity = ENTITY_MAP.get(data.id);
    if (!entity) {
      return null;
    }
    const readingBar = clamp(Number(data.readingBar) || 0, 0, 100);
    const meaningBar = clamp(Number(data.meaningBar) || 0, 0, 100);
    const tile = {
      kind: "kanji",
      entity,
      readingBar,
      meaningBar,
      readingPauseUntil: now + (Number(data.readingPauseRemaining) || 0),
      meaningPauseUntil: now + (Number(data.meaningPauseRemaining) || 0),
      cooldownUntil: now + (Number(data.cooldownRemaining) || 0),
      dormantStreak: Number(data.dormantStreak) || 0,
      state: "healthy",
      createdAt: now,
    };
    tile.state = getTileState(tile);
    return tile;
  }
  return null;
}

function maybeConvertInput() {
  if (isComposing) {
    return;
  }
  const mode = promptInput.dataset.mode;
  if (mode !== "kana") {
    return;
  }
  const converted = romajiToHiragana(promptInput.value, false);
  if (converted !== promptInput.value) {
    const cursor = promptInput.selectionStart;
    promptInput.value = converted;
    if (cursor !== null) {
      promptInput.selectionStart = cursor;
      promptInput.selectionEnd = cursor;
    }
  }
}

const ROMAJI_TABLE = {
  a: "あ",
  i: "い",
  u: "う",
  e: "え",
  o: "お",
  ka: "か",
  ki: "き",
  ku: "く",
  ke: "け",
  ko: "こ",
  sa: "さ",
  shi: "し",
  su: "す",
  se: "せ",
  so: "そ",
  ta: "た",
  chi: "ち",
  tsu: "つ",
  te: "て",
  to: "と",
  na: "な",
  ni: "に",
  nu: "ぬ",
  ne: "ね",
  no: "の",
  ha: "は",
  hi: "ひ",
  fu: "ふ",
  he: "へ",
  ho: "ほ",
  ma: "ま",
  mi: "み",
  mu: "む",
  me: "め",
  mo: "も",
  ya: "や",
  yu: "ゆ",
  yo: "よ",
  ra: "ら",
  ri: "り",
  ru: "る",
  re: "れ",
  ro: "ろ",
  wa: "わ",
  wo: "を",
  ga: "が",
  gi: "ぎ",
  gu: "ぐ",
  ge: "げ",
  go: "ご",
  za: "ざ",
  ji: "じ",
  zu: "ず",
  ze: "ぜ",
  zo: "ぞ",
  da: "だ",
  di: "ぢ",
  du: "づ",
  de: "で",
  do: "ど",
  ba: "ば",
  bi: "び",
  bu: "ぶ",
  be: "べ",
  bo: "ぼ",
  pa: "ぱ",
  pi: "ぴ",
  pu: "ぷ",
  pe: "ぺ",
  po: "ぽ",
  kya: "きゃ",
  kyu: "きゅ",
  kyo: "きょ",
  gya: "ぎゃ",
  gyu: "ぎゅ",
  gyo: "ぎょ",
  sha: "しゃ",
  shu: "しゅ",
  sho: "しょ",
  ja: "じゃ",
  ju: "じゅ",
  jo: "じょ",
  cha: "ちゃ",
  chu: "ちゅ",
  cho: "ちょ",
  nya: "にゃ",
  nyu: "にゅ",
  nyo: "にょ",
  hya: "ひゃ",
  hyu: "ひゅ",
  hyo: "ひょ",
  bya: "びゃ",
  byu: "びゅ",
  byo: "びょ",
  pya: "ぴゃ",
  pyu: "ぴゅ",
  pyo: "ぴょ",
  mya: "みゃ",
  myu: "みゅ",
  myo: "みょ",
  rya: "りゃ",
  ryu: "りゅ",
  ryo: "りょ",
  fa: "ふぁ",
  fi: "ふぃ",
  fe: "ふぇ",
  fo: "ふぉ",
  va: "ゔぁ",
  vi: "ゔぃ",
  vu: "ゔ",
  ve: "ゔぇ",
  vo: "ゔぉ",
  tsa: "つぁ",
  tsi: "つぃ",
  tse: "つぇ",
  tso: "つぉ",
  ti: "てぃ",
  tu: "とぅ",
  di: "でぃ",
  du: "どぅ",
  n: "ん",
};

function romajiToHiragana(input, finalize = true) {
  const lower = input.toLowerCase();
  let output = "";
  let i = 0;
  while (i < lower.length) {
    const char = lower[i];
    if (!/[a-z]/.test(char)) {
      output += lower[i];
      i += 1;
      continue;
    }

    if (
      i + 1 < lower.length &&
      lower[i] === lower[i + 1] &&
      !"aeioun".includes(lower[i])
    ) {
      output += "っ";
      i += 1;
      continue;
    }

    if (char === "n") {
      const next = lower[i + 1];
      if (!finalize) {
        if (!next) {
          output += "n";
          break;
        }
        if (next === "y" && i + 2 >= lower.length) {
          output += "n";
          i += 1;
          continue;
        }
      }
      if (!next) {
        output += "ん";
        i += 1;
        continue;
      }
      if (next === "n") {
        const nextNext = lower[i + 2];
        if (!nextNext || !"aeiouy".includes(nextNext)) {
          output += "ん";
          i += 2;
          continue;
        }
        output += "ん";
        i += 1;
        continue;
      }
      if (!"aeiouy".includes(next)) {
        output += "ん";
        i += 1;
        continue;
      }
    }

    const slice3 = lower.slice(i, i + 3);
    const slice2 = lower.slice(i, i + 2);
    const slice1 = lower.slice(i, i + 1);

    if (ROMAJI_TABLE[slice3]) {
      output += ROMAJI_TABLE[slice3];
      i += 3;
      continue;
    }
    if (ROMAJI_TABLE[slice2]) {
      output += ROMAJI_TABLE[slice2];
      i += 2;
      continue;
    }
    if (ROMAJI_TABLE[slice1]) {
      output += ROMAJI_TABLE[slice1];
      i += 1;
      continue;
    }

    output += lower[i];
    i += 1;
  }

  return output;
}
