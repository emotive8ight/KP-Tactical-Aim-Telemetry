(() => {
  "use strict";

  // =========================================================================
  // UNIVERSAL UNBIASED SCORING STANDARD (Same ruler for every player & game!)
  // Game presets ONLY supply objective engine geometry (FOV, HUD masks, Duality).
  // Scoring thresholds & axis weights are 100% uniform across the board so no
  // player or game gets a curved or biased grade.
  // =========================================================================
  const UNIVERSAL_STANDARD = {
    weights: { reaction: 0.18, accuracy: 0.20, smoothness: 0.18, flick: 0.18, discipline: 0.14, switching: 0.12 },
    targets: { reactionMs: 200, flickDegPerSec: 360, settleMs: 120, overshootPct: 15 },
  };

  // =========================================================================
  // GAME ENGINE PRESETS (Objective Engine Geometry Only: FOV & HUD Masks)
  // =========================================================================
  const GAME_PRESETS = {
    titanfall2: {
      id: "titanfall2",
      name: "Titanfall 2",
      category: "High-Speed Movement FPS",
      fov: 110,
      ttkClass: "Mid-Fast TTK",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 22,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.22, h: 0.24, label: "Minimap" },
        { x: 0.0, y: 0.78, w: 0.30, h: 0.22, label: "Titan/Pilot HUD" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon Viewmodel" },
      ],
      weights: { reaction: 0.16, accuracy: 0.18, smoothness: 0.22, flick: 0.18, discipline: 0.12, switching: 0.14 },
      targets: { reactionMs: 215, flickDegPerSec: 420, settleMs: 130, overshootPct: 16 },
      notes: "110° FOV • Hipfire tracking, wall-run verticality & fast multi-target switches",
    },
    apex: {
      id: "apex",
      name: "Apex Legends",
      category: "High-TTK Movement BR/Arena",
      fov: 110,
      ttkClass: "High TTK (Tracking Heavy)",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.20, h: 0.26, label: "Minimap" },
        { x: 0.0, y: 0.80, w: 0.28, h: 0.20, label: "Squad/HP" },
        { x: 0.70, y: 0.74, w: 0.30, h: 0.26, label: "Weapon/Ammo" },
      ],
      weights: { reaction: 0.14, accuracy: 0.18, smoothness: 0.30, flick: 0.12, discipline: 0.12, switching: 0.14 },
      targets: { reactionMs: 225, flickDegPerSec: 360, settleMs: 145, overshootPct: 18 },
      notes: "110° FOV • Heavy smooth & reactive strafe tracking + recoil control",
    },
    cs2: {
      id: "cs2",
      name: "Counter-Strike 2 / CS:GO",
      category: "Precision Tac-FPS",
      fov: 90,
      ttkClass: "1-Tap / Ultra-Low TTK",
      counterStrafeRelevant: true,
      crosshairOffsetY: 0,
      crosshairMaskRadius: 16,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.20, h: 0.25, label: "Radar" },
        { x: 0.74, y: 0.0, w: 0.26, h: 0.20, label: "Killfeed" },
        { x: 0.66, y: 0.72, w: 0.34, h: 0.28, label: "Viewmodel/Ammo" },
      ],
      weights: { reaction: 0.22, accuracy: 0.22, smoothness: 0.10, flick: 0.18, discipline: 0.20, switching: 0.08 },
      targets: { reactionMs: 190, flickDegPerSec: 320, settleMs: 105, overshootPct: 12 },
      notes: "90° FOV • Strict head-level crosshair discipline, micro-flicks & fast settle",
    },
    valorant: {
      id: "valorant",
      name: "Valorant",
      category: "Precision Hero Tac-FPS",
      fov: 103,
      ttkClass: "1-Tap / Ultra-Low TTK",
      counterStrafeRelevant: true,
      crosshairOffsetY: 0,
      crosshairMaskRadius: 16,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.20, h: 0.26, label: "Minimap" },
        { x: 0.74, y: 0.0, w: 0.26, h: 0.20, label: "Killfeed" },
        { x: 0.66, y: 0.74, w: 0.34, h: 0.26, label: "Weapon/Abilities" },
      ],
      weights: { reaction: 0.22, accuracy: 0.22, smoothness: 0.10, flick: 0.18, discipline: 0.20, switching: 0.08 },
      targets: { reactionMs: 190, flickDegPerSec: 330, settleMs: 105, overshootPct: 12 },
      notes: "103° FOV • Head-plane discipline, low-overshoot micro-adjustments",
    },
    spectre: {
      id: "spectre",
      name: "Spectre Divide",
      category: "ADS Tac-FPS (Duality 2-Body)",
      fov: 100,
      ttkClass: "Low TTK (ADS Precision)",
      counterStrafeRelevant: true,
      dualityBodies: 2,
      topRosterZone: { x: 0.16, y: 0.0, w: 0.36, h: 0.095 },
      hudLeftZone: { x: 0.19, y: 0.82, w: 0.22, h: 0.16 },
      hudRightZone: { x: 0.0, y: 0.78, w: 0.18, h: 0.21 },
      crosshairOffsetY: 0,
      crosshairMaskRadius: 18,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.17, h: 0.25, label: "Minimap" },
        { x: 0.16, y: 0.0, w: 0.36, h: 0.095, label: "Top Alive/Skull Roster" },
        { x: 0.19, y: 0.76, w: 0.26, h: 0.24, label: "Bottom-Center HUD/ADS" },
      ],
      weights: { reaction: 0.21, accuracy: 0.22, smoothness: 0.12, flick: 0.17, discipline: 0.18, switching: 0.10 },
      targets: { reactionMs: 195, flickDegPerSec: 330, settleMs: 110, overshootPct: 13 },
      notes: "100° FOV • Tuned for Spectre Divide bottom-center HUD, top skull roster & Duality 2-body",
    },
    arcraiders: {
      id: "arcraiders",
      name: "ARC Raiders",
      category: "3rd-Person Sci-Fi Extraction",
      fov: 90,
      ttkClass: "Mid-High TTK",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 24,
      hudMasks: [
        { x: 0.12, y: 0.56, w: 0.24, h: 0.44, label: "Player Shoulder (TPS)" },
        { x: 0.0, y: 0.80, w: 0.25, h: 0.20, label: "Health/Shield" },
        { x: 0.74, y: 0.78, w: 0.26, h: 0.22, label: "Ammo/Gadgets" },
      ],
      weights: { reaction: 0.18, accuracy: 0.20, smoothness: 0.24, flick: 0.14, discipline: 0.12, switching: 0.12 },
      targets: { reactionMs: 220, flickDegPerSec: 340, settleMs: 135, overshootPct: 16 },
      notes: "90° FOV • Masks TPS character silhouette; weights tracking & target acquisition",
    },
    marathon: {
      id: "marathon",
      name: "Marathon",
      category: "Sci-Fi Extraction FPS",
      fov: 105,
      ttkClass: "Mid TTK (Hybrid)",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.78, w: 0.26, h: 0.22, label: "Runner HUD" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon Viewmodel" },
      ],
      weights: { reaction: 0.18, accuracy: 0.20, smoothness: 0.22, flick: 0.16, discipline: 0.12, switching: 0.12 },
      targets: { reactionMs: 210, flickDegPerSec: 370, settleMs: 125, overshootPct: 15 },
      notes: "105° FOV • Balanced snap-flick + mid-range tracking & recoil discipline",
    },
    activematter: {
      id: "activematter",
      name: "Active Matter",
      category: "Tactical Extraction FPS",
      fov: 95,
      ttkClass: "Low-Mid TTK",
      counterStrafeRelevant: true,
      crosshairOffsetY: 0,
      crosshairMaskRadius: 18,
      hudMasks: [
        { x: 0.0, y: 0.80, w: 0.24, h: 0.20, label: "Status HUD" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon Viewmodel" },
      ],
      weights: { reaction: 0.22, accuracy: 0.22, smoothness: 0.16, flick: 0.16, discipline: 0.14, switching: 0.10 },
      targets: { reactionMs: 205, flickDegPerSec: 340, settleMs: 120, overshootPct: 14 },
      notes: "95° FOV • High-stakes first-shot reaction, recoil control & target acquisition",
    },
    empulse: {
      id: "empulse",
      name: "EMPULSE",
      category: "Vertical Arena Movement FPS",
      fov: 110,
      ttkClass: "Mid TTK (3D Mobility)",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.78, w: 0.26, h: 0.22, label: "Abilities/HP" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon Viewmodel" },
      ],
      weights: { reaction: 0.16, accuracy: 0.18, smoothness: 0.22, flick: 0.20, discipline: 0.10, switching: 0.14 },
      targets: { reactionMs: 210, flickDegPerSec: 440, settleMs: 130, overshootPct: 17 },
      notes: "110° FOV • Fast 3D flicks, grapple/wall-run air tracking & switching",
    },
    splitgate: {
      id: "splitgate",
      name: "Splitgate: Arena Reloaded",
      category: "Portal Arena FPS",
      fov: 103,
      ttkClass: "Mid TTK",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.18, h: 0.22, label: "Radar" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon" },
      ],
      weights: { reaction: 0.18, accuracy: 0.18, smoothness: 0.20, flick: 0.18, discipline: 0.12, switching: 0.14 },
      targets: { reactionMs: 210, flickDegPerSec: 400, settleMs: 125, overshootPct: 16 },
      notes: "103° FOV • Portal re-orientation snaps, burst tracking & target switching",
    },
    thefinals: {
      id: "thefinals",
      name: "THE FINALS",
      category: "Destruction Arena FPS",
      fov: 100,
      ttkClass: "High TTK",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.78, w: 0.28, h: 0.22, label: "Squad/HP" },
        { x: 0.68, y: 0.72, w: 0.32, h: 0.28, label: "Weapon/Gadgets" },
      ],
      weights: { reaction: 0.15, accuracy: 0.18, smoothness: 0.28, flick: 0.14, discipline: 0.11, switching: 0.14 },
      targets: { reactionMs: 220, flickDegPerSec: 380, settleMs: 140, overshootPct: 18 },
      notes: "100° FOV • Sustained tracking through movement & environmental chaos",
    },
    ut_quake: {
      id: "ut_quake",
      name: "Unreal Tournament / Quake",
      category: "Classic Arena FPS",
      fov: 110,
      ttkClass: "Arena Weapon-Swap",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 18,
      hudMasks: [
        { x: 0.0, y: 0.82, w: 0.30, h: 0.18, label: "HP/Armor" },
        { x: 0.68, y: 0.76, w: 0.32, h: 0.24, label: "Weapon" },
      ],
      weights: { reaction: 0.18, accuracy: 0.18, smoothness: 0.20, flick: 0.22, discipline: 0.08, switching: 0.14 },
      targets: { reactionMs: 200, flickDegPerSec: 460, settleMs: 115, overshootPct: 15 },
      notes: "110° FOV • Raw rail/shock flick speed, air-tracking & rapid 180s",
    },
    cod: {
      id: "cod",
      name: "Call of Duty / Warzone",
      category: "Arcade Tactical FPS",
      fov: 105,
      ttkClass: "Fast-Mid TTK",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.0, y: 0.0, w: 0.20, h: 0.24, label: "Minimap" },
        { x: 0.68, y: 0.74, w: 0.32, h: 0.26, label: "Weapon/Ammo" },
      ],
      weights: { reaction: 0.18, accuracy: 0.20, smoothness: 0.22, flick: 0.16, discipline: 0.12, switching: 0.12 },
      targets: { reactionMs: 205, flickDegPerSec: 380, settleMs: 125, overshootPct: 16 },
      notes: "105° FOV • Snap-ADS centering, recoil control & multi-kill transfers",
    },
    generic: {
      id: "generic",
      name: "Generic / Custom FPS",
      category: "Universal Baseline",
      fov: 100,
      ttkClass: "Balanced",
      crosshairOffsetY: 0,
      crosshairMaskRadius: 20,
      hudMasks: [
        { x: 0.68, y: 0.74, w: 0.32, h: 0.26, label: "Weapon Viewmodel" },
      ],
      weights: { reaction: 0.18, accuracy: 0.20, smoothness: 0.20, flick: 0.16, discipline: 0.14, switching: 0.12 },
      targets: { reactionMs: 210, flickDegPerSec: 370, settleMs: 130, overshootPct: 16 },
      notes: "100° FOV • Balanced weights across flicks, tracking & crosshair discipline",
    },
  };

  // =========================================================================
  // DOM REFERENCES
  // =========================================================================
  const el = {
    presetSelect: document.getElementById("gamePresetSelect"),
    engineBadge: document.getElementById("engineBadge"),
    videoInput: document.getElementById("videoInput"),
    demoBtn: document.getElementById("demoBtn"),
    demoBtnInline: document.getElementById("demoBtnInline"),
    analyzeBtn: document.getElementById("analyzeBtn"),
    exportCardBtn: document.getElementById("exportCardBtn"),
    exportJsonBtn: document.getElementById("exportJsonBtn"),
    dropZone: document.getElementById("dropZone"),
    video: document.getElementById("clipVideo"),
    overlayCanvas: document.getElementById("overlayCanvas"),
    emptyState: document.getElementById("emptyState"),
    progressOverlay: document.getElementById("progressOverlay"),
    progressLabel: document.getElementById("progressLabel"),
    progressPct: document.getElementById("progressPct"),
    progressBar: document.getElementById("progressBar"),
    progressDetail: document.getElementById("progressDetail"),
    cancelAnalyzeBtn: document.getElementById("cancelAnalyzeBtn"),
    loupeBox: document.getElementById("loupeBox"),
    loupeCanvas: document.getElementById("loupeCanvas"),
    playPauseBtn: document.getElementById("playPauseBtn"),
    stepBackBtn: document.getElementById("stepBackBtn"),
    stepFwdBtn: document.getElementById("stepFwdBtn"),
    speedSelect: document.getElementById("speedSelect"),
    fpsSelect: document.getElementById("fpsSelect"),
    scanRateSelect: document.getElementById("scanRateSelect"),
    scanModeSelect: document.getElementById("scanModeSelect"),
    setInBtn: document.getElementById("setInBtn"),
    setOutBtn: document.getElementById("setOutBtn"),
    lockPovBtn: document.getElementById("lockPovBtn"),
    timeDisplay: document.getElementById("timeDisplay"),
    durationDisplay: document.getElementById("durationDisplay"),
    frameDisplay: document.getElementById("frameDisplay"),
    toggleSpecFilter: document.getElementById("toggleSpecFilter"),
    toggleMusicFilter: document.getElementById("toggleMusicFilter"),
    toggleTrail: document.getElementById("toggleTrail"),
    toggleLoupe: document.getElementById("toggleLoupe"),
    toggleMasks: document.getElementById("toggleMasks"),
    toggleGrid: document.getElementById("toggleGrid"),
    pfRes: document.getElementById("pfRes"),
    pfResSub: document.getElementById("pfResSub"),
    pfFps: document.getElementById("pfFps"),
    pfFpsSub: document.getElementById("pfFpsSub"),
    pfCrosshair: document.getElementById("pfCrosshair"),
    pfCrosshairSub: document.getElementById("pfCrosshairSub"),
    pfPreset: document.getElementById("pfPreset"),
    pfPresetSub: document.getElementById("pfPresetSub"),
    pfPov: document.getElementById("pfPov"),
    pfPovSub: document.getElementById("pfPovSub"),
    timelineCanvas: document.getElementById("timelineCanvas"),
    windowChips: document.getElementById("windowChips"),
    clearMarkersBtn: document.getElementById("clearMarkersBtn"),
    markerBtns: Array.from(document.querySelectorAll(".marker-btn")),
    manualReactionVal: document.getElementById("manualReactionVal"),
    manualAcquireVal: document.getElementById("manualAcquireVal"),
    manualTtkVal: document.getElementById("manualTtkVal"),
    manualAccVal: document.getElementById("manualAccVal"),
    manualHsVal: document.getElementById("manualHsVal"),
    gradeRing: document.getElementById("gradeRing"),
    gradeLetter: document.getElementById("gradeLetter"),
    gradeScore: document.getElementById("gradeScore"),
    playerNameInput: document.getElementById("playerNameInput"),
    gameNameInput: document.getElementById("gameNameInput"),
    verdictText: document.getElementById("verdictText"),
    tagPills: document.getElementById("tagPills"),
    reactionSource: document.getElementById("reactionSource"),
    accSource: document.getElementById("accSource"),
    kpiReaction: document.getElementById("kpiReaction"),
    kpiReactionSub: document.getElementById("kpiReactionSub"),
    kpiAccuracy: document.getElementById("kpiAccuracy"),
    kpiAccuracySub: document.getElementById("kpiAccuracySub"),
    kpiSmoothness: document.getElementById("kpiSmoothness"),
    kpiSmoothnessSub: document.getElementById("kpiSmoothnessSub"),
    kpiFlickSpeed: document.getElementById("kpiFlickSpeed"),
    kpiFlickSpeedSub: document.getElementById("kpiFlickSpeedSub"),
    kpiSettle: document.getElementById("kpiSettle"),
    kpiSettleSub: document.getElementById("kpiSettleSub"),
    kpiOvershoot: document.getElementById("kpiOvershoot"),
    kpiOvershootSub: document.getElementById("kpiOvershootSub"),
    kpiDiscipline: document.getElementById("kpiDiscipline"),
    kpiDisciplineSub: document.getElementById("kpiDisciplineSub"),
    kpiShots: document.getElementById("kpiShots"),
    kpiShotsSub: document.getElementById("kpiShotsSub"),
    radarCanvas: document.getElementById("radarCanvas"),
    forensicBadge: document.getElementById("forensicBadge"),
    forensicSummary: document.getElementById("forensicSummary"),
    fCurveBar: document.getElementById("fCurveBar"),
    fCurveVal: document.getElementById("fCurveVal"),
    fRecoilBar: document.getElementById("fRecoilBar"),
    fRecoilVal: document.getElementById("fRecoilVal"),
    fSwitchBar: document.getElementById("fSwitchBar"),
    fSwitchVal: document.getElementById("fSwitchVal"),
    eventCount: document.getElementById("eventCount"),
    eventList: document.getElementById("eventList"),
    // 16-Point Pro Aim Diagnostics DOM refs
    dpiInput: document.getElementById("dpiInput"),
    sensInput: document.getElementById("sensInput"),
    edpiReadout: document.getElementById("edpiReadout"),
    dFlickSwitch: document.getElementById("dFlickSwitch"),
    dFlickSwitchSub: document.getElementById("dFlickSwitchSub"),
    dTracking: document.getElementById("dTracking"),
    dTrackingSub: document.getElementById("dTrackingSub"),
    dMicroAdj: document.getElementById("dMicroAdj"),
    dMicroAdjSub: document.getElementById("dMicroAdjSub"),
    dClickTiming: document.getElementById("dClickTiming"),
    dClickTimingSub: document.getElementById("dClickTimingSub"),
    dOverUnder: document.getElementById("dOverUnder"),
    dOverUnderSub: document.getElementById("dOverUnderSub"),
    triClean: document.getElementById("triClean"),
    triOver: document.getElementById("triOver"),
    triUnder: document.getElementById("triUnder"),
    dDirBias: document.getElementById("dDirBias"),
    dDirBiasSub: document.getElementById("dDirBiasSub"),
    dRecoilSpray: document.getElementById("dRecoilSpray"),
    dRecoilSpraySub: document.getElementById("dRecoilSpraySub"),
    dReactionRead: document.getElementById("dReactionRead"),
    dReactionReadSub: document.getElementById("dReactionReadSub"),
    dCrosshairPlace: document.getElementById("dCrosshairPlace"),
    dCrosshairPlaceSub: document.getElementById("dCrosshairPlaceSub"),
    dTtd: document.getElementById("dTtd"),
    dTtdSub: document.getElementById("dTtdSub"),
    dCounterTag: document.getElementById("dCounterTag"),
    dCounterStrafe: document.getElementById("dCounterStrafe"),
    dCounterStrafeSub: document.getElementById("dCounterStrafeSub"),
    dFirstBullet: document.getElementById("dFirstBullet"),
    dFirstBulletSub: document.getElementById("dFirstBulletSub"),
    dHipFire: document.getElementById("dHipFire"),
    dHipFireSub: document.getElementById("dHipFireSub"),
    dAdsCenter: document.getElementById("dAdsCenter"),
    dAdsCenterSub: document.getElementById("dAdsCenterSub"),
    dSensFit: document.getElementById("dSensFit"),
    dSensFitSub: document.getElementById("dSensFitSub"),
    dTensionFatigue: document.getElementById("dTensionFatigue"),
    dTensionFatigueSub: document.getElementById("dTensionFatigueSub"),
    // Rogers et al. (2024) Scientific Reliability & Session Log DOM refs
    saveSessionBtn: document.getElementById("saveSessionBtn"),
    exportCsvBtn: document.getElementById("exportCsvBtn"),
    clearSessionsBtn: document.getElementById("clearSessionsBtn"),
    sciMicro: document.getElementById("sciMicro"),
    sciMicroSub: document.getElementById("sciMicroSub"),
    sciMacro: document.getElementById("sciMacro"),
    sciMacroSub: document.getElementById("sciMacroSub"),
    sciTrack: document.getElementById("sciTrack"),
    sciTrackSub: document.getElementById("sciTrackSub"),
    sciPeek: document.getElementById("sciPeek"),
    sciPeekSub: document.getElementById("sciPeekSub"),
    sciReliabilityBand: document.getElementById("sciReliabilityBand"),
    sciFightN: document.getElementById("sciFightN"),
    sciMeanSd: document.getElementById("sciMeanSd"),
    sciCi95: document.getElementById("sciCi95"),
    sciConsistency: document.getElementById("sciConsistency"),
    sciCaveat: document.getElementById("sciCaveat"),
    sciLogSummary: document.getElementById("sciLogSummary"),
    sciLongCi: document.getElementById("sciLongCi"),
    sciLogBody: document.getElementById("sciLogBody"),
  };

  // =========================================================================
  // APPLICATION STATE
  // =========================================================================
  const state = {
    presetId: "titanfall2",
    file: null,
    objectUrl: null,
    isDemo: false,
    analyzing: false,
    cancelRequested: false,
    turboAvailable: false,
    uploadedCacheKey: null,
    uploadedFileId: null,
    activeTurboJobId: null,
    povToastUntil: 0,
    povToastMsg: "",
    videoSpecs: {
      width: 0,
      height: 0,
      resLabel: "—",
      aspect: "16:9",
      normScaleTo1080: 1,
      detectedFps: 60,
      fpsLocked: true,
      fpsJitterPct: 0,
      duplicateFramePct: 0,
      duration: 0,
    },
    crosshair: {
      detected: false,
      cxNorm: 0.5, // 0..1 of frame width
      cyNorm: 0.5, // 0..1 of frame height
      offsetPxX: 0,
      offsetPxY: 0,
      style: "Unscanned",
      colorHex: "#22d3ee",
      maskRadiusNorm: 0.02,
      confidence: 0,
    },
    telemetry: null, // Computed frame-by-frame array + summary metrics
    povRef: null, // Primary Alive-POV HUD + crosshair + character portrait fingerprint
    povRefs: [], // Supports 2 locked character references for Spectre Divide Duality (Body 1 + Body 2)
    excludedWindows: new Set(),
    rangeIn: null,
    rangeOut: null,
    markers: {
      appear: null,
      react: null,
      fire: null,
      kill: null,
      hits: [],
      headshots: [],
      misses: [],
    },
    rafId: null,
  };

  // =========================================================================
  // INIT PRESETS & EVENT LISTENERS
  // =========================================================================
  function initPresets() {
    el.presetSelect.innerHTML = "";
    Object.values(GAME_PRESETS).forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.id;
      opt.textContent = `Preset: ${p.name}`;
      el.presetSelect.appendChild(opt);
    });
    el.presetSelect.value = state.presetId;
    applyPresetUI(state.presetId);
  }

  function getPreset() {
    return GAME_PRESETS[state.presetId] || GAME_PRESETS.generic;
  }

  function applyPresetUI(presetId) {
    state.presetId = presetId;
    const p = getPreset();
    el.pfPreset.textContent = p.name;
    el.pfPreset.className = "pf-cyan";
    el.pfPresetSub.textContent = `${p.fov}° FOV • ${p.ttkClass}`;
    if (!state.file || el.gameNameInput.value === "FPS Clip" || Object.values(GAME_PRESETS).some((g) => g.name === el.gameNameInput.value)) {
      el.gameNameInput.value = p.name;
    }
    if (state.telemetry) {
      recomputeScoresAndRender();
    }
  }

  function guessPresetFromFilename(filename) {
    const f = filename.toLowerCase();
    if (f.includes("titanfall") || f.includes("tf2")) return "titanfall2";
    if (f.includes("apex")) return "apex";
    if (f.includes("cs2") || f.includes("csgo") || f.includes("counter")) return "cs2";
    if (f.includes("val")) return "valorant";
    if (f.includes("spectre")) return "spectre";
    if (f.includes("arc") && f.includes("raid")) return "arcraiders";
    if (f.includes("marathon")) return "marathon";
    if (f.includes("active") && f.includes("matter")) return "activematter";
    if (f.includes("empulse")) return "empulse";
    if (f.includes("splitgate")) return "splitgate";
    if (f.includes("finals")) return "thefinals";
    if (f.includes("ut") || f.includes("unreal") || f.includes("quake")) return "ut_quake";
    if (f.includes("cod") || f.includes("warzone") || f.includes("mw")) return "cod";
    return null;
  }

  function setControlsEnabled(enabled) {
    el.playPauseBtn.disabled = !enabled;
    el.stepBackBtn.disabled = !enabled;
    el.stepFwdBtn.disabled = !enabled;
    el.speedSelect.disabled = !enabled;
    el.setInBtn.disabled = !enabled;
    el.setOutBtn.disabled = !enabled;
    el.lockPovBtn.disabled = !enabled;
    el.analyzeBtn.disabled = !enabled;
    el.markerBtns.forEach((b) => (b.disabled = !enabled));
  }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) sec = 0;
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const ms = Math.floor((sec % 1) * 1000);
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}.${String(ms).padStart(3, "0")}`;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function median(arr) {
    if (!arr.length) return 0;
    const s = arr.slice().sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) * 0.5;
  }

  function mean(arr) {
    if (!arr.length) return 0;
    let sum = 0;
    for (let i = 0; i < arr.length; i++) sum += arr[i];
    return sum / arr.length;
  }

  function stdev(arr) {
    if (arr.length < 2) return 0;
    const m = mean(arr);
    let sq = 0;
    for (let i = 0; i < arr.length; i++) {
      const d = arr[i] - m;
      sq += d * d;
    }
    return Math.sqrt(sq / arr.length);
  }

  // Exact sample SD (Bessel n-1) + Student-t 95% Confidence Interval (Rogers et al. 2024 / Koo & Li 2016)
  function sampleStatsCi95(arr) {
    const n = arr.length;
    if (!n) return { n: 0, mean: null, sd: null, ciLow: null, ciHigh: null, stability: null, band: "AWAITING DATA" };
    const m = mean(arr);
    if (n === 1) {
      return { n: 1, mean: Number(m.toFixed(1)), sd: null, ciLow: null, ciHigh: null, stability: null, band: "SINGLE SAMPLE (n=1)" };
    }
    let sq = 0;
    for (let i = 0; i < n; i++) {
      const d = arr[i] - m;
      sq += d * d;
    }
    const sd = Math.sqrt(sq / (n - 1));
    const tTable = [
      0, 12.706, 4.303, 3.182, 2.776, 2.571, 2.447, 2.365, 2.306, 2.262,
      2.228, 2.201, 2.179, 2.160, 2.145, 2.131, 2.120, 2.110, 2.101, 2.093,
      2.086, 2.080, 2.074, 2.069, 2.064, 2.060, 2.056, 2.052, 2.048, 2.045, 2.042
    ];
    const df = n - 1;
    const tCrit = df < tTable.length ? tTable[df] : 1.96;
    const margin = tCrit * (sd / Math.sqrt(n));
    const ciLow = clamp(m - margin, 0, 100);
    const ciHigh = clamp(m + margin, 0, 100);
    const cv = m > 0 ? sd / m : 1;
    const stability = clamp(1 - cv, 0, 0.999);
    const band =
      stability >= 0.90 ? "EXCELLENT (>0.90)" :
      stability >= 0.75 ? "GOOD (0.75–0.90)" :
      stability >= 0.50 ? "MODERATE (0.50–0.75)" : "POOR (<0.50)";
    return {
      n,
      mean: Number(m.toFixed(1)),
      sd: Number(sd.toFixed(1)),
      ciLow: Number(ciLow.toFixed(1)),
      ciHigh: Number(ciHigh.toFixed(1)),
      stability: Number(stability.toFixed(3)),
      band,
    };
  }

  function resolutionLabel(w, h) {
    if (h >= 2100 || w >= 3800) return "4K UHD";
    if (h >= 1400 || w >= 2500) return "1440p QHD";
    if (h >= 1040 || w >= 1900) return "1080p FHD";
    if (h >= 700 || w >= 1240) return "720p HD";
    return `${w}×${h}`;
  }

  // =========================================================================
  // VIDEO LOAD & INGESTION
  // =========================================================================
  function loadVideoFile(file, isDemo = false) {
    if (state.objectUrl) URL.revokeObjectURL(state.objectUrl);
    state.file = file;
    state.isDemo = isDemo;
    state.telemetry = null;
    state.povRef = null;
    state.povRefs = [];
    state.excludedWindows = new Set();
    state.rangeIn = null;
    state.rangeOut = null;
    if (el.windowChips) el.windowChips.innerHTML = "";
    el.lockPovBtn.textContent = "[P] Lock My POV";
    el.lockPovBtn.classList.remove("btn-locked");
    el.pfPov.textContent = "Auto Filter ON";
    el.pfPov.className = "pf-cyan";
    el.pfPovSub.textContent = "Press P on an Alive frame to lock your HUD";
    resetMarkers(false);

    if (!isDemo && file && file.name) {
      const guessed = guessPresetFromFilename(file.name);
      if (guessed) {
        el.presetSelect.value = guessed;
        applyPresetUI(guessed);
      }
    }

    state.objectUrl = URL.createObjectURL(file);
    el.video.src = state.objectUrl;
    el.video.load();
    el.emptyState.classList.add("hidden");
    el.exportCardBtn.disabled = true;
    el.exportJsonBtn.disabled = true;

    el.video.onloadedmetadata = async () => {
      // Fix Chrome/Edge MediaRecorder WebM Infinity duration quirk
      if (!Number.isFinite(el.video.duration) || el.video.duration === 0) {
        await new Promise((resolve) => {
          const onFix = () => {
            el.video.removeEventListener("timeupdate", onFix);
            el.video.currentTime = 0;
            resolve();
          };
          el.video.addEventListener("timeupdate", onFix, { once: true });
          el.video.currentTime = 1e6;
          setTimeout(resolve, 400);
        });
      }
      const w = el.video.videoWidth || 1280;
      const h = el.video.videoHeight || 720;
      const dur = Number.isFinite(el.video.duration) && el.video.duration > 0 ? el.video.duration : (isDemo ? 5.5 : 1);
      const gcd = (a, b) => (b ? gcd(b, a % b) : a);
      const g = gcd(w, h) || 1;
      const aspect = `${Math.round(w / g)}:${Math.round(h / g)}`;

      state.videoSpecs = {
        width: w,
        height: h,
        resLabel: resolutionLabel(w, h),
        aspect,
        normScaleTo1080: 1080 / Math.max(1, h),
        detectedFps: Number(el.fpsSelect.value) || 60,
        fpsLocked: true,
        fpsJitterPct: 0,
        duplicateFramePct: 0,
        duration: dur,
      };

      el.pfRes.textContent = `${state.videoSpecs.resLabel} (${w}×${h})`;
      el.pfRes.className = "pf-ok";
      el.pfResSub.textContent = `Aspect ${aspect} • Scale norm ×${state.videoSpecs.normScaleTo1080.toFixed(2)} → 1080p`;
      el.pfFps.textContent = `${state.videoSpecs.detectedFps} FPS (Pending scan)`;
      el.pfFps.className = "pf-warn";
      el.pfFpsSub.textContent = `Duration ${formatTime(dur)} • Click Analyze`;
      el.pfCrosshair.textContent = "Ready to scan";
      el.pfCrosshair.className = "pf-warn";
      el.pfCrosshairSub.textContent = "Will detect center reticle & mask";

      el.durationDisplay.textContent = formatTime(dur);
      resizeOverlayCanvas();
      setControlsEnabled(true);
      el.loupeBox.classList.toggle("hidden", !el.toggleLoupe.checked);
      drawOverlay();
      drawTimeline();
    };
  }

  function resizeOverlayCanvas() {
    const rect = el.dropZone.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    el.overlayCanvas.width = Math.max(320, Math.round(rect.width * dpr));
    el.overlayCanvas.height = Math.max(180, Math.round(rect.height * dpr));
  }

  // =========================================================================
  // PREFLIGHT STEP 1: AUTO CROSSHAIR DETECTOR & MASKER
  // Scans evenly spaced frames around the screen center for pixels that have
  // low temporal variance AND distinct contrast against local background.
  // =========================================================================
  async function seekTo(video, timeSec) {
    return new Promise((resolve) => {
      const target = clamp(timeSec, 0, Math.max(0, (video.duration || 0) - 0.004));
      if (Math.abs(video.currentTime - target) < 0.001) {
        resolve();
        return;
      }
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        video.removeEventListener("seeked", finish);
        resolve();
      };
      video.addEventListener("seeked", finish, { once: true });
      video.currentTime = target;
      setTimeout(finish, 350);
    });
  }

  async function detectCrosshairPreflight(video, preset) {
    const vw = video.videoWidth || 1280;
    const vh = video.videoHeight || 720;
    const dur = Math.max(0.2, video.duration || 1);

    // Sample a centered ROI of 120x120 in native-scaled coords (normalized to 1080p scale)
    const roiSize = 96;
    const sampleCount = Math.min(14, Math.max(6, Math.floor(dur * 2)));
    const roiCanvas = document.createElement("canvas");
    roiCanvas.width = roiSize;
    roiCanvas.height = roiSize;
    const rctx = roiCanvas.getContext("2d", { willReadFrequently: true });

    const srcSide = Math.round(Math.min(vw, vh) * 0.14);
    const sx = Math.round(vw * 0.5 - srcSide * 0.5);
    const sy = Math.round(vh * (0.5 + (preset.crosshairOffsetY || 0)) - srcSide * 0.5);

    const nPix = roiSize * roiSize;
    const sumR = new Float32Array(nPix);
    const sumG = new Float32Array(nPix);
    const sumB = new Float32Array(nPix);
    const sumL = new Float32Array(nPix);
    const sumL2 = new Float32Array(nPix);

    for (let k = 0; k < sampleCount; k++) {
      const t = (dur * (k + 0.5)) / sampleCount;
      await seekTo(video, t);
      rctx.drawImage(video, sx, sy, srcSide, srcSide, 0, 0, roiSize, roiSize);
      const data = rctx.getImageData(0, 0, roiSize, roiSize).data;
      for (let i = 0; i < nPix; i++) {
        const p = i * 4;
        const r = data[p], g = data[p + 1], b = data[p + 2];
        const l = 0.299 * r + 0.587 * g + 0.114 * b;
        sumR[i] += r;
        sumG[i] += g;
        sumB[i] += b;
        sumL[i] += l;
        sumL2[i] += l * l;
      }
    }

    // Compute per-pixel temporal std-dev and local spatial contrast on the temporal-mean image
    const meanL = new Float32Array(nPix);
    const stdL = new Float32Array(nPix);
    for (let i = 0; i < nPix; i++) {
      const m = sumL[i] / sampleCount;
      meanL[i] = m;
      stdL[i] = Math.sqrt(Math.max(0, sumL2[i] / sampleCount - m * m));
    }

    // Background median luminance & variance inside ROI
    const bgStd = median(Array.from(stdL));
    const half = roiSize / 2;

    let weightedX = 0, weightedY = 0, weightSum = 0;
    let crosshairPixels = 0;
    let maxDistFromCenter = 0;
    let avgR = 0, avgG = 0, avgB = 0;
    let centerHitCount = 0;

    for (let y = 3; y < roiSize - 3; y++) {
      for (let x = 3; x < roiSize - 3; x++) {
        const idx = y * roiSize + x;
        const dx = x - half;
        const dy = y - half;
        const dist = Math.hypot(dx, dy);
        if (dist > roiSize * 0.42) continue;

        // Spatial contrast vs 3px ring around pixel
        const ringAvg = (
          meanL[(y - 3) * roiSize + x] +
          meanL[(y + 3) * roiSize + x] +
          meanL[y * roiSize + (x - 3)] +
          meanL[y * roiSize + (x + 3)]
        ) * 0.25;
        const contrast = Math.abs(meanL[idx] - ringAvg);
        const stability = stdL[idx] < Math.max(14, bgStd * 0.45);

        // Crosshair pixel: temporally static + high spatial edge contrast + near center
        if (stability && contrast > 26) {
          const centerBias = 1 / (1 + dist * 0.08);
          const w = contrast * centerBias;
          weightedX += x * w;
          weightedY += y * w;
          weightSum += w;
          crosshairPixels++;
          if (dist < 4) centerHitCount++;
          if (dist > maxDistFromCenter) maxDistFromCenter = dist;
          avgR += (sumR[idx] / sampleCount) * w;
          avgG += (sumG[idx] / sampleCount) * w;
          avgB += (sumB[idx] / sampleCount) * w;
        }
      }
    }

    let cxNorm = 0.5;
    let cyNorm = 0.5 + (preset.crosshairOffsetY || 0);
    let style = "Dynamic / Center-Locked";
    let colorHex = "#22d3ee";
    let confidence = 0.45;
    let maskRadiusNorm = (preset.crosshairMaskRadius || 20) / 1080;

    if (crosshairPixels >= 4 && weightSum > 0) {
      const localCx = weightedX / weightSum;
      const localCy = weightedY / weightSum;
      const nativeCx = sx + (localCx / roiSize) * srcSide;
      const nativeCy = sy + (localCy / roiSize) * srcSide;
      cxNorm = clamp(nativeCx / vw, 0.42, 0.58);
      cyNorm = clamp(nativeCy / vh, 0.42, 0.58);

      const r = Math.round(avgR / weightSum);
      const g = Math.round(avgG / weightSum);
      const b = Math.round(avgB / weightSum);
      colorHex = `#${[r, g, b].map((v) => clamp(v, 0, 255).toString(16).padStart(2, "0")).join("")}`;

      if (maxDistFromCenter <= 7 && centerHitCount >= 2) {
        style = "Center Dot";
      } else if (centerHitCount === 0 && crosshairPixels >= 10) {
        style = "Gap Crosshair";
      } else if (crosshairPixels >= 16) {
        style = "Static Cross";
      } else {
        style = "Micro Reticle";
      }

      const detectedRadiusNative = ((maxDistFromCenter + 5) / roiSize) * srcSide;
      maskRadiusNorm = clamp(detectedRadiusNative / Math.min(vw, vh), 0.015, 0.06);
      confidence = clamp(0.55 + Math.min(crosshairPixels, 40) / 90, 0.55, 0.98);
    }

    return {
      detected: crosshairPixels >= 4,
      cxNorm,
      cyNorm,
      offsetPxX: Math.round((cxNorm - 0.5) * vw),
      offsetPxY: Math.round((cyNorm - 0.5) * vh),
      style,
      colorHex,
      maskRadiusNorm,
      confidence,
    };
  }

  // =========================================================================
  // PREFLIGHT STEP 2: DSP GUNSHOT-VS-MUSIC AUDIO DETECTOR
  // Separates real bullets (broadband high-mid cracks, fast attack, high crest,
  // rapid/irregular combat cadence) from music (808/kick bass, sustained tonal
  // synths/vocals, and metronomic BPM drum snares/hi-hats).
  // =========================================================================
  function makeBiquadCoeffs(type, fc, sr, q = 0.7071) {
    const w0 = (2 * Math.PI * clamp(fc, 20, sr * 0.45)) / sr;
    const cosw = Math.cos(w0);
    const sinw = Math.sin(w0);
    const alpha = sinw / (2 * q);
    let b0, b1, b2, a0, a1, a2;
    if (type === "highpass") {
      b0 = (1 + cosw) * 0.5;
      b1 = -(1 + cosw);
      b2 = (1 + cosw) * 0.5;
      a0 = 1 + alpha;
      a1 = -2 * cosw;
      a2 = 1 - alpha;
    } else {
      // lowpass
      b0 = (1 - cosw) * 0.5;
      b1 = 1 - cosw;
      b2 = (1 - cosw) * 0.5;
      a0 = 1 + alpha;
      a1 = -2 * cosw;
      a2 = 1 - alpha;
    }
    return { b0: b0 / a0, b1: b1 / a0, b2: b2 / a0, a1: a1 / a0, a2: a2 / a0 };
  }

  function stripMetronomicMusicBeats(times) {
    // Snares/claps in music repeat on a steady BPM grid (250ms–1150ms, <26ms jitter)
    // across 4+ consecutive beats; real gunshots fire in fast bursts (65–170ms) or irregular taps.
    if (times.length < 5) return { kept: times, beatsRemoved: 0 };
    const isBeat = new Uint8Array(times.length);

    for (let i = 0; i < times.length - 3; i++) {
      if (isBeat[i]) continue;
      for (let j = i + 1; j < Math.min(times.length, i + 4); j++) {
        const period = times[j] - times[i];
        // Typical music beat / snare spacing: ~52 BPM to 220 BPM (0.27s to 1.15s)
        if (period < 0.27 || period > 1.15) continue;

        const chain = [i, j];
        let expected = times[j] + period;
        let k = j + 1;
        while (k < times.length && times[k] <= expected + 0.032) {
          const err = Math.abs(times[k] - expected);
          if (err <= 0.028) {
            chain.push(k);
            // Smoothly adapt period for slight tempo drift
            expected = times[k] + period;
          }
          k++;
        }
        if (chain.length >= 4) {
          for (const idx of chain) isBeat[idx] = 1;
          break;
        }
      }
    }

    const kept = [];
    let beatsRemoved = 0;
    for (let i = 0; i < times.length; i++) {
      if (isBeat[i]) beatsRemoved++;
      else kept.push(times[i]);
    }
    return { kept, beatsRemoved };
  }

  async function extractAudioShots(file, filterMusic = true) {
    const empty = { shotTimes: [], rmsTimeline: [], musicDetected: false, musicRatioPct: 0, bassRejected: 0, beatsRejected: 0 };
    if (!file) return empty;
    try {
      const buf = await file.arrayBuffer();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return empty;
      const ctx = new AudioCtx();
      const audioBuf = await ctx.decodeAudioData(buf.slice(0));
      const ch = audioBuf.getChannelData(0);
      const sr = audioBuf.sampleRate;
      const winSize = Math.max(128, Math.floor(sr * 0.015)); // 15ms bins for sharp gunshot attack resolution
      const bins = Math.floor(ch.length / winSize);

      const fullRms = new Float32Array(bins);
      const crackRms = new Float32Array(bins); // 1.8kHz–9.5kHz gun-crack band
      const bassRms = new Float32Array(bins);  // <320Hz kick/808 bass band
      const crackCrest = new Float32Array(bins);
      const crackZcr = new Float32Array(bins);

      // Single-pass zero-allocation 2nd-order Biquad IIR filters
      const hp = makeBiquadCoeffs("highpass", 1800, sr, 0.75);
      const lpCrack = makeBiquadCoeffs("lowpass", 9200, sr, 0.75);
      const lpBass = makeBiquadCoeffs("lowpass", 320, sr, 0.75);

      let hpx1 = 0, hpx2 = 0, hpy1 = 0, hpy2 = 0;
      let lcx1 = 0, lcx2 = 0, lcy1 = 0, lcy2 = 0;
      let lbx1 = 0, lbx2 = 0, lby1 = 0, lby2 = 0;
      let prevCrack = 0;

      for (let b = 0; b < bins; b++) {
        let sFull = 0, sCrack = 0, sBass = 0, peakCrack = 0, zc = 0;
        const off = b * winSize;
        for (let i = 0; i < winSize; i++) {
          const x = ch[off + i];
          sFull += x * x;

          // High-pass @ 1.8 kHz
          const yHp = hp.b0 * x + hp.b1 * hpx1 + hp.b2 * hpx2 - hp.a1 * hpy1 - hp.a2 * hpy2;
          hpx2 = hpx1; hpx1 = x; hpy2 = hpy1; hpy1 = yHp;

          // Low-pass @ 9.2 kHz (completes 1.8–9.2 kHz gun-crack bandpass)
          const yCrack = lpCrack.b0 * yHp + lpCrack.b1 * lcx1 + lpCrack.b2 * lcx2 - lpCrack.a1 * lcy1 - lpCrack.a2 * lcy2;
          lcx2 = lcx1; lcx1 = yHp; lcy2 = lcy1; lcy1 = yCrack;

          // Low-pass @ 320 Hz (music bass / 808 / kick channel)
          const yBass = lpBass.b0 * x + lpBass.b1 * lbx1 + lpBass.b2 * lbx2 - lpBass.a1 * lby1 - lpBass.a2 * lby2;
          lbx2 = lbx1; lbx1 = x; lby2 = lby1; lby1 = yBass;

          sCrack += yCrack * yCrack;
          sBass += yBass * yBass;
          const ac = Math.abs(yCrack);
          if (ac > peakCrack) peakCrack = ac;
          if ((yCrack >= 0 && prevCrack < 0) || (yCrack < 0 && prevCrack >= 0)) zc++;
          prevCrack = yCrack;
        }
        fullRms[b] = Math.sqrt(sFull / winSize);
        const cR = Math.sqrt(sCrack / winSize);
        crackRms[b] = cR;
        bassRms[b] = Math.sqrt(sBass / winSize);
        crackCrest[b] = cR > 1e-5 ? peakCrack / cR : 0;
        crackZcr[b] = zc / winSize;
      }

      // Detect continuous background music (dense compressed floor + sustained bass energy)
      const activeFull = [];
      let musicBins = 0;
      for (let b = 0; b < bins; b++) {
        if (fullRms[b] > 0.01) activeFull.push(fullRms[b]);
        if (bassRms[b] > 0.045 && bassRms[b] > crackRms[b] * 1.15) musicBins++;
      }
      const medFull = median(activeFull);
      const maxFull = activeFull.length ? Math.max(...activeFull) : 0.001;
      const musicRatioPct = Math.round((musicBins / Math.max(1, bins)) * 100);
      const musicDetected = musicRatioPct >= 18 || (medFull / Math.max(0.001, maxFull) > 0.24 && musicRatioPct >= 10);

      // Compute rolling local floor (1.5s window = 100 bins) so gunshots still pop above loud music
      const localFloor = new Float32Array(bins);
      const halfWin = 50;
      let runSum = 0;
      let runCount = 0;
      for (let b = 0; b < Math.min(bins, halfWin); b++) {
        runSum += crackRms[b];
        runCount++;
      }
      for (let b = 0; b < bins; b++) {
        if (b + halfWin < bins) { runSum += crackRms[b + halfWin]; runCount++; }
        if (b - halfWin - 1 >= 0) { runSum -= crackRms[b - halfWin - 1]; runCount--; }
        localFloor[b] = runSum / Math.max(1, runCount);
      }

      const medCrack = median(Array.from(crackRms));
      const maxCrack = Math.max(...crackRms, 0.001);
      const globalMinCrack = Math.max(medCrack * (musicDetected ? 2.4 : 2.1), maxCrack * 0.20, 0.025);

      const rawCandidates = [];
      let bassRejected = 0;
      let lastShotBin = -10;

      for (let b = 2; b < bins - 2; b++) {
        const c = crackRms[b];
        const prevC = Math.min(crackRms[b - 1], crackRms[b - 2]);
        const rise = c - prevC;
        const localThresh = Math.max(globalMinCrack, localFloor[b] * (musicDetected ? 2.15 : 1.9));

        if (c > localThresh && rise > localThresh * 0.34 && c >= crackRms[b + 1] && b - lastShotBin >= 4) {
          if (filterMusic) {
            // 1. Reject bass-heavy kick drums / 808 drops (bass dominates high-mid crack)
            const bassDominates = bassRms[b] > c * (musicDetected ? 1.55 : 2.2) && crackCrest[b] < 4.8;
            // 2. Reject sustained/tonal vocals & synths (low crest sharpness OR very slow decay)
            const sustainedMusic = crackCrest[b] < 2.65 && crackRms[b + 2] > c * 0.82;
            // 3. Reject low-ZCR tonal notes (gunshots have broadband noise crack ZCR)
            const tooTonal = crackZcr[b] < 0.09 && crackCrest[b] < 3.6;

            if (bassDominates || sustainedMusic || tooTonal) {
              bassRejected++;
              continue;
            }
          }
          rawCandidates.push((b * winSize) / sr);
          lastShotBin = b;
        }
      }

      let shotTimes = rawCandidates;
      let beatsRejected = 0;
      if (filterMusic && (musicDetected || rawCandidates.length >= 8)) {
        const beatRes = stripMetronomicMusicBeats(rawCandidates);
        shotTimes = beatRes.kept;
        beatsRejected = beatRes.beatsRemoved;
      }

      await ctx.close();
      return {
        shotTimes,
        rmsTimeline: Array.from(crackRms),
        musicDetected,
        musicRatioPct,
        bassRejected,
        beatsRejected,
      };
    } catch {
      return empty;
    }
  }

  // =========================================================================
  // CORE CV ENGINE: OPTICAL FLOW CAMERA MOTION + FOREGROUND ONSET + FX
  // =========================================================================
  function isInsideAnyMask(nx, ny, preset, crosshair) {
    // Crosshair mask around detected reticle
    const dist = Math.hypot(nx - crosshair.cxNorm, ny - crosshair.cyNorm);
    if (dist < crosshair.maskRadiusNorm * 1.35) return true;
    // Preset HUD / viewmodel masks
    for (const m of preset.hudMasks) {
      if (nx >= m.x && nx <= m.x + m.w && ny >= m.y && ny <= m.y + m.h) return true;
    }
    return false;
  }

  // Sub-pixel block-matching camera pan estimator (supports true 60/120 FPS
  // precision via parabolic interpolation + cel-shaded game textures!)
  function estimateCameraMotion(prevGray, currGray, w, h, preset, crosshair) {
    const blockSize = 12;
    const searchRange = 18;
    const cols = 8;
    const rows = 5;
    const dxs = [];
    const dys = [];
    const residuals = [];

    function blockSad(bx, by, sx, sy) {
      let sad = 0;
      for (let y = 0; y < blockSize; y += 2) {
        const rowPrev = (by + y) * w + bx;
        const rowCurr = (by + y + sy) * w + (bx + sx);
        for (let x = 0; x < blockSize; x += 2) {
          sad += Math.abs(prevGray[rowPrev + x] - currGray[rowCurr + x]);
        }
      }
      return sad;
    }

    for (let gy = 0; gy < rows; gy++) {
      for (let gx = 0; gx < cols; gx++) {
        const bx = Math.floor(((gx + 0.5) / cols) * (w - searchRange * 2 - blockSize)) + searchRange;
        const by = Math.floor(((gy + 0.5) / rows) * (h - searchRange * 2 - blockSize)) + searchRange;
        const nx = (bx + blockSize * 0.5) / w;
        const ny = (by + blockSize * 0.5) / h;

        if (isInsideAnyMask(nx, ny, preset, crosshair)) continue;

        let bMean = 0;
        for (let y = 0; y < blockSize; y += 2) {
          for (let x = 0; x < blockSize; x += 2) {
            bMean += prevGray[(by + y) * w + (bx + x)];
          }
        }
        bMean /= 36;
        let bVar = 0;
        for (let y = 0; y < blockSize; y += 2) {
          for (let x = 0; x < blockSize; x += 2) {
            const d = prevGray[(by + y) * w + (bx + x)] - bMean;
            bVar += d * d;
          }
        }
        if (bVar / 36 < 16) continue;

        let bestDx = 0, bestDy = 0, bestSad = Infinity;
        for (let sy = -searchRange; sy <= searchRange; sy += 3) {
          for (let sx = -searchRange; sx <= searchRange; sx += 3) {
            const sad = blockSad(bx, by, sx, sy);
            if (sad < bestSad) {
              bestSad = sad;
              bestDx = sx;
              bestDy = sy;
            }
          }
        }

        let fDx = bestDx, fDy = bestDy, fSad = bestSad;
        for (let sy = bestDy - 2; sy <= bestDy + 2; sy++) {
          for (let sx = bestDx - 2; sx <= bestDx + 2; sx++) {
            if (Math.abs(sx) > searchRange || Math.abs(sy) > searchRange) continue;
            const sad = blockSad(bx, by, sx, sy);
            if (sad < fSad) {
              fSad = sad;
              fDx = sx;
              fDy = sy;
            }
          }
        }

        let subX = 0;
        let subY = 0;
        if (Math.abs(fDx) < searchRange) {
          const sL = blockSad(bx, by, fDx - 1, fDy);
          const sR = blockSad(bx, by, fDx + 1, fDy);
          const denom = sL - 2 * fSad + sR;
          if (denom > 1) subX = clamp((0.5 * (sL - sR)) / denom, -0.5, 0.5);
        }
        if (Math.abs(fDy) < searchRange) {
          const sU = blockSad(bx, by, fDx, fDy - 1);
          const sD = blockSad(bx, by, fDx, fDy + 1);
          const denom = sU - 2 * fSad + sD;
          if (denom > 1) subY = clamp((0.5 * (sU - sD)) / denom, -0.5, 0.5);
        }

        dxs.push(-(fDx + subX));
        dys.push(-(fDy + subY));
        residuals.push(fSad / 36);
      }
    }

    if (dxs.length < 3) {
      return { dx: 0, dy: 0, fgMotion: 0, meanDiff: 0 };
    }

    const camDx = median(dxs);
    const camDy = median(dys);

    let outlierEnergy = 0;
    for (let i = 0; i < dxs.length; i++) {
      const dev = Math.hypot(dxs[i] - camDx, dys[i] - camDy);
      if (dev > 2.2) outlierEnergy += dev;
    }

    return {
      dx: camDx,
      dy: camDy,
      fgMotion: outlierEnergy / dxs.length,
      meanDiff: median(residuals),
    };
  }

  // =========================================================================
  // ALIVE-POV & SPECTATOR / DUALITY CLASSIFIER
  // Tracks 4 live signals so teammate spectating, death screens, killcams, and
  // menus are skipped—while Spectre Divide Body-1 -> Body-2 swaps stay counted!
  // =========================================================================
  function sampleRegionStats(rgba, w, h, rx, ry, rw, rh) {
    const x0 = clamp(Math.floor(rx * w), 0, w - 1);
    const y0 = clamp(Math.floor(ry * h), 0, h - 1);
    const x1 = clamp(Math.ceil((rx + rw) * w), x0 + 1, w);
    const y1 = clamp(Math.ceil((ry + rh) * h), y0 + 1, h);

    let sumL = 0, sumL2 = 0, sumSat = 0, edgeSum = 0, darkPix = 0, brightPix = 0, count = 0;
    const bins = new Float32Array(12); // 4x3 coarse luminance spatial fingerprint
    const rgbBins = new Float32Array(36); // 4x3 RGB color fingerprint (locks character portrait / skins / death icons!)
    const bCount = new Float32Array(12);

    for (let y = y0; y < y1; y++) {
      const by = Math.min(2, Math.floor(((y - y0) / Math.max(1, y1 - y0)) * 3));
      for (let x = x0; x < x1; x++) {
        const bx = Math.min(3, Math.floor(((x - x0) / Math.max(1, x1 - x0)) * 4));
        const p = (y * w + x) * 4;
        const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
        const l = 0.299 * r + 0.587 * g + 0.114 * b;
        const mx = Math.max(r, g, b);
        const mn = Math.min(r, g, b);
        sumL += l;
        sumL2 += l * l;
        sumSat += mx > 0 ? (mx - mn) / mx : 0;
        if (l < 35) darkPix++;
        if (l > 185) brightPix++;
        if (x > x0) {
          const pl = (y * w + (x - 1)) * 4;
          const lPrev = 0.299 * rgba[pl] + 0.587 * rgba[pl + 1] + 0.114 * rgba[pl + 2];
          if (Math.abs(l - lPrev) > 22) edgeSum++;
        }
        const bi = by * 4 + bx;
        bins[bi] += l;
        rgbBins[bi * 3] += r;
        rgbBins[bi * 3 + 1] += g;
        rgbBins[bi * 3 + 2] += b;
        bCount[bi]++;
        count++;
      }
    }

    for (let i = 0; i < 12; i++) {
      const c = bCount[i] || 1;
      bins[i] = bCount[i] ? bins[i] / c : 0;
      rgbBins[i * 3] = bCount[i] ? rgbBins[i * 3] / c : 0;
      rgbBins[i * 3 + 1] = bCount[i] ? rgbBins[i * 3 + 1] / c : 0;
      rgbBins[i * 3 + 2] = bCount[i] ? rgbBins[i * 3 + 2] / c : 0;
    }
    const meanL = sumL / Math.max(1, count);
    const stdL = Math.sqrt(Math.max(0, sumL2 / Math.max(1, count) - meanL * meanL));
    return {
      meanL,
      stdL,
      sat: sumSat / Math.max(1, count),
      edgeDensity: edgeSum / Math.max(1, count),
      darkRatio: darkPix / Math.max(1, count),
      brightRatio: brightPix / Math.max(1, count),
      bins,
      rgbBins,
    };
  }

  function extractPovSignatureFromRgba(rgba, w, h, ch, preset) {
    // 1. Center crosshair tiny patch (9x9 in work coords)
    const cx = clamp(Math.round(ch.cxNorm * w), 4, w - 5);
    const cy = clamp(Math.round(ch.cyNorm * h), 4, h - 5);
    const chPatch = new Float32Array(25 * 3);
    let idx = 0;
    let chCenterContrast = 0;
    const centerP = (cy * w + cx) * 4;
    const centerL = 0.299 * rgba[centerP] + 0.587 * rgba[centerP + 1] + 0.114 * rgba[centerP + 2];
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const p = ((cy + dy) * w + (cx + dx)) * 4;
        chPatch[idx++] = rgba[p];
        chPatch[idx++] = rgba[p + 1];
        chPatch[idx++] = rgba[p + 2];
        if (Math.abs(dx) === 2 || Math.abs(dy) === 2) {
          const l = 0.299 * rgba[p] + 0.587 * rgba[p + 1] + 0.114 * rgba[p + 2];
          chCenterContrast += Math.abs(centerL - l);
        }
      }
    }
    chCenterContrast /= 16;

    const hl = preset.hudLeftZone || { x: 0.01, y: 0.80, w: 0.26, h: 0.19 };
    const hr = preset.hudRightZone || { x: 0.72, y: 0.80, w: 0.27, h: 0.19 };
    const hudBL = sampleRegionStats(rgba, w, h, hl.x, hl.y, hl.w, hl.h);
    const hudBR = sampleRegionStats(rgba, w, h, hr.x, hr.y, hr.w, hr.h);

    // 3. Spectator Banner Zones (Top-Center & Bottom-Center where SPECTATING bars appear)
    const specTop = sampleRegionStats(rgba, w, h, 0.30, 0.07, 0.40, 0.10);
    const specBot = sampleRegionStats(rgba, w, h, 0.28, 0.78, 0.44, 0.16);

    // 4. Top Alive Roster Zone (e.g., Spectre Divide dual-body / alive icons at top of screen)
    const rz = preset.topRosterZone || { x: 0.24, y: 0.0, w: 0.52, h: 0.085 };
    const topRoster = sampleRegionStats(rgba, w, h, rz.x, rz.y, rz.w, rz.h);

    // 5. Full frame color & saturation (detects greyscale death screens, red death flashes, black cuts)
    const full = sampleRegionStats(rgba, w, h, 0.08, 0.10, 0.84, 0.78);
    let redExcess = 0;
    let redCount = 0;
    for (let i = 0; i < rgba.length; i += 16) {
      redExcess += Math.max(0, rgba[i] - (rgba[i + 1] + rgba[i + 2]) * 0.5);
      redCount++;
    }
    redExcess /= Math.max(1, redCount);

    return {
      chPatch,
      chCenterContrast,
      hudBL,
      hudBR,
      specTop,
      specBot,
      topRoster,
      full,
      redExcess,
    };
  }

  function cosineBinSim(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na += a[i] * a[i];
      nb += b[i] * b[i];
    }
    return na > 0 && nb > 0 ? dot / (Math.sqrt(na) * Math.sqrt(nb)) : 0;
  }

  function rgbColorSim(a, b) {
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff += Math.abs(a[i] - b[i]);
    return clamp(1 - diff / (a.length * 85), 0, 1);
  }

  function classifyAgainstSingleRef(sig, ref, preset) {
    // 1. Crosshair fingerprint match (stays IDENTICAL across Spectre Divide Body 1 & Body 2!)
    let chDiff = 0;
    for (let i = 0; i < sig.chPatch.length; i++) {
      chDiff += Math.abs(sig.chPatch[i] - ref.chPatch[i]);
    }
    const chSim = clamp(1 - chDiff / (sig.chPatch.length * 72), 0, 1);

    // 2. Bottom-Left Character Portrait + Death/Health Corner (RGB color + structure!)
    const blStructSim = cosineBinSim(sig.hudBL.bins, ref.hudBL.bins);
    const blColorSim = rgbColorSim(sig.hudBL.rgbBins, ref.hudBL.rgbBins);
    const blPortraitSim = blStructSim * 0.45 + blColorSim * 0.55;

    // 3. Bottom-Right Weapon / Ammo HUD
    const brSim = cosineBinSim(sig.hudBR.bins, ref.hudBR.bins) * 0.6 + rgbColorSim(sig.hudBR.rgbBins, ref.hudBR.rgbBins) * 0.4;
    const hudSim = blPortraitSim * 0.62 + brSim * 0.38;

    // 4. Spectator Banner surge (dark high-edge banner appearing bottom-center or top-center)
    const botBannerJump =
      Math.max(0, sig.specBot.darkRatio - ref.specBot.darkRatio) * 0.65 +
      Math.max(0, sig.specBot.edgeDensity - ref.specBot.edgeDensity) * 1.4;
    const topBannerJump =
      Math.max(0, sig.specTop.darkRatio - ref.specTop.darkRatio) * 0.55 +
      Math.max(0, sig.specTop.edgeDensity - ref.specTop.edgeDensity) * 1.2;
    const specBannerScore = Math.max(botBannerJump, topBannerJump);

    // 5. Top-Bar Alive Roster brightness drop (tracks alive icons at top of Spectre Divide / CS2 / Val)
    const rosterDrop = ref.topRoster.brightRatio > 0.05
      ? clamp((ref.topRoster.brightRatio - sig.topRoster.brightRatio) / Math.max(0.05, ref.topRoster.brightRatio), 0, 1)
      : 0;

    // 6. Bottom-left death/greyed-out portrait saturation drop
    const blSatDrop = ref.hudBL.sat > 0.14 && sig.hudBL.sat < ref.hudBL.sat * 0.45;

    const isDuality = (preset.dualityBodies || 1) >= 2;
    let score = chSim * 0.28 + blPortraitSim * 0.34 + brSim * 0.18 + (1 - clamp(specBannerScore, 0, 1)) * 0.20;
    if (specBannerScore > 0.35 && hudSim < 0.85) score -= 0.25;
    if (blSatDrop && specBannerScore > 0.20) score -= 0.22;
    if (isDuality && rosterDrop > 0.35 && specBannerScore > 0.24) score -= 0.22;
    score = clamp(score, 0, 1);

    const threshold = ref.lockedManually ? 0.57 : 0.49;
    if (score >= threshold) {
      return {
        isYou: true,
        status: "YOU",
        reason: isDuality && rosterDrop > 0.12 ? "YOU (Body 2 / Active)" : "Portrait & HUD match",
        score,
      };
    }

    const reason =
      specBannerScore > 0.28
        ? "Spectator banner detected"
        : blPortraitSim < 0.62
        ? "Different character / death HUD (BL)"
        : hudSim < 0.72
        ? "HUD shifted (Spectating / Menu)"
        : chSim < 0.45
        ? "Crosshair mismatch / Dead"
        : "Low Alive-POV confidence";

    return {
      isYou: false,
      status: specBannerScore > 0.25 || blPortraitSim < 0.65 ? "SPEC" : "DEAD/MENU",
      reason,
      score,
    };
  }

  function classifyFramePov(sig, refOrRefs, preset) {
    const refs = Array.isArray(refOrRefs) ? refOrRefs : refOrRefs ? [refOrRefs] : [];
    const primary = refs[0] || null;

    if (sig.full.meanL < 14 || sig.full.stdL < 8) {
      return { isYou: false, status: "DEAD/MENU", reason: "Black screen / fade", score: 0.05 };
    }
    if (sig.redExcess > 52) {
      return { isYou: false, status: "DEAD/MENU", reason: "Red death flash", score: 0.1 };
    }
    if (primary && primary.full.sat > 0.12 && sig.full.sat < primary.full.sat * 0.38) {
      return { isYou: false, status: "DEAD/MENU", reason: "Desaturated death/killcam", score: 0.15 };
    }
    if (!refs.length) {
      return { isYou: true, status: "YOU", reason: "Unfiltered", score: 0.8 };
    }

    // Match against best locked body (supports Spectre Divide Body 1 + Body 2 character portraits!)
    let best = null;
    for (let i = 0; i < refs.length; i++) {
      const res = classifyAgainstSingleRef(sig, refs[i], preset);
      if (refs.length > 1 && res.isYou) res.reason = `YOU (Body ${i + 1} Portrait Match)`;
      if (!best || res.score > best.score) best = res;
    }
    return best;
  }

  function captureManualPovLock() {
    if (!el.video.videoWidth || el.video.readyState < 2) return;
    const preset = getPreset();
    const maxBodies = preset.dualityBodies || 1;
    const workW = 160;
    const workH = Math.max(72, Math.round((workW * state.videoSpecs.height) / Math.max(1, state.videoSpecs.width)));
    const c = document.createElement("canvas");
    c.width = workW;
    c.height = workH;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(el.video, 0, 0, workW, workH);
    const rgba = ctx.getImageData(0, 0, workW, workH).data;
    const sig = extractPovSignatureFromRgba(rgba, workW, workH, state.crosshair, preset);
    sig.lockedManually = true;
    sig.lockedAt = el.video.currentTime;

    if (maxBodies >= 2) {
      // Allow locking Body 1 AND Body 2 portraits in Spectre Divide! (3rd press cycles/resets)
      const manualRefs = state.povRefs.filter((r) => r.lockedManually);
      if (manualRefs.length >= 2) {
        state.povRefs = [sig];
      } else {
        state.povRefs = [...manualRefs, sig];
      }
    } else {
      state.povRefs = [sig];
    }
    state.povRef = state.povRefs[0];

    el.pfPov.textContent =
      maxBodies >= 2
        ? `LOCKED ${state.povRefs.length}/2 BODIES @ ${formatTime(sig.lockedAt)}`
        : `LOCKED @ ${formatTime(sig.lockedAt)}`;
    el.pfPov.className = "pf-ok";
    el.pfPovSub.textContent =
      maxBodies >= 2
        ? state.povRefs.length === 1
          ? "Body 1 locked • Press P on Body 2 too (optional)!"
          : "Both Spectre bodies locked • Teammate spec skipped"
        : "Your BL character portrait + HUD + Crosshair locked";

    el.lockPovBtn.classList.add("btn-locked");
    el.lockPovBtn.textContent =
      maxBodies >= 2
        ? `[P] POV Locked (${state.povRefs.length}/2)`
        : "[P] POV Locked";
    state.povToastMsg =
      maxBodies >= 2
        ? `LOCKED ALIVE POV (${state.povRefs.length}/2 BODIES) @ ${formatTime(sig.lockedAt)}`
        : `LOCKED ALIVE POV @ ${formatTime(sig.lockedAt)}`;
    state.povToastUntil = performance.now() + 2600;
    drawOverlay();
    setTimeout(() => drawOverlay(), 2650);
  }

  // Build native-FPS sampling windows across ALL alive gunfights with mandatory 5s pre-roll!
  async function buildScanWindows(video, duration, audioShotTimes, scanMode, currentTime, rangeIn, rangeOut, preset, ch, povRef, filterSpec, scanFps) {
    if (scanMode === "full") {
      return {
        windows: [{ start: 0, end: duration, label: "Entire Video", povStatus: "YOU", povScore: 1, skipped: false }],
        skippedWindows: [],
        modeLabel: `Full Video @ ${scanFps} FPS`,
      };
    }
    if (scanMode === "window15") {
      const s = clamp(currentTime - 5, 0, Math.max(0, duration - 1));
      const e = clamp(s + 15, Math.min(duration, s + 1), duration);
      return {
        windows: [{ start: s, end: e, label: "15s Playhead Window", povStatus: "YOU", povScore: 1, skipped: false }],
        skippedWindows: [],
        modeLabel: `15s Window @ ${scanFps} FPS`,
      };
    }
    if (scanMode === "range" && rangeIn !== null && rangeOut !== null && rangeOut > rangeIn + 0.5) {
      const s = clamp(rangeIn, 0, duration);
      const e = clamp(rangeOut, s + 0.5, duration);
      return {
        windows: [{ start: s, end: e, label: "Custom In/Out Range", povStatus: "YOU", povScore: 1, skipped: false }],
        skippedWindows: [],
        modeLabel: `Custom Range (${(e - s).toFixed(1)}s @ ${scanFps} FPS)`,
      };
    }
    if (duration <= 22) {
      return {
        windows: [{ start: 0, end: duration, label: "Full Clip", povStatus: "YOU", povScore: 1, skipped: false }],
        skippedWindows: [],
        modeLabel: `Full Clip (${duration.toFixed(1)}s @ ${scanFps} FPS)`,
      };
    }

    const clusters = [];
    if (audioShotTimes.length >= 1) {
      let cur = { start: audioShotTimes[0], end: audioShotTimes[0], count: 1 };
      for (let i = 1; i < audioShotTimes.length; i++) {
        if (audioShotTimes[i] - cur.end <= 4.5) {
          cur.end = audioShotTimes[i];
          cur.count++;
        } else {
          clusters.push(cur);
          cur = { start: audioShotTimes[i], end: audioShotTimes[i], count: 1 };
        }
      }
      clusters.push(cur);
    }

    const multiShotClusters = clusters.filter((c) => c.count >= 2);
    const activeClusters = multiShotClusters.length > 0 ? multiShotClusters : clusters;

    const candidates = [];
    if (activeClusters.length > 0) {
      for (const cl of activeClusters) {
        const s = clamp(cl.start - 5.0, 0, Math.max(0, duration - 1));
        const e = clamp(cl.end + 2.0, s + 2.0, duration);
        if (candidates.length && s <= candidates[candidates.length - 1].end + 0.5) {
          candidates[candidates.length - 1].end = Math.min(duration, Math.max(candidates[candidates.length - 1].end, e));
          candidates[candidates.length - 1].count += cl.count;
          candidates[candidates.length - 1].label = `Fight (${candidates[candidates.length - 1].count} shots)`;
        } else {
          candidates.push({ start: s, end: e, count: cl.count, label: `Fight (${cl.count} shots)` });
        }
      }
    } else {
      return {
        windows: [{ start: 0, end: duration, label: "Entire Video (No Audio Shots)", povStatus: "YOU", povScore: 1, skipped: false }],
        skippedWindows: [],
        modeLabel: `Full Video @ ${scanFps} FPS`,
      };
    }

    const kept = [];
    const skipped = [];
    if (filterSpec && povRef && povRef.length) {
      const workW = 160;
      const workH = Math.max(72, Math.round((workW * state.videoSpecs.height) / Math.max(1, state.videoSpecs.width)));
      const c = document.createElement("canvas");
      c.width = workW;
      c.height = workH;
      const ctx = c.getContext("2d", { willReadFrequently: true });

      for (let k = 0; k < candidates.length; k++) {
        if (state.cancelRequested) break;
        const cand = candidates[k];
        const combatStart = Math.min(cand.end - 0.5, cand.start + 4.5);
        const t1 = clamp(combatStart + (cand.end - combatStart) * 0.25, cand.start, cand.end);
        const t2 = clamp(combatStart + (cand.end - combatStart) * 0.65, cand.start, cand.end);
        await seekTo(video, t1);
        ctx.drawImage(video, 0, 0, workW, workH);
        const r1 = classifyFramePov(extractPovSignatureFromRgba(ctx.getImageData(0, 0, workW, workH).data, workW, workH, ch, preset), povRef, preset);

        await seekTo(video, t2);
        ctx.drawImage(video, 0, 0, workW, workH);
        const r2 = classifyFramePov(extractPovSignatureFromRgba(ctx.getImageData(0, 0, workW, workH).data, workW, workH, ch, preset), povRef, preset);

        const avgScore = (r1.score + r2.score) * 0.5;
        const isAlive = r1.isYou || r2.isYou;
        cand.povScore = avgScore;
        cand.povStatus = isAlive ? "YOU" : r1.status;
        cand.povReason = isAlive ? (r1.isYou ? r1.reason : r2.reason) : r1.reason;

        if (isAlive) kept.push({ ...cand, skipped: false });
        else skipped.push({ ...cand, skipped: true });
      }
    } else {
      candidates.forEach((c) => kept.push({ ...c, povStatus: "YOU", povScore: 0.9, povReason: "Filter off", skipped: false }));
    }

    const finalWindows = kept.length > 0 ? kept : candidates.map((c) => ({ ...c, povStatus: "YOU", povScore: 0.5, povReason: "Fallback", skipped: false }));

    return {
      windows: finalWindows,
      skippedWindows: skipped,
      modeLabel: `All ${finalWindows.length} Alive Fights (-5s Pre-Roll @ ${scanFps} FPS)`,
    };
  }

  async function checkTurboEngine() {
    if (window.location.protocol === "file:") return;
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.ok) {
          state.turboAvailable = true;
          if (el.engineBadge) {
            el.engineBadge.textContent = "TURBO: FFMPEG + NUMPY";
            el.engineBadge.classList.add("turbo-on");
            el.engineBadge.title = `Hardware-accelerated FFmpeg + NumPy ${data.numpy || ""} 2D FFT optical flow`;
          }
        }
      }
    } catch {
      state.turboAvailable = false;
    }
  }

  async function ensureUploadedForTurbo(file) {
    const key = `${file.name}__${file.size}__${file.lastModified}`;
    if (state.uploadedCacheKey === key && state.uploadedFileId) {
      return state.uploadedFileId;
    }
    updateProgress(2, "Caching Clip to Local Turbo Engine...", `Streaming ${(file.size / (1024 * 1024)).toFixed(0)} MB over localhost (instant reuse on re-runs)...`);
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "X-File-Name": encodeURIComponent(file.name) },
      body: file,
    });
    if (!res.ok) throw new Error(`Local upload failed (${res.status})`);
    const data = await res.json();
    state.uploadedCacheKey = key;
    state.uploadedFileId = data.fileId;
    return data.fileId;
  }

  async function runTurboAnalysis(preset, scanMode, scanRateSetting, filterSpec, filterMusic, startPlayhead) {
    const fileId = await ensureUploadedForTurbo(state.file);
    const lockedPovTimes = state.povRefs.filter((r) => r.lockedManually && Number.isFinite(r.lockedAt)).map((r) => r.lockedAt);

    const startRes = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fileId,
        preset,
        scanMode,
        scanRate: scanRateSetting,
        filterSpec,
        filterMusic,
        rangeIn: state.rangeIn,
        rangeOut: state.rangeOut,
        currentTime: startPlayhead,
        lockedPovTimes,
      }),
    });
    if (!startRes.ok) throw new Error(`Turbo analyze start failed (${startRes.status})`);
    const { jobId } = await startRes.json();
    state.activeTurboJobId = jobId;

    while (true) {
      await new Promise((r) => setTimeout(r, 150));
      const stRes = await fetch(`/api/status/${jobId}`, { cache: "no-store" });
      if (!stRes.ok) throw new Error(`Status poll failed (${stRes.status})`);
      const st = await stRes.json();
      updateProgress(st.pct || 0, st.label || "Turbo analyzing...", st.detail || "");
      if (st.status === "done") {
        state.activeTurboJobId = null;
        return st.result;
      }
      if (st.status === "cancelled") {
        state.activeTurboJobId = null;
        return null;
      }
      if (st.status === "error") {
        state.activeTurboJobId = null;
        throw new Error(st.error || "Turbo engine error");
      }
    }
  }

  // Analyze clip at TRUE NATIVE FPS (uses Turbo FFmpeg+NumPy when server.py is running, else Browser CV!)
  async function analyzeClip() {
    const duration = Number.isFinite(el.video.duration) && el.video.duration > 0 ? el.video.duration : state.videoSpecs.duration;
    if (state.analyzing || !duration) return;
    state.analyzing = true;
    state.cancelRequested = false;
    state.excludedWindows = new Set();
    el.analyzeBtn.disabled = true;
    el.progressOverlay.classList.remove("hidden");
    el.video.pause();
    el.playPauseBtn.textContent = "Play";

    const preset = getPreset();
    const userFps = Number(el.fpsSelect.value) || 60;
    const scanRateSetting = el.scanRateSelect ? el.scanRateSelect.value : "native";
    const targetSampleFps = scanRateSetting === "30" ? Math.min(30, userFps) : userFps;
    const scanMode = el.scanModeSelect ? el.scanModeSelect.value : "auto";
    const filterSpec = el.toggleSpecFilter ? el.toggleSpecFilter.checked : true;
    const filterMusic = el.toggleMusicFilter ? el.toggleMusicFilter.checked : true;
    const startPlayhead = el.video.currentTime || 0;

    try {
      // TURBO FAST PATH: FFmpeg + NumPy 2D FFT Phase Correlation (30x-60x faster, ZERO precision loss!)
      if (state.turboAvailable && state.file && !state.isDemo) {
        const res = await runTurboAnalysis(preset, scanMode, scanRateSetting, filterSpec, filterMusic, startPlayhead);
        if (!res || !res.frames || !res.frames.length) return;

        state.videoSpecs = res.videoSpecs;
        state.crosshair = res.crosshair;
        if (el.fpsSelect && [30, 60, 120].includes(res.videoSpecs.detectedFps)) {
          el.fpsSelect.value = String(res.videoSpecs.detectedFps);
        }

        el.pfRes.textContent = `${res.videoSpecs.resLabel} (${res.videoSpecs.width}×${res.videoSpecs.height})`;
        el.pfRes.className = "pf-ok";
        el.pfResSub.textContent = `Aspect ${res.videoSpecs.aspect} • Scale norm ×${res.videoSpecs.normScaleTo1080.toFixed(2)} → 1080p`;

        el.pfCrosshair.textContent = `${res.crosshair.style} (${res.crosshair.offsetPxX >= 0 ? "+" : ""}${res.crosshair.offsetPxX}, ${res.crosshair.offsetPxY >= 0 ? "+" : ""}${res.crosshair.offsetPxY}px)`;
        el.pfCrosshair.className = res.crosshair.detected ? "pf-ok" : "pf-warn";
        el.pfCrosshairSub.textContent = `Conf ${Math.round(res.crosshair.confidence * 100)}% • Mask ${Math.round(res.crosshair.maskRadiusNorm * 1000) / 10}% • ${res.crosshair.colorHex}`;

        el.pfFps.textContent = `${res.videoSpecs.detectedFps} FPS ${res.videoSpecs.fpsLocked ? "LOCKED" : "DROPS DETECTED"}`;
        el.pfFps.className = res.videoSpecs.fpsLocked ? "pf-ok" : "pf-warn";
        el.pfFpsSub.textContent = `TURBO ${res.frames.length}f @ ${res.targetSampleFps} FPS in ${res.elapsedSec}s`;

        const alivePct = Math.round(((res.frames.length - res.specFramesRejected) / Math.max(1, res.frames.length)) * 100);
        el.pfPov.textContent = filterSpec
          ? `YOU: ${alivePct}% (${state.povRefs.some((r) => r.lockedManually) ? `LOCKED ${state.povRefs.length}` : "AUTO"})`
          : "Filter OFF";
        el.pfPov.className = filterSpec ? "pf-ok" : "pf-warn";
        el.pfPovSub.textContent = filterSpec
          ? `Kept ${res.plan.windows.length} fights • Skipped ${res.plan.skippedWindows.length} spec fights`
          : "All frames included";

        const telemetry = computeTelemetry(res.frames, res.shotTimes, res.dt, preset, res.plan);
        telemetry.workW = res.workW;
        telemetry.workH = res.workH;
        telemetry.allFrames = res.frames;
        telemetry.allAudioShots = res.shotTimes;
        telemetry.audioMeta = res.audioMeta;
        telemetry.specFramesRejected = res.specFramesRejected;
        state.telemetry = telemetry;

        renderWindowChips();
        recomputeScoresAndRender();
        await seekTo(el.video, res.plan.windows[0]?.start || 0);
        drawOverlay();
        drawTimeline();

        el.exportCardBtn.disabled = false;
        el.exportJsonBtn.disabled = false;
        if (el.saveSessionBtn) el.saveSessionBtn.disabled = false;
        return;
      }

      // BROWSER-ONLY FALLBACK PATH (when opened without server.py)
      updateProgress(3, "Step 1/5: Detecting Crosshair & Reticle Mask", "Scanning temporal variance around center frame...");
      const ch = await detectCrosshairPreflight(el.video, preset);
      state.crosshair = ch;

      el.pfCrosshair.textContent = `${ch.style} (${ch.offsetPxX >= 0 ? "+" : ""}${ch.offsetPxX}, ${ch.offsetPxY >= 0 ? "+" : ""}${ch.offsetPxY}px)`;
      el.pfCrosshair.className = ch.detected ? "pf-ok" : "pf-warn";
      el.pfCrosshairSub.textContent = `Conf ${Math.round(ch.confidence * 100)}% • Mask ${Math.round(ch.maskRadiusNorm * 1000) / 10}% • ${ch.colorHex}`;

      updateProgress(8, "Step 2/5: DSP Gunshot Isolation (Filtering Music & Beats)", "Running 1.8–9.2 kHz gun-crack bandpass & BPM beat rejection...");
      const audioData = await extractAudioShots(state.file, filterMusic);

      const workW = 224;
      const workH = Math.max(96, Math.round((workW * state.videoSpecs.height) / Math.max(1, state.videoSpecs.width)));
      const workCanvas = document.createElement("canvas");
      workCanvas.width = workW;
      workCanvas.height = workH;
      const wctx = workCanvas.getContext("2d", { willReadFrequently: true });

      if (filterSpec && !state.povRefs.length) {
        updateProgress(12, "Step 3/5: Building Alive-POV HUD & Character Fingerprint", "Sampling your HUD & crosshair to reject spectating...");
        const probeT = audioData.shotTimes.length ? clamp(audioData.shotTimes[0] - 0.5, 0.2, duration - 0.2) : duration * 0.15;
        await seekTo(el.video, probeT);
        wctx.drawImage(el.video, 0, 0, workW, workH);
        const autoRef = extractPovSignatureFromRgba(wctx.getImageData(0, 0, workW, workH).data, workW, workH, ch, preset);
        autoRef.lockedManually = false;
        autoRef.lockedAt = probeT;
        state.povRef = autoRef;
        state.povRefs = [autoRef];
      }

      const activePovRefs = state.povRefs.length ? state.povRefs : state.povRef ? [state.povRef] : [];

      updateProgress(16, "Step 3/5: Screening All Fights for Alive POV (-5s Pre-Roll)", "Cutting non-gunshot downtime & spectator rounds...");
      const plan = await buildScanWindows(
        el.video,
        duration,
        audioData.shotTimes,
        scanMode,
        startPlayhead,
        state.rangeIn,
        state.rangeOut,
        preset,
        ch,
        activePovRefs,
        filterSpec,
        targetSampleFps
      );
      if (state.cancelRequested) return;

      const dt = 1 / targetSampleFps;
      const sampleSchedule = [];
      plan.windows.forEach((win, wIdx) => {
        for (let t = win.start; t <= win.end - 0.002; t += dt) {
          sampleSchedule.push({ t, windowIdx: wIdx });
        }
      });

      const frames = [];
      let prevGray = null;
      let prevWinIdx = -1;
      let prevCenterLuma = null;
      let prevCenterRed = null;
      let duplicateFrames = 0;
      let movingPairs = 0;
      let specFramesRejected = 0;

      const degPerWorkPx = preset.fov / workW;
      const norm1080PxPerWorkPx = (1080 * (workW / workH)) / workW;

      const cxWork = Math.round(ch.cxNorm * workW);
      const cyWork = Math.round(ch.cyNorm * workH);
      const centerBoxR = Math.max(5, Math.round(ch.maskRadiusNorm * workW * 1.4));
      const loopStartMs = performance.now();

      for (let i = 0; i < sampleSchedule.length; i++) {
        if (state.cancelRequested) break;
        const { t, windowIdx } = sampleSchedule[i];
        const isWindowStart = windowIdx !== prevWinIdx;
        if (isWindowStart) {
          prevGray = null;
          prevCenterLuma = null;
          prevCenterRed = null;
          prevWinIdx = windowIdx;
        }

        await seekTo(el.video, t);
        wctx.drawImage(el.video, 0, 0, workW, workH);
        const rgba = wctx.getImageData(0, 0, workW, workH).data;

        let pov = { isYou: true, status: "YOU", reason: "Alive", score: 1 };
        if (filterSpec && activePovRefs.length) {
          if (isWindowStart || i % 3 === 0 || !frames.length || !frames[frames.length - 1].isYou) {
            const sig = extractPovSignatureFromRgba(rgba, workW, workH, ch, preset);
            pov = classifyFramePov(sig, activePovRefs, preset);
          } else {
            const prevF = frames[frames.length - 1];
            pov = { isYou: prevF.isYou, status: prevF.povStatus, reason: prevF.povReason, score: prevF.povScore };
          }
          if (!pov.isYou) specFramesRejected++;
        }

        const gray = new Uint8Array(workW * workH);
        for (let p = 0, g = 0; p < rgba.length; p += 4, g++) {
          gray[g] = (rgba[p] * 77 + rgba[p + 1] * 150 + rgba[p + 2] * 29) >> 8;
        }

        let cLuma = 0, cRedExcess = 0, cCount = 0;
        for (let y = Math.max(0, cyWork - centerBoxR); y <= Math.min(workH - 1, cyWork + centerBoxR); y++) {
          for (let x = Math.max(0, cxWork - centerBoxR); x <= Math.min(workW - 1, cxWork + centerBoxR); x++) {
            const p = (y * workW + x) * 4;
            const r = rgba[p], g = rgba[p + 1], b = rgba[p + 2];
            cLuma += 0.299 * r + 0.587 * g + 0.114 * b;
            cRedExcess += Math.max(0, r - (g + b) * 0.5);
            cCount++;
          }
        }
        cLuma /= Math.max(1, cCount);
        cRedExcess /= Math.max(1, cCount);

        let dx = 0, dy = 0, fgMotion = 0, meanDiff = 0;
        if (prevGray && pov.isYou) {
          let frameDiff = 0;
          for (let k = 0; k < gray.length; k += 10) {
            frameDiff += Math.abs(gray[k] - prevGray[k]);
          }
          const avgFrameDiff = frameDiff / (gray.length / 10);

          const flow = estimateCameraMotion(prevGray, gray, workW, workH, preset, ch);
          dx = flow.dx;
          dy = flow.dy;
          fgMotion = flow.fgMotion;
          meanDiff = flow.meanDiff;

          const prevSpd = frames.length && frames[frames.length - 1].windowIdx === windowIdx ? frames[frames.length - 1].speedDegSec : 0;
          if (prevSpd > 18 || Math.hypot(dx, dy) > 0.4) {
            movingPairs++;
            if (avgFrameDiff < 0.22) duplicateFrames++;
          }
        }

        const speedWork = Math.hypot(dx, dy);
        const speedDegSec = speedWork * degPerWorkPx * targetSampleFps;
        const speed1080PxSec = speedWork * norm1080PxPerWorkPx * targetSampleFps;
        const centerFlash = prevCenterLuma !== null ? Math.max(0, cLuma - prevCenterLuma) : 0;
        const hitColorSpike = prevCenterRed !== null ? Math.max(0, cRedExcess - prevCenterRed) : 0;

        frames.push({
          idx: i,
          windowIdx,
          isWindowStart: isWindowStart || !pov.isYou,
          isYou: pov.isYou,
          povStatus: pov.status,
          povReason: pov.reason,
          povScore: pov.score,
          t,
          dx,
          dy,
          vx: dx * norm1080PxPerWorkPx * targetSampleFps,
          vy: dy * norm1080PxPerWorkPx * targetSampleFps,
          speedDegSec,
          speed1080PxSec,
          fgMotion,
          meanDiff,
          centerFlash,
          hitColorSpike,
          isFlick: false,
          isTracking: false,
          isShot: false,
          isHitCue: false,
        });

        prevGray = pov.isYou ? gray : null;
        prevCenterLuma = pov.isYou ? cLuma : null;
        prevCenterRed = pov.isYou ? cRedExcess : null;

        if (i % 10 === 0 || i === sampleSchedule.length - 1) {
          const pct = 20 + Math.round(((i + 1) / Math.max(1, sampleSchedule.length)) * 75);
          const elapsedSec = Math.max(0.1, (performance.now() - loopStartMs) / 1000);
          const procFps = (i + 1) / elapsedSec;
          const etaSec = Math.max(0, Math.round((sampleSchedule.length - i - 1) / Math.max(1, procFps)));
          const etaStr = etaSec >= 60 ? `${Math.floor(etaSec / 60)}m ${etaSec % 60}s` : `${etaSec}s`;
          updateProgress(
            pct,
            `Step 4/5: ${plan.modeLabel} (${i + 1}/${sampleSchedule.length} frames)`,
            `Scanning @ ${targetSampleFps} FPS • ~${procFps.toFixed(0)} f/s • ETA ${etaStr} • Skipped ${plan.skippedWindows.length} spec fights`
          );
        }
      }

      if (!frames.length) return;

      const dupPct = movingPairs > 10 ? (duplicateFrames / movingPairs) * 100 : 0;
      const effectiveFps = dupPct > 42 ? Math.round(userFps * 0.5) : userFps;
      const fpsLocked = dupPct < 14;
      state.videoSpecs.detectedFps = effectiveFps;
      state.videoSpecs.duplicateFramePct = dupPct;
      state.videoSpecs.fpsLocked = fpsLocked;

      el.pfFps.textContent = `${effectiveFps} FPS ${fpsLocked ? "LOCKED" : "DROPS DETECTED"}`;
      el.pfFps.className = fpsLocked ? "pf-ok" : "pf-warn";
      el.pfFpsSub.textContent = `Scanned ${frames.length}f @ ${targetSampleFps} FPS • Motion dup ${dupPct.toFixed(1)}%`;

      const alivePct = Math.round(((frames.length - specFramesRejected) / Math.max(1, frames.length)) * 100);
      el.pfPov.textContent = filterSpec
        ? `YOU: ${alivePct}% (${state.povRefs.some((r) => r.lockedManually) ? `LOCKED ${state.povRefs.length}` : "AUTO"})`
        : "Filter OFF";
      el.pfPov.className = filterSpec ? "pf-ok" : "pf-warn";
      el.pfPovSub.textContent = filterSpec
        ? `Kept ${plan.windows.length} fights • Skipped ${plan.skippedWindows.length} spec fights`
        : "All frames included (enable Skip Spec/Dead)";

      updateProgress(96, "Step 5/5: Computing Mechanics & Forensic Telemetry", "Scoring every flick, settle, overshoot, recoil & human curve...");
      const telemetry = computeTelemetry(frames, audioData.shotTimes, dt, preset, plan);
      telemetry.workW = workW;
      telemetry.workH = workH;
      telemetry.allFrames = frames;
      telemetry.allAudioShots = audioData.shotTimes;
      telemetry.audioMeta = {
        musicDetected: audioData.musicDetected,
        musicRatioPct: audioData.musicRatioPct,
        bassRejected: audioData.bassRejected,
        beatsRejected: audioData.beatsRejected,
        filterMusic,
      };
      telemetry.specFramesRejected = specFramesRejected;
      state.telemetry = telemetry;

      renderWindowChips();
      recomputeScoresAndRender();
      await seekTo(el.video, plan.windows[0]?.start || 0);
      drawOverlay();
      drawTimeline();

      el.exportCardBtn.disabled = false;
      el.exportJsonBtn.disabled = false;
      if (el.saveSessionBtn) el.saveSessionBtn.disabled = false;
      updateProgress(100, state.cancelRequested ? "Partial Analysis Complete" : "Analysis Complete", "Telemetry ready.");
    } finally {
      state.analyzing = false;
      state.cancelRequested = false;
      el.analyzeBtn.disabled = false;
      setTimeout(() => el.progressOverlay.classList.add("hidden"), 250);
    }
  }

  function renderWindowChips() {
    if (!el.windowChips || !state.telemetry || !state.telemetry.plan) return;
    const { windows, skippedWindows } = state.telemetry.plan;
    const parts = [];

    windows.forEach((win, idx) => {
      const excluded = state.excludedWindows.has(idx);
      parts.push(`
        <div class="win-chip ${excluded ? "win-spec" : "win-you"}" data-jump="${win.start.toFixed(3)}">
          <span class="win-badge">${excluded ? "EXCLUDED" : "YOU"}</span>
          <span>${formatTime(win.start)}–${formatTime(win.end)}</span>
          <button class="win-toggle" type="button" data-toggle-win="${idx}" title="${excluded ? "Include this fight in stats" : "Exclude (e.g. if spectating)"}">${excluded ? "+" : "×"}</button>
        </div>
      `);
    });

    (skippedWindows || []).forEach((win) => {
      parts.push(`
        <div class="win-chip win-spec" data-jump="${win.start.toFixed(3)}" title="Auto-skipped: ${win.povReason || "Spectating/Dead"}">
          <span class="win-badge">SKIP ${win.povStatus || "SPEC"}</span>
          <span>${formatTime(win.start)}</span>
        </div>
      `);
    });

    el.windowChips.innerHTML = parts.join("");

    el.windowChips.querySelectorAll(".win-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        if (e.target && e.target.dataset && e.target.dataset.toggleWin !== undefined) return;
        el.video.currentTime = Number(chip.dataset.jump);
        el.video.pause();
        el.playPauseBtn.textContent = "Play";
        drawOverlay();
        drawTimeline();
      });
    });

    el.windowChips.querySelectorAll("[data-toggle-win]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = Number(btn.dataset.toggleWin);
        if (state.excludedWindows.has(idx)) state.excludedWindows.delete(idx);
        else state.excludedWindows.add(idx);

        // Re-score instantly using only non-excluded Alive-POV frames!
        const t = state.telemetry;
        const activeFrames = t.allFrames
          .filter((f) => f.isYou && !state.excludedWindows.has(f.windowIdx))
          .map((f) => ({ ...f, isFlick: false, isTracking: false, isShot: false, isHitCue: false }));
        const updated = computeTelemetry(activeFrames, t.allAudioShots, t.dt, getPreset(), t.plan);
        updated.workW = t.workW;
        updated.workH = t.workH;
        updated.allFrames = t.allFrames;
        updated.allAudioShots = t.allAudioShots;
        updated.audioMeta = t.audioMeta;
        updated.specFramesRejected = t.specFramesRejected;
        state.telemetry = updated;
        renderWindowChips();
        recomputeScoresAndRender();
      });
    });
  }

  function updateProgress(pct, label, detail) {
    el.progressPct.textContent = `${pct}%`;
    el.progressBar.style.width = `${pct}%`;
    el.progressLabel.textContent = label;
    if (detail) el.progressDetail.textContent = detail;
  }

  // =========================================================================
  // SIGNAL PROCESSING: EXTRACT METRICS FROM FRAME TELEMETRY
  // =========================================================================
  function computeTelemetry(frames, audioShotTimes, dt, preset, plan) {
    const n = frames.length;
    const speeds = frames.map((f) => f.speedDegSec);
    const nonZeroSpeeds = speeds.filter((s) => s > 5);
    const medSpeed = nonZeroSpeeds.length ? median(nonZeroSpeeds) : 0;
    const flickThresh = Math.max(105, medSpeed * 2.15);
    const trackMin = 12;
    const trackMax = flickThresh * 0.85;

    // Helper: map any timestamp to nearest sampled frame inside scanned windows
    function findNearestFrameIdx(ts) {
      let best = -1, bestDist = Infinity;
      for (let k = 0; k < n; k++) {
        const d = Math.abs(frames[k].t - ts);
        if (d < bestDist) {
          bestDist = d;
          best = k;
        }
      }
      return bestDist <= dt * 2.5 ? best : -1;
    }

    // 1. Mark shots inside scanned windows
    const visualShotTimes = [];
    const flashMed = median(frames.map((f) => f.centerFlash));
    const flashThresh = Math.max(9.5, flashMed * 3.0);

    for (let i = 1; i < n; i++) {
      const f = frames[i];
      if (f.isWindowStart) continue;
      const recoilKick = f.dy < -1.8 && f.centerFlash > flashThresh * 0.65;
      if (f.centerFlash > flashThresh || recoilKick) {
        if (!visualShotTimes.length || f.t - visualShotTimes[visualShotTimes.length - 1] > 0.11) {
          visualShotTimes.push(f.t);
        }
      }
      if (f.hitColorSpike > 7.0 || (f.centerFlash > flashThresh * 1.15 && f.speedDegSec < flickThresh)) {
        f.isHitCue = true;
      }
    }

    const inWindowAudioShots = audioShotTimes.filter((st) => findNearestFrameIdx(st) !== -1);
    const combinedShots = inWindowAudioShots.length > 0 ? inWindowAudioShots.slice() : visualShotTimes.slice();
    if (inWindowAudioShots.length > 0) {
      for (const vt of visualShotTimes) {
        if (!combinedShots.some((at) => Math.abs(at - vt) < 0.09)) {
          combinedShots.push(vt);
        }
      }
      combinedShots.sort((a, b) => a - b);
    }

    for (const st of combinedShots) {
      const idx = findNearestFrameIdx(st);
      if (idx !== -1) frames[idx].isShot = true;
    }

    // 2. Segment Flicks (respecting window boundaries & filtering 1-frame camera cuts / body-swaps!)
    const flicks = [];
    let i = 0;
    while (i < n) {
      if (!frames[i].isWindowStart && frames[i].speedDegSec >= flickThresh) {
        const winId = frames[i].windowIdx;
        const start = i > 0 && frames[i - 1].windowIdx === winId ? i - 1 : i;
        let peakIdx = i;
        let end = i;
        while (end < n && frames[end].windowIdx === winId && frames[end].speedDegSec >= flickThresh * 0.5) {
          if (frames[end].speedDegSec > frames[peakIdx].speedDegSec) peakIdx = end;
          end++;
        }
        const peakSpd = frames[peakIdx].speedDegSec;
        const spanFrames = end - i;
        // Reject impossible 1-frame camera cuts / Spectre Duality body-swap teleports
        if (peakSpd > 680 || (spanFrames <= 1 && peakSpd > 500)) {
          for (let k = start; k < end; k++) frames[k].isCut = true;
          i = end + 1;
          continue;
        }
        const netDx = frames.slice(start, end).reduce((a, f) => a + f.dx, 0);
        const netDy = frames.slice(start, end).reduce((a, f) => a + f.dy, 0);
        const flickDeg = Math.hypot(netDx, netDy) * (preset.fov / 224);

        let settleIdx = peakIdx;
        const maxSettleIdx = Math.min(n - 1, peakIdx + Math.ceil(0.35 / dt));
        while (settleIdx < maxSettleIdx && frames[settleIdx].windowIdx === winId && frames[settleIdx].speedDegSec > 38) {
          settleIdx++;
        }
        const settleMs = Math.round((settleIdx - peakIdx) * dt * 1000);

        // Overflick (reversed direction after stop) vs Underflick (secondary push in SAME direction after pausing short!)
        let overshot = false;
        let underflicked = false;
        const revEnd = Math.min(n, end + Math.ceil(0.24 / dt));
        let pausedAfter = false;
        for (let r = end; r < revEnd && frames[r].windowIdx === winId; r++) {
          const dot = frames[r].dx * netDx + frames[r].dy * netDy;
          if (frames[r].speedDegSec < 32) pausedAfter = true;
          if (dot < -1.8 && frames[r].speedDegSec > 26) {
            overshot = true;
            break;
          }
          if (pausedAfter && dot > 1.8 && frames[r].speedDegSec > 24 && frames[r].speedDegSec < flickThresh) {
            underflicked = true;
          }
        }
        if (overshot) underflicked = false;

        const rampFrames = peakIdx - start;
        const decelFrames = Math.max(1, end - peakIdx);
        const hasSmoothRamp = rampFrames >= 1 && decelFrames >= 1;

        for (let k = start; k < end; k++) frames[k].isFlick = true;

        flicks.push({
          tStart: frames[start].t,
          tPeak: frames[peakIdx].t,
          tEnd: frames[Math.max(start, end - 1)].t,
          peakDegSec: frames[peakIdx].speedDegSec,
          peakPxSec: frames[peakIdx].speed1080PxSec,
          netDx,
          netDy,
          flickDeg: Number(flickDeg.toFixed(2)),
          settleMs: clamp(settleMs, 25, 350),
          overshot,
          underflicked,
          hasSmoothRamp,
        });
        i = end + 1;
      } else {
        i++;
      }
    }

    // 3. Tracking Smoothness & Crosshair Discipline (calibrated, ignoring camera cuts)
    const jerks = [];
    const vertRatios = [];
    for (let k = 2; k < n; k++) {
      const f = frames[k];
      if (f.isWindowStart || f.isCut || frames[k - 1].isWindowStart || frames[k - 1].isCut || frames[k - 2].windowIdx !== f.windowIdx) continue;
      if (!f.isFlick && f.speedDegSec >= trackMin && f.speedDegSec <= trackMax) {
        f.isTracking = true;
        const dv1 = frames[k - 1].speedDegSec - frames[k - 2].speedDegSec;
        const dv2 = f.speedDegSec - frames[k - 1].speedDegSec;
        const jerk = Math.abs(dv2 - dv1) / Math.max(32, f.speedDegSec);
        jerks.push(jerk);
      }
      if (f.speedDegSec > 12) {
        const horiz = Math.abs(f.dx);
        const vert = Math.abs(f.dy);
        vertRatios.push(horiz / (horiz + vert + 0.001));
      }
    }

    jerks.sort((a, b) => a - b);
    const trimmedJerks = jerks.length > 10 ? jerks.slice(0, Math.floor(jerks.length * 0.95)) : jerks;
    const avgJerk = trimmedJerks.length ? mean(trimmedJerks) : 0.45;
    const smoothnessScore = clamp(Math.round(100 - avgJerk * 30), 25, 96);
    const horizMean = vertRatios.length ? mean(vertRatios) : 0.65;
    // Calibrated head-plane discipline scale (0.55 -> 48, 0.78 -> 75, 0.92 -> 92) instead of pinning everyone to 96-99
    const disciplineScore = clamp(Math.round(48 + (horizMean - 0.55) * 118), 30, 96);

    // 4. Auto Reaction Time Estimation (only count fresh engagement openings, NOT mid-spray shots!)
    const fgValues = frames.map((f) => f.fgMotion);
    const fgThresh = Math.max(1.0, median(fgValues) * 2.1);
    const reactionSamples = [];
    const quietBeforeFrames = Math.max(2, Math.round(0.32 / dt));
    for (let k = quietBeforeFrames; k < n; k++) {
      if (frames[k].isWindowStart || frames[k].isCut) continue;
      if (frames[k].fgMotion > fgThresh && frames[k - 1].fgMotion <= fgThresh) {
        const winId = frames[k].windowIdx;
        let alreadyEngaged = false;
        for (let b = Math.max(0, k - quietBeforeFrames); b < k; b++) {
          if (frames[b].windowIdx === winId && (frames[b].isShot || frames[b].isFlick)) {
            alreadyEngaged = true;
            break;
          }
        }
        if (alreadyEngaged) continue;
        const tOnset = frames[k].t;
        const maxLook = Math.min(n - 1, k + Math.ceil(0.55 / dt));
        for (let m = k + Math.max(1, Math.floor(0.13 / dt)); m <= maxLook && frames[m].windowIdx === winId; m++) {
          if (frames[m].isFlick || frames[m].isShot) {
            reactionSamples.push((frames[m].t - tOnset) * 1000);
            break;
          }
        }
      }
    }
    const autoReactionMs = reactionSamples.length
      ? Math.round(clamp(median(reactionSamples), 145, 440))
      : null;

    // 5. Realistic CV Shot Quality Estimator (dead-still angle holds COUNT as settled!)
    let hitQualitySum = 0;
    for (const st of combinedShots) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      let settled = false;
      let hitCue = false;
      let activeTarget = false;
      for (let w = Math.max(0, idx - 2); w <= Math.min(n - 1, idx + 2); w++) {
        if (frames[w].windowIdx !== winId || frames[w].isCut) continue;
        if (frames[w].speedDegSec < flickThresh * 0.72) settled = true;
        if (frames[w].isHitCue) hitCue = true;
        if (frames[w].fgMotion > 0.45) activeTarget = true;
      }
      if (settled && hitCue && activeTarget) hitQualitySum += 0.94;
      else if (settled && (hitCue || activeTarget)) hitQualitySum += 0.80;
      else if (settled) hitQualitySum += 0.66;
      else hitQualitySum += 0.30;
    }
    const estAccuracyPct = combinedShots.length > 0
      ? clamp(Math.round((hitQualitySum / combinedShots.length) * 100), 22, 92)
      : clamp(Math.round(smoothnessScore * 0.55 + disciplineScore * 0.25), 35, 84);

    // 6. Recoil Control Score (post-shot vertical stability inside scanned windows)
    const recoilDrifts = [];
    for (const st of combinedShots) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      const end = Math.min(n - 1, idx + Math.ceil(0.25 / dt));
      let upDrift = 0;
      let cnt = 0;
      for (let w = idx; w <= end && frames[w].windowIdx === winId; w++) {
        upDrift += Math.abs(frames[w].dy);
        cnt++;
      }
      if (cnt) recoilDrifts.push(upDrift / cnt);
    }
    const avgRecoilDrift = recoilDrifts.length ? mean(recoilDrifts) : 1.3;
    const recoilScore = clamp(Math.round(100 - avgRecoilDrift * 16), 30, 98);

    // 7. Target Switching & Honest Flick Metrics (rate-based so long clips NEVER auto-pin to 99!)
    let rapidSwitches = 0;
    for (let f = 1; f < flicks.length; f++) {
      if (flicks[f].tStart - flicks[f - 1].tPeak < 0.95) rapidSwitches++;
    }
    const avgSettleMs = flicks.length ? Math.round(mean(flicks.map((f) => f.settleMs))) : null;
    const overshootPct = flicks.length ? Math.round((flicks.filter((f) => f.overshot).length / flicks.length) * 100) : null;
    const flickSpeedsSorted = flicks.map((f) => f.peakDegSec).sort((a, b) => a - b);
    const typicalFlickDegSec = flickSpeedsSorted.length
      ? Math.round(flickSpeedsSorted[Math.min(flickSpeedsSorted.length - 1, Math.floor(flickSpeedsSorted.length * 0.75))])
      : 0;
    const peakFlickDegSec = flicks.length ? Math.round(Math.max(...flicks.map((f) => f.peakDegSec))) : Math.round(Math.max(...speeds.filter((s) => s <= 680), 0));
    const peakFlickPxSec = flicks.length ? Math.round(Math.max(...flicks.map((f) => f.peakPxSec))) : Math.round(Math.max(...frames.filter((f) => !f.isCut).map((f) => f.speed1080PxSec), 0));
    const rapidRate = flicks.length > 1 ? rapidSwitches / (flicks.length - 1) : 0;
    const cleanFlickRate = flicks.length ? 1 - overshootPct / 100 : 0.6;
    const switchScore = flicks.length
      ? clamp(Math.round(40 + rapidRate * 26 + cleanFlickRate * 22 + clamp((150 - avgSettleMs) * 0.14, -12, 14)), 30, 95)
      : clamp(Math.round(smoothnessScore * 0.7), 35, 78);

    const smoothRatio = flicks.length ? flicks.filter((f) => f.hasSmoothRamp).length / flicks.length : 0.85;
    const microJitterStd = stdev(speeds.filter((s) => s > 4 && s < 75));
    const hasHumanFloor = microJitterStd > 2.0;
    const humanCurveScore = clamp(
      Math.round(smoothRatio * 76 + (hasHumanFloor ? 18 : 6) + (overshootPct !== null && overshootPct > 0 && overshootPct < 45 ? 4 : 0)),
      40,
      99
    );

    // =========================================================================
    // 16-POINT PRO AIM DIAGNOSTICS CALCULATOR
    // =========================================================================
    const degPerPxApprox = preset.fov / 224;

    // 1. Flicking & Target Switching
    const transferGaps = [];
    for (let f = 1; f < flicks.length; f++) {
      const gapMs = (flicks[f].tStart - flicks[f - 1].tPeak) * 1000;
      if (gapMs > 40 && gapMs < 1400) transferGaps.push(gapMs);
    }
    const avgFlickDeg = flicks.length ? Number(mean(flicks.map((f) => f.flickDeg)).toFixed(1)) : null;
    const avgTransferMs = transferGaps.length ? Math.round(mean(transferGaps)) : null;

    // 2. Smooth vs Reactive Tracking Split
    let smoothTrackFrames = 0;
    let reactiveTrackFrames = 0;
    const reactiveJerks = [];
    for (let k = 2; k < n; k++) {
      const f = frames[k];
      if (!f.isTracking || f.windowIdx !== frames[k - 1].windowIdx) continue;
      const flipped = (f.dx * frames[k - 1].dx < -0.15) || (Math.abs(f.dx - frames[k - 1].dx) > 1.4);
      if (flipped) {
        reactiveTrackFrames++;
        reactiveJerks.push(Math.abs(f.speedDegSec - frames[k - 1].speedDegSec) / Math.max(15, f.speedDegSec));
      } else {
        smoothTrackFrames++;
      }
    }
    const reactiveScore = reactiveJerks.length ? clamp(Math.round(100 - mean(reactiveJerks) * 38), 30, 98) : smoothnessScore;

    // 3. Micro-Adjustments (< 3.5 deg fine tuning in the 250ms before shots or after flicks)
    const microDrifts = [];
    const burstStarts = [];
    for (let s = 0; s < combinedShots.length; s++) {
      if (s === 0 || combinedShots[s] - combinedShots[s - 1] > 0.35) {
        burstStarts.push(combinedShots[s]);
      }
    }
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      const lookBack = Math.max(0, idx - Math.ceil(0.25 / dt));
      let sumDeg = 0;
      let validSteps = 0;
      for (let k = lookBack; k <= idx; k++) {
        if (frames[k].windowIdx !== winId || frames[k].isFlick) continue;
        sumDeg += Math.hypot(frames[k].dx, frames[k].dy) * degPerPxApprox;
        validSteps++;
      }
      if (validSteps >= 2 && sumDeg >= 0.25 && sumDeg <= 4.5) microDrifts.push(sumDeg);
    }
    const avgMicroDeg = microDrifts.length ? Number(mean(microDrifts).toFixed(2)) : null;
    const microScore = avgMicroDeg !== null ? clamp(Math.round(100 - Math.abs(avgMicroDeg - 1.1) * 18), 35, 98) : null;

    // 4. Click Timing (firing on settled minimum velocity vs firing early mid-flick or late)
    let ctSync = 0, ctEarly = 0, ctLate = 0;
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      const spdAtShot = frames[idx].speedDegSec;
      let minSpd = spdAtShot;
      let minIdx = idx;
      const rad = Math.ceil(0.11 / dt);
      for (let k = Math.max(0, idx - rad); k <= Math.min(n - 1, idx + rad); k++) {
        if (frames[k].windowIdx !== winId) continue;
        if (frames[k].speedDegSec < minSpd) {
          minSpd = frames[k].speedDegSec;
          minIdx = k;
        }
      }
      if (spdAtShot <= Math.max(38, minSpd * 1.45)) ctSync++;
      else if (minIdx > idx) ctEarly++;
      else ctLate++;
    }
    const ctTotal = ctSync + ctEarly + ctLate;
    const clickTimingPct = ctTotal > 0 ? Math.round((ctSync / ctTotal) * 100) : null;

    // 5. Overflick vs Underflick vs Clean Stop
    const underCount = flicks.filter((f) => f.underflicked).length;
    const overCount = flicks.filter((f) => f.overshot).length;
    const cleanCount = Math.max(0, flicks.length - overCount - underCount);
    const cleanFlickPct = flicks.length ? Math.round((cleanCount / flicks.length) * 100) : null;
    const underflickPct = flicks.length ? Math.round((underCount / flicks.length) * 100) : null;

    // 6. Directional Bias (Left vs Right, Up vs Down)
    const leftFlicks = flicks.filter((f) => f.netDx < -0.5);
    const rightFlicks = flicks.filter((f) => f.netDx > 0.5);
    const leftSpd = leftFlicks.length ? Math.round(mean(leftFlicks.map((f) => f.peakDegSec))) : null;
    const rightSpd = rightFlicks.length ? Math.round(mean(rightFlicks.map((f) => f.peakDegSec))) : null;
    const leftClean = leftFlicks.length ? Math.round((leftFlicks.filter((f) => !f.overshot && !f.underflicked).length / leftFlicks.length) * 100) : null;
    const rightClean = rightFlicks.length ? Math.round((rightFlicks.filter((f) => !f.overshot && !f.underflicked).length / rightFlicks.length) * 100) : null;
    let dirBiasLabel = "Balanced";
    if (leftSpd && rightSpd) {
      const diffPct = Math.round(((leftSpd - rightSpd) / Math.max(1, (leftSpd + rightSpd) * 0.5)) * 100);
      if (diffPct > 12) dirBiasLabel = `Left-Faster (+${diffPct}%)`;
      else if (diffPct < -12) dirBiasLabel = `Right-Faster (+${Math.abs(diffPct)}%)`;
      else dirBiasLabel = "Balanced L/R";
    } else if (flicks.length) {
      dirBiasLabel = leftSpd ? "Left-Only Sample" : "Right-Only Sample";
    }

    // 7. Recoil & Spray Patterns (vertical climb vs horizontal sway during >=3-shot sprays)
    const sprays = [];
    let curSpray = [];
    for (const st of combinedShots) {
      if (!curSpray.length || st - curSpray[curSpray.length - 1] <= 0.24) {
        curSpray.push(st);
      } else {
        if (curSpray.length >= 3) sprays.push(curSpray);
        curSpray = [st];
      }
    }
    if (curSpray.length >= 3) sprays.push(curSpray);

    const sprayVertClimbs = [];
    const sprayHorizSways = [];
    for (const sp of sprays) {
      const i0 = findNearestFrameIdx(sp[0]);
      const i1 = findNearestFrameIdx(sp[sp.length - 1]);
      if (i0 === -1 || i1 === -1 || i1 <= i0) continue;
      let vSum = 0, hSum = 0, cnt = 0;
      for (let k = i0; k <= i1; k++) {
        vSum += Math.abs(frames[k].dy) * degPerPxApprox;
        hSum += Math.abs(frames[k].dx) * degPerPxApprox;
        cnt++;
      }
      if (cnt) {
        sprayVertClimbs.push(vSum);
        sprayHorizSways.push(hSum);
      }
    }
    const avgSprayVertDeg = sprayVertClimbs.length ? Number(mean(sprayVertClimbs).toFixed(1)) : null;
    const avgSprayHorizDeg = sprayHorizSways.length ? Number(mean(sprayHorizSways).toFixed(1)) : null;

    // 9. Crosshair Placement (avg initial snap distance before opening burst)
    const preAimSnaps = [];
    for (const st of burstStarts) {
      const nearestFlick = flicks.find((fl) => st - fl.tStart >= 0 && st - fl.tStart <= 0.65);
      if (nearestFlick) preAimSnaps.push(nearestFlick.flickDeg);
    }
    const avgPreAimSnapDeg = preAimSnaps.length ? Number(mean(preAimSnaps).toFixed(1)) : avgFlickDeg;

    // 10. Time to Damage (TTD ms: visual onset or flick initiation -> first shot of burst)
    const ttdSamples = [];
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      const back = Math.max(0, idx - Math.ceil(0.75 / dt));
      let onsetT = null;
      for (let k = back; k < idx; k++) {
        if (frames[k].windowIdx !== winId) continue;
        if (frames[k].fgMotion > fgThresh || frames[k].isFlick) {
          onsetT = frames[k].t;
          break;
        }
      }
      if (onsetT !== null) {
        const ttdMs = (st - onsetT) * 1000;
        if (ttdMs >= 90 && ttdMs <= 750) ttdSamples.push(ttdMs);
      }
    }
    const autoTtdMs = ttdSamples.length ? Math.round(median(ttdSamples)) : null;

    // 11. Counter-Strafing & Movement Accuracy (game-aware!)
    const csRelevant = Boolean(preset.counterStrafeRelevant);
    let deadStopShots = 0;
    let moveEvalShots = 0;
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const moveE = frames[idx].moveEnergy;
      if (typeof moveE === "number") {
        moveEvalShots++;
        if (moveE < 3.4 && frames[idx].speedDegSec < 70) deadStopShots++;
      } else {
        // Browser fallback proxy: settled camera velocity at opening shot
        moveEvalShots++;
        if (frames[idx].speedDegSec < 50) deadStopShots++;
      }
    }
    const counterStrafePct = moveEvalShots > 0 ? Math.round((deadStopShots / moveEvalShots) * 100) : null;

    // 12. First-Bullet Accuracy (opening burst shot discipline)
    let fbGood = 0;
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const settled = frames[idx].speedDegSec < flickThresh * 0.65;
      const hitCue = frames[idx].isHitCue || (idx + 1 < n && frames[idx + 1].isHitCue);
      if (settled && hitCue) fbGood += 1;
      else if (settled) fbGood += 0.68;
      else fbGood += 0.25;
    }
    const firstBulletPct = burstStarts.length > 0 ? clamp(Math.round((fbGood / burstStarts.length) * 100), 20, 94) : null;

    // 13 & 14. Hip-Fire vs ADS Judgment + Target → Full ADS → On-Target Landing Accuracy % & Speed
    // Pinpoints the exact frame full ADS zoom finishes (adsEndIdx), then measures net angular landing error
    // until Shot 1 plus Target-On-Screen → ADS → On-Target speed in ms.
    let adsEngagements = 0;
    let hipEngagements = 0;
    const postAdsLandingErrDeg = [];
    const targetToAdsSamples = [];
    const adsToLockSamples = [];
    const totalAdsAcquireSamples = [];
    for (const st of burstStarts) {
      const idx = findNearestFrameIdx(st);
      if (idx === -1) continue;
      const winId = frames[idx].windowIdx;
      const lookBack = Math.max(0, idx - Math.ceil(0.95 / dt));
      let adsStartIdx = -1;
      let maxZoom = 0;
      for (let k = lookBack; k < idx; k++) {
        if (frames[k].windowIdx !== winId || frames[k].isCut) continue;
        const zd = (frames[k].zoomDelta || 0) + (k + 1 < idx && frames[k + 1].windowIdx === winId ? Math.max(0, frames[k + 1].zoomDelta || 0) * 0.6 : 0);
        if (zd > 0.16 && zd > maxZoom) {
          maxZoom = zd;
          adsStartIdx = k;
        }
      }
      if (adsStartIdx !== -1) {
        adsEngagements++;
        // Walk forward from ADS pulse until zoom expansion finishes (full ADS complete!)
        let adsEndIdx = adsStartIdx;
        const maxAdsDur = Math.min(idx, adsStartIdx + Math.max(2, Math.round(0.22 / dt)));
        while (adsEndIdx < maxAdsDur && frames[adsEndIdx].windowIdx === winId && (frames[adsEndIdx].zoomDelta || 0) > 0.08) {
          adsEndIdx++;
        }
        // Net angular landing error AFTER full ADS completes until Shot 1 (0° = landed dead on target!)
        let sumDx = 0;
        let sumDy = 0;
        for (let k = adsEndIdx; k <= idx; k++) {
          if (frames[k].windowIdx !== winId || frames[k].isCut) continue;
          sumDx += frames[k].dx;
          sumDy += frames[k].dy;
        }
        const netErrDeg = Math.hypot(sumDx, sumDy) * degPerPxApprox;
        postAdsLandingErrDeg.push(netErrDeg);

        const adsLockMs = Math.max(0, (frames[idx].t - frames[adsEndIdx].t) * 1000);
        adsToLockSamples.push(adsLockMs);

        // Find target-on-screen foreground onset within 0.65s before ADS start
        const onsetBack = Math.max(0, adsStartIdx - Math.ceil(0.65 / dt));
        let onsetIdx = -1;
        for (let k = adsStartIdx - 1; k >= onsetBack; k--) {
          if (frames[k].windowIdx !== winId) break;
          if (frames[k].fgMotion > fgThresh && (k === 0 || frames[k - 1].fgMotion <= fgThresh)) {
            onsetIdx = k;
            break;
          }
        }
        if (onsetIdx !== -1) {
          const t2a = (frames[adsStartIdx].t - frames[onsetIdx].t) * 1000;
          const tot = (frames[idx].t - frames[onsetIdx].t) * 1000;
          if (t2a >= 80 && t2a <= 650) targetToAdsSamples.push(t2a);
          if (tot >= 120 && tot <= 1100) totalAdsAcquireSamples.push(tot);
        }
      } else {
        hipEngagements++;
      }
    }
    const totalEng = adsEngagements + hipEngagements;
    const adsPct = totalEng > 0 ? Math.round((adsEngagements / totalEng) * 100) : null;
    const hipPct = totalEng > 0 ? 100 - adsPct : null;
    const avgPostAdsDeg = postAdsLandingErrDeg.length ? Number(mean(postAdsLandingErrDeg).toFixed(2)) : null;
    const adsCenterAccPct = avgPostAdsDeg !== null ? clamp(Math.round(100 - avgPostAdsDeg * 14), 20, 99) : null;
    const targetToAdsMs = targetToAdsSamples.length ? Math.round(median(targetToAdsSamples)) : null;
    const adsToTargetMs = adsToLockSamples.length ? Math.round(median(adsToLockSamples)) : null;
    const totalAdsAcquireMs = totalAdsAcquireSamples.length
      ? Math.round(median(totalAdsAcquireSamples))
      : (targetToAdsMs !== null && adsToTargetMs !== null ? targetToAdsMs + adsToTargetMs : adsToTargetMs);

    // 15. Sensitivity Fit Diagnosis (from Overflick vs Underflick + Micro-Jitter)
    let sensDiagnosis = "Balanced / Dialed In";
    if (overshootPct !== null && underflickPct !== null) {
      if (overshootPct >= underflickPct + 16 || (overshootPct >= 35 && microJitterStd > 14)) {
        sensDiagnosis = "Slightly Fast (Over-snapping)";
      } else if (underflickPct >= overshootPct + 16) {
        sensDiagnosis = "Slightly Slow (Under-flicking)";
      }
    } else if (microJitterStd > 16) {
      sensDiagnosis = "High Micro-Jitter (Check Sens)";
    }

    // 16. Tension & Fatigue Management (Early vs Late half smoothness + Spray grip tremor)
    const midIdx = Math.floor(n / 2);
    const earlyJerks = [];
    const lateJerks = [];
    const sprayJitter = [];
    for (let k = 2; k < n; k++) {
      const f = frames[k];
      if (!f.isTracking || f.windowIdx !== frames[k - 1].windowIdx) continue;
      const j = Math.abs((f.speedDegSec - frames[k - 1].speedDegSec) - (frames[k - 1].speedDegSec - frames[k - 2].speedDegSec)) / Math.max(15, f.speedDegSec);
      if (k < midIdx) earlyJerks.push(j);
      else lateJerks.push(j);
      if (f.isShot || frames[k - 1].isShot) sprayJitter.push(j);
    }
    const earlySmooth = earlyJerks.length ? clamp(Math.round(100 - mean(earlyJerks) * 42), 25, 99) : smoothnessScore;
    const lateSmooth = lateJerks.length ? clamp(Math.round(100 - mean(lateJerks) * 42), 25, 99) : smoothnessScore;
    const fatigueDelta = lateSmooth - earlySmooth;
    const tensionRatio = sprayJitter.length && jerks.length ? mean(sprayJitter) / Math.max(0.1, mean(jerks)) : 1.0;
    const tensionLabel = tensionRatio > 1.35 ? "High Grip Tension" : fatigueDelta <= -10 ? "Late-Match Fatigue" : "Calm & Consistent";

    const pro16 = {
      flickSwitch: { count: flicks.length, peakDegSec: peakFlickDegSec, avgFlickDeg, rapidSwitches, avgTransferMs },
      tracking: { smoothScore: smoothnessScore, reactiveScore, smoothFrames: smoothTrackFrames, reactiveFrames: reactiveTrackFrames },
      microAdj: { score: microScore, avgDeg: avgMicroDeg, count: microDrifts.length },
      clickTiming: { pct: clickTimingPct, sync: ctSync, early: ctEarly, late: ctLate },
      overUnder: { cleanPct: cleanFlickPct, overPct: overshootPct, underPct: underflickPct },
      dirBias: { label: dirBiasLabel, leftSpd, rightSpd, leftClean, rightClean },
      recoilSpray: { score: recoilScore, sprayCount: sprays.length, avgVertDeg: avgSprayVertDeg, avgHorizDeg: avgSprayHorizDeg },
      reactionRead: { autoMs: autoReactionMs, sampleCount: reactionSamples.length },
      crosshairPlace: { score: disciplineScore, avgPreAimSnapDeg },
      ttd: { autoMs: autoTtdMs, sampleCount: ttdSamples.length },
      counterStrafe: { relevant: csRelevant, pct: counterStrafePct, samples: moveEvalShots },
      firstBullet: { pct: firstBulletPct, burstCount: burstStarts.length },
      hipFire: { adsPct, hipPct, adsCount: adsEngagements, hipCount: hipEngagements },
      adsCenter: {
        pct: adsCenterAccPct,
        avgPostAdsDeg,
        targetToAdsMs,
        adsToTargetMs,
        totalAdsAcquireMs,
        count: postAdsLandingErrDeg.length,
      },
      sensFit: { diagnosis: sensDiagnosis, microJitterStd: Number(microJitterStd.toFixed(1)) },
      tensionFatigue: { label: tensionLabel, earlySmooth, lateSmooth, fatigueDelta, tensionRatio: Number(tensionRatio.toFixed(2)) },
    };

    // =========================================================================
    // ROGERS ET AL. (2024) 4-DOMAIN PROFICIENCY & CROSS-FIGHT 95% CI RELIABILITY
    // Citation: Front. Sports Act. Living 6:1309991 (DOI: 10.3389/fspor.2024.1309991)
    // =========================================================================
    const microFlicks = flicks.filter((f) => f.flickDeg < 5.0);
    const macroFlicks = flicks.filter((f) => f.flickDeg >= 5.0);

    const microCleanPct = microFlicks.length
      ? Math.round((microFlicks.filter((f) => !f.overshot && !f.underflicked).length / microFlicks.length) * 100)
      : null;
    const microDomainScore = microScore !== null && microCleanPct !== null
      ? Math.round(microScore * 0.55 + microCleanPct * 0.45)
      : (microScore ?? microCleanPct);

    const macroCleanPct = macroFlicks.length
      ? Math.round((macroFlicks.filter((f) => !f.overshot && !f.underflicked).length / macroFlicks.length) * 100)
      : null;
    const macroAvgSettle = macroFlicks.length ? Math.round(mean(macroFlicks.map((f) => f.settleMs))) : null;
    const macroDomainScore = macroFlicks.length
      ? clamp(Math.round(52 + (Math.max(...macroFlicks.map((f) => f.peakDegSec)) / 360) * 26 + (120 - macroAvgSettle) * 0.16 + (macroCleanPct - 50) * 0.2), 25, 99)
      : null;

    const trackDomainScore = Math.round(smoothnessScore * 0.6 + reactiveScore * 0.4);
    const peekDomainScore = Math.round(
      disciplineScore * 0.40 +
      (clickTimingPct ?? 70) * 0.35 +
      (counterStrafePct ?? disciplineScore) * 0.25
    );

    const byWindow = new Map();
    for (let k = 0; k < n; k++) {
      const f = frames[k];
      if (f.isYou === false) continue;
      if (!byWindow.has(f.windowIdx)) byWindow.set(f.windowIdx, []);
      byWindow.get(f.windowIdx).push(f);
    }

    const perFightScores = [];
    for (const [wIdx, wFrames] of byWindow.entries()) {
      if (wFrames.length < 18) continue;
      const wJerks = [];
      const wHoriz = [];
      for (let k = 2; k < wFrames.length; k++) {
        const wf = wFrames[k];
        if (!wf.isFlick && wf.speedDegSec >= trackMin && wf.speedDegSec <= trackMax) {
          const dv1 = wFrames[k - 1].speedDegSec - wFrames[k - 2].speedDegSec;
          const dv2 = wf.speedDegSec - wFrames[k - 1].speedDegSec;
          wJerks.push(Math.abs(dv2 - dv1) / Math.max(15, wf.speedDegSec));
        }
        if (wf.speedDegSec > 12) {
          wHoriz.push(Math.abs(wf.dx) / (Math.abs(wf.dx) + Math.abs(wf.dy) + 0.001));
        }
      }
      const wSmooth = wJerks.length ? clamp(Math.round(100 - mean(wJerks) * 42), 25, 99) : smoothnessScore;
      const wDisc = wHoriz.length ? clamp(Math.round(mean(wHoriz) * 115), 35, 99) : disciplineScore;
      const wShots = wFrames.filter((wf) => wf.isShot);
      let wShotScore = estAccuracyPct;
      if (wShots.length) {
        let sSum = 0;
        for (const ws of wShots) {
          sSum += ws.speedDegSec < flickThresh * 0.7 ? (ws.isHitCue ? 90 : 72) : 45;
        }
        wShotScore = Math.round(sSum / wShots.length);
      }
      const wComposite = Math.round(wSmooth * 0.35 + wDisc * 0.30 + wShotScore * 0.35);
      perFightScores.push({ windowIdx: wIdx, score: wComposite, frames: wFrames.length, shots: wShots.length });
    }

    const fightReliability = sampleStatsCi95(perFightScores.map((x) => x.score));

    const rogers2024 = {
      citation: "Rogers et al. (2024), Front. Sports Act. Living 6:1309991 (DOI: 10.3389/fspor.2024.1309991)",
      domains: {
        microFlicking: { score: microDomainScore, count: microFlicks.length + microDrifts.length, cleanPct: microCleanPct, avgDeg: avgMicroDeg },
        macroFlicking: { score: macroDomainScore, count: macroFlicks.length, cleanPct: macroCleanPct, avgSettleMs: macroAvgSettle },
        strafeTracking: { score: trackDomainScore, smooth: smoothnessScore, reactive: reactiveScore },
        wallPeeking: { score: peekDomainScore, discipline: disciplineScore, clickSync: clickTimingPct, deadStopPct: counterStrafePct },
      },
      perFightScores,
      reliability: fightReliability,
    };

    const events = [];
    // 1. Add EVERY detected firefight opening with its exact -5.0s pre-roll buffer!
    const planWins = (plan && plan.windows) || [];
    planWins.forEach((win, wi) => {
      const firstS = Number.isFinite(win.firstShot) ? win.firstShot : Math.min(win.end, win.start + 5.0);
      const jumpStart = Math.max(0, firstS - 5.0);
      events.push({
        t: firstS,
        jumpT: jumpStart,
        type: `FIREFIGHT #${wi + 1} (-5s BUF)`,
        detail: `1st shot @ ${formatTime(firstS)} • jumps to ${formatTime(jumpStart)} (${win.count || "?"} shots)`,
        kind: "fight",
        winIdx: wi,
      });
    });

    // 2. Add the sharpest real flicks spread across the entire clip (jumping 2s BEFORE each flick so you see the buildup!)
    const topFlicks = flicks
      .slice()
      .sort((a, b) => b.peakDegSec - a.peakDegSec)
      .slice(0, 24)
      .sort((a, b) => a.tPeak - b.tPeak);
    topFlicks.forEach((fl, idx) => {
      events.push({
        t: fl.tPeak,
        jumpT: Math.max(0, fl.tStart - 2.0),
        type: fl.overshot ? "FLICK + OVER-CORR" : fl.underflicked ? "FLICK + UNDER-CORR" : "CLEAN FLICK",
        detail: `${Math.round(fl.peakDegSec)}°/s • ${fl.flickDeg}° • ${fl.settleMs}ms settle`,
        kind: fl.overshot || fl.underflicked ? "warn" : "flick",
        idx,
      });
    });
    events.sort((a, b) => a.t - b.t);

    return {
      dt,
      plan,
      frames,
      flicks,
      shotTimes: combinedShots,
      totalAudioShots: audioShotTimes.length,
      audioDetected: audioShotTimes.length > 0,
      autoReactionMs,
      reactionSampleCount: reactionSamples.length,
      estAccuracyPct,
      smoothnessScore,
      disciplineScore,
      peakFlickDegSec,
      typicalFlickDegSec,
      peakFlickPxSec,
      avgSettleMs,
      overshootPct,
      recoilScore,
      switchScore,
      humanCurveScore,
      pro16,
      rogers2024,
      events,
    };
  }

  // =========================================================================
  // MERGE MANUAL VERIFIED MARKERS + PRESET WEIGHTS → FINAL GRADE & UI
  // =========================================================================
  function getManualMetrics() {
    const m = state.markers;
    const reactionMs = m.appear !== null && m.react !== null && m.react >= m.appear
      ? Math.round((m.react - m.appear) * 1000)
      : null;
    const acquireMs = m.appear !== null && m.fire !== null && m.fire >= m.appear
      ? Math.round((m.fire - m.appear) * 1000)
      : null;
    const ttkMs = m.fire !== null && m.kill !== null && m.kill >= m.fire
      ? Math.round((m.kill - m.fire) * 1000)
      : null;

    const totalHits = m.hits.length + m.headshots.length;
    const totalTagged = totalHits + m.misses.length;
    const accPct = totalTagged > 0 ? Math.round((totalHits / totalTagged) * 100) : null;
    const hsPct = totalHits > 0 ? Math.round((m.headshots.length / totalHits) * 100) : null;

    return { reactionMs, acquireMs, ttkMs, accPct, hsPct, totalTagged, totalHits };
  }

  function recomputeScoresAndRender() {
    const t = state.telemetry;
    if (!t) return;
    const preset = getPreset();
    const manual = getManualMetrics();

    const finalReactionMs = manual.reactionMs ?? t.autoReactionMs;
    const finalAccPct = manual.accPct ?? t.estAccuracyPct;

    // Normalize 6 axes (0..100) using the UNIVERSAL UNBIASED STANDARD across every game & player!
    // (Game preset is used strictly for objective FOV deg/s math and HUD/POV masking, never to curve grades.)
    const stdTargets = UNIVERSAL_STANDARD.targets;
    const reactionAxis = finalReactionMs !== null
      ? clamp(Math.round(100 - ((finalReactionMs - (stdTargets.reactionMs - 55)) / 210) * 60), 25, 99)
      : 70;
    const accAxis = clamp(finalAccPct, 20, 99);
    const smoothAxis = t.smoothnessScore;
    const settleForAxis = t.avgSettleMs ?? stdTargets.settleMs;
    const overForAxis = t.overshootPct ?? stdTargets.overshootPct;
    const flickSpeedForAxis = t.typicalFlickDegSec || t.peakFlickDegSec;
    const flickAxis = t.flicks.length
      ? clamp(
          Math.round(46 + Math.min(1.25, flickSpeedForAxis / stdTargets.flickDegPerSec) * 28 + clamp((stdTargets.settleMs - settleForAxis) * 0.14, -14, 14) - overForAxis * 0.35),
          28,
          96
        )
      : clamp(Math.round(45 + Math.min(1.0, t.peakFlickDegSec / stdTargets.flickDegPerSec) * 30), 25, 75);
    const disciplineAxis = t.disciplineScore;
    const switchAxis = t.switchScore;

    const w = UNIVERSAL_STANDARD.weights;
    const rawComposite = Math.round(
      reactionAxis * w.reaction +
      accAxis * w.accuracy +
      smoothAxis * w.smoothness +
      flickAxis * w.flick +
      disciplineAxis * w.discipline +
      switchAxis * w.switching
    );
    // Honest grade balance: cannot award A+/S if Accuracy or Smoothness is genuinely under 60
    const minCoreAxis = Math.min(accAxis, smoothAxis);
    const composite = minCoreAxis < 60 ? Math.min(rawComposite, minCoreAxis + 17) : rawComposite;

    const grade =
      composite >= 92 ? "S+" :
      composite >= 86 ? "S" :
      composite >= 80 ? "A+" :
      composite >= 74 ? "A" :
      composite >= 67 ? "B+" :
      composite >= 60 ? "B" : "C+";

    const gradeColor =
      composite >= 86 ? "#ffffff" :
      composite >= 74 ? "#e2e6ee" :
      composite >= 60 ? "#a5adb9" : "#ff2a3c";

    // Store computed snapshot for PNG & JSON export
    t.computed = {
      presetName: preset.name,
      presetFov: preset.fov,
      composite,
      grade,
      gradeColor,
      finalReactionMs,
      reactionVerified: manual.reactionMs !== null,
      finalAccPct,
      accVerified: manual.accPct !== null,
      hsPct: manual.hsPct,
      axes: {
        Reaction: reactionAxis,
        Accuracy: accAxis,
        Smoothness: smoothAxis,
        "Flick/Settle": flickAxis,
        Discipline: disciplineAxis,
        Switching: switchAxis,
      },
    };

    // Render Grade Card
    el.gradeLetter.textContent = grade;
    el.gradeLetter.style.color = gradeColor;
    el.gradeRing.style.borderColor = gradeColor;
    el.gradeScore.textContent = `${composite} / 100`;

    // Archetype / Verdict text
    const pills = [];
    if (smoothAxis >= 78) pills.push("Laser Tracker");
    if (flickAxis >= 78) pills.push("Fast Snap");
    if (disciplineAxis >= 78) pills.push("Head-Level Locked");
    if (t.overshootPct !== null && t.overshootPct <= 14) pills.push("Low Overshoot");
    if (finalReactionMs !== null && finalReactionMs <= stdTargets.reactionMs) pills.push("Sharp Reaction");
    if (t.humanCurveScore >= 82) pills.push("100% Human Curve");
    if (!pills.length) pills.push("Universal Standard");

    el.tagPills.innerHTML = pills.map((p) => `<span class="pill">${p}</span>`).join("");
    el.verdictText.textContent =
      `Geometry normalized for ${preset.name} (${preset.fov}° FOV), graded on the Universal Standard via ${t.plan?.modeLabel || "Native CV"}. ` +
      `Detected ${t.flicks.length} flicks (${t.avgSettleMs !== null ? `avg ${t.avgSettleMs}ms settle, ${t.overshootPct}% overshoot` : "no flicks in scanned window"}) and ${t.shotTimes.length} in-window shots.`;

    // Render KPI Cards (never show fake defaults if unmeasured)
    el.kpiReaction.textContent = finalReactionMs !== null ? `${finalReactionMs} ms` : "Tag 1→2";
    el.reactionSource.textContent = manual.reactionMs !== null ? "FRAME-LOCK" : finalReactionMs !== null ? "AUTO-CV" : "MANUAL";
    el.kpiReactionSub.textContent = manual.reactionMs !== null
      ? "Verified via frame markers"
      : finalReactionMs !== null
      ? `${t.reactionSampleCount} visual onset samples`
      : "Press 1 (Appear) & 2 (Move) to lock ms";

    el.kpiAccuracy.textContent = `${finalAccPct}%`;
    el.accSource.textContent = manual.accPct !== null ? "TAGGED" : "EST-CV";
    el.kpiAccuracySub.textContent = manual.accPct !== null
      ? `${manual.totalHits}/${manual.totalTagged} tagged shots${manual.hsPct !== null ? ` (${manual.hsPct}% HS)` : ""}`
      : "Use keys 5/6/7 for exact shot accuracy";

    el.kpiSmoothness.textContent = `${smoothAxis} / 100`;
    el.kpiSmoothnessSub.textContent = smoothAxis >= 80 ? "Low-jerk steady tracking" : "Moderate micro-corrections";

    el.kpiFlickSpeed.textContent = `${t.peakFlickDegSec}°/s`;
    el.kpiFlickSpeedSub.textContent = `~${t.peakFlickPxSec} px/s (1080p norm)`;

    el.kpiSettle.textContent = t.avgSettleMs !== null ? `${t.avgSettleMs} ms` : "—";
    el.kpiSettleSub.textContent = t.avgSettleMs !== null
      ? `Universal benchmark ≤ ${stdTargets.settleMs}ms`
      : "No rapid flicks detected in range";

    el.kpiOvershoot.textContent = t.overshootPct !== null ? `${t.overshootPct}%` : "—";
    el.kpiOvershootSub.textContent = t.overshootPct === null
      ? "Requires ≥1 flick in range"
      : t.overshootPct <= 15
      ? "Clean stops on target"
      : "Slight over-flick correction";

    el.kpiDiscipline.textContent = `${disciplineAxis} / 100`;
    el.kpiDisciplineSub.textContent = "Horizontal head-plane control";

    el.kpiShots.textContent = `${t.shotTimes.length}`;
    const mMeta = t.audioMeta;
    const musicTag = mMeta && mMeta.filterMusic && (mMeta.musicDetected || mMeta.bassRejected + mMeta.beatsRejected > 0)
      ? ` • Cut ${mMeta.bassRejected + mMeta.beatsRejected} music/beat hits`
      : "";
    el.kpiShotsSub.textContent = (t.totalAudioShots > t.shotTimes.length
      ? `${t.shotTimes.length} in fights (${t.totalAudioShots} bullet peaks)`
      : t.audioDetected ? "DSP bullet cracks + muzzle FX" : "Visual muzzle/recoil FX") + musicTag;

    // Forensic Bars
    el.forensicBadge.textContent = t.humanCurveScore >= 75 ? "HUMAN-NATURAL" : "HIGH-SNAP";
    el.forensicSummary.textContent =
      t.humanCurveScore >= 75
        ? "Flick velocity curves show natural human acceleration/deceleration ramps and organic micro-correction variance."
        : "Very sharp step-like transitions detected (could be low clip FPS, heavy edits, or abrupt snaps—inspect at 0.1× in loupe).";
    el.fCurveBar.style.width = `${t.humanCurveScore}%`;
    el.fCurveVal.textContent = `${t.humanCurveScore}%`;
    el.fRecoilBar.style.width = `${t.recoilScore}%`;
    el.fRecoilVal.textContent = `${t.recoilScore}%`;
    el.fSwitchBar.style.width = `${t.switchScore}%`;
    el.fSwitchVal.textContent = `${t.switchScore}%`;

    // Events List (clicking jumps to pre-roll buffer BEFORE the engagement!)
    el.eventCount.textContent = `${t.events.length} events`;
    if (!t.events.length) {
      el.eventList.innerHTML = `<li class="event-empty">No major flicks or shot spikes detected in this clip.</li>`;
    } else {
      el.eventList.innerHTML = t.events
        .slice(0, 50)
        .map(
          (ev) => `
          <li data-time="${(ev.jumpT !== undefined ? ev.jumpT : Math.max(0, ev.t - 5.0)).toFixed(3)}">
            <span class="ev-time">${formatTime(ev.jumpT !== undefined ? ev.jumpT : ev.t)}</span>
            <span class="ev-type">${ev.type}</span>
            <span class="ev-detail">${ev.detail}</span>
          </li>`
        )
        .join("");
      el.eventList.querySelectorAll("li[data-time]").forEach((li) => {
        li.addEventListener("click", () => {
          el.video.currentTime = Number(li.dataset.time);
          el.video.pause();
          el.playPauseBtn.textContent = "Play";
          drawOverlay();
          drawTimeline();
        });
      });
    }

    drawRadar(t.computed.axes);
    renderProDiagnostics16(t, preset, manual);
    renderRogers2024Panel(t);
    renderMarkerReadout();
    drawTimeline();
  }

  // =========================================================================
  // ROGERS ET AL. (2024) PANEL RENDERER & MULTI-CLIP STUDY LOG (localStorage)
  // =========================================================================
  const STUDY_LOG_KEY = "krash_rogers2024_study_log_v1";

  function loadStudyLog() {
    try {
      const raw = localStorage.getItem(STUDY_LOG_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveStudyLog(entries) {
    try {
      localStorage.setItem(STUDY_LOG_KEY, JSON.stringify(entries.slice(0, 100)));
    } catch {}
  }

  function renderRogers2024Panel(t) {
    const r = t && t.rogers2024;
    if (!r || !el.sciMicro) return;
    const d = r.domains;
    const rel = r.reliability;

    el.sciMicro.textContent = d.microFlicking.score !== null ? `${d.microFlicking.score} / 100` : "—";
    el.sciMicroSub.textContent = d.microFlicking.count > 0
      ? `${d.microFlicking.count} micro-snaps/adj (${d.microFlicking.avgDeg ?? "—"}°) • Paper lab ref: 86.4% acc`
      : "No micro-flicks (<5°) sampled in this clip";

    el.sciMacro.textContent = d.macroFlicking.score !== null ? `${d.macroFlicking.score} / 100` : "—";
    el.sciMacroSub.textContent = d.macroFlicking.count > 0
      ? `${d.macroFlicking.count} wide flicks (${d.macroFlicking.avgSettleMs}ms settle, ${d.macroFlicking.cleanPct}% clean)`
      : "No wide flicks (≥5°) in this clip";

    el.sciTrack.textContent = `${d.strafeTracking.score} / 100`;
    el.sciTrackSub.textContent = `Smooth ${d.strafeTracking.smooth} • Reactive ${d.strafeTracking.reactive} • Lab ref: 49.5% track`;

    el.sciPeek.textContent = `${d.wallPeeking.score} / 100`;
    el.sciPeekSub.textContent = `Head-plane ${d.wallPeeking.discipline}% • Click sync ${d.wallPeeking.clickSync ?? "—"}% • Lab ref: 80.8%`;

    el.sciReliabilityBand.textContent = rel.band;
    el.sciFightN.textContent = `${rel.n} fight${rel.n === 1 ? "" : "s"}`;
    el.sciMeanSd.textContent = rel.mean !== null ? (rel.sd !== null ? `${rel.mean} ± ${rel.sd}` : `${rel.mean}`) : "—";
    el.sciCi95.textContent = rel.ciLow !== null ? `[${rel.ciLow}, ${rel.ciHigh}]` : "Need ≥2 fights";
    el.sciConsistency.textContent = rel.stability !== null ? `${rel.stability.toFixed(3)}` : "—";

    if (rel.n < 3) {
      el.sciCaveat.innerHTML =
        `<strong>Low Within-Match Sample (n=${rel.n}):</strong> Per <em>Rogers et al. (2024, p. 8)</em>, single attempts fluctuate naturally even in esports pros. Analyze a longer match with ≥4 gunfights or save multiple clips to your Longitudinal Study Log below for a tighter 95% CI.`;
    } else {
      el.sciCaveat.innerHTML =
        `<strong>Verified Multi-Fight Sample (n=${rel.n}, 95% CI [${rel.ciLow}, ${rel.ciHigh}]):</strong> Grounded in <em>Rogers et al. (2024, Front. Sports Act. Living)</em> — averages across ${rel.n} independent alive engagements to separate true individual visuomotor proficiency from team K/D &amp; W/L noise.`;
    }
  }

  function renderStudyLog() {
    if (!el.sciLogBody) return;
    const log = loadStudyLog();
    el.sciLogSummary.textContent = `${log.length} clip${log.length === 1 ? "" : "s"} logged`;

    if (!log.length) {
      el.sciLongCi.textContent = "LONGITUDINAL 95% CI: —";
      el.sciLogBody.innerHTML = `<tr><td colspan="9" class="sci-empty">Analyze a clip and click "Save Clip to Study Log" to build multi-session reliability statistics.</td></tr>`;
      return;
    }

    const longStats = sampleStatsCi95(log.map((x) => Number(x.score) || 0));
    el.sciLongCi.textContent = longStats.ciLow !== null
      ? `LONGITUDINAL: ${longStats.mean} ± ${longStats.sd} • 95% CI [${longStats.ciLow}, ${longStats.ciHigh}] (${longStats.band})`
      : `LONGITUDINAL MEAN: ${longStats.mean} (Log ≥2 clips for 95% CI)`;

    el.sciLogBody.innerHTML = log
      .map(
        (row) => `
        <tr>
          <td>${row.date}</td>
          <td>${row.game}</td>
          <td><strong>${row.grade} (${row.score})</strong></td>
          <td>${row.fights}</td>
          <td>${row.micro ?? "—"}</td>
          <td>${row.macro ?? "—"}</td>
          <td>${row.track ?? "—"}</td>
          <td>${row.peek ?? "—"}</td>
          <td>${row.settleMs !== null ? `${row.settleMs}ms` : "—"}</td>
        </tr>`
      )
      .join("");
  }

  function saveCurrentClipToLog() {
    if (!state.telemetry || !state.telemetry.computed || !state.telemetry.rogers2024) return;
    const t = state.telemetry;
    const c = t.computed;
    const r = t.rogers2024;
    const entry = {
      id: Date.now(),
      date: new Date().toISOString().slice(0, 16).replace("T", " "),
      player: el.playerNameInput.value || "KRASH",
      game: c.presetName,
      res: `${state.videoSpecs.resLabel}@${state.videoSpecs.detectedFps}`,
      grade: c.grade,
      score: c.composite,
      fights: r.reliability.n,
      meanSd: r.reliability.sd !== null ? `${r.reliability.mean}±${r.reliability.sd}` : `${r.reliability.mean ?? c.composite}`,
      ci95: r.reliability.ciLow !== null ? `[${r.reliability.ciLow},${r.reliability.ciHigh}]` : "",
      stability: r.reliability.stability,
      micro: r.domains.microFlicking.score,
      macro: r.domains.macroFlicking.score,
      track: r.domains.strafeTracking.score,
      peek: r.domains.wallPeeking.score,
      settleMs: t.avgSettleMs,
      reactionMs: c.finalReactionMs,
      accuracyPct: c.finalAccPct,
      humanCurvePct: t.humanCurveScore,
    };
    const log = loadStudyLog();
    log.unshift(entry);
    saveStudyLog(log);
    renderStudyLog();
    if (el.saveSessionBtn) {
      const oldText = el.saveSessionBtn.textContent;
      el.saveSessionBtn.textContent = "Saved to Study Log!";
      setTimeout(() => { el.saveSessionBtn.textContent = oldText; }, 1600);
    }
  }

  function exportStudyCsv() {
    const log = loadStudyLog();
    if (!log.length) return;
    const headers = ["Date", "Player", "Game", "Video", "Grade", "Score", "Fights_n", "Mean_SD", "CI_95", "Stability_1_minus_CV", "Micro_Flick", "Macro_Flick", "Strafe_Track", "Wall_Peek", "Settle_ms", "Reaction_ms", "Accuracy_pct", "Human_Curve_pct"];
    const rows = log.map((r) => [
      r.date, r.player, r.game, r.res, r.grade, r.score, r.fights, r.meanSd, r.ci95, r.stability ?? "",
      r.micro ?? "", r.macro ?? "", r.track ?? "", r.peek ?? "", r.settleMs ?? "", r.reactionMs ?? "", r.accuracyPct ?? "", r.humanCurvePct ?? ""
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","));
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `KRASH_Rogers2024_Aim_Study_Log_${Date.now()}.csv`;
    a.click();
  }

  function updateEdpiReadout() {
    const dpi = Math.max(100, Number(el.dpiInput?.value) || 800);
    const sens = Math.max(0.01, Number(el.sensInput?.value) || 1.0);
    const edpi = Math.round(dpi * sens);
    if (el.edpiReadout) el.edpiReadout.textContent = `eDPI: ${edpi}`;
    if (state.telemetry && state.telemetry.pro16) {
      renderProDiagnostics16(state.telemetry, getPreset(), getManualMetrics());
    }
  }

  function renderProDiagnostics16(t, preset, manual) {
    const p = t.pro16;
    if (!p || !el.dFlickSwitch) return;
    const dpi = Math.max(100, Number(el.dpiInput?.value) || 800);
    const sens = Math.max(0.01, Number(el.sensInput?.value) || 1.0);
    const edpi = Math.round(dpi * sens);

    // 1. Flicking & Target Switching
    el.dFlickSwitch.textContent = p.flickSwitch.count > 0 ? `${p.flickSwitch.peakDegSec}°/s (${p.flickSwitch.count} flicks)` : "No wide flicks";
    el.dFlickSwitchSub.textContent = p.flickSwitch.avgTransferMs
      ? `Avg ${p.flickSwitch.avgFlickDeg}° snap • ${p.flickSwitch.rapidSwitches} rapid switches (${p.flickSwitch.avgTransferMs}ms gap)`
      : p.flickSwitch.avgFlickDeg ? `Avg snap ${p.flickSwitch.avgFlickDeg}° • Low-movement clip` : "No wide snaps >105°/s in scanned windows";

    // 2. Tracking
    el.dTracking.textContent = `Smooth ${p.tracking.smoothScore} • React ${p.tracking.reactiveScore}`;
    el.dTrackingSub.textContent = `${p.tracking.smoothFrames} smooth frames • ${p.tracking.reactiveFrames} reactive strafe changes`;

    // 3. Micro-Adjustments
    el.dMicroAdj.textContent = p.microAdj.score !== null ? `${p.microAdj.score}/100 (${p.microAdj.avgDeg}°)` : "—";
    el.dMicroAdjSub.textContent = p.microAdj.count > 0
      ? `${p.microAdj.count} fine pre-shot corrections (<3.5°)`
      : "No isolated micro-adjustments detected before bursts";

    // 4. Click Timing
    el.dClickTiming.textContent = p.clickTiming.pct !== null ? `${p.clickTiming.pct}% On-Stop` : "—";
    el.dClickTimingSub.textContent = p.clickTiming.pct !== null
      ? `Sync: ${p.clickTiming.sync} • Early: ${p.clickTiming.early} • Late: ${p.clickTiming.late}`
      : "Requires detected opening shot bursts";

    // 5. Overflick vs Underflick
    if (p.overUnder.cleanPct !== null) {
      el.dOverUnder.textContent = `${p.overUnder.cleanPct}% Clean`;
      el.triClean.style.width = `${p.overUnder.cleanPct}%`;
      el.triOver.style.width = `${p.overUnder.overPct}%`;
      el.triUnder.style.width = `${p.overUnder.underPct}%`;
      el.dOverUnderSub.textContent = `Overflick: ${p.overUnder.overPct}% • Underflick: ${p.overUnder.underPct}%`;
    } else {
      el.dOverUnder.textContent = "—";
      el.triClean.style.width = el.triOver.style.width = el.triUnder.style.width = "0%";
      el.dOverUnderSub.textContent = "Requires ≥1 detected flick";
    }

    // 6. Directional Bias
    el.dDirBias.textContent = p.dirBias.label;
    el.dDirBiasSub.textContent = (p.dirBias.leftSpd || p.dirBias.rightSpd)
      ? `Left: ${p.dirBias.leftSpd ?? "—"}°/s (${p.dirBias.leftClean ?? "—"}% clean) • Right: ${p.dirBias.rightSpd ?? "—"}°/s (${p.dirBias.rightClean ?? "—"}% clean)`
      : "Need left & right flick samples to compare";

    // 7. Recoil & Spray Patterns
    el.dRecoilSpray.textContent = `${p.recoilSpray.score} / 100`;
    el.dRecoilSpraySub.textContent = p.recoilSpray.sprayCount > 0
      ? `${p.recoilSpray.sprayCount} sprays • Climb ${p.recoilSpray.avgVertDeg}° • Horiz sway ${p.recoilSpray.avgHorizDeg}°`
      : "Mostly single-taps / short 2-round bursts";

    // 8. Target Reading & Reaction Time
    const finalR = manual.reactionMs ?? p.reactionRead.autoMs;
    el.dReactionRead.textContent = finalR !== null ? `${finalR} ms` : "Tag 1→2";
    el.dReactionReadSub.textContent = manual.reactionMs !== null
      ? "Frame-locked via keys 1 → 2"
      : p.reactionRead.sampleCount > 0 ? `Auto-CV from ${p.reactionRead.sampleCount} onset reads` : "Use keys 1 & 2 on peek frame for exact ms";

    // 9. Crosshair Placement
    el.dCrosshairPlace.textContent = `${p.crosshairPlace.score} / 100`;
    el.dCrosshairPlaceSub.textContent = p.crosshairPlace.avgPreAimSnapDeg !== null
      ? `Head-plane ${p.crosshairPlace.score}% • Avg pre-aim snap: ${p.crosshairPlace.avgPreAimSnapDeg}°`
      : "Horizontal head-level plane stability";

    // 10. Time to Damage (TTD)
    const finalTtd = manual.acquireMs ?? p.ttd.autoMs;
    el.dTtd.textContent = finalTtd !== null ? `${finalTtd} ms` : "Tag 1→3";
    el.dTtdSub.textContent = manual.acquireMs !== null
      ? "Frame-locked (Target Appears → First Shot)"
      : p.ttd.sampleCount > 0 ? `Auto-CV median across ${p.ttd.sampleCount} openings` : "Press 1 (Appear) & 3 (First Shot) to lock";

    // 11. Counter-Strafing & Movement Accuracy (Game-Aware!)
    if (p.counterStrafe.relevant) {
      el.dCounterTag.textContent = "ACTIVE";
      el.dCounterStrafe.textContent = p.counterStrafe.pct !== null ? `${p.counterStrafe.pct}% Dead-Stop` : "—";
      el.dCounterStrafeSub.textContent = `${preset.name} requires stopped firing (${p.counterStrafe.samples} bursts checked)`;
    } else {
      el.dCounterTag.textContent = "N/A";
      el.dCounterStrafe.textContent = "N/A (Movement FPS)";
      el.dCounterStrafeSub.textContent = `${preset.name} rewards strafe-firing (stopped rate: ${p.counterStrafe.pct ?? "—"}%)`;
    }

    // 12. First-Bullet Accuracy & Headshot %
    el.dFirstBullet.textContent = p.firstBullet.pct !== null
      ? `${p.firstBullet.pct}% 1st${manual.hsPct !== null ? ` • ${manual.hsPct}% HS` : ""}`
      : "—";
    el.dFirstBulletSub.textContent = `${p.firstBullet.burstCount} opening shots • ${manual.hsPct !== null ? "HS% verified via key 6" : "Tag hits (5/6/7) for exact HS%"}`;

    // 13. Hip-Fire vs ADS Judgment
    el.dHipFire.textContent = p.hipFire.adsPct !== null ? `${p.hipFire.adsPct}% ADS • ${p.hipFire.hipPct}% Hip` : "—";
    el.dHipFireSub.textContent = p.hipFire.adsCount + p.hipFire.hipCount > 0
      ? `${p.hipFire.adsCount} ADS zoom-ins vs ${p.hipFire.hipCount} hip-fire openings`
      : "Requires Turbo engine zoom-pulse & burst shots";

    // 14. Target → Full ADS → On-Target Landing Accuracy % & Speed
    if (p.adsCenter.pct !== null) {
      const spdPart = p.adsCenter.totalAdsAcquireMs !== null ? ` • ${p.adsCenter.totalAdsAcquireMs}ms` : "";
      el.dAdsCenter.textContent = `${p.adsCenter.pct}% On-Target${spdPart}`;
      const stagePart = p.adsCenter.targetToAdsMs !== null
        ? `Tgt→ADS ${p.adsCenter.targetToAdsMs}ms → Lock ${p.adsCenter.adsToTargetMs ?? 0}ms`
        : `Post-ADS lock ${p.adsCenter.adsToTargetMs ?? 0}ms`;
      el.dAdsCenterSub.textContent = `Landing err ${p.adsCenter.avgPostAdsDeg}° after full zoom • ${stagePart} (${p.adsCenter.count} scopes)`;
    } else {
      el.dAdsCenter.textContent = "No ADS Pulses";
      el.dAdsCenterSub.textContent = "Run Turbo mode on ADS fights to measure post-zoom landing accuracy & speed";
    }

    // 15. Sensitivity & eDPI Consistency
    el.dSensFit.textContent = p.sensFit.diagnosis;
    el.dSensFitSub.textContent = `eDPI ${edpi} (${dpi}×${sens}) • Micro-jitter σ=${p.sensFit.microJitterStd}°/s`;

    // 16. Tension & Fatigue Management
    el.dTensionFatigue.textContent = p.tensionFatigue.label;
    el.dTensionFatigueSub.textContent = `Early ${p.tensionFatigue.earlySmooth} → Late ${p.tensionFatigue.lateSmooth} (${p.tensionFatigue.fatigueDelta >= 0 ? "+" : ""}${p.tensionFatigue.fatigueDelta}) • Spray tension ×${p.tensionFatigue.tensionRatio}`;
  }

  // =========================================================================
  // VISUAL RENDERERS: VIDEO OVERLAY, 4× LOUPE, TIMELINE, RADAR
  // =========================================================================
  function drawOverlay() {
    const canvas = el.overlayCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    if (!el.video.videoWidth) return;

    // Compute letterboxed video rect inside overlayCanvas
    const vAspect = el.video.videoWidth / el.video.videoHeight;
    const cAspect = w / h;
    let drawW = w, drawH = h, offX = 0, offY = 0;
    if (vAspect > cAspect) {
      drawH = w / vAspect;
      offY = (h - drawH) * 0.5;
    } else {
      drawW = h * vAspect;
      offX = (w - drawW) * 0.5;
    }

    const ch = state.crosshair;
    const cx = offX + ch.cxNorm * drawW;
    const cy = offY + ch.cyNorm * drawH;

    // Optional Head-Level Reference Grid
    if (el.toggleGrid.checked) {
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
      ctx.lineWidth = 1.25;
      ctx.setLineDash([6, 6]);
      ctx.beginPath();
      ctx.moveTo(offX, cy);
      ctx.lineTo(offX + drawW, cy);
      ctx.moveTo(cx, offY);
      ctx.lineTo(cx, offY + drawH);
      ctx.stroke();
      ctx.restore();
    }

    // Optional CV Exclusion Masks Preview (HUD + Detected Crosshair Mask)
    if (el.toggleMasks.checked) {
      const preset = getPreset();
      ctx.save();
      ctx.fillStyle = "rgba(245, 185, 66, 0.14)";
      ctx.strokeStyle = "rgba(245, 185, 66, 0.7)";
      ctx.lineWidth = 1.5;
      ctx.font = "600 11px Consolas, monospace";
      for (const m of preset.hudMasks) {
        const mx = offX + m.x * drawW;
        const my = offY + m.y * drawH;
        const mw = m.w * drawW;
        const mh = m.h * drawH;
        ctx.fillRect(mx, my, mw, mh);
        ctx.strokeRect(mx, my, mw, mh);
        ctx.fillStyle = "rgba(245, 185, 66, 0.95)";
        ctx.fillText(`MASK: ${m.label}`, mx + 6, my + 14);
        ctx.fillStyle = "rgba(245, 185, 66, 0.14)";
      }
      // Crosshair mask ring
      ctx.beginPath();
      ctx.arc(cx, cy, ch.maskRadiusNorm * Math.min(drawW, drawH) * 1.35, 0, Math.PI * 2);
      ctx.strokeStyle = "#22d3ee";
      ctx.stroke();
      ctx.restore();
    }

    // Crosshair Lock Indicator (Stark B&W Tactical)
    ctx.save();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.arc(cx, cy, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Live Aim Motion Vector Trail from Telemetry (nearest frame inside scanned windows)
    if (el.toggleTrail.checked && state.telemetry && state.telemetry.frames.length) {
      const t = state.telemetry;
      const nowT = el.video.currentTime || 0;
      let curIdx = -1;
      let bestDist = Infinity;
      for (let k = 0; k < t.frames.length; k++) {
        const d = Math.abs(t.frames[k].t - nowT);
        if (d < bestDist) {
          bestDist = d;
          curIdx = k;
        }
      }
      if (curIdx !== -1 && bestDist <= t.dt * 2.5) {
        const winId = t.frames[curIdx].windowIdx;
        const trailLen = 14;
        let px = cx;
        let py = cy;

        ctx.save();
        ctx.lineCap = "round";
        for (let step = 0; step < trailLen; step++) {
          const idx = curIdx - step;
          if (idx < 0 || t.frames[idx].windowIdx !== winId) break;
          const f = t.frames[idx];
          const nx = px - f.dx * (drawW / (t.workW || 224)) * 1.8;
          const ny = py - f.dy * (drawH / (t.workH || 126)) * 1.8;
          const alpha = (1 - step / trailLen) * 0.9;
          ctx.strokeStyle = f.isFlick
            ? `rgba(255, 42, 60, ${alpha})`
            : f.isTracking
            ? `rgba(255, 255, 255, ${alpha})`
            : `rgba(140, 147, 160, ${alpha * 0.6})`;
          ctx.lineWidth = f.isFlick ? 4 : 2.5;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(nx, ny);
          ctx.stroke();
          px = nx;
          py = ny;
        }

        // Live HUD speed badge bottom-left (High-Contrast B&W)
        const cf = t.frames[curIdx];
        if (cf) {
          ctx.fillStyle = "rgba(12, 15, 22, 0.92)";
          ctx.fillRect(offX + 12, offY + drawH - 44, 252, 32);
          ctx.strokeStyle = cf.isFlick ? "#ff3b4e" : "#ffffff";
          ctx.lineWidth = 1.6;
          ctx.strokeRect(offX + 12, offY + drawH - 44, 252, 32);
          ctx.fillStyle = cf.isFlick ? "#ff3b4e" : "#ffffff";
          ctx.font = "800 13px JetBrains Mono, Consolas, monospace";
          const tag = cf.isFlick ? "FLICK" : cf.isTracking ? "TRACK" : "HOLD";
          ctx.fillText(`${tag}  ${Math.round(cf.speedDegSec)}°/s  (${Math.round(cf.speed1080PxSec)} px/s)`, offX + 20, offY + drawH - 23);
        }
        ctx.restore();
      }
    }

    // Update 4x Reticle Zoom Loupe
    if (el.toggleLoupe.checked && el.video.readyState >= 2) {
      el.loupeBox.classList.remove("hidden");
      const lctx = el.loupeCanvas.getContext("2d");
      const lw = el.loupeCanvas.width;
      const lh = el.loupeCanvas.height;
      const vw = el.video.videoWidth;
      const vh = el.video.videoHeight;
      const crop = Math.max(24, Math.round(Math.min(vw, vh) * 0.08));
      const sx = clamp(Math.round(ch.cxNorm * vw - crop * 0.5), 0, vw - crop);
      const sy = clamp(Math.round(ch.cyNorm * vh - crop * 0.5), 0, vh - crop);
      lctx.imageSmoothingEnabled = false;
      lctx.clearRect(0, 0, lw, lh);
      lctx.drawImage(el.video, sx, sy, crop, crop, 0, 0, lw, lh);

      // Crisp white center guide on loupe
      lctx.strokeStyle = "rgba(255, 255, 255, 0.72)";
      lctx.lineWidth = 1.25;
      lctx.beginPath();
      lctx.moveTo(lw / 2, 0);
      lctx.lineTo(lw / 2, lh);
      lctx.moveTo(0, lh / 2);
      lctx.lineTo(lw, lh / 2);
      lctx.stroke();
    } else {
      el.loupeBox.classList.add("hidden");
    }

    // Brief POV Lock Confirmation Toast on Canvas
    if (performance.now() < state.povToastUntil && state.povToastMsg) {
      ctx.save();
      ctx.font = "800 13px JetBrains Mono, Consolas, monospace";
      const tw = ctx.measureText(state.povToastMsg).width + 32;
      const bx = offX + (drawW - tw) * 0.5;
      const by = offY + 18;
      ctx.fillStyle = "rgba(15, 19, 28, 0.95)";
      ctx.fillRect(bx, by, tw, 32);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.strokeRect(bx, by, tw, 32);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(state.povToastMsg, bx + 16, by + 21);
      ctx.restore();
    }

    // Timecode readout
    const cur = el.video.currentTime || 0;
    const fps = state.videoSpecs.detectedFps || Number(el.fpsSelect.value) || 60;
    el.timeDisplay.textContent = formatTime(cur);
    el.frameDisplay.textContent = `F ${Math.round(cur * fps)}`;
  }

  function drawTimeline() {
    const canvas = el.timelineCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1;
    for (let y = 24; y < h; y += 28) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const dur = Math.max(0.01, el.video.duration || 1);

    if (state.telemetry) {
      const frames = state.telemetry.frames;
      const maxSpd = Math.max(220, ...frames.map((f) => f.speedDegSec));

      // Highlight scanned Alive-POV windows (crisp white tint) + skipped spectator windows (alert red)
      if (state.telemetry.plan && state.telemetry.plan.windows) {
        for (let wi = 0; wi < state.telemetry.plan.windows.length; wi++) {
          const win = state.telemetry.plan.windows[wi];
          const wx0 = (win.start / dur) * w;
          const wx1 = (win.end / dur) * w;
          ctx.fillStyle = state.excludedWindows.has(wi) ? "rgba(255, 59, 78, 0.22)" : "rgba(255, 255, 255, 0.12)";
          ctx.fillRect(wx0, 0, Math.max(2, wx1 - wx0), h);
        }
        ctx.fillStyle = "rgba(255, 59, 78, 0.22)";
        for (const sw of state.telemetry.plan.skippedWindows || []) {
          const wx0 = (sw.start / dur) * w;
          const wx1 = (sw.end / dur) * w;
          ctx.fillRect(wx0, 0, Math.max(2, wx1 - wx0), h);
        }
      }

      // Draw velocity curve (stark white tracking + razor-red flick spikes)
      for (let i = 1; i < frames.length; i++) {
        if (frames[i].isWindowStart || frames[i].windowIdx !== frames[i - 1].windowIdx) continue;
        const x0 = (frames[i - 1].t / dur) * w;
        const y0 = h - 14 - (frames[i - 1].speedDegSec / maxSpd) * (h - 26);
        const x1 = (frames[i].t / dur) * w;
        const y1 = h - 14 - (frames[i].speedDegSec / maxSpd) * (h - 26);

        ctx.strokeStyle = frames[i].isFlick ? "#ff3b4e" : frames[i].isTracking ? "#ffffff" : "#9ca6ba";
        ctx.lineWidth = frames[i].isFlick ? 2.8 : 2.0;
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }

      // Draw Shot Ticks (crisp white)
      ctx.fillStyle = "#ffffff";
      for (const st of state.telemetry.shotTimes) {
        const x = (st / dur) * w;
        ctx.fillRect(x - 1, h - 14, 2.5, 14);
      }
    } else {
      ctx.fillStyle = "#dce2ee";
      ctx.font = "700 13px JetBrains Mono, Consolas, monospace";
      ctx.fillText("Click 'Analyze Clip' to render aim velocity curve & shot spikes", 16, h / 2 + 4);
    }

    // Draw custom In / Out range brackets
    if (state.rangeIn !== null) {
      const x = (state.rangeIn / dur) * w;
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.fillStyle = "#34d399";
      ctx.font = "700 10px Consolas, monospace";
      ctx.fillText("IN", x + 3, h - 18);
    }
    if (state.rangeOut !== null) {
      const x = (state.rangeOut / dur) * w;
      ctx.strokeStyle = "#f43f5e";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.fillStyle = "#f43f5e";
      ctx.font = "700 10px Consolas, monospace";
      ctx.fillText("OUT", x + 3, h - 18);
    }

    // Draw Manual Frame Markers
    const markerDraws = [
      { t: state.markers.appear, color: "#f5b942", label: "APP" },
      { t: state.markers.react, color: "#22d3ee", label: "RCT" },
      { t: state.markers.fire, color: "#ff3b4e", label: "FIR" },
      { t: state.markers.kill, color: "#34d399", label: "KIL" },
    ];
    for (const mk of markerDraws) {
      if (mk.t === null) continue;
      const x = (mk.t / dur) * w;
      ctx.strokeStyle = mk.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
      ctx.fillStyle = mk.color;
      ctx.font = "700 10px Consolas, monospace";
      ctx.fillText(mk.label, x + 3, 12);
    }

    // Playhead
    const px = ((el.video.currentTime || 0) / dur) * w;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(px, 0);
    ctx.lineTo(px, h);
    ctx.stroke();
  }

  function drawRadar(axesObj) {
    const canvas = el.radarCanvas;
    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    const labels = Object.keys(axesObj);
    const vals = Object.values(axesObj);
    const cx = w / 2;
    const cy = h / 2 + 4;
    const maxR = Math.min(w, h) * 0.35;
    const count = labels.length;

    // Concentric polygons
    for (let ring = 1; ring <= 4; ring++) {
      const r = (maxR * ring) / 4;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count - Math.PI / 2;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = ring === 4 ? "#7f8ba6" : "#3f495f";
      ctx.lineWidth = ring === 4 ? 1.4 : 1;
      ctx.stroke();
    }

    // Axis spokes + labels
    ctx.font = "700 12.5px Rajdhani, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count - Math.PI / 2;
      const x = cx + Math.cos(ang) * maxR;
      const y = cy + Math.sin(ang) * maxR;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(x, y);
      ctx.strokeStyle = "#3f495f";
      ctx.stroke();

      const lx = cx + Math.cos(ang) * (maxR + 28);
      const ly = cy + Math.sin(ang) * (maxR + 19);
      ctx.fillStyle = "#ffffff";
      ctx.fillText(`${labels[i]} (${vals[i]})`, lx, ly);
    }

    // Data polygon (High-Contrast Stark White Tactical Radar)
    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count - Math.PI / 2;
      const r = (clamp(vals[i], 0, 100) / 100) * maxR;
      const x = cx + Math.cos(ang) * r;
      const y = cy + Math.sin(ang) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = "rgba(255, 255, 255, 0.26)";
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2.6;
    ctx.stroke();

    // Vertices
    for (let i = 0; i < count; i++) {
      const ang = (Math.PI * 2 * i) / count - Math.PI / 2;
      const r = (clamp(vals[i], 0, 100) / 100) * maxR;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#090b0f";
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
  }

  // =========================================================================
  // MANUAL PRECISION FRAME MARKERS
  // =========================================================================
  function addMarker(kind) {
    if (!el.video.duration) return;
    const t = el.video.currentTime;
    if (kind === "appear" || kind === "react" || kind === "fire" || kind === "kill") {
      state.markers[kind] = t;
    } else if (kind === "hit") {
      state.markers.hits.push(t);
    } else if (kind === "headshot") {
      state.markers.headshots.push(t);
    } else if (kind === "miss") {
      state.markers.misses.push(t);
    }
    renderMarkerReadout();
    drawTimeline();
    if (state.telemetry) recomputeScoresAndRender();
  }

  function resetMarkers(redraw = true) {
    state.markers = { appear: null, react: null, fire: null, kill: null, hits: [], headshots: [], misses: [] };
    renderMarkerReadout();
    if (redraw) {
      drawTimeline();
      if (state.telemetry) recomputeScoresAndRender();
    }
  }

  function renderMarkerReadout() {
    const m = getManualMetrics();
    el.manualReactionVal.textContent = m.reactionMs !== null ? `${m.reactionMs} ms` : "—";
    el.manualAcquireVal.textContent = m.acquireMs !== null ? `${m.acquireMs} ms` : "—";
    el.manualTtkVal.textContent = m.ttkMs !== null ? `${m.ttkMs} ms` : "—";
    el.manualAccVal.textContent = m.accPct !== null ? `${m.accPct}% (${m.totalHits}/${m.totalTagged})` : "—";
    el.manualHsVal.textContent = m.hsPct !== null ? `${m.hsPct}%` : "—";
  }

  // =========================================================================
  // SHAREABLE HIGH-DPI PNG STATS CARD + JSON EXPORT
  // =========================================================================
  function exportStatsCardPng() {
    if (!state.telemetry || !state.telemetry.computed) return;
    const t = state.telemetry;
    const c = t.computed;

    const card = document.createElement("canvas");
    card.width = 1200;
    card.height = 675;
    const ctx = card.getContext("2d");

    // Stark Black & White Monark-Tactical Card Background (High-Legibility Contrast)
    ctx.fillStyle = "#0c0f16";
    ctx.fillRect(0, 0, 1200, 675);

    // Subtle tactical grid lines
    ctx.strokeStyle = "rgba(255, 255, 255, 0.05)";
    ctx.lineWidth = 1;
    for (let gx = 48; gx < 1200; gx += 48) {
      ctx.beginPath(); ctx.moveTo(gx, 16); ctx.lineTo(gx, 659); ctx.stroke();
    }
    for (let gy = 48; gy < 675; gy += 48) {
      ctx.beginPath(); ctx.moveTo(16, gy); ctx.lineTo(1184, gy); ctx.stroke();
    }

    // Armored Outer Border & Stark White Top Accent Bar
    ctx.strokeStyle = "#6e7b96";
    ctx.lineWidth = 2;
    ctx.strokeRect(16, 16, 1168, 643);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(16, 16, 1168, 5);

    // Stamp Real KP Logo top-left if loaded in DOM
    const kpImg = document.querySelector(".logo-main");
    const titleX = kpImg && kpImg.complete && kpImg.naturalWidth ? 124 : 48;
    if (kpImg && kpImg.complete && kpImg.naturalWidth) {
      ctx.drawImage(kpImg, 48, 40, 62, 62);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(48, 40, 62, 62);
    }

    // Header + MONARK-style chevron underline
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 32px Orbitron, Segoe UI, sans-serif";
    ctx.fillText(`${(el.playerNameInput.value || "KRASH").toUpperCase()} // TACTICAL TELEMETRY`, titleX, 74);

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(titleX, 86);
    ctx.lineTo(titleX + 128, 86);
    ctx.lineTo(titleX + 136, 91);
    ctx.lineTo(titleX + 128, 96);
    ctx.lineTo(titleX, 96);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#b8bec9";
    ctx.font = "700 14px JetBrains Mono, Consolas, monospace";
    ctx.fillText(
      `${c.presetName.toUpperCase()} (${c.presetFov}° FOV)  •  ${state.videoSpecs.resLabel} @ ${state.videoSpecs.detectedFps} FPS  •  ${state.crosshair.style.toUpperCase()}`,
      titleX + 148,
      96
    );

    // Hexagonal Monochrome Grade Badge top-right
    ctx.save();
    const gx = 1070, gy = 92, gr = 54;
    ctx.beginPath();
    for (let s = 0; s < 6; s++) {
      const a = (Math.PI / 3) * s - Math.PI / 2;
      const px = gx + Math.cos(a) * gr;
      const py = gy + Math.sin(a) * gr;
      if (s === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = "#08090c";
    ctx.fill();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = c.gradeColor;
    ctx.stroke();
    ctx.fillStyle = c.gradeColor;
    ctx.textAlign = "center";
    ctx.font = "900 40px Orbitron, Segoe UI, sans-serif";
    ctx.fillText(c.grade, gx, gy + 8);
    ctx.fillStyle = "#8c93a0";
    ctx.font = "700 13px JetBrains Mono, Consolas, monospace";
    ctx.fillText(`${c.composite}/100`, gx, gy + 32);
    ctx.restore();

    // 6 Stat Boxes (left side — sharp monochrome armor cards)
    const boxes = [
      ["REACTION TIME", c.finalReactionMs !== null ? `${c.finalReactionMs} ms` : "TAG 1→2", c.reactionVerified ? "FRAME-LOCKED" : c.finalReactionMs !== null ? "AUTO-CV" : "MANUAL"],
      ["ACCURACY", `${c.finalAccPct}%`, c.accVerified ? "TAGGED SHOTS" : "ESTIMATED"],
      ["TRACK SMOOTHNESS", `${t.smoothnessScore}/100`, "LOW-JERK CV"],
      ["PEAK FLICK", `${t.peakFlickDegSec}°/s`, t.avgSettleMs !== null ? `${t.avgSettleMs}ms SETTLE` : "NO FLICKS"],
      ["OVERSHOOT RATE", t.overshootPct !== null ? `${t.overshootPct}%` : "N/A", "POST-FLICK CORR"],
      ["HUMAN AIM CURVE", `${t.humanCurveScore}%`, "FORENSIC CHECK"],
    ];

    boxes.forEach((b, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const bx = 48 + col * 335;
      const by = 148 + row * 116;
      ctx.fillStyle = "#181d29";
      ctx.fillRect(bx, by, 315, 98);
      ctx.strokeStyle = "#4d5872";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(bx, by, 315, 98);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(bx, by, 3.5, 98);

      ctx.fillStyle = "#dce2ee";
      ctx.font = "700 12.5px Rajdhani, Consolas, monospace";
      ctx.fillText(b[0], bx + 18, by + 26);

      ctx.fillStyle = "#ffffff";
      ctx.font = "900 32px JetBrains Mono, Consolas, monospace";
      ctx.fillText(b[1], bx + 18, by + 66);

      ctx.fillStyle = "#e6ebf5";
      ctx.font = "700 11.5px JetBrains Mono, Consolas, monospace";
      ctx.fillText(b[2], bx + 18, by + 87);
    });

    // Draw Radar Chart on right side
    ctx.drawImage(el.radarCanvas, 748, 152, 410, 290);

    // Draw Velocity Timeline across bottom
    ctx.fillStyle = "#dce2ee";
    ctx.font = "700 13px Consolas, monospace";
    ctx.fillText("AIM VELOCITY & SHOT IMPULSE WAVEFORM", 48, 520);
    ctx.drawImage(el.timelineCanvas, 48, 532, 1104, 98);

    // Footer with Rogers et al. (2024) 95% CI & DOI Citation
    const rel = t.rogers2024?.reliability;
    const ciText = rel && rel.ciLow !== null ? `95% CI [${rel.ciLow}, ${rel.ciHigh}] (n=${rel.n} fights) • ` : "";
    ctx.fillStyle = "#b8c1d4";
    ctx.font = "600 12px Consolas, monospace";
    ctx.fillText(`${ciText}Universal Standard • Grounded in Rogers et al. (2024) DOI:10.3389/fspor.2024.1309991`, 48, 648);

    const link = document.createElement("a");
    link.download = `${(el.playerNameInput.value || "KRASH").replace(/\s+/g, "_")}_${c.presetName.replace(/[^a-z0-9]+/gi, "_")}_StatsCard.png`;
    link.href = card.toDataURL("image/png");
    link.click();
  }

  function exportJson() {
    if (!state.telemetry) return;
    const payload = {
      player: el.playerNameInput.value,
      game: el.gameNameInput.value,
      preset: getPreset().id,
      videoSpecs: state.videoSpecs,
      crosshair: state.crosshair,
      audioFilter: state.telemetry.audioMeta || null,
      manualMarkers: state.markers,
      manualMetrics: getManualMetrics(),
      summary: state.telemetry.computed,
      rawMetrics: {
        autoReactionMs: state.telemetry.autoReactionMs,
        estAccuracyPct: state.telemetry.estAccuracyPct,
        smoothnessScore: state.telemetry.smoothnessScore,
        disciplineScore: state.telemetry.disciplineScore,
        peakFlickDegSec: state.telemetry.peakFlickDegSec,
        peakFlickPxSec: state.telemetry.peakFlickPxSec,
        avgSettleMs: state.telemetry.avgSettleMs,
        overshootPct: state.telemetry.overshootPct,
        recoilScore: state.telemetry.recoilScore,
        switchScore: state.telemetry.switchScore,
        humanCurveScore: state.telemetry.humanCurveScore,
        shotsDetected: state.telemetry.shotTimes.length,
        flicksDetected: state.telemetry.flicks.length,
      },
      proDiagnostics16: state.telemetry.pro16 || null,
      rogers2024: state.telemetry.rogers2024 || null,
      edpi: {
        dpi: Number(el.dpiInput?.value) || 800,
        sens: Number(el.sensInput?.value) || 1.0,
        edpi: Math.round((Number(el.dpiInput?.value) || 800) * (Number(el.sensInput?.value) || 1.0)),
      },
      events: state.telemetry.events,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `fps_telemetry_${Date.now()}.json`;
    a.click();
  }

  // =========================================================================
  // SYNTHETIC FPS FIRING RANGE DEMO CLIP GENERATOR
  // Generates a real WebM video with moving background grid, enemy targets,
  // realistic human flicks + smooth tracking, crosshair, and muzzle flashes!
  // =========================================================================
  async function generateDemoClip() {
    el.demoBtn.disabled = true;
    el.demoBtnInline.disabled = true;
    el.progressOverlay.classList.remove("hidden");
    updateProgress(10, "Generating Synthetic 60 FPS Aim Demo...", "Rendering targets, flicks, tracking & muzzle flashes");

    const w = 960;
    const h = 540;
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");

    const stream = canvas.captureStream(30);
    const mimeType = MediaRecorder.isTypeSupported("video/webm;codecs=vp9")
      ? "video/webm;codecs=vp9"
      : "video/webm";
    const recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 3500000 });
    const chunks = [];
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size) chunks.push(e.data);
    };

    const donePromise = new Promise((resolve) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: "video/webm" }));
    });

    recorder.start();

    const durationSec = 5.5;
    const fps = 30;
    const totalFrames = Math.floor(durationSec * fps);

    // Camera yaw/pitch path: calm hold -> fast flick 1 -> smooth track -> fast flick 2 -> hold
    let camX = 0;
    let camY = 0;

    for (let f = 0; f < totalFrames; f++) {
      const t = f / fps;
      let targetCamX = 0;
      let targetCamY = 0;
      let flash = false;

      if (t < 0.9) {
        targetCamX = Math.sin(t * 2) * 10;
        targetCamY = 0;
      } else if (t < 1.25) {
        // Fast flick right to Target 1
        const p = (t - 0.9) / 0.35;
        const ease = 1 - Math.pow(1 - p, 3);
        targetCamX = ease * 210 + (p > 0.78 ? Math.sin((p - 0.78) * 14) * 6 : 0);
        targetCamY = -ease * 18;
      } else if (t < 2.8) {
        // Smooth tracking a strafing target + firing bursts
        targetCamX = 210 + Math.sin((t - 1.25) * 2.8) * 115;
        targetCamY = -18 + Math.sin((t - 1.25) * 1.4) * 10;
        if (Math.abs((t - 1.35) % 0.32) < 0.04) flash = true;
      } else if (t < 3.15) {
        // Fast flick left to Target 2
        const p = (t - 2.8) / 0.35;
        const ease = 1 - Math.pow(1 - p, 3);
        targetCamX = 210 - ease * 380;
        targetCamY = -18 + ease * 26;
      } else {
        // Micro-settle + bursts on Target 2
        targetCamX = -170 + Math.sin((t - 3.15) * 3.1) * 55;
        targetCamY = 8 + Math.cos((t - 3.15) * 2) * 6;
        if (t > 3.25 && t < 4.9 && Math.abs((t - 3.3) % 0.38) < 0.04) flash = true;
      }

      camX += (targetCamX - camX) * 0.55;
      camY += (targetCamY - camY) * 0.55;

      // Render textured range background (gives rich optical-flow features!)
      ctx.fillStyle = "#111827";
      ctx.fillRect(0, 0, w, h);

      // Perspective columns & range grid shifted by camera pan
      ctx.strokeStyle = "#26334a";
      ctx.lineWidth = 2;
      const step = 64;
      const ox = ((-camX * 1.4) % step + step) % step;
      const oy = ((-camY * 1.4) % step + step) % step;
      for (let x = ox - step; x < w + step; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = oy - step; y < h + step; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Background pillars / boxes for strong block-matching texture
      for (let b = -6; b <= 6; b++) {
        const bx = w * 0.5 + b * 145 - camX * 1.4;
        const by = h * 0.5 - 80 - camY * 1.4;
        ctx.fillStyle = b % 2 === 0 ? "#1e293b" : "#253147";
        ctx.fillRect(bx - 24, by, 48, 180);
        ctx.fillStyle = "#334155";
        ctx.fillRect(bx - 16, by + 20, 32, 18);
      }

      // Enemy Target 1 (right) & Target 2 (left)
      const drawBot = (worldX, worldY, alive) => {
        if (!alive) return;
        const sx = w * 0.5 + (worldX - camX) * 1.4;
        const sy = h * 0.5 + (worldY - camY) * 1.4;
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(sx - 16, sy - 22, 32, 56);
        ctx.beginPath();
        ctx.arc(sx, sy - 34, 13, 0, Math.PI * 2);
        ctx.fillStyle = "#fca5a5";
        ctx.fill();
      };

      drawBot(210 + Math.sin(Math.max(0, t - 1.25) * 2.8) * 115, -18, t > 0.72 && t < 2.78);
      drawBot(-170 + Math.sin(Math.max(0, t - 3.15) * 3.1) * 55, 8, t > 2.65 && t < 5.1);

      // Muzzle flash + Hitmarker near center
      if (flash) {
        const grad = ctx.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, 62);
        grad.addColorStop(0, "rgba(255, 220, 120, 0.95)");
        grad.addColorStop(0.5, "rgba(255, 80, 70, 0.45)");
        grad.addColorStop(1, "rgba(255, 80, 70, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(w / 2 - 70, h / 2 - 70, 140, 140);

        // Red hitmarker X
        ctx.strokeStyle = "#ff2e44";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(w / 2 - 14, h / 2 - 14);
        ctx.lineTo(w / 2 - 6, h / 2 - 6);
        ctx.moveTo(w / 2 + 14, h / 2 - 14);
        ctx.lineTo(w / 2 + 6, h / 2 - 6);
        ctx.moveTo(w / 2 - 14, h / 2 + 14);
        ctx.lineTo(w / 2 - 6, h / 2 + 6);
        ctx.moveTo(w / 2 + 14, h / 2 + 14);
        ctx.lineTo(w / 2 + 6, h / 2 + 6);
        ctx.stroke();
      }

      // Static cyan FPS Crosshair right in the center (for auto crosshair detector!)
      ctx.strokeStyle = "#00ffea";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 10, h / 2);
      ctx.lineTo(w / 2 - 3, h / 2);
      ctx.moveTo(w / 2 + 3, h / 2);
      ctx.lineTo(w / 2 + 10, h / 2);
      ctx.moveTo(w / 2, h / 2 - 10);
      ctx.lineTo(w / 2, h / 2 - 3);
      ctx.moveTo(w / 2, h / 2 + 3);
      ctx.lineTo(w / 2, h / 2 + 10);
      ctx.stroke();

      updateProgress(10 + Math.round((f / totalFrames) * 85), "Generating Synthetic FPS Demo...", `Frame ${f + 1}/${totalFrames}`);
      await new Promise((r) => setTimeout(r, 16));
    }

    recorder.stop();
    const blob = await donePromise;
    const demoFile = new File([blob], "Titanfall2_Synthetic_Aim_Demo.webm", { type: "video/webm" });

    el.demoBtn.disabled = false;
    el.demoBtnInline.disabled = false;
    el.progressOverlay.classList.add("hidden");

    loadVideoFile(demoFile, true);
    el.video.onloadeddata = () => {
      el.video.onloadeddata = null;
      analyzeClip();
    };
  }

  // =========================================================================
  // PLAYBACK LOOP & USER INPUT WIRING
  // =========================================================================
  function playbackTick() {
    drawOverlay();
    drawTimeline();
    if (!el.video.paused && !el.video.ended) {
      state.rafId = requestAnimationFrame(playbackTick);
    }
  }

  function stepFrame(dir) {
    if (!el.video.duration) return;
    el.video.pause();
    el.playPauseBtn.textContent = "Play";
    const fps = state.videoSpecs.detectedFps || Number(el.fpsSelect.value) || 60;
    el.video.currentTime = clamp(el.video.currentTime + dir * (1 / fps), 0, el.video.duration);
    drawOverlay();
    drawTimeline();
  }

  el.presetSelect.addEventListener("change", () => applyPresetUI(el.presetSelect.value));

  el.videoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) loadVideoFile(file, false);
  });

  // Drag-and-drop on video stage
  ["dragenter", "dragover"].forEach((evt) => {
    el.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropZone.classList.add("drag-over");
    });
  });
  ["dragleave", "drop"].forEach((evt) => {
    el.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      el.dropZone.classList.remove("drag-over");
    });
  });
  el.dropZone.addEventListener("drop", (e) => {
    const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
    if (file) loadVideoFile(file, false);
  });

  el.demoBtn.addEventListener("click", generateDemoClip);
  el.demoBtnInline.addEventListener("click", generateDemoClip);
  el.analyzeBtn.addEventListener("click", analyzeClip);
  el.cancelAnalyzeBtn.addEventListener("click", () => {
    state.cancelRequested = true;
    if (state.activeTurboJobId) {
      fetch(`/api/cancel/${state.activeTurboJobId}`, { method: "POST" }).catch(() => {});
    }
    el.progressLabel.textContent = "Stopping cleanly...";
  });
  el.exportCardBtn.addEventListener("click", exportStatsCardPng);
  el.exportJsonBtn.addEventListener("click", exportJson);

  el.playPauseBtn.addEventListener("click", () => {
    if (el.video.paused || el.video.ended) {
      el.video.play();
      el.playPauseBtn.textContent = "Pause";
      state.rafId = requestAnimationFrame(playbackTick);
    } else {
      el.video.pause();
      el.playPauseBtn.textContent = "Play";
      cancelAnimationFrame(state.rafId);
      drawOverlay();
      drawTimeline();
    }
  });

  el.video.addEventListener("ended", () => {
    el.playPauseBtn.textContent = "Play";
    cancelAnimationFrame(state.rafId);
    drawOverlay();
    drawTimeline();
  });

  el.video.addEventListener("seeked", () => {
    drawOverlay();
    drawTimeline();
  });

  el.stepBackBtn.addEventListener("click", () => stepFrame(-1));
  el.stepFwdBtn.addEventListener("click", () => stepFrame(1));
  el.speedSelect.addEventListener("change", () => {
    el.video.playbackRate = Number(el.speedSelect.value) || 1;
  });
  el.setInBtn.addEventListener("click", () => {
    if (!el.video.duration) return;
    state.rangeIn = el.video.currentTime;
    el.scanModeSelect.value = "range";
    drawTimeline();
  });
  el.setOutBtn.addEventListener("click", () => {
    if (!el.video.duration) return;
    state.rangeOut = el.video.currentTime;
    el.scanModeSelect.value = "range";
    drawTimeline();
  });
  el.lockPovBtn.addEventListener("click", captureManualPovLock);
  if (el.dpiInput) el.dpiInput.addEventListener("input", updateEdpiReadout);
  if (el.sensInput) el.sensInput.addEventListener("input", updateEdpiReadout);

  [el.toggleTrail, el.toggleLoupe, el.toggleMasks, el.toggleGrid].forEach((chk) => {
    chk.addEventListener("change", drawOverlay);
  });

  // Timeline click/scrub
  function scrubTimeline(e) {
    if (!el.video.duration) return;
    const rect = el.timelineCanvas.getBoundingClientRect();
    const frac = clamp((e.clientX - rect.left) / rect.width, 0, 1);
    el.video.currentTime = frac * el.video.duration;
    drawOverlay();
    drawTimeline();
  }
  let scrubbing = false;
  el.timelineCanvas.addEventListener("mousedown", (e) => {
    scrubbing = true;
    scrubTimeline(e);
  });
  window.addEventListener("mousemove", (e) => {
    if (scrubbing) scrubTimeline(e);
  });
  window.addEventListener("mouseup", () => {
    scrubbing = false;
  });

  el.markerBtns.forEach((btn) => {
    btn.addEventListener("click", () => addMarker(btn.dataset.marker));
  });
  el.clearMarkersBtn.addEventListener("click", () => resetMarkers(true));
  if (el.saveSessionBtn) el.saveSessionBtn.addEventListener("click", saveCurrentClipToLog);
  if (el.exportCsvBtn) el.exportCsvBtn.addEventListener("click", exportStudyCsv);
  if (el.clearSessionsBtn) {
    el.clearSessionsBtn.addEventListener("click", () => {
      saveStudyLog([]);
      renderStudyLog();
    });
  }

  // Keyboard shortcuts (Space, Left/Right arrows, 1-7 markers)
  window.addEventListener("keydown", (e) => {
    if (e.target && (e.target.tagName === "INPUT" || e.target.tagName === "SELECT" || e.target.tagName === "TEXTAREA")) return;
    if (!el.video.duration) return;

    if (e.code === "Space") {
      e.preventDefault();
      el.playPauseBtn.click();
    } else if (e.code === "ArrowLeft") {
      e.preventDefault();
      stepFrame(-1);
    } else if (e.code === "ArrowRight") {
      e.preventDefault();
      stepFrame(1);
    } else if (e.key === "1") addMarker("appear");
    else if (e.key === "2") addMarker("react");
    else if (e.key === "3") addMarker("fire");
    else if (e.key === "4") addMarker("kill");
    else if (e.key === "5") addMarker("hit");
    else if (e.key === "6") addMarker("headshot");
    else if (e.key === "7") addMarker("miss");
    else if (e.key === "i" || e.key === "I") el.setInBtn.click();
    else if (e.key === "o" || e.key === "O") el.setOutBtn.click();
    else if (e.key === "p" || e.key === "P") captureManualPovLock();
  });

  window.addEventListener("resize", () => {
    resizeOverlayCanvas();
    drawOverlay();
  });

  // Initial draw
  initPresets();
  checkTurboEngine();
  renderStudyLog();
  drawRadar({ Reaction: 0, Accuracy: 0, Smoothness: 0, "Flick/Settle": 0, Discipline: 0, Switching: 0 });
  drawTimeline();
})();
