// ============================================================================
// EvolveFit — Bilingual Exercise Coach Library (16 moves across 4 skill trees)
// + 60fps Interactive Animated Video Form Player (Pixar 4-frame sprites + fallback)
// ============================================================================

const EXERCISE_GUIDES = {
  push_0: {
    unit: "reps",
    aiSupported: true,
    aiTrackType: "push",
    cameraAngleEn: "Stand side-on to camera so AI sees your elbow bend",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นมุมงอศอกชัดเจน",
    nameEn: "Wall Push-ups",
    nameTh: "วิดพื้นกับผนัง",
    tagEn: "Gentle Chest & Arms",
    tagTh: "อกและแขนแบบอ่อนโยน (มือใหม่)",
    musclesEn: "Chest · Shoulders · Arms",
    musclesTh: "อก · ไหล่ · ต้นแขน",
    video: "media/push_0.mp4",
    videoPoster: "media/push_0_poster.webp",
    sprite: "media/push_0_hd.webp",
    spriteGrid: { cols: 3, rows: 3, frames: 9, pingPong: true, aspect: "16/9" },
    thumb: "media/push_0_anim.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "push",
    cameraAngleEn: "Stand side-on to camera so AI sees your elbow bend",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นมุมงอศอกชัดเจน",
    nameEn: "Incline Push-ups",
    nameTh: "วิดพื้นเอียงกับขอบโต๊ะ/เคาน์เตอร์",
    tagEn: "Elevated Press",
    tagTh: "วิดพื้นระดับกลาง (ใช้ม้านั่ง/เคาน์เตอร์)",
    musclesEn: "Chest · Arms · Core",
    musclesTh: "อก · แขน · แกนกลาง",
    video: "media/push_1.mp4",
    videoPoster: "media/push_1_poster.webp",
    wideThumb: true,
    sprite: "media/push_1.webp",
    thumb: "media/push_1_anim.webp",
    phasesEn: ["1. Hands on sturdy counter · Inhale", "2. Lower chest smoothly (elbows 45°)", "3. Hover near surface · Brace core", "4. Press up tall · Exhale"],
    phasesTh: ["1. มือวางขอบเคาน์เตอร์ที่มั่นคง · หายใจเข้า", "2. ลดหน้าอกลงช้าๆ (ศอกทำมุม 45°)", "3. ค้างใกล้ขอบ · เกร็งแกนกลาง", "4. ดันตัวขึ้นตรง · หายใจออก"],
    stepsEn: [
      "Place hands shoulder-width on a sturdy kitchen counter or heavy bench that cannot slip.",
      "Keep hips in line with shoulders (no sagging) as you lower your chest.",
      "Drive through your palms to press smoothly back up."
    ],
    stepsTh: [
      "วางมือกว้างเท่าไหล่บนเคาน์เตอร์ครัวหรือม้านั่งที่มั่นคงและไม่เลื่อน",
      "รักษาสะโพกให้ตรงเป็นแนวเดียวกับไหล่ ไม่แอ่นหลัง",
      "ดันฝ่ามือขึ้นกลับท่าเริ่มต้นพร้อมหายใจออก"
    ],
    tipEn: "Higher surface = easier, lower bench = stronger challenge.",
    tipTh: "ยิ่งโต๊ะสูงยิ่งง่าย ยิ่งเตี้ยยิ่งท้าทายขึ้น"
  },
  push_2: {
    unit: "reps",
    aiSupported: true,
    aiTrackType: "push",
    cameraAngleEn: "Place camera low & side-on to your mat",
    cameraAngleTh: "วางกล้องต่ำและหันข้างให้เสื่อเพื่อให้เห็นมุมงอศอก",
    nameEn: "Floor Push-ups",
    nameTh: "วิดพื้นบนเสื่อ",
    tagEn: "Classic Full Press",
    tagTh: "วิดพื้นเต็มรูปแบบ",
    musclesEn: "Chest · Triceps · Core",
    musclesTh: "อก · หลังแขน · แกนกลาง",
    video: "media/push_2.mp4",
    videoPoster: "media/push_2_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "push",
    cameraAngleEn: "Place camera low & side-on to your mat",
    cameraAngleTh: "วางกล้องต่ำและหันข้างให้เสื่อเพื่อให้เห็นมุมงอศอก",
    nameEn: "Decline Push-ups",
    nameTh: "วิดพื้นยกเท้าสูง",
    tagEn: "Upper-Chest Challenge",
    tagTh: "วิดพื้นระดับโปร (อกบน)",
    musclesEn: "Upper Chest · Shoulders · Core",
    musclesTh: "อกบน · หัวไหล่ · แกนกลาง",
    video: "media/push_3.mp4",
    videoPoster: "media/push_3_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "pull",
    cameraAngleEn: "Stand facing the camera so AI sees both arms open wide",
    cameraAngleTh: "ยืนหันหน้าเข้าหากล้องเพื่อให้ AI เห็นแขนกางออกทั้งสองข้าง",
    nameEn: "Band Pull-Aparts",
    nameTh: "ดึงยางยืดเปิดอก",
    tagEn: "Posture & Upper Back",
    tagTh: "สร้างบุคลิกและหลังบน (มือใหม่)",
    musclesEn: "Upper Back · Rear Shoulders",
    musclesTh: "หลังบน · หัวไหล่ด้านหลัง",
    video: "media/pull_0.mp4",
    videoPoster: "media/pull_0_poster.webp",
    wideThumb: true,
    sprite: "media/pull_0.webp",
    thumb: "media/pull_0_anim.webp",
    phasesEn: ["1. Hold band straight ahead · Inhale", "2. Pull hands wide at chest height", "3. Squeeze shoulder blades · Hold", "4. Return slowly with control"],
    phasesTh: ["1. ยื่นแขนจับยางยืดด้านหน้า · หายใจเข้า", "2. ดึงแขนกางออกข้างระดับหน้าอก", "3. บีบสะบักเข้าหากัน · ค้าง 1 วิ", "4. ผ่อนแขนกลับอย่างคุมจังหวะ"],
    stepsEn: [
      "Stand tall holding a light resistance band at chest height with straight arms.",
      "Pull both hands wide apart until the band lightly taps your chest.",
      "Squeeze your shoulder blades gently together, then return slowly."
    ],
    stepsTh: [
      "ยืนตัวตรง ถือยางยืดออกกำลังกายระดับหน้าอก แขนเหยียดตรง",
      "ดึงมือทั้งสองข้างกางออกจนยางยืดแตะหน้าอกเบาๆ",
      "บีบสะบักหลังเข้าหากัน 1 วินาที แล้วผ่อนกลับช้าๆ"
    ],
    tipEn: "No resistance band yet? Skip the band and open both arms wide at chest height while squeezing your shoulder blades together!",
    tipTh: "ยังไม่มีสายยางยืด? ทำมือเปล่าโดยกางแขนระดับหน้าอกแล้วบีบสะบักหลังเข้าหากันได้เลย!"
  },
  pull_1: {
    unit: "reps",
    aiSupported: false,
    nameEn: "Incline Rows",
    nameTh: "ดึงตัวเอียง (Row)",
    tagEn: "Back & Posture Builder",
    tagTh: "สร้างกล้ามเนื้อหลังและแขน",
    musclesEn: "Upper Back · Biceps · Core",
    musclesTh: "หลังบน · หน้าแขน · แกนกลาง",
    video: "media/pull_1.mp4",
    videoPoster: "media/pull_1_poster.webp",
    wideThumb: true,
    sprite: "media/pull_1.webp",
    thumb: "media/pull_1_anim.webp",
    phasesEn: ["1. Lean back with straight arms", "2. Pull elbows back toward ribs", "3. Squeeze back muscles · Smile", "4. Lower smoothly with control"],
    phasesTh: ["1. เอนตัวหลังตรง แขนเหยียดตึง", "2. ดึงข้อศอกไปด้านหลังชิดลำตัว", "3. บีบกล้ามเนื้อหลัง · ค้างสั้นๆ", "4. ผ่อนตัวลงอย่างคุมจังหวะ"],
    stepsEn: [
      "Hold suspension straps, a doorway trainer, or a sturdy waist-high bar and lean back slightly.",
      "Pull your chest toward your hands by driving elbows back.",
      "Lower slowly without letting shoulders shrug up."
    ],
    stepsTh: [
      "จับสาย TRX หรือราวที่มั่นคง แล้วเอนตัวไปด้านหลังเล็กน้อย",
      "ดึงหน้าอกเข้าหามือโดยลากข้อศอกไปด้านหลัง",
      "ผ่อนตัวลงช้าๆ โดยไม่ยกไหล่ขึ้น"
    ],
    tipEn: "Stand more upright for an easier beginner angle.",
    tipTh: "ยิ่งยืนตัวตั้งตรงมากเท่าไร ยิ่งทำได้ง่ายและสบายขึ้น"
  },
  pull_2: {
    unit: "reps",
    aiSupported: false,
    nameEn: "Single-Arm Rows",
    nameTh: "ดึงดัมเบลทีละข้าง",
    tagEn: "Balanced Back Strength",
    tagTh: "กระชับหลังและแขนทีละข้าง",
    musclesEn: "Lats · Mid-Back · Arms",
    musclesTh: "ปีกหลัง · หลังกลาง · แขน",
    video: "media/pull_2.mp4",
    videoPoster: "media/pull_2_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "pull_row",
    phasesEn: ["1. Hand & knee steady on bench", "2. Pull elbow smoothly toward hip", "3. Pause & squeeze back", "4. Lower weight slowly"],
    phasesTh: ["1. วางมือและเข่าบนม้านั่ง หลังตรง", "2. ดึงข้อศอกขึ้นเฉียงไปทางสะโพก", "3. ค้างบีบหลัง 1 วินาที", "4. วางแขนลงอย่างคุมจังหวะ"],
    stepsEn: [
      "Rest one hand on a sturdy bench or a chair braced against a wall; hold a light dumbbell or water bottle in the other hand.",
      "Pull your elbow toward your hip while keeping your back flat.",
      "Lower slowly and switch sides after your reps."
    ],
    stepsTh: [
      "วางมือข้างหนึ่งบนม้านั่งมั่นคงหรือเก้าอี้ที่ชิดผนัง อีกมือถือดัมเบลเบาหรือขวดน้ำ",
      "ดึงข้อศอกขึ้นเข้าหาเอวโดยรักษาหลังให้ตรงนิ่ง",
      "ผ่อนแขนลงช้าๆ ทำครบข้างแล้วสลับอีกข้าง"
    ],
    tipEn: "Think 'pull elbow to back pocket' rather than lifting with your wrist.",
    tipTh: "นึกภาพว่าดึงข้อศอกเข้าหากระเป๋ากางเกงด้านหลัง แทนที่จะเกร็งข้อมือ"
  },
  pull_3: {
    unit: "reps",
    aiSupported: false,
    nameEn: "Tempo Inverted Rows",
    nameTh: "ดึงตัวช้าแบบคุมจังหวะ",
    tagEn: "Deep Strength Control",
    tagTh: "สร้างพลังหลังระดับโปร",
    musclesEn: "Full Back · Biceps · Grip",
    musclesTh: "แผ่นหลังทั้งหมด · แขน · แกนกลาง",
    video: "media/pull_3.mp4",
    videoPoster: "media/pull_3_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "squat",
    cameraAngleEn: "Stand side-on to camera so AI sees your hip & knee bend",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นมุมย่อสะโพกและเข่าชัด",
    nameEn: "Box Squats",
    nameTh: "สควอตแตะเก้าอี้/กล่อง",
    tagEn: "Beginner Legs & Glutes",
    tagTh: "ปั้นขาและสะโพก (เหมาะกับมือใหม่)",
    musclesEn: "Glutes · Thighs · Core",
    musclesTh: "สะโพก · ต้นขา · แกนกลาง",
    video: "media/squat_0.mp4",
    videoPoster: "media/squat_0_poster.webp",
    sprite: "media/squat_0_hd.webp",
    spriteGrid: { cols: 3, rows: 2, frames: 6, pingPong: true, aspect: "16/9" },
    thumb: "media/squat_0_anim.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "squat",
    cameraAngleEn: "Stand side-on to camera so AI sees your squat depth",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นความลึกของการย่อ",
    nameEn: "Bodyweight Squats",
    nameTh: "สควอตน้ำหนักตัว",
    tagEn: "Full Lower-Body Flow",
    tagTh: "สควอตเต็มช่วงกระชับขาและสะโพก",
    musclesEn: "Glutes · Quads · Core",
    musclesTh: "สะโพก · หน้าขา · แกนกลาง",
    video: "media/squat_1.mp4",
    videoPoster: "media/squat_1_poster.webp",
    wideThumb: true,
    sprite: "media/squat_1.webp",
    thumb: "media/squat_1_anim.webp",
    phasesEn: ["1. Feet shoulder-width · Inhale", "2. Hips back, knees open gently", "3. Thighs near parallel · Chest up", "4. Drive up tall · Exhale"],
    phasesTh: ["1. ยืนกางเท้าเท่าไหล่ · หายใจเข้า", "2. ย่อสะโพกลง เข่าเปิดตามปลายเท้า", "3. ต้นขาเกือบขนานพื้น · อกผาย", "4. ยืนขึ้นตรง · หายใจออก"],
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "squat",
    cameraAngleEn: "Stand side-on to camera so AI sees your front knee bend",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นมุมย่อเข่าหน้า",
    nameEn: "Split Squats",
    nameTh: "สควอตขาแยก (ลันจ์อยู่กับที่)",
    tagEn: "Balance & Sculpting",
    tagTh: "ฝึกทรงตัวและกระชับขาสวย",
    musclesEn: "Glutes · Quads · Balance",
    musclesTh: "สะโพก · ต้นขา · การทรงตัว",
    video: "media/squat_2.mp4",
    videoPoster: "media/squat_2_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: true,
    aiTrackType: "squat",
    cameraAngleEn: "Stand side-on to camera so AI sees your front knee bend",
    cameraAngleTh: "ยืนหันข้างให้กล้องเพื่อให้ AI เห็นมุมย่อเข่าหน้า",
    nameEn: "Bulgarian Split Squats",
    nameTh: "สควอตขาแยกวางเท้าหลังบนม้านั่ง",
    tagEn: "Glute Power Tier",
    tagTh: "ปั้นสะโพกและขาระดับโปร",
    musclesEn: "Glutes · Quads · Stability",
    musclesTh: "สะโพก · ต้นขา · ความมั่นคง",
    video: "media/squat_3.mp4",
    videoPoster: "media/squat_3_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: false,
    nameEn: "Dead Bugs",
    nameTh: "บริหารหน้าท้องท่านอนสลับแขนขา",
    tagEn: "Gentle Core Control",
    tagTh: "ฝึกแกนกลางลำตัว (เหมาะกับมือใหม่)",
    musclesEn: "Deep Core · Lower Back Stability",
    musclesTh: "หน้าท้องชั้นลึก · ประคองหลังล่าง",
    video: "media/core_0.mp4",
    videoPoster: "media/core_0_poster.webp",
    wideThumb: true,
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
    unit: "sec",
    aiSupported: true,
    aiTrackType: "hold",
    cameraAngleEn: "Place camera low & side-on to your mat for timed hold",
    cameraAngleTh: "วางกล้องต่ำด้านข้างเสื่อเพื่อจับเวลาค้างท่า",
    nameEn: "Forearm Plank",
    nameTh: "แพลงก์วางศอก",
    tagEn: "Full Core Stability",
    tagTh: "กระชับหน้าท้องและแกนกลาง",
    musclesEn: "Abs · Obliques · Shoulders",
    musclesTh: "หน้าท้อง · เอว · หัวไหล่",
    video: "media/core_1.mp4",
    videoPoster: "media/core_1_poster.webp",
    wideThumb: true,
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
    unit: "reps",
    aiSupported: false,
    nameEn: "Bird-Dog Reach",
    nameTh: "ท่าเบิร์ดด็อกเหยียดแขนขาสลับ",
    tagEn: "Spine & Core Balance",
    tagTh: "สร้างสมดุลหลังและหน้าท้อง",
    musclesEn: "Core · Glutes · Lower Back",
    musclesTh: "แกนกลาง · สะโพก · หลังล่าง",
    video: "media/core_2.mp4",
    videoPoster: "media/core_2_poster.webp",
    wideThumb: true,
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
    unit: "sec",
    aiSupported: true,
    aiTrackType: "hold",
    cameraAngleEn: "Place camera low & side-on to your mat for timed hold",
    cameraAngleTh: "วางกล้องต่ำด้านข้างเสื่อเพื่อจับเวลาค้างท่า",
    nameEn: "Hollow Body Hold",
    nameTh: "ท่าฮอลโลว์บอดี้ (นอนหงายเกร็งท้องค้าง)",
    tagEn: "Deep Core Mastery",
    tagTh: "กระชับหน้าท้องระดับโปร",
    musclesEn: "Deep Abs · Hip Flexors",
    musclesTh: "หน้าท้องลึก · สะโพก",
    video: "media/core_3.mp4",
    videoPoster: "media/core_3_poster.webp",
    wideThumb: true,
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
  },

  // ==========================================================================
  // 12 Curated Beginner-Friendly Bonus Exercises (Add-on Library)
  // ==========================================================================
  bonus_glute_bridge: {
    bonus: true,
    category: "glutes",
    icon: "🍑",
    defaultSets: 3,
    defaultReps: 12,
    unit: "reps",
    aiSupported: true,
    aiTrackType: "bridge",
    cameraAngleEn: "Place camera low & side-on to your mat so AI sees hips lift",
    cameraAngleTh: "วางกล้องต่ำด้านข้างเสื่อเพื่อให้ AI เห็นจังหวะยกสะโพก",
    nameEn: "Glute Bridges",
    nameTh: "ท่ายกสะโพก (Glute Bridge)",
    tagEn: "Glute & Core Strength",
    tagTh: "กระชับสะโพก เสริมความแข็งแรงแกนกลาง",
    musclesEn: "Glutes · Hamstrings · Core",
    musclesTh: "สะโพก · ต้นขาหลัง · แกนกลาง",
    video: "media/bonus_glute_bridge.mp4",
    videoPoster: "media/bonus_glute_bridge_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_bridge",
    phasesEn: ["1. Lie on mat, knees bent · Inhale", "2. Press heels & lift hips gently", "3. Squeeze glutes at top · 1 sec", "4. Lower spine slowly · Exhale"],
    phasesTh: ["1. นอนหงายชันเข่า · หายใจเข้า", "2. กดส้นเท้าแล้วยกสะโพกขึ้น", "3. บีบก้นค้าง 1 วิ ด้านบน", "4. วางสะโพกลงช้าๆ · หายใจออก"],
    stepsEn: [
      "Lie on your back with knees bent and feet flat, hip-width apart.",
      "Press through your heels to lift your hips until thighs and torso form a smooth line.",
      "Squeeze your glutes at the top for 1 second, then lower down slowly."
    ],
    stepsTh: [
      "นอนหงายชันเข่า วางเท้าแนบพื้นกว้างเท่าช่วงสะโพก",
      "กดส้นเท้าแล้วยกสะโพกขึ้นจนลำตัวและต้นขาเป็นเส้นตรง",
      "บีบกล้ามเนื้อสะโพกค้าง 1 วินาที แล้ววางลงช้าๆ"
    ],
    tipEn: "Keep your ribs soft — lift from your glutes, not by arching your lower back!",
    tipTh: "เน้นออกแรงบีบจากสะโพก ไม่ต้องแอ่นหลังล่างขึ้นสูงเกินไป"
  },
  bonus_calf_raises: {
    bonus: true,
    category: "glutes",
    icon: "🩰",
    defaultSets: 3,
    defaultReps: 15,
    unit: "reps",
    aiSupported: false,
    nameEn: "Standing Calf Raises",
    nameTh: "เขย่งปลายเท้ากระชับน่อง",
    tagEn: "Sculpted Calves & Ankle Balance",
    tagTh: "กระชับน่องและข้อเท้าแข็งแรง",
    musclesEn: "Calves · Ankles · Balance",
    musclesTh: "น่อง · ข้อเท้า · การทรงตัว",
    video: "media/bonus_calf_raises.mp4",
    videoPoster: "media/bonus_calf_raises_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_calf",
    phasesEn: ["1. Stand tall near wall/chair", "2. Rise smoothly onto tiptoes", "3. Pause tall at top · 1 sec", "4. Lower heels slowly with control"],
    phasesTh: ["1. ยืนตัวตรงใกล้ผนังหรือเก้าอี้", "2. ค่อยๆ เขย่งปลายเท้าขึ้นสูง", "3. ค้างด้านบน 1 วิ เกร็งน่อง", "4. ค่อยๆ วางส้นเท้าลงช้าๆ"],
    stepsEn: [
      "Stand tall with feet hip-width apart, touching a wall or chair lightly for balance.",
      "Lift both heels smoothly as high as comfortable onto the balls of your feet.",
      "Pause for 1 second at the top, then lower slowly."
    ],
    stepsTh: [
      "ยืนตรงกางเท้าเท่าสะโพก แตะผนังหรือเก้าอี้เบาๆ เพื่อช่วยทรงตัว",
      "ค่อยๆ ยกส้นเท้าเขย่งขึ้นให้สูงที่สุดเท่าที่สบาย",
      "ค้างด้านบน 1 วินาที แล้วค่อยๆ วางส้นเท้าลงอย่างคุมจังหวะ"
    ],
    tipEn: "Slow lowering builds sleek, strong ankles and calves!",
    tipTh: "ยิ่งวางส้นเท้าลงช้าๆ ยิ่งช่วยกระชับน่องและข้อเท้าได้ดีมาก"
  },
  bonus_side_leg_lift: {
    bonus: true,
    category: "glutes",
    icon: "🦢",
    defaultSets: 3,
    defaultReps: 12,
    unit: "reps",
    aiSupported: false,
    nameEn: "Standing Side Leg Lifts",
    nameTh: "กางขาด้านข้างกระชับสะโพก",
    tagEn: "Outer Hip & Graceful Balance",
    tagTh: "กระชับสะโพกข้างและต้นขา",
    musclesEn: "Outer Glutes · Hips · Core",
    musclesTh: "สะโพกด้านข้าง · แกนกลาง",
    video: "media/bonus_side_leg_lift.mp4",
    videoPoster: "media/bonus_side_leg_lift_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_side_leg",
    phasesEn: ["1. Stand tall holding chair back", "2. Lift outer leg smoothly to side", "3. Keep torso upright · Hold 1 sec", "4. Lower gently & repeat both sides"],
    phasesTh: ["1. ยืนตรงจับพนักเก้าอี้เบาๆ", "2. ค่อยๆ กางขาออกด้านข้าง", "3. ลำตัวตั้งตรงไม่เอียง · ค้าง 1 วิ", "4. วางลงช้าๆ แล้วทำสลับอีกข้าง"],
    stepsEn: [
      "Stand tall behind a sturdy chair with hands lightly resting on the backrest.",
      "Keep your toes pointing forward and lift one straight leg smoothly out to the side.",
      "Lower with control without leaning sideways; do both legs."
    ],
    stepsTh: [
      "ยืนตรงหลังเก้าอี้ ใช้มือแตะพนักเก้าอี้เบาๆ",
      "หันปลายเท้าชี้ไปข้างหน้าแล้วกางขาที่เหยียดตรงออกด้านข้างช้าๆ",
      "ค่อยๆ วางลงโดยไม่เอียงตัว ทำครบแล้วสลับอีกข้าง"
    ],
    tipEn: "Even a small controlled lift works your outer glutes wonderfully!",
    tipTh: "ไม่จำเป็นต้องยกขาสูงมาก แค่ยกอย่างคุมจังหวะก็โดนสะโพกข้างเต็มๆ"
  },
  bonus_wall_angels: {
    bonus: true,
    category: "posture",
    icon: "🦋",
    defaultSets: 3,
    defaultReps: 10,
    unit: "reps",
    aiSupported: true,
    aiTrackType: "arms_up",
    cameraAngleEn: "Stand facing the camera with back gently against a wall",
    cameraAngleTh: "ยืนพิงผนังและหันหน้าเข้าหากล้องเพื่อให้ AI เห็นแขนขึ้นลง",
    nameEn: "Wall Angels",
    nameTh: "วาดแขนชิดผนังเปิดอก",
    tagEn: "Chest Opening & Shoulder Mobility",
    tagTh: "เปิดอก คลายไหล่ตึง",
    musclesEn: "Upper Back · Shoulders · Posture",
    musclesTh: "หลังบน · หัวไหล่ · บุคลิกภาพ",
    video: "media/bonus_wall_angels.mp4",
    videoPoster: "media/bonus_wall_angels_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_wall_angel",
    phasesEn: ["1. Stand with back against wall", "2. Arms in 'W' shape on wall", "3. Slide hands up into gentle 'Y'", "4. Glide back down & squeeze blades"],
    phasesTh: ["1. ยืนพิงผนังให้หลังและศีรษะแตะผนัง", "2. ยกแขนเป็นรูปตัว W ชิดผนัง", "3. เลื่อนแขนขึ้นด้านบนเป็นรูปตัว Y", "4. เลื่อนแขนลงช้าๆ พร้อมบีบสะบัก"],
    stepsEn: [
      "Stand with your back, shoulders, and head resting gently against a wall, feet a step forward.",
      "Raise bent elbows to shoulder height like a 'W' with backs of hands near the wall.",
      "Slowly slide arms upward into a 'Y' while breathing calmly, then glide back down."
    ],
    stepsTh: [
      "ยืนพิงผนังให้หลัง ไหล่ และศีรษะแตะผนัง ก้าวเท้าออกหน้าผนังเล็กน้อย",
      "ยกแขนงอศอกระดับไหล่เป็นรูปตัว W หลังมือแตะผนัง",
      "ค่อยๆ เลื่อนแขนขึ้นเป็นรูปตัว Y แล้วเลื่อนกลับลงช้าๆ"
    ],
    tipEn: "Amazing after phone or desk time — only slide as high as feels comfortable!",
    tipTh: "ดีมากหลังเล่นมือถือหรือนั่งทำงาน เลื่อนแขนขึ้นสูงเท่าที่ไหล่ไม่ตึง"
  },
  bonus_tricep_dips: {
    bonus: true,
    category: "posture",
    icon: "💪",
    defaultSets: 3,
    defaultReps: 8,
    unit: "reps",
    aiSupported: true,
    aiTrackType: "push",
    cameraAngleEn: "Place camera side-on to your chair so AI sees your elbow bend",
    cameraAngleTh: "วางกล้องด้านข้างเก้าอี้เพื่อให้ AI เห็นมุมงอศอก",
    nameEn: "Chair Tricep Dips",
    nameTh: "บริหารหลังแขนกับเก้าอี้",
    tagEn: "Toned Back of Arms",
    tagTh: "กระชับท้องแขนและหลังแขน",
    musclesEn: "Triceps · Shoulders",
    musclesTh: "หลังแขน · หัวไหล่",
    video: "media/bonus_tricep_dips.mp4",
    videoPoster: "media/bonus_tricep_dips_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_tricep_dip",
    phasesEn: ["1. Hands on sturdy chair edge", "2. Bend elbows straight back", "3. Gentle dip close to chair", "4. Press palms up smoothly · Exhale"],
    phasesTh: ["1. วางมือจับขอบเก้าอี้ที่มั่นคง", "2. งอศอกชี้ตรงไปด้านหลัง", "3. หย่อนตัวลงเบาๆ ใกล้ขอบเก้าอี้", "4. ดันฝ่ามือเหยียดแขนขึ้น · หายใจออก"],
    stepsEn: [
      "Sit on a sturdy chair against a wall, hands gripping the front edge beside your hips.",
      "Scoot hips just off the seat with knees bent (easier) and elbows pointing straight back.",
      "Lower smoothly a few inches, then press back up through your palms."
    ],
    stepsTh: [
      "นั่งขอบเก้าอี้ที่ชิดผนัง วางมือจับขอบเก้าอี้ข้างสะโพก",
      "ขยับสะโพกพ้นขอบเก้าอี้เล็กน้อย ชันเข่าไว้ (จะง่ายกว่า) ศอกชี้ไปด้านหลัง",
      "หย่อนตัวลงเบาๆ แล้วดันมือเหยียดแขนขึ้นตรง"
    ],
    tipEn: "Keep hips close to the chair and shoulders down away from your ears.",
    tipTh: "ให้สะโพกอยู่ใกล้ขอบเก้าอี้และกดไหล่ลง ไม่ยกไหล่ขึ้นหาหู"
  },
  bonus_arm_circles: {
    bonus: true,
    category: "posture",
    icon: "🌸",
    defaultSets: 3,
    defaultReps: 20,
    unit: "sec",
    aiSupported: true,
    aiTrackType: "hold",
    cameraAngleEn: "Stand facing the camera for timed arm circles",
    cameraAngleTh: "ยืนหันหน้าเข้าหากล้องเพื่อจับเวลาหมุนแขน",
    nameEn: "Shoulder Arm Circles",
    nameTh: "หมุนแขนกระชับไหล่และแขน",
    tagEn: "Light Arm Toning & Warm-up",
    tagTh: "วอร์มไหล่และกระชับแขนแบบเบาๆ",
    musclesEn: "Shoulders · Upper Arms",
    musclesTh: "หัวไหล่ · ต้นแขน",
    video: "media/bonus_arm_circles.mp4",
    videoPoster: "media/bonus_arm_circles_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_arm_circle",
    phasesEn: ["1. Stand tall, arms out to 'T'", "2. Draw smooth forward circles", "3. Keep neck long & relaxed", "4. Reverse circles smoothly"],
    phasesTh: ["1. ยืนตรง กางแขนออกเป็นรูปตัว T", "2. วาดแขนเป็นวงกลมไปด้านหน้าช้าๆ", "3. ผ่อนคลายคอและไหล่ไม่เกร็ง", "4. สลับหมุนย้อนกลับไปด้านหลัง"],
    stepsEn: [
      "Stand tall with arms extended out to your sides at shoulder height.",
      "Make neat, controlled small circles forward for half the time.",
      "Reverse direction smoothly for the second half — breathe relaxed!"
    ],
    stepsTh: [
      "ยืนตัวตรง กางแขนทั้งสองข้างออกระดับหัวไหล่",
      "หมุนแขนเป็นวงกลมเล็กๆ ไปด้านหน้าครึ่งเวลา",
      "สลับหมุนย้อนกลับไปด้านหลังในครึ่งเวลาหลังพร้อมหายใจสบายๆ"
    ],
    tipEn: "Feels gentle at first, then gives a lovely sculpting burn by second 15!",
    tipTh: "เริ่มเบาๆ แต่พอครบ 15 วินาทีจะรู้สึกกระชับต้นแขนและไหล่ชัดเจนมาก"
  },
  bonus_bird_dog: {
    bonus: true,
    category: "core",
    icon: "🌿",
    defaultSets: 3,
    defaultReps: 8,
    unit: "reps",
    aiSupported: false,
    nameEn: "Gentle Bird-Dog Balance",
    nameTh: "ท่าเบิร์ดด็อกทรงตัวเสริมแกนกลาง",
    tagEn: "Beginner Core & Balance",
    tagTh: "สร้างสมดุลหลังและหน้าท้อง (เหมาะกับมือใหม่)",
    musclesEn: "Core · Glutes · Back",
    musclesTh: "แกนกลาง · สะโพก · หลัง",
    video: "media/core_2.mp4",
    videoPoster: "media/core_2_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "core_birddog",
    phasesEn: ["1. Tabletop on mat · Neutral back", "2. Reach opposite arm & leg out", "3. Hold level hips · 2 sec", "4. Return & alternate slowly"],
    phasesTh: ["1. คุกเข่ามือยันเสื่อ หลังตรง", "2. เหยียดแขนและขาตรงข้ามกัน", "3. ค้าง 2 วิ คุมสะโพกให้นิ่ง", "4. กลับท่าตั้งต้นแล้วสลับข้าง"],
    stepsEn: [
      "Start on hands and knees on a yoga mat, wrists under shoulders and knees under hips.",
      "Extend one arm forward and the opposite leg back slowly.",
      "Pause 2 seconds with level hips, then switch sides."
    ],
    stepsTh: [
      "คุกเข่ามือยันเสื่อ ข้อมือใต้ไหล่ เข่าใต้สะโพก",
      "เหยียดแขนหนึ่งข้างไปด้านหน้าพร้อมขาตรงข้ามไปด้านหลังช้าๆ",
      "ค้างไว้ 2 วินาทีแล้วสลับข้างอย่างช้าๆ"
    ],
    tipEn: "Gentle beginner alternative to planks — take your time with balance!",
    tipTh: "เหมาะกับมือใหม่ เป็นอีกทางเลือกที่สบายกว่าท่าแพลงก์"
  },
  bonus_standing_march: {
    bonus: true,
    category: "core",
    icon: "⚡",
    defaultSets: 3,
    defaultReps: 16,
    unit: "reps",
    aiSupported: true,
    aiTrackType: "march",
    cameraAngleEn: "Stand facing or slightly angled toward camera",
    cameraAngleTh: "ยืนหันหน้าหรือเฉียงเล็กน้อยเข้าหากล้อง",
    nameEn: "Core Standing March",
    nameTh: "ยืนยกเข่าสูงเกร็งหน้าท้อง",
    tagEn: "Zero-Floor Standing Abs",
    tagTh: "บริหารหน้าท้องแบบยืนไม่ต้องนอนเสื่อ",
    musclesEn: "Lower Abs · Hip Flexors · Balance",
    musclesTh: "หน้าท้องล่าง · สะโพก · ทรงตัว",
    video: "media/bonus_standing_march.mp4",
    videoPoster: "media/bonus_standing_march_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_standing_march",
    phasesEn: ["1. Stand tall · Hands near chest", "2. Exhale & lift right knee high", "3. Lower smoothly with control", "4. Lift left knee & keep core engaged"],
    phasesTh: ["1. ยืนตัวตรง วางมือระดับอก", "2. หายใจออกพร้อมยกเข่าขวาสูง", "3. ค่อยๆ วางเท้าลงอย่างคุมจังหวะ", "4. สลับยกเข่าซ้ายพร้อมเกร็งหน้าท้อง"],
    stepsEn: [
      "Stand tall with core gently braced and elbows bent comfortably.",
      "Exhale as you lift one knee smoothly up toward hip height without leaning back.",
      "Lower gently and alternate legs in a steady rhythm."
    ],
    stepsTh: [
      "ยืนตัวตรง เกร็งหน้าท้องเบาๆ งอศอกสบายๆ",
      "หายใจออกแล้วยกเข่าขึ้นระดับสะโพกโดยไม่เอนหลัง",
      "วางเท้าลงเบาๆ แล้วสลับข้างเป็นจังหวะสม่ำเสมอ"
    ],
    tipEn: "Works wonderfully with the live AI Camera Rep Counter!",
    tipTh: "ท่านี้ใช้คู่กับกล้อง AI นับจำนวนครั้งได้แม่นยำและสนุกมาก!"
  },
  bonus_side_plank_knee: {
    bonus: true,
    category: "core",
    icon: "✨",
    defaultSets: 3,
    defaultReps: 15,
    unit: "sec",
    aiSupported: true,
    aiTrackType: "hold",
    cameraAngleEn: "Place camera low facing your mat for timed hold",
    cameraAngleTh: "วางกล้องต่ำหันเข้าหาเสื่อเพื่อจับเวลาค้างท่า",
    nameEn: "Knee Side Plank",
    nameTh: "แพลงก์ตะแคงวางเข่ากระชับเอว",
    tagEn: "Gentle Waist & Obliques",
    tagTh: "กระชับเอวและข้างลำตัว (มือใหม่)",
    musclesEn: "Obliques · Waist · Shoulders",
    musclesTh: "เอว · ข้างลำตัว · ไหล่",
    video: "media/bonus_side_plank_knee.mp4",
    videoPoster: "media/bonus_side_plank_knee_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_side_plank",
    phasesEn: ["1. Lie on side, elbow under shoulder", "2. Bend bottom knee for support", "3. Lift hips into clean diagonal", "4. Breathe steady & switch sides"],
    phasesTh: ["1. นอนตะแคง วางศอกตรงใต้หัวไหล่", "2. งอเข่าล่างช่วยรับน้ำหนัก", "3. ยกสะโพกขึ้นให้ลำตัวตรง", "4. หายใจสม่ำเสมอแล้วสลับอีกข้าง"],
    stepsEn: [
      "Lie on your side with forearm resting on the mat and elbow directly under shoulder.",
      "Keep knees softly bent and lift your hips off the mat into a smooth straight line.",
      "Hold gently while breathing calmly, then switch sides."
    ],
    stepsTh: [
      "นอนตะแคงวางท่อนแขนบนเสื่อ ข้อศอกอยู่ตรงใต้หัวไหล่",
      "งอเข่าช่วยรับน้ำหนักแล้วยกสะโพกขึ้นให้ลำตัวเป็นเส้นตรง",
      "ค้างท่าพร้อมหายใจสบายๆ แล้วสลับทำอีกข้าง"
    ],
    tipEn: "Keep your chest open forward instead of rolling toward the mat.",
    tipTh: "เปิดหน้าอกตรงไปด้านหน้า ไม่คว่ำไหล่ลงหาพื้น"
  },
  bonus_cat_cow: {
    bonus: true,
    category: "mobility",
    icon: "🐱",
    defaultSets: 3,
    defaultReps: 8,
    unit: "reps",
    aiSupported: false,
    nameEn: "Cat-Cow Spine Stretch",
    nameTh: "ยืดหลังท่าแมว-วัว",
    tagEn: "Back Mobility & Relaxation",
    tagTh: "เพิ่มความยืดหยุ่นหลัง ผ่อนคลาย",
    musclesEn: "Spine · Neck · Core Mobility",
    musclesTh: "กระดูกสันหลัง · คอ · ความยืดหยุ่น",
    video: "media/bonus_cat_cow.mp4",
    videoPoster: "media/bonus_cat_cow_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_cat_cow",
    phasesEn: ["1. Hands & knees comfortably", "2. Inhale · Soft belly & lift chest", "3. Exhale · Round back smoothly", "4. Flow gently with your breath"],
    phasesTh: ["1. คุกเข่ามือยันเสื่อสบายๆ", "2. หายใจเข้า · หย่อนท้องเงยหน้าเบาๆ", "3. หายใจออก · โก่งหลังเก็บคางช้าๆ", "4. เคลื่อนไหวช้าๆ ตามจังหวะหายใจ"],
    stepsEn: [
      "Start on hands and knees with a relaxed neck.",
      "Inhale as you gently dip your belly and lift your chest forward (Cow).",
      "Exhale as you round your spine up toward the ceiling and tuck your chin (Cat)."
    ],
    stepsTh: [
      "ตั้งท่าคลาน 4 ขา ผ่อนคลายคอและไหล่",
      "หายใจเข้า ค่อยๆ หย่อนหน้าท้องและยืดอกมองไปด้านหน้า (ท่าวัว)",
      "หายใจออก โก่งหลังขึ้นด้านบนและเก็บคางเข้าหาอก (ท่าแมว)"
    ],
    tipEn: "Perfect as a warm-up before strength or a calming stretch afterward.",
    tipTh: "เหมาะมากสำหรับวอร์มอัปก่อนเริ่ม หรือยืดคลายหลังออกกำลังกาย"
  },
  bonus_step_jacks: {
    bonus: true,
    category: "mobility",
    icon: "🌟",
    defaultSets: 3,
    defaultReps: 20,
    unit: "reps",
    aiSupported: true,
    aiTrackType: "arms_up",
    cameraAngleEn: "Stand facing the camera so AI sees both arms sweep overhead",
    cameraAngleTh: "ยืนหันหน้าเข้าหากล้องเพื่อให้ AI เห็นแขนยกขึ้นเหนือศีรษะ",
    nameEn: "Low-Impact Step Jacks",
    nameTh: "ก้าวแตะสลับยกแขน (ไม่กระโดด)",
    tagEn: "Low-Impact Cardio Warm-up",
    tagTh: "คาร์ดิโอแรงกระแทกต่ำ วอร์มอัปเบาๆ",
    musclesEn: "Full Body · Heart Health · Shoulders",
    musclesTh: "ทั้งตัว · หัวใจและหลอดเลือด · ไหล่",
    video: "media/bonus_step_jacks.mp4",
    videoPoster: "media/bonus_step_jacks_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_step_jack",
    phasesEn: ["1. Stand tall · Feet together", "2. Step right foot out & raise arms", "3. Return smoothly to center", "4. Step left foot out & raise arms"],
    phasesTh: ["1. ยืนตัวตรง เท้าชิด", "2. ก้าวเท้าขวาออกด้านข้างพร้อมชูแขน", "3. กลับมาตรงกลางช้าๆ", "4. ก้าวเท้าซ้ายออกพร้อมชูแขนขึ้น"],
    stepsEn: [
      "Stand tall with arms down at your sides.",
      "Step your right foot out to the side while sweeping both arms overhead — no jumping!",
      "Return to center and repeat smoothly to the left side."
    ],
    stepsTh: [
      "ยืนตัวตรง วางแขนข้างลำตัว",
      "ก้าวเท้าขวาออกด้านข้างพร้อมวาดแขนทั้งสองข้างขึ้นเหนือศีรษะ (ไม่ต้องกระโดด)",
      "ดึงเท้ากลับมาตรงกลางแล้วก้าวสลับไปด้านซ้ายต่อเนื่อง"
    ],
    tipEn: "Low-impact warm-up that is super fun to count live with the AI Camera!",
    tipTh: "แรงกระแทกต่ำ และนับด้วยกล้อง AI ได้สนุกมากๆ!"
  },
  bonus_child_pose: {
    bonus: true,
    category: "mobility",
    icon: "🧘‍♀️",
    defaultSets: 2,
    defaultReps: 30,
    unit: "sec",
    aiSupported: true,
    aiTrackType: "hold",
    cameraAngleEn: "Place camera low beside your mat for timed recovery hold",
    cameraAngleTh: "วางกล้องต่ำข้างเสื่อเพื่อจับเวลาท่าผ่อนคลาย",
    nameEn: "Child's Pose Recovery",
    nameTh: "ท่าเด็กหมอบผ่อนคลาย",
    tagEn: "Deep Calm Cool-Down",
    tagTh: "ผ่อนคลายหลังและสะโพกหลังจบเซสชัน",
    musclesEn: "Lower Back · Hips · Shoulders",
    musclesTh: "หลังล่าง · สะโพก · หัวไหล่",
    video: "media/bonus_child_pose.mp4",
    videoPoster: "media/bonus_child_pose_poster.webp",
    wideThumb: true,
    sprite: null,
    thumb: null,
    animType: "bonus_child_pose",
    phasesEn: ["1. Kneel softly on yoga mat", "2. Sit hips back toward heels", "3. Walk fingertips long forward", "4. Deep slow belly breaths"],
    phasesTh: ["1. คุกเข่าสบายๆ บนเสื่อโยคะ", "2. หย่อนสะโพกนั่งทับส้นเท้า", "3. เหยียดแขนยาวไปด้านหน้า", "4. หายใจเข้าออกลึกๆ ช้าๆ"],
    stepsEn: [
      "Kneel comfortably on a mat with big toes touching and knees slightly wide.",
      "Sit hips back gently toward your heels and reach arms long in front of you.",
      "Rest your forehead softly toward the mat and take slow, deep breaths."
    ],
    stepsTh: [
      "คุกเข่าบนเสื่อให้ปลายนิ้วโป้งเท้าแตะกัน แยกเข่าออกเล็กน้อย",
      "หย่อนสะโพกไปหาส้นเท้าและเหยียดแขนยาวไปข้างหน้า",
      "วางหน้าผากผ่อนคลายลงใกล้เสื่อ แล้วหายใจลึกๆ ช้าๆ"
    ],
    tipEn: "The best reward at the end of any workout!",
    tipTh: "เป็นท่าปิดท้ายที่ช่วยให้ร่างกายสดชื่นและผ่อนคลายที่สุด"
  }
};

const BONUS_CATEGORIES = [
  { id: "all", labelEn: "All (12)", labelTh: "ทั้งหมด" },
  { id: "glutes", labelEn: "🍑 Glutes & Legs", labelTh: "สะโพกและขา" },
  { id: "posture", labelEn: "✨ Arms & Posture", labelTh: "แขนและบุคลิก" },
  { id: "core", labelEn: "🌿 Core & Balance", labelTh: "แกนกลาง" },
  { id: "mobility", labelEn: "🧘‍♀️ Mobility & Cardio", labelTh: "ยืดเหยียด/คาร์ดิโอ" }
];

const BONUS_EXERCISE_KEYS = Object.keys(EXERCISE_GUIDES).filter(k => EXERCISE_GUIDES[k].bonus);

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

  // Smooth biomechanical 60fps grid ping-pong engine (16:9 Apple Fitness+-style tempo)
  function mapCycleToGridPos(t, grid) {
    // t in [0, 1): 0..0.44 eccentric descent, 0.44..0.54 bottom pause, 0.54..0.94 concentric return, 0.94..1.00 top reset
    const maxIdx = Math.max(1, (grid.frames || 1) - 1);
    if (!grid.pingPong) {
      return (t * grid.frames) % grid.frames;
    }
    let u = 0;
    if (t < 0.44) {
      const k = t / 0.44;
      u = 0.5 * (1 - Math.cos(Math.PI * k)); // smooth ease-in-out descent
    } else if (t < 0.54) {
      u = 1; // controlled pause at peak/bottom
    } else if (t < 0.94) {
      const k = (t - 0.54) / 0.40;
      u = 0.5 * (1 + Math.cos(Math.PI * k)); // smooth ease-in-out return
    } else {
      u = 0; // crisp upright start/reset
    }
    return u * maxIdx;
  }

  function mapCycleToPhase(t) {
    if (t < 0.10 || t >= 0.94) return 0; // 1. Start / Inhale
    if (t < 0.43) return 1;              // 2. Lower smoothly
    if (t < 0.57) return 2;              // 3. Controlled pause at bottom
    return 3;                            // 4. Press / Stand back up · Exhale
  }

  function drawGridSprite(ctx, w, h, t, grid) {
    const fw = img.naturalWidth / grid.cols;
    const fh = img.naturalHeight / grid.rows;
    const pos = mapCycleToGridPos(t, grid);
    const maxIdx = Math.max(0, grid.frames - 1);
    const i0 = Math.min(maxIdx, Math.floor(pos));
    const i1 = Math.min(maxIdx, i0 + 1);
    const frac = pos - i0;
    // Tight smoothstep crossfade only across the middle 60% of each micro-step to stay sharp & fluid
    let alpha = 0;
    if (frac > 0.20 && frac < 0.80) {
      const s = (frac - 0.20) / 0.60;
      alpha = s * s * (3 - 2 * s);
    } else if (frac >= 0.80) {
      alpha = 1;
    }

    const drawCell = (idx) => {
      const r = Math.floor(idx / grid.cols);
      const c = idx % grid.cols;
      ctx.drawImage(img, c * fw, r * fh, fw, fh, 0, 0, w, h);
    };

    ctx.clearRect(0, 0, w, h);
    ctx.globalAlpha = 1;
    drawCell(i0);
    if (i1 !== i0 && alpha > 0.01) {
      ctx.globalAlpha = alpha;
      drawCell(i1);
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
      drawJointLine(hx, hy, hx, h * 0.72, charcoal, 15);
      drawJointLine(sx, sy, sx, h * 0.72, skin, 12);
      drawJointLine(sx, sy, sx + 12 + reach * 68, sy + 20 - reach * 24, skin, 13);
      drawJointLine(hx, hy, hx - 14 - reach * 74, hy + 20 - reach * 22, charcoal, 15);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawHead(sx + 24, sy - 10, 19);
    } else if (type === "bonus_bridge") {
      const lift = wave * 44;
      const sx = w * 0.30, sy = h * 0.70;
      const hx = w * 0.50, hy = h * 0.70 - lift;
      const kx = w * 0.68, ky = h * 0.55;
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(hx, hy, kx, ky, charcoal, 16);
      drawJointLine(kx, ky, w * 0.72, h * 0.72, charcoal, 15);
      drawJointLine(sx, sy, sx + 40, h * 0.72, skin, 11);
      drawHead(sx - 20, sy - 6, 18);
    } else if (type === "bonus_calf") {
      const lift = wave * 24;
      const x = w * 0.50;
      drawJointLine(x, h * 0.50 - lift, x, h * 0.72 - lift, charcoal, 16);
      drawJointLine(x, h * 0.72 - lift, x + 12, h * 0.73, "#ffffff", 11);
      drawJointLine(x, h * 0.32 - lift, x, h * 0.50 - lift, emerald, 22);
      drawJointLine(x, h * 0.36 - lift, x - 24, h * 0.48 - lift, skin, 12);
      drawJointLine(x, h * 0.36 - lift, x + 24, h * 0.48 - lift, skin, 12);
      drawHead(x, h * 0.24 - lift, 20);
    } else if (type === "bonus_side_leg") {
      const x = w * 0.46;
      const kick = wave * 64;
      drawJointLine(x, h * 0.48, x - 4, h * 0.73, charcoal, 16);
      drawJointLine(x + 6, h * 0.48, x + 18 + kick, h * 0.72 - wave * 34, charcoal, 16);
      drawJointLine(x, h * 0.30, x, h * 0.48, emerald, 22);
      drawJointLine(x, h * 0.34, x - 26, h * 0.46, skin, 12);
      drawJointLine(x, h * 0.34, x + 24, h * 0.46, skin, 12);
      drawHead(x, h * 0.22, 20);
    } else if (type === "bonus_wall_angel" || type === "bonus_step_jack") {
      const x = w * 0.50;
      const spread = type === "bonus_step_jack" ? wave * 38 : 10;
      const armUp = wave * 64;
      drawJointLine(x - 6, h * 0.49, x - 10 - spread, h * 0.73, charcoal, 15);
      drawJointLine(x + 6, h * 0.49, x + 10 + spread, h * 0.73, charcoal, 15);
      drawJointLine(x, h * 0.30, x, h * 0.49, emerald, 22);
      drawJointLine(x - 8, h * 0.33, x - 42, h * 0.40 - armUp * 0.6, skin, 12);
      drawJointLine(x - 42, h * 0.40 - armUp * 0.6, x - 34, h * 0.28 - armUp * 0.5, skin, 12);
      drawJointLine(x + 8, h * 0.33, x + 42, h * 0.40 - armUp * 0.6, skin, 12);
      drawJointLine(x + 42, h * 0.40 - armUp * 0.6, x + 34, h * 0.28 - armUp * 0.5, skin, 12);
      drawHead(x, h * 0.22, 20);
    } else if (type === "bonus_tricep_dip") {
      ctx.fillStyle = "#b58d63";
      ctx.fillRect(w * 0.18, h * 0.52, w * 0.22, h * 0.21);
      const dip = wave * 34;
      const sx = w * 0.42, sy = h * 0.44 + dip;
      const hx = w * 0.50, hy = h * 0.56 + dip;
      drawJointLine(hx, hy, w * 0.66, h * 0.58, charcoal, 16);
      drawJointLine(w * 0.66, h * 0.58, w * 0.70, h * 0.73, charcoal, 15);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, w * 0.37, h * 0.52, skin, 12);
      drawHead(sx + 6, sy - 24, 19);
    } else if (type === "bonus_arm_circle") {
      const x = w * 0.50;
      const ang = (p / 4) * Math.PI * 2;
      const dy = Math.sin(ang) * 18;
      const dx = Math.cos(ang) * 10;
      drawJointLine(x - 8, h * 0.49, x - 10, h * 0.73, charcoal, 15);
      drawJointLine(x + 8, h * 0.49, x + 10, h * 0.73, charcoal, 15);
      drawJointLine(x, h * 0.30, x, h * 0.49, emerald, 22);
      drawJointLine(x - 8, h * 0.34, x - 72 + dx, h * 0.34 + dy, skin, 12);
      drawJointLine(x + 8, h * 0.34, x + 72 - dx, h * 0.34 - dy, skin, 12);
      drawHead(x, h * 0.22, 20);
    } else if (type === "bonus_standing_march") {
      const x = w * 0.50;
      const leftUp = Math.max(0, Math.sin((p / 4) * Math.PI * 2));
      const rightUp = Math.max(0, -Math.sin((p / 4) * Math.PI * 2));
      // Left leg
      drawJointLine(x - 8, h * 0.49, x - 14, h * 0.61 - leftUp * 38, charcoal, 15);
      drawJointLine(x - 14, h * 0.61 - leftUp * 38, x - 10, h * 0.73 - leftUp * 38, charcoal, 14);
      // Right leg
      drawJointLine(x + 8, h * 0.49, x + 14, h * 0.61 - rightUp * 38, charcoal, 15);
      drawJointLine(x + 14, h * 0.61 - rightUp * 38, x + 10, h * 0.73 - rightUp * 38, charcoal, 14);
      drawJointLine(x, h * 0.30, x, h * 0.49, emerald, 22);
      drawJointLine(x - 8, h * 0.35, x - 26, h * 0.44 - rightUp * 16, skin, 12);
      drawJointLine(x + 8, h * 0.35, x + 26, h * 0.44 - leftUp * 16, skin, 12);
      drawHead(x, h * 0.22, 20);
    } else if (type === "bonus_side_plank") {
      const lift = wave * 28;
      const sx = w * 0.36, sy = h * 0.56 - lift * 0.3;
      const hx = w * 0.54, hy = h * 0.64 - lift;
      drawJointLine(hx, hy, w * 0.72, h * 0.71, charcoal, 16);
      drawJointLine(sx, sy, hx, hy, emerald, 20);
      drawJointLine(sx, sy, sx, h * 0.72, skin, 13);
      drawJointLine(sx + 6, sy, sx + 12, sy - 38, skin, 11);
      drawHead(sx - 20, sy - 14, 18);
    } else if (type === "bonus_cat_cow") {
      const arch = (wave - 0.5) * 32;
      const hx = w * 0.36, hy = h * 0.54;
      const sx = w * 0.62, sy = h * 0.54;
      drawJointLine(hx, hy, hx, h * 0.72, charcoal, 15);
      drawJointLine(sx, sy, sx, h * 0.72, skin, 12);
      // Curved spine
      ctx.strokeStyle = emerald;
      ctx.lineWidth = 20;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.quadraticCurveTo((hx + sx) / 2, hy - arch, sx, sy);
      ctx.stroke();
      drawHead(sx + 24, sy - 6 + arch * 0.4, 18);
    } else if (type === "bonus_child_pose") {
      const breathe = wave * 6;
      const hx = w * 0.32, hy = h * 0.64;
      const sx = w * 0.54, sy = h * 0.66 - breathe;
      drawJointLine(hx, hy, w * 0.24, h * 0.72, charcoal, 16);
      drawJointLine(hx, hy, sx, sy, emerald, 22);
      drawJointLine(sx, sy, w * 0.78, h * 0.71, skin, 12);
      drawHead(sx + 16, sy + 4, 17);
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

  function syncStageLayout(guide) {
    const stage = document.getElementById("coachStage");
    const canvas = document.getElementById("coachCanvas");
    const video = document.getElementById("coachVideo");
    const isWide = Boolean(guide && (guide.video || (guide.spriteGrid && guide.spriteGrid.aspect === "16/9")));

    if (stage) stage.classList.toggle("wide", isWide);
    if (canvas) {
      const targetW = isWide ? 640 : 440;
      const targetH = isWide ? 360 : 440;
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }
      canvas.classList.toggle("hidden", Boolean(guide && guide.video));
    }
    if (video) {
      if (guide && guide.video) {
        if (guide.videoPoster) video.poster = guide.videoPoster;
        if (video.getAttribute("src") !== guide.video) {
          video.src = guide.video;
        }
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        video.classList.remove("hidden");
        video.currentTime = 0;
        video.playbackRate = speed;
        video.play().catch(() => {});
      } else {
        video.pause();
        video.removeAttribute("src");
        video.removeAttribute("poster");
        video.classList.add("hidden");
      }
    }
  }

  function updateScrubBar(normProgress) {
    const fill = document.getElementById("coachScrubFill");
    if (fill) {
      fill.style.width = `${Math.max(0, Math.min(100, normProgress * 100)).toFixed(2)}%`;
    }
  }

  function renderFrame() {
    const canvas = document.getElementById("coachCanvas");
    if (!canvas || !currentKey) return;
    const guide = EXERCISE_GUIDES[currentKey];
    if (!guide) return;

    if (guide.video) {
      const video = document.getElementById("coachVideo");
      const dur = (video && video.duration) ? video.duration : 4;
      const t = video ? ((video.currentTime % dur) / dur) : 0;
      updateScrubBar(t);
      const phaseIdx = mapCycleToPhase(t);
      if (phaseIdx !== lastPhaseIdx) {
        lastPhaseIdx = phaseIdx;
        if (onPhaseChange) onPhaseChange(phaseIdx);
      }
      return;
    }

    const ctx = canvas.getContext("2d");
    let phaseIdx = 0;

    if (guide.spriteGrid && guide.sprite && img && imgLoaded) {
      const t = (progress % 4) / 4; // normalize 0..4 to 0..1 cycle
      drawGridSprite(ctx, canvas.width, canvas.height, t, guide.spriteGrid);
      updateScrubBar(t);
      phaseIdx = mapCycleToPhase(t);
    } else if (guide.sprite && img && imgLoaded) {
      drawSprite(ctx, canvas.width, canvas.height, progress);
      updateScrubBar((progress % 4) / 4);
      phaseIdx = Math.floor(progress) % 4;
    } else {
      drawStudioFallback(ctx, canvas.width, canvas.height, guide.animType || "core_hollow", progress);
      updateScrubBar((progress % 4) / 4);
      phaseIdx = Math.floor(progress) % 4;
    }

    if (phaseIdx !== lastPhaseIdx) {
      lastPhaseIdx = phaseIdx;
      if (onPhaseChange) onPhaseChange(phaseIdx);
    }
  }

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.1, (ts - lastTs) / 1000);
    lastTs = ts;
    const guide = currentKey ? EXERCISE_GUIDES[currentKey] : null;
    if (playing && !(guide && guide.video)) {
      // Smooth 3.4s natural rep tempo for HD grid loops; 4.2s for legacy 4-frame sprites
      const rate = (guide && guide.spriteGrid) ? 1.18 : 0.95;
      progress = (progress + dt * rate * speed) % 4;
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
    syncStageLayout(guide);
    if (guide && guide.sprite && !guide.video) {
      img = new Image();
      img.onload = () => { imgLoaded = true; renderFrame(); };
      img.src = guide.sprite;
    }
    rafId = requestAnimationFrame(tick);
  }

  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    const video = document.getElementById("coachVideo");
    if (video) video.pause();
  }

  function togglePlay() {
    playing = !playing;
    lastTs = 0;
    const guide = currentKey ? EXERCISE_GUIDES[currentKey] : null;
    if (guide && guide.video) {
      const video = document.getElementById("coachVideo");
      if (video) playing ? video.play().catch(() => {}) : video.pause();
    }
    return playing;
  }

  function toggleSpeed() {
    speed = speed === 1 ? 0.5 : 1;
    const video = document.getElementById("coachVideo");
    if (video) video.playbackRate = speed;
    return speed;
  }

  function jumpTo(idx) {
    const guide = currentKey ? EXERCISE_GUIDES[currentKey] : null;
    if (guide && guide.video) {
      const video = document.getElementById("coachVideo");
      if (video && video.duration) {
        const targets = [0.02, 0.28, 0.50, 0.76];
        video.currentTime = (targets[idx] ?? 0) * video.duration;
        video.pause();
      }
    } else if (guide && guide.spriteGrid) {
      // Map step dots 0,1,2,3 to representative points in the ping-pong rep cycle
      const targets = [0.02, 0.24, 0.49, 0.74];
      progress = (targets[idx] ?? 0) * 4;
    } else {
      progress = idx;
    }
    playing = false;
    lastPhaseIdx = -1;
    renderFrame();
  }

  return { start, stop, togglePlay, toggleSpeed, jumpTo, isPlaying: () => playing, getSpeed: () => speed };
})();
