# Product Requirements Document (PRD) - Diet Assistant (MVP)

## 1. Product Overview
Diet Assistant is a web-based AI-powered application that automatically generates personalized 1–7 day meal plans based on the user’s calorie target, macro distribution, and available home ingredients (with expiry dates). The MVP aims to deliver fast, reliable plan generation, basic editing via chat, and simple PDF export.

Technical scope (MVP):
- Frontend: React + TypeScript, AI orchestration handled client-side with prompt composition and post-generation validation.
- Backend: API v1 contract mocked via MSW (no persistent database).
- Units and data: strictly in g/ml; macros always per 100 g/ml; inventory stored in grams/milliliters.

Product goals (MVP):
- Reduce weekly meal planning time to under 5 minutes.
- Maintain daily macros within ±10% of the target.
- Prioritize use of short-expiry ingredients (≤3 days).
- Enable simple PDF export with meal plan and shopping list.

Target users:
- Macro-tracking home cooks who want to reduce time spent on planning and minimize food waste.

## 2. User Problem
Manual meal planning under strict calorie and macro constraints is exhausting, time-consuming, and discouraging. At the same time, poor tracking of ingredient expiry leads to food waste. Users need an intelligent system that:
- Considers calorie goals and macro splits.
- Prioritizes short-expiry ingredients.
- Produces realistic, ready-to-follow plans with portion sizes and macro summaries.
- Generates shopping lists for missing items.
- Allows easy adjustment of meals or portions without manual recalculation.

## 3. Functional Requirements

### 3.1 Pantry/Fridge Management
- Add/edit/delete ingredients with fields: name, quantity (g/ml), unit (g/ml), expiryDate (ISO), kcal/100, protein/100, carbs/100, fats/100, commonlyUsed (bool).
- Sortable inventory list by expiry date; highlight items expiring within 3 days.
- Standard: all macros per 100 g/ml. For “pieces,” user provides mass of one piece; system stores in grams.
- Reactive summary widget displaying total macros across the inventory.

### 3.2 Plan Configuration
- UserConfig fields: calorieTarget (kcal/day), macroSplit (% P/C/F summing to 100%), durationDays (1–7), mealsPerDay (1–5, default 4), optional preferencesByDay (text), dislikes (text).
- Validation: macroSplit sum = 100% (±0.5% tolerance), positive values only, future expiry dates.

### 3.3 AI Meal Plan Generation
- AI priorities (in order):  
  (1) Use ingredients with ≤3 days expiry  
  (2) Keep daily macros within ±10%  
  (3) Prefer commonlyUsed ingredients  
  (4) Maintain culinary logic (breakfast/lunch/dinner/snack)
- Output: per-day breakdown → meals → ingredients + amounts (g/ml) → per-meal macros and daily totals.

### 3.4 Shopping List
- If pantry quantities are insufficient, system calculates missing amounts and generates a shopping list: name, quantity, unit (g/ml).
- Separate shopping list view; after restocking, user regenerates the plan.

### 3.5 Plan Editing (Chat)
- Supported actions: REGENERATE_MEAL, REPLACE_INGREDIENT, REMOVE_INGREDIENT, ADJUST_PORTION (±g/ml).
- Edited meals become locked (locked:true); subsequent regenerations respect locks and rebalance remaining meals.
- Automatic macro recalculation after edits; validation ensures ±10% macro accuracy per day.

### 3.6 PDF Export
- Simple A4 PDF, single-column layout with daily sections:  
  Ingredient | Amount (g/ml) | kcal | P | C | F  
  Includes daily macro summaries and shopping list (if any).
- Immediate download upon user action.

### 3.7 Validation and Quality Rules
- Post-generation validator:
    - Daily macros within ±10%.
    - If ≤3-day items available, at least one is used (unless excluded).
    - No items from dislikes list.
- Units strictly g/ml; portions rounded to nearest 5 g/ml.

### 3.8 API v1 Contract (Mocked via MSW)
- POST /api/plan/generate → returns Plan | 422 CONSTRAINT_CONFLICT | 409 INSUFFICIENT_INGREDIENTS (with shoppingList).
- POST /api/plan/edit → returns updated Plan (with locks preserved) | 422 INVALID_INPUT.
- GET/POST/PUT/DELETE /api/inventory
- GET/PUT /api/user-config
- Data model follows DTOs from design spec.

### 3.9 Non-functional Requirements
- Performance: 7-day plan generated in ≤10 s (AI dependent; auto-retry allowed).
- Usability: plan generation (setup + result) ≤5 minutes.
- Accessibility: core actions keyboard-accessible, sufficient contrast.
- No persistent backend; mock data acceptable in MVP.

### 3.10 UX Flows
- **Flow A (full plan):** Pantry → Configuration → Preflight (check short-expiry items) → Generation → Plan View → PDF.
- **Flow B (missing items):** same, but generates partial plan + shopping list → restock → regenerate.
- **Flow C (chat editing):** Plan view → chat panel → EditRequest → meal lock → macro revalidation.

## 4. Product Boundaries

In-scope (MVP):
- Pantry CRUD with expiry sorting, 3-day highlight, commonlyUsed toggle.
- Plan configuration: calorieTarget, macroSplit, durationDays, mealsPerDay, preferences/dislikes.
- AI plan generation with priorities, shopping list, chat editing, locked meals, PDF export.

Out of scope (MVP):
- User accounts and cloud sync.
- Native mobile application.
- Barcode scanning, external food databases, or auto nutrition lookup.
- Step-by-step recipes, prep time, or cost data.
- Pantry reservations, packaging sizes, or stock tracking.
- Plan history and advanced modifications (drag and drop, templates).
- Grocery integrations, community features, gamification.
- Telemetry and analytics.

Assumptions & Constraints:
- Units strictly g/ml; portions in 5 g/ml increments.
- Data stored locally or mocked; persistence not required for MVP.
- Excess short-expiry items trigger informational message; user decides follow-up.

Risks & Mitigations:
- Inconsistent AI output → deterministic system prompt + low temperature + post-validation + auto-correction.
- No production backend → strict API contract and MSW to reduce future refactors.
- Invalid input → enforced validation and clear error feedback.

## 5. User Stories

Each story includes an ID, title, description, and acceptance criteria.  
[MVP] = included in MVP; [Backlog] = outside MVP.

### Pantry Management
**US-001 [MVP]**  
Title: Add Ingredient  
Description: As a user, I want to add an ingredient with full nutritional data per 100 g/ml so the AI can use it.  
Acceptance Criteria:
- Form requires fields: name, quantity, unit (g/ml), expiryDate, kcal/100, P/100, C/100, F/100, commonlyUsed.
- Validation: positive numbers; future date; unit must be g/ml.
- Ingredient appears in inventory list after saving.

**US-002 [MVP]**  
Title: Edit Ingredient  
Description: As a user, I want to edit any field of an existing ingredient.  
Acceptance Criteria:
- Edit uses same validation as creation.
- Updates reflect immediately in the list.

**US-003 [MVP]**  
Title: Delete Ingredient  
Description: As a user, I want to remove an ingredient from my pantry.  
Acceptance Criteria:
- Requires confirmation before deletion.
- Ingredient disappears from the list after confirmation.

**US-004 [MVP]**  
Title: Sort Inventory by Expiry Date  
Description: As a user, I want to sort my inventory by expiry date.  
Acceptance Criteria:
- Sorting available ascending/descending.
- Sorting state is remembered within the session.

**US-005 [MVP]**  
Title: Highlight Expiring Items  
Description: As a user, I want to see visual indicators for items expiring within 3 days.  
Acceptance Criteria:
- Items expiring in ≤3 days are visually marked.
- Indicators update automatically as dates change.

**US-006 [MVP]**  
Title: Mark Commonly Used  
Description: As a user, I want to mark ingredients as commonly used.  
Acceptance Criteria:
- Checkbox toggle available in form.
- Indicator shown in list view.

**US-007 [MVP]**  
Title: Inventory Macro Summary Widget  
Description: As a user, I want to see total macros in my pantry.  
Acceptance Criteria:
- Displays aggregated kcal/P/C/F across all items; updates on CRUD actions.

### Plan Configuration
**US-008 [MVP]**  
Title: Set Calorie Target and Macro Split  
Description: As a user, I want to define my daily calorie goal and macro distribution.  
Acceptance Criteria:
- Validation: macroSplit must total 100% ±0.5%.
- Configuration persisted via /api/user-config.

**US-009 [MVP]**  
Title: Select Plan Duration  
Description: As a user, I want to choose 1–7 days for my plan.  
Acceptance Criteria:
- Dropdown 1–7; value passed to API.

**US-010 [MVP]**  
Title: Set Number of Meals  
Description: As a user, I want to set how many meals per day (1–5, default 4).  
Acceptance Criteria:
- Control slider or dropdown; reflected in generated plan.

**US-011 [MVP]**  
Title: Add Preferences and Disliked Foods  
Description: As a user, I want to provide preferences per day and a list of disliked foods.  
Acceptance Criteria:
- Free text fields for dislikes and preferencesByDay.
- Disliked ingredients are excluded from the plan.

### Plan Generation
**US-012 [MVP]**  
Title: Generate Plan  
Description: As a user, I want to generate a meal plan matching my macros and preferences.  
Acceptance Criteria:
- POST /api/plan/generate returns valid Plan.
- Each day includes meals, ingredients, portions, and macro summaries.

**US-013 [MVP]**  
Title: Prioritize Expiring Ingredients  
Description: As a user, I want expiring items (≤3 days) to be prioritized.  
Acceptance Criteria:
- If available and not excluded, at least one such ingredient is used.
- Validator enforces or triggers regeneration.

**US-014 [MVP]**  
Title: Maintain Daily Macro Accuracy  
Description: As a user, I want daily macros within ±10%.  
Acceptance Criteria:
- Validation ensures deviation ≤10%; otherwise returns CONSTRAINT_CONFLICT.

**US-015 [MVP]**  
Title: Use Only Available Ingredients  
Description: As a user, I want plans that use only what I have; missing items go to the shopping list.  
Acceptance Criteria:
- 409 INSUFFICIENT_INGREDIENTS includes shoppingList; otherwise list is empty.

### Shopping List
**US-016 [MVP]**  
Title: View Shopping List  
Description: As a user, I want to see what’s missing.  
Acceptance Criteria:
- View lists item name, quantity, and unit.
- Regeneration available after restocking.

**US-017 [MVP]**  
Title: Clear Error Messaging  
Description: As a user, I want clear messages for missing items or constraint issues.  
Acceptance Criteria:
- 409: shows reason + shopping list.
- 422: shows constraint details.

### Plan Editing (Chat)
**US-018 [MVP]**  
Title: Regenerate Meal  
Description: As a user, I want to regenerate a single meal.  
Acceptance Criteria:
- Action REGENERATE_MEAL sets meal.locked=true and rebalances the day.

**US-019 [MVP]**  
Title: Replace Ingredient  
Description: As a user, I want to replace one ingredient with another.  
Acceptance Criteria:
- Action REPLACE_INGREDIENT; macros rebalanced and validated.

**US-020 [MVP]**  
Title: Remove Ingredient  
Description: As a user, I want to remove an ingredient from a meal.  
Acceptance Criteria:
- Action REMOVE_INGREDIENT; system rebalances macros or returns 422.

**US-021 [MVP]**  
Title: Adjust Portion Size  
Description: As a user, I want to increase or decrease ingredient portion size.  
Acceptance Criteria:
- Step of 5 g/ml; recalculates macros instantly; validates ±10% macro target.

**US-022 [MVP]**  
Title: Lock Edited Meals  
Description: As a user, I want edited meals to remain unchanged during regenerations.  
Acceptance Criteria:
- meal.locked = true prevents further modification.

**US-023 [Backlog]**  
Title: Swap Meals Between Days  
Description: As a user, I want to move meals between days.  
Acceptance Criteria:
- Drag & drop or button-based; rebalances macros after swap.

### Export
**US-024 [MVP]**  
Title: Export to PDF  
Description: As a user, I want to download my plan and shopping list as a PDF.  
Acceptance Criteria:
- A4 layout, single column, per-day sections; tables + totals; shopping list appended.
- Immediate download on click.

### Miscellaneous
**US-025 [MVP]**  
Title: Preflight Message for Short-Expiry Items  
Description: As a user, I want to see info about many soon-to-expire ingredients.  
Acceptance Criteria:
- Banner or modal lists such items and suggests prioritizing them.

**US-026 [MVP]**  
Title: Enforce g/ml Units  
Description: As a user, I want all quantities in consistent units.  
Acceptance Criteria:
- Forms and lists use only g/ml; for pieces, mass per piece required.

**US-027 [MVP]**  
Title: Form Validation Feedback  
Description: As a user, I want clear validation errors.  
Acceptance Criteria:
- Inline validation for negative values, wrong dates, or incorrect macro totals.

**US-028 [MVP]**  
Title: View Meal and Daily Macros  
Description: As a user, I want to see macro summaries per meal and day.  
Acceptance Criteria:
- Display kcal/P/C/F per meal and day; updates dynamically after edits.

**US-029 [MVP]**  
Title: Prefer Commonly Used Ingredients  
Description: As a user, I want the AI to favor my commonly used items.  
Acceptance Criteria:
- commonlyUsed list passed to AI; preference reflected in plans when possible.

**US-030 [MVP]**  
Title: Apply Day-Specific Preferences  
Description: As a user, I want to have preferences per day considered in generation.  
Acceptance Criteria:
- preferencesByDay applied in prompt and visible in day summary.

**US-031 [MVP]**  
Title: Fast Plan Generation  
Description: As a user, I want plans generated quickly.  
Acceptance Criteria:
- 7-day plan ready within 10 s in 95th percentile; retry on timeout.

**US-032 [MVP]**  
Title: Keyboard Accessibility  
Description: As a keyboard user, I want to perform core actions without a mouse.  
Acceptance Criteria:
- CRUD, generation, chat edit, and export accessible via keyboard focus/shortcuts.

**US-033 [Backlog]**  
Title: Local PIN Lock for Shared Device  
Description: As a user, I want to lock my session with a PIN on shared computers.  
Acceptance Criteria:
- 4–6 digit local PIN; unlocking requires PIN; reset clears local data.

**US-034 [MVP]**  
Title: Handle Invalid Edit Requests  
Description: As a user, I want clear feedback for failed edit actions.  
Acceptance Criteria:
- 422 INVALID_INPUT with cause and suggestions (e.g., increase pantry item).

**US-035 [MVP]**  
Title: Consistent Meal Types  
Description: As a user, I want logical meal types in a day.  
Acceptance Criteria:
- Each meal tagged as breakfast/lunch/dinner/snack; AI avoids illogical combinations.

**US-036 [MVP]**  
Title: Regenerate After Restocking  
Description: As a user, I want to regenerate plan after updating pantry.  
Acceptance Criteria:
- Regenerate button available; plan refreshed with new inventory data.

**US-037 [MVP]**  
Title: Portion Step of 5 g/ml  
Description: As a user, I want fine but practical control over portions.  
Acceptance Criteria:
- Portion changes in 5 g/ml increments.

**US-038 [MVP]**  
Title: Plan View Layout  
Description: As a user, I want a clear day-by-day plan overview.  
Acceptance Criteria:
- Grouped by days; shows meals, macros, and quick edit buttons.

**US-039 [MVP]**  
Title: Handle Unachievable Constraints  
Description: As a user, I want clear feedback if plan generation is impossible.  
Acceptance Criteria:
- 422 CONSTRAINT_CONFLICT with description (e.g., insufficient protein sources).

**US-040 [MVP]**  
Title: Convert Pieces to Grams  
Description: As a user, I want consistent conversions for “pieces.”  
Acceptance Criteria:
- Mass per piece required; system stores quantities in grams.

**US-041 [MVP]**  
Title: Instant PDF Download  
Description: As a user, I want export to trigger immediately.  
Acceptance Criteria:
- Single click triggers PDF generation and download.

**US-042 [MVP]**  
Title: Clear System Messaging  
Description: As a user, I want consistent and clear messages across the app.  
Acceptance Criteria:
- Success, error, and warning messages use consistent style and language.

Completeness and testability:
- All stories have concrete, testable acceptance criteria.
- US-001–US-042 cover full MVP flow: pantry CRUD, configuration, generation, editing, shopping list, export.
- US-033 provides optional local access control if needed.

## 6. Success Metrics

Product metrics:
- Plan Acceptance Rate: ≥70% of generated plans accepted without modification.
- Expiry Optimization: ≥90% of plans include short-expiry ingredients when available.
- Macro Accuracy: ≥95% of daily plans within ±10% of macro targets.

Experience metrics:
- Average total time from setup to ready plan ≤5 minutes.
- Generation time for 7-day plan ≤10 seconds (95th percentile).
- PDF rated as “readable” by users in post-MVP qualitative study.

Checklist summary:
- Every user story is testable.
- Acceptance criteria are clear and specific.
- Stories cover the full MVP scope.
- Authentication not required for MVP; local session protection considered (US-033).
