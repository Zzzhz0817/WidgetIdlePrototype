# Widget Idle - Numerical System Design

## Core Concept Conversion

| Cookie Clicker | Widget Idle | Notes |
|----------------|-------------|-------|
| Building | Widget (组件) | Functional desktop widgets |
| Multiple buildings (5 Cursors) | Widget levels (Level 5 Clock) | Each widget purchased once, then upgraded |
| Building upgrade | Special Upgrade (特殊升级) | Unique effects unlocked at certain levels |
| - | Basic Upgrade (基础升级) | Level-up purchases that increase base production |
| Cookies | Widgets | Core currency |
| CpS (Cookies per Second) | WpS (Widgets per Second) | Production rate |

---

## Widget Base Stats

| # | Widget/Component Name | Base Cost | Base Production | Grid Size | Initial Payoff Time | Upgrades |
|---|-------------|-----------|----------|-----------|---------------------|------------------|
| 0 | Click Button | Free | 1 widget/click | N/A | Instant | 5 special upgrades + unlimited basic upgrades |
| 1 | Clock Widget | 100 | 0.5 WpS | 1×1 | 200 seconds (3.3 minutes) | 5 special upgrades |
| 2 | Water Reminder | 1,000 | 3 WpS | 1×1 | 333 seconds (5.6 minutes) | 5 special upgrades |
| 3 | Pomodoro Timer | 10,000 | 20 WpS | 2×2 | 500 seconds (8.3 minutes) | 5 special upgrades |
| 4 | Dino Runner | 120,000 | 120 WpS | 1×3 | 1,000 seconds (16.7 minutes) | 5 special upgrades |
| 5 | Battery Monitor | 1,500,000 | 700 WpS | 1×1 | 2,143 seconds (35.7 minutes) | 5 special upgrades |
| 6 | [Placeholder Widget 6] | 20,000,000 | 4,000 WpS | 2×2 | 5,000 seconds (83.3 minutes / 1.4 hours) | 6 special upgrades |
| 7 | [Placeholder Widget 7] | 350,000,000 | 22,000 WpS | 1×1 | 15,909 seconds (265 minutes / 4.4 hours) | 6 special upgrades |
| 8 | [Placeholder Widget 8] | 6,000,000,000 | 130,000 WpS | 2×2 | 46,154 seconds (769 minutes / 12.8 hours) | 7 special upgrades |
| 9 | [Placeholder Widget 9] | 100,000,000,000 | 750,000 WpS | 1×2 | 133,333 seconds (2,222 minutes / 37 hours / 1.5 days) | 7 special upgrades |
| 10 | [Placeholder Widget 10] | 1,800,000,000,000 | 4,500,000 WpS | 2×2 | 400,000 seconds (6,667 minutes / 111 hours / 4.6 days) | 7 special upgrades |

**Notes:**
- **#0 Click Button**: Special component available from the start, upgraded separately from widgets
- Base Cost: Initial purchase price for the widget (Click Button is free)
- Base Production: Production rate at Level 1 (WpS for widgets, widgets/click for button)
- Grid Size: Space occupied in the UI grid (N/A for Click Button)
- Payoff Time: Time to earn back the initial cost at base production rate
- Widget sequence and exact stats are placeholders and subject to balance testing

---

## Widget Level System

### Production Scaling
Each widget level increases production **linearly** based on the base WpS:

```
Widget Production at Level N = Base WpS × N
```

**Examples:**
- Clock Widget Level 1: 0.5 WpS
- Clock Widget Level 3: 1.5 WpS (3× base)
- Clock Widget Level 6: 3.0 WpS (6× base, double Level 3)
- Water Reminder Level 10: 30 WpS (10× base of 3)
- Pomodoro Timer Level 10: 200 WpS (10× base of 20)

### Basic Upgrade Cost Formula

The cost to upgrade a widget from Level N to Level (N+1):

```
Upgrade Cost = Base Cost × 1.2^(N-1)
```

Where:
- **Base Cost** = Initial widget purchase price
- **N** = Current level (before upgrade)

**Key characteristics:**
- Cost increases by **20% per level**
- Price **doubles** approximately every **3.8 levels**
- Price increases by **10× every 13 levels**
- Price increases by **100× every 26 levels**

### Cumulative Cost Examples

**Clock Widget (Base Cost: 100)**

| Level | Individual Cost | Cumulative Cost | Total WpS | Payoff Time (from start) |
|-------|----------------|-----------------|-----------|-------------------------|
| 1 | 100 | 100 | 0.5 | 200 sec |
| 2 | 120 | 220 | 1.0 | 220 sec |
| 3 | 144 | 364 | 1.5 | 243 sec |
| 5 | 207 | 838 | 2.5 | 335 sec |
| 10 | 516 | 3,325 | 5.0 | 665 sec |
| 20 | 3,214 | 31,118 | 10.0 | 3,112 sec |
| 50 | 910,044 | 11,355,965 | 25.0 | 454,239 sec |

**Water Reminder (Base Cost: 1,000)**

| Level | Individual Cost | Cumulative Cost | Total WpS | Payoff Time (from start) |
|-------|----------------|-----------------|-----------|-------------------------|
| 1 | 1,000 | 1,000 | 3 | 333 sec |
| 2 | 1,200 | 2,200 | 6 | 367 sec |
| 3 | 1,440 | 3,640 | 9 | 404 sec |
| 5 | 2,074 | 8,379 | 15 | 559 sec |
| 10 | 5,160 | 33,253 | 30 | 1,108 sec |
| 20 | 32,144 | 311,184 | 60 | 5,186 sec |

---

## Special Upgrades System

Special upgrades are **one-time purchases** that provide unique bonuses or unlock new functionality for specific widgets.

### Special Upgrade Unlock Conditions

Most special upgrades unlock when a widget reaches a certain level:

| Unlock Level | Typical Upgrade Count |
|--------------|----------------------|
| Level 5 | 1st special upgrade |
| Level 10 | 2nd special upgrade |
| Level 25 | 3rd special upgrade |
| Level 50 | 4th special upgrade |
| Level 100 | 5th special upgrade |
| Level 150 | 6th special upgrade |
| Level 200 | 7th special upgrade |
| Level 300 | 8th special upgrade |

### Special Upgrade Pricing Formula

```
Special Upgrade Cost = Widget Base Cost × Multiplier × 2^(Upgrade Number - 1)
```

Where:
- **Widget Base Cost** = Initial widget purchase price
- **Multiplier** = 10 (standard multiplier)
- **Upgrade Number** = 1st, 2nd, 3rd upgrade, etc.

**Example for Clock Widget (Base Cost: 100):**
- 1st Special Upgrade (Level 5): 100 × 10 × 2^0 = 1,000
- 2nd Special Upgrade (Level 10): 100 × 10 × 2^1 = 2,000
- 3rd Special Upgrade (Level 25): 100 × 10 × 2^2 = 4,000
- 4th Special Upgrade (Level 50): 100 × 10 × 2^3 = 8,000
- 5th Special Upgrade (Level 100): 100 × 10 × 2^4 = 16,000

### Special Upgrade Effects

Most special upgrades provide **×2 multiplier** to the widget's production, effectively doubling its efficiency. Some provide unique mechanics.

---

## Click Button System

### Base Stats
- **Initial Cost**: Free (always available)
- **Base Click Value**: 1 widget per click
- **First Upgrade Cost**: 100 widgets

### Basic Upgrade System

The click button can be upgraded to increase widgets gained per click:

**Upgrade Cost Formula:**
```
Upgrade Cost = 100 × 1.5^(N-1)
```

Where N = current level (before upgrade)

**Click Value:**
```
Widgets per Click at Level N = N + 1
```

**Level Progression:**

| Level | Cost | Widgets per Click | Cumulative Cost |
|-------|------|-------------------|-----------------|
| 1 (base) | Free | 1 | 0 |
| 2 | 100 | 2 | 100 |
| 3 | 150 | 3 | 250 |
| 4 | 225 | 4 | 475 |
| 5 | 338 | 5 | 813 |
| 10 | 1,934 | 10 | 11,184 |
| 20 | 127,788 | 20 | 1,275,533 |
| 50 | 287.6 million | 50 | 5.75 billion |

### Special Upgrades

Special upgrades unlock at specific click button levels and provide powerful multipliers and abilities:

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| Aftershock | 5 | 25,000 | Auto-clicks | Each click triggers 3 automatic clicks over 3 seconds (total 4 clicks per manual click) |
| Enhanced Aftershock | 10 | 100,000 | Better auto-clicks | Aftershock now triggers 5 automatic clicks over 5 seconds (total 6 clicks per manual click) |
| Expanded Click Zone | 25 | 500,000 | UI-wide clicking | Clicking anywhere in the game UI counts as clicking the button (triggers aftershock) |
| Rapid Fire | 50 | 2,500,000 | Click speed | Aftershock clicks happen twice as fast (5 auto-clicks over 2.5 seconds) |
| Global Clicking | 100 | 15,000,000 | Ultimate clicking | Clicking anywhere on screen counts as clicking (not just UI); aftershock enhanced further |

**Special Upgrade Effects:**
- **Aftershock**: Multiplies click effectiveness by 4× (1 manual + 3 auto)
- **Enhanced Aftershock**: Multiplies by 6× (1 manual + 5 auto)
- **Expanded Click Zone**: Massive convenience upgrade, no need to aim for button
- **Rapid Fire**: Auto-clicks happen in 2.5 seconds instead of 5
- **Global Clicking**: Can click literally anywhere on screen, even outside game window

**Total Click Multiplier with All Upgrades:**
- Level 100 button: 101 widgets per click
- Enhanced Aftershock: ×6
- **Total per manual click: 606 widgets**
- With Rapid Fire: Get all 6 clicks in just 2.5 seconds!

---

## Detailed Widget Specifications

### Widget 1: Clock Widget (1×1)

**Base Stats:**
- Initial Cost: 100 widgets
- Base Production: 0.5 WpS
- Grid Size: 1×1

**Function:** Displays current time

**Base Mechanic:**
- Initially displays hours and minutes
- After first upgrade, adds a second hand

**Special Upgrades:**

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| Second Hand | 5 | 1,000 | ×2 production | Add a second hand to the clock, doubling production rate |
| Minute Alignment | 10 | 2,000 | Bonus burst | When the second and minute hands align, gain 1 minute of production instantly |
| Hour Alignment | 25 | 4,000 | Bonus burst | When the second and hour hands align, gain 2 minutes of production instantly |
| Perfect Hour | 50 | 8,000 | Major burst | When the hour and minute hands align, gain 4 hours of production instantly |
| Triple Convergence | 100 | 16,000 | Massive burst | When all three hands align perfectly (12:00:00), gain 4 days of production instantly |

**Total Multiplier at All Upgrades:** 2× base production + massive bonus bursts from hand alignments

**Alignment Frequency:**
- Minute Alignment (second & minute): Every ~1.02 minutes (59 times per hour)
- Hour Alignment (second & hour): Every ~1.0027 hours (approximately 24 times per day)
- Perfect Hour (hour & minute): Every 12 hours (2 times per day at 12:00 and 00:00)
- Triple Convergence (all three): Twice per day (12:00:00 AM and 12:00:00 PM)

---

### Widget 2: Water Reminder (1×1)

**Base Stats:**
- Initial Cost: 1,000 widgets
- Base Production: 3 WpS
- Grid Size: 1×1

**Function:** Hydration reminder system

**Base Mechanic:**
- Every hour, a droplet icon lights up
- Clicking the lit icon grants a small widget bonus and resets the timer
- Production continues passively regardless of reminder state

**Special Upgrades:**

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| Drink Bonus | 5 | 10,000 | Hourly burst | When you drink water, gain 1 hour of this widget's production instantly |
| Progress Tracker | 10 | 20,000 | ×2 production + UI | Double production rate and display daily water intake progress (current/2L goal) |
| Flexible Hydration | 25 | 40,000 | ×2 production + feature | Double production; click anytime to drink (bonus = time since last drink ÷ 1 hour × production rate) |
| Daily Goal Reward | 50 | 80,000 | Major burst | When daily water intake reaches 2L target, gain 1 day of this widget's production |
| Peak Hydration | 100 | 160,000 | ×2 production | Maximum hydration efficiency achieved, double production rate |

**Total Multiplier at All Upgrades:** 16× (2^4) base production + substantial burst bonuses from drinking

**Drinking Mechanics:**
- Base: Click reminder icon when it lights up (hourly)
- After Drink Bonus: Each drink grants 1 hour of production
- After Flexible Hydration: Click anytime, bonus scales with time elapsed (e.g., 30 min since last drink = 0.5× hourly production)
- After Daily Goal Reward: Reaching 2L daily target grants massive 24-hour production bonus
- Drinking actions count: Each click = ~250ml toward daily 2L goal (8 drinks to reach target)

---

### Widget 3: Pomodoro Timer (2×2)

**Base Stats:**
- Initial Cost: 10,000 widgets
- Base Production: 20 WpS
- Grid Size: 2×2

**Function:** Focus timer for productivity

**Base Mechanic:**
- Click to start focus session (default: 30 minutes)
- During focus: Some UI interactions locked, this widget's production boosted

**Special Upgrades:**

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| Total Focus | 5 | 100,000 | Global ×2 | During focus mode, some widget interactions disabled, but ALL widget production doubled |
| Extended Flow I | 10 | 200,000 | ×2 production + unlock | Double this widget's production; unlock 45-minute focus sessions |
| Extended Flow II | 25 | 400,000 | ×2 production + unlock | Double this widget's production; unlock 60-minute focus sessions |
| Momentum Builder | 50 | 800,000 | Compound bonus | For every continuous 15 minutes of focus, ALL production doubles (stacks: 15min=×2, 30min=×4, 45min=×8, 60min=×16) |
| Peak Performance | 100 | 1,600,000 | ×2 production | Double this widget's production; achieve ultimate focus efficiency |

**Total Multiplier at All Upgrades:** 16× (2^4) base production + massive global multipliers during focus sessions

**Focus Session Mechanics:**
- Default: 30-minute focus session
- After Extended Flow I: Can choose 30min or 45min sessions
- After Extended Flow II: Can choose 30min, 45min, or 60min sessions
- During focus: Some widgets cannot be interacted with (e.g., cannot click Water Reminder, cannot play Dino Runner)
- **Total Focus Effect**: All widget production ×2 during focus
- **Momentum Builder Effect**: Production multiplies every 15 minutes (×2→×4→×8→×16 for 60min session)
- Combined maximum: 16× base × 2× (Total Focus) × 16× (60min Momentum) = 512× total production during optimal focus!

---

### Widget 4: Dino Runner (1×3)

**Base Stats:**
- Initial Cost: 120,000 widgets
- Base Production: 120 WpS
- Grid Size: 1×3

**Function:** Mini-game integration (Chrome's dino runner)

**Base Mechanic:**
- Playable Chrome dino runner mini-game within the widget
- High scores are tracked (all-time best)
- No revives by default - game over on first hit

**Special Upgrades:**

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| High Score Scaling | 5 | 1,200,000 | Score multiplier | Production scales with highest score: ×(1 + log₁₀₀(score)) - 0 pts=×1, 100 pts=×2, 10,000 pts=×3 |
| Coin Collector | 10 | 2,400,000 | ×2 production + feature | Double production; unlock collectible coins in-game that boost your score |
| Second Chance | 25 | 4,800,000 | ×2 production + revive | Double production; gain 1 revive per game session |
| Extra Life | 50 | 9,600,000 | ×2 production + revive | Double production; gain 1 additional revive (2 total) |
| Nine Lives | 100 | 19,200,000 | ×2 production + revives | Double production; gain 2 more revives (4 total) |

**Total Multiplier at All Upgrades:** 16× (2^4) base production + logarithmic score multiplier (up to ×3+ at very high scores)

**Game Mechanics:**
- Base: Play Chrome dino runner mini-game within the widget
- After High Score Scaling: Production permanently increases based on your all-time high score
  - Formula: Production Multiplier = 1 + log₁₀₀(score)
  - Examples: 0→×1, 100→×2, 1,000→×2.5, 10,000→×3, 100,000→×3.5
- After Coin Collector: Golden coins appear randomly in-game; each coin collected adds +10 to your run score
- After revive upgrades: When you hit an obstacle, automatically revive and continue (uses one revive per game)
- Total revives: 0→1→2→4 (cumulative from upgrades)

---

### Widget 5: Battery Monitor (1×1)

**Base Stats:**
- Initial Cost: 1,500,000 widgets
- Base Production: 700 WpS
- Grid Size: 1×1

**Function:** Displays battery level and charging status

**Base Mechanic:**
- Shows current battery percentage
- **Warning State:** Production reduced by 50% during overcharge/overdischarge

**Special Upgrades:**

| Upgrade Name | Unlock Level | Cost | Effect | Description |
|--------------|--------------|------|--------|-------------|
| Healthy Range | 5 | 15,000,000 | Conditional ×2 | When battery is in healthy state (charging & <80%, or discharging & >20%), production doubled |
| Smart Charging | 10 | 30,000,000 | ×2 production | Double production; remove overcharge/overdischarge penalties |
| Power Efficiency | 25 | 60,000,000 | ×2 production | Double production; optimal power consumption patterns |
| Battery Longevity | 50 | 120,000,000 | ×2 production | Double production; extend battery lifespan tracking |
| Energy Mastery | 100 | 240,000,000 | ×2 production | Double production; achieve ultimate energy management |

**Total Multiplier at All Upgrades:** 32× (2^5 when in healthy range, 2^4 otherwise)

**Battery Health Mechanics:**
- **Healthy State Conditions:**
  - While charging: Battery level < 80%
  - While discharging: Battery level > 20%
- **Unhealthy States (before Smart Charging upgrade):**
  - Overcharge: Charging when battery ≥ 80%
  - Overdischarge: Not charging when battery ≤ 20%
  - Penalty: 50% production reduction (removed after Smart Charging upgrade)
- **After Healthy Range upgrade:** Extra ×2 multiplier when maintaining healthy battery practices
- Encourages players to keep their device battery in the optimal 20-80% range!

---

## Global Upgrades

Global upgrades affect the entire game, not just individual widgets.

| Upgrade Name | Unlock Condition | Cost | Effect |
|--------------|------------------|------|--------|
| Grid Expansion I | Own 2 widgets | 5,000 | Add 1 row to grid (4 cells) |
| Grid Expansion II | Own 4 widgets | 100,000 | Add 1 row to grid (4 cells) |
| Grid Expansion III | Own 6 widgets | 5,000,000 | Add 1 row to grid (4 cells) |
| Widget Synergy I | Own 5 widgets | 1,000,000 | All widgets gain +10% production per widget owned |
| Widget Synergy II | Own 8 widgets | 100,000,000 | All widgets gain +15% production per widget owned |
| Global Efficiency I | Total production 1,000 WpS | 500,000 | All widgets +25% production |
| Global Efficiency II | Total production 100,000 WpS | 50,000,000 | All widgets +50% production |

**Note:** Click-related upgrades have been moved to the Click Button System section above.

---

## Currency Display System

### Number Formatting

**Standard Display (0 - 9,999,999):**
- Shows full number with commas
- Example: "1,234,567 widgets"
- Text color: Red

**Color Progression System (10,000,000+):**

When currency exceeds 9,999,999, the display uses a color system where each color represents 1,000,000× the previous:

| Tier | Color | Represents | Display Range |
|------|-------|------------|---------------|
| 1 | Red | 1 | 1 - 9,999,999 |
| 2 | Orange | 1,000,000 | 10M - 9,999,999M |
| 3 | Yellow | 1 trillion | 10T - 9,999,999T |
| 4 | Green | 1 quintillion | 10Qi - 9,999,999Qi |
| 5 | Cyan | 1 octillion | 10Oc - 9,999,999Oc |
| 6 | Blue | 1 undecillion | 10Ud - 9,999,999Ud |
| 7 | Purple | 1 quattuordecillion | 10Qd - 9,999,999Qd |

**Examples:**
- 100,000,000 → "100" (orange text)
- 5,500,000,000,000 → "5,500" (orange text) or "5.5" (yellow text)
- 1,000,000,000,000,000 → "1,000" (yellow text) or "1" (green text)

**Maximum Scale:** Up to 10^42 widgets

---

## Balance Philosophy

### Early Game (0-2 hours)
- Players focus on clicking and first widget purchases
- Frequent small upgrades create engagement
- Each widget feels impactful when first unlocked

### Mid Game (2-8 hours)
- Transition from active clicking to passive generation
- Widget upgrades become primary progression
- Special upgrades unlock new gameplay layers

### Late Game (8+ hours)
- Passive generation dominates
- Focus on optimizing widget synergies
- Special upgrade effects become more significant
- Players can idle for extended periods

### Progression Pacing
- Each new widget should feel like a significant milestone
- Level costs scale to maintain similar "time to next upgrade" feel
- Special upgrades provide satisfying power spikes
- Global upgrades create interesting strategic decisions

---

## Implementation Notes

### Data Storage Requirements
- **Click Button level** (integer)
- **Click Button special upgrades** (boolean for each)
- Widget ownership (boolean for each widget)
- Widget levels (integer per widget)
- Widget special upgrade purchases (boolean per upgrade)
- Global upgrade purchases (boolean per upgrade)
- Total clicks (counter)
- Total widgets earned (big integer, up to 10^42)
- Current widgets (big integer)
- Widget-specific data (Pomodoro timer state, Water reminder timestamps, Dino runner high scores, etc.)

### Configuration Files

**widgets.json** - Widget base stats
```json
{
  "widgets": [
    {
      "id": "clock",
      "name": "Clock Widget",
      "baseCost": 100,
      "baseWpS": 0.5,
      "gridSize": [1, 1],
      "unlockOrder": 1
    },
    {
      "id": "water_reminder",
      "name": "Water Reminder",
      "baseCost": 1000,
      "baseWpS": 3,
      "gridSize": [1, 1],
      "unlockOrder": 2
    },
    {
      "id": "pomodoro",
      "name": "Pomodoro Timer",
      "baseCost": 10000,
      "baseWpS": 20,
      "gridSize": [2, 2],
      "unlockOrder": 3
    }
  ]
}
```

**special_upgrades.json** - Special upgrade definitions
```json
{
  "specialUpgrades": [
    {
      "id": "click_aftershock",
      "componentId": "click_button",
      "name": "Aftershock",
      "unlockLevel": 5,
      "cost": 25000,
      "effect": "auto_clicks",
      "effectValue": 3
    },
    {
      "id": "clock_second_hand",
      "widgetId": "clock",
      "name": "Second Hand",
      "unlockLevel": 5,
      "cost": 1000,
      "effect": "multiply",
      "effectValue": 2
    }
  ]
}
```

**global_upgrades.json** - Global upgrade definitions
```json
{
  "globalUpgrades": [
    {
      "id": "grid_expand_1",
      "name": "Grid Expansion I",
      "cost": 5000,
      "unlockCondition": {
        "type": "widgetsOwned",
        "value": 2
      },
      "effect": "expandGrid",
      "effectValue": 1
    }
  ]
}
```

---

## Testing Checkpoints

### 30 Minutes
- **Click Button**: Level 5-10, Aftershock unlocked
- **Widgets**: Clock Widget (Level 5-10), Water Reminder unlocked
- Total widgets: ~2,000-5,000
- Unlocked: 1-2 widget special upgrades
- Mix of clicking and passive generation

### 2 Hours
- **Click Button**: Level 15-20, Enhanced Aftershock unlocked
- **Widgets**: Clock + Water Reminder + Pomodoro Timer
- Average widget levels: 10-20
- Total widgets: ~50,000-200,000
- Experiencing meaningful passive generation, clicking less frequently

### 8 Hours
- **Click Button**: Level 30-40, Expanded Click Zone unlocked
- **Widgets**: Clock + Water Reminder + Pomodoro + Dino Runner + Battery Monitor
- Several widgets at high levels (30-50+)
- Total widgets: 5M-20M+
- Strong passive income, checking in periodically
- Clicking mainly for fun, not necessity

### 24 Hours (Idle)
- **Click Button**: Level 50-70+, Rapid Fire potentially unlocked
- Player should feel progress was made overnight
- Able to afford significant upgrades or new widgets
- Motivation to continue playing
- Passive generation far exceeds clicking value

---

## Future Expansion Considerations

- **Widget Synergies:** Cross-widget bonuses (Clock + Pomodoro synergy, etc.)
- **Prestige System:** Reset progress for permanent multipliers
- **Achievement System:** Long-term goals and milestones
- **Seasonal Events:** Time-limited widgets or bonuses
- **Widget Skins:** Cosmetic customization
- **Advanced Mechanics:** Unlock after reaching certain milestones


