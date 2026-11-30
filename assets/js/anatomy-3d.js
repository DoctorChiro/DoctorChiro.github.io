import * as THREE from "../vendor/three/three.module.min.js";
import { OrbitControls } from "../vendor/three/OrbitControls.js";

const CLINICAL_DATA = {
  skull: {
    name: "جمجمه و مفصل فکی (Skull & TMJ)",
    region: "اسکلت سر",
    symptoms: "سردردهای تنشی، درد مفصل فک (TMJ)، سرگیجه ناشی از فشار مهره‌های بالایی گردن",
    nerves: "اعصاب جمجمه‌ای و ریشه‌های C1-C2",
    treatment: "تنظیم ملایم اطلس (C1) و رهاسازی تنش عضلات فک و پس‌سر با انرژی درمانی"
  },
  brain: {
    name: "مغز، مخچه و ساقه مغز (Brain & Brainstem)",
    region: "سیستم عصبی مرکزی",
    symptoms: "سردرد، اختلال تمرکز، خستگی ذهنی، استرس مزمن و اختلال خواب",
    nerves: "مرکز فرماندهی کل سیستم عصبی و ۱۲ جفت عصب جمجمه‌ای",
    treatment: "کاهش فشار از روی مهره‌های C1-C2 برای بهبود جریان خون و مایع مغزی-نخاعی + انرژی درمانی"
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
    name: "استخوان خاجی، دنبالچه و لگن (Sacrum & Pelvis)",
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
    name: "قفسه سینه، دنده‌ها و جناغ (Ribcage & Sternum)",
    region: "اسکلت تنه",
    symptoms: "درد دنده‌ای هنگام تنفس عمیق، خشکی بخش میانی پشت",
    nerves: "اعصاب بین‌دنده‌ای متصل به مهره‌های T1 تا T12",
    treatment: "آزادسازی مفاصل دنده‌ای-مهره‌ای و تمرینات تنفسی"
  },
  arms: {
    name: "کمربند شانه‌ای، کتف و دست‌ها (Upper Limbs)",
    region: "کتف، ترقوه، بازو، رادیوس/اولنا و دست",
    symptoms: "درد شانه، تنیس‌البو، سندرم تونل کارپال یا ضعف دست",
    nerves: "ریشه‌های عصبی C5 تا T1 (شبکه بازویی)",
    treatment: "تنظیم مفصل شانه، کتف و مچ همراه با بررسی منشا گردنی درد"
  },
  legs: {
    name: "استخوان‌بندی پا، کشکک زانو و مچ (Lower Limbs)",
    region: "ران، کشکک زانو، درشت‌نی/نازک‌نی و پا",
    symptoms: "درد زانو، کشیدگی همسترینگ، درد پاشنه ناشی از عدم تعادل لگن",
    nerves: "عصب فمورال و سیاتیک (L2 تا S3)",
    treatment: "تنظیم زنجیره حرکتی لگن-زانو-مچ پا"
  },
  nerves: {
    name: "شبکه عصبی نخاعی، شبکه بازویی و عصب سیاتیک",
    region: "سیستم عصبی محیطی",
    symptoms: "تیر کشیدن درد از باسن تا ساق پا، سوزن‌سوزن شدن یا خواب‌رفتگی اندام",
    nerves: "طناب نخاعی، شبکه بازویی و شاخه‌های سیاتیک L4-S3",
    treatment: "آزادسازی مسیر عصب از فشار مهره‌ای و کاهش التهاب بافتی"
  },
  heart: {
    name: "قلب و قوس آئورت (Heart & Aorta)",
    region: "سیستم گردش خون",
    symptoms: "تنش قفسه سینه ناشی از استرس، گرفتگی عضلات سینه‌ای و پشتی بالایی",
    nerves: "اعصاب سمپاتیک T1-T4 و عصب واگ",
    treatment: "آرام‌سازی سیستم عصبی خودمختار با انرژی درمانی و اصلاح پوسچر T1-T5"
  },
  lungs: {
    name: "نای، برونش‌ها و ریه‌ها (Lungs & Trachea)",
    region: "دستگاه تنفس",
    symptoms: "تنفس سطحی در افراد دارای قوز پشتی یا استرس مزمن",
    nerves: "عصب فرنیک (C3-C5) و شاخه‌های پشتی T2-T6",
    treatment: "بهبود تحرک دنده‌ها و مهره‌های پشتی برای افزایش ظرفیت تنفسی"
  },
  diaphragm: {
    name: "دیافراگم (Diaphragm)",
    region: "عضله اصلی تنفس",
    symptoms: "اسپاسم زیر دنده‌ها، تنفس بریده، تنش عصبی و رفلاکس",
    nerves: "عصب فرنیک (C3-C5)",
    treatment: "رهاسازی دیافراگم و تنفس عمیق هماهنگ با انرژی درمانی"
  },
  digestive: {
    name: "کبد، معده، طحال و روده‌ها (Digestive System)",
    region: "حفره شکمی",
    symptoms: "اسپاسم دیافراگم، نفخ عصبی و ارتباط با مهره‌های میانی و پایینی پشت",
    nerves: "اعصاب اسپلانکنیک (T5-T12) و عصب واگ",
    treatment: "کاهش تنش احشایی و تنظیم مهره‌های T6 تا L1"
  },
  kidneys: {
    name: "کلیه‌ها، حالب‌ها و مثانه (Urinary System)",
    region: "ناحیه پشتی-کمری و کف لگن",
    symptoms: "درد مبهم پهلو که گاهی با کمردرد عضلانی اشتباه گرفته می‌شود",
    nerves: "شاخه‌های T10-L1 و شبکه لگنی",
    treatment: "تشخیص افتراقی دقیق بین درد کلیوی و اسپاسم عضلانی-مهره‌ای"
  },
  chakra: {
    name: "۷ مرکز انرژی بدن (چاکراها)",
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

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch (err) {
    canvasHost.innerHTML =
      '<div style="padding:2rem;text-align:center;color:var(--text-muted);">مرورگر شما از WebGL پشتیبانی نمی‌کند یا غیرفعال است.</div>';
    return;
  }

  const scene = new THREE.Scene();
  const width = canvasHost.clientWidth || 640;
  const height = canvasHost.clientHeight || 540;
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.set(0, 1.32, 3.75);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  canvasHost.innerHTML = "";
  canvasHost.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.target.set(0, 1.12, 0);
  controls.minDistance = 0.75;
  controls.maxDistance = 6.5;

  // Lighting
  scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.25));
  const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.4);
  keyLight.position.set(2.5, 4.5, 3.5);
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.55);
  fillLight.position.set(-2.5, 1.5, 2.5);
  scene.add(fillLight);

  const rimLight = new THREE.DirectionalLight(0x5eead4, 0.7);
  rimLight.position.set(-2.5, 2.5, -3);
  scene.add(rimLight);

  // Material Factories
  const boneMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xebe6da,
      roughness: 0.4,
      metalness: 0.06
    });
  const discMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.3,
      transparent: true,
      opacity: 0.85
    });
  const nerveMat = () =>
    new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0x854d0e,
      emissiveIntensity: 0.38,
      roughness: 0.28
    });
  const muscleMat = () =>
    new THREE.MeshPhysicalMaterial({
      color: 0xb91c1c,
      roughness: 0.42,
      clearcoat: 0.18,
      transparent: true,
      opacity: 0.2,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  const organMat = (hex, opacity = 0.9) =>
    new THREE.MeshStandardMaterial({
      color: hex,
      roughness: 0.34,
      transparent: opacity < 1,
      opacity
    });

  const bodyRoot = new THREE.Group();
  scene.add(bodyRoot);

  // Subtle anatomical pedestal ring
  const pedestal = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.455, 56),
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
    mesh.userData.origEmissive = mesh.material.emissive ? mesh.material.emissive.getHex() : 0x000000;
    selectableMeshes.push(mesh);
    return mesh;
  };

  // 1. SKULL (Cranium + Cheekbones + Jaw + Nasal bridge + Eye sockets)
  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.148, 26, 22), boneMat());
  cranium.scale.set(0.86, 1.06, 1.0);
  cranium.position.set(0, 2.1, 0.0);
  register(cranium, "skull");
  subParts.skull.add(cranium);

  const jaw = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.058, 0.11, 14), boneMat());
  jaw.scale.set(0.95, 1, 1.05);
  jaw.position.set(0, 1.95, 0.045);
  register(jaw, "skull");
  subParts.skull.add(jaw);

  [-1, 1].forEach((side) => {
    const orbit = new THREE.Mesh(new THREE.TorusGeometry(0.028, 0.008, 8, 16), boneMat());
    orbit.position.set(side * 0.045, 2.07, 0.125);
    orbit.rotation.y = side * 0.18;
    register(orbit, "skull");
    subParts.skull.add(orbit);
  });

  const nasal = new THREE.Mesh(new THREE.ConeGeometry(0.016, 0.045, 6), boneMat());
  nasal.position.set(0, 2.04, 0.145);
  nasal.rotation.x = 0.25;
  register(nasal, "skull");
  subParts.skull.add(nasal);

  // 2. SPINE (24 Vertebrae with Transverse & Spinous Processes + Discs + Sacrum + Coccyx)
  const spineCurveZ = (t) => {
    if (t > 0.72) return 0.022 * Math.sin(((t - 0.72) / 0.28) * Math.PI);
    if (t > 0.28) return -0.055 * Math.sin(((t - 0.28) / 0.44) * Math.PI);
    return 0.04 * Math.sin((t / 0.28) * Math.PI);
  };

  const totalVertebrae = 24;
  for (let i = 0; i < totalVertebrae; i++) {
    const t = i / (totalVertebrae - 1);
    const y = 1.02 + t * 0.85;
    const z = spineCurveZ(t) - 0.04;

    let partId = "lumbar";
    let radius = 0.052;
    if (i >= 17) {
      partId = "cervical";
      radius = 0.034;
    } else if (i >= 5) {
      partId = "thoracic";
      radius = 0.043;
    }

    const vBody = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 1.04, 0.024, 16), boneMat());
    vBody.position.set(0, y, z);
    register(vBody, partId);
    layers.spine.add(vBody);

    // Transverse processes (left & right wings)
    const transverse = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.7, 0.012, 0.014), boneMat());
    transverse.position.set(0, y, z - radius * 0.45);
    register(transverse, partId);
    layers.spine.add(transverse);

    // Spinous process
    const spinous = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.016, 0.052), boneMat());
    spinous.position.set(0, y - 0.005, z - radius - 0.014);
    spinous.rotation.x = 0.35;
    register(spinous, partId);
    layers.spine.add(spinous);

    if (i < totalVertebrae - 1) {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.95, radius * 0.95, 0.009, 14), discMat());
      disc.position.set(0, y + 0.018, z);
      register(disc, "disc");
      layers.spine.add(disc);
    }
  }

  const sacrum = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 6), boneMat());
  sacrum.rotation.x = Math.PI;
  sacrum.scale.set(1.1, 1, 0.45);
  sacrum.position.set(0, 0.91, -0.05);
  register(sacrum, "sacrum");
  layers.spine.add(sacrum);

  const coccyx = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.05, 6), boneMat());
  coccyx.rotation.x = Math.PI - 0.25;
  coccyx.position.set(0, 0.81, -0.04);
  register(coccyx, "sacrum");
  layers.spine.add(coccyx);

  // 3. PELVIS (Iliac crests + Pubic arch)
  [-1, 1].forEach((side) => {
    const ilium = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.03, 10, 22, Math.PI * 1.15), boneMat());
    ilium.position.set(side * 0.13, 0.93, -0.01);
    ilium.rotation.set(0.35, side * 0.5, side * -0.4);
    register(ilium, "sacrum");
    subParts.pelvis.add(ilium);
  });
  const pubis = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.15, 8), boneMat());
  pubis.rotation.z = Math.PI / 2;
  pubis.position.set(0, 0.84, 0.06);
  register(pubis, "sacrum");
  subParts.pelvis.add(pubis);

  // 4. RIBCAGE (Sternum + 10 pairs of curved ribs + Scapulae)
  const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.27, 0.02), boneMat());
  sternum.position.set(0, 1.56, 0.135);
  register(sternum, "ribcage");
  subParts.ribcage.add(sternum);

  for (let r = 0; r < 10; r++) {
    const ry = 1.72 - r * 0.036;
    const rx = 0.135 + Math.sin((r / 9) * Math.PI) * 0.075;
    const rz = 0.095 + Math.sin((r / 9) * Math.PI) * 0.045;
    [-1, 1].forEach((side) => {
      const ribCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(side * 0.03, ry + 0.01, -0.05),
        new THREE.Vector3(side * rx, ry - 0.01, 0.01),
        new THREE.Vector3(side * (r < 7 ? 0.025 : 0.08), ry - 0.025, rz + 0.035)
      ]);
      const rib = new THREE.Mesh(new THREE.TubeGeometry(ribCurve, 16, 0.0095, 7, false), boneMat());
      register(rib, "ribcage");
      subParts.ribcage.add(rib);
    });
  }

  // Scapulae (shoulder blades)
  [-1, 1].forEach((side) => {
    const scapula = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.16, 3), boneMat());
    scapula.rotation.set(0.15, side * 0.2, Math.PI + side * 0.15);
    scapula.scale.set(0.95, 1, 0.22);
    scapula.position.set(side * 0.14, 1.63, -0.1);
    register(scapula, "arms");
    subParts.arms.add(scapula);

    const clavicle = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.22, 10), boneMat());
    clavicle.rotation.z = side * (Math.PI / 2 - 0.12);
    clavicle.position.set(side * 0.13, 1.76, 0.09);
    register(clavicle, "arms");
    subParts.arms.add(clavicle);
  });

  // 5. ARMS (Shoulder, Humerus, Radius & Ulna, Hand + Fingers)
  [-1, 1].forEach((side) => {
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 12), boneMat());
    shoulder.position.set(side * 0.25, 1.73, 0.0);
    register(shoulder, "arms");
    subParts.arms.add(shoulder);

    const humerus = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.018, 0.34, 10), boneMat());
    humerus.position.set(side * 0.27, 1.54, 0.0);
    humerus.rotation.z = side * -0.08;
    register(humerus, "arms");
    subParts.arms.add(humerus);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), boneMat());
    elbow.position.set(side * 0.285, 1.36, 0.0);
    register(elbow, "arms");
    subParts.arms.add(elbow);

    // Radius & Ulna (two forearm bones)
    [-0.009, 0.009].forEach((offset) => {
      const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.009, 0.29, 8), boneMat());
      bone.position.set(side * 0.3 + offset, 1.21, 0.03);
      bone.rotation.z = side * -0.05;
      bone.rotation.x = -0.12;
      register(bone, "arms");
      subParts.arms.add(bone);
    });

    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.07, 0.02), boneMat());
    palm.position.set(side * 0.31, 1.03, 0.05);
    register(palm, "arms");
    subParts.arms.add(palm);

    for (let f = -1; f <= 2; f++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0035, 0.055, 6), boneMat());
      finger.position.set(side * 0.31 + f * 0.011, 0.97, 0.055);
      register(finger, "arms");
      subParts.arms.add(finger);
    }
  });

  // 6. LEGS (Hip, Femur, Patella, Tibia & Fibula, Foot)
  [-1, 1].forEach((side) => {
    const hip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 12), boneMat());
    hip.position.set(side * 0.13, 0.86, 0.0);
    register(hip, "legs");
    subParts.legs.add(hip);

    const femur = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.023, 0.44, 12), boneMat());
    femur.position.set(side * 0.12, 0.62, 0.0);
    femur.rotation.z = side * 0.04;
    register(femur, "legs");
    subParts.legs.add(femur);

    const knee = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 12), boneMat());
    knee.position.set(side * 0.11, 0.39, 0.0);
    register(knee, "legs");
    subParts.legs.add(knee);

    const patella = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), boneMat());
    patella.scale.set(1, 1, 0.55);
    patella.position.set(side * 0.11, 0.395, 0.032);
    register(patella, "legs");
    subParts.legs.add(patella);

    // Tibia & Fibula
    const tibia = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.017, 0.4, 10), boneMat());
    tibia.position.set(side * 0.105, 0.18, 0.0);
    register(tibia, "legs");
    subParts.legs.add(tibia);

    const fibula = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.007, 0.38, 8), boneMat());
    fibula.position.set(side * 0.135, 0.18, -0.008);
    register(fibula, "legs");
    subParts.legs.add(fibula);

    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.032, 0.16), boneMat());
    foot.position.set(side * 0.11, -0.02, 0.045);
    register(foot, "legs");
    subParts.legs.add(foot);
  });

  // 7. NERVOUS SYSTEM (Brain, Cerebellum, Spinal Cord, Nerve Roots, Brachial Plexus, Sciatic)
  [-1, 1].forEach((side) => {
    const hemisphere = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 16), organMat(0xf472b6, 0.9));
    hemisphere.scale.set(0.68, 0.92, 1.12);
    hemisphere.position.set(side * 0.04, 2.12, 0.0);
    register(hemisphere, "brain");
    layers.nerves.add(hemisphere);
  });

  const cerebellum = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), organMat(0xec4899, 0.9));
  cerebellum.scale.set(1.25, 0.75, 0.85);
  cerebellum.position.set(0, 2.02, -0.055);
  register(cerebellum, "brain");
  layers.nerves.add(cerebellum);

  const spinalCord = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.01, 0.98, 10), nerveMat());
  spinalCord.position.set(0, 1.48, -0.045);
  register(spinalCord, "nerves");
  layers.nerves.add(spinalCord);

  for (let i = 0; i < 18; i++) {
    const ny = 1.84 - i * 0.05;
    [-1, 1].forEach((side) => {
      const root = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0035, 0.14, 6), nerveMat());
      root.rotation.z = side * (Math.PI / 2 - 0.32);
      root.position.set(side * 0.065, ny - 0.02, -0.03);
      register(root, "nerves");
      layers.nerves.add(root);
    });
  }

  // Brachial plexus into arms
  [-1, 1].forEach((side) => {
    const armNerve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.03, 1.76, -0.03),
      new THREE.Vector3(side * 0.24, 1.71, 0.0),
      new THREE.Vector3(side * 0.29, 1.35, 0.01),
      new THREE.Vector3(side * 0.31, 1.05, 0.045)
    ]);
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(armNerve, 20, 0.0055, 7, false), nerveMat());
    register(mesh, "nerves");
    layers.nerves.add(mesh);
  });

  // Sciatic Nerves
  [-1, 1].forEach((side) => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.03, 0.96, -0.04),
      new THREE.Vector3(side * 0.13, 0.82, -0.03),
      new THREE.Vector3(side * 0.12, 0.42, -0.02),
      new THREE.Vector3(side * 0.11, 0.06, -0.01)
    ]);
    const sciatic = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.0085, 8, false), nerveMat());
    register(sciatic, "nerves");
    layers.nerves.add(sciatic);
  });

  // 8. INTERNAL ORGANS (Trachea, Lungs, Heart+Aorta, Diaphragm, Liver+Gallbladder, Stomach, Spleen, Colon, Small Intestine, Kidneys, Bladder)
  const trachea = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.22, 12), organMat(0x93c5fd, 0.85));
  trachea.position.set(0, 1.76, 0.035);
  register(trachea, "lungs");
  layers.organs.add(trachea);

  const heart = new THREE.Mesh(new THREE.SphereGeometry(0.055, 18, 18), organMat(0xe11d48));
  heart.scale.set(0.95, 1.15, 0.85);
  heart.position.set(0.025, 1.56, 0.048);
  register(heart, "heart");
  layers.organs.add(heart);

  const aorta = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.011, 0.56, 10), organMat(0xbe123c));
  aorta.position.set(0.015, 1.32, 0.005);
  register(aorta, "heart");
  layers.organs.add(aorta);

  [-1, 1].forEach((side) => {
    const lung = new THREE.Mesh(new THREE.SphereGeometry(0.082, 18, 18), organMat(0xfb7185, 0.86));
    lung.scale.set(0.84, 1.55, 0.85);
    lung.position.set(side * 0.095, 1.57, 0.02);
    register(lung, "lungs");
    layers.organs.add(lung);
  });

  const diaphragm = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), organMat(0xd97706, 0.55));
  diaphragm.scale.set(1.05, 0.38, 0.72);
  diaphragm.position.set(0, 1.4, 0.025);
  register(diaphragm, "diaphragm");
  layers.organs.add(diaphragm);

  const liver = new THREE.Mesh(new THREE.SphereGeometry(0.076, 16, 16), organMat(0x9f1239));
  liver.scale.set(1.35, 0.75, 0.85);
  liver.position.set(-0.06, 1.35, 0.045);
  register(liver, "digestive");
  layers.organs.add(liver);

  const gallbladder = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), organMat(0x16a34a));
  gallbladder.scale.set(0.8, 1.3, 0.8);
  gallbladder.position.set(-0.045, 1.29, 0.075);
  register(gallbladder, "digestive");
  layers.organs.add(gallbladder);

  const stomach = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 16), organMat(0xf59e0b));
  stomach.scale.set(1.12, 0.85, 0.85);
  stomach.position.set(0.06, 1.33, 0.048);
  register(stomach, "digestive");
  layers.organs.add(stomach);

  const spleen = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), organMat(0x7e22ce));
  spleen.scale.set(0.8, 1.2, 0.8);
  spleen.position.set(0.125, 1.35, 0.0);
  register(spleen, "digestive");
  layers.organs.add(spleen);

  // Colon frame + Small intestine
  const colonCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.085, 1.05, 0.045),
    new THREE.Vector3(-0.09, 1.24, 0.045),
    new THREE.Vector3(0.09, 1.24, 0.05),
    new THREE.Vector3(0.09, 1.04, 0.045),
    new THREE.Vector3(0, 0.98, 0.03)
  ]);
  const colon = new THREE.Mesh(new THREE.TubeGeometry(colonCurve, 28, 0.022, 10, false), organMat(0xd97706, 0.88));
  register(colon, "digestive");
  layers.organs.add(colon);

  const intestines = new THREE.Mesh(new THREE.TorusKnotGeometry(0.058, 0.018, 48, 8, 2, 3), organMat(0xfbbf24));
  intestines.scale.set(1.1, 1.05, 0.65);
  intestines.position.set(0, 1.13, 0.045);
  register(intestines, "digestive");
  layers.organs.add(intestines);

  [-1, 1].forEach((side) => {
    const kidney = new THREE.Mesh(new THREE.SphereGeometry(0.032, 14, 14), organMat(0x881337));
    kidney.scale.set(0.8, 1.35, 0.7);
    kidney.position.set(side * 0.075, 1.27, -0.02);
    register(kidney, "kidneys");
    layers.organs.add(kidney);
  });

  const bladder = new THREE.Mesh(new THREE.SphereGeometry(0.034, 12, 12), organMat(0xf43f5e, 0.85));
  bladder.scale.set(1.05, 0.85, 0.9);
  bladder.position.set(0, 0.91, 0.048);
  register(bladder, "kidneys");
  layers.organs.add(bladder);

  // 9. SCULPTED ANATOMICAL MUSCLE LAYER (Zygote-style translucent musculature)
  const torsoProfile = [
    new THREE.Vector2(0.01, 0.86),
    new THREE.Vector2(0.165, 0.92),
    new THREE.Vector2(0.145, 1.15),
    new THREE.Vector2(0.185, 1.48),
    new THREE.Vector2(0.215, 1.72),
    new THREE.Vector2(0.075, 1.82),
    new THREE.Vector2(0.068, 1.94)
  ];
  const torsoShell = new THREE.Mesh(new THREE.LatheGeometry(torsoProfile, 28), muscleMat());
  torsoShell.scale.set(1.08, 1, 0.68);
  layers.muscles.add(torsoShell);

  const headShell = new THREE.Mesh(new THREE.SphereGeometry(0.165, 24, 20), muscleMat());
  headShell.scale.set(0.9, 1.12, 1.0);
  headShell.position.set(0, 2.08, 0.01);
  layers.muscles.add(headShell);

  // Pectorals, Deltoids, Biceps, Quads
  [-1, 1].forEach((side) => {
    const pec = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), muscleMat());
    pec.scale.set(1.15, 0.85, 0.52);
    pec.position.set(side * 0.09, 1.61, 0.115);
    layers.muscles.add(pec);

    const deltoid = new THREE.Mesh(new THREE.SphereGeometry(0.062, 14, 14), muscleMat());
    deltoid.scale.set(0.9, 1.25, 0.9);
    deltoid.position.set(side * 0.245, 1.71, 0.0);
    layers.muscles.add(deltoid);

    const bicep = new THREE.Mesh(new THREE.SphereGeometry(0.042, 12, 12), muscleMat());
    bicep.scale.set(0.85, 2.6, 0.85);
    bicep.position.set(side * 0.275, 1.52, 0.01);
    bicep.rotation.z = side * -0.08;
    layers.muscles.add(bicep);

    const quad = new THREE.Mesh(new THREE.SphereGeometry(0.066, 14, 14), muscleMat());
    quad.scale.set(0.92, 3.1, 0.95);
    quad.position.set(side * 0.12, 0.63, 0.01);
    quad.rotation.z = side * 0.04;
    layers.muscles.add(quad);

    const calf = new THREE.Mesh(new THREE.SphereGeometry(0.046, 12, 12), muscleMat());
    calf.scale.set(0.85, 2.7, 0.95);
    calf.position.set(side * 0.115, 0.24, -0.02);
    layers.muscles.add(calf);
  });

  // Rectus abdominis (6-pack)
  for (let row = 0; row < 3; row++) {
    [-1, 1].forEach((side) => {
      const ab = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), muscleMat());
      ab.scale.set(0.9, 1.05, 0.45);
      ab.position.set(side * 0.045, 1.37 - row * 0.09, 0.11);
      layers.muscles.add(ab);
    });
  }

  // 10. 7 ENERGY CENTERS (CHAKRAS)
  const chakraSpecs = [
    { y: 0.92, color: 0xef4444 },
    { y: 1.08, color: 0xf97316 },
    { y: 1.28, color: 0xeab308 },
    { y: 1.54, color: 0x22c55e },
    { y: 1.80, color: 0x06b6d4 },
    { y: 2.08, color: 0x6366f1 },
    { y: 2.27, color: 0xa855f7 }
  ];
  const chakraMeshes = [];
  chakraSpecs.forEach((c) => {
    const orb = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 16, 16),
      new THREE.MeshBasicMaterial({ color: c.color, transparent: true, opacity: 0.92 })
    );
    orb.position.set(0, c.y, 0.03);
    register(orb, "chakra");
    layers.chakras.add(orb);
    chakraMeshes.push(orb);
  });

  // Raycaster
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = { x: 0, y: 0 };

  const highlightPart = (partId) => {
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
    if (Math.hypot(dx, dy) > 6) return;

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

  // Zygote-style Layer Opacity Sliders
  rootEl.querySelectorAll("[data-layer-opacity]").forEach((slider) => {
    slider.addEventListener("input", () => {
      const key = slider.dataset.layerOpacity;
      const pct = Number(slider.value);
      const valEl = rootEl.querySelector(`[data-opacity-val="${key}"]`);
      if (valEl) valEl.textContent = `${pct}%`;

      const group = layers[key];
      if (!group) return;
      group.visible = pct > 0;
      const alpha = pct / 100;
      group.traverse((obj) => {
        if (obj.isMesh && obj.material) {
          obj.material.transparent = alpha < 0.99 || key === "muscles";
          obj.material.opacity = alpha;
          obj.material.depthWrite = alpha > 0.85 && key !== "muscles";
          obj.material.needsUpdate = true;
        }
      });
    });
  });

  // Quick Search inside Clinical Data
  const searchInput = rootEl.querySelector("[data-anatomy-search]");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      if (!q) return;
      const match = Object.entries(CLINICAL_DATA).find(
        ([id, d]) =>
          id.includes(q) ||
          d.name.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.symptoms.toLowerCase().includes(q)
      );
      if (match) {
        highlightPart(match[0]);
      }
    });
  }

  rootEl.querySelectorAll("[data-layer-toggle]").forEach((input) => {
    input.addEventListener("change", () => {
      const key = input.dataset.layerToggle;
      if (layers[key]) layers[key].visible = input.checked;
      if (subParts[key]) subParts[key].visible = input.checked;
    });
  });

  let camTween = null;
  const presets = {
    full: { pos: [0, 1.32, 3.75], target: [0, 1.12, 0] },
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

  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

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
