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
- **Reading Prompt**: show kanji → ask for reading (onyomi/kunyomi) or accept either
- **Meaning Prompt**: show kanji → ask for English meaning
- **Name Prompt**: show reading/meaning → ask for the kanji (text or choose from options)

### 6.2 Prompt Scheduling
- Each kanji has a **next_due_time** per bar
- Reading and meaning decay at different rates
- At due time, prompt appears above tile or in a focus card
- Correct answers refill the relevant bar; wrong answers reduce it

### 6.3 Input Modes
- MVP: text input only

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
- readings: [string]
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

---

# To-Do Checklist

## Planning & Content
- [x] Decide MVP grid size (5x5)
- [ ] Define radical list (10–12) with meanings
- [ ] Define base kanji list (20) with readings/meanings
- [ ] Define advanced kanji list (8–10) with readings/meanings
- [ ] Build initial merge recipe graph

## Gameplay Systems
- [ ] Implement radical growth timer
- [ ] Implement merge validation and results
- [ ] Implement kanji state (healthy/withering/dormant)
- [ ] Implement reading/meaning decay timers
- [ ] Implement prompt generator (random prompt type per due)
- [ ] Implement correct/incorrect response effects

## UI
- [ ] Create grid view with tiles
- [ ] Add two mini bars on kanji tiles
- [ ] Add merge interaction UI
- [ ] Add prompt card / floating prompt
- [ ] Add Codex view for discovered kanji

## Progression
- [ ] Add unlock gates for new radicals/recipes
- [ ] Add streak reward system
- [ ] Add grid expansion unlocks

## QA / Balance
- [ ] Tune decay rates (reading vs meaning)
- [ ] Tune growth times for radicals
- [ ] Test prompt frequency vs play session length
- [ ] Validate merge graph progression pacing
