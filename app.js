/* عروس القناة */
(function () {
  "use strict";

  /* ---------- شريط التقدم والنقط ---------- */
  var progress = document.getElementById("progress-bar");
  var sections = Array.prototype.slice.call(document.querySelectorAll(".section"));
  var dotsNav = document.getElementById("side-dots");

  sections.forEach(function (sec) {
    if (!sec.id) return;
    var a = document.createElement("a");
    a.href = "#" + sec.id;
    a.setAttribute("data-label", sec.getAttribute("data-title") || sec.id);
    dotsNav.appendChild(a);
  });
  var dots = Array.prototype.slice.call(dotsNav.children);

  /* ---------- شريط التنقل ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("#site-nav .nav-links a, #nav-mobile a"));
  var burger = document.getElementById("nav-burger");
  var navMobile = document.getElementById("nav-mobile");
  if (burger && navMobile) {
    burger.addEventListener("click", function () {
      var willOpen = navMobile.hidden;
      navMobile.hidden = !willOpen;
      burger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    navMobile.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        navMobile.hidden = true;
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    progress.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    var idx = 0;
    sections.forEach(function (sec, i) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) idx = i;
    });
    dots.forEach(function (d, i) { d.classList.toggle("active", i === idx); });
    var activeId = sections[idx] && sections[idx].id ? "#" + sections[idx].id : "";
    navLinks.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === activeId); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- ظهور العناصر ---------- */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: 0.18 });
  document.querySelectorAll(".reveal,.tl-item").forEach(function (el) { io.observe(el); });
  /* عناصر الهيرو ظاهرة دايمًا من أول لحظة */
  document.querySelectorAll("#hero .reveal").forEach(function (el) { el.classList.add("in"); });

  /* لما الصفحة تتفتح على قسم معين (anchor)، نظهر العناصر فورًا */
  if (/^#(story|landmarks|mango|fish|darawish|map|quiz|credits)$/.test(location.hash)) {
    document.documentElement.style.scrollBehavior = "auto";
    document.querySelectorAll(".reveal,.tl-item").forEach(function (el) {
      el.style.transition = "none"; el.style.opacity = 1; el.style.transform = "none";
      el.classList.add("in");
    });
  }

  /* ---------- المودالات ---------- */
  var MODALS = {
    "m-timsah": {
      img: "photos/timsah.jpg",
      title: "بحيرة التمساح",
      body: [
        "بحيرة طبيعية مساحتها حوالي 14 كيلومتر مربع في قلب المدينة، واسمها جاي من التماسيح اللي عاشت فيها قديمًا. القناة بتعدي منها، فهي جزء حي من مجرى الملاحة العالمي.",
        "على ضفافها أشهر شواطئ الإسماعيلية: الفيروز والتعاون والملاحة، وطريق البلاجات المشهور بالمشي والصيد والتنزه وقت الغروب."
      ]
    },
    "m-museum": {
      img: "photos/museum.jpg",
      title: "متحف آثار الإسماعيلية",
      body: [
        "أقدم متحف إقليمي في مصر. بدأ سنة 1911، ومبناه الحالي على شكل صرح فرعوني اتفتح للجمهور سنة 1934.",
        "فيه قطع من كل العصور، من الفرعوني لعصر محمد علي، وكتير منها اتلاقت أثناء حفر قناة السويس وفي مواقع القناة وسيناء."
      ]
    },
    "m-lesseps": {
      img: "photos/lesseps.jpg",
      title: "بيت ديليسبس",
      body: [
        "فيلا على الطراز الريفي الأوروبي اتبنت مع بداية حفر القناة (حوالي 1862)، وعاش فيها المهندس الفرنسي فرديناند ديليسبس صاحب امتياز حفر قناة السويس وهو بيتابع الشغل.",
        "لسه محتفظة بعربته اللي كانت تجرها الخيول، وخرائط ورسوم الحفر، ونموذج من دعوة حفل افتتاح القناة سنة 1869، وترمومتر مركب من زمان ولسه شغال.",
        "ملحوظة: المكان حاليا مش مفتوح للزيارة العامة.",
        "warn"
      ]
    },
    "m-malaha": {
      img: "photos/malaha.jpg",
      title: "جناين الملاحة وطريق نمرة 6",
      body: [
        "أجمل حتة مشوار في المدينة: حدائق الملاحة المطلة على القناة جنب معدية نمرة 6، نخيل وأشجار وهوا عليل.",
        "طريق نمرة 6 فيه مبنى الإرشاد الشهير ونادي الجولف وكافيتريات على المية، والمعدية اللي بتوصل بين ضفتين القناة."
      ]
    },
    "m-qantara": {
      img: "photos/bridge.jpg",
      title: "القنطرة وفايد والتل الكبير",
      body: [
        "القنطرة شرق فيها قلاع من العصرين البطلمي والروماني زي قلعة سيلا، ومقابر الكومنولث. وفوق القناة هناك الكوبري المعلق اللي بيربط إفريقيا بآسيا.",
        "فايد على البحيرات المرة، صيد وشواطئ هادية. والتل الكبير وأبو صوير والقصاصين قلب المحافظة الزراعي وبساتينها."
      ]
    },
    "m-irshad": {
      img: "photos/irshad.jpg",
      title: "مبنى الإرشاد.. مقر الهيئة",
      body: [
        "مبنى الإرشاد على شط بحيرة التمساح هو المقر الرئيسي لهيئة قناة السويس، وعنوان الهيئة الرسمي لحد النهاردة: مبنى الإرشاد، الإسماعيلية.",
        "اتبنى سنة 1963 مقرًا لرئاسة إرشاد السفن في المجرى الملاحي، وفي 5 يونيو 1975 افتتحه الرئيس السادات مقرًا رئيسيًا للهيئة بعد عودتها للمدينة.",
        "ومن قدامه بالظبط بتعدي سفن العالم كلها، فمفيش مبنى في مصر بيشوف الحركة دي كل يوم زيه."
      ]
    },
    "m-tabia": {
      img: "photos/tabia.jpg",
      title: "طابية عرابي.. خنادق التل الكبير",
      body: [
        "في صيف 1882 اتمركز جيش أحمد عرابي عند التل الكبير في غرب المحافظة، وحفر خط دفاعه الرئيسي: خنادق وطابيات على رؤوس الهضاب، ومعاها حوالي 60 مدفع.",
        "ليلة 13 سبتمبر 1882 تحركت القوات البريطانية بقيادة الجنرال وُلزلي في الضلمة، وهجمت مع الفجر في مفاجأة كاملة، وانهارت الدفاعات وبكده انتهت الثورة العرابية.",
        "الصورة اللي فوق حقيقية من الخنادق نفسها، متصورة بين 1882 و1885، ومحفوظة في رايكس ميوزيوم بهولندا."
      ]
    },
    "m-cemetery": {
      img: "photos/cemetery.jpg",
      title: "مقابر الكومنولث بفايد",
      body: [
        "على مشارف فايد جنب البحيرات المرة، مقبرة فايد الحربية بتضم 1174 قبر محدد لجنود من الكومنولث ماتوا في الحرب العالمية التانية.",
        "المقبرة اتفتحت في يونيو 1941 لدفن قتلى المستشفيات العسكرية الكتير اللي كانت في المنطقة، وفضلت مستخدمة لحد انسحاب آخر القوات من مصر، وآخر دفنة كانت سنة 1955.",
        "المقبرة ونصبها تحت رعاية لجنة مقابر حرب الكومنولث لحد النهاردة، ومدخلها المقوس من أشهر معالم فايد."
      ]
    },
    "m-october": {
      img: "photos/abuatwa.jpg",
      title: "أبو عطوة وتبة الشجرة",
      body: [
        "في أكتوبر 1973، القوات المسلحة وأهل الإسماعيلية تصدوا لمحاولة اقتحام المدينة عند قرية أبو عطوة، ومتحف الدبابات هناك بيخلد المعركة لحد النهاردة.",
        "وعلى بعد كيلومترات، تبة الشجرة كانت أحصن نقطة على خط بارليف، ودلوقتي متحف مفتوح تقدر تمشي فيه وتشوف الدبابات وغرف القيادة والمبيت زي ما اتسابت."
      ]
    }
  };

  var backdrop = document.getElementById("modal-backdrop");
  var modalBody = document.getElementById("modal-body");

  function openModal(key) {
    var m = MODALS[key];
    if (!m) return;
    var html = "";
    if (m.img) html += '<img src="' + m.img + '" alt="">';
    html += '<div class="modal-text"><h3>' + m.title + "</h3>";
    var warnIdx = m.body.indexOf("warn");
    m.body.forEach(function (p, idx) {
      if (p === "warn") return;
      if (warnIdx !== -1 && idx === warnIdx - 1) {
        html += '<p class="warn">' + p + "</p>";
      } else {
        html += "<p>" + p + "</p>";
      }
    });
    html += "</div>";
    modalBody.innerHTML = html;
    backdrop.hidden = false;
    requestAnimationFrame(function () { backdrop.classList.add("show"); });
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    backdrop.classList.remove("show");
    setTimeout(function () { backdrop.hidden = true; }, 300);
    document.body.style.overflow = "";
  }
  document.querySelectorAll("[data-modal]").forEach(function (b) {
    b.addEventListener("click", function () { openModal(b.getAttribute("data-modal")); });
  });
  document.getElementById("modal-close").addEventListener("click", closeModal);
  backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !backdrop.hidden) closeModal(); });

  /* ---------- مودال حقوق الصور ---------- */
  var creditsBtn = document.getElementById("credits-open");
  var creditsTpl = document.getElementById("credits-content");
  if (creditsBtn && creditsTpl) {
    creditsBtn.addEventListener("click", function () {
      modalBody.innerHTML = '<div class="modal-text credits-modal">' + creditsTpl.innerHTML + "</div>";
      backdrop.hidden = false;
      requestAnimationFrame(function () { backdrop.classList.add("show"); });
      document.body.style.overflow = "hidden";
    });
  }

  /* ---------- الخريطة التفاعلية (Leaflet + OpenStreetMap) ---------- */
  var CENTERS = [
    { name: "الإسماعيلية (العاصمة)", lat: 30.5833, lng: 32.2667, capital: true,
      info: "عاصمة المحافظة وقلبها، على الضفة الشمالية الغربية لبحيرة التمساح، فيها مقر هيئة قناة السويس وأغلب المعالم." },
    { name: "القنطرة شرق", lat: 30.8636, lng: 32.3252,
      info: "على الضفة الشرقية للقناة، وفيها قلاع أثرية من العصرين البطلمي والروماني زي قلعة سيلا، ومقابر الكومنولث." },
    { name: "القنطرة غرب", lat: 30.8551, lng: 32.3096,
      info: "بقايا المدينة القديمة غرب القناة، ومنطقتها كانت ممر القوافل التجارية في وادي الطميلات." },
    { name: "فايد", lat: 30.3261, lng: 32.2986,
      info: "على البحيرات المرة جنوب المدينة، مشهورة بالصيد والشواطئ الهادية ومناطق الفنارة وأبو سلطان." },
    { name: "القصاصين الجديدة", lat: 30.5667, lng: 31.9333,
      info: "مركز زراعي غرب المدينة، منطقته من أعرق مناطق الاستصلاح الزراعي على ترعة الإسماعيلية." },
    { name: "أبو صوير", lat: 30.5633, lng: 32.1155,
      info: "غرب المحافظة، وفيها تل المسخوطة الأثري، موقع مدينة برأتوم عاصمة المقاطعة في العصور القديمة." },
    { name: "التل الكبير", lat: 30.5456, lng: 31.7781,
      info: "أقصى غرب المحافظة على طريق القاهرة، مدينة زراعية كبيرة وليها تاريخ في حروب المنطقة." }
  ];
  var mapInfo = document.getElementById("map-info");
  function setMapInfo(name, info) {
    mapInfo.style.opacity = 0;
    setTimeout(function () {
      mapInfo.innerHTML = "<strong>" + name + "</strong><br>" + info;
      mapInfo.style.opacity = 1;
    }, 180);
  }
  var mapEl = document.getElementById("gov-map");
  var mapFallback = document.getElementById("map-fallback");
  function showMapFallback() {
    if (mapEl) mapEl.style.display = "none";
    if (!mapFallback) return;
    var html = "<p><strong>الخريطة التفاعلية مش ظاهرة دلوقتي</strong><br>دي المراكز السبعة وحكاية كل واحد فيها:</p><ul>";
    CENTERS.forEach(function (c) {
      html += "<li><strong>" + c.name + ":</strong> " + c.info + "</li>";
    });
    mapFallback.innerHTML = html + "</ul>";
    mapFallback.hidden = false;
  }
  function initLeafletMap() {
    if (!mapEl || !window.L) { if (mapEl) showMapFallback(); return; }
    var tileFailed = false;
    var govMap = L.map(mapEl, { scrollWheelZoom: false });
    govMap.attributionControl.setPrefix(false);
    var tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">مساهمو OpenStreetMap</a>'
    });
    tiles.on("tileerror", function () {
      if (!tileFailed) { tileFailed = true; showMapFallback(); }
    });
    tiles.addTo(govMap);
    var points = [];
    CENTERS.forEach(function (c) {
      var marker = L.circleMarker([c.lat, c.lng], {
        radius: c.capital ? 12 : 9,
        color: "#0b3d91", weight: 3,
        fillColor: c.capital ? "#ffc21a" : "#f0a500", fillOpacity: 0.95
      });
      marker.bindPopup("<strong>" + c.name + "</strong><br>" + c.info);
      marker.on("click", function () { setMapInfo(c.name, c.info); });
      marker.addTo(govMap);
      points.push([c.lat, c.lng]);
    });
    govMap.fitBounds(points, { padding: [30, 30] });
  }
  /* تحميل Leaflet أول ما قسم الخريطة يقرب من الشاشة، مش مع فتح الصفحة */
  var leafletRequested = false;
  function loadLeafletAndInit() {
    if (leafletRequested) return;
    leafletRequested = true;
    var css = document.createElement("link");
    css.rel = "stylesheet"; css.href = "vendor/leaflet/leaflet.css";
    document.head.appendChild(css);
    var sc = document.createElement("script");
    sc.src = "vendor/leaflet/leaflet.js";
    sc.onload = initLeafletMap;
    sc.onerror = showMapFallback;
    document.body.appendChild(sc);
  }
  if (mapEl) {
    if ("IntersectionObserver" in window) {
      var mapObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { mapObserver.disconnect(); loadLeafletAndInit(); }
        });
      }, { rootMargin: "600px 0px" });
      mapObserver.observe(mapEl);
    } else {
      loadLeafletAndInit();
    }
  }

  /* ---------- الكويز ---------- */
  var QUIZ = [
    { q: "بحيرة التمساح اتسمت كده ليه؟",
      opts: ["عشان شكلها بيضاوي", "عشان التماسيح اللي عاشت فيها قديمًا", "عشان اسم مهندس فرنسي"],
      a: 1 },
    { q: "مدينة الإسماعيلية اتسمت على اسم مين؟",
      opts: ["الخديوي إسماعيل", "سلطان حسين", "سعد زغلول"],
      a: 0 },
    { q: "إيه أشهر فاكهة بتلمع بيها الإسماعيلية؟",
      opts: ["البرتقال", "العنب", "المانجو"],
      a: 2 },
    { q: "\"الدراويش\" لقب مين؟",
      opts: ["النادي الإسماعيلي", "صيادين فايد", "عمال الترعة"],
      a: 0 },
    { q: "قناة السويس الجديدة اتفتحت سنة كام؟",
      opts: ["2010", "2015", "2021"],
      a: 1 }
  ];
  var qi = 0, score = 0;
  var qEl = document.getElementById("quiz-q");
  var optsEl = document.getElementById("quiz-opts");
  var fbEl = document.getElementById("quiz-feedback");
  var progEl = document.getElementById("quiz-progress");
  var boxEl = document.getElementById("quiz-box");
  var resEl = document.getElementById("quiz-result");

  function renderQ() {
    var item = QUIZ[qi];
    qEl.textContent = item.q;
    fbEl.textContent = ""; fbEl.className = "quiz-feedback";
    progEl.textContent = "سؤال " + (qi + 1) + " من " + QUIZ.length;
    optsEl.innerHTML = "";
    item.opts.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.textContent = opt;
      b.addEventListener("click", function () { answer(i, b); });
      optsEl.appendChild(b);
    });
  }
  function answer(i, btn) {
    var item = QUIZ[qi];
    var buttons = optsEl.querySelectorAll("button");
    buttons.forEach(function (b) { b.disabled = true; });
    buttons[item.a].classList.add("correct");
    if (i === item.a) {
      score++;
      fbEl.textContent = "صح عليك!"; fbEl.classList.add("ok");
    } else {
      btn.classList.add("wrong");
      fbEl.textContent = "لأ، الصح: " + item.opts[item.a]; fbEl.classList.add("no");
    }
    setTimeout(function () {
      qi++;
      if (qi < QUIZ.length) renderQ(); else showResult();
    }, 1400);
  }
  function showResult() {
    boxEl.hidden = true;
    resEl.hidden = false;
    document.getElementById("quiz-score").textContent = score + " / " + QUIZ.length;
    var msg;
    if (score === 5) msg = "إسماعيلاوي أصيل! قد البلاجات وقد المانجو.";
    else if (score >= 3) msg = "قريب من القناة.. لسه محتاج مشوار على نمرة 6.";
    else msg = "تعالى خد لفة على البحيرة وتعالى تاني.";
    document.getElementById("quiz-msg").textContent = msg;
  }
  document.getElementById("quiz-restart").addEventListener("click", function () {
    qi = 0; score = 0;
    resEl.hidden = true; boxEl.hidden = false;
    renderQ();
  });
  renderQ();

  /* ---------- صوت السمسمية (تسجيل حقيقي مقدم من صاحب الموقع) ----------
     الخطة: نبدأ التشغيل صامت (muted) فور التحميل، وده مسموح بيه في المتصفحات.
     أول تفاعل حقيقي (لمسة/كليك/زرار) يشغّل الصوت. السكرول بيجرب برضه،
     بس أغلب المتصفحات مش بتعتبره تفاعل، فبنرجع للصامت لو اترفض.
     الفقاعة الصغيرة بتفضل كحل أخير بس. */
  var soundOn = false, userMuted = false, playing = false, audible = false, ramp = null;
  var btn = document.getElementById("sound-toggle");
  var hint = document.getElementById("sound-hint");
  var audio = new Audio("audio/simsimiyya.mp3");
  audio.loop = true;
  audio.preload = "none"; /* التحميل يبدأ مع أول تشغيل، مش مع فتح الصفحة */
  audio.muted = true;
  document.body.appendChild(audio);
  var TARGET_VOL = 0.32;

  /* iOS مش بيسمح بتغيير الصوت برمجيًا؛ بنكشف ده ونشتغل من غير فيد */
  var canSetVolume = true;
  try { audio.volume = 0.5; canSetVolume = (Math.abs(audio.volume - 0.5) < 0.001); } catch (e) { canSetVolume = false; }
  if (canSetVolume) audio.volume = 0;

  function fadeTo(v, done) {
    cancelAnimationFrame(ramp);
    if (!canSetVolume) { if (done) done(); return; }
    var from = audio.volume, t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 900);
      audio.volume = Math.max(0, Math.min(1, from + (v - from) * p));
      if (p < 1) ramp = requestAnimationFrame(step);
      else if (done) done();
    }
    ramp = requestAnimationFrame(step);
  }

  function showHint() {
    if (userMuted || audible) return;
    btn.classList.add("pulse");
    if (hint) hint.hidden = false;
  }
  function hideHint() {
    btn.classList.remove("pulse");
    if (hint) hint.hidden = true;
  }

  /* التشغيل الصامت فور التحميل: مسموح بيه في سفاري وكروم طالما muted */
  function trySilentAutoplay() {
    audio.muted = true;
    var pr;
    try { pr = audio.play(); } catch (e) { pr = null; }
    if (pr && pr.then) {
      pr.then(function () { playing = true; }).catch(function () { playing = false; });
    } else if (pr !== null) {
      playing = !audio.paused;
    }
  }

  function onAudible() {
    audible = true; soundOn = true; playing = true;
    btn.classList.add("on");
    hideHint();
    disarm();
  }

  /* تشغيل مسموع: بيتنده من أول تفاعل حقيقي */
  function startAudible() {
    if (userMuted || (audible && !audio.paused)) return;
    if (canSetVolume) audio.volume = 0;
    audio.muted = false;
    var pr;
    try { pr = audio.play(); } catch (e) { audio.muted = true; showHint(); return; }
    if (pr && pr.then) {
      pr.then(function () {
        /* نتأكد إنه فعلاً شغال مش صامت/متوقف (iOS بيوقف عند إزالة الكتم بدون إذن) */
        setTimeout(function () {
          if (!audio.paused && !audio.muted) { fadeTo(TARGET_VOL); onAudible(); }
          else { revertToSilent(); }
        }, 120);
      }).catch(function () { revertToSilent(); });
    } else {
      if (!audio.paused) { fadeTo(TARGET_VOL); onAudible(); }
      else revertToSilent();
    }
  }

  /* رجوع للصامت لو التشغيل المسموع اترفض (سكرول مش تفاعل حقيقي) */
  function revertToSilent() {
    if (userMuted) return;
    audio.muted = true;
    if (audio.paused) trySilentAutoplay();
  }

  var ACTIVATION = ["pointerdown", "touchend", "click", "keydown"];   /* تفاعل حقيقي: يشغّل الصوت */
  var SCROLLY = ["wheel", "scroll", "touchmove"];                     /* محاولة إضافية: غالبًا مرفوضة */
  var armed = false;
  function onActivate() { startAudible(); }
  function onAudioScroll() { startAudible(); }
  function arm() {
    if (armed) return;
    armed = true;
    ACTIVATION.forEach(function (ev) { window.addEventListener(ev, onActivate, { capture: true, passive: true }); });
    SCROLLY.forEach(function (ev) { window.addEventListener(ev, onAudioScroll, { capture: true, passive: true }); });
  }
  function disarm() {
    if (!armed) return;
    armed = false;
    ACTIVATION.forEach(function (ev) { window.removeEventListener(ev, onActivate, { capture: true }); });
    SCROLLY.forEach(function (ev) { window.removeEventListener(ev, onAudioScroll, { capture: true }); });
  }

  /* الزرار توجل عادي في أي وقت: دوسة تشغّل، دوسة توقّف، دوسة تشغّل تاني.
     شغال سواء التشغيل التلقائي نجح أو اترفض، لأن الدوسة نفسها تفاعل حقيقي. */
  btn.addEventListener("click", function (e) {
    e.stopPropagation();
    if (soundOn) {
      userMuted = true; soundOn = false; audible = false;
      btn.classList.remove("on");
      disarm();
      hideHint();
      fadeTo(0, function () { audio.pause(); });
    } else {
      userMuted = false;
      startAudible();
    }
  });

  arm();
  trySilentAutoplay();
  setTimeout(function () { if (!audible && !userMuted) showHint(); }, 3000);

  /* ---------- حركات السكرول ---------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* (1) الكلمات بتتمتلّي تدريجيًا مع السكرول — تقسيم بالكلمات فقط، الحروف متتقسمش عشان الوصل العربي */
  var wfillBlocks = [];
  if (!reduceMotion) {
    document.querySelectorAll(".sec-lead, .darawish-text, .tk-text p").forEach(function (el) {
      var words = el.textContent.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return;
      el.textContent = "";
      var spans = [];
      words.forEach(function (w, i) {
        var s = document.createElement("span");
        s.className = "wf";
        s.textContent = w;
        el.appendChild(s);
        if (i < words.length - 1) el.appendChild(document.createTextNode(" "));
        spans.push(s);
      });
      wfillBlocks.push({ el: el, spans: spans, lit: -1 });
    });

    /* (2) دخول متدرج للكروت والصور */
    var rvEls = [];
    [".history-figures", ".cards-grid", ".tk-grid", ".darawish-photos", ".mango-types"].forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (grid) {
        Array.prototype.forEach.call(grid.children, function (child, i) {
          child.classList.add("rv");
          child.style.setProperty("--d", (Math.min(i, 8) * 0.09).toFixed(2) + "s");
          rvEls.push(child);
        });
      });
    });
    if ("IntersectionObserver" in window) {
      var io2 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io2.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      rvEls.forEach(function (el) { io2.observe(el); });
      /* خط تحت عناوين الأقسام بيترسم لما العنوان يدخل */
      var io3 = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("in"); io3.unobserve(e.target); }
        });
      }, { threshold: 0.6 });
      document.querySelectorAll(".sec-title").forEach(function (el) { io3.observe(el); });
    } else {
      rvEls.forEach(function (el) { el.classList.add("in"); });
      document.querySelectorAll(".sec-title").forEach(function (el) { el.classList.add("in"); });
    }
  }

  /* (3) بارالاكس خفيف للهيرو + تعبئة الكلمات — كله transform/opacity بس */
  var heroBg = document.querySelector(".hero-bg");
  var heroSec = document.getElementById("hero");
  var fxTicking = false;
  function onScrollFx() {
    if (fxTicking) return;
    fxTicking = true;
    requestAnimationFrame(function () {
      fxTicking = false;
      var vh = window.innerHeight;
      if (!reduceMotion && heroBg && heroSec) {
        var hr = heroSec.getBoundingClientRect();
        if (hr.bottom > 0 && hr.top < vh) {
          var off = Math.min(Math.max(-hr.top, 0), hr.height) * 0.12;
          heroBg.style.transform = "translate3d(0," + off.toFixed(1) + "px,0)";
        }
      }
      for (var bi = 0; bi < wfillBlocks.length; bi++) {
        var b = wfillBlocks[bi];
        var r = b.el.getBoundingClientRect();
        if (r.bottom < -80 || r.top > vh + 80) continue;
        var p = (vh * 0.88 - r.top) / (vh * 0.55);
        p = Math.max(0, Math.min(1, p));
        var lit = Math.round(p * b.spans.length);
        if (lit === b.lit) continue;
        b.lit = lit;
        for (var i = 0; i < b.spans.length; i++) {
          b.spans[i].classList.toggle("on", i < lit);
        }
      }
    });
  }
  window.addEventListener("scroll", onScrollFx, { passive: true });
  onScrollFx();

})();
