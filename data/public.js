// ─────────────────────────────────────────────────────────────
//  Reference data — published, population-level numbers only.
//  Nothing personal lives here (that's in private.enc.js).
// ─────────────────────────────────────────────────────────────

window.REF = {

  // ── Survival by completed week of birth (newest US data for each range) ──
  // 22–25 wk: Vermont Oxford Network, 22,953 infants born 2020–2022 at 636 US hospitals with level 3–4 NICUs.
  //           Edwards EM et al. Pediatrics 2024;154(4):e2024065963. Survival to discharge, all live-born infants.
  // 26–28 wk: NICHD Neonatal Research Network, 10,877 infants born 2013–2018 (Bell EF et al. JAMA 2022, Table 2).
  //           Still the newest US per-week figures for these weeks.
  // 29–36 wk: CDC/NCHS linked birth/infant death file, all US births in 2024 (NVSR 75-3, June 2026, Table 2).
  //           Survival to age 1 = 100 − infant deaths per 1,000 ÷ 10. CDC reports grouped weeks (28–31, 32–33, 34–36),
  //           and counts every baby, including those with birth defects and twins, so it's conservative for a healthy singleton.
  survival: [
    { wk: 22, pct: 24.9, n: "",          src: "von" },
    { wk: 23, pct: 52.8, n: "",          src: "von" },
    { wk: 24, pct: 71.1, n: "",          src: "von" },
    { wk: 25, pct: 82.1, n: "",          src: "von" },
    { wk: 26, pct: 87.6, n: "1608/1835", src: "bell" },
    { wk: 27, pct: 90.3, n: "1787/1979", src: "bell" },
    { wk: 28, pct: 94.0, n: "2267/2412", src: "bell" },
    { wk: 29, pct: 95.7, n: "28–31 wk group", src: "cdc" },
    { wk: 30, pct: 95.7, n: "28–31 wk group", src: "cdc" },
    { wk: 31, pct: 95.7, n: "28–31 wk group", src: "cdc" },
    { wk: 32, pct: 98.0, n: "32–33 wk group", src: "cdc" },
    { wk: 33, pct: 98.0, n: "32–33 wk group", src: "cdc" },
    { wk: 34, pct: 99.2, n: "34–36 wk group", src: "cdc" },
    { wk: 35, pct: 99.2, n: "34–36 wk group", src: "cdc" },
    { wk: 36, pct: 99.2, n: "34–36 wk group", src: "cdc" }
  ],
  survivalSrc: {
    von:  "Vermont Oxford Network · born 2020–22 · 636 US hospitals",
    bell: "NICHD Neonatal Research Network · born 2013–18",
    cdc:  "CDC · every US birth in 2024 · survival to age 1"
  },

  // ── Outcome mix by completed week (each baby counted once, most severe category) ──
  // Manuck 2016, Table 3 (births 2008–2011). Still the most detailed week-by-week US breakdown of complications
  // and hospital stay across 23–36 weeks; newer studies report survival but not this per-week detail. major = IVH III/IV, seizures, HIE, NEC II/III, BPD, or PPHN.
  // minor = treated hypotension, IVH I/II, NEC I, RDS, or treated jaundice.
  // los = median hospital stay for survivors, days (Table 5).
  outcomes: [
    { wk: 23, death: 44.2, major: 44.2, minor: 9.3,  none: 2.3,  los: 120 },
    { wk: 24, death: 31.6, major: 52.6, minor: 15.8, none: 0.0,  los: 101.5 },
    { wk: 25, death: 12.1, major: 54.8, minor: 31.5, none: 1.6,  los: 91 },
    { wk: 26, death: 11.2, major: 52.1, minor: 34.9, none: 1.8,  los: 82 },
    { wk: 27, death: 8.2,  major: 40.3, minor: 48.4, none: 3.1,  los: 68 },
    { wk: 28, death: 2.0,  major: 21.9, minor: 73.5, none: 2.6,  los: 58 },
    { wk: 29, death: 1.9,  major: 22.5, minor: 69.0, none: 6.6,  los: 50 },
    { wk: 30, death: 1.5,  major: 13.7, minor: 78.6, none: 6.1,  los: 40 },
    { wk: 31, death: 1.0,  major: 7.1,  minor: 81.7, none: 10.3, los: 32 },
    { wk: 32, death: 0.2,  major: 8.7,  minor: 76.3, none: 14.9, los: 22 },
    { wk: 33, death: 0.2,  major: 4.2,  minor: 63.5, none: 32.1, los: 15 },
    { wk: 34, death: 0.0,  major: 4.4,  minor: 51.0, none: 44.6, los: 10 },
    { wk: 35, death: 0.0,  major: 2.8,  minor: 27.2, none: 69.9, los: 3 },
    { wk: 36, death: 0.0,  major: 1.8,  minor: 15.9, none: 82.4, los: 3 }
  ],

  // ── Specific complications, 22–28 wk (Bell 2022, Table 3) ──
  // % of survivors (IVH, NEC >12 h; sepsis >3 d; ROP of those examined; BPD 2–3 of those graded).
  complications: [
    { wk: 22, ivh: 38.2, nec: 11.9, sepsis: 46.2, rop: 31.4, bpd: 76.6 },
    { wk: 23, ivh: 36.4, nec: 15.2, sepsis: 41.0, rop: 38.1, bpd: 55.9 },
    { wk: 24, ivh: 24.6, nec: 11.6, sepsis: 33.5, rop: 31.8, bpd: 48.9 },
    { wk: 25, ivh: 17.3, nec: 11.5, sepsis: 25.6, rop: 19.1, bpd: 36.6 },
    { wk: 26, ivh: 11.5, nec: 8.1,  sepsis: 18.4, rop: 10.2, bpd: 29.8 },
    { wk: 27, ivh: 7.5,  nec: 7.2,  sepsis: 12.7, rop: 4.4,  bpd: 21.7 },
    { wk: 28, ivh: 5.3,  nec: 5.4,  sepsis: 7.7,  rop: 2.0,  bpd: 12.4 }
  ],
  complicationLabels: {
    ivh:    ["Severe brain bleed", "IVH grade III–IV"],
    nec:    ["Bowel inflammation", "NEC stage ≥ IIA"],
    sepsis: ["Late-onset infection", "Sepsis / meningitis"],
    rop:    ["Severe eye disease", "ROP stage ≥ 3"],
    bpd:    ["Chronic lung disease", "BPD grade 2–3 at 36 wk"]
  },

  // ── Size by week ──
  // grams: Hadlock FP et al. Radiology 1991;181:129-133 (50th percentile EFW; SD ≈ ±12.7%).
  //        Old, but it's still the US standard: SMFM Consult #52 (2020, reaffirmed 2024) recommends Hadlock,
  //        and it's what ultrasound software uses for the percentile on scan reports, so the chart matches the reports.
  // inches: typical crown-to-heel length (approximate, commonly cited reference values).
  size: [
    { wk: 20, g: 331,  in: 10.1, fruit: "🍌", name: "a banana", fe: "📺", fun: "As long as a TV remote from 1998, the one with 60 buttons nobody touched" },
    { wk: 21, g: 399,  in: 10.5, fruit: "🥕", name: "a big carrot", fe: "🎮", fun: "As heavy as two original Game Boys, Tetris loaded" },
    { wk: 22, g: 478,  in: 10.9, fruit: "🥭", name: "a large mango", fe: "🏈", fun: "As long as an NFL football" },
    { wk: 23, g: 568,  in: 11.4, fruit: "🌽", name: "an ear of corn", fe: "👟", fun: "As long as a men's size 10 sneaker" },
    { wk: 24, g: 670,  in: 11.8, fruit: "🍠", name: "a big sweet potato", fe: "📱", fun: "As heavy as a 12.9-inch iPad Pro" },
    { wk: 25, g: 785,  in: 13.6, fruit: "🥬", name: "a head of napa cabbage", fe: "🍞", fun: "As heavy as a loaf of bakery sourdough. Fitting: she's been proofing for months" },
    { wk: 26, g: 913,  in: 14.0, fruit: "🌿", name: "a bunch of scallions", fe: "🐶", fun: "As heavy as a 2-lb bag of Myka's treats (don't tell Myka)" },
    { wk: 27, g: 1055, in: 14.4, fruit: "🥦", name: "a head of cauliflower", fe: "💧", fun: "As heavy as a full 1‑liter Nalgene, stickers included", dev: "Coming next week: her eyelids can partly open, and her nervous system starts driving practice breathing movements you can see on ultrasound." },
    { wk: 28, g: 1210, in: 14.8, fruit: "🍆", name: "a large eggplant", fe: "💻", fun: "As heavy as a 13-inch MacBook Air, and warmer", dev: "Eyelids can partly open, and her nervous system can now help regulate body temperature and drive practice breathing movements." },
    { wk: 29, g: 1379, in: 15.2, fruit: "🎃", name: "a butternut squash", fe: "🎳", fun: "A bowling pin: same height, about the same weight", dev: "She can kick, stretch and make grasping movements. You may notice a pattern to her active times." },
    { wk: 30, g: 1559, in: 15.7, fruit: "🥬", name: "a large cabbage", fe: "🥾", fun: "As heavy as a pair of work boots", dev: "Her eyes can open wide, she may have a good head of hair, and her bone marrow has started making red blood cells." },
    { wk: 31, g: 1751, in: 16.2, fruit: "🥥", name: "a coconut", fe: "⚓", fun: "As long as a small boat fender", dev: "Most major development is complete. From here, the big job is gaining weight fast." },
    { wk: 32, g: 1953, in: 16.7, fruit: "🥔", name: "a jicama", fe: "🐕", fun: "As heavy as a chihuahua, and probably about as opinionated", dev: "Toenails are visible, and the soft downy hair (lanugo) is starting to fall off." },
    { wk: 33, g: 2162, in: 17.2, fruit: "🍍", name: "a pineapple", fe: "🍳", fun: "As heavy as a 10-inch cast-iron skillet. Lift with your legs", dev: "Her pupils can change size in response to light. Bones are hardening, but her skull stays soft and flexible for birth." },
    { wk: 34, g: 2377, in: 17.7, fruit: "🍈", name: "a cantaloupe", fe: "🌾", fun: "As heavy as a 5-lb bag of flour. She's on the rise", dev: "Fingernails have reached her fingertips." },
    { wk: 35, g: 2595, in: 18.2, fruit: "🍈", name: "a honeydew melon", fe: "💻", fun: "As heavy as a 16-inch MacBook Pro plus its charger", dev: "She fills most of the space now, so moves feel more like rolls and stretches than kicks. They should still be frequent." },
    { wk: 36, g: 2813, in: 18.7, fruit: "🥬", name: "a head of romaine", fe: "🍖", fun: "As heavy as a pork shoulder ready for the smoker. Also cooking low and slow", dev: "Fat is filling in under her skin and her limbs are getting chubby. Most babies have turned head down by now." },
    { wk: 37, g: 3028, in: 19.1, fruit: "🌿", name: "a bunch of Swiss chard", fe: "🐈", fun: "As heavy as a small, extremely calm house cat", dev: "Early term. She can grasp firmly, and her head may start moving down into the pelvis." },
    { wk: 38, g: 3236, in: 19.6, fruit: "🧅", name: "a leek", fe: "🧴", fun: "As heavy as the big jug of laundry detergent. Foreshadowing", dev: "Her head and belly are about the same size around. Toenails reach the tips and most of the lanugo is gone." },
    { wk: 39, g: 3435, in: 20.0, fruit: "🍉", name: "a mini watermelon", fe: "🎮", fun: "About three and a half original Game Boys, end to end", dev: "Full term. Her chest is growing and fat is being added all over to keep her warm after birth." },
    { wk: 40, g: 3619, in: 20.2, fruit: "🎃", name: "a small pumpkin", fe: "🎳", fun: "As heavy as an 8-lb bowling ball. Ready to roll", dev: "Due date. Healthy babies come in a wide range of sizes, and most arrive within two weeks either side." }
  ],

  // Everyday objects by weight (approximate) — nearest one is shown.
  objects: [
    { g: 370,  e: "🥤", name: "a can of soda" },
    { g: 454,  e: "☕", name: "a 1-lb bag of coffee beans" },
    { g: 620,  e: "🏀", name: "a basketball" },
    { g: 800,  e: "🥫", name: "two cans of soup" },
    { g: 1000, e: "💧", name: "a 1-liter bottle of water" },
    { g: 1300, e: "🍷", name: "a full bottle of wine" },
    { g: 1600, e: "🍍", name: "a big pineapple" },
    { g: 1900, e: "🥛", name: "a half-gallon of milk" },
    { g: 2270, e: "🌾", name: "a 5-lb bag of flour" },
    { g: 2500, e: "🍳", name: "a 10-inch cast-iron skillet" },
    { g: 2800, e: "🍖", name: "a 6-lb pork shoulder" },
    { g: 3200, e: "🎳", name: "a light bowling ball" },
    { g: 3600, e: "🥛", name: "almost a gallon of milk" }
  ],

  // ── Daily tips. Picked by day from the ones whose week range includes today. ──
  tips: [
    { from: 27, to: 36, t: "Tdap window is open (27–36 weeks). ACOG recommends it every pregnancy so pertussis antibodies cross to the baby before birth — ask at the next OB visit if it isn't done.", s: "ACOG 2026 Maternal Immunization Schedule" },
    { from: 30, to: 36, t: "RSV options are one or the other, not both: Abrysvo for Mom at 32w0d–36w6d, or an antibody shot for the baby after birth (nirsevimab, or clesrovimab, which was added in 2025). For 2026–27, ACOG widened the pregnancy window to Sept 1–Mar 1.", s: "ACOG 2026–27 respiratory season guidance; MMWR 2025 (clesrovimab)" },
    { from: 28, to: 40, t: "Learn her movement pattern. A common method: time how long 10 movements take, same time each day. If movement drops off from her normal, call L&D that day — don't wait until morning.", s: "NIH StatPearls: Decreased Fetal Movement" },
    { from: 27, to: 40, t: "Go to sleep on your side from 28 weeks. Back-sleeping in late pregnancy was linked to higher stillbirth risk in observational studies. Waking up on your back is fine — just roll over.", s: "RCOG; Heazell et al., EClinicalMedicine 2018" },
    { from: 20, to: 40, t: "Preeclampsia warning signs: headache that won't go away, spots or blurry vision, pain under the right ribs, sudden face/hand swelling, shortness of breath. Any of these = call now.", s: "ACOG: Preeclampsia and High Blood Pressure FAQ" },
    { from: 26, to: 37, t: "Practice vs. real: Braxton Hicks are irregular and fade with rest, water, or a position change. True labor gets regular, closer, and stronger. Time them start-to-start.", s: "ACOG FAQ: How to Tell When Labor Begins" },
    { from: 24, to: 34, t: "If preterm birth ever looks likely before 34 weeks, a steroid course (betamethasone) 24–48 hours before birth cuts breathing problems and brain bleeds. It's the single biggest lever — good to know the word.", s: "ACOG CO 713: Antenatal Corticosteroids" },
    { from: 24, to: 32, t: "Before 32 weeks, magnesium sulfate given ahead of an imminent preterm birth lowers the risk of cerebral palsy. Another term worth recognizing if L&D mentions it.", s: "ACOG CO 455: Magnesium Sulfate for Neuroprotection" },
    { from: 26, to: 36, t: "Ask which NICU level the delivery hospital has. Babies under 32 weeks generally do best at a Level III or IV unit. Know where you'd go if things moved early.", s: "AAP Policy: Levels of Neonatal Care (2023)" },
    { from: 27, to: 34, t: "Pick a pediatrician now. Many offer free prenatal meet-and-greets, and the hospital will ask who it is. Ask about their approach to your vaccine schedule plans up front.", s: "AAP HealthyChildren.org" },
    { from: 20, to: 40, t: "Heartburn: smaller meals, stay upright 2–3 hours after eating, raise the head of the bed. Calcium-carbonate antacids are generally considered OK — confirm with the OB.", s: "ACOG FAQ: Problems of the Digestive System" },
    { from: 20, to: 40, t: "Safe sleep setup: baby on her back, firm flat surface, nothing else in the bassinet, in your room for at least the first 6 months. No inclined sleepers or loungers.", s: "AAP Safe Sleep Policy (2022)" },
    { from: 28, to: 40, t: "Vitamin K at birth isn't a vaccine — it prevents rare but dangerous bleeding in newborns. AAP recommends it for every baby, separate from any vaccine timing choices.", s: "AAP Policy: Vitamin K (2022)" },
    { from: 28, to: 38, t: "Decide on cord blood before delivery. ACOG encourages free public donation; private banking isn't routinely recommended. Either requires setup in advance.", s: "ACOG CO 771: Umbilical Cord Blood Banking" },
    { from: 30, to: 40, t: "Line up help for the first two weeks home — meals, Myka walks, night support. ACOG recommends a postpartum check-in within 3 weeks of birth.", s: "ACOG CO 736: Optimizing Postpartum Care" },
    { from: 20, to: 40, t: "Leg cramps at night: stretch calves before bed (pull toes toward shins), stay hydrated, and keep moving during the day within the activity limits.", s: "ACOG FAQ: Back Pain / Leg Cramps" },
    { from: 26, to: 40, t: "Mild ankle swelling late in the day is normal — feet up, side lying. Sudden swelling of the face or hands, or one leg much bigger than the other, is a call.", s: "ACOG FAQ" },
    { from: 32, to: 37, t: "Write a one-page birth preferences sheet and go over it at a ~34-week visit. Include what you'd want if she arrives early (NICU, donor milk, skin-to-skin).", s: "Practical" },
    { from: 20, to: 40, t: "Free Count the Kicks app makes daily movement tracking a 2-minute habit and keeps a history you can show the OB.", s: "CountTheKicks.org" },
    { from: 27, to: 40, t: "If movement ever feels noticeably less than her normal, have a cold drink, lie on your left side and count. If it still seems low, go to L&D; don't wait until the next appointment.", s: "ACOG / NIH StatPearls" },
    { from: 28, to: 40, t: "Leg swelling in one leg more than the other, with pain or warmth, can be a blood clot. Pregnancy raises the risk; that one's a same-day call.", s: "ACOG FAQ" },
    { from: 27, to: 40, t: "Iron needs nearly double in pregnancy. Third-trimester anemia is common; the 28-week labs usually check for it.", s: "ACOG FAQ: Nutrition During Pregnancy" },
    { from: 27, to: 40, t: "Aim for about 8–12 cups of fluid a day. Dark urine is the simple check that you're behind.", s: "ACOG FAQ: Nutrition During Pregnancy" },
    { from: 27, to: 40, t: "Shortness of breath from a growing uterus is normal. Sudden shortness of breath, chest pain or a racing heart is not; call right away.", s: "ACOG" },
    { from: 27, to: 40, t: "Food safety still matters: skip deli meats unless heated until steaming, unpasteurized cheeses and raw sprouts (listeria risk).", s: "ACOG / CDC" },
    { from: 27, to: 40, t: "Fish 2–3 servings a week from low-mercury choices (salmon, shrimp, cod, tilapia) is good for her brain. Skip swordfish, king mackerel and bigeye tuna.", s: "FDA / EPA advice about eating fish" },
    { from: 27, to: 40, t: "Caffeine: under 200 mg a day (about one 12-oz coffee) is the official line. NIH cohort data found even ~50 mg a day linked to slightly smaller babies who stayed a bit shorter at ages 4–8. It's observational and the gaps are small, but less is probably better.", s: "ACOG CO 462; Gleason et al., JAMA Netw Open 2021 & 2022" },
    { from: 28, to: 40, t: "Lying flat on your back late in pregnancy can make you dizzy as the uterus presses on a big vein. Roll to your side and it passes.", s: "ACOG FAQ" },
    { from: 30, to: 40, t: "Colostrum may leak from late pregnancy on. Normal, and a sign the milk factory is warming up.", s: "AAP HealthyChildren" },
    { from: 30, to: 40, t: "Ask about delayed cord clamping. ACOG says at least 30–60 seconds. For preterm babies, a 2023 Lancet analysis of 48 trials found deferred clamping cut deaths before discharge, and longer waits (2+ minutes) looked best.", s: "ACOG CO 814; Seidler et al., Lancet 2023 (iCOMP)" },
    { from: 32, to: 40, t: "Nesting energy is real. Use it for the jobs that matter (car seat, bag, freezer meals), not for repainting the nursery at 37 weeks.", s: "Practical" },
    { from: 33, to: 40, t: "Pick up the hospital pre-registration paperwork and insurance pre-authorization now, so none of it happens in triage.", s: "Practical" },
    { from: 37, to: 42, t: "Water breaking can be a gush or a slow trickle. Note the time and the color (clear is normal; green or brown, tell them right away) and call L&D.", s: "ACOG FAQ" },
    { from: 20, to: 40, t: "Acetaminophen (Tylenol) is still ACOG's first choice for fever and pain. The FDA started a label-change process in Sept 2025 over autism/ADHD associations, but sibling-comparison studies of millions of kids (which control for family factors) found no link. Untreated fever carries its own risks. Lowest dose that works, shortest time.", s: "ACOG Practice Advisory, Sept 2025; Ahlqvist et al., JAMA 2024" },
    { from: 28, to: 40, t: "Ask the hospital whether they measure blood loss after birth (a calibrated drape or weighing pads) rather than eyeballing it. In a 2023 trial of 210,000 births, early measured detection plus a treatment bundle cut severe hemorrhage by 60%.", s: "Gallos et al., NEJM 2023 (E-MOTIVE)" },
    { from: 27, to: 40, t: "Sleep on your side with a pillow between your knees and one under your belly. A wedge behind your back stops you rolling flat.", s: "ACOG FAQ" },
    { from: 27, to: 40, t: "Constipation from iron and progesterone is common: water, fiber, walking within your limits, and ask before using any laxative.", s: "ACOG FAQ: Problems of the Digestive System" }
  ],

  sources: [
    ["Zhou et al. 2014, goat vs cow milk formula RCT (Br J Nutr)", "https://pubmed.ncbi.nlm.nih.gov/24502951/"],
    ["Carlson et al. 2021, linoleic acid in infant formula (Adv Nutr)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8634410"],
    ["Timby et al. 2017, MFGM in infant formula review", "https://pmc.ncbi.nlm.nih.gov/articles/PMC5347108"],
    ["Li et al. 2019, MFGM + lactoferrin RCT (J Pediatr)", "https://pubmed.ncbi.nlm.nih.gov/31668885/"],
    ["Koo et al. 2006, palm olein and bone mineralization review", "https://agris.fao.org/search/es/records/65de1e320f3e94b9e5cab5d4"],
    ["Benjamin-van Aalst et al. 2024, goat milk allergy review (Nutrients)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC11314217/"],
    ["AAP: why formula instead of cow's milk", "https://www.healthychildren.org/English/ages-stages/baby/formula-feeding/Pages/why-formula-instead-of-cows-milk.aspx"],
    ["Al-Safi et al. 2011, delayed postpartum preeclampsia", "https://www.ncbi.nlm.nih.gov/pubmed/21979459"],
    ["East et al., Cochrane 2020, cooling for perineal pain", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8094618"],
    ["Lee & Gay 2011, bedroom changes and new parents' sleep (RCTs)", "https://pmc.ncbi.nlm.nih.gov/articles/PMC3066036"],

    ["Edwards EM et al. Survival of Infants Born at 22 to 25 Weeks' Gestation Receiving Care in the NICU: 2020–2022. Pediatrics 2024;154(4):e2024065963.", "https://publications.aap.org/pediatrics/article/154/4/e2024065963/199459"],
    ["Ely DM, Driscoll AK. Infant Mortality in the United States, 2024: Data From the Period Linked Birth/Infant Death File. NVSR 75(3), June 2026.", "https://www.cdc.gov/nchs/data/nvsr/nvsr75/nvsr75-03.pdf"],
    ["Bell EF et al. Mortality, In-Hospital Morbidity, Care Practices, and 2-Year Outcomes for Extremely Preterm Infants in the US, 2013–2018. JAMA 2022;327(3):248-263.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767441/"],
    ["Manuck TA et al. Preterm Neonatal Morbidity and Mortality by Gestational Age: A Contemporary Cohort. Am J Obstet Gynecol 2016;215(1):103.e1-14.", "https://pmc.ncbi.nlm.nih.gov/articles/PMC4921282/"],
    ["SMFM Consult Series #52: Diagnosis and management of fetal growth restriction (2020, reaffirmed 2024) — recommends the Hadlock reference.", "https://publications.smfm.org/publications/289-society-for-maternal-fetal-medicine-consult-series-52/"],
    ["Hadlock FP et al. In Utero Analysis of Fetal Growth: A Sonographic Weight Standard. Radiology 1991;181:129-133.", "https://pubmed.ncbi.nlm.nih.gov/1887021/"],
    ["ACOG 2026 Maternal Immunization Schedule.", "https://www.acog.org/programs/immunization-for-women"],
    ["NICHD Extremely Preterm Birth Outcomes Tool (individualized estimates for 22–25 wk).", "https://www.nichd.nih.gov/research/supported/EPBO"]
  ]
};
