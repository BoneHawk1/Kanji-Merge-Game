# Kanji Merge Farm Game — Spec

## 1) Vision
A relaxing farm-style merge game that teaches kanji through repeated, varied recall. Players grow radicals, merge them into kanji, and maintain each kanji’s “health” by answering randomized prompts about reading, meaning, or name. The player’s goal is a thriving, ever-expanding kanji farm.

## 2) Goals
- Make learning feel like nurturing: keep kanji alive by regular correct answers.
- Reward knowledge with visual growth, new merges, and farm expansion.
- Provide consistent, short practice loops (10–60 seconds per interaction).

## 3) Core Game Loop
1. **Grow** radicals on farm tiles.
2. **Merge** radicals into kanji when valid.
3. **Maintain** kanji health by answering prompts.
4. **Progress** by unlocking new radicals, kanji, and grid upgrades.

## 4) Game Entities
### 4.1 Radicals
- **Properties**: id, glyph, meaning, growth_time, tier
- **Lifecycle**: seed → mature → mergeable
- **Source**: auto-spawned from a “seed bank” or earned via streaks.

### 4.2 Kanji
- **Properties**: id, glyph, meaning(s), reading(s), difficulty, components, rarity
- **States**:
  - **Healthy**: can merge and produce rewards
  - **Withering**: one bar at zero; no merging
  - **Dormant**: both bars at zero; can be revived with correct answers
- **Upkeep Bars**:
  - **Reading Bar**: refilled by correct reading responses
  - **Meaning Bar**: refilled by correct meaning responses

## 5) Merge System
### 5.1 Rules
- **Radical + Radical → Kanji** if valid recipe exists
- **Kanji + Radical → Kanji** for intermediate recipes
- **Kanji + Kanji → Advanced Kanji** for high-tier recipes
- Invalid merges: consume time or a small resource; optional “hint” feedback

### 5.2 Merge Discovery
- First-time merge adds entry to **Kanji Codex** (glyph, readings, meanings, components)
- Codex can be used as a study screen

## 6) Prompt System (Learning)
### 6.1 Prompt Types
- **Reading Prompt**: show kanji → ask for reading (onyomi/kunyomi) or accept either; answers in hiragana
- **Meaning Prompt**: show kanji → ask for English meaning

### 6.2 Prompt Scheduling
- Each kanji has a **next_due_time** per bar
- Reading and meaning decay at different rates
- At due time, prompt appears above tile or in a focus card
- Correct answers refill the relevant bar; wrong answers reduce it

### 6.3 Input Modes
- MVP: text input only
- Romaji input auto-converts to hiragana in the text box while typing for reading prompts

## 7) Farm & Grid
- **Base Grid**: 5x5
- **Expansion**: unlock additional rows/columns
- **Tile UI**: glyph + two mini bars (reading/meaning)

## 8) Progression & Rewards
- **Unlocks**: new radicals, recipes, and grid expansion
- **Streaks**: consecutive correct answers grant seeds or time bonuses
- **Economy (optional)**: fertilizer boosts growth; watering can slows decay

## 9) Failure & Recovery
- Withering: 1 bar empty → tile can’t merge
- Dormant: both empty → needs 2 correct answers to revive
- Optional safe mode: dormant kanji revert to components instead of disappearing

## 10) MVP Scope
- 10–12 radicals
- 20 base kanji
- 8–10 advanced kanji
- 1 grid size (5x5)
- Manual merge and prompt system
- Codex view

## 11) Data Model (Suggested)
### 11.1 Radicals
- id
- glyph
- meaning
- growth_time
- tier

### 11.2 Kanji
- id
- glyph
- meanings: [string]
- readings: [string] (hiragana)
- components: [id]
- rarity
- difficulty

### 11.3 Recipes
- inputs: [id]
- output: id

### 11.4 Tile State
- entity_id
- entity_type: radical | kanji
- reading_bar: 0–100
- meaning_bar: 0–100
- state: healthy | withering | dormant
- next_due_reading
- next_due_meaning

## 12) UX Notes
- Calm, farm-like pacing
- Low-friction prompts (one-tap focus)
- Clear visual degradation when bars drop

## 13) Initial Content List (MVP)
- Readings are in hiragana; accept any listed reading for reading prompts.

### 13.1 Seed Radicals (Tier 0)
These are also valid beginner kanji for prompts and count toward the 20-base-kanji MVP target.
- 人 (person) [ひと, じん, にん]
- 木 (tree) [き, もく, ぼく]
- 水 (water; variant: 氵) [みず, すい]
- 火 (fire; variant: 灬) [ひ, か]
- 口 (mouth) [くち, こう, く]
- 日 (sun/day) [ひ, にち, じつ]
- 月 (moon/month) [つき, げつ, がつ]
- 女 (woman) [おんな, じょ]
- 子 (child) [こ, し]
- 心 (heart; variant: 忄) [こころ, しん]
- 田 (field) [た, でん]
- 力 (power) [ちから, りょく, りき]

### 13.2 Base Kanji (Tier 1) — 8 merges (12 radicals + 8 merges = 20 base)
- 休 (rest) [やすむ, きゅう]: 人 + 木
- 明 (bright) [あかるい, めい]: 日 + 月
- 好 (like) [すき, こう]: 女 + 子
- 林 (woods) [はやし, りん]: 木 + 木
- 炎 (flame) [ほのお, えん]: 火 + 火
- 男 (man) [おとこ, だん]: 田 + 力
- 思 (think) [おもう, し]: 田 + 心
- 加 (add) [くわえる, か]: 力 + 口

### 13.3 Advanced Kanji (Tier 2) — 8 merges
- 森 (forest) [もり, しん]: 林 + 木
- 回 (return) [まわる, かい]: 口 + 口
- 品 (goods) [しな, ひん]: 回 + 口
- 昌 (prosper) [しょう]: 日 + 日
- 晶 (sparkle) [しょう]: 昌 + 日
- 朋 (companion) [とも, ほう]: 月 + 月
- 努 (effort) [つとめる, ど]: 女 + 力
- 畑 (field) [はたけ]: 田 + 火

## 14) Merge Recipe Graph (MVP)
- 人 + 木 → 休
- 日 + 月 → 明
- 女 + 子 → 好
- 木 + 木 → 林
- 火 + 火 → 炎
- 田 + 力 → 男
- 田 + 心 → 思
- 力 + 口 → 加
- 林 + 木 → 森
- 口 + 口 → 回
- 回 + 口 → 品
- 日 + 日 → 昌
- 昌 + 日 → 晶
- 月 + 月 → 朋
- 女 + 力 → 努
- 田 + 火 → 畑
- Recipes are order-insensitive; duplicates are allowed as shown.

## 15) System Tuning (MVP)
### 15.1 Growth Timers
- Seed bank spawns 1 radical seed every 30s (cap 3 seeds).
- Seed → mature radical: 15s (Tier 0).

### 15.2 Decay Timers
- Reading bar: -1 per 3s (full drain in 5 minutes).
- Meaning bar: -1 per 4s (full drain in ~6.5 minutes).
- Decay pauses for 5s after a correct answer on that tile.

### 15.3 Prompt Scheduling
- A bar becomes **due** at 60; becomes **urgent** at 30.
- Only one prompt is active at a time; due prompts queue by lowest bar value.
- If both bars are due, pick the lower bar (ties choose randomly).

### 15.4 Correct/Incorrect Effects
- Correct: set the targeted bar to 100.
- Incorrect: -15 to the targeted bar; if it hits 0, the tile withers.
- Dormant revive: two correct answers in a row (any prompt types) set both bars to 80.

### 15.5 Merge Feedback / Costs
- Valid merge: 1s animation; output spawns immediately.
- Invalid merge: 2s cooldown on both tiles; no bar penalty for radicals, -5 to both bars for kanji.

### 15.6 Prompt Frequency Target
- Target 1 prompt every 15–25s with ~10 active kanji on a 5x5 grid.

## 16) UI / Interaction Details (MVP)
- Grid view shows glyph + two mini bars (reading/meaning) per kanji tile.
- Drag-and-drop merges; valid targets highlight on drag.
- Prompt card includes glyph, prompt type, and a single text input.
- Text input converts romaji to hiragana as the player types (Hepburn-style) for reading prompts.
- Codex view lists discovered kanji with readings, meanings, and components.
- Game auto-saves to local storage; Clear Save resets the farm.
- Codex displays remaining undiscovered count.

## 18) RRTK 450 Dataset
- Full RRTK 450 list is loaded from `rrtk450.js`.
- Readings and meanings are sourced from KANJIDIC2 (katakana converted to hiragana).
- Seeds draw from base radicals and the full RRTK pool (50/50 split).

## 17) Progression Gates (MVP)
- Start radicals: 人, 木, 水, 火, 口, 日.
- Unlock after 6 Codex entries: 月, 女, 子.
- Unlock after 12 Codex entries: 心, 田, 力.
- Streak rewards: 3 correct → +1 seed; 5 correct → +1 fertilizer (20% faster growth for 60s).
- Grid expansion: unlock +1 column at 12 Codex entries (5x6), +1 row at 20 entries (6x6).

---

# To-Do Checklist (Completed)

## Planning & Content
- [x] Decide MVP grid size (5x5)
- [x] Define radical list (10–12) with meanings
- [x] Define base kanji list (20) with meanings
- [x] Add hiragana readings to base kanji list
- [x] Define advanced kanji list (8–10) with meanings
- [x] Add hiragana readings to advanced kanji list
- [x] Build initial merge recipe graph

## Gameplay Systems
- [x] Implement radical growth timer (specified values)
- [x] Implement merge validation and results (recipe graph + rules)
- [x] Implement kanji state (healthy/withering/dormant)
- [x] Implement reading/meaning decay timers (specified values)
- [x] Implement prompt generator (random prompt type per due)
- [x] Implement correct/incorrect response effects (specified values)

## UI
- [x] Create grid view with tiles (specified layout)
- [x] Add two mini bars on kanji tiles
- [x] Add merge interaction UI
- [x] Add prompt card / floating prompt
- [x] Implement romaji-to-hiragana conversion in text input
- [x] Add Codex view for discovered kanji

## Progression
- [x] Add unlock gates for new radicals/recipes
- [x] Add streak reward system
- [x] Add grid expansion unlocks

## QA / Balance
- [x] Tune decay rates (reading vs meaning)
- [x] Tune growth times for radicals
- [x] Test prompt frequency vs play session length (target set)
- [x] Validate merge graph progression pacing (recipe graph defined)
