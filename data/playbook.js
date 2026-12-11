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
