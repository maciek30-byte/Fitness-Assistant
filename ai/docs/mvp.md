# Diet Assistant - MVP Specification

## Executive Summary

Diet Assistant is an AI-powered meal planning application that automatically generates personalized weekly diet plans based on user's calorie goals, available ingredients at home (with expiry tracking), and dietary preferences. The app solves the exhausting problem of manual meal planning for people following strict macro-based diets.

---

## Problem Statement

### Main Problem
Creating a weekly diet menu manually is exhausting when you need to stick to strict constraints (calories, macros). Planning meals day-by-day is possible but time-consuming and demotivating.

### Solution
This app uses AI to automatically generate personalized meal plans based on:
- Nutritional goals (calories, macros)
- Ingredients available at home (with expiry tracking), and it is expiration date by prioritize this
- User's dietary preferences and commonly used ingredients

### Key Benefit
Having a ready-to-follow plan makes dieting cheaper, simpler, and increases motivation to stick with the diet.

---

## Target Users (MVP Assumption)
ME

[//]: # (People who:)

[//]: # (- Track macros &#40;calories, protein, carbs, fats&#41;)

[//]: # (- Cook at home regularly)

[//]: # (- Struggle with meal planning time)

[//]: # (- Want to reduce food waste)

[//]: # (- Need structured diet plans to stay motivated)

---

## Core Functionality (MVP Scope)

### 1. Fridge/Pantry Management
Users can manage their home ingredient inventory:
- Add ingredients with full nutritional data
- Track expiry dates
- Mark commonly used ingredients, and create database with it
- View inventory sorted by expiry date
- Edit and delete ingredients
- Visual indicators for products expiring within 3 days
- Display widget with total macros sum in Storage, reactive calculated

**Data Structure per Ingredient:**
- Name (text)
- Quantity (number)
- Unit (g, ml, pcs, etc.)
- Expiry Date (date)
- Calories (per 100g/ml)
- Protein (per 100g/ml)
- Carbs (per 100g/ml)
- Fats (per 100g/ml)
- Is Commonly Used (boolean checkbox)

### 2. AI-Powered Meal Plan Generation
System generates personalized meal plans based on user input:

**User Inputs from UserData:**
- Daily calorie target
- Macro split (protein/carbs/fats in %)
- Plan duration (1-7 days)
- Dietary preferences (allergies, vegetarian, etc.) <<< outside MVP
- Disliked foods

**AI Logic:**
The AI receives in the prompt:
- User's calorie target and macro split
- Complete list of available ingredients with quantities and expiry dates
- User's commonly used ingredients list
- Dietary preferences and restrictions <<< outside MVP
- Preferences by particular day

**AI Priority Order:**
1. Use expiring products first (items expiring within next 3 days)
2. Hit macro targets (within ±10% daily)
3. Prefer commonly used ingredients
4. Ensure culinary sense (appropriate meals for breakfast/lunch/dinner)

**Output:**
- Complete meal plan with:
    - Meal breakdown per day
    - Ingredients and portions per meal
    - Macro breakdown per meal
    - Daily macro summary
    - Total calories per day

### 3. Shopping List Generation
Separate phase
When user lacks sufficient ingredients:
- System identifies missing ingredients
- Generates shopping list with:
    - Ingredient name
    - Quantity needed
    - Unit
- User can mark items as "purchased"
- User can regenerate plan after shopping

**Flow:**
User sets preferences → AI analyzes inventory →
Scenario A: Sufficient ingredients → Generate full plan
Scenario B: Missing ingredients → Generate partial plan + shopping list →
User shops → Regenerate complete plan

### 4. Plan Management
Users can modify generated plans:
- Regenerate individual meals (if not satisfied)
- Swap meals between days (drag & drop) <<< drag and drop outside MVP, for now manual fixing by AI prompt
- Adjust portion sizes (auto-recalculates macros)
- View macro breakdown per meal and per day

### 5. Export Functionality
Users can download plan as PDF including:
- Daily meal breakdown
- Ingredient list per meal
- Macro summary (per meal and per day)
- Shopping list (if applicable)

### Explicitly NOT included in MVP:
- Automatic product info from databases (users enter manually)
- Barcode scanning for adding products
- Recipe step-by-step cooking instructions
- Advanced filtering options
- Plan history / saved plans
- Advanced plan modifications (custom recipes, meal templates)
- Mobile application (web only)
- User accounts / cloud synchronization
- Integration with grocery delivery services
- Automatic nutritional database lookups
- Meal prep time estimates
- Cost tracking per meal
- Community features / recipe sharing
- Drag and drop with modify list
- Separate list for fresh products

---

## Acceptance Criteria

### AC1: Fridge/Pantry Management
- [ ] User can add product with all required fields (name, quantity, unit, expiry, macros, is_commonly_used)
- [ ] User can edit any product field
- [ ] User can delete product
- [ ] User can view complete inventory list
- [ ] Inventory can be sorted by expiry date
- [ ] System highlights products expiring within 3 days (visual indicator)
- [ ] All macro values are per 100g/100ml (standardized)
- [ ] For Vegetables, fresh met should be separated list <<< outside MVP

### AC2: Commonly Used Ingredients
- [ ] User can mark ingredients as "commonly used" via checkbox
- [ ] System displays commonly used ingredients separately or with indicator
- [ ] AI receives list of commonly used ingredients in generation prompt, or fetch it from record in database

### AC3: Plan Generation
- [ ] App receive daily calorie target (numeric input) by userConfig object
- [ ] User can select plan duration (1-7 days dropdown)
- [ ] User can list disliked foods (text input) <<< outside MVP
- [ ] System generates plan
- [ ] Generated plan meets macro targets within ±10% per day
- [ ] Generated plan prioritizes ingredients expiring within 3 days
- [ ] Generated plan only uses available ingredients from user's inventory, and create shopping list if we missed smth
- [ ] Plan displays complete breakdown: meals, ingredients, portions, macros

### AC4: Insufficient Ingredients Handling
- [ ] If ingredients insufficient, system shows error message with explanation
- [ ] System generates shopping list with missing ingredients
- [ ] Shopping list shows: name, quantity needed, unit
- [ ] User can view shopping list separately
- [ ] User can regenerate plan after updating inventory

### AC5: Plan Editing
- [ ] User can regenerate single meal (keeps rest of plan)
- [ ] User can swap meals between days (drag & drop or button-based) << outside MVP
- [ ] User can adjust portion sizes (with slider or numeric input)
- [ ] System automatically recalculates macros after any modification
- [ ] Modified plan still respects macro targets (±10%)

### AC6: Export Functionality
- [ ] User can export plan as PDF
- [ ] PDF includes: daily meal breakdown, ingredients per meal, macro summary
- [ ] PDF includes shopping list if applicable
- [ ] PDF is well-formatted and readable
- [ ] Download triggers immediately on button click

---

## Success Metrics (MVP Validation)

### Product Metrics:
- **Plan Acceptance Rate**: 70% of generated plans accepted without modifications
- **Expiry Optimization**: AI successfully prioritizes expiring ingredients in 90% of plans
- **Macro Accuracy**: 95% of generated plans hit macro targets within ±10%

### User Satisfaction:
- Users report time saved vs. manual planning
- Users report reduced food waste
- Users stick with generated plans (follow-up survey)