// ============================================================================
// EvolveFit — Bilingual Exercise Coach Library (16 moves across 4 skill trees)
// + 60fps Interactive Animated Video Form Player (Pixar 4-frame sprites + fallback)
// ============================================================================

const EXERCISE_GUIDES = {
  push_0: {
    nameEn: "Wall Push-ups",
    nameTh: "วิดพื้นกับผนัง",
    tagEn: "Gentle Chest & Arms",
    tagTh: "อกและแขนแบบอ่อนโยน (มือใหม่)",
    musclesEn: "Chest · Shoulders · Arms",
    musclesTh: "อก · ไหล่ · ต้นแขน",
    sprite: "media/push_0.webp",
    thumb: "media/push_0_anim.webp",
    phasesEn: ["1. Stand tall, hands on wall · Inhale", "2. Bend elbows slowly toward wall", "3. Gentle chest pause · Core tight", "4. Press back smoothly · Exhale"],
    phasesTh: ["1. ยืนตรง มือวางผนัง · หายใจเข้า", "2. งอศอกช้าๆ โน้มตัวเข้าหาผนัง", "3. ค้างใกล้ผนัง 1 วิ · เกร็งท้อง", "4. ดันตัวกลับช้าๆ · หายใจออก"],
    stepsEn: [
      "Stand arm's length from a wall, palms flat at chest height.",
      "Keep your body in one straight line as you bend elbows smoothly toward the wall.",
      "Pause softly near the wall, then push back while exhaling."
    ],
    stepsTh: [
      "ยืนห่างผนังประมาณ 1 ช่วงแขน วางฝ่ามือระดับหน้าอก",
      "รักษาตัวเป็นเส้นตรง ค่อยๆ งอศอกโน้มอกเข้าหาผนัง",
      "ค้างเบาๆ แล้วหายใจออกพร้อมดันตัวกลับช้าๆ"
    ],
    tipEn: "Keep shoulders relaxed away from your ears — step feet slightly closer to make it easier.",
    tipTh: "ผ่อนคลายไหล่ไม่ยกสูง ถ้าอยากให้ง่ายขึ้นให้ขยับเท้าเข้าใกล้ผนังอีกนิด"
  },
  push_1: {
    nameEn: "Incline Push-ups",
    nameTh: "วิดพื้นเอียงกับขอบโต๊ะ/เก้าอี้",
    tagEn: "Elevated Press",
    tagTh: "วิดพื้นระดับกลาง (ใช้ม้านั่ง)",
    musclesEn: "Chest · Arms · Core",
    musclesTh: "อก · แขน · แกนกลาง",
    sprite: "media/push_1.webp",
    thumb: "media/push_1_anim.webp",
    phasesEn: ["1. Hands on sturdy bench · Inhale", "2. Lower chest smoothly (elbows 45°)", "3. Hover near bench · Brace core", "4. Press up tall · Exhale"],
    phasesTh: ["1. มือวางขอบม้านั่งมั่นคง · หายใจเข้า", "2. ลดหน้าอกลงช้าๆ (ศอกทำมุม 45°)", "3. ค้างใกล้ขอบม้านั่ง · เกร็งแกนกลาง", "4. ดันตัวขึ้นตรง · หายใจออก"],
    stepsEn: [
      "Place hands shoulder-width on a sturdy bench, sofa edge, or counter.",
      "Keep hips in line with shoulders (no sagging) as you lower your chest.",
      "Drive through your palms to press smoothly back up."
    ],
    stepsTh: [
      "วางมือกว้างเท่าไหล่บนม้านั่งหรือขอบโต๊ะที่มั่นคง",
      "รักษาสะโพกให้ตรงเป็นแนวเดียวกับไหล่ ไม่แอ่นหลัง",
      "ดันฝ่ามือขึ้นกลับท่าเริ่มต้นพร้อมหายใจออก"
    ],
    tipEn: "Higher surface = easier, lower bench = stronger challenge.",
    tipTh: "ยิ่งโต๊ะสูงยิ่งง่าย ยิ่งเตี้ยยิ่งท้าทายขึ้น"
  },
  push_2: {
    nameEn: "Floor Push-ups",
    nameTh: "วิดพื้นบนเสื่อ",
    tagEn: "Classic Full Press",
    tagTh: "วิดพื้นเต็มรูปแบบ",
    musclesEn: "Chest · Triceps · Core",
    musclesTh: "อก · หลังแขน · แกนกลาง",
    sprite: "media/push_2.webp",
    thumb: "media/push_2_anim.webp",
    phasesEn: ["1. Strong high plank · Inhale", "2. Lower body in one straight line", "3. Chest hovers above mat", "4. Push back to plank · Exhale"],
    phasesTh: ["1. ท่าแพลงก์แขนตรง · หายใจเข้า", "2. ลดตัวลงเป็นเส้นตรงช้าๆ", "3. อกลอยเหนือเสื่อเล็กน้อย", "4. ดันตัวกลับขึ้น · หายใจออก"],
    stepsEn: [
      "Start on a yoga mat with hands under shoulders and legs straight (or knees down to ease in).",
      "Lower your chest smoothly with elbows angled slightly back.",
      "Press the floor away while keeping your core firm."
    ],
    stepsTh: [
      "เริ่มท่าแพลงก์บนเสื่อ มืออยู่ใต้ไหล่ (วางเข่าได้ถ้าต้องการผ่อนแรง)",
      "ลดหน้าอกลงช้าๆ โดยกางศอกเฉียงไปด้านหลังเล็กน้อย",
      "ดันพื้นขึ้นพร้อมเกร็งหน้าท้องให้ตัวตรง"
    ],
    tipEn: "You can always drop knees to the mat for the last few reps to keep clean form.",
    tipTh: "สามารถวางเข่าลงบนเสื่อใน 2–3 ครั้งสุดท้ายเพื่อรักษาท่าให้สวยได้เสมอ"
  },
  push_3: {
    nameEn: "Decline Push-ups",
    nameTh: "วิดพื้นยกเท้าสูง",
    tagEn: "Upper-Chest Challenge",
    tagTh: "วิดพื้นระดับโปร (อกบน)",
    musclesEn: "Upper Chest · Shoulders · Core",
    musclesTh: "อกบน · หัวไหล่ · แกนกลาง",
    sprite: null,
    thumb: null,
    animType: "push_decline",
    phasesEn: ["1. Feet on low step, hands on mat", "2. Lower slowly with steady core", "3. Hover smoothly above mat", "4. Press strong · Exhale"],
    phasesTh: ["1. วางเท้าบนกล่องเตี้ย มือบนเสื่อ", "2. ลดตัวลงช้าๆ คุมแกนกลาง", "3. ค้างเหนือเสื่อ 1 วินาที", "4. ดันขึ้นแข็งแรง · หายใจออก"],
    stepsEn: [
      "Rest toes on a low step or box with hands flat on the mat beneath shoulders.",
      "Keep hips level and lower your chest under control.",
      "Exhale as you press smoothly back up."
    ],
    stepsTh: [
      "วางปลายเท้าบนกล่องเตี้ย มือวางบนเสื่อใต้หัวไหล่",
      "คุมสะโพกไม่ให้แอ่น ค่อยๆ ลดหน้าอกลง",
      "หายใจออกพร้อมดันตัวขึ้นช้าๆ"
    ],
    tipEn: "Start with a low step (10–15 cm) before trying higher benches.",
    tipTh: "เริ่มจากสเต็ปเตี้ยๆ ก่อน (10–15 ซม.) เพื่อความปลอดภัยของหัวไหล่"
  },

  pull_0: {
    nameEn: "Band Pull-Aparts",
    nameTh: "ดึงยางยืดเปิดอก",
    tagEn: "Posture & Upper Back",
    tagTh: "สร้างบุคลิกและหลังบน (มือใหม่)",
    musclesEn: "Upper Back · Rear Shoulders",
    musclesTh: "หลังบน · หัวไหล่ด้านหลัง",
    sprite: "media/pull_0.webp",
    thumb: "media/pull_0_anim.webp",
    phasesEn: ["1. Hold band straight ahead · Inhale", "2. Pull hands wide at chest height", "3. Squeeze shoulder blades · Hold", "4. Return slowly with control"],
    phasesTh: ["1. ยื่นแขนจับยางยืดด้านหน้า · หายใจเข้า", "2. ดึงแขนกางออกข้างระดับหน้าอก", "3. บีบสะบักเข้าหากัน · ค้าง 1 วิ", "4. ผ่อนแขนกลับช้าๆ อย่างคุมจังหวะ"],
    stepsEn: [
      "Stand tall holding a light resistance band (or towel) at chest height with straight arms.",
      "Pull both hands wide apart until the band lightly taps your chest.",
      "Squeeze your shoulder blades gently together, then return slowly."
    ],
    stepsTh: [
      "ยืนตัวตรง ถือยางยืดออกกำลังกายระดับหน้าอก แขนเหยียดตรง",
      "ดึงมือทั้งสองข้างกางออกจนยางยืดแตะหน้าอกเบาๆ",
      "บีบสะบักหลังเข้าหากัน 1 วินาที แล้วค่อยๆ ผ่อนกลับ"
    ],
    tipEn: "No band yet? You can use a long towel or perform slow 'Y-T' arm opens without equipment!",
    tipTh: "ยังไม่มีสายยางยืด? ใช้ผ้าขนหนูยาวหรือกางแขนบีบสะบักเปล่าๆ แทนได้เลย!"
  },
  pull_1: {
    nameEn: "Incline Rows",
    nameTh: "ดึงตัวเอียง (Row)",
    tagEn: "Back & Posture Builder",
    tagTh: "สร้างกล้ามเนื้อหลังและแขน",
    musclesEn: "Upper Back · Biceps · Core",
    musclesTh: "หลังบน · หน้าแขน · แกนกลาง",
    sprite: "media/pull_1.webp",
    thumb: "media/pull_1_anim.webp",
    phasesEn: ["1. Lean back with straight arms", "2. Pull elbows back toward ribs", "3. Squeeze back muscles · Smile", "4. Lower smoothly with control"],
    phasesTh: ["1. เอนตัวหลังตรง แขนเหยียดตึง", "2. ดึงข้อศอกไปด้านหลังชิดลำตัว", "3. บีบกล้ามเนื้อหลัง · ค้างสั้นๆ", "4. ค่อยๆ ผ่อนตัวลงอย่างคุมจังหวะ"],
    stepsEn: [
      "Hold suspension straps, a doorway trainer, or a sturdy waist-high bar and lean back slightly.",
      "Pull your chest toward your hands by driving elbows back.",
      "Lower slowly without letting shoulders shrug up."
    ],
    stepsTh: [
      "จับสาย TRX หรือราวที่มั่นคง แล้วเอนตัวไปด้านหลังเล็กน้อย",
      "ดึงหน้าอกเข้าหามือโดยลากข้อศอกไปด้านหลัง",
      "ผ่อนตัวลงช้าๆ โดยไม่ห่อไหล่"
    ],
    tipEn: "Stand more upright for an easier beginner angle.",
    tipTh: "ยิ่งยืนตัวตั้งตรงมากเท่าไร ยิ่งทำได้ง่ายและสบายขึ้น"
  },
  pull_2: {
    nameEn: "Single-Arm Rows",
    nameTh: "ดึงดัมเบลทีละข้าง",
    tagEn: "Balanced Back Strength",
    tagTh: "กระชับหลังและแขนทีละข้าง",
    musclesEn: "Lats · Mid-Back · Arms",
    musclesTh: "ปีกหลัง · หลังกลาง · แขน",
    sprite: null,
    thumb: null,
    animType: "pull_row",
    phasesEn: ["1. Hand & knee steady on bench", "2. Pull elbow smoothly toward hip", "3. Pause & squeeze back", "4. Lower weight slowly"],
    phasesTh: ["1. วางมือและเข่าบนม้านั่ง หลังตรง", "2. ดึงข้อศอกขึ้นเฉียงไปทางสะโพก", "3. ค้างบีบหลัง 1 วินาที", "4. วางแขนลงช้าๆ อย่างคุมจังหวะ"],
    stepsEn: [
      "Place one hand and knee on a sturdy bench or chair; hold a light dumbbell or water bottle in the other hand.",
      "Pull your elbow toward your hip while keeping your back flat.",
      "Lower slowly and switch sides after your reps."
    ],
    stepsTh: [
      "วางมือและเข่าข้างหนึ่งบนม้านั่งหรือเก้าอี้ อีกมือถือดัมเบลเบาหรือขวดน้ำ",
      "ดึงข้อศอกขึ้นเข้าหาเอวโดยรักษาหลังให้ตรงนิ่ง",
      "ค่อยๆ ผ่อนลง ทำครบข้างแล้วสลับอีกข้าง"
    ],
    tipEn: "Think 'pull elbow to back pocket' rather than lifting with your wrist.",
    tipTh: "นึกภาพว่าดึงข้อศอกเข้าหากระเป๋ากางเกงด้านหลัง แทนที่จะเกร็งข้อมือ"
  },
  pull_3: {
    nameEn: "Tempo Inverted Rows",
    nameTh: "ดึงตัวช้าแบบคุมจังหวะ",
    tagEn: "Deep Strength Control",
    tagTh: "สร้างพลังหลังระดับโปร",
    musclesEn: "Full Back · Biceps · Grip",
    musclesTh: "แผ่นหลังทั้งหมด · แขน · แกนกลาง",
    sprite: null,
    thumb: null,
    animType: "pull_tempo",
    phasesEn: ["1. Straight body under straps/bar", "2. Pull chest up smoothly", "3. Hold 2 seconds at top", "4. 3-second slow lower"],
    phasesTh: ["1. ตัวตรงใต้บาร์หรือสายดึง", "2. ดึงหน้าอกขึ้นช้าๆ", "3. ค้างด้านบน 2 วินาที", "4. ผ่อนลงช้าๆ นับ 1-2-3"],
    stepsEn: [
      "Walk feet slightly forward under a low bar or straps for a deeper angle.",
      "Pull smoothly up, pause 2 full seconds at the top, and lower for a slow 3-count."
    ],
    stepsTh: [
      "ก้าวเท้าไปด้านหน้าใต้บาร์หรือสายดึงเพื่อเพิ่มความเอียง",
      "ดึงตัวขึ้น ค้างด้านบน 2 วินาที แล้วค่อยๆ ผ่อนลงช้าๆ นับ 3 วินาที"
    ],
    tipEn: "Bend your knees slightly if you need an easier angle mid-set.",
    tipTh: "งอเข่าเล็กน้อยได้หากต้องการผ่อนแรงระหว่างเซต"
  },

  squat_0: {
    nameEn: "Box Squats",
    nameTh: "สควอตแตะเก้าอี้/กล่อง",
    tagEn: "Beginner Legs & Glutes",
    tagTh: "ปั้นขาและสะโพก (มือใหม่ปลอดภัย)",
    musclesEn: "Glutes · Thighs · Core",
    musclesTh: "สะโพก · ต้นขา · แกนกลาง",
    sprite: "media/squat_0.webp",
    thumb: "media/squat_0_anim.webp",
    phasesEn: ["1. Stand tall in front of chair · Inhale", "2. Sit hips back smoothly", "3. Tap chair lightly · Stay upright", "4. Stand tall through heels · Exhale"],
    phasesTh: ["1. ยืนตรงหน้าเก้าอี้ · หายใจเข้า", "2. ดันสะโพกไปด้านหลังช้าๆ", "3. แตะเก้าอี้เบาๆ · หลังตรง", "4. ดันส้นเท้ายืนขึ้น · หายใจออก"],
    stepsEn: [
      "Stand in front of a sturdy chair or bench with feet shoulder-width apart.",
      "Push your hips back and reach arms forward for balance until you lightly tap the seat.",
      "Press evenly through your feet to stand back up tall."
    ],
    stepsTh: [
      "ยืนหน้าเก้าอี้ที่มั่นคง กางเท้ากว้างเท่าช่วงไหล่",
      "ดันสะโพกไปด้านหลัง ยื่นแขนไปด้านหน้าเพื่อทรงตัวจนก้นแตะเก้าอี้เบาๆ",
      "กดส้นเท้าแล้วยืนขึ้นตรงพร้อมหายใจออก"
    ],
    tipEn: "Just lightly 'kiss' the chair — don't plop down heavily!",
    tipTh: "แค่แตะเก้าอี้เบาๆ แล้วลุกขึ้น ไม่ทิ้งน้ำหนักตัวลงแรงๆ"
  },
  squat_1: {
    nameEn: "Bodyweight Squats",
    nameTh: "สควอตน้ำหนักตัว",
    tagEn: "Full Lower-Body Flow",
    tagTh: "สควอตเต็มช่วงกระชับขาและสะโพก",
    musclesEn: "Glutes · Quads · Core",
    musclesTh: "สะโพก · หน้าขา · แกนกลาง",
    sprite: "media/squat_1.webp",
    thumb: "media/squat_1_anim.webp",
    phasesEn: ["1. Feet shoulder-width · Inhale", "2. Hips back, knees open gently", "3. Thighs near parallel · Chest up", "4. Drive up tall · Exhale"],
    phasesTh: ["1. ยืนกางเท้าเท่าไหล่ · หายใจเข้า", "2. ย่อสะโพกลง เข่าเปิดตามปลายเท้า", "3. ต้นขาขนานพื้น · อกผาย", "4. ยืนขึ้นตรง · หายใจออก"],
    stepsEn: [
      "Stand with feet shoulder-width apart and toes turned slightly outward.",
      "Sit back and down smoothly while keeping your chest lifted and heels grounded.",
      "Exhale as you press back up to standing."
    ],
    stepsTh: [
      "ยืนกางเท้าเท่าไหล่ เปิดปลายเท้าออกด้านข้างเล็กน้อย",
      "ค่อยๆ ย่อสะโพกลงโดยยืดอกตรงและให้ส้นเท้าติดพื้นตลอด",
      "หายใจออกพร้อมดันตัวขึ้นตรง"
    ],
    tipEn: "Only squat as deep as feels comfortable for your knees and hips.",
    tipTh: "ย่อลงลึกเท่าที่รู้สึกสบายเข่าและสะโพก ไม่ต้องฝืน"
  },
  squat_2: {
    nameEn: "Split Squats",
    nameTh: "สควอตขาแยก (ลันจ์อยู่กับที่)",
    tagEn: "Balance & Sculpting",
    tagTh: "ฝึกทรงตัวและกระชับขาสวย",
    musclesEn: "Glutes · Quads · Balance",
    musclesTh: "สะโพก · ต้นขา · การทรงตัว",
    sprite: "media/squat_2.webp",
    thumb: "media/squat_2_anim.webp",
    phasesEn: ["1. Step into tall split stance", "2. Lower straight down slowly", "3. Back knee hovers gently", "4. Press up through front heel"],
    phasesTh: ["1. ยืนก้าวขาหน้า-หลัง ตัวตั้งตรง", "2. ย่อตัวลงตรงๆ ช้าๆ", "3. เข่าหลังลอยเหนือพื้นเล็กน้อย", "4. ดันส้นเท้าหน้ายืนขึ้น"],
    stepsEn: [
      "Take a comfortable step forward; keep back heel lifted and torso upright.",
      "Lower straight down until both knees bend comfortably.",
      "Push through your front foot to stand up; complete both sides."
    ],
    stepsTh: [
      "ก้าวขาหนึ่งไปข้างหน้า ส้นเท้าหลังยกขึ้น ลำตัวตั้งตรง",
      "ย่อตัวลงตรงๆ จนเข่าทั้งสองงออย่างสบาย",
      "ดันเท้าหน้าขึ้นตรง ทำครบแล้วสลับข้าง"
    ],
    tipEn: "Lightly touch a wall or chair for balance whenever you want!",
    tipTh: "ใช้มือแตะผนังหรือพนักเก้าอี้ช่วยทรงตัวได้ตลอดเลย"
  },
  squat_3: {
    nameEn: "Bulgarian Split Squats",
    nameTh: "สควอตขาแยกวางเท้าหลังบนเบาะ",
    tagEn: "Glute Power Tier",
    tagTh: "ปั้นสะโพกและขาระดับโปร",
    musclesEn: "Glutes · Quads · Stability",
    musclesTh: "สะโพก · ต้นขา · ความมั่นคง",
    sprite: null,
    thumb: null,
    animType: "squat_bulgarian",
    phasesEn: ["1. Back foot resting on low bench", "2. Lower hips smoothly down", "3. Strong 90° front knee", "4. Drive up tall · Exhale"],
    phasesTh: ["1. วางหลังเท้าบนเก้าอี้เตี้ย", "2. ค่อยๆ ย่อสะโพกลงช้าๆ", "3. เข่าหน้าตั้งฉากมั่นคง", "4. ดันตัวขึ้น · หายใจออก"],
    stepsEn: [
      "Rest the top of your back foot on a low bench or couch behind you.",
      "Lower your hips smoothly while keeping your front knee steady.",
      "Press through the front foot to rise; switch legs evenly."
    ],
    stepsTh: [
      "วางหลังเท้าข้างหนึ่งบนม้านั่งหรือโซฟาเตี้ยด้านหลัง",
      "ค่อยๆ ย่อสะโพกลงโดยคุมเข่าหน้าให้นิ่ง",
      "ดันเท้าหน้าขึ้นตรง แล้วสลับอีกข้าง"
    ],
    tipEn: "Keep your front foot far enough forward so your heel stays flat.",
    tipTh: "ก้าวเท้าหน้าให้ห่างพอที่ส้นเท้าจะติดพื้นตลอดท่า"
  },

  core_0: {
    nameEn: "Dead Bugs",
    nameTh: "บริหารหน้าท้องท่านอนสลับแขนขา",
    tagEn: "Back-Friendly Core",
    tagTh: "สร้างหน้าท้องแบบถนอมหลัง (มือใหม่)",
    musclesEn: "Deep Core · Lower Back Stability",
    musclesTh: "หน้าท้องชั้นลึก · ประคองหลังล่าง",
    sprite: "media/core_0.webp",
    thumb: "media/core_0_anim.webp",
    phasesEn: ["1. Tabletop on mat · Back flat", "2. Extend opposite arm & leg", "3. Reach long just above mat", "4. Switch sides smoothly · Exhale"],
    phasesTh: ["1. นอนหงายยกขาตั้งฉาก · หลังแนบเสื่อ", "2. ค่อยๆ เหยียดแขนและขาตรงข้ามกัน", "3. เหยียดยาวลอยเหนือเสื่อ · ท้องเกร็ง", "4. สลับข้างช้าๆ · หายใจออก"],
    stepsEn: [
      "Lie on your back on a mat, arms pointing up and knees bent 90° above hips.",
      "Gently press your lower back into the mat as you extend one arm overhead and the opposite leg straight.",
      "Return smoothly to center and alternate sides slowly."
    ],
    stepsTh: [
      "นอนหงายบนเสื่อ ยกแขนชี้เพดานและยกเข่าตั้งฉาก 90 องศา",
      "กดหลังล่างแนบเสื่อไว้ เหยียดแขนข้างหนึ่งไปเหนือศีรษะพร้อมเหยียดขาตรงข้าม",
      "ดึงกลับมาตรงกลางแล้วสลับข้างอย่างช้าๆ"
    ],
    tipEn: "If your lower back lifts off the mat, keep your extended leg slightly higher!",
    tipTh: "หากหลังล่างเริ่มลอยจากเสื่อ ให้ยกขาที่เหยียดสูงขึ้นอีกนิดเพื่อถนอมหลัง"
  },
  core_1: {
    nameEn: "Forearm Plank",
    nameTh: "แพลงก์วางศอก",
    tagEn: "Full Core Stability",
    tagTh: "กระชับหน้าท้องและแกนกลาง",
    musclesEn: "Abs · Obliques · Shoulders",
    musclesTh: "หน้าท้อง · เอว · หัวไหล่",
    sprite: "media/core_1.webp",
    thumb: "media/core_1_anim.webp",
    phasesEn: ["1. Elbows directly under shoulders", "2. Step feet back & lift gently", "3. Straight steady line · Breathe!", "4. Lower knees softly when done"],
    phasesTh: ["1. วางศอกตรงใต้หัวไหล่", "2. ก้าวเท้าไปด้านหลังแล้วยกตัวขึ้น", "3. ลำตัวตรงนิ่ง · หายใจสม่ำเสมอ!", "4. ค่อยๆ วางเข่าลงเมื่อครบเวลา"],
    stepsEn: [
      "Rest forearms on the mat with elbows directly beneath your shoulders.",
      "Lift onto toes (or knees for a gentler start) forming a straight line from head to heels.",
      "Breathe calmly — never hold your breath!"
    ],
    stepsTh: [
      "วางท่อนแขนบนเสื่อให้ข้อศอกอยู่ตรงใต้หัวไหล่",
      "ยกตัวขึ้นด้วยปลายเท้า (หรือวางเข่าได้สำหรับมือใหม่) ให้ตัวเป็นเส้นตรง",
      "หายใจเข้าออกสม่ำเสมอ ไม่กลั้นหายใจ!"
    ],
    tipEn: "Imagine gently zipping up tight jeans to activate your lower abs.",
    tipTh: "นึกภาพว่ากำลังแขม่วพุงเบาๆ เพื่อรูดซิปกางเกง จะช่วยให้เกร็งหน้าท้องได้ถูกจุด"
  },
  core_2: {
    nameEn: "Bird-Dog Reach",
    nameTh: "ท่าเบิร์ดด็อกเหยียดแขนขาสลับ",
    tagEn: "Spine & Core Balance",
    tagTh: "สร้างสมดุลหลังและหน้าท้อง",
    musclesEn: "Core · Glutes · Lower Back",
    musclesTh: "แกนกลาง · สะโพก · หลังล่าง",
    sprite: null,
    thumb: null,
    animType: "core_birddog",
    phasesEn: ["1. Hands & knees tabletop on mat", "2. Reach opposite arm & leg out", "3. Hold level hips · 2 seconds", "4. Return gently & switch sides"],
    phasesTh: ["1. คุกเข่ามือยันเสื่อ หลังตรง", "2. เหยียดแขนและขาตรงข้ามกันออก", "3. ค้าง 2 วิ คุมสะโพกไม่เอียง", "4. กลับมาตั้งท่าแล้วสลับข้าง"],
    stepsEn: [
      "Start on hands and knees with wrists under shoulders and knees under hips.",
      "Reach your right arm forward and left leg straight back without twisting your hips.",
      "Pause smoothly, return, and switch sides."
    ],
    stepsTh: [
      "เริ่มท่าคลาน 4 ขา ข้อมือใต้ไหล่ เข่าใต้สะโพก",
      "เหยียดแขนขวาไปข้างหน้าพร้อมเหยียดขาซ้ายไปด้านหลังโดยไม่บิดสะโพก",
      "ค้างสั้นๆ แล้วสลับข้างช้าๆ"
    ],
    tipEn: "Imagine balancing a cup of tea on your lower back!",
    tipTh: "นึกภาพว่ากำลังวางแก้วชาไว้บนหลังล่างไม่ให้หก!"
  },
  core_3: {
    nameEn: "Hollow Body Hold",
    nameTh: "เกร็งท้องท่ารูปเรือ",
    tagEn: "Deep Core Mastery",
    tagTh: "กระชับหน้าท้องระดับโปร",
    musclesEn: "Deep Abs · Hip Flexors",
    musclesTh: "หน้าท้องลึก · สะโพก",
    sprite: null,
    thumb: null,
    animType: "core_hollow",
    phasesEn: ["1. Press lower back flat into mat", "2. Lift shoulders & legs gently", "3. Hold smooth banana curve", "4. Breathe steady & lower slowly"],
    phasesTh: ["1. กดหลังล่างแนบเสื่อให้สนิท", "2. ยกไหล่และขาขึ้นเล็กน้อย", "3. ค้างท่าโค้งเบาๆ เกร็งหน้าท้อง", "4. หายใจต่อเนื่องแล้ววางลงช้าๆ"],
    stepsEn: [
      "Lie on your back and press your lower back firmly into the mat.",
      "Lift head, shoulders, and straight legs slightly off the floor into a gentle curve.",
      "Keep breathing steadily — bend one knee if your lower back lifts."
    ],
    stepsTh: [
      "นอนหงายกดหลังล่างแนบเสื่อให้แน่น",
      "ยกศีรษะ ไหล่ และขาที่เหยียดตรงลอยจากพื้นเล็กน้อย",
      "หายใจสม่ำเสมอ ถ้ารู้สึกหลังแอ่นให้งอเข่าหนึ่งข้างช่วยได้"
    ],
    tipEn: "Start with arms at your sides before reaching overhead.",
    tipTh: "เริ่มจากวางแขนข้างลำตัวก่อน แล้วค่อยๆ เหยียดขึ้นเหนือศีรษะเมื่อแข็งแรงขึ้น"
  }
};

// ============================================================================
// Interactive 60fps Animated Video Coach Player (Sprite Crossfade + Studio Fallback)
// ============================================================================
const CoachPlayer = (() => {
  let rafId = null;
  let playing = true;
  let speed = 1;
  let currentKey = null;
  let img = null;
  let imgLoaded = false;
  let progress = 0; // 0..4 continuous frame phase
  let lastTs = 0;
  let onPhaseChange = null;
  let lastPhaseIdx = -1;

  function drawSprite(ctx, w, h, p) {
    const f0 = Math.floor(p) % 4;
    const f1 = (f0 + 1) % 4;
    const frac = p - Math.floor(p);
    // Hold crisp pose for 68% of each beat, smooth optical crossfade over last 32%
    const blend = frac < 0.68 ? 0 : (frac - 0.68) / 0.32;
    const fw = img.naturalWidth / 4;
    const fh = img.naturalHeight;

    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 1;
    ctx.drawImage(img, f0 * fw, 0, fw, fh, 0, 0, w, h);
    if (blend > 0.01) {
      ctx.globalAlpha = blend;
      ctx.drawImage(img, f1 * fw, 0, fw, fh, 0, 0, w, h);
      ctx.globalAlpha = 1;
    }
  }

  // Clean animated studio vector figure for the 6 advanced Tier 3/4 exercises
  function drawStudioFallback(ctx, w, h, type, p) {
    const wave = (1 - Math.cos((p / 4) * Math.PI * 2)) / 2; // 0 -> 1 -> 0 smooth motion
    // Warm sunlit studio background matching the Pixar sheets
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#f5f1ea");
    bg.addColorStop(0.72, "#ece6dc");
    bg.addColorStop(0.72, "#d8c3a5");
    bg.addColorStop(1, "#c8ad8d");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle sunlight band
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.moveTo(w * 0.55, 0);
    ctx.lineTo(w * 0.92, 0);
    ctx.lineTo(w * 0.65, h * 0.72);
    ctx.lineTo(w * 0.32, h * 0.72);
    ctx.closePath();
    ctx.fill();

    // Sage yoga mat
    ctx.fillStyle = "#94b8a5";
    ctx.beginPath();
    ctx.roundRect(w * 0.14, h * 0.73, w * 0.72, h * 0.045, 10);
    ctx.fill();

    const drawJointLine = (x1, y1, x2, y2, color, lw) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = lw;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };
    const drawHead = (x, y, r = 20) => {
      ctx.fillStyle = "#2b2d30";
      ctx.beginPath();
      ctx.arc(x - 6, y - 4, r * 0.9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#eab696";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const emerald = "#1f7a5c";
    const charcoal = "#374151";
    const skin = "#eab696";

    if (type === "push_decline") {
      // Low wooden box on left
      ctx.fillStyle = "#b58d63";
      ctx.fillRect(w * 0.14, h * 0.57, w * 0.16, h * 0.16);
      const drop = wave * 42;
      const sx = w * 0.66, sy = h * 0.50 + drop;
      const hx = w * 0.28, hy = h * 0.54 + drop * 0.25;
      drawJointLine(hx, hy, w * 0.24, h * 0.57, charcoal, 16);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, sx + 4, h * 0.73, skin, 13);
      drawHead(sx + 26, sy - 10, 19);
    } else if (type === "pull_row") {
      ctx.fillStyle = "#b58d63";
      ctx.fillRect(w * 0.28, h * 0.54, w * 0.44, h * 0.19);
      const lift = wave * 48;
      const sx = w * 0.58, sy = h * 0.42;
      const hx = w * 0.36, hy = h * 0.45;
      drawJointLine(hx, hy, w * 0.38, h * 0.56, charcoal, 16);
      drawJointLine(hx, hy, w * 0.32, h * 0.74, charcoal, 15);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, sx - 8, h * 0.54, skin, 12);
      // Rowing arm + emerald dumbbell
      const ex = sx + 8 - wave * 24, ey = sy + 36 - lift;
      const wx = sx + 6, wy = sy + 88 - lift;
      drawJointLine(sx, sy, ex, ey, skin, 13);
      drawJointLine(ex, ey, wx, wy, skin, 12);
      ctx.fillStyle = emerald;
      ctx.beginPath();
      ctx.roundRect(wx - 16, wy - 6, 32, 12, 5);
      ctx.fill();
      drawHead(sx + 26, sy - 10, 19);
    } else if (type === "pull_tempo") {
      // Straps from upper right
      drawJointLine(w * 0.74, h * 0.10, w * 0.58, h * 0.48 - wave * 34, "#1f2937", 5);
      const pull = wave * 44;
      const sx = w * 0.48 + pull * 0.55, sy = h * 0.52 - pull * 0.6;
      const fx = w * 0.76, fy = h * 0.73;
      const hx = (sx + fx) / 2, hy = (sy + fy) / 2 + 4;
      drawJointLine(hx, hy, fx, fy, charcoal, 16);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, w * 0.58, h * 0.48 - wave * 34, skin, 13);
      drawHead(sx - 18, sy - 18, 19);
    } else if (type === "squat_bulgarian") {
      ctx.fillStyle = "#b58d63";
      ctx.fillRect(w * 0.16, h * 0.56, w * 0.18, h * 0.17);
      const dip = wave * 46;
      const hx = w * 0.48, hy = h * 0.46 + dip;
      const sx = hx + 4, sy = hy - 78;
      // Back leg to box
      drawJointLine(hx, hy, w * 0.34, h * 0.59 + dip * 0.4, charcoal, 15);
      drawJointLine(w * 0.34, h * 0.59 + dip * 0.4, w * 0.25, h * 0.56, charcoal, 14);
      // Front leg
      drawJointLine(hx, hy, w * 0.62, h * 0.56 + dip * 0.2, charcoal, 16);
      drawJointLine(w * 0.62, h * 0.56 + dip * 0.2, w * 0.61, h * 0.73, charcoal, 15);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawHead(sx, sy - 26, 20);
    } else if (type === "core_birddog") {
      const reach = wave;
      const hx = w * 0.40, hy = h * 0.55;
      const sx = w * 0.60, sy = h * 0.53;
      // Supporting limbs
      drawJointLine(hx, hy, hx, h * 0.72, charcoal, 15);
      drawJointLine(sx, sy, sx, h * 0.72, skin, 12);
      // Extending opposite arm & leg
      drawJointLine(sx, sy, sx + 12 + reach * 68, sy + 20 - reach * 24, skin, 13);
      drawJointLine(hx, hy, hx - 14 - reach * 74, hy + 20 - reach * 22, charcoal, 15);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawHead(sx + 24, sy - 10, 19);
    } else {
      // core_hollow
      const lift = wave * 28;
      const hx = w * 0.50, hy = h * 0.71;
      const sx = w * 0.34, sy = h * 0.68 - lift;
      drawJointLine(hx, hy, w * 0.74, h * 0.69 - lift * 1.15, charcoal, 16);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, sx - 28, sy - 10 - lift * 0.5, skin, 12);
      drawHead(sx - 18, sy - 16, 18);
    }

    // Subtle "Animated Studio Guide" pill
    ctx.fillStyle = "rgba(22, 34, 29, 0.65)";
    ctx.beginPath();
    ctx.roundRect(14, 14, 156, 28, 14);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "600 12px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("✨ Studio Motion Guide", 26, 32);
  }

  function renderFrame() {
    const canvas = document.getElementById("coachCanvas");
    if (!canvas || !currentKey) return;
    const ctx = canvas.getContext("2d");
    const guide = EXERCISE_GUIDES[currentKey];
    if (!guide) return;

    if (guide.sprite && img && imgLoaded) {
      drawSprite(ctx, canvas.width, canvas.height, progress);
    } else {
      drawStudioFallback(ctx, canvas.width, canvas.height, guide.animType || "core_hollow", progress);
    }

    const phaseIdx = Math.floor(progress) % 4;
    if (phaseIdx !== lastPhaseIdx) {
      lastPhaseIdx = phaseIdx;
      if (onPhaseChange) onPhaseChange(phaseIdx);
    }
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    if (playing) {
      // ~1.05 sec per frame at 1x -> smooth 4.2s rep cycle
      progress = (progress + dt * 0.95 * speed) % 4;
    }
    renderFrame();
    rafId = requestAnimationFrame(tick);
  }

  function start(key, phaseCb) {
    stop();
    currentKey = key;
    onPhaseChange = phaseCb;
    playing = true;
    speed = 1;
    progress = 0;
    lastTs = 0;
    lastPhaseIdx = -1;
    imgLoaded = false;
    img = null;

    const guide = EXERCISE_GUIDES[key];
    if (guide && guide.sprite) {
      img = new Image();
      img.onload = () => { imgLoaded = true; renderFrame(); };
      img.src = guide.sprite;
    }
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
  }

  function togglePlay() {
    playing = !playing;
    lastTs = 0;
    return playing;
  }

  function toggleSpeed() {
    speed = speed === 1 ? 0.5 : 1;
    return speed;
  }

  function jumpTo(idx) {
    progress = idx;
    playing = false;
    lastPhaseIdx = -1;
    renderFrame();
  }

  return { start, stop, togglePlay, toggleSpeed, jumpTo, isPlaying: () => playing, getSpeed: () => speed };
})();
