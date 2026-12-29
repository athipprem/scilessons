/*
  prem_data.js - Single source of truth for Prem's SCIENCE Coach (Luikishi)
  Edit ONLY this file; index.html and the Dashboard both read from it.
  After each unit test: update lastUnit + currentUnit; push scores[]; prepend unitLog[]; adjust skills[]/radar*.
*/
var PREM_DATA = {
  // Meta
  updated:        '29 Dec 2026',
  coachStartDate: '2026-06-28',
  asmopssDate:    '2026-08-09',
  coach:          'Luikishi',
  subject:        'Science',
  goal:           'GOLD medal - ASMOPSS 2027 Science (2026 OFFICIAL result: BRONZE medal, 60/100, T-score 62.43, 87.85th percentile, national rank 404/3,722 - announced 16 Sep 2026)',
  goalShort:      'Gold',

    currentUnit: { n:72, topic:'Physics: ASMOPSS unit 4: Light', status:'&#127381; Ready (29 Dec 2026), from `BUILD_PLAN_SCI_U72_Light.md`, in the classic lesson style: Lesson 1 When Light Hits Things, Lesson 2 Shadows and a Race, then a 20-question test (pass 16) plus one written question scored on its own. No warm-up. Deciding item: Q10. Best on three days: Lesson 1, Lesson 2, test.' },

  lastUnit: {
    n:71, score:16, outOf:20, pct:80, passBar:16, delta:0, prevScore:16, passed:true, minutesSpent:12.9, minutesUnit:71, minutesNote:'one sitting', firstPassScore:14,
    patternLabel: 'Unit 71 result - graphs and data (ASMOPSS unit 3)',
    patternInsight: '<strong>16/20 (80%), PASS</strong> (exactly on the bar), written Q21 1/2 (provisional). Section A 2/2, B 6/6, C 8/12. Sat Tue 29 Dec, straight after the lessons, alone, no notes (self-reported). First clicks 14 right.',
    analysisLabel: 'Misses: Q9, Q13, Q14, Q17',
    analysisInsight: '<strong>Facts only:</strong> Q9 why time goes along the bottom, Q13 sugar and salt dissolving graph, Q14 shape of the lift line, Q17 bean plant on day 100 (chose 200 cm). Deciding Q10 correct. Full record: `Memory Backup\\TEST_RECORD_SCI_U071.md`.',
    qSummary: '<strong>16 / 20 - PASS.</strong> Full record: `Memory Backup\\TEST_RECORD_SCI_U071.md`.',
    qBreakdown: []
  },

  skills: [
    { name: 'Biology',                  c: 91, t: 85, ev:'U4 Microorganisms 15/15 PERFECT + U8 Photosynthesis 20/20 PERFECT + U11 Human Body Systems 20/20 PERFECT + U14 Cells 19/20 (95%) + U17 Ecosystems 17/20 (85%) - closed G4 Q40, the U1 Q13 gas-exchange thread, and Competition Q24/Q7/Q14/Q32 (Q31 substantially closed) + U20 Gap-Closure Checkpoint 16/20 (80%) - upgraded germination-light to a confirmed recurring gap + Milestone Test 2 36/40 (95%) - three of the four misses were Biology, all isolated single-fact recall slips + U22 Nutrition, Vitamins &amp; a Balanced Diet 15/20 (75%, FAIL) - the third program fail; a precise symptom-to-nutrient reverse-reasoning gap found + U25 Seeds, Plant Reproduction &amp; Dispersal 14/20 (70%, FAIL) - the stamen/pistil confusion CONFIRMED across two formats, the Iron/oxygen fact failed a THIRD consecutive attempt + U26&#39;s two embedded Biology re-test questions (within the Physics test): BOTH gaps CLOSED on the escalated first attempt - Iron (Q9, a delivery-truck-analogy Quick Fix, 4th framing) and stamen/pistil (Q10, a sorting-mini-game Quick Fix, 3rd framing) both answered correctly, confirming the escalation-to-a-different-teaching-device strategy worked for both of these long-running gaps + Milestone Test 3 34/40 (90%): the anther-vs-ovary confusion REGRESSED (Q10) after being closed by U30, germination-light reactivated at bare recall (Q9) despite a correct critique-level answer later in the same test, but the anther-vs-stigma applied check (Q32) held - directly targeted by U31&#39;s Quick Fix and new Classification/Digestion content + U31 Classification &amp; Digestion 16/20 (80%, PASS): the anther-vs-ovary Quick Fix FAILED both dedicated confirming reps identically (Q8, Q16) - a THIRD consecutive miss on this fact across M2&#8594;M3&#8594;U31, now escalated to a genuinely different teaching device (3-way JOB-sort mini-game) in U32; germination-light fully RESOLVED (Q4, Q17); two new gaps found (Q15 analogy-transfer, Q19 fair-test variable confusion) - independently reinforced by an ASMOPSS 2024 G4 Set B retake (1 Aug 2026) missing the identical anther/stigma diagram swap a month apart (Q32) + U44 Cells &amp; Cell Division (school-aligned) 18/20 (90%, PASS): the program&#39;s first Biology unit built under the 2/6/12 tier reweighting; Section A and B both perfect, both misses (Q12, Q17) traced to ONE shared confusion - mistaking total cell quantity/body size for the active division rate/purpose happening right now - rather than two unrelated gaps, enabling a single targeted fresh-scene confirming rep in U45 rather than two + U45 Reproduction in Animals (school-aligned) 20/20 (100%, PERFECT) - the program&#39;s SIXTH perfect score and the first inside the school-aligned block; every cross-topic Applied question held clean on genuinely new content (sexual reproduction, internal/external fertilisation, three metamorphosis types), Trap-Recognition Drill #9 held, and both deliberately-harder redesigned Applied items held; the U44 quantity-vs-rate confusion showed no sign of recurrence though remains only incidentally rather than fully graded-confirmed closed + U46 Reproduction in Plants (school-aligned) 16/20 (80%, PASS, right at the bar) - three of four misses (Q4, Q9, Q19) trace to ONE coherent first-exposure gap: distinguishing seeds (sexual, genetically different) from spores and other plant parts (both asexual, genetically identical), the unit&#39;s two brand-new reproduction methods; the fourth miss (Q1, anther/stigma recall) is an isolated fast-read slip, not a regression of the long-closed anther-vs-ovary confusion; escalated to an interactive sorting Quick Fix in U48 + U48 Cell Organisation &amp; the Microscope (school-aligned) 16/20 (80%, PASS, right at the bar), the FIRST unit built under the new both-lessons-beyond-class format: TWO findings, not four misses - a one-rung-too-high ORGANISATION-LADDER PLACEMENT pattern across three structures and framings (Q3, Q12, Q13 - naming the system a structure serves instead of the structure itself; ladder ORDER itself is intact), and UNLABELLED ABSOLUTE-WORDED DISTRACTORS catching him outside a drilled framing (Q13, Q18) even though the labelled Trap-Recognition Drill #11 held - the same shape as ASMOPSS 2026&#39;s single biggest miss cluster; U44&#39;s quantity-vs-rate pattern confirmed CLOSED (Q9 held). U49 (Chapter 2 &sect;B, Plant Cell) carries a Quick Fix targeting ladder placement and a &ge;4-item absolute-distractor quota targeting the second finding. The microscope/instrument skill itself (magnification arithmetic, field-of-view trade-off, why specimens are stained) landed clean - every dedicated microscope question in U48 was answered correctly + U49 Inside the Plant Cell (school-aligned) 12/20 (60%, FAIL, the school-aligned block&#39;s lowest score): an INVERTED tier profile - Applied 67% beat Intermediate and Basic at 50% each. Osmosis is fully CLOSED (every scenario held, including the hardest item, water moving OUT of root cells in salted soil). The organisation-ladder-placement gap first found in U48 is NOT closed - both of this unit&#39;s dedicated Quick Fix items (forward AND reverse) were missed, and Prem told Lui directly why: he could not build the whole picture from labelled boxes in a row, a REPRESENTATION failure rather than a content failure, since ladder ORDER has held since U48. Six of eight misses were a word or a rung he did not own, not a reasoning gap. U50 (a consolidation unit, inserted ahead of the Animal Cell unit) re-teaches the ladder as one interactive plant he manipulates rather than text in boxes - the first attempt at teaching it visually. + U50 The Water Journey (consolidation) 18/20 (90%, PASS) - the organisation ladder CLOSED (all five ladder items correct incl. the off-plant heart item), plant cell structure and osmosis held; the two misses were words barely taught (cellulose, chloroplast)' },
    { name: 'Chemistry / Matter',       c: 91, t: 85, ev:'U5 States/Materials 13/15 (87%) + U9 Reactions 18/20 (90%) + U12 Materials Origins &amp; Classification 19/20 (95%) + U15 Density &amp; Buoyancy 18/20 (90%) - closed G4 Q2, Q17, and Competition Q29/Q19 + U20 Gap-Closure Checkpoint 16/20 (80%) + Milestone Test 2 36/40 (95%) - a clean run with ZERO Chemistry-related misses; every density/materials-adjacent Section B/C question was answered correctly + U24 Density, Buoyancy &amp; Thermal Expansion 19/20 (95%) - CONFIRMS Competition C2&#39;s Q27 (density calculation) and Q30 (buoyancy vs temperature) both closed; the one miss (Q16, heated balloon) reads as a framing-specific slip since the identical logic was answered correctly twice elsewhere in the same test + U40 Mixtures, Solutions &amp; Separating Materials 14/20 (70%, FAIL) - a new sieve-vs-filter vocabulary swap drove 3 of 6 misses, sitting between an abstract-trap-recognition success (Q9) and a concrete-decision miss (Q7) on the same fact, plus an explain-succeeds/critique-fails split (Q16 vs Q18); Applied tier was actually the strongest section at 90%, so the gap is narrow and vocabulary-specific rather than broad; dedicated fresh-scene coverage folded into Milestone Test 4 + Milestone Test 4 36/40 (91%, PASS) - the sieve/filter/evaporate multi-step critique (Q34) was missed AGAIN despite dedicated fresh-scene coverage, now a CONFIRMED 2-instance pattern (U40 Q18, M4 Q34) both on the multi-step-critique format specifically; escalated in Unit 41 to a brand-new click-based &quot;Find the Flaw&quot; device rather than another MCQ + U41 Acids, Bases &amp; Chemical vs Physical Change 15/20 (75%, FAIL) - a fresh, brand-new-topic gap: acid/base IDENTITY confusion (not sieve/filter/evaporate, which actually IMPROVED) drove 3 of 5 misses across litmus-reading and everyday-substance-classification questions; a milder new overgeneralization trap also surfaced on the evaporation-recovery fact, and an isolated litmus-strength trap-recognition miss; folded into Unit 42&#39;s opening Quick Fix as two fresh-scene confirming reps' },
    { name: 'Physics',                  c: 95, t: 85, ev:'U3 Magnetism &amp; Heat 15/15 PERFECT + U6 Circuits 14/15 (93%) + U10 Forces 19/20 (95%) + U13 Light 14/20 (70%, FAIL, later fully closed) + U16 Sound 17/20 (85%) + U18 Energy Transformations 15/20 (75%, FAIL) + U19 Water Cycle 17/20 (85%, PASS, PE/KE swap CONFIRMED CLOSED) + U20 Gap-Closure Checkpoint 16/20 (80%) - Competition Q30 (tides) CONFIRMED CLOSED + Milestone Test 2 36/40 (95%) + U21 Falling Objects, Gravity &amp; Air Resistance 20/20 (100%) PERFECT - CONFIRMS the Competition C2 gravity gap closed on the first attempt + U23 Static Electricity &amp; Electric Charges 16/20 (80%, PASS) - CONFIRMS Competition C2&#39;s Q17b (electrostatic induction) closed across four question framings + U26 Speed, Distance &amp; Time 19/20 (95%, PASS) - Section C (applied reasoning) went a PERFECT 10/10 on a brand-new topic, confirming clean transfer; one isolated bare-formula-recall slip (Q3, Time formula numerator/denominator swap) did not carry into either applied time-calculation question later in the same test + Milestone Test 3 34/40 (90%): two previously-solid facts cracked for the first time under fresh framings - air resistance/gravity (Q2, perfect since U21) and electrostatic induction (Q19, closed across four U23 framings) - plus Speed/Distance formula bare-recall inversions (Q11/Q25) despite correct applied use elsewhere in the same test; force-for-distance (Q15) held as an encouraging confirming rep + U34 Electricity, Magnetism &amp; Forces Recap 17/20 (85%, PASS): both carried-forward ASMOPSS 2024 retake watch-items (magnet-vs-magnetic-material, 3-magnet chain reading) landed as PARTIAL closures at 2/3 each - the magnet-material distinction held except on a &quot;what does this tell us&quot; reverse-inference format (Q6), and the chain method held except on the multi-step derivation (Q11); an isolated conductor/insulator slip (Q2) also surfaced + U39 Gravity, Forces &amp; Working-Memory Stress Test 19/20 (95%, PASS) - directly re-tested two real ASMOPSS 2026 findings under harder conditions and BOTH held clean: the gravity equal-fall-rate rule (Q1, Q14) and the magnet-chain-with-a-flip skill (Q13), both confirming exam-day rushing rather than a genuine content gap; the one miss (Q17) was a brand-new 3-object air-resistance ranking format, never asked before, cracking on first exposure while every 2-object version in the same test held correct + Milestone Test 4 36/40 (91%, PASS) - the U39 3-object air-resistance ranking rep (Q30) held CLOSED this time, but an isolated new slip surfaced on Unit 32&#39;s heat-transfer-by-radiation-across-a-vacuum fact (Q4), with no other Unit 32 items nearby to corroborate a broader pattern + U42 Circuits Deep Dive: Series vs Parallel 20/20 (100%, PERFECT) - the program&#39;s sixth perfect score; every genuine cross-topic synthesis question held (energy chain, conductor/insulator, fair-test design) and the deliberately-contrasting switch-placement pair (switch before vs after a branch split) both correct on brand-new content with no prior teaching to lean on' },
    { name: 'Earth &amp; Space',            c: 92, t: 85, ev:'U7 Astronomy 15/15 PERFECT - closed G4 Q32 (final baseline miss); jumped from 50% (untested) to above target in one unit. Untested in M2 (U11-U19 scope); Competition C2 surfaced two new Earth &amp; Space extension gaps (heliocentric/geocentric Venus phases, hemisphere-reversed seasons) slated for U27/U28 + U27 Models of the Solar System 20/20 (100%) PERFECT - CONFIRMS Competition C2&#39;s Q23 gap (heliocentric vs geocentric, Venus&#39;s phases) CLOSED on the first attempt, zero misses across all three sections + U28 Earth&#39;s Tilt &amp; the Seasons 16/20 (80%, PASS right at the bar) - Competition C2&#39;s Q25 gap (hemisphere-reversed seasons) is only PARTIALLY closed: the reversal rule holds when the season word is given directly or reasoned about abstractly, but breaks down when Prem must first derive one hemisphere&#39;s season himself before flipping it (Q6, Q10); a related distance-myth-bust gap also surfaced (Q9, Q18) - both directly targeted by U29&#39;s opening Quick Fix + U43 The Solar System, school-aligned 19/20 (95%, PASS) - the FIRST unit of the new 7-unit school-aligned block; both newly-added Applied-tier synthesis questions (life-support conditions, satellite-outage cross-topic) held correct; the one miss (Q10, satellite solar-panel tracking) was an isolated absolute-claim trap, not a broader gap + U47 Solar System Extension 19/20 (95%, PASS) - a Chapter-1 broadening unit (eclipses, Earth&#39;s shield, dwarf planets, comet/meteor classification, real space missions); near-clean sweep, every vocabulary/classification/cross-topic question held plus both absolute-claim traps; the one miss (n14) landed on the unit&#39;s hardest, most abstract new idea - orbital-mechanics reasoning (a balanced orbit vs. a path merely bent by gravity) - a first-exposure gap, not a pattern, folded into U50 as a spaced-retention item' },
    { name: 'Scientific Investigation', c: 95, t: 85, ev:'Section C 80% (U1), 100% (U2-U8), 90% (U9), 100% (U10), 100% (Milestone 1, 8/8), 100% (U11-U12), 60% (U13), 100% (U14), 90% (U15), 80% (U16-U20) + Milestone Test 2: Section C 8/8 (100%) - a PERFECT run + U21: Section C 10/10 (100%) PERFECT + U22: Section C 8/10 (80%) - a new, first-exposure gap surfaced: interpreting a fair test that shows NO difference as still a valid result + U23: Section C 8/10 (80%) - the null-result fair-test gap did NOT close despite direct remediation, escalated to U24 + U24: Section C 9/10 (90%) - the null-result fair-test gap is finally RESOLVED after escalating to a coin-flip fairness analogy + U25: Section C 7/10 (70%) - a step down, though the misses trace back to confirmed content gaps rather than a fresh reasoning weakness + U26: Section C 10/10 (100%) PERFECT - a full recovery, including two fresh fair-test-design questions applied to a brand-new topic, both answered correctly + U27: Section C 10/10 (100%) PERFECT - the model-testing logic (choosing between two equally-fitting ideas via a new prediction) transferred cleanly to a brand-new topic with zero misses + Milestone Test 3: Section C 8/8 (100%) PERFECT - the SECOND consecutive milestone test with a perfect applied section, now a well-established strength under exam pressure + U31: Section C 7/10 (70%) - a step back, with two of the three misses (Q8, Q16) tracing to the persistent anther-vs-ovary content gap rather than a fresh reasoning weakness, plus one genuinely new analogy-transfer miss (Q15) + Milestone Test 4: Section A 13/16 (81%) - a new gap surfaced here, not in Section C: bare-definitional recall of Unit 36&#39;s control-group and anomaly vocabulary (Q9, Q10) was missed even though Unit 36&#39;s OTHER signature skills (conductor/insulator, two-clue reverse-factor) held correct elsewhere in the same test, isolating the miss to bare terminology decay specifically rather than a fair-test reasoning regression' },
    { name: 'Applied Reasoning',        c: 95, t: 85, ev:'U1 80%, U2-U8 100%, U9 90%, U10 100%, Milestone 1 100% (8/8), U11-U12 100%, U13 60%, U14 100%, U15 90%, U16-U20 80% + Milestone Test 2: Section B 16/16 AND Section C 8/8 - all 32 applied/reasoning-heavy questions correct + U21: Section B 6/6 AND Section C 10/10 - all 16 correct on a fresh Physics topic + U22: Section B 4/6 AND Section C 8/10 - 12/16, the weakest applied-reasoning result since U13, directly targeted by U23 + U23: Section B 5/6 AND Section C 8/10 - 13/16 (81%), a partial recovery + U24: Section B 6/6 AND Section C 9/10 - 15/16 (94%), the best applied-reasoning result since U21&#39;s perfect run + U25: Section B 4/6 AND Section C 7/10 - 11/16 (69%), the weakest since U22, driven by confirmed content gaps rather than a reasoning-process weakness + U26: Section B 6/6 AND Section C 10/10 - a PERFECT 16/16 (100%), the best applied-reasoning result of the entire program on a brand-new topic + U27: Section B 6/6 AND Section C 10/10 - ANOTHER perfect 16/16 (100%), matching U26 as the program&#39;s best applied-reasoning result, confirming this is now a consistent strength rather than a one-off + U28: Section B 3/6 AND Section C 9/10 - 12/16 (75%), ending the two-unit perfect streak; the Section B dip traces entirely to the two precise, narrow gaps (derive-then-flip, distance-absolutism) rather than a broader reasoning regression, since Section C held at 90% + Milestone Test 3: Section B 14/16 AND Section C 8/8 - 22/24 (92%), a strong result under full 40Q exam pressure, with Section C holding perfect for the second straight milestone + U31: Section B 5/6 AND Section C 7/10 - 12/16 (75%), the dip driven mainly by the recurring anther-vs-ovary content gap rather than a broader reasoning regression' }
  ],
  radarCurrent:  [88, 91, 95, 93, 95, 95],
  radarTarget:   [85, 85, 85, 85, 85, 85],
  radarBaseline: [53, 55, 63, 50, 45, 60],

  outOf: 15,
  scores: [
    { unit:1, topic:'Biology: Plants', score:14, outOf:15, pct:93, passBar:12, date:'2026-07-02' },
    { unit:2, topic:'Chemistry/Matter: What Is Matter?', score:15, outOf:15, pct:100, passBar:12, date:'2026-07-02' },
    { unit:3, topic:'Physics: Magnetism &amp; Heat', score:15, outOf:15, pct:100, passBar:12, date:'2026-07-02' },
    { unit:4, topic:'Biology: Microorganisms', score:15, outOf:15, pct:100, passBar:12, date:'2026-07-03' },
    { unit:5, topic:'Chemistry: States of Matter &amp; Materials', score:13, outOf:15, pct:87, passBar:12, date:'2026-07-04' },
    { unit:6, topic:'Physics: Electricity &amp; Circuits', score:14, outOf:15, pct:93, passBar:12, date:'2026-07-04' },
    { unit:7, topic:'Earth &amp; Space: Astronomy', score:15, outOf:15, pct:100, passBar:12, date:'2026-07-05' },
    { unit:8, topic:'Biology: Photosynthesis', score:20, outOf:20, pct:100, passBar:16, date:'2026-07-05' },
    { unit:9, topic:'Chemistry: Reactions', score:18, outOf:20, pct:90, passBar:16, date:'2026-07-05' },
    { unit:10, topic:'Physics: Forces', score:19, outOf:20, pct:95, passBar:16, date:'2026-07-06' },
    { unit:'M1', topic:'Milestone Test 1 - All Units (U1-U10)', score:39, outOf:40, marks:98.75, marksOutOf:100, pct:99, passBar:32, date:'2026-07-07' },
    { unit:11, topic:'Biology: Human Body Systems', score:20, outOf:20, pct:100, passBar:16, date:'2026-07-09' },
    { unit:12, topic:'Chemistry: Materials - Origins &amp; Classification', score:19, outOf:20, pct:95, passBar:16, date:'2026-07-09' },
    { unit:13, topic:'Physics: Light', score:14, outOf:20, pct:70, passBar:16, date:'2026-07-10' },
    { unit:14, topic:'Biology: Cells', score:19, outOf:20, pct:95, passBar:16, date:'2026-07-11' },
    { unit:15, topic:'Chemistry: Density &amp; Buoyancy', score:18, outOf:20, pct:90, passBar:16, date:'2026-07-12' },
    { unit:16, topic:'Physics: Sound', score:17, outOf:20, pct:85, passBar:16, date:'2026-07-13' },
    { unit:17, topic:'Biology: Ecosystems', score:17, outOf:20, pct:85, passBar:16, date:'2026-07-14' },
    { unit:18, topic:'Physics: Energy Transformations', score:15, outOf:20, pct:75, passBar:16, date:'2026-07-15' },
    { unit:19, topic:'Physics: Water Cycle', score:17, outOf:20, pct:85, passBar:16, date:'2026-07-15' },
    { unit:20, topic:'Gap-Closure Checkpoint', score:16, outOf:20, pct:80, passBar:16, date:'2026-07-16' },
    { unit:'M2', topic:'Milestone Test 2 - All Units (U11-U20)', score:36, outOf:40, marks:95, marksOutOf:100, pct:95, passBar:32, date:'2026-07-17' },
    { unit:21, topic:'Physics: Falling Objects, Gravity &amp; Air Resistance', score:20, outOf:20, pct:100, passBar:16, date:'2026-07-18' },
    { unit:22, topic:'Biology: Nutrition, Vitamins &amp; a Balanced Diet', score:15, outOf:20, pct:75, passBar:16, date:'2026-07-19' },
    { unit:23, topic:'Physics: Static Electricity &amp; Electric Charges', score:16, outOf:20, pct:80, passBar:16, date:'2026-07-20' },
    { unit:24, topic:'Chemistry: Density, Buoyancy &amp; Thermal Expansion', score:19, outOf:20, pct:95, passBar:16, date:'2026-07-21' },
    { unit:25, topic:'Biology: Seeds, Plant Reproduction &amp; Dispersal', score:14, outOf:20, pct:70, passBar:16, date:'2026-07-21' },
    { unit:26, topic:'Physics: Speed, Distance &amp; Time', score:19, outOf:20, pct:95, passBar:16, date:'2026-07-22' },
    { unit:27, topic:'Earth &amp; Space: Models of the Solar System', score:20, outOf:20, pct:100, passBar:16, date:'2026-07-23' },
    { unit:28, topic:'Earth &amp; Space: Earth&#39;s Tilt &amp; the Seasons', score:16, outOf:20, pct:80, passBar:16, date:'2026-07-23' },
    { unit:29, topic:'Physics: Energy, Forces &amp; Simple Machines', score:18, outOf:20, pct:90, passBar:16, date:'2026-07-24' },
    { unit:30, topic:'Gap-Closure Checkpoint', score:18, outOf:20, pct:90, passBar:16, date:'2026-07-27' },
    { unit:'M3', topic:'Milestone Test 3 - All Units (U21-U30)', score:34, outOf:40, marks:90, marksOutOf:100, pct:90, passBar:32, date:'2026-07-30' },
    { unit:31, topic:'Biology: Classification &amp; Digestion', score:16, outOf:20, pct:80, passBar:16, date:'2026-07-31' },
    { unit:32, topic:'Physics: Heat, Temperature &amp; Materials', score:18, outOf:20, pct:90, passBar:16, date:'2026-08-02' },
    { unit:33, topic:'Biology: Plant Structures &amp; Adaptation', score:20, outOf:20, pct:100, passBar:16, date:'2026-08-03' },
    { unit:34, topic:'Physics: Electricity, Magnetism &amp; Forces Recap', score:17, outOf:20, pct:85, passBar:16, date:'2026-08-06' },
    { unit:35, topic:'Final Gap-Closure Checkpoint', score:17, outOf:20, pct:85, passBar:16, date:'2026-08-07' },
    { unit:'MK1', topic:'Mock Test 1 - Full Syllabus Practice', score:31, outOf:40, marks:77.5, marksOutOf:100, pct:78, passBar:32, date:'2026-08-07' },
    { unit:36, topic:'Scientific Investigation Skills: Multi-Group Fair Tests, Data Trends &amp; Conductors', score:20, outOf:20, pct:100, passBar:16, date:'2026-08-08' },
    { unit:37, topic:'Chemistry: Combustion, Burning &amp; Fire Safety', score:17, outOf:20, pct:85, passBar:16, date:'2026-08-13' },
    { unit:38, topic:'Biology: Plant Reproduction Outcomes &mdash; Fruit vs Seed', score:19, outOf:20, pct:95, passBar:16, date:'2026-08-14' },
    { unit:39, topic:'Physics: Gravity, Forces &amp; Working-Memory Stress Test', score:19, outOf:20, pct:95, passBar:16, date:'2026-08-15' },
    { unit:40, topic:'Chemistry: Mixtures, Solutions &amp; Separating Materials', score:14, outOf:20, pct:70, passBar:16, date:'2026-08-16' },
    { unit:'M4', topic:'Milestone Test 4 - All Units (U31-U40)', score:36, outOf:40, marks:91.25, marksOutOf:100, pct:91, passBar:32, date:'2026-08-17' },
    { unit:41, topic:'Chemistry: Acids, Bases &amp; Chemical vs Physical Change', score:15, outOf:20, pct:75, passBar:16, date:'2026-08-21' },
    { unit:42, topic:'Physics: Circuits Deep Dive &mdash; Series vs Parallel', score:20, outOf:20, pct:100, passBar:16, date:'2026-08-28' },
    { unit:43, topic:'Earth &amp; Space: The Solar System (school-aligned)', score:19, outOf:20, pct:95, passBar:16, date:'2026-08-30' },
    { unit:44, topic:'Biology: Cells &amp; Cell Division (school-aligned)', score:18, outOf:20, pct:90, passBar:16, date:'2026-09-03' },
    { unit:45, topic:'Biology: Reproduction in Animals (school-aligned)', score:20, outOf:20, pct:100, passBar:16, date:'2026-09-04' },
    { unit:47, topic:'Earth &amp; Space: Solar System Extension', score:19, outOf:20, pct:95, passBar:16, date:'2026-09-07' },
    { unit:46, topic:'Biology: Reproduction in Plants (school-aligned)', score:16, outOf:20, pct:80, passBar:16, date:'2026-09-10' },
    { unit:48, topic:'Biology: Cell Organisation &amp; the Microscope (school-aligned)', score:16, outOf:20, pct:80, passBar:16, date:'2026-09-11' },
    { unit:49, topic:'Biology: Inside the Plant Cell &mdash; What the Parts Are Made Of, and Osmosis (school-aligned)', score:12, outOf:20, pct:60, passBar:16, date:'2026-09-18' },
    { unit:50, topic:'Biology: The Water Journey &mdash; Levels of Life &amp; the Words That Name Them (consolidation, school-aligned)', score:18, outOf:20, pct:90, passBar:16, date:'2026-10-12' },
    { unit:51, topic:'Biology: Inside the Animal Cell &mdash; Two Solutions to One Problem, and Reading Real Cells (school-aligned, beyond-class)', score:15, outOf:20, pct:75, passBar:16, date:'2026-10-13' },
    { unit:52, topic:'Biology: What Gets Copied &mdash; Chromosomes, the Cell Cycle &amp; From Microscope to Genes (school-aligned, beyond-class)', score:13, outOf:20, pct:65, passBar:16, date:'2026-10-14' },
    { unit:53, topic:'Biology: The Life of a Cell &mdash; the Loop, Budding, Growing Points &amp; Fast vs Many (consolidation, inserted)', score:17, outOf:20, pct:85, passBar:16, date:'2026-10-15' },
    { unit:'M5', topic:'Milestone Test 5 - Units 41-53', score:33, outOf:40, marks:80, marksOutOf:100, pct:80, passBar:32, firstPassMarks:71.25, minutes:13.4, date:'2026-10-16' },
    { unit:54, topic:'Biology: Chapter 2 Cells &mdash; school-format mock (inserted, school-test prep)', score:46, outOf:50, pct:92, passBar:40, date:'2026-10-18', note:'first sitting (Lui); the saved file is a 2nd sitting, 43/50' },
    { unit:55, topic:'Biology: Chapter 3 &sect;A &mdash; Why Do Living Things Reproduce? (school-aligned, beyond-class)', score:15, outOf:20, pct:75, passBar:16, date:'2026-10-23', firstPassScore:11, minutesSpent:8.4, part2:'1/4' },
    { unit:56, topic:'Biology: Chapter 3 &sect;B &mdash; Why Two Parents? Variation, Plantlets vs Seeds, and the Land Problem (school-aligned, beyond-class)', score:17, outOf:20, pct:85, passBar:16, date:'2026-10-24', firstPassScore:17, minutesSpent:7.0, part2:'0/4' },
    { unit:57, topic:'Biology: Chapter 3 &sect;C &mdash; Heredity: Recipe Cards, Strong and Hidden Traits (school-aligned, beyond-class)', score:17, outOf:20, pct:85, passBar:16, date:'2026-10-25', firstPassScore:15, minutesSpent:6.6, part2:'1/4' },
    { unit:58, topic:'Biology: Chapter 3 Wrap-up &mdash; Reproduction in Animals, the Whole Chapter (Book + ASMOPSS)', score:17, outOf:20, pct:85, passBar:16, date:'2026-10-28', firstPassScore:17, minutesSpent:7.8, part2:'1/4' },
    { unit:59, topic:'Biology: Chapter 3 Extension I &mdash; Strategies for Survival (animal groups, one parent or two, saving a kind; ASMOPSS)', score:19, outOf:20, pct:95, passBar:16, date:'2026-11-05', firstPassScore:19, minutesSpent:6.6 },
    { unit:60, topic:'Biology: Chapter 3 school-format mock (Part A + B /50; Part C ASMOPSS 8/12 separate)', score:47, outOf:50, pct:94, passBar:40, date:'2026-11-08', firstPassScore:43, minutesSpent:6.6, partC:'8/12' },
    { unit:61, topic:'Biology: Chapter 3 school-test prep II, Mock B, the night before (Part A + B /50)', score:45, outOf:50, pct:90, passBar:40, date:'2026-11-09', firstPassScore:39, minutesSpent:5.3 },
    { unit:'M6', topic:'Milestone Test 6 - Units 54-61', score:36, outOf:40, marks:90, marksOutOf:100, pct:90, passBar:32, firstPassMarks:82.5, minutes:9.3, date:'2026-11-13' },
    { unit:62, topic:'Biology: Chapter 4 &sect;A &mdash; Inside a Flower (Pollination and Fertilisation)', score:17, outOf:20, pct:85, passBar:16, date:'2026-11-15', firstPassScore:12, minutesSpent:7.7, part2:'1/2' },
    { unit:63, topic:'Biology: Chapter 4 &sect;A &mdash; The Seed\'s Journey (Dispersal and Germination)', score:18, outOf:20, pct:90, passBar:16, date:'2026-11-20', firstPassScore:11, minutesSpent:5.7, part2:'0/2' },
    { unit:64, topic:'Biology: Chapter 4 &sect;B&ndash;&sect;D &mdash; Plants\' Other Tricks (Spores, Suckers, Stems and Leaves)', score:14, outOf:20, pct:70, passBar:16, date:'2026-11-22', firstPassScore:11, minutesSpent:6.9, part2:'1/2' },
    { unit:65, topic:'Biology: Chapter 4 school-format mock (Ready for the School Test)', score:34, outOf:50, pct:68, passBar:40, date:'2026-11-23', firstPassScore:34, minutesSpent:10.6, partC:'12/12', part2:'Q21 1/2, Q22 0/2 (marker, provisional; inside the 50)' },
    { unit:66, topic:'Biology: Chapter 4 school-format Mock B (re-sit: the first finish was not saved)', score:36.5, outOf:50, pct:73, passBar:40, date:'2026-11-25', firstPassScore:34.5, minutesSpent:3.6, part2:'Q21 0/2, Q22 2/2 (marker, provisional; inside the 50)' },
    { unit:67, topic:'Biology: Chapter 4 Memory Tricks check (the last fix before the school test)', score:32.5, outOf:40, pct:81, passBar:32, date:'2026-11-28', firstPassScore:30.5, minutesSpent:21.9, part2:'Q19 1/2, Q20 1/2 (marker, provisional; inside the 40; hand marks Q19 1/2, Q20 2/2 give 33.5/40)' },
    { unit:68, topic:'Biology: Chapter 4 school-format Mock C (the last paper before the school test)', score:46, outOf:50, pct:92, passBar:40, date:'2026-11-29', firstPassScore:46, minutesSpent:7.1, part2:'Q21 and Q22 provisional keyword marks (inside the 50)' },
    { unit:'M7', topic:'Milestone Test 7 - Chapters 2-4 and the toolbox', score:35, outOf:40, marks:90, marksOutOf:100, pct:90, passBar:32, firstPassMarks:72.5, minutes:10.0, date:'2026-12-03' },
    { unit:'AD1', topic:'ASMOPSS Diagnostic 1 - practice paper, no pass mark', score:33, outOf:40, marks:78.75, marksOutOf:100, pct:79, passBar:0, firstPassMarks:53.75, minutes:13.6, date:'2026-12-06' },
    { unit:69, topic:'Physics: ASMOPSS unit 1 - Magnets and compasses', score:17, outOf:20, pct:85, passBar:16, date:'2026-12-23', firstPassScore:16, minutesSpent:10.6, part2:'Q21 2/2 (marker, provisional; scored separately)' },
    { unit:70, topic:'Physics: ASMOPSS unit 2 - Sound and pitch', score:16, outOf:20, pct:80, passBar:16, date:'2026-12-24', firstPassScore:14, minutesSpent:8.7, part2:'Q21 0/2 (marker, provisional; scored separately)' },
    { unit:71, topic:'Physics: ASMOPSS unit 3 - Graphs and data', score:16, outOf:20, pct:80, passBar:16, date:'2026-12-29', firstPassScore:14, minutesSpent:12.9, part2:'Q21 1/2 (marker, provisional)' },
  ],
  baseline: { label:'2025 G4 paper', score:28, outOf:40, marks:72.5, marksOutOf:100, pct:72.5,
              g3:{ label:'2025 G3 (official)', marks:55.5, marksOutOf:100, pct:55.5, percentile:88.66 } },

  unitLog: [
    {
      n: 71, badge: 'linear-gradient(135deg,#2b3f66,#8a1c1c)',
      title: 'Physics: ASMOPSS unit 3 &mdash; Graphs and data',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 14/20', c:'tgreen' },
        { t:'12.9 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U71_Graphs.md` v2.1. <strong>Taken Tue 29 Dec 2026: 16/20 (80%), PASS</strong>, written Q21 1/2 (provisional). Missed Q9, Q13, Q14, Q17. Record: `Memory Backup\\TEST_RECORD_SCI_U071.md`.',
      status: 'done'
    },
    {
      n: 70, badge: 'linear-gradient(135deg,#43185a,#8a1c1c)',
      title: 'Physics: ASMOPSS unit 2 &mdash; Sound and pitch',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 14/20', c:'tgreen' },
        { t:'8.7 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U70_Sound.md` v1.0. <strong>Taken Thu 24 Dec 2026: 16/20 (80%), PASS</strong>, written Q21 0/2 (provisional). Missed Q5, Q9, Q14, Q16. Record: `Memory Backup\\TEST_RECORD_SCI_U070.md`.',
      status: 'done'
    },
    {
      n: 69, badge: 'linear-gradient(135deg,#14305c,#8a1c1c)',
      title: 'Physics: ASMOPSS unit 1 &mdash; Magnets and compasses',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 16/20', c:'tgreen' },
        { t:'10.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U69_Magnets.md` v1.0. <strong>Taken Wed 23 Dec 2026: 17/20 (85%), PASS</strong>, written Q21 2/2 (provisional). Missed Q7, Q14, Q20. Record: `Memory Backup\\TEST_RECORD_SCI_U069.md`.',
      status: 'done'
    },
    {
      n: 'AD1', badge: 'linear-gradient(135deg,#8a1c1c,#14305c)',
      title: 'ASMOPSS Diagnostic 1 &mdash; a practice paper in the real ASMOPSS format',
      tags: [
        { t:'78.75/100 (33/40), no pass mark', s:'background:#e8eef9;color:#14305c;font-weight:700' },
        { t:'First click 53.75 &rarr; final 78.75', c:'tgreen' },
        { t:'13.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_AD1_ASMOPSSDiagnostic.md` v1.0. <strong>Taken Sun 6 Dec 2026: 78.75/100 (33/40), no pass mark.</strong> A 15/16, B 12/16, C 6/8. Missed Q7, Q19, Q24, Q31, Q32, Q36, Q40. Deciding Q33 right. Record: `Memory Backup\\TEST_RECORD_SCI_AD1.md`.',
      status: 'done'
    },
    {
      n: 'M7', badge: 'linear-gradient(135deg,#DAA520,#8a1c1c)',
      title: 'Milestone Test 7 &mdash; Chapters 2&ndash;4 and the toolbox',
      tags: [
        { t:'&#9989; 90/100 PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 72.5 &rarr; final 90', c:'tgreen' },
        { t:'10.0 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_M7_Milestone7.md` v1.0. <strong>Taken Thu 3 Dec 2026: 90/100 (35/40), PASS</strong>, level with M6. Physics 9/9, Earth &amp; Space 4/4. Missed Q1, Q9, Q17, Q22, Q28. Q41 written 1/2 (provisional). Record: `Memory Backup\\TEST_RECORD_SCI_M07.md`.',
      status: 'done'
    },
    {
      n: 68, badge: 'linear-gradient(135deg,#14305c,#0f766e)',
      title: 'Biology: Chapter 4 &mdash; School-Test Practice C (warm-up, then Mock C)',
      tags: [
        { t:'&#9989; 46/50 (92%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 14/15 MCQ', c:'tgreen' },
        { t:'7.1 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U68_Ch4MockC.md` v1.0. <strong>Taken Sun 29 Nov 2026: 46/50 (92%), PASS</strong> (A 28/30, B 18/20; written marks provisional). Deciding Q17 (the order as a flowchart) 2/2. Only MCQ miss: Q14. Record: `Memory Backup\\TEST_RECORD_SCI_U068.md`.',
      status: 'done'
    },
    {
      n: 67, badge: 'linear-gradient(135deg,#14305c,#d9573a)',
      title: 'Biology: Chapter 4 &mdash; Memory Tricks for the Test (warm-up, lesson, then the check)',
      tags: [
        { t:'&#9989; 32.5/40 (81%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 12/14 MCQ', c:'tgreen' },
        { t:'21.9 minutes (one 14.8-minute break)', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U67_Ch4MemoryFix.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Sat 28 Nov 2026: 32.5/40 (81%), PASS</strong> (A 26/28, B 6.5/12; hand marks 33.5/40). Deciding Q16 4/4. Missed Q4 (first click right, then changed), Q17 0/2, Q18 0.5/2, Q19 1/2, Q20 1/2 (written marks provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U067.md`.',
      status: 'done'
    },
    {
      n: 66, badge: 'linear-gradient(135deg,#14305c,#c9a227)',
      title: 'Biology: Chapter 4 &mdash; School-Test Practice B (Fix-It, then Mock B)',
      tags: [
        { t:'&#9888; 36.5/50 (73%) below the bar of 40', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Re-sit: first finish not saved', c:'tblue' },
        { t:'3.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U66_Ch4MockB.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Wed 25 Nov 2026: 36.5/50 (73%), below the bar of 40</strong> (A 24/30, B 12.5/20). <strong>A re-sit:</strong> Prem forgot to save his first finish, so the score and the time are not a clean measurement. First clicks 11/15 MCQ. Deciding Q5 right. Missed Q3, Q4, Q11; Q16 2/4, Q17 0.5/2, Q18 2/4, Q21 0/2, Q22 2/2 (written marks provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U066.md`.',
      status: 'done'
    },
    {
      n: 65, badge: 'linear-gradient(135deg,#14305c,#1f6b3f)',
      title: 'Biology: Chapter 4 &mdash; Ready for the School Test (school-format mock, Part A + B + extra Part C)',
      tags: [
        { t:'&#9888; 34/50 (68%) below the bar of 40', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Part C 12/12', c:'tgreen' },
        { t:'10.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U65_Ch4Mock.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Mon 23 Nov 2026: 34/50 (68%), below the bar of 40</strong> (A 20/30, B 14/20, C 12/12 separate). First clicks 16/21 MCQ. Deciding Q13 right. Missed Q5, Q6, Q9, Q10, Q14; Q17 1/2, Q18 2/4, Q21 1/2, Q22 0/2 (written marks provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U065.md`.',
      status: 'done'
    },
    {
      n: 64, badge: 'linear-gradient(135deg,#0f6b66,#1f6b3f)',
      title: 'Biology: Chapter 4 &sect;B&ndash;&sect;D &mdash; Plants\' Other Tricks (spores, suckers, underground stems, leaves)',
      tags: [
        { t:'&#9888; 14/20 (70%) below the bar', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'First click 11 &rarr; final 14', c:'tgreen' },
        { t:'6.9 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U64_PlantTricks.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Sun 22 Nov 2026: 14/20 (70%), below the bar of 16</strong>. Deciding Q12 right. Missed Q5, Q6, Q8, Q10, Q14, Q20. Q21 written 1/2 by the marker. Record: `Memory Backup\\TEST_RECORD_SCI_U064.md`.',
      status: 'done'
    },
    {
      n: 63, badge: 'linear-gradient(135deg,#1f5c3a,#c8641a)',
      title: 'Biology: Chapter 4 &sect;A &mdash; The Seed\'s Journey (dispersal and germination)',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 11 &rarr; final 18', c:'tgreen' },
        { t:'5.7 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U63_SeedJourney.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Fri 20 Nov 2026: 18/20 (90%), PASS</strong>. Deciding Q18 right on the first click. Missed Q7, Q15. Q21 written 0/2 (provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U063.md`.',
      status: 'done'
    },
    {
      n: 62, badge: 'linear-gradient(135deg,#6b2a6b,#1f6b3f)',
      title: 'Biology: Chapter 4 &sect;A &mdash; Inside a Flower (pollination and fertilisation)',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 12 &rarr; final 17', c:'tgreen' },
        { t:'7.7 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U62_InsideAFlower.md` v1.0 (gate 0 FAIL(s)). <strong>Taken Sun 15 Nov 2026: 17/20 (85%), PASS</strong>. Deciding Q14 right on the first click. Missed Q1, Q3, Q16. Q21 written 1/2 (provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U062.md`.',
      status: 'done'
    },
    {
      n: 'M6', badge: 'linear-gradient(135deg,#DAA520,#8a1c1c)',
      title: 'Milestone Test 6 &mdash; Units 54&ndash;61',
      tags: [
        { t:'&#9989; 90/100 PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 82.5 &rarr; final 90', c:'tgreen' },
        { t:'9.3 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_M6_Milestone6.md` v1.0. <strong>Taken Fri 13 Nov 2026: 90/100 (36/40), PASS</strong>, +10 on M5. Physics 11/11, Earth &amp; Space 3/3. Missed Q4, Q10, Q27, Q36. Record: `Memory Backup\\TEST_RECORD_SCI_M06.md`.',
      status: 'done'
    },
    {
      n: 61, badge: 'linear-gradient(135deg,#14305c,#1b5e3a)',
      title: 'Biology: Chapter 3 school-test prep II &mdash; Mock B, the night before',
      tags: [
        { t:'&#9989; 45/50 (90%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 39 &rarr; final 45', c:'tgreen' },
        { t:'5.3 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U61_Ch3MockB.md` v1.0 (gate 0 FAIL(s)): a short warm-up and a 21-item mock, no Part C. <strong>Taken Mon 9 Nov 2026: 45/50 (90%), PASS</strong> &mdash; Part A 30/30, Part B 15/20. Statement items Q10, Q11, Q14 all right on the first click. Missed: Q20, Q21 (provisional). Record: `Memory Backup\\TEST_RECORD_SCI_U061.md`.',
      status: 'done'
    },
    {
      n: 60, badge: 'linear-gradient(135deg,#14305c,#e8573d)',
      title: 'Biology: Chapter 3 Extension II &mdash; Heredity at Work, Life Cycles and the school-format mock',
      tags: [
        { t:'&#9989; 47/50 (94%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'Part C 8/12 (separate)', c:'tblue' },
        { t:'6.6 minutes', c:'torange' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U60_Ch3Mock.md` v1.0. <strong>Taken Sun 8 Nov 2026: 47/50 (94%), PASS</strong> (bar 40); Part C 8/12. Missed: Q10, Q23, Q26, Q21(a). Record: `Memory Backup\\TEST_RECORD_SCI_U060.md`.',
      status: 'done'
    },
    {
      n: 59, badge: 'linear-gradient(135deg,#1b4d2c,#e8903c)',
      title: 'Biology: Chapter 3 Extension I &mdash; Strategies for Survival (animal groups, one parent or two, saving a kind; ASMOPSS)',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 19 &rarr; final 19', c:'tgreen' },
        { t:'6.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U59_Survival.md` v1.0 (gate 0 FAIL(s)): warm-up, two lessons and a 20-question test, no written part. <strong>Taken 5 Nov 2026: 19/20 (95%), PASS</strong> &mdash; Section A 2/2, Section B 5/6, Section C 12/12. First clicks 19, final 19; the review (6 shown) changed nothing. Missed: Q3. Record: `Memory Backup\\TEST_RECORD_SCI_U059.md`.',
      status: 'done'
    },
    {
      n: 58, badge: 'linear-gradient(135deg,#0a4d55,#e8903c)',
      title: 'Biology: Chapter 3 Wrap-up &mdash; Reproduction in Animals, the Whole Chapter (Book + ASMOPSS)',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 17 &rarr; final 17', c:'tgreen' },
        { t:'7.8 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U58_Ch3WrapUp.md` v1.3 (gate 0 FAIL(s)): warm-up with the on-screen card sort, two lessons, a 20-question test plus a written Part 2 (Q21, 4 marks). <strong>Taken 28 Oct 2026: 17/20 (85%), PASS</strong> &mdash; Section A 2/2, Section B 5/6, Section C 10/12. First clicks 17, final 17; the review (6 shown) changed nothing. Missed: Q4, Q16, Q19. Part 2 auto 1/4, hand 1/4. Record: `Memory Backup\\TEST_RECORD_SCI_U058.md`.',
      status: 'done'
    },
    {
      n: 57, badge: 'linear-gradient(135deg,#8a3f9e,#3f9a4b)',
      title: 'Biology: Chapter 3 &sect;C &mdash; Heredity: Recipe Cards, Strong and Hidden Traits (school-aligned, beyond-class)',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 15 &rarr; final 17', c:'tgreen' },
        { t:'6.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U57_Heredity.md` v1.1 (gate 0 FAIL(s)): warm-up, two lessons, a shared simulator, a 20-question test plus a written Part 2 (Q21, 4 marks). <strong>Taken 25 Oct 2026: 17/20 (85%), PASS</strong> &mdash; Section A 2/2, Section B 4/6, Section C 11/12. First clicks 15, 17 after his own changes (3 wrong to right, 1 right to wrong at Q18), 17 after the review (which changed nothing). Missed: Q6, Q8, Q18. Part 2 auto 0/4, hand 1/4. Record: `Memory Backup\\TEST_RECORD_SCI_U057.md`.',
      status: 'done'
    },
    {
      n: 56, badge: 'linear-gradient(135deg,#0a4d55,#e8604c)',
      title: 'Biology: Chapter 3 &sect;B &mdash; Why Two Parents? Variation, Plantlets vs Seeds, and the Land Problem (school-aligned, beyond-class)',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 17 &rarr; final 17', c:'tgreen' },
        { t:'7.0 minutes', c:'torange' },
        { t:'Calc check: CLOSED &#10003;', c:'tgreen' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U56_WhyTwoParents.md` (gate 0 FAIL(s)): warm-up, two lessons, a 20-question test plus a written Part 2 (Q21, 4 marks). <strong>Taken 24 Oct 2026: 17/20 (85%), PASS</strong> &mdash; Section A 1/2, Section B 5/6, Section C 11/12. First clicks 17, final 17: no answer changed, and the review (6 shown) changed nothing. Missed: Q1, Q3, Q19. Part 2 0/4 (auto and hand). Record: `Memory Backup\\TEST_RECORD_SCI_U056.md`.',
      status: 'done'
    },
    {
      n: 55, badge: 'linear-gradient(135deg,#1f6b3a,#c98a0b)',
      title: 'Biology: Chapter 3 &sect;A &mdash; Why Do Living Things Reproduce? (school-aligned, beyond-class)',
      tags: [
        { t:'&#10060; 15/20 (75%) FAIL by one mark', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'First click 11 &rarr; final 15', c:'tgreen' },
        { t:'8.4 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Built from `BUILD_PLAN_SCI_U55_WhyReproduce.md` (gate 0 FAIL(s)): warm-up, two lessons, a shared simulator, a 20-question test plus a written Part 2 (Q21, 4 marks). <strong>Taken 23 Oct 2026: 15/20 (75%), FAIL by one mark</strong> &mdash; Section A 2/2, Section B 5/6, Section C 8/12. First clicks 11, 15 after his own changes (5 wrong to right, 1 right to wrong at Q19), 15 after the review (which changed nothing). Missed: Q6, Q11, Q13, Q15, Q19. Part 2 auto-mark 1/4, pending hand-mark. Record: `Memory Backup\\TEST_RECORD_SCI_U055.md`.',
      status: 'done'
    },
    {
      n: 54, badge: 'linear-gradient(135deg,#1e3a5f,#14806a)',
      title: 'Biology: Chapter 2 Cells &mdash; school-format mock (inserted, school-test prep)',
      tags: [
        { t:'&#9989; 46/50 (92%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First sitting (Lui)', c:'tgreen' },
        { t:'Retake saved: 43/50, not a pace point', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: 'Inserted school-test prep: warm-up, one lesson (Cells on One Map), a 21-item school-format mock (50 marks, pass 40) and a Last-Look Card. <strong>46/50 (92%) PASS on the first sitting</strong> (Lui, 18 Oct 2026); that sitting was lost to the old Save layout, so Prem sat it again (saved file 43/50 auto, 44 by hand, 4.7 min, indicative only). Retake notes: S5 bone repair answered "Budding"; written answers too short; Q10 right to wrong. Record: `Memory Backup\\TEST_RECORD_SCI_U054.md`.',
      status: 'done'
    },
    {
      n: 53, badge: 'linear-gradient(135deg,#c2570c,#3d4f63)',
      title: 'Biology: The Life of a Cell &mdash; the Loop, Budding, Growing Points &amp; Fast vs Many (consolidation, inserted)',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b6e2e;font-weight:700' },
        { t:'First click 16 &rarr; final 17', c:'tgreen' },
        { t:'6.5 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: '47th assessment of the program. Inserted consolidation after Unit 52, built from `BUILD_PLAN_SCI_U53_LifeOfACell.md` (gate 0 FAIL(s)): a Cell Life Simulator, a gated fact floor and pace protocol v2. <strong>Taken 15 Oct 2026: 17/20 (85%) PASS</strong> &mdash; Section A 2/2, Section B 6/6, Section C 9/12. First clicks 16, 17 after his own changes, 17 after the review (which changed nothing). Every Unit 52 miss was right this time except speed vs amount. Missed: Q9, Q15, Q17. Record: `Memory Backup\\TEST_RECORD_SCI_U053.md`.',
      status: 'done'
    },
    {
      n: 52, badge: 'linear-gradient(135deg,#1f4e9c,#b0426b)',
      title: 'Biology: What Gets Copied &mdash; Chromosomes, the Cell Cycle &amp; From Microscope to Genes (school-aligned, beyond-class)',
      tags: [
        { t:'&#10060; 13/20 (65%) FAIL', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'First click 9 &rarr; final 13 (+4 from checking)', c:'tgreen' },
        { t:'8.6 minutes', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: '46th assessment of the program. Chapter 2 &sect;D, the first unit under the pace protocol (S.T.O.P., predict-first items, fast-answer review). <strong>Taken 14 Oct 2026: 13/20 (65%) FAIL</strong> &mdash; Section A 0/2, Section B 4/6, Section C 9/12. First clicks 9, 12 after his own changes, 13 after the review, with no right-to-wrong change. Held: doubling (Q12), the unseen ear cell (Q13), the X chromosome, sample size, conduction. Missed: Q1, Q2, Q4, Q6, Q11, Q17, Q19. Lui confirms Prem always does the lessons first, so the planner found the lessons stated each tested fact too few times (0-4); Unit 53 is an inserted consolidation with a gated fact floor. Record: `Memory Backup\\TEST_RECORD_SCI_U052.md`.',
      status: 'done'
    },
    {
      n: 51, badge: 'linear-gradient(135deg,#7b2d6b,#c9a227)',
      title: 'Biology: Inside the Animal Cell &mdash; Two Solutions to One Problem, and Reading Real Cells (school-aligned, beyond-class)',
      tags: [
        { t:'&#10060; 15/20 (75%) FAIL by one', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'4.7 minutes - rushed', c:'torange' },
        { t:'Self-reported: no help, no notes', c:'tblue' }
      ],
      note: '45th assessment of the program. Chapter 2 &sect;C, beyond-class, built from `BUILD_PLAN_SCI_U51_AnimalCell.md` (gate 0 FAIL(s)). <strong>Taken 13 Oct 2026: 15/20 (75%) FAIL by one mark in 4.7 minutes</strong> &mdash; Section A 2/2, Section B 5/6, Section C 8/12. Misses: Q5, Q10, Q15, Q18, Q20. Held: regulation, osmosis with pure water, both picture items, ciliated/white-blood/fat cells and all five spaced cross-topic items. Provenance self-reported (no help, no notes); the speed is a known habit across subjects per Lui (13 Oct), which led to the pace protocol starting at Unit 52. Record: `Memory Backup\\TEST_RECORD_SCI_U051.md`.',
      status: 'done'
    },
    {
      n: 50, badge: 'linear-gradient(135deg,#00695c,#c9a227)',
      title: 'Biology: The Water Journey &mdash; Levels of Life &amp; the Words That Name Them (consolidation, school-aligned)',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Organisation ladder CLOSED', c:'tgreen' },
        { t:'Visual re-teach worked', c:'tgreen' },
        { t:'Independent, unaided (Lui, 12 Oct)', c:'tblue' }
      ],
      note: '44th assessment of the program. A CONSOLIDATION unit inserted ahead of the Animal Cell unit after Unit 49&#39;s 12/20 FAIL. Taught the organisation ladder as one interactive plant at five zoom stops, with a Water/Dry-Day control, instead of labelled boxes. <strong>Taken 12 Oct 2026, alone, one attempt, unaided: 18/20 (90%) PASS</strong> &mdash; Section A 1/2, Section B 6/6, Section C 11/12; Basic 1/2, Intermediate 6/6, Applied 11/12. All five ladder items correct, including the deciding off-plant item (heart as an organ in the circulatory system); osmosis held 3 of 3; no absolute-worded distractor chosen. The two misses (Q1 cellulose, Q18 chloroplast) were words used once and zero times in the lessons. <strong>Paper defects found on analysis:</strong> strict 1-2-3-4 answer-key cycle (not exploited &mdash; both misses break it), cell-sap and tissue-definition leaks, five of six target terms under the 8-use floor, correct option uniquely longest on 7 of 20. Each now has a scripted gate from Unit 51. Record: `Memory Backup\\TEST_RECORD_SCI_U050.md`.',
      status: 'done'
    },
    {
      n: 49, badge: 'linear-gradient(135deg,#1b5e20,#8a6a00)',
      title: 'Biology: Inside the Plant Cell &mdash; What the Parts Are Made Of, and Osmosis (school-aligned)',
      tags: [
        { t:'&#10060; 12/20 (60%) FAIL', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'Osmosis fully CLOSED', c:'tgreen' },
        { t:'Ladder Quick Fix missed both directions', c:'torange' },
        { t:'SIXTH unit of 7-unit school-aligned block', c:'tblue' }
      ],
      note: '43rd assessment of the program, and the SIXTH unit of the 7-unit school-aligned block matching Chapter 2 &sect;B of Prem&#39;s Y5 i-Science course book &mdash; the FIRST unit built entirely from a dedicated per-unit plan (`BUILD_PLAN_SCI_U49_PlantCell.md`). Lesson 1 (`Ch2Plant_Lesson_WhatThePartsAreMadeOf.html`, forest-green/cream theme) opened with a Chemistry U40 spiral-maintenance warm-up and a Quick Fix confirming rep for U48&#39;s ladder-placement finding (a two-box &quot;What IS it? / What system does it belong to?&quot; sort on a fresh root&rarr;root-system pathway), then taught the wall/membrane/chloroplast/vacuole and the hinge question. Lesson 2 (`Ch2Plant_Lesson_PartiallyPermeableAndOsmosis.html`) taught partial permeability, osmosis, and turgor/wilting, plus Trap-Recognition Drill #12. Test `Tests\\Unit_49_Test_PlantCell.html` (20Q, {A:2,B:6,C:12}) carried 6 unlabelled absolute-worded distractors and both a forward and reverse ladder-placement item. Built and verified: a content-isolation gate (run as a script for the first time) caught and fixed a real leak, position-balanced 5/5/5/5, length-margin fixed to 5/20, a lesson-vs-test Jaccard sweep caught and reworded 4 near-duplicates, cross-corpus clean against 295 items, scoring engine verified. Built 14 Sep 2026. <strong>TAKEN 18 Sep 2026: 12/20 (60%) - FAIL</strong>, the block&#39;s lowest score and the program&#39;s first FAIL since Unit 41. Section A 1/2, Section B 3/6, Section C 8/12 &mdash; Basic 1/2 (50%), Intermediate 3/6 (50%), Applied 8/12 (67%), an INVERTED profile. Headline: osmosis is fully CLOSED (every scenario held, including the hardest item, Q19). Three misses (Q7, Q16, Q17) land on the organ-vs-organ-system ladder boundary &mdash; BOTH of this unit&#39;s own dedicated Quick-Fix items missed, in both directions. Lui spoke to Prem directly: he could not build the whole picture from labelled boxes in a row &mdash; a REPRESENTATION failure, not a content failure. Two misses (Q9, Q12) took two of six seeded absolute-worded distractors. Three isolated misses (Q2, Q3, Q6) were Lesson-1 vocabulary/position slips; `impermeable` (Q3&#39;s distractor) was tested but never taught &mdash; a genuine defect, now dropped entirely. Full per-question record: `Memory Backup\\TEST_RECORD_SCI_U049.md`. A dedicated Review Note (`U49_ReviewNote_LadderPlacement.md`) was written and then amended after Lui spoke to Prem. Results saved to `Lessons\\Tests\\Results\\SCI_U049_Results_2026-09-18.json`. Confirmed next assessment: Unit 50, a CONSOLIDATION unit built around one interactive plant that teaches the ladder as a picture that changes, never labelled boxes again &mdash; inserted ahead of Chapter 2 &sect;C (Animal Cell, now U51); Milestone 5 now falls after U52.',
      status: 'done'
    },
    {
      n: 48, badge: 'linear-gradient(135deg,#059669,#d97706)',
      title: 'Biology: Cell Organisation &amp; the Microscope (school-aligned)',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'2 findings, not 4 misses', c:'torange' },
        { t:'FIFTH unit of 7-unit school-aligned block', c:'tblue' },
        { t:'FIRST both-lessons-beyond-class unit', c:'tblue' }
      ],
      note: '41st assessment of the program, and the FIFTH unit of the 7-unit school-aligned block matching Chapter 2 &sect;A of Prem&#39;s Y5 i-Science course book &mdash; the FIRST unit built under the new format Lui and Opus (planner) agreed: one course-book section = one unit, and BOTH lessons must go beyond the book (Lesson 1 = DEPTH, the mechanism under the book&#39;s stated fact; Lesson 2 = REACH, new adjacent content sourced from the Activity Book). Lesson 1 (`Ch2Cells_Lesson_OrganisationAndCellSize.html`, emerald/amber theme) opens with a spiral-maintenance warm-up from Physics U13 (Light, stale since 10 Jul) and a Quick Fix confirming rep for U46&#39;s real-taken seeds-vs-spores gap, then teaches the organisation ladder (cell &rarr; tissue &rarr; organ &rarr; organ system &rarr; organism, with a U11 callback) and WHY cells are small via an interactive surface-area-to-volume cube demo, closing with a higher-tier unicellular re-entry. Lesson 2 (`Ch2Cells_Lesson_TheMicroscope.html`, amber/emerald theme) covers the 1665 Hooke/Leeuwenhoek history, how a microscope actually works, magnification arithmetic (eyepiece &times; objective, interactive calculator with a shrinking field-of-view), the resolution-vs-field-of-view trade-off, a why-stain preview, and Trap-Recognition Drill #11 (&quot;highest magnification is always best&quot;). Test `Tests\\Unit_48_Test_CellsOrganisation.html` (20Q) built under the standing 2 Basic/6 Intermediate/12 Applied tier split, Section C sourced as genuine cross-topic synthesis from U13/U11/U8/U36/U4/U15&amp;24/U40/U9, Physical Science at 4 of 8 sources per the standing Ch.2-4 overweighting rule. Built and verified: position-balanced exact 5/5/5/5, section/tier tally {A:2,B:6,C:12}, an answer-length imbalance (14/20 uniquely-longest-correct) found and fixed down to 6/20 (chance baseline), within-test and cross-corpus Jaccard clean, two narrow lesson-vs-test overlap flags on magnification arithmetic (0.39, 0.33) accepted as legitimate different-tier/different-direction reps, div-balance clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. Built 11 Sep 2026, taken the same day. <strong>TAKEN 11 Sep 2026: 16/20 (80%) - PASS, right at the bar.</strong> Section A 2/2, Section B 5/6, Section C 9/12 &mdash; Basic 2/2 (100%), Intermediate 5/6 (83%), Applied 9/12 (75%). Headline: the four misses (Q3, Q12, Q13, Q18) are TWO findings, not four &mdash; (1) a one-rung-too-high ladder-placement pattern across three structures/framings (Q3, Q12, Q13: &quot;organ system&quot; named where &quot;organ&quot; is keyed, or &quot;organ&quot; where &quot;cell&quot; is keyed), with ladder ORDER intact (Q2, Q4, Q5 correct) &mdash; the placement DECISION is what breaks; (2) unlabelled absolute-worded distractors (&quot;only ever&quot;, &quot;never&quot;) catching him outside a drilled framing (Q13, Q18), while the unit&#39;s own labelled Trap-Recognition Drill #11 (Q10) held correct &mdash; the labelled form is closed, the unlabelled form (the form the real 2026 exam used for its single biggest, 6.25-mark miss cluster) has never been systematically tested until now. U44&#39;s quantity-vs-rate pattern stays CLOSED (Q9 held). Per the revised `analyze-done-unit-test` skill, full per-question record (not diagnosis/recommendations) written to `Memory Backup\\TEST_RECORD_SCI_U048.md` — the planner (`create-build-plan`, Opus) used it to write Unit 49&#39;s build plan. Results saved to `Lessons\\Tests\\Results\\SCI_U048_Results_2026-09-11.json`. Confirmed next assessment: Unit 49, Chapter 2 &sect;B (Plant Cell) &mdash; Milestone 5 falls after Unit 51, not Unit 50, so Chapter 2 stays intact as an eleven-unit sweep (U41&ndash;U51).',
      status: 'done'
    },
    {
      n: 46, badge: 'linear-gradient(135deg,#2e7d32,#ad1457)',
      title: 'Biology: Reproduction in Plants (school-aligned)',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'3 of 4 misses = ONE coherent gap', c:'torange' },
        { t:'FOURTH unit of 7-unit school-aligned block', c:'tblue' },
        { t:'Taken after U47, out of build order', c:'tblue' }
      ],
      note: '40th assessment of the program, and the FOURTH unit of the 7-unit school-aligned block matching Chapter 4 of Prem&#39;s Y5 i-Science course book. Lesson 1 (`PlantReproSchool_Lesson_SexualRecapAndSpores.html`, forest-green/magenta theme) opens with a spiral-maintenance warm-up from Biology U17 (ecosystems/food chains, stale since mid-July), briefly recaps Unit 25&#39;s pollination and seed facts, then introduces genuinely new content: reproduction from spores (ferns, mosses). Lesson 2 (`PlantReproSchool_Lesson_OtherPartsAndComparingMethods.html`) briefly recaps Unit 33&#39;s underground stems before teaching reproduction from runners and cuttings, then compares all reproduction methods (sexual vs asexual), including Trap-Recognition Drill #10 (the &quot;ALL new plants come from seeds&quot; absolute-claim trap). Test `Tests\\Unit_46_Test_ReproductionInPlants.html` (20Q) built under the standing 2 Basic/6 Intermediate/12 Applied tier split, Section C sourced as genuine cross-topic synthesis from U4/U25/U33/U36/U44/U45. A lesson-vs-test and cross-corpus overlap sweep caught and reworded 3 near-duplicate questions before shipping. Built and verified: position-balance exact 5/5/5/5, section/tier tally {A:2,B:6,C:12}, length-margin clean, zero within-test/lesson-vs-test/cross-corpus Jaccard flags after two rounds of fixes, div-balance clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. Built 6 Sep 2026, but taken AFTER Unit 47 (already taken 7 Sep) due to Prem&#39;s own sequencing &mdash; both units of this out-of-order pair are now complete. <strong>TAKEN 10 Sep 2026: 16/20 (80%) - PASS, right at the bar.</strong> Section A 1/2, Section B 5/6, Section C 10/12. Headline: three of the four misses (Q4, Q9, Q19) trace to ONE coherent, first-exposure gap &mdash; distinguishing SEEDS (sexual, needs pollination, genetically different offspring) from the unit&#39;s two newly-taught ASEXUAL methods, spores and other plant parts (both genetically identical). Q4 mixed up a textbook runner scenario with &quot;spore case&quot;; Q9 got the seeds-vs-spores mechanism backward; Q19 agreed with the false claim that every reproduction method produces genetically identical offspring. The fourth miss (Q1, anther/stigma recall) picked implausible distractors (petal/root) unrelated to the program&#39;s long-tracked, already-closed anther-vs-ovary confusion &mdash; read as an isolated fast-read slip, not a regression. Results saved to `Lessons\\Tests\\Results\\SCI_U046_Results_2026-09-10.json`. Confirmed next assessment: Unit 48 (Chapter 2 &sect;A, Cells &mdash; organisation ladder &amp; the microscope), the fifth unit of this block, first under the new both-lessons-beyond-class format.',
      status: 'done'
    },
    {
      n: 47, badge: 'linear-gradient(135deg,#3949ab,#00838f)',
      title: 'Earth &amp; Space: Solar System Extension',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Near-clean sweep', c:'tgreen' },
        { t:'Both absolute-claim traps held', c:'tgreen' },
        { t:'Taken ahead of U46, out of build order', c:'tblue' }
      ],
      note: '39.5th (out-of-order) assessment of the program &mdash; a Chapter-1 broadening unit built after Lui asked whether Unit 43 fully covered the course book&#39;s Chapter 1. Lesson 1 (`SolarSystemExt_Lesson_EclipsesAndEarthsShield.html`, indigo/blue/amber theme) opens with a Chemistry U9 spiral-maintenance warm-up, briefly recaps Unit 43&#39;s Sun/Earth facts, then teaches genuinely new content: solar &amp; lunar eclipses and Earth&#39;s magnetic-field/atmosphere shield against the solar wind, plus the aurora as a bonus fact. Lesson 2 (`SolarSystemExt_Lesson_DwarfPlanetsCometsAndRealMissions.html`) opens with a Physics U21 (gravity) warm-up, recaps Unit 43&#39;s 8-planet fact, then teaches the dwarf-planet definition, asteroid/comet/meteor classification, and satellite-vs-probe-vs-rover with real examples. Test `Tests\\Unit_47_Test_SolarSystemExtension.html` (20Q) built under the standing 2 Basic/6 Intermediate/12 Applied tier split, Section C sourced as genuine cross-topic synthesis from U19/U21/U28/U36/U43, including 2 dedicated absolute-claim trap items. Built and verified: position-balance exact 5/5/5/5, section/tier tally {A:2,B:6,C:12}, length-margin clean, zero within-test/lesson-vs-test/cross-corpus Jaccard flags, div-balance clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. Built 7 Sep 2026 and taken the same day, AHEAD of Unit 46 (already built, still queued) due to Prem&#39;s own sequencing. <strong>TAKEN 7 Sep 2026: 19/20 (95%) - PASS.</strong> Section A 2/2, Section B 6/6, Section C 11/12. Headline: a near-clean sweep &mdash; every vocabulary, classification, and cross-topic synthesis question held, plus both dedicated absolute-claim traps (n10, n18) correctly identified as false. The one miss, n14, asked Prem to reason from Unit 43&#39;s satellite orbital-mechanics recap to a NEW probe-flyby case; he chose the option claiming the probe must be orbiting Jupiter &quot;perfectly,&quot; the opposite of the question&#39;s own stated premise &mdash; a fresh orbit-vs-flyby distinction, not a repeat of any tracked pattern, and folded into Unit 50&#39;s test as a spaced-retention item. Results saved to `Lessons\\Tests\\Results\\SCI_U047_Results_2026-09-07.json`.',
      status: 'done'
    },
    {
      n: 45, badge: 'linear-gradient(135deg,#3949ab,#8a6d00)',
      title: 'Biology: Reproduction in Animals (school-aligned)',
      tags: [
        { t:'&#127942; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'6th perfect score of the program', c:'tgreen' },
        { t:'All 5 cross-topic questions held', c:'tgreen' },
        { t:'THIRD unit of 7-unit school-aligned block', c:'tblue' }
      ],
      note: '39th assessment of the program, and the THIRD unit of the 7-unit school-aligned block matching Chapter 3 of Prem&#39;s Y5 i-Science course book. Lesson 1 (`AnimalReproSchool_Lesson_MaleFemaleAndFertilisation.html`, indigo/gold theme) opens with a fresh-scene Quick Fix confirming rep for Unit 44&#39;s real-taken quantity-vs-rate miss pattern, then a spiral-maintenance warm-up from Physics U21 (gravity/free fall/air resistance), briefly recaps Unit 31&#39;s five vertebrate groups, then introduces genuinely new content: sexual reproduction and internal vs external fertilisation. Lesson 2 (`AnimalReproSchool_Lesson_LifeCyclesAndMetamorphosis.html`) covers the three life-cycle types (no metamorphosis, incomplete metamorphosis, complete metamorphosis), including Trap-Recognition Drill #9 (the &quot;ALL animals go through metamorphosis&quot; absolute-claim trap). Test `Tests\\Unit_45_Test_ReproductionInAnimals.html` (20Q) built under the standing 2 Basic/6 Intermediate/12 Applied tier split, Section C sourced as genuine cross-topic synthesis from U4/U11/U25/U36/U44. The mandatory lesson-vs-test per-question overlap check caught and rewrote 7 near-duplicate violations before shipping. Built and verified: position-balance exact 5/5/5/5, section/tier tally {A:2,B:6,C:12}, zero within-test or lesson-vs-test Jaccard flags, zero cross-corpus flags above 0.4 against 23 relevant files, length-margin clean, div-balance clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 4 Sep 2026: 20/20 (100%) - PERFECT, the program&#39;s SIXTH perfect score</strong> (after U8, U21, U27, U33, U36), and the first inside the school-aligned block. Section A 2/2, Section B 6/6, Section C 12/12 &mdash; zero misses anywhere. Headline: every cross-topic Applied question held (n10 U4 binary-fission-vs-sexual-reproduction, n11 U44 fertilised-egg-to-kitten cell division, n12 U25 pollination-vs-fertilisation comparison, n13 U36 fair-test design), Trap-Recognition Drill #9 held (n15), and both of the cycle&#39;s hardest-designed items held (n16, the redesigned praying-mantis-vs-moth compare-and-explain question; n17, the sea-turtle internal-fertilisation trick question). U44&#39;s carried-forward quantity-vs-rate confusion showed no sign of recurrence in the graded cross-topic question that touched adjacent reasoning (n11), though it remains supportively rather than fully confirmed closed. Results saved to `Lessons\\Tests\\Results\\SCI_U045_Results_2026-09-04.json`. Confirmed next assessment: Unit 46 (Biology: Reproduction in Plants, school-aligned), the fourth unit of this block, matching Chapter 4 of the course book.',
      status: 'done'
    },
    {
      n: 44, badge: 'linear-gradient(135deg,#00695c,#003d33)',
      title: 'Biology: Cells &amp; Cell Division (school-aligned)',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Both misses share ONE root cause', c:'tblue' },
        { t:'SECOND unit of 7-unit school-aligned block', c:'tblue' },
        { t:'Section A + B both perfect', c:'tgreen' }
      ],
      note: '38th assessment of the program, and the SECOND unit of the 7-unit school-aligned block matching Chapter 2 of Prem&#39;s Y5 i-Science course book. Lesson 1 (`Cells2School_Lesson_CellsRecapAndWhyDivide.html`, teal/coral theme) opens with a spiral-maintenance warm-up from Physics U16 (Sound, stale since mid-July), recaps Unit 14&#39;s cell-structure facts, then introduces genuinely new content: cell division and its two purposes, growth and repair. Lesson 2 (`Cells2School_Lesson_HowCellsDivideGrowthVsRepair.html`) covers the three-stage mechanism (grow &rarr; copy its parts &rarr; split in two) and growth-over-a-lifetime reasoning, including Trap-Recognition Drill #8 (the &quot;adult cells never divide again&quot; absolute-claim trap). Test `Tests\\Unit_44_Test_Cells.html` (20Q) built under the standing 2 Basic/6 Intermediate/12 Applied tier split, Section C sourced as genuine cross-topic synthesis from U4/U8/U11/U17/U36/U38. A dedicated lesson-vs-test overlap check (extracting each lesson&#39;s own graded practice questions and running per-question Jaccard against every drafted test question) caught 7 real near-duplicate violations before shipping, now folded in as standard mandatory verification infrastructure for every future unit. Built and verified: position-balance exact 5/5/5/5, section/tier tally {A:2,B:6,C:12}, zero within-test or lesson-vs-test Jaccard flags after fixes, length-margin clean, div-balance clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 3 Sep 2026: 18/20 (90%) - PASS.</strong> Section A 2/2, Section B 6/6, Section C 10/12 &mdash; Basic 2/2, Intermediate 6/6, Applied 10/12 (83%). Headline: both misses (Q12, Q17) trace to ONE shared root cause &mdash; confusing total cell quantity/body size with the active division RATE/purpose happening right now, not two unrelated gaps. Results saved to `Lessons\\Tests\\Results\\SCI_U044_Results_2026-09-03.json`. Confirmed next assessment: Unit 45 (Biology: Reproduction in Animals, school-aligned), the third unit of this block, matching Chapter 3 of the course book.',
      status: 'done'
    },
    {
      n: 43, badge: 'linear-gradient(135deg,#1a237e,#0d1345)',
      title: 'Earth &amp; Space: The Solar System (school-aligned)',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Both new Applied-tier questions held', c:'tgreen' },
        { t:'FIRST unit of 7-unit school-aligned block', c:'tblue' },
        { t:'Absolute-claim trap missed (satellite panels)', c:'torange' }
      ],
      note: '37th assessment of the program, and the FIRST unit of a NEW 7-unit school-aligned block matching Chapter 1 of Prem&#39;s Y5 i-Science course book &mdash; per Lui&#39;s 28 Aug 2026 decision, the U41-U50 ASMOPSS-track rotation is postponed after only 2 of 10 units so the next 7 units align directly with his actual school Science class. Two lessons cover genuinely new content never taught before: L1 `SolarSystemSchool_Lesson_TheSunAndEarth.html` (the Sun as a star, hot gases, energy source; Earth&#39;s three layers and life-supporting conditions), L2 `SolarSystemSchool_Lesson_MoonSolarSystemAndSatellites.html` (Moon surface features, the 8-planet order and two planet families, man-made satellites), both briefly recapping Unit 7&#39;s rotation/revolution/Moon-phases first. Opens with a spiral-maintenance warm-up from Chemistry U9/U12. Embeds Trap-Recognition Drill #7. Test `Tests\\Unit_43_Test_SolarSystem.html` (20Q) was built and then REWEIGHTED to 2 Basic/6 Intermediate/12 Applied (10/30/60%) &mdash; up from the program&#39;s standard 4/6/10 split &mdash; per Lui&#39;s 30 Aug 2026 instruction to weight all 7 school-aligned units (U43-U49) more heavily toward Intermediate &amp; Applied ASMOPSS tiers; the 2 dropped Basic facts were rewritten as harder Applied-tier synthesis questions (n19, n20) rather than cut outright. Section C sourced as genuine cross-topic synthesis from U6/U8 (energy chain, photosynthesis) and U36 (fair-test design). Built and verified: position-balanced exact 5/5/5/5, length-margin clean after a fix pass, scoring engine verified via a Node harness (perfect run 20/20 with the new {A:2,B:6,C:12} tier split; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 30 Aug 2026: 19/20 (95%) - PASS.</strong> Section A 2/2, Section B 6/6, Section C 11/12 &mdash; Basic 2/2, Intermediate 6/6, Applied 11/12. Headline: BOTH newly-added Applied-tier questions (Q19, the three-condition life-support synthesis; Q20, the satellite-outage cross-topic synthesis) held correct, an early positive signal for the reweighting decision on its first real outing. The one miss, Q10, asked why a weather satellite&#39;s solar panels need to track the Sun as Earth rotates &mdash; Prem picked an absolute-sounding distractor rather than the correctly-scoped explanation, an isolated single-question absolute-claim trap rather than a broader pattern (no other Q10-adjacent items missed). Results saved to `Lessons\\Tests\\Results\\SCI_U043_Results_2026-08-30.json`. Confirmed next assessment: Unit 44 (Biology: Cells &amp; Cell Division, school-aligned), the second unit of this block, matching Chapter 2 of the course book.',
      status: 'done'
    },
    {
      n: 42, badge: 'linear-gradient(135deg,#1a237e,#0d1345)',
      title: 'Physics: Circuits Deep Dive &mdash; Series vs Parallel',
      tags: [
        { t:'&#127942; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'6th perfect score of the program', c:'tgreen' },
        { t:'Switch-placement contrast pair both correct', c:'tgreen' },
        { t:'SECOND unit of U41-U50 rotation (now paused)', c:'tblue' }
      ],
      note: '36th assessment of the program, the second unit test of the U41-U50 rotation block, directly following up on Unit 41&#39;s acid/base identity confusion with two fresh-scene confirming reps placed as ungraded Quick Fix screens in Lesson 1 (not graded here, since U41&#39;s findings were Chemistry content, not Physics). Two lessons on brand-new content never taught before in this program: L1 `PhysicsCircuits_Lesson_SeriesCircuits.html` teaches series circuits (one path, one break stops everything) with a spiral-maintenance warm-up from Unit 27/28 (Earth &amp; Space, untouched 4+ weeks). L2 `PhysicsCircuits_Lesson_ParallelCircuitsAndComparison.html` teaches parallel circuits (multiple paths, one branch breaking doesn&#39;t stop the others) and a direct series-vs-parallel comparison. Test `Tests\\Unit_42_Test_CircuitsSeriesVsParallel.html` (20Q, 4A/6B/10C, PASS_BAR 16) tier-tagged throughout, with a deliberately-contrasting switch-placement pair (Q13: switch before a branch split affects ALL branches; Q14: switch after the split on one branch affects only ONE branch) and Section C sourced as genuine cross-topic synthesis from U6 (energy chain, conductor/insulator) and U36 (fair-test design). Built and verified: position-balanced exact 5/5/5/5, length-margin clean, within-test and cross-corpus Jaccard clean, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 28 Aug 2026: 20/20 (100%) - PERFECT, the program&#39;s SIXTH perfect score</strong> (after U8, U21, U27, U33, U36). Section A 4/4, Section B 6/6, Section C 10/10 - tier breakdown matches section breakdown exactly, zero misses anywhere. Headline: every dedicated confirming rep and genuine cross-topic synthesis question held clean on brand-new content with no prior teaching to lean on - the energy-chain (Q11) and conductor/insulator (Q12) cross-topic questions both correct, the fair-test-design cross-topic question (Q17) and the Applied-tier trap-recognition item (Q16, &quot;one bulb dark always means the whole circuit is broken&quot; - false) both correct, Trap-Recognition Drill #6 held, and critically the deliberately-contrasting switch-placement pair (Q13/Q14) - the first real test of whether this distinction transfers cleanly - both came back correct. U41&#39;s two carried-forward findings (acid/base identity, chemical-irreversibility overgeneralization) were placed as UNGRADED Quick Fix screens per the standing convention, so their pass/fail isn&#39;t captured in this results file. Results saved to `Lessons\\Tests\\Results\\SCI_U042_Results_2026-08-28.json`. <strong>Per Lui&#39;s 28 Aug 2026 decision, the U41-U50 ASMOPSS-track rotation is now POSTPONED after only 2 of 10 units</strong> - the next 7 units pivot to align directly with Prem&#39;s actual school Science class, using his Y5 i-Science course book (7 chapters, matching &quot;next 7 units&quot;) as the curriculum source. Confirmed next assessment: Unit 43 (Earth &amp; Space: The Solar System, school-aligned), the first unit of this new block, built 28-30 Aug 2026 with tier weighting shifted to 2 Basic/6 Intermediate/12 Applied (10/30/60%) per Lui&#39;s instruction to weight all 7 school-aligned units more heavily toward Intermediate &amp; Applied ASMOPSS tiers.',
      status: 'done'
    },
    {
      n: 41, badge: 'linear-gradient(135deg,#c2185b,#00838f)',
      title: 'Chemistry: Acids, Bases &amp; Chemical vs Physical Change',
      tags: [
        { t:'&#10060; 15/20 (75%) FAIL', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'Acid/base identity confusion drove 3/5 misses', c:'torange' },
        { t:'Sieve/filter/evaporate gap actually improved', c:'tgreen' },
        { t:'FIRST unit of U41-U50 rotation', c:'tblue' }
      ],
      note: '35th assessment of the program, the first unit test of the fresh U41-U50 rotation block opened after Milestone Test 4 closed U31-U40. Brand-new topic never given dedicated coverage before: acid/base testing via litmus paper, plus the deeper evidence-based signs of chemical vs physical change, capped by a worked vinegar + baking soda reaction bridging both lessons. Lesson 1 opened with a REDESIGNED escalation device (a click-based &quot;Find the Flaw&quot; mini-game, genuinely different from two prior failed MCQ attempts) targeting the sieve/filter/evaporate critique-format gap, then confirmed 2-instance pattern from U40 Q18 and Milestone 4 Q34, plus a Biology U31 spiral-maintenance warm-up. Test `Tests\\Unit_41_Test_AcidsBasesAndChemicalChange.html` (20Q, 4A/6B/10C, PASS_BAR 16) tier-tagged throughout, with Section C sourced as genuine cross-topic synthesis from U2/U9/U36/U37/U40. Built and verified: position-balanced, length-margin clean, scoring engine verified via a Node harness. <strong>TAKEN 21 Aug 2026: 15/20 (75%) - FAIL</strong>, the first fail of the new rotation. Section A 2/4 (50%), Section B 5/6 (83%), Section C 8/10 (80%) - an inverted-difficulty pattern, easiest tier scoring worst. Five misses: Q1, Q2, Q9, Q13, Q18. Headline finding: Q1 (soil litmus test), Q2 (everyday acid ID), and Q9 (vinegar + baking soda substance types) all point the same way - a genuine ACID/BASE IDENTITY confusion, not a shaky isolated fact. Second finding: Q18 (recovering a dissolved solid) shows the sieve/filter/evaporate gap has actually IMPROVED - sieving/filtering was correctly ruled out - but overgeneralized into a new absolute claim (&quot;no method could ever recover it&quot;) instead of naming evaporation. Third finding: Q13, an isolated trap-recognition miss, mistook litmus colour intensity for a strength measurement. Overall shape: the third consecutive real-condition test where Basic tier scored softest even as Applied tier held strong (80%). Results saved to `Lessons\\Tests\\Results\\SCI_U041_Results_2026-08-21.json`. Confirmed next assessment: Unit 42 (Physics: Circuits Deep Dive - Series vs Parallel), the second unit of the U41-U50 rotation block, built 27 Aug 2026 with two fresh-scene confirming reps for the acid/base identity confusion folded into its opening Quick Fix.',
      status: 'done'
    },
    {
      n: 'M4', badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Milestone Test 4 &mdash; All Units (U31&ndash;U40)',
      tags: [
        { t:'&#9989; 36/40, 91.25/100 (91%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Beat Milestone 3 baseline (+1.3 marks)', c:'tgreen' },
        { t:'Sieve/filter critique gap now 2-instance', c:'torange' },
        { t:'New U36 bare-vocabulary decay found', c:'torange' }
      ],
      note: '34th assessment of the program, fourth milestone test, closing the U31-U40 rotation block (the tenth unit test since Milestone Test 3, per the standing 10-unit-test cadence). 40 questions, weighted marks (1.25/2.5/5, 100 total, PASS_MARKS 80), tier-tagged (Basic/Intermediate/Applied) for the first time on a milestone test. Dedicated coverage: the anther-vs-ovary/stigma confirming rep, Unit 39&#39;s 3-object air-resistance ranking rep, and Unit 40&#39;s sieve/filter/evaporate swap gap touched four times with genuinely different cognitive tasks and scenes. <strong>TAKEN 17 Aug 2026: 36/40, 91.25/100 marks (91%) - PASS</strong>, beating Milestone 3&#39;s 90/100 baseline by 1.3 marks. Section A 13/16, Section B 16/16 (perfect), Section C 7/8. Four misses: Q4, Q9, Q10, Q34. Headline findings: every confirming rep held except one - the anther/stigma rep (Q17), the 3-object ranking rep (Q30), and two of three sieve/filter/evaporate touches (Q31, Q33) all held correct, and Section B ran a perfect 16/16. A new finding surfaced: Q9 and Q10, both bare-definitional Unit 36 vocabulary (control group, anomaly), were missed even though Unit 36&#39;s OTHER signature skills (conductor/insulator, two-clue reverse-factor) held correct elsewhere in the same test - isolating this to bare terminology decay specifically. Q4 (Unit 32 radiation-across-a-vacuum) was an isolated slip with no corroborating pattern. The headline finding: Q34, the fourth and most demanding sieve/filter/evaporate touch (a multi-step critique of a flawed separating plan), was missed - the SAME critique-format failure shape as Unit 40&#39;s Q18, now a confirmed 2-instance pattern across two real tests. Results saved to `Lessons\\Tests\\Results\\SCI_M04_Results_2026-08-17.json`. Confirmed next assessment: Unit 41 (Chemistry: Acids, Bases &amp; Chemical vs Physical Change), the first unit of a fresh U41-U50 rotation block, built 18 Aug 2026 with a brand-new click-based &quot;Find the Flaw&quot; escalation device directly targeting the sieve/filter/evaporate critique-format gap.',
      status: 'done'
    },
    {
      n: 40, badge: 'linear-gradient(135deg,#6a1b9a,#4a148c)',
      title: 'Chemistry: Mixtures, Solutions &amp; Separating Materials',
      tags: [
        { t:'&#10060; 14/20 (70%) FAIL', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'Sieve-vs-filter swap drove 3 of 6 misses', c:'torange' },
        { t:'Applied tier actually strongest (90%)', c:'tgreen' },
        { t:'FOURTH &amp; FINAL unit before Milestone 4', c:'tblue' }
      ],
      note: '33rd assessment of the program, fourth and final unit test of the post-ASMOPSS 2026 rotation block (Executive Summary &sect;50) before Milestone Test 4. Covered mixtures, solutions, and the three core separating methods - sieving, filtering, and evaporating - plus dissolving/solubility. Test `Tests\\Unit_40_Test_MixturesSolutionsSeparatingMaterials.html` (20Q, 4A/6B/10C, PASS_BAR 16) was the first unit test built entirely under the mandatory tier-tagging standard, with every question carrying a Basic/Intermediate/Applied tier field and the saved results JSON reporting a tier-split array alongside the section-split. Built and verified: position-balanced, length-margin clean, cross-corpus overlap clean, hint-leak clean, scoring engine verified via a Node harness. <strong>TAKEN 16 Aug 2026: 14/20 (70%) - FAIL</strong>, the program&#39;s sixth failed unit test. Section A 3/4 (75%), Section B 2/6 (33%), Section C 9/10 (90%) - Basic 3/4, Intermediate 2/6, Applied 9/10, an inverted-difficulty pattern with the hardest tier scoring best. Six misses: Q3, Q5, Q6, Q7, Q8, Q18. Headline: a sieve-vs-filter vocabulary swap was the dominant driver, accounting for 3 of the 6 misses - Prem consistently named the wrong method when the two were both plausible in a mixed-solid scenario. A second finding: abstract trap-recognition succeeded (Q9, correct) where the identical underlying fact framed as a concrete decision failed (Q7, missed) - the vocabulary gap is decision-application-specific, not a recall gap. A third finding: an explain-the-method question succeeded (Q16) where a multi-step critique-someone-else&#39;s-method question on the same fact failed (Q18). Applied tier was actually Prem&#39;s BEST section at 90%, so the overall gap reads as narrow and vocabulary-specific rather than a broad content collapse. Results saved to `Lessons\\Tests\\Results\\SCI_U040_Results_2026-08-16.json`. Confirmed next assessment: Milestone Test 4 (All Units, U31-U40), the tenth and final unit test of this rotation block, built 16 Aug 2026 with dedicated fresh-scene coverage folding in all three findings above (four separate sieve/filter/evaporate touches across different cognitive tasks, plus the still-owed anther/ovary and 3-object-ranking confirming reps from U37-U39).',
      status: 'done'
    },
    {
      n: 39, badge: 'linear-gradient(135deg,#37474f,#20282d)',
      title: 'Physics: Gravity, Forces &amp; Working-Memory Stress Test',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Real-exam Q12 gravity regression CLOSED', c:'tgreen' },
        { t:'Real-exam Q33 magnet-flip regression CLOSED', c:'tgreen' },
        { t:'New 3-object ranking format missed', c:'torange' }
      ],
      note: '32nd assessment of the program, third unit of the post-ASMOPSS 2026 rotation (Executive Summary &sect;50) &mdash; not new content, but a deliberate spaced re-test of gravity/air-resistance and multi-step force-combination/magnet-chain skills under harder, closer-to-exam conditions, directly targeting two named real ASMOPSS 2026 findings: Q12 (a heavily-drilled gravity fact confirmed closed via Unit 21&#39;s 20/20 and the ASMOPSS 2024 retake, then still missed on exam day) and Q33 (a magnet chain solved correctly, but a near-identical chain with an added &quot;flip&quot; step missed). Lesson 1 `GravityForces_Lesson_FreeFallUnderPressure.html` (steel theme, 9 screens) opens with 2 quick confirming checks from Unit 38, recaps gravity/air-resistance, then stress-tests it with a 3-object-at-once ranking scenario and Trap-Recognition Drill #2. Lesson 2 `GravityForces_Lesson_CombiningForcesAndMagnetChains.html` covers multi-step force combination and magnet chains WITH a physical flip mid-derivation, ending &quot;Go to Test &rarr;&quot;. Test `Tests\\Unit_39_Test_GravityForcesStressTest.html` (20Q, 4A/6B/10C, PASS_BAR 16, steel theme) directly re-tests both named findings plus embeds Trap-Recognition Drill #2. Built and verified: position-balanced exact 5/5/5/5, a length-margin pass fixed 10 questions, a within-test Jaccard pass fixed 2 near-duplicates (Q6/Q11, Q6/Q16), and a NEW cross-corpus overlap check specifically against the 5 most relevant original teaching units (U21/U29/U30/U34/U35) found and fixed 4 questions (the highest, 0.48, was Q12 vs U34&#39;s own Q11) by giving each a genuinely fresh scene (Apollo 15 Moon scene, dogs-pull-sled, refrigerator magnets, toy-train couplers). Scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Per Lui&#39;s deferred request, the Unit Score History chart&#39;s overlapping per-point score-label text was also removed this build cycle (dots, pass-line, and axis labels kept). <strong>TAKEN 15 Aug 2026: 19/20 (95%) - PASS</strong>, matching Unit 38 as the strongest result of the rotation so far. Section A 4/4, Section B 6/6, Section C 9/10. Headline: BOTH deliberate real-exam re-tests held clean on the first attempt &mdash; Q1/Q14 (gravity) and Q13 (magnet-flip) all correct, strong evidence both real-exam findings were exam-day rushing rather than genuine content gaps. Trap-Recognition Drill #2 went a clean 4/4. The one miss, Q17, asked for a 3-way object ranking by fall speed (tennis ball, shuttlecock, crumpled paper) &mdash; the first time this program ever asked for a 3-object ranking rather than a 2-object comparison; Prem chose the exact reversed order, while every 2-object air-resistance question in the same test (Q1, Q5, Q9, Q14, Q18) was correct. Reads as a brand-new task format cracking on first exposure, not a regression &mdash; and gives a second, still-tentative data point to the cross-topic &quot;wrong-direction reading&quot; pattern first seen in Mock Test 1. Results saved to `Lessons\\Tests\\Results\\SCI_U039_Results_2026-08-15.json`. Confirmed next assessment: Unit Test (U40 &mdash; Chemistry: Mixtures, Solutions &amp; Separating Materials, per &sect;50, the fourth and final unit of this rotation slice before Milestone Test 4).',
      status: 'done'
    },
    {
      n: 38, badge: 'linear-gradient(135deg,#1b5e20,#2e7d32)',
      title: 'Biology: Plant Reproduction Outcomes &mdash; Fruit vs Seed',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Spaced-Retention Checkpoint 3/3', c:'tgreen' },
        { t:'Trap-recognition 4/4', c:'tgreen' },
        { t:'Multi-step-chaining slip on Q13', c:'torange' }
      ],
      note: '31st assessment of the program, second unit of the post-ASMOPSS 2026 rotation (Executive Summary &sect;50), closing the real exam&#39;s Q25 gap (ovary wall &rarr; fruit, ovule &rarr; seed). Two lessons: L1 `FruitAndSeed_Lesson_OvaryToFruitOvuleToSeed.html` opens with 2 quick confirming checks from Unit 37 (oil-fire immediate-action on a fresh campsite scene; trap-recognition strategy generalized beyond fire), then teaches what the ovary and ovule each become after fertilization plus the science fruit-vs-vegetable rule. L2 `FruitAndSeed_Lesson_SeedStructureAndDispersal.html` covers seed structure and matches a fruit&#39;s shape to its dispersal method, running Trap-Recognition Drill #3. Test `Tests/Unit_38_Test_FruitAndSeedOutcomes.html` (20Q, 4A/6B/10C, PASS_BAR 16, leaf/fruit theme) is the FIRST test built entirely under the new same-fact-pair design rule (create-new-test-pack skill G.7, added after Unit 37&#39;s Q5/Q15 finding) and embeds the program&#39;s FIRST Spaced-Retention Checkpoint. <strong>TAKEN 14 Aug 2026: 19/20 (95%), PASS</strong> &mdash; the best result of the post-ASMOPSS rotation so far. Section A 4/4, Section B 6/6, Section C 9/10 &mdash; Basic 4/4, Intermediate 6/6, Applied 9/10. All three spaced-retention items (anther/ovary/stigma roles, duckweed-style root function) came back correct, and Trap-Recognition Drill #3 went a perfect 4/4. The one miss, Q13, asked Prem to chain the full pollination-to-fruit pathway into one multi-step explanation; he attributed the fruit-forming role to the anther instead of the ovary, even though both component facts (ovary&rarr;fruit, anther/ovary team roles) tested correct in isolation elsewhere in the same test &mdash; a narrow multi-step-chaining slip, not a fresh content gap, matching a recurring shape seen with U29&#39;s force-grouping and U34&#39;s magnet-chain derivation. Results saved to `Lessons\\Tests\\Results\\SCI_U038_Results_2026-08-14.json`. Confirmed next assessment: Unit Test (U39 &mdash; Physics: Gravity, Forces &amp; Working-Memory Stress Test, per &sect;50).',
      status: 'done'
    },
    {
      n: 37, badge: 'linear-gradient(135deg,#d84315,#bf360c)',
      title: 'Chemistry: Combustion, Burning &amp; Fire Safety',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Q5/Q15 duplicate found + fixed', c:'torange' },
        { t:'Trap-recognition 4/5 on first try', c:'tgreen' },
        { t:'FIRST unit of post-ASMOPSS rotation', c:'tblue' }
      ],
      note: '30th assessment of the program, and the first unit of the post-ASMOPSS 2026 rotation (Executive Summary &sect;49-50), weighted toward Physical Science after the retrospective found Physical Science was the weakest strand (52%) carrying 69.2% of the real exam&#39;s marks. Two lessons: L1 `Combustion_Lesson_FireTriangleAndOxygen.html` teaches the fire triangle (fuel+oxygen+heat) and why oxygen, not the far more common nitrogen, actually supports burning - closing the real exam&#39;s Q30 gap. L2 `Combustion_Lesson_FireSafetyAndTrapRecognition.html` matches firefighting methods to the triangle, then teaches Trap-Recognition Drill #1 - spotting absolute/overgeneralized language (&quot;always/never/only/all&quot;) - the real exam&#39;s single highest-value miss cluster (6.25 marks), never drilled anywhere in the program before this unit. Test `Tests/Unit_37_Test_CombustionAndFireSafety.html` (20Q, 4A/6B/10C, PASS_BAR 16, flame theme) is the FIRST test in the program to tag every question with its ASMOPSS tier (Basic/Intermediate/Applied) and report tier-split results in the saved JSON alongside section-split. <strong>Process finding (caught by Lui after the build, not by any automated check): Q5 and the originally-shipped Q15 were near-duplicate questions</strong> - both an oil-pan-fire &quot;what do you do&quot; scenario with the same correct answer, reworded and pinned to different section/tier labels, violating the project&#39;s own standing uniqueness rule. Fixed same day: Q15 rewritten into a genuine Applied-tier synthesis question (why combining water and foam works faster than either alone, since each removes a different fire-triangle side), re-verified position-balanced 5/5/5/5 with zero length-margin violations and zero same-test Jaccard overlap flags. A new standing rule (`feedback-no-near-duplicate-confirming-reps.md`) now requires a same-test uniqueness pass on every future build, not just a cross-corpus check. <strong>TAKEN 13 Aug 2026 (before the fix, so Q5 and the original Q15 count as one gap confirmed twice): 17/20 (85%), PASS.</strong> Section A 4/4, Section B 5/6, Section C 8/10 - Basic 4/4, Intermediate 5/6, Applied 8/10. Headline: the &quot;never use water on an oil fire&quot; rule holds in explain-why framing (Q6, Q17 correct) but not yet in immediate-action framing (Q5/Q15 both missed); Trap-Recognition Drill #1 landed strongly on its first outing, 4 of 5 dedicated questions correct (Q11, Q12, Q14, Q17), with only the most abstract &quot;what&#39;s your strategy&quot; framing (Q20) missed. Both are light, first-pass gaps recommended as short confirming reps in U38, not a dedicated remediation unit. Results saved to `Lessons\\Tests\\Results\\SCI_U037_Results_2026-08-13.json`. Confirmed next assessment: Unit Test (U38 - Biology: Plant Reproduction Outcomes, Fruit vs Seed, per &sect;50).',
      status: 'done'
    },
    {
      n: 36, badge: 'linear-gradient(135deg,#283593,#1a237e)',
      title: 'Scientific Investigation Skills: Multi-Group Fair Tests, Data Trends &amp; Conductors',
      tags: [
        { t:'&#127942; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Conductor/insulator 3x gap CLOSED', c:'tgreen' },
        { t:'Both Mock Test 1 hard-tier fails CLOSED', c:'tgreen' },
        { t:'FINAL assessment before ASMOPSS 2026', c:'tblue' }
      ],
      note: '29th assessment of the program, a BONUS unit built and taken 8 Aug 2026, the day before ASMOPSS 2026 (9 Aug). Lui explicitly reversed the earlier &quot;don&#39;t build new content&quot; caution (&quot;dont worry it&#39;s kinda fun 4him to do all these&quot;), so this was built as a regular Unit Test via `/create-new-test-pack`, directly targeting Mock Test 1&#39;s own hard-tier (Section C) miss pattern - Q36 (a multi-condition fair test) and Q38 (a two-clue reverse-factor habitat inference) - plus the confirmed conductor/insulator 3-instance recurring gap (U34&#8594;U35&#8594;Mock Test 1). Lesson 1 `SciSkills_Lesson_FairTestsAndVariables.html` taught the &quot;clue table&quot; method for multi-group (3+) fair tests. Lesson 2 `SciSkills_Lesson_DataTrendsAndConductors.html` opened with the FOURTH escalation device of the program (a 2-bin conductor/insulator click-to-sort game built around the exact objects Prem had repeatedly missed - a steel spoon, a brass button, a steel paperclip) then covered data-trend/anomaly reading and two-clue reverse-factor inference. Test `Tests\\Unit_36_Test_ScientificInvestigationSkills.html` (20Q, 4A/6B/10C, PASS_BAR 16, indigo theme) gave 3 dedicated conductor/insulator confirming reps, fresh multi-group fair-test scenarios, two-clue reverse-factor questions, and trend/anomaly questions. Built and verified: position-balanced exact 5/5/5/5, a length-margin pass fixed 16 of 20 questions, a Jaccard overlap check fixed 3 near-duplicates, zero hint-leak flags, scoring engine verified via a Node harness (perfect run 20/20; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 8 Aug 2026: 20/20 (100%) - PERFECT, the program&#39;s FIFTH perfect score</strong> (after U8, U21, U27, U33). Section A 4/4, Section B 6/6, Section C 10/10. Headline: a clean sweep - conductor/insulator identification (the CONFIRMED 3-INSTANCE RECURRING GAP) is now CLOSED, all three dedicated confirming reps correct, the FOURTH confirmed instance of the &quot;escalate to a concrete device after 3 misses&quot; strategy working immediately. Both of Mock Test 1&#39;s hard-tier failure modes (multi-group fair-test isolation, two-clue reverse-factor inference) also confirmed closed on every dedicated question. No new watch-items surfaced. <strong>This is the FINAL assessment of the program before ASMOPSS 2026 (9 Aug 2026, tomorrow)</strong> - no further Unit Test or Milestone Test is recommended; every confirmed coaching gap identified across the program is now closed. Results saved to `Lessons\\Tests\\Results\\SCI_U036_Results_2026-08-08.json`.',
      status: 'done'
    },
    {
      n: 'MK1', badge: 'linear-gradient(135deg,#00695c,#00332c)',
      title: 'Mock Test 1 &mdash; Full Syllabus Practice',
      tags: [
        { t:'&#10060; 31/40, 77.5/100 marks (78%) FAIL by 2.5', s:'background:#fdecea;color:#c62828;font-weight:700' },
        { t:'Magnet-material + chain CONFIRMED closed', c:'tgreen' },
        { t:'Conductor/insulator URGENT 3x gap', c:'torange' },
        { t:'New wrong-direction reading pattern', c:'torange' }
      ],
      note: '27th assessment of the program, and the FIRST of up to 2 planned ASMOPSS-style mock tests, built and taken 7 Aug 2026 with 2 days left to ASMOPSS 2026 (9 Aug). NOT a real past paper &mdash; an original test written by Luikishi in the exact G4 Set B format (40 questions, 16A/16B/8C, 1.25/2.5/5 mark weighting = 100 marks total, pass bar 80), covering the FULL syllabus (U1-U35). Weighted toward the themes that recur every year across all 5 real ASMOPSS papers analysed (classification, fair-test/experiment design, light, magnetism, photosynthesis, forces, astronomy, graph/data reading) plus the program&#39;s then-open watch-items: three dedicated magnet-vs-magnetic-material questions at rising difficulty (Q6 direct, Q23 induced-magnetism, Q34 hard reverse-inference), one conductor/insulator recall question (Q10) and one electrical-safety critique (Q40), and dedicated independent/dependent/controlled-variable questions (Q3, Q20). Built and verified: position-balanced exact 10/10/10/10, zero length-margin violations after fixing 27 initially-flagged questions, a Jaccard overlap check caught and fixed 4 near-duplicates, and zero hint-leak flags. Scoring engine verified via a Python harness (perfect run 40/40 = 100 marks; all-wrong run 0/40 = 0 marks). Full 10-year-old role-play verification pass completed end-to-end. <strong>TAKEN 7 Aug 2026: 31/40, 77.5/100 marks (78%) - FAIL by just 2.5 marks, Prem&#39;s best-ever ASMOPSS-format score</strong> (up 6.3 marks over the 71.25-mark ASMOPSS 2024 retake baseline). Section A 12/16 (15/20 marks), Section B 13/16 (32.5/40 marks), Section C 6/8 (30/40 marks). Headline: BOTH of U35&#39;s open watch-items are now CONFIRMED CLOSED - magnet-vs-magnetic-material held across all three difficulty tiers including the fragile reverse-inference format that broke twice before (Q6, Q23, Q34), and the 3-magnet chain (Q33) plus the dependent/controlled-variable vocabulary (Q3, Q20) are both solid. But conductor/insulator (Q10) is now a CONFIRMED 3-INSTANCE RECURRING GAP (U34&#8594;U35&#8594;Mock Test 1) - every miss picked a metal object (a steel spoon, a brass button, a steel paperclip) instead of the real insulator, a specific misconception rather than random error, now the program&#39;s top priority. A new cross-topic &quot;wrong direction&quot; reading pattern also surfaced across Q19, Q21, and Q36 (a data-trend, a shadow-distance relationship, and a multi-condition fair test all read backwards) - an exam-strategy concern distinct from a content gap. Two further isolated misses (Q12, Q15). With only 1 day left to ASMOPSS 2026, Mock Test 2 was NOT built; instead Unit 36 (Scientific Investigation Skills), a dedicated bonus unit targeting the conductor/insulator escalation and multi-condition fair-test reading, was built and taken the same day. Results saved to `Lessons\\Tests\\Results\\MockTest1_ASMOPSS2026_FullSyllabus_Results_2026-08-07.json`.',
      status: 'done'
    },
    {
      n: 35, badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Final Gap-Closure Checkpoint',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'3-magnet chain CONFIRMED closed', c:'tgreen' },
        { t:'Magnet-material STILL partial', c:'torange' },
        { t:'FIFTH &amp; FINAL unit - plan complete', c:'tblue' }
      ],
      note: '26th assessment of the program, and the FIFTH and FINAL unit of the prediction-driven final-5-unit sequence before ASMOPSS 2026 (9 Aug - only 3 days away at build time). Review-only capstone, NO new lessons, matching the U20/U30 precedent. `Checkpoint_U35_Review.html` (gold/amber theme) opens with 8 Quick Recap Cards spanning the durable content from Units 21-30 plus U6/U34 circuits and Observation-vs-Inference, then three Priority Refreshers with embedded interactive Quick Checks: (1) a brand-new dedicated fair-test/graph-reading exam-skills refresher - a decision tree for independent/dependent/controlled variables, plus a worked beetroot-seedling bar-chart example explicitly teaching &quot;calculate the difference, don&#39;t just compare heights&quot; - never given dedicated content before despite being a recurring ASMOPSS format; (2) the magnet-vs-magnetic-material reverse-inference trap that caused U34&#39;s Q6 miss, explained explicitly with a fresh steel-washer Quick Check; (3) longer magnet chains, with a fresh 3-magnet worked example (Magnets D/E/F) that deliberately varies U34&#39;s pattern - the given pole sits at the LAST magnet&#39;s far end instead of the first, and the join pattern is REPEL-then-ATTRACT instead of U34&#39;s ATTRACT-then-ATTRACT. Test `Tests\\Unit_35_Test_FinalGapClosureCheckpoint.html` (20Q, 4A/6B/10C, PASS_BAR 16, gold theme) targets: fresh confirming reps for U34&#39;s two now-PARTIALLY-closed watch-items, using scenarios that vary the specific parameters that caused the original misses - a paperclip induced-magnetism reverse-inference question (Q11, replacing U34&#39;s washer/filings framing entirely), a stacked-toy-blocks magnet chain with a different given-position and attract/repel pattern (Q12, Red/Blue/Green blocks instead of a magnet row), plus a magnet-chain exam-strategy question (Q19); a light touch on U34&#39;s isolated Q2 conductor/insulator slip (Q3); five new dedicated fair-test/graph-reading questions (Q5, Q6, Q13, Q14, Q18) plus one general re-reading exam-strategy question (Q20); and a light resweep of durable U21-U30 content (gravity/air resistance implicitly via Section A, static induction, density/heat, speed/distance/time, seasons, combining forces, observation-vs-inference). Position distribution exact 5/5/5/5, fixed from a severe initial 1/4/8/7 skew. A length-margin pass found and fixed 11 questions over the 25% threshold. A Jaccard overlap check caught and fixed 3 near-duplicates: Q8&#39;s speed question originally echoed Unit 30&#39;s cyclist template almost word-for-word (0.615 similarity) - reworded to a cargo-ship-in-nautical-miles scenario; Q11&#39;s magnet-material question echoed the Review page&#39;s own steel-washer Quick Check (0.432) - reworded entirely into a paperclip induced-magnetism scenario testing a deeper, related concept; Q16&#39;s 3-force combining question echoed both Unit 29&#39;s sled question and Milestone Test 3&#39;s wagon question - reworded twice (first to a crate/ropes scenario, still 0.36 similarity to Milestone 3, then to a hot-air-balloon/wind-gusts scenario) before clearing the threshold entirely. A hint-leak scan found zero flags. Both SVG diagrams (the beetroot-seedling bar chart, the D/E/F magnet chain) rasterized and visually verified with no bugs found - a notably clean result after U34&#39;s two diagram bugs. Scoring engine verified via a Python harness mirroring the exact JS scoring logic (perfect run 20/20, correct 4/6/10 section split; all-wrong run 0/20). Full 10-year-old role-play verification pass completed end-to-end across both the Review page and the test - all links to source lessons confirmed valid, all worked-example derivations manually re-checked step-by-step.',
      status: 'done'
    },
    {
      n: 34, badge: 'linear-gradient(135deg,#2e7d32,#1565c0)',
      title: 'Physics: Electricity, Magnetism &amp; Forces Recap',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Magnet-vs-material PARTIALLY closed', c:'torange' },
        { t:'3-magnet chain PARTIALLY closed', c:'torange' },
        { t:'Isolated conductor/insulator slip', c:'tblue' }
      ],
      note: '25th assessment of the program, and the fourth of the final, prediction-driven 5-unit sequence before ASMOPSS 2026 (9 Aug). Lesson 1 `ElecMagForces_Lesson_CircuitsChargesAndMagnetism.html` (green, 9 screens) recaps circuits (Unit 6: complete-loop rule, conductors/insulators) and static charges (Unit 23: friction, attract/repel, induction), then introduces brand-new content directly targeting a carried-forward ASMOPSS 2024 retake watch-item - the magnet-vs-magnetic-material distinction. Being attracted to a magnet does NOT make an object a magnet itself; the test is whether it can pull OTHER magnetic objects, unaided. This was never explicitly taught despite Unit 3&#39;s strong general magnetism foundation. Lesson 2 `ElecMagForces_Lesson_MagnetChainsAndCombiningForces.html` (blue, 8 screens) teaches a harder 3-magnet chain-reading method (check ONE join at a time, every magnet has two opposite poles, a 4-step worked derivation) directly targeting the retake&#39;s magnet-pole diagram-reading regression on chains harder than Unit 30&#39;s simple 2-magnet check, then recaps forces and combining forces (same-direction adds, opposite subtracts, sort into direction-groups first for 3+ forces). Both lessons include a decision tree and 5Q practice. Test `Tests\\Unit_34_Test_ElectricityMagnetismAndForces.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers circuits/conductors/static-charge recall, two dedicated magnet-vs-magnetic-material questions (Q6, Q13), two dedicated 3-magnet-chain questions (Q11, Q12), and combining-forces reasoning - built with fresh scenarios distinct from both lessons&#39; own practice questions. Position distribution exact 5/5/5/5, fixed from a severe initial 2/9/9/0 skew across 9 questions (Q6, Q8, Q9, Q11, Q12, Q14, Q16, Q17, Q20). A length-margin pass found and fixed 12 questions over the 25% threshold. A Jaccard overlap check flagged one question (a bare N-N/S-S pole-facing recall stem, 0.54-0.56 similarity against Unit 3&#39;s original test) - reworded across 3 passes into a toy-horseshoe-magnets scenario to clear the threshold. A hint-leak check caught one definitional-hint leak (an INSULATOR question&#39;s correct option originally read &quot;a rubber insulating sleeve&quot;, echoing the tested term - reworded to &quot;a rubber bicycle grip&quot;). All three SVG diagrams (circuit loop, 3-magnet chain, combining-forces) rasterized and visually verified - two real bugs found and fixed: a caption-text-clipping bug on the combining-forces diagram (viewBox widened from 340&times;130 to 400&times;140, caption split across two lines), and a structural bug on the 3-magnet chain diagram where Magnet P was drawn at half the width of Magnets Q and R, which misplaced both join labels off the true P-Q and Q-R boundaries (fixed by redrawing all three magnets as equal-width two-pole blocks with bordered segments). A wrong-answer-key bug plus self-contradictory feedback text in Lesson 2&#39;s Practice Q1 (the magnet-chain logic pointed to North but the key said South) was found via manual re-derivation and fixed. Scoring engine verified via a Node harness (perfect run 20/20, correct 4/6/10 split; all-wrong run 0/20). Zero hint-leak flags remaining. <strong>TAKEN 6 Aug 2026: 17/20 (85%) - PASS.</strong> Section A 3/4 (75%), Section B 5/6 (83%), Section C 9/10 (90%). Headline: both retake watch-items landed as PARTIAL closures (2 of 3 dedicated questions each) rather than clean confirms. Magnet-vs-magnetic-material held for two questions but missed specifically on the &quot;what does this tell us&quot; reverse-inference format (Q6), where the wrong answer directly contradicted the question&#39;s own stated premise. The 3-magnet chain method also held for two questions but missed on the multi-step derivation (Q11). A third, isolated miss (Q2, conductor/insulator) reads as a one-off recall slip rather than a new gap. All three findings get dedicated, freshly-varied confirming reps in Unit 35 - the final Gap-Closure Checkpoint before ASMOPSS, only 3 days away. Results saved to `Lessons\\Tests\\Results\\SCI_U034_Results_2026-08-06.json`.',
      status: 'done'
    },
    {
      n: 33, badge: 'linear-gradient(135deg,#2e7d32,#1565c0)',
      title: 'Biology: Plant Structures &amp; Adaptation',
      tags: [
        { t:'&#9989; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Duckweed CONFIRMED closed', c:'tgreen' },
        { t:'Underground stems CONFIRMED closed', c:'tgreen' },
        { t:'4th perfect score of program', c:'tblue' }
      ],
      note: '24th assessment of the program, and the third of the final, prediction-driven 5-unit sequence before ASMOPSS 2026 (9 Aug). Lesson 1 `PlantAdaptations_Lesson_DesertAndWaterPlants.html` (green, 8 screens) opens with a Quick Recall of Unit 1&#39;s root/stem/leaf jobs, then teaches desert-plant adaptations (cactus: spines as reduced leaves, thick water-storing stem, wide shallow roots) and water-plant adaptations (duckweed: floating leaves, short non-anchoring roots since the water itself supports the plant) - directly targeting the ASMOPSS 2024 retake&#39;s duckweed-roots watch-item (Q25). Lesson 2 `PlantAdaptations_Lesson_UndergroundStemsCloserLook.html` (blue, 7 screens) recaps Unit 1&#39;s buds/eyes test (potato = stem, not root) then deepens it into a full tuber/bulb/rhizome/corm classification (potato/onion/ginger/taro) plus a storage-root-vs-stem-tuber contrast (sweet potato/carrot vs potato) - directly targeting the stale, 30+-unit-old underground-stems watch-item last touched in Unit 1. Both lessons include a decision tree and 5Q practice. Test `Tests\\Unit_33_Test_PlantStructuresAndAdaptation.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers desert/water adaptations, duckweed specifically, all four underground stem types, storage roots, general Unit-1 recall, and applied/fair-test reasoning - built with fresh scenarios (mint, turmeric, yam, beet, water hyacinth, garlic) distinct from both lessons&#39; own practice questions. Position distribution exact 5/5/5/5. An initial length-margin pass found 15 questions over the 25% threshold (mostly Section B/C answers carrying embedded reasoning) - rebalanced via trimming over-long correct answers and lengthening short distractors down to zero violations. A Jaccard overlap check against both new lessons caught 3 near-duplicate question stems echoing the lessons&#39; own practice wording - all three reworded with fresh scenarios (a beet-harvesting farmer, a solid-vs-layered corm cut-away, a potato sprouting in a dark cupboard). All three SVG diagrams (cactus, duckweed, tuber/bulb/rhizome/corm comparison) rasterized and visually verified - one text-clipping bug on the duckweed diagram found and fixed (viewBox widened from 320 to 400 to stop the "tiny floating leaves"/"short, dangling roots" captions running past the edge). Scoring engine verified via a Node harness (perfect run 20/20, correct 4/6/10 split; all-wrong run 0/20). Zero hint-leak flags. <strong>TAKEN 3 Aug 2026: 20/20 (100%) - PASS, PERFECT SCORE, the program&#39;s FOURTH perfect score (after U8, U21, U27).</strong> Section A 4/4 (100%), Section B 6/6 (100%), Section C 10/10 (100%). Headline: BOTH priority watch-items CONFIRMED CLOSED on the first dedicated attempt - the ASMOPSS 2024 retake&#39;s duckweed-roots gap, and the stale, 30+-unit-old underground-stem 4-way classification gap. Zero new gaps surfaced anywhere in the test. Results saved to `Lessons\\Tests\\Results\\SCI_U033_Results_2026-08-03.json`.',
      status: 'done'
    },
    {
      n: 32, badge: 'linear-gradient(135deg,#2e7d32,#1565c0)',
      title: 'Physics: Heat, Temperature &amp; Materials',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Anther/stigma/ovary CLOSED (1st try)', c:'tgreen' },
        { t:'Cold-metal illusion gap found', c:'torange' },
        { t:'Multi-transfer identification gap', c:'torange' }
      ],
      note: '23rd assessment of the program, and the second of the final, prediction-driven 5-unit sequence before ASMOPSS 2026 (9 Aug). Lesson 1 `Heat_Lesson_HeatVsTemperature.html` (green, 8 screens) opens with an ESCALATED anther/stigma/ovary Quick Fix - after the verbal-mnemonic fix failed identically twice in Unit 31 (Q8, Q16), and an independent ASMOPSS 2024 G4 Set B retake (1 Aug 2026) found the same swap on a real diagram-labelling question (Q32) - moving to a genuinely different teaching device: an interactive 3-way click-to-sort mini-game (MAKES/anther, CATCHES/stigma, BECOMES/ovary+ovule), extended from Unit 26&#39;s 2-bin stamen/pistil sorter to force explicit 3-way discrimination between all the previously-confused parts at once. Remaining screens teach heat vs temperature (bathtub-vs-teacup analogy) and measuring temperature on the Celsius scale (0&deg;C/37&deg;C/100&deg;C reference points, SVG thermometer diagram). Lesson 2 `Heat_Lesson_TransferAndMaterials.html` (blue, 7 screens) covers the three ways heat travels (conduction/convection/radiation, SVG diagram), insulators vs conductors of heat (bridging Unit 6&#39;s electrical-conductor content), and melting/freezing/boiling points including the melting-point-equals-freezing-point insight. Test `Tests\\Unit_32_Test_HeatTemperatureAndMaterials.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers heat/temperature/materials content plus two dedicated anther/stigma/ovary confirming reps - a bare-recall stigma question (Section A) and a harder 3-part applied bee-pollination ordering question (Section C) - the third consecutive escalated attempt at this fact. Position distribution exact 5/5/5/5. An initial length-margin pass found 12 questions over the 25% threshold (mostly Section C critique-style answers carrying embedded reasoning) - rebalanced via trimming over-long correct answers and lengthening short distractors down to zero violations (one numeric Celsius-value question retained a 36% margin as an accepted exception, since its option lengths are fixed by the real reference-point values). A Jaccard overlap check against both new lessons caught 2 near-duplicate question stems echoing the lesson&#39;s own practice/Quick-Check wording (the flower bare-recall question, and the boiling-point question) - both reworded with fresh phrasing. Both new SVG diagrams (thermometer, conduction/convection/radiation) rasterized and visually verified with no bugs found. Scoring engine verified via a Node harness (perfect run 20/20, correct 4/6/10 split; all-wrong run 0/20). Zero hint-leak flags. <strong>TAKEN 2 Aug 2026: 18/20 (90%) - PASS.</strong> Section A held perfect at 4/4 (100%), Section B a PERFECT 6/6 (100%), Section C 8/10 (80%). Headline: the escalated anther/stigma/ovary 3-bin sort-game Quick Fix worked cleanly on the FIRST attempt (Q1, Q11 both correct) - the third confirmed instance of the "escalate to a different teaching device" strategy working in this program. Two new gaps surfaced in Section C: Q12 (a cold-metal illusion critique - a metal spoon feels colder than a wooden spoon despite being the same temperature) and Q16 (a simultaneous multi-transfer-type identification miss - a campfire scene showing conduction, convection, and radiation all at once). Results saved to `Lessons\\Tests\\Results\\SCI_U032_Results_2026-08-02.json`.',
      status: 'done'
    },
    {
      n: 31, badge: 'linear-gradient(135deg,#2e7d32,#1565c0)',
      title: 'Biology: Classification &amp; Digestion',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Anther/ovary Quick Fix FAILED (2x)', c:'torange' },
        { t:'Germination-light RESOLVED', c:'tgreen' },
        { t:'2 new gaps: analogy-transfer, fair-test', c:'tblue' }
      ],
      note: '22nd assessment of the program, and the first of a final, prediction-driven 5-unit sequence for the last week before ASMOPSS 2026 (9 Aug). Built by cross-referencing five past ASMOPSS papers (2022/2023/2024 National Selection G4-6 + 2024/2025 G4 Set B) for recurring themes against Prem&#39;s known gaps. Two lessons: Lesson 1 opens with a Quick Fix on Milestone 3&#39;s two Biology regressions (anther-vs-ovary, germination-light bare recall) before teaching the vertebrate/invertebrate backbone split and the five vertebrate groups; Lesson 2 covers the digestive journey and enzymes, a topic confirmed never yet taught despite recurring on real ASMOPSS papers. Test: 20Q (4A/6B/10C, pass bar 16/20), position-balanced exact 5/5/5/5, zero length-margin violations, a Jaccard overlap check caught and fixed 3 near-duplicates (2 distractor options echoing Unit 11&#39;s own test, 1 flower-part question echoing Units 17/25&#39;s lesson practice), and a tag-balance sweep caught and fixed one unclosed &lt;p&gt; tag. Scoring engine verified via a Node harness (perfect run 20/20, correct 4/6/10 split; all-wrong run 0/20). <strong>TAKEN 31 Jul 2026: 16/20 (80%) - PASS, right at the pass bar.</strong> Section A held perfect at 4/4 (100%), Section B 5/6 (83%), Section C 7/10 (70%). Headline: the anther-vs-ovary Quick Fix FAILED both dedicated confirming reps, identically each time (Q8, Q16), directly motivating the escalation to Unit 32&#39;s 3-way JOB-sort mini-game. The germination-light Quick Fix, by contrast, fully RESOLVED (Q4, Q17 both correct). Two new gaps surfaced: Q15 (analogy-transfer, root hairs to villi) and Q19 (fair-test "what was kept the same" variable confusion). Results saved to `Lessons\\Tests\\Results\\SCI_U031_Results_2026-07-31.json`.',
      status: 'done'
    },
    {
      n: 'M3', badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Milestone Test 3 - All Units (U21-U30)',
      tags: [
        { t:'&#9989; 34/40, 90/100 marks (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Section C PERFECT 8/8 (2nd straight)', c:'tgreen' },
        { t:'Anther/ovary REGRESSED', c:'torange' },
        { t:'Air-resistance + induction cracked fresh', c:'tblue' }
      ],
      note: '21st assessment of the program, following the one-milestone-per-10-units pattern. 40 questions, ASMOPSS-style weighted marks (Section A 16Q &times; 1.25 = 20 marks, Section B 16Q &times; 2.5 = 40 marks, Section C 8Q &times; 5 = 40 marks, 100 total, 80 pass bar) - exact same format as Milestone Tests 1 and 2. Covers cumulative content from U21-U29 (Physics: gravity/air resistance, static electricity, speed/distance/time, energy/forces/simple machines; Biology: nutrition/vitamins, seeds/reproduction/dispersal; Chemistry: density/buoyancy/thermal expansion; Earth &amp; Space: solar system models, Earth&#39;s tilt &amp; seasons) - U30 was review-only with no new content, so its material is folded into the same U21-U29 coverage. Two carried-forward items from U30&#39;s real result get dedicated coverage: the force-for-distance bare-recall trade-off (now a CONFIRMED 2-instance recurring gap after U29&#39;s Q2 and U30&#39;s Q4) gets a bare-recall question plus applied confirming reps, and the NEW anther-vs-stigma pollen producer/receiver confusion (U30&#39;s Q7) gets a bare-recall question plus an applied bee-pollination question. U30&#39;s own two priority closures - 3-force multi-step grouping (Competition C2 Q24) and magnet-pole diagram-reading care (Competition C2 Q19b/c) - each get one confirming rep. Benchmarked against Milestone Test 2&#39;s 95/100. Built under the ANSWER-BALANCE RULE: an initial draft came in badly skewed on position ({1:5, 2:18, 3:16, 4:1}) - fixed via a new bulk position-rebalancing script (reorders each question&#39;s options to a deterministic target position while preserving the correct answer and all three distractor texts) down to an exact 10/10/10/10 split. A length-margin pass found 15 questions over the 25% threshold - fixed via targeted rewording (shortening over-long Section C critique answers, lengthening under-short ones). A Jaccard overlap check against all ten U21-U30 lesson files and all ten U21-U30 test files caught 15 near-duplicates on the first pass (several of the deliberate confirming-rep questions echoing their own source material too closely, since a milestone test resweeping prior content is a live overlap risk) - all reworded with fresh scenarios, objects, and numbers while preserving the exact skill and answer; a second overlap pass caught 4 more near-duplicates from formulaic template phrasing shared with lesson practice questions (e.g. "Using [formula], what is X?") - reworded again down to zero flags. Critically, the reword-then-reverify pass caught SIX stale cross-references the rewordings had left behind (options or "why" explanations still naming the OLD object/number from before a reword, no longer matching the updated question stem - e.g. a frisbee-and-marble question whose options still said "bowling ball"/"ping-pong ball", and four "why" fields with stale arithmetic) - all six found via a full manual line-by-line fact re-derivation (not caught by any automated check) and fixed before reaching Prem, directly following the standing project rule that rewording for overlap can silently break factual correctness. Scoring engine verified via a Node harness (perfect run 40/40 correct, 100/100 marks, correct 16/16/8 section split; all-wrong run 0/40, 0/100 marks). Full 10-year-old role-play verification pass completed end-to-end - instructions clear and actionable, no hint-leaking options anywhere, all facts accurate, nav and save mechanism confirmed. <strong>TAKEN 30 Jul 2026: 34/40, 90/100 marks (90%) - PASS</strong>, the lowest of the three milestones so far, still comfortable. Section C went a PERFECT 8/8 for the second consecutive milestone test. Three confirming reps held (force-for-distance, 3-force grouping, magnet-pole) and the anther-vs-stigma applied check passed, but the anther-vs-ovary confusion REGRESSED after being closed by Unit 30, and two previously-solid facts (air-resistance/gravity, electrostatic induction) cracked for the first time under fresh framings. Only 10 days remained to ASMOPSS at analysis time - Lui chose a prediction-driven final-5-units plan (Units 31-35 + 2 mock tests) built from five past ASMOPSS papers, over a fresh unrelated unit.',
      status: 'done'
    },
    {
      n: 30, badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Gap-Closure Checkpoint (Units 21-29 review)',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'C2 Q24 (3-force) CONFIRMED closed', c:'tgreen' },
        { t:'Magnet-pole care CONFIRMED closed', c:'tblue' },
        { t:'Force-for-distance 2x recurring gap', c:'torange' }
      ],
      note: 'Tenth and final unit of the U21-U30 gap-closure cycle, review-only - NO new lessons, following the U20 precedent. Priority target: Unit 29&#39;s new 3-force multi-step grouping gap (Q13). Also resweeps: U28&#39;s hemisphere/distance gaps (CONFIRMED CLOSED, light-touch confirming rep), the magnet-pole diagram-reading care habit (Competition C2 Q19b/c, never yet re-tested), Milestone Test 2&#39;s three isolated Section A slips, Unit 29&#39;s isolated Q2 slip, and general coverage across gravity/air resistance, static induction, density/thermal expansion, seeds/reproduction, speed/distance/time, solar system models, and mechanical energy. `Checkpoint_U30_Review.html` (gold/amber theme matching U20) opens with 10 recap cards (one per U21-U29 topic, plus a bonus U3 magnets card), each linking back to its full source lesson, followed by a Priority Refresher on combining three forces (an explicit 3-step sort-combine-subtract rulebar plus 2 Quick Checks). Test `Tests\\Unit_30_Test_GapClosureCheckpoint.html` (20Q, 4A/6B/10C, PASS_BAR 16, gold theme) resweeps all of the above, including two brand-new 3-force grouping questions (Q11, Q12) built directly off U29&#39;s Q13 miss. Position distribution exact 5/5/5/5 after fixing a drafting slip. An initial length-margin pass found 12 questions over a 25% margin (up to 140.6%) - rebalanced down to zero violations. A Jaccard overlap check against all nine U21-U29 lesson files, U3&#39;s magnet lesson, and all nine U21-U29 test files caught 5 near-duplicates - all four affected questions reworded with fresh scenarios (a sunlit glass marble, a campsite lantern, named-country hemisphere pairs, a ramp-trade framing) while preserving the exact skill tested; re-verification found zero flags remaining, and also caught a factual answer-key error one of the rewordings had introduced (a hemisphere question whose new scenario no longer matched its answer key) - fixed and re-verified before it reached Prem. Scoring engine verified via a Node harness (perfect run 20/20, all-wrong run 0/20, correct 4/6/10 section split). Full 10-year-old role-play verification pass completed end-to-end across both the Review page and the test. **Taken 27 Jul 2026: Section A 3/4, Section B 5/6, Section C 10/10 PERFECT - 18/20 (90%), PASS, matching Unit 29&#39;s result and closing out the entire U21-U30 gap-closure cycle.** Headline finding: Section C&#39;s perfect 10/10 directly validates BOTH priority targets - the two brand-new 3-force questions (Q11, Q12) confirm Competition C2&#39;s Q24 gap (force combination) is now fully CLOSED, and the magnet-pole question (Q13) confirms Competition C2&#39;s Q19b/c diagram-reading care habit is CLOSED - the first re-test of that loose end since the original competition sitting. Two misses: Q4 (force-for-distance bare recall) mirrors U29&#39;s Q2 miss exactly, now a CONFIRMED 2-instance recurring gap in abstract restatement (applied versions remain solid). Q7 is a NEW, narrower gap - anther-vs-stigma (producer vs receiver of pollen), distinct from the already-solid anther-vs-ovary distinction (Q14 correct). Both gaps get dedicated coverage in Milestone Test 3. Results saved to `Lessons\\Tests\\Results\\SCI_U030_Results_2026-07-27.json`.',
      status: 'done'
    },
    {
      n: 29, badge: 'linear-gradient(135deg,#2E7D32,#1565C0)',
      title: 'Physics: Energy, Forces &amp; Simple Machines',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Both U28 gaps CONFIRMED closed', c:'tgreen' },
        { t:'C2 Q29 CONFIRMED closed', c:'tblue' },
        { t:'New 3-force grouping gap (Q13)', c:'torange' }
      ],
      note: 'Ninth unit of the U21-U30 gap-closure cycle, extending Units 18-19&#39;s energy content and lightly introducing Competition C2&#39;s Q29 (mechanical energy calculation) plus a plain-language, non-vector introduction to Q24 (force combination). Opens with a &quot;Quick Fix from Unit 28&quot; screen (2 Quick Checks) re-drilling U28&#39;s two real-result gaps - the derive-then-flip 2-step hemisphere check, and the distance-plays-zero-role absolutism - a cross-subject Quick Fix following the U23 precedent. Lesson 1 `Energy_Lesson_SimpleMachinesAndWork.html` (green, 8 screens: pocket map, Quick Fix from Unit 28, Quick Recall from Units 10 &amp; 18, why, &quot;What Does Work Really Mean?&quot; [SVG: pushing a box that moves vs pushing a wall that doesn&#39;t, Work = Force &times; Distance moved, zero work if nothing moves, foreshadowing the hovering-helicopter idea], &quot;Simple Machines: Trading Force for Distance&quot; [SVG of a long, gentle ramp with a heavy ball and a dashed height-reference line], decision tree [lever/ramp/pulley selection], 5Q practice). Lesson 2 `Energy_Lesson_MechanicalEnergyAndCombiningForces.html` (blue, 7 screens: pocket map, Quick Recall from Lesson 1, why, &quot;Calculating Stored Energy &amp; Lifting Force&quot; [formula GPE = mass &times; 10 &times; height, Force = mass &times; 10, worked example: a 2 kg toy drone hovering 5 m, explicitly framing &quot;10&quot; as a taught simplification of gravity&#39;s real ~9.8 pulling strength, bridging U18 and U21], &quot;Combining Forces: Add or Cancel?&quot; [SVG extending U10&#39;s tug-of-war analogy: same-direction forces add fully, opposite-direction forces subtract, equal-and-opposite forces cancel completely], decision tree, 5Q practice). Test `Tests\\Unit_29_Test_EnergyForcesSimpleMachines.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers work/machine basics, GPE and lifting-force calculations, same-vs-opposite-direction force combination, an embedded Earth &amp; Space re-test of U28&#39;s derive-then-flip gap (Q10) and its distance-absolutism gap (Q18), plus Section C critique/synthesis questions (the &quot;10&quot; simplification vs exact truth, a crane-holding-still zero-work question, a 3-force combination problem, a lever/see-saw application, a pulley application, equal-opposite tow-truck cancellation, an 8kg&times;2m-vs-2kg&times;8m trick question, and a final helicopter-hovering force-vs-work synthesis question). Force-combination content deliberately excludes the real competition&#39;s vector-triangle geometry, per the Executive Summary&#39;s own prior recommendation that this is beyond G4 level. Position distribution exact 5/5/5/5 after fixing two drafting errors. An initial length-margin pass found 11 questions over a 25% margin (up to 118.8%) - rebalanced down to zero violations. A Jaccard overlap check against both new lessons caught 3 near-duplicates (all against Lesson 2&#39;s own practice questions) - all three reworded with fresh scenarios (a cliff-edge rock, a shopper&#39;s rice sack, a school sports-day box-carry); a stricter cross-unit check against Units 10, 18 &amp; 21&#39;s own lesson files found zero overlaps. Two SVG diagrams were rasterized and visually verified, with a confusing ramp-diagram wording bug and a text-overlap bug both found and fixed. Scoring engine verified via a Node harness (perfect run 20/20, all-wrong run 0/20, correct 4/6/10 section split). Full 10-year-old role-play verification pass completed end-to-end. **Taken 24 Jul 2026: Section A 3/4, Section B 6/6, Section C 9/10 - 18/20 (90%), PASS, the best result since U27&#39;s perfect score.** Headline finding: BOTH of U28&#39;s carried-forward gaps are CONFIRMED CLOSED on the first attempt - the derive-then-flip hemisphere re-test (Q10) and the distance-absolutism re-test (Q18) were both answered correctly. Competition C2&#39;s Q29 gap (mechanical energy calculation) is also CONFIRMED CLOSED - every GPE/lifting-force question, including a trick question, was correct. Two isolated misses: Q2 (an isolated recall-vs-application split on force-for-distance phrasing - the identical trade was applied correctly twice elsewhere) and Q13 (a genuinely new gap - combining THREE forces requires grouping by direction FIRST, but all three magnitudes were added together instead; every individual two-force question was correct, isolating the gap to the multi-step grouping sequence). Directly targeted by Unit 30&#39;s Priority Refresher. Results saved to `Lessons\\Tests\\Results\\SCI_U029_Results_2026-07-24.json`.',
      status: 'done'
    },
    {
      n: 28, badge: 'linear-gradient(135deg,#2E7D32,#1565C0)',
      title: 'Earth &amp; Space: Earth&#39;s Tilt &amp; the Seasons',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'C2 Q25 PARTIALLY closed', c:'torange' },
        { t:'Derive-then-flip gap found', c:'tblue' },
        { t:'Distance-absolutism gap found', c:'torange' }
      ],
      note: 'Eighth unit of the U21-U30 gap-closure cycle, extending Unit 7&#39;s astronomy content and directly targeting Competition C2&#39;s Q25 gap (hemisphere-reversed seasons). Lesson 1 `Seasons_Lesson_EarthsTiltAndSeasons.html` (green, 7 screens: pocket map, Quick Recall of Unit 7&#39;s rotation/revolution facts, why, THE TILT screen with an SVG diagram showing Earth at its June and December orbit positions and how the fixed 23.5&deg; tilt points the same hemisphere toward or away from the Sun at different times of year, a MYTH VS MECHANISM screen busting the &quot;seasons are caused by distance&quot; myth with an SVG comparing direct vs slanted sunlight rays plus the real fact that Earth is closest to the Sun in January and farthest in July, decision tree, 5Q practice). Lesson 2 `Seasons_Lesson_HemisphereReversal.html` (blue, 7 screens: pocket map, Quick Recall, why [a Scientist&#39;s Tool screen on transferring a rule to a new, unshown case], THE REVERSAL screen with a full 4-way hemisphere season-pairing table (Summer&harr;Winter, Autumn&harr;Spring), real-life applications [Christmas in Australia = summer, reversed school-holiday months, the equator exception], decision tree, 5Q practice). Test `Tests\\Unit_28_Test_EarthsTiltAndTheSeasons.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers tilt basics, applying tilt direction to hemisphere seasons, the distance myth-bust, and applied scientific-reasoning questions (critiquing claims, transferring the direct-vs-slanted-rays logic to a new context, the equator exception, day-length reasoning). Position distribution exact 5/5/5/5. An initial length-margin pass found 9 questions over a 25% margin (up to 114% on one) - rebalanced across two rounds of edits down to a max 24.1% margin, none over. A Jaccard overlap check against both new lessons caught two near-duplicate questions (echoing Lesson 2&#39;s own practice wording) - both reworded with fresh scenario framings; a stricter cross-unit check against Unit 7&#39;s own lesson files found zero overlaps. One SVG text-overlap bug (December-position labels colliding with the Earth graphic) was found via rasterization and fixed. Scoring engine verified via a Node harness (perfect run 20/20, all-wrong run 0/20, correct 4/6/10 section split). **Taken 23 Jul 2026: Section A 4/4, Section B 3/6, Section C 9/10 - 16/20 (80%), PASS, right at the pass bar.** Headline finding: Competition C2&#39;s Q25 gap (hemisphere-reversed seasons) is **PARTIALLY closed** - the reversal rule itself holds when the season word is given directly (Q12) or reasoned about abstractly (Q7, Q17, Q19), but breaks down specifically when Prem must first derive one hemisphere&#39;s season himself (from a physical description or scene) before flipping it for the other - both Q6 and Q10 were missed, with the SAME season given for both hemispheres instead of the correct opposite. A second gap: the &quot;distance doesn&#39;t cause seasons&quot; myth-bust is only partially absolute - Q9 and Q18 were both missed, with Prem still giving distance partial credit when asked point-blank whether it plays any role at all, even though the relative facts (Q11, Q13, Q16) are all solid. Both gaps are directly targeted by Unit 29&#39;s opening Quick Fix screen. Results saved to `Lessons\\Tests\\Results\\SCI_U028_Results_2026-07-23.json`.',
      status: 'done'
    },
    {
      n: 27, badge: 'linear-gradient(135deg,#2E7D32,#1565C0)',
      title: 'Earth &amp; Space: Models of the Solar System',
      tags: [
        { t:'&#9989; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'C2 Q23 (Venus phases) CLOSED', c:'tgreen' },
        { t:'Zero misses, all 3 sections', c:'tblue' },
        { t:'3rd perfect score of program', c:'torange' }
      ],
      note: 'Seventh unit of the U21-U30 gap-closure cycle, extending Unit 7&#39;s solar-system content and directly targeting Competition C2&#39;s Q23 gap (heliocentric vs geocentric models, Venus&#39;s phases). Lesson 1 `SolarSystem_Lesson_GeocentricVsHeliocentric.html` (green, 7 screens: pocket map, Quick Recall of Unit 7&#39;s Sun-centred layout, why, the old GEOCENTRIC idea with an SVG diagram and the real historical reasoning behind why it was a genuinely reasonable belief before telescopes, the new HELIOCENTRIC idea with an SVG diagram bridging directly to what Unit 7 already taught as fact and naming Copernicus, decision tree distinguishing the two models, 5Q practice). Lesson 2 `SolarSystem_Lesson_VenusPhasesEvidence.html` (blue, 7 screens: pocket map, Quick Recall, why [a Scientist&#39;s Tool screen on testing between two equally-fitting ideas via a new, different prediction], Venus showing phases like the Moon [bridging Unit 7], a two-panel SVG diagram comparing the geocentric prediction (crescent-only) against the heliocentric prediction (full range) plus Galileo&#39;s actual 1610 telescope observation, decision tree, 5Q practice). Test `Tests\\Unit_27_Test_ModelsOfTheSolarSystem.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers both models, Copernicus and Galileo, Venus&#39;s phases, and applied scientific-reasoning questions critiquing claims about the history of science. Position distribution exact 5/5/5/5. An initial length-margin pass found 12 questions with a uniquely-longest correct answer (up to 186% margin) - rebalanced down to a max ~24% margin, none over; a position-balance bug was also caught and fixed (Q20&#39;s correct answer was drafted at the wrong index). A Jaccard overlap check against both new lessons found zero near-duplicate questions. Both new SVG diagrams were rasterized and visually verified - one caption-text overflow bug found and fixed. Scoring engine verified via a Node harness (perfect run 20/20, all-wrong run 0/20, correct 4/6/10 section split). **Taken 23 Jul 2026: Section A 4/4, Section B 6/6, Section C 10/10 - 20/20 (100%), PASS, PERFECT SCORE - the program&#39;s third (after U8, U21).** Headline finding: Competition C2&#39;s Q23 gap (heliocentric vs geocentric models, Venus&#39;s phases as evidence) is CONFIRMED CLOSED - zero misses across all three sections on a topic taught for the first time this unit, beyond Unit 7&#39;s basic Sun-centred-layout fact. Results saved to `Lessons\\Tests\\Results\\SCI_U027_Results_2026-07-23.json`.',
      status: 'done'
    },
    {
      n: 26, badge: 'linear-gradient(135deg,#1565C0,#66BB6A)',
      title: 'Physics: Speed, Distance &amp; Time',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Both escalated Quick Fixes CLOSED', c:'tgreen' },
        { t:'Section C perfect 10/10', c:'tblue' },
        { t:'One isolated formula slip (Q3)', c:'torange' }
      ],
      note: 'Sixth unit of the U21-U30 gap-closure cycle, a new foundational Physics topic touching the plain-language idea behind Competition C2&#39;s Q28 (average speed) without needing the underlying algebra. Also carries two ESCALATED Quick Fixes for U25&#39;s two significant unresolved gaps - the stamen/pistil (anther-vs-ovary) confusion, CONFIRMED twice within U25&#39;s single test (Q3 bare recall, Q18 descriptive scenario), and the Iron/oxygen fact, now failed on a THIRD consecutive attempt across three different framings (U22 diet-symptom, U23 breathless-athlete, U25 blood-test) - both moved to genuinely different teaching devices rather than another quiz-style re-test, following the precedent set by U24&#39;s successful resolution of the null-result fair-test gap via a coin-flip analogy. Lesson 1 `SpeedDistanceTime_Lesson_WhatIsSpeed.html` (green, 8 screens: pocket map, an ESCALATED Iron Quick Fix using a brand-new "delivery-truck" analogy [iron atoms as trucks whose one job is carrying oxygen] with 2 quick-checks, an ESCALATED stamen/pistil Quick Fix using an interactive click-to-sort mini-game [5 flower parts sorted into STAMEN/PISTIL bins with immediate feedback, replacing passive diagram-viewing with active retrieval practice], why, the Speed = Distance &divide; Time formula with a worked example, comparing speeds with a cheetah-vs-greyhound worked example, decision tree, 5Q practice). Lesson 2 `SpeedDistanceTime_Lesson_TheDSTTriangle.html` (blue, 8 screens: pocket map, Quick Recall, why, the full Distance-Speed-Time cover-up triangle with an SVG diagram and all three rearranged formulas, worked examples including a unit-conversion caution, a NEW "Average Speed" screen explaining - without algebra - why equal-distance segments at different speeds do NOT average to the simple midpoint, decision tree, 5Q practice). Test `Tests\\Unit_26_Test_SpeedDistanceTime.html` (20Q, 4A/6B/10C, PASS_BAR 16) covers the speed formula and all three rearrangements, comparing speeds, the average-speed concept, and fair-test reasoning applied to speed comparisons, plus one re-test question each for Iron (4th framing: supplement-bottle-label) and stamen/pistil (3rd framing: mislabelled-diagram correction). Position distribution exact 5/5/5/5. An initial length-margin pass found 5 questions with a uniquely-longest correct answer (up to 90% margin) - rebalanced down to a max ~22% margin, none over. A Jaccard overlap check caught two near-duplicate calculation questions echoing lesson practice wording - both reworded with fresh vehicles/contexts. The new DST-triangle SVG diagram was rasterized and visually verified with no bugs found. Scoring engine verified via a Node harness (perfect run 20/20, all-wrong run 0/20, correct 4/6/10 section split). **Taken 22 Jul 2026: Section A 3/4, Section B 6/6, Section C 10/10 - 19/20 (95%), PASS, a strong bounce-back from U25&#39;s fail.** Headline finding: BOTH of U25&#39;s escalated Quick Fixes worked on the first attempt - the Iron re-test (Q9) and the stamen/pistil re-test (Q10) were both answered correctly, closing two significant, multi-attempt gaps in a single unit - the second confirmed instance of the "escalate to a different teaching device" principle working in this program. One isolated miss: Q3 (a bare Time-formula recall slip) did not carry into either applied time-calculation question later in the test. Results saved to `Lessons\\Tests\\Results\\SCI_U026_Results_2026-07-22.json`.',
      status: 'done'
    },
    {
      n: 25, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Biology: Seeds, Plant Reproduction &amp; Dispersal',
      tags: [
        { t:'&#9888; 14/20 (70%) FAIL', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Stamen/pistil CONFIRMED (2x)', c:'torange' },
        { t:'Iron 3rd consecutive fail', c:'torange' },
        { t:'Germination app-split found', c:'tblue' }
      ],
      note: 'Fifth unit of the U21-U30 gap-closure cycle, targeting Milestone Test 2&#39;s Q9 (germination soil-vs-warmth confusion) and Q10 (anther-vs-ovary mix-up), plus carrying forward the still-open Iron symptom-to-nutrient gap from U22/U23. Lesson 1 `Seeds_Lesson_GerminationToSeedling.html` (green, 8 screens: pocket map, an escalated Iron re-test Quick Fix screen with 2 Quick Checks split into symptom-recognition vs causal-mechanism testing - since two prior attempts [U22, U23] both defaulted to Calcium - Quick Recall of U17&#39;s germination rule, why, "The Real Reasons Behind the Rule" [WHY warmth matters via temperature-sensitive helper substances, WHY soil isn&#39;t needed yet via the seed&#39;s own stored food], a NEW "Seed to Seedling" stage-transition screen [germinating seed vs growing seedling needs], decision tree, 5Q practice). Lesson 2 `Seeds_Lesson_ReproductionAndDispersal.html` (blue, 8 screens: pocket map, Quick Recall, why, a Male vs Female flower-parts recap WITH a new labelled flower-anatomy SVG diagram directly targeting the anther-vs-ovary confusion, the full pollination-fertilization-seed cycle recap, NEW seed dispersal content [wind/animal/water] with an SVG diagram, decision tree, 5Q practice). Test `Tests\\Unit_25_Test_SeedsPlantReproduction.html` (20Q, 4A/6B/10C, PASS_BAR 16) directly re-tests M2&#39;s Q9 and Q10 gaps across multiple fresh framings, plus a third, differently-framed Iron question (a blood-test scenario) to further triangulate whether the gap is the oxygen-carrying fact itself or general symptom recognition. Position distribution exact 5/5/5/5. An initial length-margin pass found the correct answer was the longest option in 9/20 questions (one with a 101% margin) - rebalanced across one round of edits down to 6/20, all under a ~21% margin. A Jaccard overlap check against both new lessons caught three near-duplicates (a definitional pollination question, a male-team stamen question, and a water-dispersal question all echoing lesson practice wording too closely) - all three reworded with fresh framings and examples. Both new SVG diagrams (flower anatomy cross-section, seed dispersal methods) rasterized and visually verified with no bugs found. Scoring engine verified via a Node harness (20 valid questions, correct 4/6/10 section split). **Taken 21 Jul 2026: Section A 3/4, Section B 4/6, Section C 7/10 - 14/20 (70%), FAIL, ties Unit 13 as the lowest score of the program.** Headline finding: the stamen/pistil confusion is now **CONFIRMED** across two question formats in this one test (Q3 bare recall missed, Q18 descriptive scenario missed - reversed labels). The Iron/oxygen fact **failed a THIRD consecutive attempt** (Q9, blood-test scenario) with a NEW error signature - no longer the old Calcium-default guess, meaning the core fact itself, not just a guessing habit, remains unretained. Germination shows a **bare-recall-vs-application split** (Q1 correct, Q13 wrong), matching the pattern first seen in the U13&rarr;U14&rarr;U15 light-source arc - Milestone 2&#39;s Q9 germination gap is only PARTIALLY closed. Two lighter, likely isolated misses round out the result (Q10 dispersal feature, Q15 pollination vocabulary). Both major gaps escalated to genuinely different teaching approaches (a delivery-truck analogy for Iron, an interactive sorting game for stamen/pistil) in U26, following U24&#39;s successful precedent of escalating rather than repeating a lighter fix. Results saved to `Lessons\\Tests\\Results\\SCI_U025_Results_2026-07-21.json`.',
      status: 'done'
    },
    {
      n: 24, badge: 'linear-gradient(135deg,#0097A7,#4DD0E1)',
      title: 'Chemistry: Density, Buoyancy &amp; Thermal Expansion',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Q27/Q30 CONFIRMED closed', c:'tgreen' },
        { t:'Null-result gap RESOLVED (3rd attempt)', c:'tblue' },
        { t:'One light framing-specific slip (Q16)', c:'torange' }
      ],
      note: 'Fourth unit of the U21-U30 gap-closure cycle, extending U15&#39;s density/buoyancy content into calculation and temperature effects. Lesson 1 `Density_Lesson_CalculatingDensity.html` (green, 8 screens: pocket map, an ESCALATED "Quick Fix" screen for the null-result fair-test gap that has now failed to close twice [U22, U23] - a coin-flip fairness analogy plus 2 quick-checks, explicitly naming the wrong instinct before correcting it - Quick Recall of U15&#39;s density shortcuts, why, the Density = Mass &divide; Volume formula with a worked example, comparing objects the shortcuts can&#39;t handle, decision tree [shortcut vs calculate], 5Q practice). Lesson 2 `Density_Lesson_ThermalExpansionAndBuoyancy.html` (blue, 8 screens: pocket map, Quick Recall from Lesson 1, why, thermal expansion with a particle-spacing SVG diagram, why heating lowers density, buoyancy &amp; temperature with a hot-air-balloon SVG diagram and a convection-current stove-pot example, PLUS a new teaching callout on why hollow steel ships float despite solid steel being denser than water, decision tree, 5Q practice). Test `Tests\\Unit_24_Test_DensityBuoyancyThermalExpansion.html` (20Q, 4A/6B/10C, PASS_BAR 16) directly targets Competition C2&#39;s Q27 (density calculation, via a gold-ring identification question, Q19) and Q30 (buoyancy vs temperature, via Q9/Q14/Q18/Q20), plus a saucepan-lid null-result fair-test question (Q12) as the THIRD consecutive attempt at that stubborn gap. Position distribution exact 5/5/5/5. An initial length-margin pass found the correct answer was the longest option in 12/20 questions - rebalanced across two rounds of edits down to a max ~16% margin on any single question, with only 4 questions retaining a small unique-longest margin (all under 16%). A Jaccard overlap check caught four near-duplicate mass/volume calculation scenarios that too closely mirrored U24 Lesson 1&#39;s own worked examples and practice questions (a block/rock template) - all four rewritten with fresh objects (toy car, crystal, ornaments, iron ore/granite) and phrasing. Both new SVG diagrams (particle-spacing thermal-expansion diagram, hot-air-balloon buoyancy diagram) rasterized and visually verified - one label-overflow bug (the "cooler air outside" caption running past the viewBox edge) found and fixed. Scoring engine verified via a Node harness (20 valid questions, correct 4/6/10 section split). **Taken 21 Jul 2026: Section A 4/4, Section B 6/6, Section C 9/10 - 19/20 (95%), PASS, the best result since U21&#39;s perfect score.** Headline finding: Competition Q27 (density calculation) and Q30 (buoyancy vs temperature) are both **CONFIRMED CLOSED** - the gold-ring question (Q19) and the full hollow-ship/temperature/buoyancy cluster (Q9, Q14, Q18, Q20) were all answered correctly. Most significantly, **the null-result fair-test gap - stubborn across two prior remediation attempts (U22, U23) - is finally RESOLVED** (Q12, the saucepan-lid experiment, answered correctly), validating the decision to escalate to a genuinely different teaching approach (a coin-flip analogy) rather than repeating the same style of fix a third time. The one miss, Q16 (a heated sealed balloon, "heating adds mass" distractor chosen), reads as a framing-specific slip rather than a fresh gap - the identical same-mass-bigger-volume-lower-density logic was tested in Q13 and Q20, both answered correctly. Results saved to `Lessons\\Tests\\Results\\SCI_U024_Results_2026-07-21.json`.',
      status: 'done'
    },
    {
      n: 23, badge: 'linear-gradient(135deg,#F9A825,#6A1B9A)',
      title: 'Physics: Static Electricity &amp; Electric Charges',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Q17b induction CONFIRMED closed', c:'tgreen' },
        { t:'Vitamin C closed, Iron persists', c:'tblue' },
        { t:'Null-result gap 2nd consecutive miss', c:'torange' }
      ],
      note: 'Third unit of the U21-U30 gap-closure cycle, and the first static-electricity content anywhere in the program. Lesson 1 `Static_Lesson_ChargesAndFriction.html` (green, 8 screens: pocket map, a "Quick Fix from Unit 22" screen with 3 quick-checks re-drilling the symptom-to-nutrient reverse-lookup [3-step check] and the null-result fair-test teaching note, Quick Recall of U6&#39;s electrons, why, protons/electrons/neutral-vs-charged, charging-by-friction with a balloon-and-hair SVG diagram, decision tree, 5Q practice). Lesson 2 `Static_Lesson_InductionAndEverydayEffects.html` (blue, 8 screens: pocket map, Quick Recall from Lesson 1, why, electrostatic induction/polarisation with a balloon-and-paper SVG diagram [directly targets Competition C2&#39;s Q17b gap], everyday effects [balloon-on-wall, static cling, hair standing up, doorknob shock], lightning with a storm-cloud SVG diagram, decision tree, 5Q practice). Test `Tests\\Unit_23_Test_StaticElectricityElectricCharges.html` (20Q, 4A/6B/10C, PASS_BAR 16) directly targets Q17b (induction), plus embeds 3 fresh-scenario verification questions re-testing both of U22&#39;s open gaps: Q7/Q8 (symptom-to-nutrient, Vitamin C and Iron scenarios) and Q14 (null-result fair test). Built and audited under the new no-definitional-hints rule from the start: Section A uses bare-term options only (grep-checked clean for `, important for`/`, needed`/`, since` patterns). Position distribution exact 5/5/5/5. An initial length-margin pass found Section C&#39;s correct answer was the longest option in 8/10 questions - rebalanced by lengthening distractors across Q11/Q13/Q14/Q16/Q17/Q18/Q19 down to 5/10, matching the natural rate elsewhere in the test. A Jaccard overlap check caught two near-duplicates against the lesson&#39;s own practice/quick-check content (a plastic-rod-and-wool scenario, and an induction claim-correction option) - both rewritten with fresh materials/wording. SVG diagrams rasterized and visually verified (balloon/hair, balloon/paper induction, storm cloud/lightning) - all clear and accurate. Scoring engine verified via a Node harness (ALL CORRECT = 20/20 with correct 4/6/10 section split, ALL WRONG = 0/20). **Taken 20 Jul 2026: Section A 3/4, Section B 5/6, Section C 8/10 - 16/20, PASS, right at the 16/20 bar.** Headline finding: Competition Q17b (electrostatic induction) is **CONFIRMED CLOSED** - all four induction questions (Q4, Q11, Q16, Q19) answered correctly across four different framings. The "Quick Fix from Unit 22" screen partially worked: **the Vitamin C symptom-to-nutrient direction is now CLOSED** (Q7 correct, a fresh mountaineer/scurvy scenario), **but the Iron direction persists** (Q8 wrong, same Calcium-default guess as U22&#39;s Q10, despite an almost identical Quick Check scenario). More concerning: **the null-result fair-test gap failed to close for a SECOND consecutive attempt** (Q14, two identical rubbed rods with the same result, answered "throw this result away" instead of accepting it as a valid finding) - escalated to a dedicated two-rep teaching treatment in U24. Q3 (chose "charging by conduction" over "charging by friction") reads as a test-design artifact - "conduction" was never taught in either U23 lesson, and all 7 other friction-charging questions were correct; flagged as a new standing rule against untaught-vocabulary distractors. Q20 shows a narrow synthesis-level ordering slip (correctly identified both friction AND induction occurred in a two-stage scenario, but reversed which stage was which) - a new combined-scenario format, not a re-emergence of either concept individually. Results saved to `Lessons\\Tests\\Results\\SCI_U023_Results_2026-07-20.json`.',
      status: 'done'
    },
    {
      n: 22, badge: 'linear-gradient(135deg,#1565C0,#64B5F6)',
      title: 'Biology: Nutrition, Vitamins &amp; a Balanced Diet',
      tags: [
        { t:'&#9888; 15/20 (75%) FAIL', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Sections A+B 7/10', c:'tgreen' },
        { t:'Section C 8/10', c:'tblue' },
        { t:'Symptom&rarr;nutrient gap found', c:'torange' }
      ],
      note: 'Second unit of the U21-U30 gap-closure cycle. Lesson 1 `Nutrition_Lesson_NutrientsAndBalancedDiet.html` (green, 7 screens: pocket map, Quick Recall of U11&#39;s digestive system, why, the six nutrient groups [carbohydrates, protein, fats, vitamins &amp; minerals, fibre, water], a balanced-plate pie-chart SVG diagram with a food-group legend, decision tree, 5Q practice). Lesson 2 `Nutrition_Lesson_VitaminsAndMinerals.html` (blue, 8 screens: pocket map, Quick Recall from Lesson 1, why, a key-vitamins-and-minerals grid [A, C, D, calcium, iron], a Vitamin-C food-source SVG diagram, the real story of scurvy and James Lind&#39;s 1747 fair-test experiment aboard HMS Salisbury with a ship SVG diagram, decision tree, 5Q practice). Test `Tests\\Unit_22_Test_NutritionVitaminsBalancedDiet.html` (20Q, 4A/6B/10C, PASS_BAR 16) directly targets Competition C2&#39;s Q18 gap (a Vitamin C fact), plus applies the same fair-test reasoning skill (Lind&#39;s experiment) in a fresh scenario. Built answer-balance-clean from the start: position distribution exact 5/5/5/5, zero length-margin flags after one round of fixes (Q18 and Q14 initially came in over-margin, fixed by rebalancing option lengths). A Jaccard overlap check caught one real near-duplicate - test Q20 mirrored Lesson 2&#39;s own practice Q5 "eat a lot of food" claim-correction template almost exactly - rewritten into a fresh applied-assessment scenario; remaining flags (Vitamin C/Iron/Calcium option-word overlaps) are expected false positives from the small fixed vitamin/mineral vocabulary, same pattern as prior units&#39; umbra/penumbra or magnet-pole term sets. Scoring engine verified via a Node harness (ALL CORRECT = 20/20 with correct 4/6/10 section split, ALL WRONG = 0/20, MIXED matches hand calculation). **Taken 19 Jul 2026: Section A 3/4, Section B 4/6, Section C 8/10 - 15/20, FAIL, below the 16/20 pass bar, the third program fail.** Headline finding: Competition Q18 (Vitamin C) is **NOT yet confirmed closed** - a precise symptom-to-nutrient reverse-reasoning gap found (Q7, Q10, both defaulted to guessing Calcium), distinct from the solid diet-to-deficiency forward reasoning (Q9, Q19 both correct). A new fair-test null-result-interpretation gap also surfaced (Q17, Q12). **Post-hoc integrity fix (19 Jul 2026, flagged by Lui): Q2/Q3/Q4 had hint-leaking options** (a "Term, its-own-defining-clause" format) - fixed to bare-term options for all future takers; Prem&#39;s Q3/Q4 (both already correct) should be read with reduced confidence since he saw the leaked version. Both open gaps are directly targeted by Unit 23&#39;s "Quick Fix from Unit 22" screen and 3 embedded verification questions. Results saved to `Lessons\\Tests\\Results\\SCI_U022_Results_2026-07-19.json`.',
      status: 'done'
    },
    {
      n: 21, badge: 'linear-gradient(135deg,#1565C0,#64B5F6)',
      title: 'Physics: Falling Objects, Gravity &amp; Air Resistance',
      tags: [
        { t:'&#9989; 20/20 (100%) PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'All sections 100%', c:'tgreen' },
        { t:'Competition Q16/Q22 CONFIRMED closed', c:'tblue' },
        { t:'Obs-vs-inference now fully closed', c:'torange' }
      ],
      note: 'First unit of a fresh 10-unit rotation, combining Milestone 2 and Competition C2 findings into a single gap-closure plan (U21-U30). Lesson 1 `Gravity_Lesson_WhatIsGravity.html` (green, 7 screens: pocket map, Quick Recall of U10&#39;s mass-vs-weight distinction, why, what gravity does, the surprising same-fall-rate-for-every-mass fact with a strobe-style SVG diagram and a Galileo anecdote, decision tree, 5Q practice). Lesson 2 `Gravity_Lesson_AirResistanceAndFreeFall.html` (blue, 8 screens: pocket map, Quick Recall from Lesson 1, why, what air resistance is [a friction-like force], shape/surface-area SVG diagram, the real 1971 Apollo 15 hammer-and-feather Moon experiment as an SVG reveal tying both lessons together, decision tree, 5Q practice). Test `Tests\\Unit_21_Test_FallingObjectsGravityAirResistance.html` (20Q, 4A/6B/10C, PASS_BAR 16). **Taken 18 Jul 2026: 20/20 (100%), PERFECT - Section A 4/4, Section B 6/6, Section C 10/10.** Every question directly targeting Competition C2&#39;s Q16-vs-Q22 finding was answered correctly, CONFIRMING the gravity/air-resistance gap closed on the first attempt. Bonus: Q17 (an embedded observation-vs-inference question) was also correct - the third clean rep in a row since U18&#39;s refresher, upgrading that skill to fully closed. No new gaps surfaced. Results saved to `Lessons\\Tests\\Results\\SCI_U021_Results_2026-07-18.json`.',
      status: 'done'
    },
    {
      n: 'C2', badge: 'linear-gradient(135deg,#1a237e,#b71c1c)',
      title: 'ASMOPSS 2023 - Science G4-6 (2nd Round National Selection) - Real Competition Paper',
      tags: [
        { t:'&#9888; 19.5/102 - 19% - no pass bar', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Harder round - G4-6 combined', c:'torange' },
        { t:'Score staircases with curriculum level', c:'tblue' },
        { t:'Q16 vs Q22 gravity gap found', c:'tgreen' }
      ],
      note: 'A genuine ASMOPSS Thailand 2023 2nd Round National Selection paper (Science Primary, sat 1 Oct 2023), converted into an interactive, self-scoring test - real diagrams cropped from the original PDF (the bar-magnet photo, all 5 circulatory-system flow diagrams, and the muscle-tissue photo), answers verified against the official ASMOPSS answer key. <strong>This round combines Grades 4, 5 and 6 into one paper and is noticeably harder than Prem&#39;s usual G4 division</strong> - kept as a stretch/challenge paper, no pass/fail bar shown. Taken 17 Jul 2026: <strong>19.5/102 marks (19%).</strong> Score staircases cleanly by part - Part I (MCQ) 12/30 (40%), Part II (blanks) 5.5/30 (partial credit, 1/10 fully correct), Part III (essay/calc) 2/42 (0/5 fully correct) - directly tracking how far each part sits above Prem&#39;s taught G4 curriculum, not a mastery concern. Several blanks were left honestly blank ("Idk", ".", "?") rather than guessed. <strong>Headline finding: Q16 (copper vs paper falling in air, CORRECT) vs Q22 (iron ball/feather on the Moon, WRONG) reveal a half-formed gravity rule</strong> - Prem understands the with-air-resistance fall-rate rule but not yet the no-air/vacuum equal-fall-rate rule - directly targeted by U21. Other real gaps found: Q17b electrostatic induction (untaught), Q19b/c a magnet-pole diagram-reading slip, Q18 a Vitamin C fact, Q27/Q29/Q30 density/energy/buoyancy calculation extensions, Q23/Q25 heliocentric-vs-geocentric Venus phases and hemisphere-reversed seasons. Q24/Q28 (force vectors, algebra-based speed) confirmed genuinely beyond G4. Results saved to `Lessons\\Tests\\Results\\SCI_ASMOPSS2023_G4to6_NationalSelection_Results_2026-07-17.json`.',
      status: 'done'
    },
    {
      n: 'M2', badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Milestone Test 2 - All Units (U11-U20)',
      tags: [
        { t:'&#9989; 36/40 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Section B+C 32/32 PERFECT', c:'tgreen' },
        { t:'Section A 12/16', c:'tblue' },
        { t:'Both U20 open items CONFIRMED', c:'torange' }
      ],
      note: '11th assessment of the program, following Milestone Test 1&#39;s pattern of one milestone after every 10 unit tests. Taken 17 Jul 2026: <strong>36/40 (95/100 marks, 95%) - PASS</strong>, second-best milestone result after Milestone 1&#39;s 98.75/100. Section A (basic recall) 12/16 (75%) - four misses. Section B (applying) 16/16 (100%) - perfect. Section C (think like a scientist) 8/8 (100%) - perfect. <strong>Headline finding: every single Section B and Section C question was answered correctly</strong> - all four misses fell in the lowest-value Section A recall section. Both of U20&#39;s open items were directly re-tested and both came back correct: Q24 (sunny-vs-dark germination jars) and Q32 (apple/claw-marks observation-vs-inference). But a distinct germination sub-error appeared instead: Q9 (Section A, soil-vs-warmth confusion, NOT the light misconception). The other three misses (Q3 light-source, Q4 cell-wall/membrane, Q10 anther/ovary) are isolated single-fact recall slips with no shared mechanism. Results saved to `Lessons\\Tests\\Results\\SCI_M02_Results_2026-07-17.json`.',
      status: 'done'
    },
    {
      n: 20, badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Gap-Closure Checkpoint',
      tags: [
        { t:'&#9989; 16/20 (80%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 8/10', c:'tgreen' },
        { t:'Section C 8/10', c:'tblue' },
        { t:'Q30 (tides) CONFIRMED closed', c:'torange' }
      ],
      note: 'Scored 16/20 (80%) - right at the pass bar, Prem&#39;s lowest passing score of the whole cycle, and the tenth and final unit test of the post-Milestone-1 cycle. Section A (mixed gap recall) 3/4 - missed Q4 (germination requirements). Section B (applying gap concepts) 5/6 - missed Q7 (a density fast-read inversion). Section C (think like a scientist) 8/10 - missed Q15 (observation vs inference) and Q18 (germination light-vs-dark). Headline finding: every one of the 3 weighted tide questions was answered correctly, so Competition Q30 (tides) is now CONFIRMED CLOSED - the priority target of this checkpoint. But Q4 and Q18 together UPGRADE the germination "seeds don&#39;t need light" slip (first seen in U17) to a confirmed 2-instance recurring gap, so Competition Q31 is NOT yet confirmed closed. Q7 is a FOURTH confirmed instance of the recurring fast-read MORE/LESS density-inversion pattern (after U6, U10, U15). Q15 shows observation-vs-inference reasoning is still inconsistent across framings. All other previously-tracked gaps (Q9, Q3, Q2/Q17, Q10, Q29, Q14/Q7-nitrogen, Q32, Q13/Q19) were reconfirmed closed. Milestone Test 2 gives dedicated coverage to both open items. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 19, badge: 'linear-gradient(135deg,#0288D1,#4FC3F7)',
      title: 'Physics: Water Cycle',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 8/10', c:'tblue' },
        { t:'Q3 CONFIRMED closed &middot; Q30 NOT yet closed', c:'torange' }
      ],
      note: 'Scored 17/20 (85%) - above the 16/20 pass bar, ninth unit of the U11-U20 gap-closure plan. Section A (water cycle basics) 3/4 - missed Q4. Section B (applying water cycle concepts) 6/6 - perfect. Section C (think like a scientist) 8/10 - missed Q15 and Q19. The "Quick Fix from Unit 18" remediation worked on the FIRST attempt - both embedded PE/KE recap questions (Q3 standalone-definition, Q7 moving-object transformation) were answered correctly, confirming Competition Q3 (hydroelectric power) is now CLOSED. Q15 and Q19 reveal a NEW, internally consistent tide-frequency misconception: Prem currently believes tides cycle once a day (one high, one low), not roughly twice a day as taught - Competition Q30 (tides) is therefore NOT yet confirmed closed, and is the priority focus of Unit 20&#39;s Gap-Closure Checkpoint. Q4 (snow vs sleet) was an isolated bare-recall slip, not a pattern. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 18, badge: 'linear-gradient(135deg,#F9A825,#FFD54F)',
      title: 'Physics: Energy Transformations',
      tags: [
        { t:'&#9888; 15/20 (75%) FAIL', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Sections A+B 8/10', c:'tgreen' },
        { t:'Section C 7/10', c:'tblue' },
        { t:'PE/KE swap - remediation in U19', c:'torange' }
      ],
      note: 'Scored 15/20 (75%) - below the 16/20 pass bar, the SECOND fail of the whole program (after U13), eighth unit of the U11-U20 gap-closure plan. Section A (energy basics) 3/4. Section B (applying energy concepts) 5/6. Section C (think like a scientist) 7/10. All five misses (Q2, Q8, Q11, Q14, Q16) share one identical pattern: potential and kinetic energy are correctly labelled in static/isolated framings, but SWAPPED whenever the scenario is dynamic or multi-point (motion, transformation, comparing two moments in a fall/swing) - the same structural shape as U13&#39;s point-vs-broad-source inversion. Critically, all FIVE hydroelectric-specific questions (Q3, Q9, Q15, Q19, Q20 - the direct target of the real Competition paper&#39;s Q3, zero credit on the original attempt) were answered CORRECTLY: the reservoir&rarr;dam&rarr;penstock&rarr;turbine&rarr;generator engineering chain is solidly understood, only the underlying PE/KE vocabulary labelling is swapped. Competition Q3 is NOT YET confirmed fully closed pending this vocabulary fix. The observation-vs-inference refresher folded into this unit&#39;s Quick Recall (per U16/U17&#39;s confirmed pattern) worked on first use - Q13 was answered correctly. A "Quick Fix from Unit 18" remediation (recap screen + 3 quick-check questions) plus 2 fresh-scenario recap questions embedded in the test are folded into Unit 19. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 17, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Biology: Ecosystems',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 8/10', c:'tblue' },
        { t:'Q7, Q14, Q32 CONFIRMED closed', c:'torange' }
      ],
      note: 'Scored 17/20 (85%) - above the 16/20 pass bar, seventh unit of the U11-U20 gap-closure plan. Section A (ecosystems basics) 3/4 - missed Q3. Section B (applying ecosystems concepts) 6/6 - perfect. Section C (think like a scientist) 8/10 - missed Q13 and Q16. Every question targeting the real Competition paper&#39;s Q7 (air composition/nitrogen) and Q14 (pollution vs the greenhouse effect) was answered correctly, and both flower-part-labelling questions (Q32) were correct - all three gaps CONFIRMED closed. Germination (Q31) is substantially closed: both applied germination scenarios were answered correctly, and the one miss (Q3) was a bare recall slip choosing the exact "soil, light, warmth" combination the lesson flagged as the deliberate "NOT needed" surprise. Q13 (observation vs inference) is now a SECOND CONSECUTIVE unit-test miss after U16 - upgraded from "watch for recurrence" to a confirmed 2-instance recurring pattern; a refresher screen is now folded into U18&#39;s Quick Recall. Q16 (a bird pollinating a flower whose ovary later swells into a seed pod) revealed a genuinely NEW reasoning gap: Prem correctly applies the taught caution that pollination doesn&#39;t guarantee fertilization, but doesn&#39;t yet reliably apply the reverse - recognizing that visible seed-pod development IS strong positive evidence fertilization succeeded. A fair, first-exposure gap, not a repeat of taught content. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 16, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Physics: Sound',
      tags: [
        { t:'&#9989; 17/20 (85%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 8/10', c:'tblue' },
        { t:'Competition Q9 CONFIRMED closed', c:'torange' }
      ],
      note: 'Scored 17/20 (85%) - above the 16/20 pass bar, seventh unit of the U11-U20 gap-closure plan. Section A (sound basics) 4/4 - perfect. Section B (applying sound concepts) 5/6 - missed Q8. Section C (think like a scientist) 8/10 - missed Q13 and Q16. Every question targeting the real Competition paper&#39;s Q9 (speed of sound in water vs air, and the solids/liquids/gases ranking) was answered correctly, confirming that gap is now FULLY closed. Q8 and Q16 share a NEW error shape not seen in any prior unit: Prem correctly defines pitch and volume as separate properties in isolation, but unreliably maps a new scenario&#39;s underlying cause to the right one of the two - a property-misattribution pattern, distinct from the established fast-read direction-inversion pattern (U6/U10/U15). New standing coaching fix: name the physical cause first, then decide which property it maps to. Q13 (observation vs inference) was confirmed via the lesson archive to be an established cross-unit skill already taught in U15&#39;s Density lesson - an isolated recall miss, not a fresh Sound-specific gap. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 15, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Chemistry: Density &amp; Buoyancy',
      tags: [
        { t:'&#9989; 18/20 (90%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 9/10', c:'tblue' },
        { t:'Competition Q10 FULLY closed', c:'torange' }
      ],
      note: 'Scored 18/20 (90%) - comfortably above the 16/20 pass bar, fifth unit of the U11-U20 gap-closure plan. Section A (density basics) 4/4 - perfect, including the standalone Physics recap question. Section B (applying density) 5/6 - missed Q9 (oil poured on water - wrong float/sink direction), the THIRD confirmed instance of a recurring fast-read MORE/LESS inversion pattern (after U6&#39;s Q7 and U10&#39;s Q7). Section C (think like a scientist) 9/10 - missed Q16 (helium balloon gas-density generalisation), an undertrained-content gap since that generalisation was only ever taught via a short teaching note, never given a practice question. Q4 (a candle flame as a standalone point source) was answered CORRECTLY, fully closing the three-unit Competition Q10 remediation arc (U13 fail &rarr; U14 partial fix &rarr; U15 full fix). Competition Q29 and Q19 question styles were also answered correctly, confirming both closed. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 14, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Biology: Cells',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 10/10', c:'tblue' },
        { t:'Q10 partially closed - comparison vs standalone split', c:'torange' }
      ],
      note: 'Scored 19/20 (95%) - comfortably above the 16/20 pass bar, a strong recovery from Unit 13&#39;s 70% fail, fourth unit of the U11-U20 gap-closure plan. Section A (cells basics) 3/4 - missed Q4. Section B (applying cells) 6/6 - perfect. Section C (think like a scientist) 10/10 - perfect. The only miss, Q4 (a firefly as a single point source of light, standalone/non-comparison framing), was answered backwards - the same direction as U13&#39;s original inversion. But Q10 (a comparison framing: keychain flashlight vs wide lantern) was answered CORRECTLY, revealing a comparison-vs-standalone recall split: comparative reasoning about which of two sources gives a sharper/softer shadow is now reliable, but standalone recall of a single source&#39;s behaviour is not. Competition paper&#39;s Q10 gap is now classified as PARTIALLY confirmed closed - one more standalone recap question folded into Unit 15&#39;s test to verify further. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 13, badge: 'linear-gradient(135deg,#F9A825,#FFD54F)',
      title: 'Physics: Light',
      tags: [
        { t:'&#9888; 14/20 (70%) FAIL', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'Sections A+B 8/10', c:'tgreen' },
        { t:'Section C 6/10', c:'tblue' },
        { t:'Point vs broad source inverted - remediation in U14', c:'torange' }
      ],
      note: 'Scored 14/20 (70%) - below the 16/20 pass bar, the first fail of the whole program, third unit of the U11-U20 gap-closure plan. Section A (light basics) 4/4. Section B (applying light concepts) 4/6. Section C (think like a scientist) 6/10. All six misses (Q7, Q10, Q13, Q15, Q18, Q20) share one identical backwards rule: Prem believes POINT sources give soft/fuzzy shadows and BROAD sources give sharp shadows - the opposite of the taught rule - while four direct-restatement questions (Q8, Q11, Q12, Q17) were answered correctly, confirming this is a genuine one-directional misconception, not scattered slips. This means the Competition paper&#39;s Q10 gap (umbra/penumbra) is NOT yet confirmed closed. Rather than a full remediation lesson, a proportionate fix was folded into Unit 14: a dedicated "Quick Fix" recap screen plus 2 embedded verification questions in the U14 test. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 12, badge: 'linear-gradient(135deg,#37474F,#78909C)',
      title: 'Chemistry: Materials - Origins &amp; Classification',
      tags: [
        { t:'&#9989; 19/20 (95%) PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 10/10', c:'tblue' },
        { t:'Confirms Competition Q2, Q17 closed', c:'torange' }
      ],
      note: 'Scored 19/20 (95%) - comfortably above the 16/20 pass bar, second unit of the U11-U20 gap-closure plan. Section A (materials basics) 4/4. Section B (applying classification) 5/6 - missed Q8, a foam-floats-in-both-liquids question; Prem answered with the beeswax lesson example&#39;s "floats in water, sinks in oil" pattern instead of this question&#39;s own "lighter than BOTH liquids" premise - an anchoring slip on a nearby worked example, not a content gap. Section C (think like a scientist) 10/10 - a THIRD straight clean run under the ANSWER-BALANCE RULE, and every question targeting Competition Q2 (rubber/silk origin traps) and Q17 (hard/soft/floats-in-oil flowchart) was answered correctly, confirming both gaps closed. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 11, badge: 'linear-gradient(135deg,#C2185B,#F06292)',
      title: 'Biology: Human Body Systems',
      tags: [
        { t:'&#9989; 20/20 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 10/10', c:'tblue' },
        { t:'Confirms Competition Q24 closed', c:'torange' }
      ],
      note: 'Scored 20/20 (100%) - a perfect score, comfortably above the 16/20 pass bar, and the first unit of the U11-U20 gap-closure plan. Lesson 1 covered the digestive, respiratory and circulatory systems as a team; Lesson 2 went deep on breathing and gas exchange, directly building toward the real ASMOPSS 2024 competition paper&#39;s Q24 miss (gas composition in a poorly-ventilated space). Section C alone carried FOUR questions rehearsing that exact reasoning across fresh scenarios (a stuck lift, a sealed blanket, a stuffy classroom, and a claim-critique) - all four answered correctly, directly confirming the Q24 gap is closed, not just taught. Second full test scored clean under the ANSWER-BALANCE RULE (after Milestone Test 1&#39;s 8/8). Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 'C1', badge: 'linear-gradient(135deg,#1a237e,#b71c1c)',
      title: 'ASMOPSS 2024 - Science G4 (Set B) - Real Competition Paper',
      tags: [
        { t:'&#9888; 20/40 - 53% - below pass', s:'background:#ffe0b2;color:#c05621;font-weight:700' },
        { t:'13/20 misses on untaught topics', c:'tblue' },
        { t:'Only 1 clear miss on taught content', c:'tgreen' },
        { t:'Curriculum-breadth signal, not a regression', c:'torange' }
      ],
      note: 'A genuine, complete ASMOPSS 2024 Grade 4 Science competition paper (Set B, sat 4 Aug 2024 in Thailand), converted into an interactive, self-scoring test - real diagrams from the original paper, official ASMOPSS weighting (100 marks total, pass bar 80/100). Answers verified against the official ASMOPSS answer key. Sat 7 Jul 2026: <strong>20/40 questions, 52.5/100 marks (53%) - below pass.</strong> 13 of 20 misses were on topics never taught yet (sound, energy transformation, environmental science, density, germination, tides, meteor showers, detailed flower anatomy). Only 1 clear miss (a photosynthesis leaf-swap slip) was on solidly-taught content. This is a curriculum-breadth signal, not a mastery regression - see Executive Summary &sect;15 for the full miss-by-miss analysis. Directly informed the U11-U20 GAP-CLOSURE PLAN (&sect;16), which folds every one of these gap topics into the next 10 units.',
      status: 'done'
    },
    {
      n: 'M1', badge: 'linear-gradient(135deg,#DAA520,#8a6a00)',
      title: 'Milestone Test 1 - All Units (U1-U10)',
      tags: [
        { t:'&#9989; 39/40 PASS - 99% personal best', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Section A 15/16, Section B 16/16', c:'tgreen' },
        { t:'Section C 8/8 PERFECT', c:'tblue' },
        { t:'Only miss Q5', c:'torange' }
      ],
      note: 'Scored 39/40 (98.75/100 marks, 99%) - a commanding PASS above the 80/100 bar and Prem&#39;s best result of the whole program, up +26.25 marks from the 72.5/100 baseline. Section A (basic recall) 15/16 - one miss, Q5 (bacteria/fungi classification - chose Plants instead of Microorganisms), an easy-question recall slip, not a real gap (U4 Microorganisms was a separate 15/15 perfect). Section B (applying) 16/16 - perfect. Section C (think like a scientist) 8/8 - perfect, and built + verified under the new ANSWER-BALANCE RULE, so this result fully resolves the answer-length/position hint caveat flagged after U8-U10. Every original baseline gap cluster is now closed under exam-style weighted-mark conditions. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 10, badge: 'linear-gradient(135deg,#1565C0,#64B5F6)',
      title: 'Physics: Forces',
      tags: [
        { t:'&#9989; 19/20 PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Section A 4/4, Section B 5/6', c:'tgreen' },
        { t:'Section C 10/10', c:'tblue' },
        { t:'Misses Q7 (friction inversion)', c:'torange' }
      ],
      note: 'Scored 19/20 (95%) - comfortably above the 16/20 pass bar, Prem&#39;s best score since U8. Section A (force basics, contact vs non-contact) 4/4 - perfect. Section B (balanced/unbalanced forces, gravity, friction) 5/6 - missed Q7, an ice-rink friction inversion (chose the smoother/lower-friction surface when asked which has MORE friction) - the same error shape as U6&#39;s Q7 conductor/insulator inversion. Section C (think like a scientist) 10/10 - perfect. This was the FIRST unit built under the new lesson practice lock + score summary rule. <strong>Important:</strong> Prem flagged that Section C&#39;s correct answer was consistently the longest, most detailed option - a real, quantitatively-confirmed hint pattern found across U8-U10 (fixed going forward via the new ANSWER-BALANCE RULE, first applied to Milestone Test 1). U10 was the LAST unit test before Milestone Test 1 - all 10 units are now complete. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 9, badge: 'linear-gradient(135deg,#4E342E,#A1887F)',
      title: 'Chemistry: Reactions',
      tags: [
        { t:'&#9989; 18/20 PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 9/10', c:'tblue' },
        { t:'Misses Q1, Q11', c:'torange' }
      ],
      note: 'Scored 18/20 (90%) - comfortably above the 16/20 pass bar. Section A (reactions basics) 3/4 - missed Q1 (an opening-question definition slip). Section B (signs of a reaction) 6/6 - perfect. Section C (think like a scientist) 9/10 - ends a seven-straight-100% streak with one miss, Q11, a colour-change-as-proof trap in a paint-mixing framing; the equivalent reasoning in a dissolving framing (Q17) was answered correctly, so this reads as framing sensitivity rather than a reasoning gap. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 8, badge: 'linear-gradient(135deg,#00695C,#4DB6AC)',
      title: 'Biology: Photosynthesis',
      tags: [
        { t:'&#9989; 20/20 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 10/10', c:'tblue' },
        { t:'No misses', c:'torange' }
      ],
      note: 'Scored 20/20 (100%) - a perfect score, comfortably above the 16/20 pass bar, and the first test in the new 20-question format. Sections A+B (photosynthesis recipe, chlorophyll, gas exchange, factors affecting rate) 10/10. Section C (think like a scientist) 10/10 - a seventh straight 100%, held at double the previous applied-question volume with no fatigue-driven errors. Directly closed the Unit 1 Q13 / baseline Q34 leaf-bubbles-vs-photosynthesis thread - the opening Section C question re-tested that exact scenario and was answered correctly. This result confirmed the 20Q/4A-6B-10C format as permanent going forward. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 7, badge: 'linear-gradient(135deg,#4527A0,#9575CD)',
      title: 'Earth &amp; Space: Astronomy',
      tags: [
        { t:'&#9989; 15/15 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'No misses', c:'torange' }
      ],
      note: 'Scored 15/15 (100%) - a perfect score, comfortably above the 12/15 pass bar. Sections A+B (rotation/revolution, Moon phases, solar system) 10/10, fully resolving baseline Q32 (different constellations on different nights) - the very last individual question remaining anywhere on the original baseline diagnostic. Section C (think like a scientist) 5/5 - a sixth straight 100%. Earth &amp; Space jumped from 50% (untested since baseline) straight to a perfect result. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 6, badge: 'linear-gradient(135deg,#00838F,#4DD0E1)',
      title: 'Physics: Electricity &amp; Circuits',
      tags: [
        { t:'&#9989; 14/15 PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 9/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'Misses Q7', c:'torange' }
      ],
      note: 'Scored 14/15 (93%) - comfortably above the 12/15 pass bar, bounced back from Unit 5\'s dip. Missed Q7 (picked two metals - both conductors - when asked for a pair of good electrical insulators; correct answer was rubber and dry wood). Section C (think like a scientist) 5/5 - a fifth straight 100%. Baseline Q3 (initial energy form in a circuit) fully resolved - only Q32 (astronomy) remains of the entire original diagnostic. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 5, badge: 'linear-gradient(135deg,#0288D1,#4FC3F7)',
      title: 'Chemistry: States of Matter &amp; Materials',
      tags: [
        { t:'&#9989; 13/15 PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 8/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'Misses Q1, Q10', c:'torange' }
      ],
      note: 'Scored 13/15 (87%) - comfortably above the 12/15 pass bar, first non-perfect since Unit 1. Missed Q1 (named the heating pair instead of the cooling pair of changes of state) and Q10 (a two-property classification sort - opposite corner). Section C (think like a scientist) 5/5 - a fourth straight 100%. Baseline classification gap (Q16) improving but not fully closed - a recap is built into Unit 6\'s Quick Recall screen. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 4, badge: 'linear-gradient(135deg,#6D4C41,#A1887F)',
      title: 'Biology: Microorganisms',
      tags: [
        { t:'&#9989; 15/15 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'No misses', c:'torange' }
      ],
      note: 'Scored 15/15 (100%) - a perfect score, comfortably above the 12/15 pass bar. Sections A+B (what microorganisms are, decomposers, mould growth needs) 10/10, fully closing the 2025 microorganisms gap (Q40). Section C (think like a scientist) 5/5 - a third straight 100%, the last unaddressed baseline miss now resolved. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 3, badge: 'linear-gradient(135deg,#5C6BC0,#7986CB)',
      title: 'Physics: Magnetism &amp; Heat',
      tags: [
        { t:'&#9989; 15/15 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'No misses', c:'torange' }
      ],
      note: 'Scored 15/15 (100%) - a perfect score, comfortably above the 12/15 pass bar. Sections A+B (magnets/poles, conductors/insulators) 10/10, fully closing the 2025 Physics gap (Q18). Section C (think like a scientist) 5/5 - a second straight 100%, resolving 2025 Q19 (heat-conduction fair test) on brand-new content. Results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 2, badge: 'linear-gradient(135deg,#EF6C00,#FFB74D)',
      title: 'Chemistry/Matter: What Is Matter? Mass, Volume &amp; Dissolving',
      tags: [
        { t:'&#9989; 15/15 PERFECT', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 5/5', c:'tblue' },
        { t:'No misses', c:'torange' }
      ],
      note: 'Scored 15/15 (100%) - a perfect score, comfortably above the 12/15 pass bar. Sections A+B (what is matter, gases/mass/volume) 10/10, fully closing the 2025 Matter &amp; Mass gap (Q7, 11, 33). Section C (dissolving/think like a scientist) 5/5 - up from U1\'s 4/5, a second clean pass on fair-test reasoning. First unit tested in the new single-page HTML test format - results saved to Lessons\\Tests\\Results\\.',
      status: 'done'
    },
    {
      n: 1, badge: 'linear-gradient(135deg,#2E7D32,#66BB6A)',
      title: 'Biology: Plants - Parts, Water Transport &amp; Investigation',
      tags: [
        { t:'&#9989; 14/15 PASS', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'Sections A+B 10/10', c:'tgreen' },
        { t:'Section C 4/5', c:'tblue' },
        { t:'Only miss Q13', c:'torange' }
      ],
      note: 'Scored 14/15 (93%) - comfortably above the 12/15 pass bar. Plant-parts content (Sections A+B) 10/10, fully closing the 2025 Plants gap (Q20, 24, 34, 40). Applied/experiment reasoning (Section C) 4/5 - nailed the control-group (Q12) and fair-test (Q14) questions. Only miss: Q13, the leaf-bubbles/stomata idea, echoing 2025 Q34 - flagged for a quick reinforcement. Taken in the last DOCX-format unit test; HTML format starts at U2.',
      status: 'done'
    },
    {
      n: 'G4', badge: 'linear-gradient(135deg,#4527A0,#7C3AED)',
      title: 'Baseline - ASMOPSS 2025 Grade 4 Science paper',
      tags: [
        { t:'72.5 / 100 marks', s:'background:#f3e9ff;color:#4527A0;font-weight:700' },
        { t:'28 / 40 questions', c:'tpurple' },
        { t:'Loses the high-mark applied Qs', c:'torange' }
      ],
      note: '28/40 questions = <strong>72.5/100 marks</strong> (weighted 1.25/2.5/5). Lost 27.5 marks, 22.5 on the 2.5/5-mark band, almost all experiment design/interpretation. Clusters: Plants (Q20,24,34,40) and Matter &amp; Mass (Q7,11,33); scattered: circuits Q3, classification Q16, magnets Q18, heat Q19, astronomy Q32. He changed/crossed out many answers - coach him to commit to a structured first answer.',
      status: 'done'
    },
    {
      n: 'G3', badge: 'linear-gradient(135deg,#00695C,#00897B)',
      title: 'Prior - ASMOPSS 2025 Grade 3 Science (official result)',
      tags: [
        { t:'55.5 / 100 - Honorable Mention', s:'background:#e6f4ea;color:#1b5e20;font-weight:700' },
        { t:'88.66th percentile', c:'tgreen' },
        { t:'Applied 50% vs field 32%', c:'tgreen' }
      ],
      note: 'Official Grade 3 result (Aug 2025). 55.5/100, Honorable Mention, national rank 306/2,833 (field mean 38.8, about +1.3 SD). By difficulty: Basic 64%, Intermediate 54%, <strong>Applied 50% vs field 32%</strong>. By strand: <strong>Physical 66% strongest; Biology 50% weakest</strong> (largest strand); Earth/Space 50%. The Grade-4 jump to 72.5/100 shows real progress on harder material.',
      status: 'done'
    }
  ],

  priorityGaps: [
    {
      label: 'Scientific Investigation (fair tests, controls, conclusions) - established strength, keep sharp',
      pill: 'p1', pillText: 'Maintain',
      score: 'Nine results: U1 Section C 4/5 (80%), U2-U8 Section C 5/5 or 10/10 (100% each), U9 Section C 9/10 (90%) - nailed controls, mass-conservation, fair-test design and multi-step reasoning almost every time across nine different content areas. U9\'s one miss was a colour-change-as-proof framing trap, not a reasoning failure - the same logic applied correctly in a different framing (Q17). Goal remains holding this under real exam pressure on 9 Aug.',
      fillClass: 'g2', fillPct: 90
    },
    {
      label: 'Classification (sorting by properties) - improving, one slip remains',
      pill: 'p2', pillText: 'Watch',
      score: 'G4: Q16 (classification chart of objects A-D). U5\'s dedicated two-property classification lesson resolved one of two test questions on this skill (Q14 correct, Q10 missed - opposite corner on both axes). Reads as a slip, not a blind spot, since the other sort was correct.',
      fillClass: 'g2', fillPct: 75
    },
    {
      label: 'Earth &amp; Space: astronomy - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U7 scored 15/15 (100%), perfect. Baseline Q32 (different constellations on different nights) fully resolved - this was the very last individual question remaining anywhere on the original baseline diagnostic. Every baseline gap identified at diagnostic is now closed.',
      fillClass: 'g3', fillPct: 95
    },
    {
      label: 'Physics: circuits &amp; energy transfer - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U6 scored 14/15 (93%). Baseline Q3 (initial energy form in a circuit) fully resolved - complete circuits, switches, and the chemical&rarr;electrical&rarr;light/heat energy chain all mastered. One isolated miss on conductor/insulator identification (Q7), not on the circuits/energy content this gap targeted.',
      fillClass: 'g3', fillPct: 95
    },
    {
      label: 'Biology: microorganisms &amp; decomposition - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U4 scored 15/15 (100%), perfect. Baseline microorganisms miss (Q40, bread-mould) fully resolved - what microorganisms are, decomposers, and what mould needs to grow all mastered. Every clustered baseline gap is now closed.',
      fillClass: 'g3', fillPct: 95
    },
    {
      label: 'Physics: magnetism &amp; heat conduction - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U3 scored 15/15 (100%), perfect. Baseline Physics misses (Q18, Q19) fully resolved - pole rules, magnet-row reasoning, conductors vs insulators, and fair-test design for heat conduction all mastered.',
      fillClass: 'g3', fillPct: 95
    },
    {
      label: 'Matter &amp; Mass - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U2 scored 15/15 (100%), perfect. Baseline Matter &amp; Mass misses (Q7, 11, 33) fully resolved - gases have mass, mass vs volume, dissolving/conservation of mass all mastered.',
      fillClass: 'g3', fillPct: 95
    },
    {
      label: 'Biology: Plants - CLOSED &#9989;',
      pill: 'p3', pillText: 'Done',
      score: 'U1 scored 14/15 (93%), Sections A+B 10/10. Baseline Plants misses (Q20, 24, 34) resolved. The lingering leaf/stomata gas-exchange thread (Q13/Q34) is now also closed - U8 (Photosynthesis, 20/20 perfect) directly re-tested that exact scenario and Prem answered it correctly.',
      fillClass: 'g3', fillPct: 95
    }
  ]
};
