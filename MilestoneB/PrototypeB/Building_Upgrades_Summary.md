# Building Upgrades Summary

## Building Base Stats

| # | Building | Base Cost | Base CpS | Initial Payoff Time | Number of Upgrades |
|---|----------|-----------|----------|---------------------|-------------------|
| 1 | Cursor | 15 | 0.1 | 150 seconds (2.5 minutes) | 15 tiered + 1 synergy + 1 fortune + 1 unshackled |
| 2 | Grandma | 100 | 1 | 100 seconds (1.7 minutes) | 15 tiered + 5 research + 2 miscellaneous + 18 grandma types + 1 synergy + 1 fortune + 2 heavenly + 1 unshackled |
| 3 | Farm | 1,100 | 8 | 138 seconds (2.3 minutes) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 4 | Mine | 12,000 | 47 | 255 seconds (4.3 minutes) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 5 | Factory | 130,000 | 260 | 500 seconds (8.3 minutes) | 15 tiered + 1 grandma type + 4 synergies + 1 fortune + 1 unshackled |
| 6 | Bank | 1.4 million | 1,400 | 1,000 seconds (16.7 minutes) | 15 tiered + 1 grandma type + 4 synergies + 1 fortune + 1 unshackled |
| 7 | Temple | 20 million | 7,800 | 2,564 seconds (42.7 minutes) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 8 | Wizard Tower | 330 million | 44,000 | 7,500 seconds (125 minutes / 2.1 hours) | 15 tiered + 1 grandma type + 4 synergies + 1 fortune + 1 unshackled |
| 9 | Shipment | 5.1 billion | 260,000 | 19,615 seconds (326.9 minutes / 5.4 hours) | 15 tiered + 1 grandma type + 4 synergies + 1 fortune + 1 unshackled |
| 10 | Alchemy Lab | 75 billion | 1.6 million | 46,875 seconds (781.3 minutes / 13 hours) | 15 tiered + 1 grandma type + 4 synergies + 1 fortune + 1 unshackled |
| 11 | Portal | 1 trillion | 10 million | 100,000 seconds (1,666.7 minutes / 27.8 hours / 1.16 days) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 12 | Time Machine | 14 trillion | 65 million | 215,385 seconds (3,589.8 minutes / 59.8 hours / 2.49 days) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 13 | Antimatter Condenser | 170 trillion | 430 million | 395,348 seconds (6,589.1 minutes / 109.8 hours / 4.58 days) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 14 | Prism | 2.1 quadrillion | 2.9 billion | 724,137 seconds (12,069 minutes / 201.1 hours / 8.38 days) | 15 tiered + 1 grandma type + 5 synergies + 1 fortune + 1 unshackled |
| 15 | Chancemaker | 26 quadrillion | 21 billion | 1,238,095 seconds (20,634.9 minutes / 343.9 hours / 13.33 days) | 15 tiered + 1 grandma type + 3 synergies + 1 fortune + 1 unshackled |
| 16 | Fractal Engine | 310 quadrillion | 150 billion | 2,066,666 seconds (34,444.4 minutes / 574.1 hours / 23.92 days) | 15 tiered + 1 grandma type + 3 synergies + 1 fortune + 1 unshackled |
| 17 | Javascript Console | 71 quintillion | 1.1 trillion | 64,545,454 seconds (1,075,757.6 minutes / 17,929.3 hours / 747.05 days / 2.05 years) | 15 tiered + 1 grandma type + 3 synergies + 1 fortune + 1 unshackled |
| 18 | Idleverse | 12 sextillion | 8.3 trillion | 1,445,783,133 seconds (24,096,385.5 minutes / 401,606.4 hours / 16,733.6 days / 45.8 years) | 15 tiered + 1 grandma type + 2 synergies + 1 fortune + 1 unshackled |
| 19 | Cortex Baker | 1.9 septillion | 64 trillion | 29,687,500,000 seconds (494,791,666.7 minutes / 8,246,527.8 hours / 343,605.3 days / 941.4 years) | 15 tiered + 1 grandma type + 2 synergies + 1 fortune + 1 unshackled |
| 20 | You | 540 septillion | 510 trillion | 1,058,823,529,412 seconds (17,647,058,823.5 minutes / 294,117,647.1 hours / 12,254,902.0 days / 33,575.1 years) | 15 tiered + 1 grandma type + 2 synergies + 1 fortune + 1 unshackled |

## Building Price Formulas

### Individual Building Price
The price of each building increases with the number owned:

```
Price = Base Cost × 1.15^(M - F)
```

Where:
- **M** = Number of that building type currently owned
- **F** = Free buildings (10 from starter kit and 5 from starter kitchen)

Or equivalently:
```
Price of Building (N+1) = Price of Building N × 1.15
```

This means:
- Price **doubles** approximately every **5 buildings**
- Price increases by **1,000×** every **50 buildings**

### Bulk Purchase Prices

**Buy 10 buildings:**
```
Total Price = Current Price × 20.30371823
```

**Buy 100 buildings:**
```
Total Price = Current Price × 78,287,49.67133525
```

### Cumulative Price Formula
The total cost to buy N buildings from the start:
```
Cumulative Price = Σ(Base Cost × 1.15^N) for N=1 to N
```
This is a finite geometric series.

## Upgrade Effects

Most **tiered upgrades** (the 15 main upgrades per building) provide a **×2 multiplier** to that building's efficiency, effectively doubling its cookies per second output.

**Special upgrade mechanics:**
- **Cursor**: Thousand fingers and its upgrades add +0.1 CpS per non-cursor building (with multipliers)
- **Grandma**: Various research upgrades and grandma types provide complex synergies
- **Synergy upgrades**: Cross-building bonuses that scale with ownership counts

---

# Detailed Building Upgrades

## Building 1: Cursor

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Reinforced index finger | Own 1 cursor | 100 | 0 |
| Carpal tunnel prevention cream | Own 1 cursor | 500 | 1 |
| Ambidextrous | Own 10 cursors | 10,000 | 2 |
| Thousand fingers | Own 25 cursors | 100,000 | 3 |
| Million fingers | Own 50 cursors | 10 million | 4 |
| Billion fingers | Own 100 cursors | 100 million | 5 |
| Trillion fingers | Own 150 cursors | 1 billion | 6 |
| Quadrillion fingers | Own 200 cursors | 10 billion | 43 |
| Quintillion fingers | Own 250 cursors | 10 trillion | 82 |
| Sextillion fingers | Own 300 cursors | 10 quadrillion | 109 |
| Septillion fingers | Own 350 cursors | 10 quintillion | 188 |
| Octillion fingers | Own 400 cursors | 10 sextillion | 189 |
| Nonillion fingers | Own 450 cursors | 10 septillion | 660 |
| Decillion fingers | Own 500 cursors | 10 octillion | 764 |
| Undecillion fingers | Own 550 cursors | 10 nonillion | 873 |

## Building 2: Grandma

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Forwards from grandma | Own 1 grandma | 1,000 | 7 |
| Steel-plated rolling pins | Own 5 grandmas | 5,000 | 8 |
| Lubricated dentures | Own 25 grandmas | 50,000 | 9 |
| Prune juice | Own 50 grandmas | 5 million | 44 |
| Double-thick glasses | Own 100 grandmas | 500 million | 110 |
| Aging agents | Own 150 grandmas | 50 billion | 192 |
| Xtreme walkers | Own 200 grandmas | 50 trillion | 294 |
| The Unbridling | Own 250 grandmas | 50 quadrillion | 307 |
| Reverse dementia | Own 300 grandmas | 50 quintillion | 428 |
| Timeproof hair dyes | Own 350 grandmas | 50 sextillion | 480 |
| Good manners | Own 400 grandmas | 500 septillion | 506 |
| Generation degeneration | Own 450 grandmas | 5 nonillion | 662 |
| Visits | Own 500 grandmas | 50 decillion | 700 |
| Kitchen cabinets | Own 550 grandmas | 500 undecillion | 743 |
| Foam-tipped canes | Own 600 grandmas | 5 tredecillion | 840 |

## Building 3: Farm

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Cheap hoes | Own 1 farm | 11,000 | 10 |
| Fertilizer | Own 5 farms | 55,000 | 11 |
| Cookie trees | Own 25 farms | 550,000 | 12 |
| Genetically-modified cookies | Own 50 farms | 55 million | 45 |
| Gingerbread scarecrows | Own 100 farms | 5.5 billion | 111 |
| Pulsar sprinklers | Own 150 farms | 550 billion | 193 |
| Fudge fungus | Own 200 farms | 550 trillion | 295 |
| Wheat triffids | Own 250 farms | 550 quadrillion | 308 |
| Humane pesticides | Own 300 farms | 550 quintillion | 429 |
| Barnstars | Own 350 farms | 550 sextillion | 481 |
| Lindworms | Own 400 farms | 5.5 octillion | 507 |
| Global seed vault | Own 450 farms | 55 nonillion | 663 |
| Reverse-veganism | Own 500 farms | 550 decillion | 701 |
| Cookie mulch | Own 550 farms | 5.5 duodecillion | 744 |
| Self-driving tractors | Own 600 farms | 55 tredecillion | 841 |

## Building 4: Mine

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Sugar gas | Own 1 mine | 120,000 | 16 |
| Megadrill | Own 5 mines | 600,000 | 17 |
| Ultradrill | Own 25 mines | 6 million | 18 |
| Ultimadrill | Own 50 mines | 600 million | 47 |
| H-bomb mining | Own 100 mines | 60 billion | 113 |
| Coreforge | Own 150 mines | 6 trillion | 195 |
| Planetsplitters | Own 200 mines | 6 quadrillion | 296 |
| Canola oil wells | Own 250 mines | 6 quintillion | 309 |
| Mole people | Own 300 mines | 6 sextillion | 430 |
| Mine canaries | Own 350 mines | 6 septillion | 482 |
| Bore again | Own 400 mines | 60 octillion | 508 |
| Air mining | Own 450 mines | 600 nonillion | 664 |
| Caramel alloys | Own 500 mines | 6 undecillion | 702 |
| Delicious mineralogy | Own 550 mines | 60 duodecillion | 745 |
| Mineshaft supports | Own 600 mines | 600 tredecillion | 842 |

## Building 5: Factory

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Sturdier conveyor belts | Own 1 factory | 1.3 million | 13 |
| Child labor | Own 5 factories | 6.5 million | 14 |
| Sweatshop | Own 25 factories | 65 million | 15 |
| Radium reactors | Own 50 factories | 6.5 billion | 46 |
| Recombobulators | Own 100 factories | 650 billion | 112 |
| Deep-bake process | Own 150 factories | 65 trillion | 194 |
| Cyborg workforce | Own 200 factories | 65 quadrillion | 297 |
| 78-hour days | Own 250 factories | 65 quintillion | 310 |
| Machine learning | Own 300 factories | 65 sextillion | 431 |
| Brownie point system | Own 350 factories | 65 septillion | 483 |
| "Volunteer" interns | Own 400 factories | 650 octillion | 509 |
| Behavioral reframing | Own 450 factories | 6.5 decillion | 665 |
| The infinity engine | Own 500 factories | 65 undecillion | 703 |
| N-dimensional assembly lines | Own 550 factories | 650 duodecillion | 746 |
| Universal automation | Own 600 factories | 6.5 quattuordecillion | 843 |

## Building 6: Bank

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Taller tellers | Own 1 bank | 14 million | 232 |
| Scissor-resistant credit cards | Own 5 banks | 70 million | 233 |
| Acid-proof vaults | Own 25 banks | 700 million | 234 |
| Chocolate coins | Own 50 banks | 70 billion | 235 |
| Exponential interest rates | Own 100 banks | 7 trillion | 236 |
| Financial zen | Own 150 banks | 700 trillion | 237 |
| Way of the wallet | Own 200 banks | 700 quadrillion | 298 |
| The stuff rationale | Own 250 banks | 700 quintillion | 311 |
| Edible money | Own 300 banks | 700 sextillion | 432 |
| Grand supercycle | Own 350 banks | 700 septillion | 484 |
| Rules of acquisition | Own 400 banks | 7 nonillion | 510 |
| Altruistic loop | Own 450 banks | 70 decillion | 666 |
| Diminishing tax returns | Own 500 banks | 700 undecillion | 704 |
| Cookie Points | Own 550 banks | 7 tredecillion | 747 |
| The big shortcake | Own 600 banks | 70 quattuordecillion | 844 |

## Building 7: Temple

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Golden idols | Own 1 temple | 200 million | 238 |
| Sacrifices | Own 5 temples | 1 billion | 239 |
| Delicious blessing | Own 25 temples | 10 billion | 240 |
| Sun festival | Own 50 temples | 1 trillion | 241 |
| Enlarged pantheon | Own 100 temples | 100 trillion | 242 |
| Great Baker in the sky | Own 150 temples | 10 quadrillion | 243 |
| Creation myth | Own 200 temples | 10 quintillion | 299 |
| Theocracy | Own 250 temples | 10 sextillion | 312 |
| Sick rap prayers | Own 300 temples | 10 septillion | 433 |
| Psalm-reading | Own 350 temples | 10 octillion | 485 |
| War of the gods | Own 400 temples | 100 nonillion | 511 |
| A novel idea | Own 450 temples | 1 undecillion | 667 |
| Apparitions | Own 500 temples | 10 duodecillion | 705 |
| Negatheism | Own 550 temples | 100 tredecillion | 748 |
| Temple traps | Own 600 temples | 1 quindecillion | 845 |

## Building 8: Wizard Tower

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Pointier hats | Own 1 wizard tower | 3.3 billion | 244 |
| Beardlier beards | Own 5 wizard towers | 16.5 billion | 245 |
| Ancient grimoires | Own 25 wizard towers | 165 billion | 246 |
| Kitchen curses | Own 50 wizard towers | 16.5 trillion | 247 |
| School of sorcery | Own 100 wizard towers | 1.65 quadrillion | 248 |
| Dark formulas | Own 150 wizard towers | 165 quadrillion | 249 |
| Cookiemancy | Own 200 wizard towers | 165 quintillion | 300 |
| Rabbit trick | Own 250 wizard towers | 165 sextillion | 313 |
| Deluxe tailored wands | Own 300 wizard towers | 165 septillion | 434 |
| Immobile spellcasting | Own 350 wizard towers | 165 octillion | 486 |
| Electricity | Own 400 wizard towers | 1.65 decillion | 512 |
| Spelling bees | Own 450 wizard towers | 16.5 undecillion | 668 |
| Wizard basements | Own 500 wizard towers | 165 duodecillion | 706 |
| Magical realism | Own 550 wizard towers | 1.65 quattuordecillion | 749 |
| Polymorphism | Own 600 wizard towers | 16.5 quindecillion | 846 |

## Building 9: Shipment

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Vanilla nebulae | Own 1 shipment | 51 billion | 19 |
| Wormholes | Own 5 shipments | 255 billion | 20 |
| Frequent flyer | Own 25 shipments | 2.55 trillion | 21 |
| Warp drive | Own 50 shipments | 255 trillion | 48 |
| Chocolate monoliths | Own 100 shipments | 25.5 quadrillion | 114 |
| Generation ship | Own 150 shipments | 2.55 quintillion | 196 |
| Dyson sphere | Own 200 shipments | 2.55 sextillion | 301 |
| The final frontier | Own 250 shipments | 2.55 septillion | 314 |
| Autopilot | Own 300 shipments | 2.55 octillion | 435 |
| Restaurants at the end of the universe | Own 350 shipments | 2.55 nonillion | 487 |
| Universal alphabet | Own 400 shipments | 25.5 decillion | 513 |
| Toroid universe | Own 450 shipments | 255 undecillion | 669 |
| Prime directive | Own 500 shipments | 2.55 tredecillion | 707 |
| Cosmic foreground radiation | Own 550 shipments | 25.5 quattuordecillion | 750 |
| At your doorstep in 30 minutes or your money back | Own 600 shipments | 255 quindecillion | 847 |

## Building 10: Alchemy Lab

| Upgrade Name | Unlock Condition | Price | ID |
|--------------|------------------|-------|-----|
| Antimony | Own 1 alchemy lab | 750 billion | 22 |
| Essence of dough | Own 5 alchemy labs | 3.75 trillion | 23 |
| True chocolate | Own 25 alchemy labs | 37.5 trillion | 24 |
| Ambrosia | Own 50 alchemy labs | 3.75 quadrillion | 49 |
| Aqua crustulae | Own 100 alchemy labs | 375 quadrillion | 115 |
| Origin crucible | Own 150 alchemy labs | 37.5 quintillion | 197 |
| Theory of atomic fluidity | Own 200 alchemy labs | 37.5 sextillion | 302 |
| Beige goo | Own 250 alchemy labs | 37.5 septillion | 315 |
| The advent of chemistry | Own 300 alchemy labs | 37.5 octillion | 436 |
| On second thought | Own 350 alchemy labs | 37.5 nonillion | 488 |
| Public betterment | Own 400 alchemy labs | 375 decillion | 514 |
| Hermetic reconciliation | Own 450 alchemy labs | 3.75 duodecillion | 670 |
| Chromatic cycling | Own 500 alchemy labs | 37.5 tredecillion | 708 |
| Arcanized glassware | Own 550 alchemy labs | 375 quattuordecillion | 751 |
| The dose makes the poison | Own 600 alchemy labs | 3.75 sexdecillion | (not shown) |

---

## Summary Notes

- All upgrades follow a pattern where they unlock at specific quantities of the respective building
- Most upgrades double the efficiency of their building type
- Prices increase exponentially as you progress through the upgrade tiers
- Special upgrades like "Thousand fingers" and its multipliers (Million/Billion/Trillion fingers, etc.) have unique mechanics
- Upgrade unlock thresholds: 1, 5, 10, 25, 50, 100, 150, 200, 250, 300, 350, 400, 450, 500, 550, 600 buildings owned

