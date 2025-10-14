# Widget Idle - Design Document (English)

## Game Overview

**Widget Idle** is an incremental idle game designed for desktop that uniquely combines gameplay with functional desktop widgets. The game lives in the corner of the player's desktop, allowing them to work while playing simultaneously.

### Core Concept
Players gain the core currency (Widget) by clicking a button. With this currency, they can purchase upgrades that either increase clicking efficiency or unlock widgets that generate Widgets automatically over time. The key innovation is that automatic production upgrades are designed as functional desktop widgets that provide real utility.

---

## Visual Design

### Art Style
- **Neumorphism**: A modern, minimalist aesthetic that aligns with the widget theme and provides a pleasant, relaxing visual experience
- Clean, simple design suitable for constant viewing

### UI Layout

#### Overall Interface
- **Position**: Floating rounded rectangle in the top-right corner of the screen
- **Width**: Approximately 1/5 of screen width
- **Height**: Dynamic, changes with game progression
  - Initial aspect ratio: 1:1
  - Maximum aspect ratio: 7:2 (width:height)
- **Grid System**: N rows × 4 columns of invisible cells
  - All square widgets are placed within grid cells
  - Top section (3 rows × 4 columns) is fixed for core UI elements

#### Fixed Top Section
- Widget currency display
- Click button
- Menu button

---

## Core Systems

### 1. Widget Currency & Click Button System

#### Currency Display
- **Initial Display**: Shows up to 7-digit integer + icon/text (e.g., "1,000,000 widgets" in red)
- **Color Progression System**: When exceeding 9,999,999
  - Red → Orange → Yellow → Green → Cyan → Blue → Purple
  - Each color represents 1,000,000× the previous color
  - Example: 1,000,000 red widgets = 1 orange widget
  - Display example: 100,000,000,000,000 widgets shows as "100 widgets" (yellow text)
- **Maximum Scale**: Up to 10^42 widgets
- **Data Storage**: Stores actual numeric value, converts to colored display on render

#### Click Button
- **Initial State**: Each click grants 1 widget
- **Placement**: Fixed at top of interface initially

#### Click Button Upgrades
1. **Basic**: Increase widgets gained per click
2. **Aftershock**: Each click triggers multiple automatic clicks with decreasing frequency
3. **Expanded Click Area**: Clicking anywhere on the widget UI counts as clicking the button (triggers aftershock)
4. **Button Space Liberation**: Click button area can be used for other components
5. **Keyboard Input**: Pressing any keyboard key counts as clicking (triggers aftershock)
6. **Global Click**: Clicking anywhere on screen counts as clicking (triggers aftershock)

---

### 2. Widget Component System

#### Core Functionality
All widgets share a default function: automatically generate widgets over time

#### Properties
- **Initial Cost**: Varies per widget
- **Base Production Rate**: Varies per widget
- **Grid Placement**: Required, each widget occupies specific grid space
- **Unlock Sequence**: Widgets unlock in order, each subsequent widget costs more and produces more
- **Interaction**: Each widget offers unique interactive features

#### Widget Sequence (Configurable in data table)
- Each widget has: Name, Initial Cost, Base Production Rate
- Unlocks sequentially
- Must be placed in grid after purchase

---

### 3. Shop System

#### Shop UI
- **Toggle Button**: Small button in top-right corner of game interface
- **Shop Menu**: Overlays entire game interface when open
  - Preserves widget count display
  - Shop button remains in original position (clicking exits shop)
- **Layout**: Vertical list of purchasable items from top to bottom

#### Item Row Design
- Each row is a clickable purchase button
- Only displays after unlock conditions are met
- Disappears after purchase (except repeatable upgrades)

#### Purchase Categories

##### 1. New Widget Purchase
- **Function**: Acquire next widget in sequence, automatically placed in grid
- **Unlock Condition**: Previous widget in sequence has been purchased
- **Configuration**: Name, cost, and initial production efficiency in data table

##### 2. Basic Upgrades
- **Function**: Increase level of widget or button, boost production efficiency
- **Unlock Condition**: Own corresponding widget (button upgrade unlocked from start)
- **Display**: Widget name and current level
- **Repeatability**: Can be purchased infinitely, price increases each time
- **Configuration**: Price per level and production efficiency per level in data table

##### 3. Special Upgrades
- **Function**: Unique effects for each widget/button
- **Unlock Condition**: Corresponding widget/button reaches specific level
- **Multiple per Widget**: Each widget has several special upgrades
- **Configuration**: Required level, cost, effect, and name in data table

##### 4. Global Upgrades
- **Function**: Game-wide improvements (e.g., expand grid size)
- **Unlock Condition**: Varies per upgrade
- **Configuration**: Unlock conditions, cost, effect, and name in data table

#### Shop Display Order
1. (Basic Upgrade) Button Upgrade
2. (Special Upgrade) Button Special Effect 1
3. (Basic Upgrade) Widget 1 Upgrade
4. (Special Upgrade) Widget 1 Special Effect 1
5. (Special Upgrade) Widget 1 Special Effect 2
6. (New Widget Purchase) Acquire Widget 2
7. (Global Upgrade) Global Upgrade 1
8. (Global Upgrade) Global Upgrade 2
9. [Pattern continues...]

---

## Widget Designs

### Milestone B Widget Sequence
1. Clock (1×1)
2. Pomodoro Timer (2×2)
3. Battery Monitor (1×1)
4. Dino Runner (1×3)
5. To-Do List (2×2)

---

### Clock Widget (1×1)
**Function**: Displays current time

#### Upgrades
- **Basic**: Increase widget production efficiency

---

### Pomodoro Timer (2×2)
**Function**: Focus timer for productivity

#### Base Functionality
- Click to enter 30-minute focus mode
- During focus mode: Some interactions are locked, but this widget's production is boosted

#### Upgrades
1. **Basic**: Increase widget production efficiency
2. **Global Boost**: During focus mode, ALL widgets receive production boost
3. **Bonus Period**: After focus ends, gain 15 minutes of bonus production
4. **Duration Options**: Unlock 30min, 45min, 60min options (longer duration = higher multiplier)

---

### Battery Monitor (1×1)
**Function**: Displays battery level and charging status

#### Base Functionality
- Shows current battery percentage and charging state
- **Overcharge/Overdischarge Warning**: When detected, production efficiency decreases

#### Upgrades
- **Basic**: Increase widget production efficiency

---

### Dino Runner (1×3)
**Function**: Mini-game integration

#### Upgrades
- **Basic**: Increase widget production efficiency

---

### To-Do List (2×2)
**Function**: Interactive task management widget

#### Base Functionality
- Players can create up to 5 custom to-do rows
- Each row generates and stores widgets over time
- When player marks a row as complete, it disappears and releases stored widgets

#### Upgrades
- **Basic**: Increase widget production efficiency

---

### Screen Time Monitor (1×1)
**Function**: Tracks continuous screen usage time

#### Base Functionality
- Displays current continuous screen usage duration
- **Detection Method**: Monitors keyboard/mouse input (check every 1 minute)
- **2-Hour Warning**: After 2 hours of continuous use, reminds player to rest, production efficiency decreases
- **Reset**: Clears timer after 15 minutes of no input

#### Upgrades
1. **Basic**: Increase widget production efficiency
2. **Rest Reward**: Gain large widget bonus after completing rest
3. **Manual Rest**: Can manually trigger rest before 2-hour mark (fails if interrupted, continues timing)

---

### Jukebox (1×1)
**Function**: Background music control

#### Base Functionality
- Allows player to adjust background music

#### Upgrades
1. **Basic**: Increase widget production efficiency
2. **Music Variety**: Unlock new music genres
3. **White Noise**: Unlock white noise option and sounds
4. **Genre Bonuses**: Different music styles provide bonuses (relaxing = passive production boost, energetic = active production boost)
5. **Smart Switching**: Detects player input to automatically switch between relaxing/energetic styles

---

### Additional Widget Concepts

#### Weather Widget
**Function**: Displays real-time weather

#### Base Functionality
- Shows current weather conditions
- Production rate changes based on weather and temperature

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Moon Phase Widget
**Function**: Displays real-time moon phase

#### Base Functionality
- Shows current lunar phase
- Production rate increases as moon approaches full moon

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Water Reminder Widget
**Function**: Hydration reminder

#### Base Functionality
- Every hour, a droplet icon lights up
- Clicking it turns off the reminder and grants small widget bonus
- Re-lights after one hour

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Stock Market Widget
**Function**: Real-world stock/index integration

#### Base Functionality
- Player selects a real-world stock or index to display
- Can invest widgets into it at any time
- Can redeem invested widgets whenever desired
- Returns fluctuate based on real market performance

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Notes Widget
**Function**: Memo/note-taking functionality

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Network Speed Test Widget
**Function**: Monitors internet speed

#### Base Functionality
- Tests and displays network speed
- Production rate scales with internet speed

#### Upgrades
- **Basic**: Increase widget production efficiency

---

#### Date & Time Widget
**Function**: Calendar and date display

#### Upgrades
- **Basic**: Increase widget production efficiency

---

## Game Loop & Progression

### Core Loop
A simple positive feedback loop:
1. Gain widgets
2. Spend widgets to increase widget gain efficiency
3. Gain widgets faster
4. Repeat

### Play Styles

#### Active Style
- Constantly clicking the button
- Purchase upgrades immediately when affordable
- Prioritize clicking efficiency upgrades
- Actively engage with interactive widgets to maximize production

#### Passive Style
- Prioritize automatic generation upgrades
- Check in occasionally (once per hour or more)
- Spend accumulated widgets periodically

### Expected Progression
- **Early Game (0-8 hours)**: Players lean toward active style
- **Mid-Late Game (8-16+ hours)**: Gradual shift toward passive style
- **Flexibility**: Players can freely switch between styles at any time

### Design Optimizations
- **For Active Players**: Variety of interactive widgets provides engaging tasks beyond button clicking
- **For Passive Players**: Practical widget functions provide useful tools while game runs in background

---

## Target Audience

### Primary Audiences

#### 1. Heavy PC Users
- University students and young professionals
- Spend long hours at computers for work, study, or leisure
- Widget-based design integrates naturally into workflow
- Provides light entertainment without leaving desktop environment

#### 2. Casual Gamers and Light Players
- Players easily fatigued by large, demanding titles
- "Snack game" that fits into casual habits
- Idle mechanics allow engagement at own pace
- No pressure for long sessions

#### 3. Fans of Productivity Tools or Desktop Customization
- Enjoy personalizing workspace with widgets or productivity aids
- Game provides interactive decoration
- Added utility beyond pure entertainment

### Secondary Audience
- **Idle Game Enthusiasts**: Will naturally appeal to this group, but not primary target due to smaller market size on Steam

---

## Technical Considerations

### Data Configuration
All systems require configurable data tables:

#### Widget Configuration Table
- Widget Name
- Unlock Order/Sequence
- Initial Cost
- Base Production Rate
- Grid Size (rows × columns)

#### Basic Upgrade Configuration Table
- Widget/Button ID
- Level
- Cost per Level
- Production Efficiency per Level

#### Special Upgrade Configuration Table
- Widget/Button ID
- Upgrade Name
- Required Level to Unlock
- Cost
- Effect Description
- Effect Parameters

#### Global Upgrade Configuration Table
- Upgrade Name
- Unlock Conditions
- Cost
- Effect Description
- Effect Parameters

### Save System Requirements
- Persistent storage of widget count (up to 10^42)
- Save widget ownership and placement
- Save all upgrade levels and purchases
- Save widget-specific data (to-do lists, focus timer state, etc.)
- Auto-save functionality for idle game continuity

### Platform
- Desktop application (Windows primary, cross-platform consideration)
- Always-on-top window option
- Minimal resource usage for background operation

---

## Success Metrics

### Player Retention
- Daily active users (DAU)
- Session frequency
- Average session length

### Engagement
- Total playtime
- Active vs. passive session ratio
- Widget interaction frequency
- Purchase/upgrade frequency

### Monetization (if applicable)
- Conversion rate
- Average revenue per user (ARPU)

---

## Future Expansion Possibilities

### Additional Widgets
- More real-world integrations (calendar events, email notifications)
- Mini-games
- Social features (compare progress with friends)
- Seasonal/themed widgets

### Meta-Progression
- Prestige system for long-term engagement
- Achievement system
- Collection/cosmetic systems

### Customization
- Color themes
- Widget skins
- Layout customization

---

## Development Priorities for Milestone B

### Phase 1: Core Systems
1. Grid layout system
2. Currency system with color progression
3. Click button functionality
4. Basic widget placement

### Phase 2: Shop & Upgrades
1. Shop UI and toggle functionality
2. Purchase system
3. Basic upgrade implementation
4. Special upgrade framework

### Phase 3: Milestone B Widgets
1. Clock (1×1)
2. Pomodoro Timer (2×2)
3. Battery Monitor (1×1)
4. Dino Runner (1×3)
5. To-Do List (2×2)

### Phase 4: Polish & Balance
1. Visual polish (Neumorphism styling)
2. Animation and feedback
3. Balance tuning
4. Save/load system

---

## Conclusion

Widget Idle aims to create a unique idle gaming experience that respects the player's time and provides genuine utility alongside entertainment. By integrating functional widgets into the core gameplay loop and maintaining an aesthetically pleasing presence on the desktop, the game positions itself as both a companion tool and an engaging incremental experience.

The modular widget system allows for extensive future expansion while the milestone B implementation focuses on proving the core concept with five distinct, functional widgets that showcase the game's potential.

