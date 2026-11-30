import * as THREE from "../vendor/three/three.module.min.js";
import { OrbitControls } from "../vendor/three/OrbitControls.js";

const CLINICAL_DATA = {
  skull: {
    name: "جمجمه و مفصل فکی (Skull & TMJ)",
    region: "اسکلت سر",
    symptoms: "سردردهای تنشی، درد فک، سرگیجه ناشی از فشار مهره‌های بالایی گردن",
    nerves: "اعصاب جمجمه‌ای و ریشه‌های C1-C2",
    treatment: "تنظیم ملایم اطلس (C1) و رهاسازی تنش عضلات فک و پس‌سر با انرژی درمانی"
  },
  cervical: {
    name: "ستون فقرات گردنی (مهره‌های C1 تا C7)",
    region: "ستون فقرات گردنی",
    symptoms: "گردن‌درد، خشکی شانه، گزگز یا بی‌حسی دست‌ها، سردرد پس‌سری",
    nerves: "شبکه بازویی (Brachial Plexus) — کنترل دست‌ها، شانه و تیروئید",
    treatment: "تنظیم دقیق مهره‌های گردنی بدون فشار ناگهانی + کاهش اسپاسم ذوزنقه‌ای"
  },
  thoracic: {
    name: "ستون فقرات پشتی (مهره‌های T1 تا T12)",
    region: "ستون فقرات پشتی",
    symptoms: "درد بین دو کتف، قوز پشتی (کیفوز)، گرفتگی عضلات پشت و تنفس سطحی",
    nerves: "اعصاب بین‌دنده‌ای و سمپاتیک مرتبط با قلب، ریه‌ها و معده",
    treatment: "اصلاح هم‌ترازی مهره‌های پشتی، باز کردن قفسه سینه و تعادل چاکرای قلب"
  },
  lumbar: {
    name: "ستون فقرات کمری (مهره‌های L1 تا L5)",
    region: "ستون فقرات کمری",
    symptoms: "کمردرد حاد و مزمن، بیرون‌زدگی یا فشار دیسک، گودی بیش‌ازحد کمر",
    nerves: "شبکه کمری — اعصاب تغذیه‌کننده عضلات کمر، لگن و ران",
    treatment: "کاهش فشار از روی دیسک‌های کمری با تنظیم کایروپرکتیک و رهاسازی عضلات پسواس"
  },
  sacrum: {
    name: "استخوان خاجی و لگن (Sacrum & Pelvis)",
    region: "لگن و مفصل ساکروایلیاک",
    symptoms: "درد پایین کمر، نامتقارنی طول ظاهری پا، درد هنگام نشستن طولانی",
    nerves: "شبکه خاجی و مبدأ عصب سیاتیک",
    treatment: "بالانس مفاصل ساکروایلیاک و هم‌ترازی لگن"
  },
  disc: {
    name: "دیسک بین‌مهره‌ای (Intervertebral Disc)",
    region: "بالشتک غضروفی ستون فقرات",
    symptoms: "درد تیز هنگام خم شدن، سرفه یا عطسه و انتشار درد به اندام‌ها",
    nerves: "فشار مستقیم مکانیکی بر ریشه عصب مجاور",
    treatment: "کاهش فشار محوری (Decompression) و اصلاح پوسچر روزانه"
  },
  ribcage: {
    name: "قفسه سینه و جناغ (Ribcage & Sternum)",
    region: "اسکلت تنه",
    symptoms: "درد دنده‌ای هنگام تنفس عمیق، خشکی بخش میانی پشت",
    nerves: "اعصاب بین‌دنده‌ای متصل به مهره‌های T1 تا T12",
    treatment: "آزادسازی مفاصل دنده‌ای-مهره‌ای و تمرینات تنفسی"
  },
  arms: {
    name: "استخوان‌بندی دست و شانه (Upper Limbs)",
    region: "شانه، بازو، ساعد و مچ",
    symptoms: "درد شانه، تنیس‌البو، سندرم تونل کارپال یا ضعف دست",
    nerves: "ریشه‌های عصبی C5 تا T1 (شبکه بازویی)",
    treatment: "تنظیم مفصل شانه و آرنج همراه با بررسی منشا گردنی درد"
  },
  legs: {
    name: "استخوان‌بندی پا و زانو (Lower Limbs)",
    region: "ران، زانو، ساق و مچ پا",
    symptoms: "درد زانو، کشیدگی همسترینگ، درد پاشنه ناشی از عدم تعادل لگن",
    nerves: "عصب فمورال و سیاتیک (L2 تا S3)",
    treatment: "تنظیم زنجیره حرکتی لگن-زانو-مچ پا"
  },
  nerves: {
    name: "شبکه عصبی نخاعی و عصب سیاتیک",
    region: "سیستم عصبی محیطی",
    symptoms: "تیر کشیدن درد از باسن تا ساق پا، سوزن‌سوزن شدن یا خواب‌رفتگی اندام",
    nerves: "طناب نخاعی و شاخه‌های L4-S3",
    treatment: "آزادسازی مسیر عصب از فشار مهره‌ای و کاهش التهاب بافتی"
  },
  heart: {
    name: "قلب و قفسه میانی (Heart)",
    region: "اندام‌های حیاتی قفسه سینه",
    symptoms: "تنش قفسه سینه ناشی از استرس، گرفتگی عضلات سینه‌ای و پشتی بالایی",
    nerves: "اعصاب سمپاتیک T1-T4 و عصب واگ",
    treatment: "آرام‌سازی سیستم عصبی خودمختار با انرژی درمانی و اصلاح پوسچر T1-T5"
  },
  lungs: {
    name: "ریه‌ها و دستگاه تنفس (Lungs)",
    region: "قفسه سینه",
    symptoms: "تنفس سطحی در افراد دارای قوز پشتی یا استرس مزمن",
    nerves: "عصب فرنیک (C3-C5) و شاخه‌های پشتی T2-T6",
    treatment: "بهبود تحرک دنده‌ها و مهره‌های پشتی برای افزایش ظرفیت تنفسی"
  },
  digestive: {
    name: "کبد، معده و سیستم گوارش",
    region: "حفره شکمی",
    symptoms: "اسپاسم دیافراگم، نفخ عصبی و ارتباط با مهره‌های میانی و پایینی پشت",
    nerves: "اعصاب اسپلانکنیک (T5-T12) و عصب واگ",
    treatment: "کاهش تنش احشایی و تنظیم مهره‌های T6 تا L1"
  },
  kidneys: {
    name: "کلیه‌ها (Kidneys)",
    region: "ناحیه پشتی-کمری",
    symptoms: "درد مبهم پهلو که گاهی با کمردرد عضلانی اشتباه گرفته می‌شود",
    nerves: "شاخه‌های T10-L1",
    treatment: "تشخیص افتراقی دقیق بین درد کلیوی و اسپاسم عضلانی-مهره‌ای"
  },
  chakra: {
    name: "مراکز انرژی بدن (چاکراها)",
    region: "محور انرژی ستون فقرات",
    symptoms: "خستگی مزمن، اضطراب، بی‌خوابی و احساس سنگینی در نواحی مختلف بدن",
    nerves: "هم‌راستا با شبکه‌های اصلی عصبی و غدد درون‌ریز در طول ستون فقرات",
    treatment: "پاکسازی و هم‌ترازی جریان انرژی در کنار درمان فیزیکی کایروپرکتیک"
  }
};

function initAnatomyViewer(rootEl) {
  const canvasHost = rootEl.querySelector("[data-anatomy-canvas]");
  const panelEl = rootEl.querySelector("[data-anatomy-panel]");
  if (!canvasHost) return;

  const scene = new THREE.Scene();

  const width = canvasHost.clientWidth || 640;
  const height = canvasHost.clientHeight || 540;
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 1.35, 3.85);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = false;
  canvasHost.innerHTML = "";
  canvasHost.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 1.12, 0);
  controls.minDistance = 0.85;
  controls.maxDistance = 6.5;

  // Lighting
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0x334155, 1.15);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
  keyLight.position.set(2.5, 4.5, 3.5);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x5eead4, 0.65);
  rimLight.position.set(-3, 2.5, -2.5);
  scene.add(rimLight);

  // Materials
  const boneMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xe9e4d8,
      roughness: 0.42,
      metalness: 0.05
    });
  const discMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.35,
      transparent: true,
      opacity: 0.82
    });
  const nerveMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0x854d0e,
      emissiveIntensity: 0.35,
      roughness: 0.3
    });
  const muscleMat = () =>
    new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      roughness: 0.5,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide
    });

  // Layer Groups
  const bodyRoot = new THREE.Group();
  scene.add(bodyRoot);

  // Subtle anatomical pedestal ring under feet
  const pedestal = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.46, 48),
    new THREE.MeshBasicMaterial({ color: 0x14b8a6, transparent: true, opacity: 0.35, side: THREE.DoubleSide })
  );
  pedestal.rotation.x = -Math.PI / 2;
  pedestal.position.y = -0.04;
  scene.add(pedestal);

  const layers = {
    skeleton: new THREE.Group(),
    spine: new THREE.Group(),
    nerves: new THREE.Group(),
    organs: new THREE.Group(),
    muscles: new THREE.Group(),
    chakras: new THREE.Group()
  };

  // Sub-groups for granular hiding (any part they don't want shown)
  const subParts = {
    skull: new THREE.Group(),
    ribcage: new THREE.Group(),
    arms: new THREE.Group(),
    legs: new THREE.Group(),
    pelvis: new THREE.Group()
  };

  Object.values(layers).forEach((g) => bodyRoot.add(g));
  Object.values(subParts).forEach((g) => layers.skeleton.add(g));

  const selectableMeshes = [];
  const register = (mesh, partId) => {
    mesh.userData.partId = partId;
    mesh.userData.origColor = mesh.material.color.getHex();
    mesh.userData.origEmissive = mesh.material.emissive ? mesh.material.emissive.getHex() : 0x000000;
    selectableMeshes.push(mesh);
    return mesh;
  };

  // 1. SKULL
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.155, 24, 20), boneMat());
  cranium.scale.set(0.88, 1.08, 1.0);
  cranium.position.set(0, 2.08, 0.01);
  register(cranium, "skull");
  subParts.skull.add(cranium);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.16), boneMat());
  jaw.position.set(0, 1.94, 0.05);
  register(jaw, "skull");
  subParts.skull.add(jaw);

  // 2. SPINE (24 individual vertebrae + discs + sacrum with natural S-curve)
  const spineCurveZ = (t) => {
    // t from 0 (sacrum) to 1 (C1)
    if (t > 0.72) return 0.02 * Math.sin(((t - 0.72) / 0.28) * Math.PI); // cervical lordosis
    if (t > 0.28) return -0.055 * Math.sin(((t - 0.28) / 0.44) * Math.PI); // thoracic kyphosis
    return 0.04 * Math.sin((t / 0.28) * Math.PI); // lumbar lordosis
  };

  const totalVertebrae = 24;
  for (let i = 0; i < totalVertebrae; i++) {
    const t = i / (totalVertebrae - 1);
    const y = 1.02 + t * 0.85;
    const z = spineCurveZ(t) - 0.04;

    let partId = "lumbar";
    let radius = 0.055;
    if (i >= 17) {
      partId = "cervical";
      radius = 0.036;
    } else if (i >= 5) {
      partId = "thoracic";
      radius = 0.045;
    }

    const vBody = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.04, 0.025, 16), boneMat());
    vBody.position.set(0, y, z);
    register(vBody, partId);
    layers.spine.add(vBody);

    // Spinous process (posterior bump)
    const process = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.018, 0.05), boneMat());
    process.position.set(0, y - 0.004, z - radius - 0.015);
    process.rotation.x = 0.35;
    register(process, partId);
    layers.spine.add(process);

    // Intervertebral disc
    if (i < totalVertebrae - 1) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.96, radius * 0.96, 0.009, 14), discMat());
      disc.position.set(0, y + 0.018, z);
      register(disc, "disc");
      layers.spine.add(disc);
    }
  }

  // Sacrum
  const sacrum = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.17, 6), boneMat());
  sacrum.rotation.x = Math.PI;
  sacrum.scale.set(1.1, 1, 0.45);
  sacrum.position.set(0, 0.91, -0.05);
  register(sacrum, "sacrum");
  layers.spine.add(sacrum);

  // 3. PELVIS
  [-1, 1].forEach((side) => {
    const ilium = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 20, Math.PI * 1.15), boneMat());
    ilium.position.set(side * 0.13, 0.93, -0.01);
    ilium.rotation.set(0.35, side * 0.5, side * -0.4);
    register(ilium, "sacrum");
    subParts.pelvis.add(ilium);
  });

  // 4. RIBCAGE & CLAVICLES
  const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.28, 0.022), boneMat());
  sternum.position.set(0, 1.54, 0.13);
  register(sternum, "ribcage");
  subParts.ribcage.add(sternum);

  for (let r = 0; r < 8; r++) {
    const ry = 1.69 - r * 0.042;
    const rx = 0.15 + Math.sin((r / 7) * Math.PI) * 0.07;
    const rz = 0.11 + Math.sin((r / 7) * Math.PI) * 0.04;
    const rib = new THREE.Mesh(new THREE.TorusGeometry(rx, 0.011, 8, 26), boneMat());
    rib.rotation.x = Math.PI / 2 + 0.12;
    rib.scale.set(1, rz / rx, 1);
    rib.position.set(0, ry, 0.02);
    register(rib, "ribcage");
    subParts.ribcage.add(rib);
  }

  [-1, 1].forEach((side) => {
    const clavicle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.22, 10), boneMat());
    clavicle.rotation.z = side * (Math.PI / 2 - 0.12);
    clavicle.position.set(side * 0.13, 1.75, 0.09);
    register(clavicle, "arms");
    subParts.arms.add(clavicle);
  });

  // 5. ARMS (Left & Right)
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), boneMat());
    shoulder.position.set(side * 0.25, 1.72, 0.0);
    register(shoulder, "arms");
    subParts.arms.add(shoulder);

    const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.34, 10), boneMat());
    humerus.position.set(side * 0.27, 1.53, 0.0);
    humerus.rotation.z = side * -0.08;
    register(humerus, "arms");
    subParts.arms.add(humerus);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.3, 10), boneMat());
    forearm.position.set(side * 0.3, 1.22, 0.03);
    forearm.rotation.z = side * -0.06;
    forearm.rotation.x = -0.12;
    register(forearm, "arms");
    subParts.arms.add(forearm);

    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.1, 0.025), boneMat());
    hand.position.set(side * 0.31, 1.02, 0.05);
    register(hand, "arms");
    subParts.arms.add(hand);
  });

  // 6. LEGS (Left & Right)
  [-1, 1].forEach((side) => {
    const hip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), boneMat());
    hip.position.set(side * 0.13, 0.86, 0.0);
    register(hip, "legs");
    subParts.legs.add(hip);

    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.024, 0.44, 12), boneMat());
    femur.position.set(side * 0.12, 0.62, 0.0);
    femur.rotation.z = side * 0.04;
    register(femur, "legs");
    subParts.legs.add(femur);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), boneMat());
    knee.position.set(side * 0.11, 0.39, 0.01);
    register(knee, "legs");
    subParts.legs.add(knee);

    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.018, 0.4, 12), boneMat());
    tibia.position.set(side * 0.11, 0.18, 0.0);
    register(tibia, "legs");
    subParts.legs.add(tibia);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.035, 0.16), boneMat());
    foot.position.set(side * 0.11, -0.02, 0.045);
    register(foot, "legs");
    subParts.legs.add(foot);
  });

  // 7. SPINAL NERVOUS SYSTEM & SCIATIC NERVE
  const spinalCord = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.01, 0.92, 10), nerveMat());
  spinalCord.position.set(0, 1.44, -0.045);
  register(spinalCord, "nerves");
  layers.nerves.add(spinalCord);

  for (let i = 0; i < 16; i++) {
    const ny = 1.82 - i * 0.055;
    [-1, 1].forEach((side) => {
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.004, 0.13, 6), nerveMat());
      root.rotation.z = side * (Math.PI / 2 - 0.35);
      root.position.set(side * 0.06, ny - 0.02, -0.03);
      register(root, "nerves");
      layers.nerves.add(root);
    });
  }

  // Sciatic Nerves
  [-1, 1].forEach((side) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.03, 0.96, -0.04),
      new THREE.Vector3(side * 0.13, 0.82, -0.03),
      new THREE.Vector3(side * 0.12, 0.42, -0.02),
      new THREE.Vector3(side * 0.11, 0.08, -0.01)
    ]);
    const sciatic = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.008, 8, false), nerveMat());
    register(sciatic, "nerves");
    layers.nerves.add(sciatic);
  });

  // 8. INTERNAL ORGANS
  const organMat = (hex) =>
    new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.35,
      transparent: true,
      opacity: 0.88
    });

  // Heart
  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 16), organMat(0xe11d48));
  heart.scale.set(0.95, 1.15, 0.85);
  heart.position.set(0.025, 1.56, 0.045);
  register(heart, "heart");
  layers.organs.add(heart);

  // Lungs
  [-1, 1].forEach((side) => {
    const lung = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), organMat(0xfb7185));
    lung.scale.set(0.85, 1.55, 0.85);
    lung.position.set(side * 0.095, 1.57, 0.02);
    register(lung, "lungs");
    layers.organs.add(lung);
  });

  // Liver
  const liver = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), organMat(0x9f1239));
  liver.scale.set(1.35, 0.75, 0.85);
  liver.position.set(-0.06, 1.35, 0.04);
  register(liver, "digestive");
  layers.organs.add(liver);

  // Stomach
  const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.06, 14, 14), organMat(0xf59e0b));
  stomach.scale.set(1.1, 0.85, 0.85);
  stomach.position.set(0.06, 1.33, 0.045);
  register(stomach, "digestive");
  layers.organs.add(stomach);

  // Intestines
  const intestines = new THREE.Mesh(new THREE.TorusKnotGeometry(0.07, 0.022, 48, 8, 2, 3), organMat(0xfbbf24));
  intestines.scale.set(1.15, 1.1, 0.65);
  intestines.position.set(0, 1.15, 0.04);
  register(intestines, "digestive");
  layers.organs.add(intestines);

  // Kidneys
  [-1, 1].forEach((side) => {
    const kidney = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), organMat(0x881337));
    kidney.scale.set(0.8, 1.35, 0.7);
    kidney.position.set(side * 0.075, 1.28, -0.02);
    register(kidney, "kidneys");
    layers.organs.add(kidney);
  });

  // 9. SEMI-TRANSPARENT MUSCLE / BODY SHELL
  const torsoShell = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.16, 0.9, 20), muscleMat());
  torsoShell.scale.set(1.15, 1, 0.72);
  torsoShell.position.set(0, 1.38, 0.01);
  layers.muscles.add(torsoShell);

  const headShell = new THREE.Mesh(new THREE.SphereGeometry(0.175, 20, 18), muscleMat());
  headShell.scale.set(0.92, 1.12, 1.0);
  headShell.position.set(0, 2.06, 0.01);
  layers.muscles.add(headShell);

  // 10. 7 ENERGY CENTERS (CHAKRAS)
  const chakraSpecs = [
    { y: 0.92, color: 0xef4444 },
    { y: 1.08, color: 0xf97316 },
    { y: 1.28, color: 0xeab308 },
    { y: 1.54, color: 0x22c55e },
    { y: 1.80, color: 0x06b6d4 },
    { y: 2.08, color: 0x6366f1 },
    { y: 2.26, color: 0xa855f7 }
  ];
  const chakraMeshes = [];
  chakraSpecs.forEach((c) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 16, 16),
      new THREE.MeshBasicMaterial({ color: c.color, transparent: true, opacity: 0.9 })
    );
    orb.position.set(0, c.y, 0.03);
    register(orb, "chakra");
    layers.chakras.add(orb);
    chakraMeshes.push(orb);
  });

  // Raycaster for clicking parts
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let selectedPartId = null;
  let pointerDownPos = { x: 0, y: 0 };

  const highlightPart = (partId) => {
    selectedPartId = partId;
    selectableMeshes.forEach((m) => {
      const isMatch = m.userData.partId === partId;
      if (m.material.emissive) {
        m.material.emissive.setHex(isMatch ? 0x14b8a6 : m.userData.origEmissive);
        m.material.emissiveIntensity = isMatch ? 0.65 : 0.35;
      }
    });

    const data = CLINICAL_DATA[partId];
    if (data && panelEl) {
      panelEl.innerHTML = `
        <span class="anatomy-badge">${data.region}</span>
        <h3>${data.name}</h3>
        <div class="anatomy-detail-row">
          <strong>علائم رایج:</strong>
          <p>${data.symptoms}</p>
        </div>
        <div class="anatomy-detail-row">
          <strong>ارتباط عصبی / انرژی:</strong>
          <p>${data.nerves}</p>
        </div>
        <div class="anatomy-detail-row">
          <strong>رویکرد درمانی دکتر کایرو:</strong>
          <p>${data.treatment}</p>
        </div>
        <a href="/#contact" class="btn btn-primary" style="width:100%;margin-top:0.75rem;">رزرو نوبت و ارزیابی</a>
      `;
    }
  };

  renderer.domElement.addEventListener("pointerdown", (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });

  renderer.domElement.addEventListener("pointerup", (e) => {
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (Math.hypot(dx, dy) > 6) return; // ignore orbit drags

    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(selectableMeshes, false).filter((h) => {
      let obj = h.object;
      while (obj) {
        if (!obj.visible) return false;
        obj = obj.parent;
      }
      return true;
    });

    if (hits.length > 0) {
      highlightPart(hits[0].object.userData.partId);
    }
  });

  // Layer toggles
  rootEl.querySelectorAll("[data-layer-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.layerToggle;
      if (layers[key]) layers[key].visible = input.checked;
      if (subParts[key]) subParts[key].visible = input.checked;
    });
  });

  // Smooth Camera Presets
  let camTween = null;
  const presets = {
    full: { pos: [0, 1.35, 3.85], target: [0, 1.12, 0] },
    spine: { pos: [-1.45, 1.38, -1.75], target: [0, 1.38, -0.04] },
    cervical: { pos: [0.55, 1.88, -0.95], target: [0, 1.82, -0.02] },
    lumbar: { pos: [-0.85, 1.05, -1.15], target: [0, 1.05, -0.03] },
    organs: { pos: [0.35, 1.42, 1.45], target: [0, 1.4, 0.03] }
  };

  rootEl.querySelectorAll("[data-cam-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      rootEl.querySelectorAll("[data-cam-preset]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const p = presets[btn.dataset.camPreset];
      if (!p) return;
      camTween = {
        startPos: camera.position.clone(),
        endPos: new THREE.Vector3(...p.pos),
        startTarget: controls.target.clone(),
        endTarget: new THREE.Vector3(...p.target),
        t: 0
      };
      if (btn.dataset.camPreset === "cervical") highlightPart("cervical");
      if (btn.dataset.camPreset === "lumbar") highlightPart("lumbar");
      if (btn.dataset.camPreset === "organs") highlightPart("heart");
    });
  });

  // Auto-rotate toggle
  let autoRotate = false;
  const rotateBtn = rootEl.querySelector("[data-auto-rotate]");
  if (rotateBtn) {
    rotateBtn.addEventListener("click", () => {
      autoRotate = !autoRotate;
      controls.autoRotate = autoRotate;
      controls.autoRotateSpeed = 1.4;
      rotateBtn.classList.toggle("active", autoRotate);
    });
  }

  // Fullscreen clinical mode
  const fsBtn = rootEl.querySelector("[data-fullscreen-btn]");
  if (fsBtn) {
    fsBtn.addEventListener("click", () => {
      if (!document.fullscreenElement) {
        rootEl.requestFullscreen?.();
      } else {
        document.exitFullscreen?.();
      }
    });
  }

  // Resize handler
  const handleResize = () => {
    const w = canvasHost.clientWidth || 640;
    const h = canvasHost.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", handleResize);
  if ("ResizeObserver" in window) {
    new ResizeObserver(handleResize).observe(canvasHost);
  }

  // Render loop
  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Gentle pulse on energy centers
    chakraMeshes.forEach((orb, idx) => {
      const s = 1 + Math.sin(elapsed * 2.2 + idx * 0.7) * 0.14;
      orb.scale.setScalar(s);
    });

    if (camTween) {
      camTween.t = Math.min(1, camTween.t + 0.055);
      const ease = 1 - Math.pow(1 - camTween.t, 3);
      camera.position.lerpVectors(camTween.startPos, camTween.endPos, ease);
      controls.target.lerpVectors(camTween.startTarget, camTween.endTarget, ease);
      if (camTween.t >= 1) camTween = null;
    }

    controls.update();
    renderer.render(scene, camera);
  };

  animate();
  highlightPart("lumbar");
}

document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-anatomy-root]").forEach(initAnatomyViewer);
});
