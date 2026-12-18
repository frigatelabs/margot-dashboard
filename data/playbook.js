// Newborn playbook: the practical reference for the first months. Generic content (public file).
// Each item: b = the move, t = the detail, s = source. Ranges are typical; every baby varies.
window.PLAYBOOK = {
  stages: [
    { age: "Weeks 0–6", head: "Survival mode",
      rows: [
        ["Sleep", "14–17 h a day, in 2–4 h chunks around the clock. No day/night sense yet."],
        ["Feeds", "8–12 per 24 h if breastfeeding. Formula: 1–2 oz at first, 2–3 oz by week 2."],
        ["Awake", "About 45–60 min at a time, including the feed."],
        ["Diapers", "By day 5: 6+ wet and 3+ yellow, seedy poops (breastfed)."],
        ["Rhythm", "Feed → diaper → a few minutes on your chest → back to sleep. Wake her to feed if 3+ h until she's back to birth weight (usually by 10–14 days)."]
      ] },
    { age: "Weeks 6–12", head: "Peak crying, first smiles",
      rows: [
        ["Sleep", "Still ~14–16 h. A longer first-night stretch (4–6 h) often starts to show up."],
        ["Feeds", "7–9 per 24 h. Formula: about 4 oz every 3–4 h by the end of month one."],
        ["Awake", "About 60–90 min. Watch cues (yawning, staring off, fussing) over the clock."],
        ["Crying", "Peaks around 6 weeks, then eases by 3–4 months. It's a curve, not a verdict."],
        ["Rhythm", "Start a short, same-every-night bedtime routine (feed, bath or wipe-down, book, song, bed)."]
      ] },
    { age: "Months 3–4", head: "A real schedule appears",
      rows: [
        ["Sleep", "12–16 h total. 3–4 naps. Body clock is working, so nights get longer."],
        ["Feeds", "6–8 per 24 h; 4–6 oz per bottle."],
        ["Awake", "About 1.5–2 h between naps."],
        ["Swaddle", "Stop at the first signs of trying to roll (often 2–4 months). Switch to a sleeveless sack."],
        ["Heads-up", "Sleep often gets choppier around 4 months as sleep cycles mature. Normal, and it passes."]
      ] }
  ],
  tabs: {
    first: { label: "First 48 hours", items: [
      { b: "Skin-to-skin right away", t: "Bare baby on bare chest for the first hour, Abbey's or Dad's. It steadies her temperature, heart rate and blood sugar and helps the first latch.", s: "WHO; Moore et al., Cochrane 2016" },
      { b: "First feed in the first hour", t: "Day-one colostrum is tiny, about a teaspoon per feed. Her stomach is marble-sized, so that's enough.", s: "AAP / ABM" },
      { b: "Hold off on the bath for 24 hours", t: "Vernix protects skin and the smell helps feeding. WHO recommends waiting at least a day.", s: "WHO postnatal guidance 2022" },
      { b: "Weight drops, then comes back", t: "Losing up to about 7–10% in the first days is normal. Most babies are back to birth weight by 10–14 days.", s: "AAP; Flaherman et al., Pediatrics 2015 (newborn weight nomograms)" },
      { b: "The hospital checks", t: "Heel-prick screen, hearing test, the pulse-ox heart screen and a jaundice (bilirubin) check before discharge. Ask for the results.", s: "AAP 2022 (hyperbilirubinemia)" },
      { b: "Car seat fit before you leave", t: "Harness at or below her shoulders, chest clip at armpit level, no puffy layers. Many hospitals will check it.", s: "NHTSA / AAP" },
      { b: "If she's in the NICU", t: "Start hand-expressing or pumping within the first hour if possible. Starting within 1 hour produced more milk at day 7 and week 3 than starting later. Then 8+ times a day.", s: "Parker et al., J Perinatology 2012" },
      { b: "Protect Abbey's recovery", t: "Visitors short and few, hands washed, no sick people. Dad handles the door, the phone and the diapers.", s: "Practice" }
    ] },
    feed: { label: "Feeding", items: [
      { b: "Feed on early cues", t: "Rooting, lip smacking, hands to mouth. Crying is a late cue and makes latching harder.", s: "AAP HealthyChildren" },
      { b: "Count diapers, not ounces", t: "By day 5, 6+ wet diapers a day plus steady weight gain is the best sign she's getting enough.", s: "AAP" },
      { b: "Cluster feeding is normal", t: "Evening marathons, especially around growth spurts (about 2–3 and 6 weeks), are normal and build supply.", s: "AAP / La Leche League" },
      { b: "Paced bottle feeding", t: "Hold her more upright and the bottle more horizontal, and pause every few sucks. It keeps bottle feeds closer to breastfeeding and helps prevent overfeeding.", s: "ABM / lactation practice" },
      { b: "Burping is optional", t: "In a randomized trial, routine burping didn't reduce colic and slightly increased spit-up. Burp if she seems uncomfortable.", s: "Kaur et al., Child Care Health Dev 2015" },
      { b: "Vitamin D drops", t: "400 IU a day for breastfed or partly breastfed babies, from the first days.", s: "AAP; Danish Health Authority" },
      { b: "Never prop a bottle", t: "Choking and ear-infection risk. Feeding is also connection time.", s: "AAP" },
      { b: "Spit-up is usually laundry, not a problem", t: "Most babies spit up and outgrow it by about 12 months. Call if it's green, forceful, bloody, or she's not gaining weight.", s: "AAP" }
    ] },
    formula: { label: "Formula & milk", items: [
      { b: "Cow, goat or whole-milk: all complete", t: "Every formula sold in the US must meet the same FDA nutrient rules, whatever the base. In the largest double-blind trial, 200 babies on goat or standard cow formula grew the same through 12 months.", s: "Strong data · Zhou et al., Br J Nutr 2014 (RCT)" },
      { b: "Goat: gentler is plausible, not proven", t: "Goat milk has less αS1-casein and makes a softer curd, which is where the 'easier to digest' claim comes from. Trials show equal growth and tolerance, not less gas, colic or reflux. It costs more.", s: "Some data · Zhou 2014; Benjamin-van Aalst, Nutrients 2024" },
      { b: "Goat isn't a fix for milk allergy", t: "Goat and cow milk proteins cross-react. Babies allergic to cow's milk can react to goat, occasionally with anaphylaxis. Blood in stool, hives, vomiting or a big eczema flare means a call and a hydrolyzed formula, not a swap to goat.", s: "Strong consensus · EFSA 2012; Pessler et al. 2004" },
      { b: "'Whole milk' formula = milk fat, not cow's milk", t: "Kendamil and Bobbie's whole-milk recipes use full-cream milk for part of the fat, so they carry natural milk fat, cholesterol and MFGM (the membrane around milk-fat droplets). Most formulas use skim milk plus 100% plant oils.", s: "Label facts · Kendamil, Bobbie ingredient lists" },
      { b: "MFGM: the most promising extra", t: "In a Swedish trial, MFGM-added formula improved 12-month cognitive scores and cut infections before 6 months. In a 451-baby trial, MFGM + lactoferrin raised 12-month Bayley scores (+8.7 cognitive), but the gap was gone at 18 months. Both industry-funded.", s: "Some data · Timby AJCN 2014; Li et al., J Pediatr 2019" },
      { b: "Why 'seed oils' are in every formula", t: "Babies must get linoleic acid (omega-6) and ALA (omega-3) from food. Sunflower, safflower, rapeseed and soy oils supply them, so even whole-milk formulas add some. Breast milk itself runs 5–30% linoleic acid, depending on mom's diet.", s: "Regulation + some data · FDA 21 CFR 107.100; Carlson et al., Adv Nutr 2021" },
      { b: "The open question is the dose, not the oil", t: "A 2021 expert review found almost no trials on how much linoleic acid is best and called for them. Codex allows up to 1,400 mg per 100 kcal (about 28% of the fat). A palm-free formula with DHA and some milk fat is a sensible middle; 'zero seed oil' doesn't exist in a complete formula.", s: "Debated · Carlson 2021; Nutrients 2023 review" },
      { b: "Skip palm olein", t: "In a randomized trial, babies on palm-olein formula built less bone mineral over 6 months, and palm olein lowers calcium and fat absorption and firms stools. A later study at age 4 found no lasting bone difference, so it's a small, avoidable minus.", s: "Some data · Koo et al., Pediatrics 2003; Koo 2006 review" },
      { b: "No plain cow's milk until 12 months", t: "Not even whole milk mixed in. It's low in iron and vitamin C, overloads young kidneys with protein and minerals, and can cause hidden intestinal bleeding and anemia. From 12 months: whole milk, about 16 oz a day max.", s: "Strong consensus · AAP Committee on Nutrition 2024; Jiang et al. 2000" },
      { b: "Our filter for any formula", t: "Lactose-based, no palm olein, DHA + ARA, iron-fortified, FDA-registered (recall coverage). Whole-milk or MFGM is a fair tiebreaker. Goat only if you prefer it; it isn't safer. Never homemade or raw.", s: "Synthesis of the above · FDA homemade-formula warning" }
    ] },
    sleep: { label: "Sleep", items: [
      { b: "ABC: Alone, on her Back, in a Crib", t: "Firm flat mattress, fitted sheet, nothing else. Room-share (not bed-share) for at least the first 6 months.", s: "AAP Safe Sleep 2022" },
      { b: "Pacifier at sleep", t: "Linked to lower SIDS risk. Start once breastfeeding is going well (about 3–4 weeks). If it falls out, leave it.", s: "AAP 2022; Hauck et al., Pediatrics 2005" },
      { b: "Swaddle, then stop", t: "Arms-in swaddle helps newborns settle. Stop at the first signs of rolling and switch to a sleeveless sleep sack. Nothing weighted.", s: "AAP / CPSC" },
      { b: "White noise: quieter and farther", t: "When researchers tested 14 infant sleep machines, all exceeded 50 dB at crib distance on max and three topped 85 dB. Put it across the room, at about shower volume.", s: "Hugh et al., Pediatrics 2014" },
      { b: "Bright days, boring nights", t: "Daylight and normal noise by day. At night: dim red-ish light, quiet voices, no play. Babies with more early-afternoon light slept better at night.", s: "Harrison, J Sleep Res 2004" },
      { b: "Practice 'drowsy but awake' once a day", t: "From about 6–8 weeks, try laying her down sleepy but awake for one sleep a day, usually bedtime. No pressure if it doesn't stick.", s: "AAP HealthyChildren (practice wisdom)" },
      { b: "Comfortable room", t: "About 68–72°F, one more layer than you'd wear, no hat indoors for sleep.", s: "AAP / Lullaby Trust" },
      { b: "Fell asleep in the car seat or swing?", t: "Move her to a flat surface once you're home. Sitting devices aren't safe for sleep.", s: "Liaw et al., Pediatrics 2019" },
      { b: "Parents sleep in shifts", t: "Each of you gets one protected 4–5 hour block. After 2 weeks of 6-hour nights, people perform like after an all-nighter and don't notice it.", s: "Van Dongen et al., Sleep 2003" }
    ] },
    soothe: { label: "Crying & soothing", items: [
      { b: "Run the checklist", t: "Hungry? Wet? Gassy? Too hot or cold? Tired? Overstimulated? Then soothe.", s: "AAP" },
      { b: "The 5 S's", t: "Swaddle, side or stomach hold (in arms only), loud shush, small jiggles, suck. An RCT during shots found lower pain and crying scores.", s: "Harrington et al., Pediatrics 2012" },
      { b: "Walk 5 minutes, sit 5–8, then lay down", t: "Japanese researchers found carrying a crying baby while walking for 5 minutes calmed them fast. Sitting and holding them another 5–8 minutes before putting them down meant they stayed asleep.", s: "Ohmura et al., Current Biology 2022" },
      { b: "Expect the 6-week peak", t: "Average fussing and crying is about 2 hours a day in the early weeks, peaking around 6 weeks and fading by 3–4 months.", s: "Wolke et al., J Pediatrics 2017" },
      { b: "Colic isn't your fault", t: "'Rule of 3s': 3+ hours a day, 3+ days a week, for 3+ weeks in an otherwise healthy baby. Gripe water and most remedies lack evidence; a specific probiotic (L. reuteri) helped breastfed babies in some trials.", s: "Sung et al., Pediatrics 2018 (meta-analysis)" },
      { b: "If you're at your limit", t: "Put her down safely in the crib, close the door, and step away for 5–10 minutes. Swap with each other. Never shake a baby.", s: "Period of PURPLE Crying program" }
    ] },
    plan: { label: "Game plan", items: [
      { b: "Bassinet close, light dim, noise on", t: "Two randomized trials (240 new moms) tested keeping the baby within reach, masking noise and dim night lights, and concluded these simple changes can improve new mothers' sleep, especially with fewer resources.", s: "Some data · Lee & Gay, Res Nurs Health 2011" },
      { b: "Protect one long block each", t: "Total sleep isn't the killer; the interruptions are. Tracked new moms averaged 4.4 h in week one and only ~3 h of unbroken sleep at 7 weeks. Give each parent one 4–5 h stretch with earplugs in another room.", s: "Some data · SLEEP 2025 (Fitbit, 41 moms); Insana & Montgomery-Downs 2012" },
      { b: "Log feeds and diapers for 2 weeks", t: "Times, amounts, wet and dirty diapers. The pediatrician will ask, and at 3 a.m. nobody remembers. Stop logging once she's back to birth weight and gaining.", s: "Practice wisdom · AAP diaper counts" },
      { b: "First pediatrician visit in 3–5 days", t: "AAP wants a check 48–72 hours after hospital discharge for weight, jaundice and feeding. Book it before you leave the hospital.", s: "Strong consensus · AAP Bright Futures" },
      { b: "Split jobs by who isn't feeding", t: "Whoever isn't feeding owns diapers, burping, settling, bottles, and water and snacks for the feeder. Nobody keeps score in week one.", s: "Practice wisdom" },
      { b: "Feeding plan with a backup", t: "If breastfeeding, get a lactation visit in the first days and keep one can of formula and two bottles at home anyway. A plan B lowers the 2 a.m. panic, not the odds of success.", s: "Practice wisdom · ABM protocols" },
      { b: "Set up a night station", t: "Diapers, wipes, burp cloths, a red or dim lamp, the formula pitcher, water and a charger, all within reach. Fewer steps means faster back to sleep.", s: "Practice wisdom" },
      { b: "Plan help for weeks 1–2 and 6–8", t: "Weeks 1–2 are recovery; weeks 6–8 are peak crying, right when everyone else has gone home. Spread the help out.", s: "Some data · Wolke et al., J Pediatr 2017 (crying meta-analysis)" },
      { b: "Agree on a tag-out word", t: "One word that means 'I'm at my limit, take her now,' with no questions asked. Put her down safely and step away if you're alone.", s: "Practice wisdom · Period of PURPLE" }
    ] },
    recovery: { label: "Abbey's recovery", items: [
      { b: "Bleeding: what's normal", t: "Heavy red bleeding for a few days, then lighter pink or brown for up to 4–6 weeks. Soaking a pad an hour or passing clots bigger than a golf ball is a call.", s: "Strong consensus · ACOG FAQ: Postpartum" },
      { b: "Perineum: cold first, then comfort", t: "Ice or cold gel pads in the first 1–3 days (an ice-pack trial showed better pain relief at 24–72 h; women preferred gel pads), a peri bottle instead of wiping, and a stool softener.", s: "Low-certainty data · East et al., Cochrane 2012 & 2020" },
      { b: "After a C-section: walk early", t: "Walking within a day lowers clot risk and speeds recovery. Lift nothing heavier than the baby for about 6 weeks, and drive only once off opioids and able to brake hard.", s: "Strong consensus · ERAS / ACOG" },
      { b: "Blood pressure: first 10 days matter", t: "Postpartum preeclampsia can start after discharge. Most late cases show up in the first 7–10 days, usually with a headache. A home cuff is cheap insurance; follow the OB's call numbers (discharge sheets often say call at 150/100, go in at 160/110 or with a bad headache).", s: "Some data · Al-Safi et al., Obstet Gynecol 2011; 2019 Penn cohort (median day 7); NICHD" },
      { b: "Mood: blues vs. depression", t: "Weepy, up-and-down days in the first 2 weeks are common. Lasting past 2 weeks, getting worse, or any thought of self-harm is a call now. It's treatable, including a 14-day pill.", s: "Strong data · CDC PRAMS; FDA 2023 (zuranolone)" },
      { b: "Pelvic floor PT", t: "France routinely covers it; in the US, ask for a referral at the postpartum visit. Pelvic-floor training reduces leakage after birth.", s: "Some data · Woodley et al., Cochrane 2020" },
      { b: "Exercise: walk now, the rest gradually", t: "Walking is fine as soon as she feels up to it. Build back toward 150 minutes a week once cleared, sooner after a vaginal birth than a C-section.", s: "Strong consensus · ACOG CO 804" },
      { b: "Her sleep is medicine too", t: "Protect one 4–5 h block for her every night. Sleep loss feeds postpartum mood problems and slows healing.", s: "Some data · postpartum sleep cohorts" },
      { b: "Visit timeline", t: "Contact with the OB within 3 weeks, a full visit by 12 weeks. Bring a list: bleeding, pain, mood, sleep, feeding, contraception, and any lab follow-ups.", s: "Strong consensus · ACOG CO 736" }
    ] },
    call: { label: "When to call", items: [
      { b: "Fever under 3 months", t: "A rectal temperature of 100.4°F or more: call the pediatrician now, day or night. Don't give medicine first.", s: "AAP febrile infant guideline 2021" },
      { b: "Call 911", t: "Blue or gray lips, struggling to breathe (grunting, ribs pulling in), limp or won't wake.", s: "AAP" },
      { b: "Same-day call", t: "Yellow skin spreading to the belly or legs, very sleepy and skipping feeds, fewer than 6 wet diapers after day 5, green vomit, or redness spreading around the cord stump.", s: "AAP" },
      { b: "Crying that's different", t: "High-pitched, inconsolable, or with fever, poor feeding or unusual sleepiness is different from normal fussing. Call.", s: "AAP" },
      { b: "Sunken or bulging soft spot", t: "Sunken can mean dehydration; bulging while calm needs a same-day check.", s: "AAP" },
      { b: "For Abbey", t: "Soaking a pad an hour, a fever, a severe headache or vision changes, chest pain or trouble breathing, or thoughts of hurting herself or the baby: call 911 or the OB now. Postpartum preeclampsia can show up days after birth.", s: "ACOG / AWHONN POST-BIRTH" }
    ] }
  }
};
