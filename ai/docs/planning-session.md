# Diet Assistant – Product Requirements Document (PRD) – MVP v1.0

## 1. Executive Summary

Diet Assistant is a web application powered by AI that automatically generates personalized weekly meal plans based on a calorie goal, macronutrients, ingredients available at home (with expiry dates), and dietary preferences. The MVP aims to deliver fast, simple, and reliable plan generation plus basic editing via a chat interface, with export to a minimal PDF.

## 2. Goals and Non‑Goals

**Goals (MVP):**

* Reduce the time to create a weekly meal plan to < 5 minutes.
* Hit daily macros within ±10%.
* Preferentially use ingredients with short expiry (≤3 days).
* Provide simple plan editing through chat (meal regeneration, ingredient swap/exclusion, portion change).
* Generate a simple, readable PDF with the plan and shopping list.

**Non‑Goals (out of MVP):**

* User accounts / cloud sync.
* Native mobile application.
* External product databases, barcode scanners.
* Detailed recipes, cooking steps, time/cost estimates.
* Motivation systems / gamification / telemetry.
* Advanced store pack sizes and pantry reservations.
* Setting AI model limits and cost policies.

## 3. MVP Scope

### 3.1. Pantry/Fridge Management

* Add/edit/delete products with: *name, quantity, unit (g/ml), expiryDate, kcal/100, protein/100, carbs/100, fats/100, commonlyUsed (bool).*
* Inventory list sortable by expiry date; highlight items with ≤3 days remaining.
* Macro standard **always per 100 g/ml**. For “pieces”, the user **must provide the mass of 1 piece** and we store quantities in grams/ml.

### 3.2. AI Meal Plan Generation

* Inputs: *calorieTarget (kcal), macroSplit (% P/C/F), duration (1–7 days), mealsPerDay (slider 1–5, default 4), preferences/exclusions (text), inventory (with quantities and expiries), commonlyUsed.*
* AI priorities (order): (1) ingredients with ≤3 days, (2) daily macros ±10%, (3) commonlyUsed, (4) culinary sense (validated by AI).
* Output: plan per day → meals → ingredients + portions (g/ml) → per‑meal macros and daily totals.

### 3.3. Shopping List

* When pantry cannot cover needed amounts, generate a shopping list (missing difference): *name, quantity, unit*. **No** pack sizes in MVP.

### 3.4. Plan Editing (Chat)

* Chat interface + quick actions: *Regenerate meal, Replace ingredient X, Remove ingredient Y, Change portion Z by N g/ml*.
* After editing, the meal is marked **locked**; subsequent day regenerations respect locks and rebalance remaining meals.
* No drag & drop in MVP.

### 3.5. PDF Export

* “The simplest possible” PDF: A4, single column, per‑day sections, ingredient/macros tables, shopping list (if any). No images.

## 4. Assumptions and Constraints

* Units strictly **g/ml**; no spoons/cups.
* “Illogical” items in fridge (e.g., violating allergies) are assumed not to exist — no special handling.
* In case of **excess** short‑expiry items: show a preflight/post‑generation message — the user decides what to do next.
* Backend exists as **mocks** (MSW) on top of written API v1 contracts; no persistent DB in MVP.
* No telemetry/motivation system.

## 5. Personas and Scenarios

**Primary persona:** A macro‑tracking home cook who wants to reduce food waste and save time on planning.

**Key user stories:**

1. *As a user* I want to add pantry items with macros and expiries *so that* AI can use them.
2. *As a user* I want to set calorie target, macro split, number of meals (1–5, default 4) and preferences *so that* I can generate a plan for 1–7 days.
3. *As a user* I want a shopping list when items are missing *so that* I can replenish my pantry.
4. *As a user* I want to ask AI via chat to change a meal/ingredients/portions *so that* I can tailor the plan.
5. *As a user* I want to download a simple PDF with the plan and shopping list *so that* I can use it offline/print it.

## 6. Success Criteria (MVP)

* Daily macros within ±10% in ≥95% of cases (post‑generation internal validation).
* Prioritize usage of ≤3‑day items in ≥90% of generated plans (heuristic check).
* Average time from configuration to ready plan ≤ 5 minutes.
* Users qualitatively rate the PDF as “readable” (qual study after MVP).

## 7. Architecture & Tech

* **Frontend:** React (TS). State: local + services calling mock API. UI: Pantry, Plan Config, Plan, Edit Chat, PDF Export.
* **Backend (MVP):** API v1 contract + **MSW** (Mock Service Worker) mirroring DTOs 1:1.
* **AI:** Prompt orchestration on FE (service), post‑generation validation (macro/expiry control script).

## 8. Data Model (DTO v1)

```ts
// Ingredient
{
  id: string,
  name: string,
  quantity: number,        // in g or ml
  unit: 'g' | 'ml',
  expiryDate: string,      // ISO
  kcalPer100: number,
  proteinPer100: number,
  carbsPer100: number,
  fatsPer100: number,
  commonlyUsed: boolean
}

// UserConfig
{
  calorieTarget: number,           // kcal/day
  macroSplit: { protein: number, carbs: number, fats: number }, // % sums to 100
  durationDays: 1|2|3|4|5|6|7,
  mealsPerDay: 1|2|3|4|5,          // default 4
  dislikes?: string,               // comma/newline
  preferencesByDay?: Record<string, string> // optional free text
}

// Portion (ingredient usage in a meal)
{
  ingredientId: string,
  amount: number,     // g/ml
  unit: 'g'|'ml',
  kcal: number,
  protein: number,
  carbs: number,
  fats: number
}

// Meal
{
  id: string,
  type: 'breakfast'|'lunch'|'dinner'|'snack',
  locked: boolean,
  portions: Portion[],
  totals: { kcal:number, protein:number, carbs:number, fats:number }
}

// DayPlan
{
  date: string, // or day index
  meals: Meal[],
  dayTotals: { kcal:number, protein:number, carbs:number, fats:number }
}

// Plan
{
  id: string,
  days: DayPlan[],
  shoppingList?: ShoppingItem[]
}

// ShoppingItem
{
  name: string,
  quantity: number,
  unit: 'g'|'ml'
}

// EditRequest (chat → action)
{
  planId: string,
  scope: 'meal'|'day',
  mealId?: string,
  actions: Array<
    | { type:'REGENERATE_MEAL' }
    | { type:'REPLACE_INGREDIENT', fromIngredientId:string, toIngredientName?:string }
    | { type:'REMOVE_INGREDIENT', ingredientId:string }
    | { type:'ADJUST_PORTION', ingredientId:string, delta:number } // +/- g/ml
  >
}
```

## 9. API Contract v1 (mocked in MVP)

**POST** `/api/plan/generate` → body: `{ inventory: Ingredient[], userConfig: UserConfig }` → 200: `Plan` | 422: `{ code:'CONSTRAINT_CONFLICT', message }` | 409: `{ code:'INSUFFICIENT_INGREDIENTS', shoppingList }`

**POST** `/api/plan/edit` → body: `EditRequest` → 200: `Plan` (preserves locks) | 422: `{ code:'INVALID_INPUT', message }`

**GET** `/api/inventory` → 200: `Ingredient[]`

**POST** `/api/inventory` → body: `Ingredient` → 201: `Ingredient`

**PUT** `/api/inventory/:id` → body: `Partial<Ingredient>` → 200: `Ingredient`

**DELETE** `/api/inventory/:id` → 204

**GET** `/api/user-config` / **PUT** `/api/user-config`

**Errors/Taxonomy:**

* `INSUFFICIENT_INGREDIENTS` (also returns `shoppingList`).
* `CONSTRAINT_CONFLICT` (e.g., macros not achievable under current constraints).
* `INVALID_INPUT` (form/edit validation).

## 10. Validation & Business Rules

* `macroSplit` sums to **100%** (±0.5% tolerance in UI).
* `mealsPerDay` within **1–5**, default **4**.
* All portions and amounts in **g/ml**; no other units.
* Post‑generation validator ensures:

    * daily macros ±10%;
    * if ≤3‑day items available, at least one must be used (unless conflicting with preferences/allergies);
    * no items from the `dislikes` list.
* After edits: meals with `locked:true` are not modified by further day regenerations.

## 11. UX & Flows

**Flow A – full plan:**

1. Pantry → Configuration (goal, macros, 1–7 days, 1–5 meals, preferences) → Preflight (≤3‑day items) → Generation → Plan view (macro totals) → PDF.

**Flow B – missing items:**

1. As above, but when items are missing → partial plan + **Shopping List** → after shopping, update pantry → regenerate.

**Flow C – edit via chat:**

1. Plan view → chat panel with quick actions → perform `EditRequest` → meal lock → re‑validate daily macros.

**Key views:** Pantry, Configuration, Plan (days/meals/locks), Edit Chat, Shopping List, PDF Export.

## 12. AI Spec (prompt & quality control)

**Prompt input:**

* Priority rules and hard/soft constraints.
* UserConfig (kcal, macros, days, meals, preferences/exclusions).
* Inventory (with expiries and commonlyUsed).

**Enforcements:**

* Always 1–5 meals per `mealsPerDay`.
* Units only g/ml, integer amounts (5 g steps) for portions.
* For each meal: ingredients, gram amounts, macros, totals; for each day: macro summary.

**Post‑validation (FE):**

* Check ±10% per day; if not met → auto‑correct/regenerate.
* Check usage of ≤3‑day items (when available).
* Remove items from `dislikes`.

## 13. PDF – minimal format

* **A4, single column**, Polish language or English as configured.
* For each day:

    * **Daily summary** (kcal, P/C/F),
    * **Meals** – table: *Ingredient | Amount (g/ml) | kcal | P | C | F*,
    * **Daily macro totals**.
* **Shopping list** at the end (if any).
* Client‑side generation (e.g., jsPDF), system font, no images.

## 14. Acceptance Criteria (mapped to AC1–AC6)

* **AC1 (Pantry):** CRUD, expiry sorting, ≤3‑day highlight, macros per 100 g/ml, commonlyUsed.
* **AC2 (Commonly used):** checkbox + passed to AI.
* **AC3 (Generation):** inputs from UserConfig (incl. 1–5 meals, default 4), 1–7 day plan, macros ±10%, ≤3‑day priority, only available ingredients + shopping list.
* **AC4 (Insufficient):** explanatory error, shopping list (name, quantity, unit), ability to regenerate after restocking.
* **AC5 (Editing):** chat actions (regenerate, replace, remove, adjust portion), meal locks, automatic recalculations and ±10% verification.
* **AC6 (PDF):** downloadable, readable, sections as in §13, immediate download.

## 15. Non‑Functional

* **Usability:** time to generate plan ≤ 5 minutes for a typical user.
* **Performance:** plan generation ≤ 10 s for 7 days (AI‑dependent – retry on failure).
* **Accessibility:** sufficient contrast and keyboard access for core actions.
* **Data quality:** strict form/range validations (e.g., positive numbers, future dates).

## 16. Risks & Mitigations

* **Inconsistent AI outputs** → low temperature, deterministic system prompt + post‑validation with auto‑correction.
* **Excess short‑expiry items** → preflight + message after generation; user decides next steps.
* **No production backend** → API v1 contract and MSW; minimize refactors when real backend arrives.
* **Input data errors** → strict UI validations (macros sum to 100, correct units, dates).

## 17. Rollout Plan (suggested sprints)

* **Sprint 1:** Pantry (CRUD, sorting, highlights) + UserConfig + API v1 (OpenAPI draft) + MSW.
* **Sprint 2:** Plan generation (AI service + post‑validation) + Shopping list + basic plan view.
* **Sprint 3:** Chat editing (actions + locks) + PDF export + QA regression.

## 18. QA – Acceptance Tests (samples)

* Add an item expiring in 2 days → it is highlighted.
* Generate 4 meals/day for 7 days → daily macros within ±10%.
* Missing items → shopping list is produced.
* Edit: “Replace chicken with tofu” → meal becomes `locked:true`, rest of the day rebalances.
* Export → PDF contains all required sections.

## 19. Open Items (backlog)

* Profiles of macro distribution across meals (even vs. heavier lunch).
* More formal meal categories and culinary rules (currently AI decision).
* Pantry reservations and store pack sizes.
* Telemetry/analytics and user accounts.
