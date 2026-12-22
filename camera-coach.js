// ============================================================================
// EvolveFit — 100% On-Device Private AI Live Camera Rep & Set Counter
// Powered by Google MediaPipe Pose Landmarker (runs locally in Safari/Chrome;
// NO video or camera frames ever leave the user's iPhone or iPad).
// ============================================================================

const CameraCoach = (() => {
  let poseLandmarker = null;
  let visionLoading = false;
  let stream = null;
  let rafId = null;
  let running = false;
  let demoMode = false;
  let demoTimerId = null;
  let facingMode = "user"; // "user" (front) | "environment" (rear)
  let soundEnabled = true;
  let audioCtx = null;

  // Concurrency & lifecycle guards (prevents leaked streams on quick Close/double Start)
  let activeSessionToken = 0;
  let isOpening = false;
  let lastStatusCb = null;
  let detectErrorShown = false;

  // Session tracking state
  let config = null; // { exKey, trackType, target, unit, setNumber, totalSets, onUpdate, onSetComplete, isDemo }
  let count = 0;
  let stage = "ready"; // "ready" | "down" | "up"
  let holdAccum = 0;
  let lastFrameTs = 0;
  let lastRepTs = 0;
  let formCueEn = "Step back so your body fits in frame";
  let formCueTh = "ถอยห่างเล็กน้อยให้กล้องเห็นเต็มตัว";
  let formQuality = "neutral"; // "neutral" | "good" | "tip"
  let smoothAngle = 170;
  let demoPhase = 0;

  const SKELETON_EDGES = [
    [11, 12], [11, 13], [13, 15], [12, 14], [14, 16],
    [11, 23], [12, 24], [23, 24],
    [23, 25], [25, 27], [24, 26], [26, 28]
  ];

  // Must be invoked synchronously inside a user tap handler for iOS Safari audio
  function unlockAudio() {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) {}
  }

  function playTone(freq, dur = 0.12, type = "sine", vol = 0.14) {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(vol, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  function playRepDing(repNum, target) {
    const ratio = Math.min(1, repNum / Math.max(1, target));
    playTone(520 + ratio * 260, 0.13, "triangle", 0.15);
  }

  function playSetCompleteChord() {
    playTone(523.25, 0.18, "triangle", 0.16);
    setTimeout(() => playTone(659.25, 0.18, "triangle", 0.16), 110);
    setTimeout(() => playTone(783.99, 0.30, "triangle", 0.18), 220);
  }

  // Aspect-ratio corrected 2D angle calculation (consistent across portrait & landscape)
  function calcAngle(a, b, c, frameW = 640, frameH = 480) {
    const ax = a.x * frameW, ay = a.y * frameH;
    const bx = b.x * frameW, by = b.y * frameH;
    const cx = c.x * frameW, cy = c.y * frameH;
    const rad = Math.atan2(cy - by, cx - bx) - Math.atan2(ay - by, ax - bx);
    let deg = Math.abs((rad * 180) / Math.PI);
    if (deg > 180) deg = 360 - deg;
    return deg;
  }

  function pickSide(lm, leftIdx, rightIdx) {
    const lVis = leftIdx.reduce((s, i) => s + (lm[i]?.visibility || 0), 0);
    const rVis = rightIdx.reduce((s, i) => s + (lm[i]?.visibility || 0), 0);
    return lVis >= rVis ? leftIdx : rightIdx;
  }

  function inferTrackType(exKey) {
    const guide = typeof EXERCISE_GUIDES !== "undefined" ? EXERCISE_GUIDES[exKey] : null;
    if (guide && guide.aiTrackType) return guide.aiTrackType;
    if (exKey.startsWith("squat_")) return "squat";
    if (exKey.startsWith("push_")) return "push";
    if (exKey.startsWith("pull_")) return "pull";
    if (exKey.startsWith("core_")) return "hold";
    return "squat";
  }

  function stopStreamTracks(s) {
    if (!s) return;
    try {
      s.getTracks().forEach(t => t.stop());
    } catch (e) {}
  }

  async function ensureLandmarker(statusCb) {
    if (poseLandmarker) return poseLandmarker;
    if (visionLoading) {
      while (visionLoading) await new Promise(r => setTimeout(r, 120));
      if (!poseLandmarker) throw new Error("Pose model failed to load.");
      return poseLandmarker;
    }
    visionLoading = true;
    try {
      if (statusCb) statusCb("Loading on-device AI model... · กำลังโหลด AI บนเครื่อง...");
      const vision = await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs");
      const fileset = await vision.FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm"
      );
      const modelUrl = "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task";
      try {
        poseLandmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "GPU" },
          runningMode: "VIDEO",
          numPoses: 1
        });
      } catch (gpuErr) {
        poseLandmarker = await vision.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetPath: modelUrl, delegate: "CPU" },
          runningMode: "VIDEO",
          numPoses: 1
        });
      }
      return poseLandmarker;
    } finally {
      visionLoading = false;
    }
  }

  function emitUpdate(extra = {}) {
    if (!config || !config.onUpdate) return;
    config.onUpdate({
      count,
      target: config.target,
      unit: config.unit,
      cueEn: formCueEn,
      cueTh: formCueTh,
      quality: formQuality,
      demoMode,
      ...extra
    });
  }

  function triggerRepComplete(goodEn, goodTh) {
    if (!config) return;
    const now = performance.now();
    if (now - lastRepTs < 650) return;
    lastRepTs = now;
    count += 1;
    formCueEn = goodEn || `Great rep #${count}!`;
    formCueTh = goodTh || `เยี่ยมมาก! ครั้งที่ ${count}`;
    formQuality = "good";
    playRepDing(count, config.target);
    emitUpdate();
    if (count >= config.target) {
      finishSet();
    }
  }

  function finishSet() {
    playSetCompleteChord();
    if (demoMode) {
      formCueEn = "🎯 Demo Complete! (Preview only — no real set saved)";
      formCueTh = "🎯 จบการทดลองแล้ว! (ตัวอย่างเท่านั้น ไม่ได้บันทึกเซตจริง)";
    } else {
      formCueEn = "🎉 Set Complete! Amazing work!";
      formCueTh = "🎉 จบเซตแล้ว! เก่งมากเลย!";
    }
    formQuality = "good";
    emitUpdate({ setCompleted: true });
    if (demoTimerId) {
      clearInterval(demoTimerId);
      demoTimerId = null;
    }
    const cb = config && config.onSetComplete;
    const finishedCount = count;
    // Pause auto-counting so user sees celebration; keep camera stream alive for Next Set
    running = false;
    if (cb) cb(finishedCount);
  }

  function evaluatePose(lm, dtSec, frameW, frameH) {
    if (!config || !running) return;
    const type = config.trackType;

    const bodyVis = ((lm[11]?.visibility || 0) + (lm[12]?.visibility || 0) + (lm[23]?.visibility || 0) + (lm[24]?.visibility || 0)) / 4;
    if (bodyVis < 0.38) {
      formCueEn = "Step back slightly so AI can see your full form";
      formCueTh = "ขยับถอยอีกนิดเพื่อให้กล้องเห็นลำตัวชัดขึ้น";
      formQuality = "neutral";
      emitUpdate();
      return;
    }

    if (type === "squat") {
      const [hIdx, kIdx, aIdx] = pickSide(lm, [23, 25, 27], [24, 26, 28]);
      const angle = calcAngle(lm[hIdx], lm[kIdx], lm[aIdx], frameW, frameH);
      smoothAngle = smoothAngle * 0.65 + angle * 0.35;
      if (smoothAngle < 122) {
        stage = "down";
        formCueEn = "Nice depth! Press up tall through your heels";
        formCueTh = "ย่อสวยมาก! ดันส้นเท้ายืนขึ้นเลย";
        formQuality = "good";
      } else if (smoothAngle < 145 && stage !== "down") {
        formCueEn = "Go just a little lower — hips back smoothly";
        formCueTh = "ย่อสะโพกลงอีกนิดนะ หลังตรงไว้";
        formQuality = "tip";
      } else if (smoothAngle > 156 && stage === "down") {
        stage = "up";
        triggerRepComplete("Strong squat! Keep flowing 🌿", "สควอตสวยมาก! ทำต่อได้เลย 🌿");
        return;
      } else if (stage === "ready") {
        formCueEn = "Stand side-on & lower smoothly into your squat";
        formCueTh = "ยืนหันข้างให้กล้องแล้วค่อยๆ ย่อตัวลงช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate({ metric: `${Math.round(smoothAngle)}° knee` });
    } else if (type === "push") {
      const [sIdx, eIdx, wIdx] = pickSide(lm, [11, 13, 15], [12, 14, 16]);
      const angle = calcAngle(lm[sIdx], lm[eIdx], lm[wIdx], frameW, frameH);
      smoothAngle = smoothAngle * 0.65 + angle * 0.35;
      if (smoothAngle < 115) {
        stage = "down";
        formCueEn = "Great bend! Now press back smoothly";
        formCueTh = "งอศอกสวยมาก! ดันตัวกลับช้าๆ";
        formQuality = "good";
      } else if (smoothAngle > 152 && stage === "down") {
        stage = "up";
        triggerRepComplete("Clean press! Nice control 💪", "ดันสวยมาก คุมจังหวะได้ดี 💪");
        return;
      } else if (stage === "ready") {
        formCueEn = "Stand side-on & bend elbows gently";
        formCueTh = "ยืนหันข้างให้กล้องแล้วค่อยๆ งอศอกลงช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate({ metric: `${Math.round(smoothAngle)}° elbow` });
    } else if (type === "pull") {
      const shoulderW = Math.max(0.05, Math.hypot((lm[11].x - lm[12].x) * frameW, (lm[11].y - lm[12].y) * frameH));
      const wristW = Math.hypot((lm[15].x - lm[16].x) * frameW, (lm[15].y - lm[16].y) * frameH);
      const ratio = wristW / shoulderW;
      if (ratio > 2.05) {
        stage = "down";
        formCueEn = "Awesome open squeeze! Return slowly";
        formCueTh = "กางแขนบีบสะบักสวยมาก! ค่อยๆ ผ่อนกลับ";
        formQuality = "good";
      } else if (ratio < 1.38 && stage === "down") {
        stage = "up";
        triggerRepComplete("Great pull! Shoulders relaxed ✨", "ดึงสวยมาก ผ่อนไหล่สบายๆ ✨");
        return;
      } else if (stage === "ready") {
        formCueEn = "Face camera & pull both hands wide at chest height";
        formCueTh = "หันหน้าเข้าหากล้องแล้วดึงกางแขนระดับอกช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate({ metric: `${ratio.toFixed(1)}× span` });
    } else if (type === "bridge") {
      const [sIdx, hIdx, kIdx] = pickSide(lm, [11, 23, 25], [12, 24, 26]);
      const angle = calcAngle(lm[sIdx], lm[hIdx], lm[kIdx], frameW, frameH);
      smoothAngle = smoothAngle * 0.65 + angle * 0.35;
      if (smoothAngle > 156) {
        stage = "down";
        formCueEn = "Squeeze glutes at the top! Hold 1 sec";
        formCueTh = "บีบสะโพกค้างด้านบน 1 วินาที!";
        formQuality = "good";
      } else if (smoothAngle < 134 && stage === "down") {
        stage = "up";
        triggerRepComplete("Smooth Glute Bridge! 🍑", "ยกสะโพกสวยมาก! 🍑");
        return;
      } else if (stage === "ready") {
        formCueEn = "Press heels into mat & lift your hips";
        formCueTh = "กดส้นเท้าแล้วยกสะโพกขึ้นช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate({ metric: `${Math.round(smoothAngle)}° hip` });
    } else if (type === "arms_up") {
      const shoulderY = (lm[11].y + lm[12].y) / 2;
      const wristY = (lm[15].y + lm[16].y) / 2;
      if (wristY < shoulderY - 0.06) {
        stage = "down";
        formCueEn = "Arms lifted tall! Glide back smoothly";
        formCueTh = "ชูแขนขึ้นสวยมาก! ลดแขนลงช้าๆ";
        formQuality = "good";
      } else if (wristY > shoulderY + 0.05 && stage === "down") {
        stage = "up";
        triggerRepComplete("Graceful rep! Keep breathing 🌟", "ท่าสวยมาก หายใจต่อเนื่อง 🌟");
        return;
      } else if (stage === "ready") {
        formCueEn = "Face camera & sweep both arms upward smoothly";
        formCueTh = "หันหน้าเข้าหากล้องแล้ววาดแขนขึ้นช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate();
    } else if (type === "march") {
      const hipY = (lm[23].y + lm[24].y) / 2;
      const topKneeY = Math.min(lm[25].y, lm[26].y);
      const liftRatio = hipY - topKneeY;
      if (liftRatio > -0.10) {
        stage = "down";
        formCueEn = "Great lift! Lower gently & switch";
        formCueTh = "ยกสูงสวยมาก! วางลงเบาๆ แล้วสลับข้าง";
        formQuality = "good";
      } else if (liftRatio < -0.18 && stage === "down") {
        stage = "up";
        triggerRepComplete("Awesome rhythm! Core engaged ⚡", "จังหวะดีมาก หน้าท้องเกร็งสวย ⚡");
        return;
      } else if (stage === "ready") {
        formCueEn = "Stand tall & lift your knee with control";
        formCueTh = "ยืนตัวตรงแล้วยกเข่าขึ้นช้าๆ";
        formQuality = "neutral";
      }
      emitUpdate();
    } else {
      holdAccum += dtSec;
      formCueEn = "Holding steady! Keep breathing smoothly 🌿";
      formCueTh = "ค้างท่าได้ดีมาก! หายใจเข้าออกสม่ำเสมอ 🌿";
      formQuality = "good";
      if (holdAccum >= 1) {
        const whole = Math.floor(holdAccum);
        holdAccum -= whole;
        count = Math.min(config.target, count + whole);
        if (count % 5 === 0 || count >= config.target) {
          playRepDing(count, config.target);
        }
        emitUpdate();
        if (count >= config.target) {
          finishSet();
        }
      }
    }
  }

  function drawSkeleton(ctx, w, h, lm, mirrored) {
    ctx.save();
    if (mirrored) {
      ctx.translate(w, 0);
      ctx.scale(-1, 1);
    }
    ctx.strokeStyle = formQuality === "good" ? "#34d399" : "#6ee7b7";
    ctx.lineWidth = 4;
    ctx.lineCap = "round";
    for (const [i, j] of SKELETON_EDGES) {
      const a = lm[i], b = lm[j];
      if (!a || !b || (a.visibility || 0) < 0.35 || (b.visibility || 0) < 0.35) continue;
      ctx.beginPath();
      ctx.moveTo(a.x * w, a.y * h);
      ctx.lineTo(b.x * w, b.y * h);
      ctx.stroke();
    }
    for (const idx of [11, 12, 13, 14, 15, 16, 23, 24, 25, 26, 27, 28]) {
      const pt = lm[idx];
      if (!pt || (pt.visibility || 0) < 0.35) continue;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(pt.x * w, pt.y * h, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = formQuality === "good" ? "#1f7a5c" : "#f08a4b";
      ctx.beginPath();
      ctx.arc(pt.x * w, pt.y * h, 3.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDemoScene(ctx, w, h) {
    const wave = (1 - Math.cos(demoPhase)) / 2;
    const bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, "#102820");
    bg.addColorStop(1, "#1c4536");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(110, 231, 183, 0.10)";
    ctx.lineWidth = 1;
    for (let x = 40; x < w; x += 40) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const dip = wave * 0.16;
    const cx = 0.5;
    const lm = [];
    lm[11] = { x: cx - 0.10, y: 0.28 + dip, visibility: 1 };
    lm[12] = { x: cx + 0.10, y: 0.28 + dip, visibility: 1 };
    lm[13] = { x: cx - 0.16, y: 0.36 + dip * 0.6, visibility: 1 };
    lm[14] = { x: cx + 0.16, y: 0.36 + dip * 0.6, visibility: 1 };
    lm[15] = { x: cx - 0.20, y: 0.34 + dip * 0.2, visibility: 1 };
    lm[16] = { x: cx + 0.20, y: 0.34 + dip * 0.2, visibility: 1 };
    lm[23] = { x: cx - 0.08, y: 0.52 + dip * 1.1, visibility: 1 };
    lm[24] = { x: cx + 0.08, y: 0.52 + dip * 1.1, visibility: 1 };
    lm[25] = { x: cx - 0.13, y: 0.70 + dip * 0.25, visibility: 1 };
    lm[26] = { x: cx + 0.13, y: 0.70 + dip * 0.25, visibility: 1 };
    lm[27] = { x: cx - 0.10, y: 0.87, visibility: 1 };
    lm[28] = { x: cx + 0.10, y: 0.87, visibility: 1 };
    drawSkeleton(ctx, w, h, lm, false);

    ctx.strokeStyle = "#6ee7b7";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx * w, (0.19 + dip) * h, 18, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = "rgba(16, 40, 32, 0.85)";
    ctx.beginPath();
    ctx.roundRect(12, 12, 224, 28, 14);
    ctx.fill();
    ctx.fillStyle = "#a7f3d0";
    ctx.font = "700 12px 'Plus Jakarta Sans', sans-serif";
    ctx.fillText("🎯 Practice Demo (Not Saved)", 24, 30);
  }

  function startDemoInterval() {
    if (demoTimerId) clearInterval(demoTimerId);
    demoTimerId = setInterval(() => {
      if (!running || !demoMode) return;
      triggerRepComplete(
        `Demo Rep #${count + 1} · Preview only`,
        `ตัวอย่างครั้งที่ ${count + 1} · โหมดทดลอง`
      );
    }, 1450);
  }

  function loop(ts) {
    // Must-Fix #6: always clear rafId before deciding whether to schedule next frame
    rafId = null;
    if (!running) return;
    const video = document.getElementById("aiCamVideo");
    const canvas = document.getElementById("aiCamCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dtSec = lastFrameTs ? Math.min(0.15, (ts - lastFrameTs) / 1000) : 0.033;
    lastFrameTs = ts;

    if (demoMode) {
      demoPhase += dtSec * 3.1;
      drawDemoScene(ctx, canvas.width, canvas.height);
      if (running) rafId = requestAnimationFrame(loop);
      return;
    }

    if (video && video.readyState >= 2) {
      const vw = video.videoWidth || canvas.width || 640;
      const vh = video.videoHeight || canvas.height || 480;
      if (canvas.width !== vw && vw > 0) {
        canvas.width = vw;
        canvas.height = vh;
      }
      ctx.save();
      if (facingMode === "user") {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      ctx.restore();

      if (poseLandmarker && running) {
        try {
          const result = poseLandmarker.detectForVideo(video, ts);
          if (result && result.landmarks && result.landmarks[0]) {
            drawSkeleton(ctx, canvas.width, canvas.height, result.landmarks[0], facingMode === "user");
            evaluatePose(result.landmarks[0], dtSec, vw, vh);
          } else {
            formCueEn = "Step into camera view — full body works best";
            formCueTh = "เข้ามากลางกรอบกล้องให้เห็นเต็มตัวนะ";
            formQuality = "neutral";
            emitUpdate();
          }
        } catch (err) {
          if (!detectErrorShown) {
            detectErrorShown = true;
            if (lastStatusCb) {
              lastStatusCb("Pose detection paused on this frame — try better lighting or tap +1 Rep.");
            }
          }
        }
      }
    }

    if (running) {
      rafId = requestAnimationFrame(loop);
    }
  }

  async function startCamera(cfg, statusCb) {
    if (isOpening) return;
    unlockAudio();
    stop();
    isOpening = true;
    detectErrorShown = false;
    lastStatusCb = statusCb || null;
    const myToken = ++activeSessionToken;
    let localStream = null;

    config = { ...cfg, trackType: inferTrackType(cfg.exKey), isDemo: false };
    count = 0;
    stage = "ready";
    holdAccum = 0;
    lastFrameTs = 0;
    lastRepTs = 0;
    demoMode = false;
    formQuality = "neutral";
    formCueEn = "Starting camera & on-device AI...";
    formCueTh = "กำลังเปิดกล้องและ AI บนเครื่อง...";
    emitUpdate();

    try {
      const video = document.getElementById("aiCamVideo");
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera API unavailable in this browser.");
      }
      if (statusCb) statusCb("Requesting camera access... · กำลังขอสิทธิ์เปิดกล้อง...");
      localStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 640 }, height: { ideal: 480 } },
        audio: false
      });

      // Small Fix #2: if this start was superseded or closed, stop ONLY its own stream
      // (never call stop(), which would cancel a newer reopened session!)
      if (myToken !== activeSessionToken) {
        stopStreamTracks(localStream);
        return;
      }

      stream = localStream;
      video.srcObject = stream;
      await video.play();

      if (myToken !== activeSessionToken) {
        stopStreamTracks(localStream);
        if (stream === localStream) stream = null;
        return;
      }

      await ensureLandmarker(statusCb);

      if (myToken !== activeSessionToken) {
        stopStreamTracks(localStream);
        if (stream === localStream) stream = null;
        return;
      }

      running = true;
      formCueEn = "AI Coach Ready! Begin your first rep 🌿";
      formCueTh = "AI พร้อมนับแล้ว! เริ่มท่าแรกได้เลย 🌿";
      emitUpdate({ ready: true });
      rafId = requestAnimationFrame(loop);
    } catch (err) {
      stopStreamTracks(localStream);
      if (myToken === activeSessionToken) {
        stop();
      } else if (stream === localStream) {
        stream = null;
      }
      throw err;
    } finally {
      if (myToken === activeSessionToken) {
        isOpening = false;
      }
    }
  }

  function startDemo(cfg) {
    unlockAudio();
    stop();
    config = { ...cfg, trackType: inferTrackType(cfg.exKey), isDemo: true };
    count = 0;
    stage = "ready";
    demoPhase = 0;
    demoMode = true;
    running = true;
    formCueEn = "Practice Demo · Watch AI count (no real sets saved)";
    formCueTh = "โหมดทดลอง · ดู AI นับตัวอย่าง (ไม่ได้บันทึกเซตจริง)";
    formQuality = "good";
    emitUpdate({ ready: true });

    const canvas = document.getElementById("aiCamCanvas");
    if (canvas) { canvas.width = 480; canvas.height = 360; }
    rafId = requestAnimationFrame(loop);
    startDemoInterval();
  }

  function initManual(cfg) {
    unlockAudio();
    if (!config || config.exKey !== cfg.exKey || config.setNumber !== cfg.setNumber || demoMode) {
      stop();
      config = { ...cfg, trackType: inferTrackType(cfg.exKey), isDemo: false };
      count = 0;
      stage = "ready";
      running = false;
    }
  }

  function addManualRep() {
    unlockAudio();
    if (!config) return;
    if (count >= config.target) return;
    lastRepTs = 0;
    triggerRepComplete("Rep counted! Keep going 💪", "นับเพิ่มแล้ว! สู้ต่อไป 💪");
  }

  function resetCounter(nextSetNumber) {
    if (!config) return;
    count = 0;
    stage = "ready";
    holdAccum = 0;
    lastFrameTs = 0;
    if (nextSetNumber) config.setNumber = nextSetNumber;
    running = true;
    formCueEn = demoMode ? "Demo restarted! (Preview only)" : "Ready for your next set! 🌿";
    formCueTh = demoMode ? "เริ่มโหมดทดลองใหม่! (ตัวอย่างเท่านั้น)" : "พร้อมสำหรับเซตต่อไปแล้ว! 🌿";
    formQuality = "neutral";
    emitUpdate();
    // Must-Fix #6: unconditionally restart animation frame loop and demo timer
    if (rafId) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(loop);
    if (demoMode) {
      startDemoInterval();
    }
  }

  async function flipCamera(statusCb) {
    facingMode = facingMode === "user" ? "environment" : "user";
    if (!config || demoMode || !stream) return;
    const savedConfig = { ...config };
    const savedCount = count;
    await startCamera(savedConfig, statusCb);
    if (config && running) {
      count = savedCount;
      emitUpdate();
    }
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    if (soundEnabled) {
      unlockAudio();
      playTone(660, 0.1, "triangle", 0.12);
    }
    return soundEnabled;
  }

  function stop() {
    activeSessionToken += 1;
    running = false;
    demoMode = false;
    isOpening = false;
    config = null; // Must-Fix #8: never retain previous exercise config after stopping
    if (rafId) cancelAnimationFrame(rafId);
    rafId = null;
    if (demoTimerId) clearInterval(demoTimerId);
    demoTimerId = null;
    if (stream) {
      stopStreamTracks(stream);
      stream = null;
    }
    const video = document.getElementById("aiCamVideo");
    if (video) {
      try { video.pause(); } catch (e) {}
      video.srcObject = null;
    }
  }

  // Must-Fix #8: automatically turn off camera if user leaves page or switches apps on iPhone/iPad
  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", stop);
  }
  if (typeof document !== "undefined") {
    document.addEventListener("visibilitychange", () => {
      if (document.hidden && (stream || running)) stop();
    });
  }

  return {
    startCamera,
    startDemo,
    initManual,
    addManualRep,
    resetCounter,
    flipCamera,
    toggleSound,
    unlockAudio,
    stop,
    isSoundOn: () => soundEnabled,
    isRunning: () => running,
    isOpening: () => isOpening,
    isDemo: () => demoMode
  };
})();
