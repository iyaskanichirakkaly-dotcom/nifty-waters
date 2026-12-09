/* ==========================================================
   NIFTY WATERS — interactions (vanilla JS, no dependencies)
   ========================================================== */
(() => {
  "use strict";

  /* ------------------------------------------------------------------
     CONTENT — edit these to update the site without touching the HTML
     ------------------------------------------------------------------ */
  const CONTENT = {
    journey: [
      { place: "Portugal", title: "The protected spring", text: "Rain and snowmelt filter slowly through mountain rock, gathering their natural minerals on the way to the spring." },
      { place: "At source", title: "Bottled where it rises", text: "Nifty is bottled on site at the spring and sealed straight away, so it keeps its original character." },
      { place: "Europe → Gulf", title: "The voyage", text: "Every shipment is handled and stored with care on its journey from Portugal to the Emirates." },
      { place: "United Arab Emirates", title: "Your table", text: "Delivered to homes, offices, hotels, restaurants and retailers across all seven Emirates." },
    ],

    // Fill in "value" from your official lab analysis (e.g. "12.4 mg/L").
    // Left as null, a mineral shows "On label" so no figure is ever invented.
    minerals: [
      { name: "Calcium", symbol: "Ca²⁺", value: null },
      { name: "Magnesium", symbol: "Mg²⁺", value: null },
      { name: "Sodium", symbol: "Na⁺", value: null },
      { name: "Bicarbonate", symbol: "HCO₃⁻", value: null },
      { name: "pH at source", symbol: "pH", value: null },
    ],

    // The three real Nifty formats.
    range: [
      { size: "330", unit: "ml", label: "0.33L", shape: "compact", name: "The Compact", desc: "Perfect for the gym bag, the car or the meeting room.", h: "200px" },
      { size: "500", unit: "ml", label: "0.5L", shape: "tall", name: "The Everyday", desc: "Our signature bottle, for every part of the day.", h: "280px", featured: true },
      { size: "1.5", unit: "L", label: "1.5L", shape: "tall", name: "The Table", desc: "Made for sharing at home, at work and at the dinner table.", h: "350px" },
    ],

    faq: [
      { q: "Where does Nifty come from?", a: "Nifty is natural mineral water sourced from a protected mountain area in Portugal and bottled at the source." },
      { q: "Is anything added to the water?", a: "No. The minerals in Nifty come from the rock the water passes through. We don't add anything to change its natural character." },
      { q: "Where can I find the mineral composition?", a: "The full mineral analysis is printed on every Nifty label. You can also ask our team for it through the enquiry form." },
      { q: "Do you deliver across the UAE?", a: "Yes. We serve homes, offices and businesses across the United Arab Emirates. Send us an enquiry and we'll confirm delivery options for your area." },
      { q: "Can my business stock or serve Nifty?", a: "Yes. We work with hotels, restaurants, cafés, gyms, retailers and event organisers. Choose your business type in the enquiry form and our partnerships team will get back to you." },
      { q: "How should I store Nifty?", a: "Keep bottles in a cool, dry place, away from direct sunlight and strong odours. Once opened, refrigerate and enjoy within a few days." },
    ],
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ------------------------------------------------------------------
     BOTTLE — vector redraw of the real Nifty bottle:
     navy cap, clear diamond-faceted PET, grip waist, blue mountain label
     ------------------------------------------------------------------ */
  let bottleId = 0;
  const SHAPES = {
    // tall format (0.5 L and 1.5 L share this silhouette)
    tall: {
      h: 720,
      body: "M56,55 C56,92 12,118 12,190 C12,250 22,278 22,300 L22,336 C22,350 10,354 10,372 L10,690 C10,708 22,718 40,718 L160,718 C178,718 190,708 190,690 L190,372 C190,354 178,350 178,336 L178,300 C178,278 188,250 188,190 C188,118 144,92 144,55 Z",
      facets: [[60, 296], [372, 520], [664, 712]],
      rings: [304, 314, 324, 334],
      label: 548,
    },
    // compact format (0.33 L)
    compact: {
      h: 480,
      body: "M56,55 C56,84 10,98 10,150 L10,450 C10,468 22,478 40,478 L160,478 C178,478 190,468 190,450 L190,150 C190,98 144,84 144,55 Z",
      facets: [[60, 232], [266, 316], [436, 474]],
      rings: [240, 250, 260],
      label: 322,
    },
  };
  const LABEL_PATH = "M6,44 L14,36 L22,32 L30,22 L40,18 L48,10 L58,3 L66,6 L74,11 L84,13 L94,20 L104,22 L112,30 L117,44 L114,58 L118,72 L113,86 L104,93 L94,96 L84,101 L72,98 L62,104 L50,100 L38,104 L27,98 L17,93 L9,83 L7,71 L3,58 Z";

  function bottleSVG({ size = "0.5L", shape = "tall" } = {}) {
    const id = `b${++bottleId}`;
    const S = SHAPES[shape];
    const W = 200, H = S.h;
    return `
<svg class="bottle" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bottle of Nifty natural mineral water, ${size}">
  <defs>
    <linearGradient id="${id}-glass" x1="0" x2="1">
      <stop offset="0" stop-color="#d6e2ea" stop-opacity=".6"/>
      <stop offset=".16" stop-color="#ffffff" stop-opacity=".28"/>
      <stop offset=".5" stop-color="#eef4f8" stop-opacity=".1"/>
      <stop offset=".84" stop-color="#ffffff" stop-opacity=".22"/>
      <stop offset="1" stop-color="#c3d3de" stop-opacity=".65"/>
    </linearGradient>
    <linearGradient id="${id}-cyl" x1="0" x2="1">
      <stop offset="0" stop-color="#0b1a2a" stop-opacity=".35"/>
      <stop offset=".2" stop-color="#000" stop-opacity="0"/>
      <stop offset=".28" stop-color="#fff" stop-opacity=".22"/>
      <stop offset=".36" stop-color="#fff" stop-opacity="0"/>
      <stop offset=".78" stop-color="#000" stop-opacity=".04"/>
      <stop offset="1" stop-color="#0b1a2a" stop-opacity=".4"/>
    </linearGradient>
    <pattern id="${id}-facet" width="26" height="34" patternUnits="userSpaceOnUse">
      <path d="M13,0 L26,17 L13,34 L0,17 Z" fill="none" stroke="#fff" stroke-opacity=".32" stroke-width=".9"/>
      <path d="M13,0 L13,34 L0,17 Z" fill="#fff" fill-opacity=".13"/>
      <path d="M13,0 L26,17 L13,34 Z" fill="#0b2a4a" fill-opacity=".06"/>
    </pattern>
    <linearGradient id="${id}-lbl" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7cc0ea"/>
      <stop offset=".3" stop-color="#2f86c8"/>
      <stop offset=".62" stop-color="#1b4f9e"/>
      <stop offset="1" stop-color="#132a72"/>
    </linearGradient>
    <linearGradient id="${id}-peak" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#c9e6f8" stop-opacity=".9"/>
      <stop offset="1" stop-color="#5aa6dc" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${id}-cap" x1="0" x2="1">
      <stop offset="0" stop-color="#0a0f3d"/>
      <stop offset=".32" stop-color="#2e3fa6"/>
      <stop offset=".55" stop-color="#1a237e"/>
      <stop offset="1" stop-color="#070b30"/>
    </linearGradient>
    <clipPath id="${id}-clip"><path d="${S.body}"/></clipPath>
    <clipPath id="${id}-lclip"><path d="${LABEL_PATH}"/></clipPath>
  </defs>

  <path d="${S.body}" fill="url(#${id}-glass)" stroke="rgba(255,255,255,.6)" stroke-width="1.2"/>
  <g clip-path="url(#${id}-clip)">
    <rect x="0" y="0" width="${W}" height="${H}" fill="#cfe3ee" opacity=".12"/>
    ${S.facets.map(([a, b]) => `<rect x="0" y="${a}" width="${W}" height="${b - a}" fill="url(#${id}-facet)"/>`).join("")}
    <g fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2">
      ${S.rings.map(y => `<path d="M0,${y} Q100,${y + 8} 200,${y}"/>`).join("")}
    </g>
    <g fill="#fff" opacity=".14"><path d="M30,${H} Q65,${H - 30} 100,${H}Z"/><path d="M100,${H} Q135,${H - 30} 170,${H}Z"/></g>

    <!-- label -->
    <g transform="translate(38,${S.label})">
      <path d="${LABEL_PATH}" fill="url(#${id}-lbl)"/>
      <g clip-path="url(#${id}-lclip)">
        <path d="M0,58 L22,34 L34,40 L50,20 L60,8 L72,26 L82,22 L100,40 L124,56 L124,70 L0,70 Z" fill="url(#${id}-peak)" opacity=".75"/>
        <path d="M60,8 L54,36 L44,52 M60,8 L70,40 L64,58" fill="none" stroke="#e3f3fc" stroke-opacity=".45" stroke-width="1"/>
        <path d="M0,74 L30,64 L60,72 L90,62 L124,70 L124,110 L0,110 Z" fill="#0f2466" opacity=".35"/>
      </g>
      <text x="62" y="68" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="35" letter-spacing="-1" fill="#fff">nifty</text>
      <text x="64" y="78" text-anchor="middle" font-family="Tahoma, 'Segoe UI', sans-serif" font-weight="700" font-size="5.4" fill="#d6ecfa" direction="rtl">مياه معدنية طبيعية معبأة</text>
      <text x="62" y="85.5" text-anchor="middle" font-family="Nunito, sans-serif" font-weight="900" font-size="4.6" letter-spacing=".2" fill="#8cc9ef">BOTTLED NATURAL MINERAL WATER</text>
      <text x="128" y="100" text-anchor="end" font-family="Nunito, sans-serif" font-weight="900" font-size="9" fill="#14286b">لتر ${size}</text>
    </g>

    <rect x="0" y="40" width="${W}" height="${H}" fill="url(#${id}-cyl)"/>
    <rect x="30" y="120" width="8" height="${H - 190}" rx="4" fill="#fff" opacity=".38"/>
    <rect x="43" y="130" width="2.5" height="${H - 230}" rx="1.25" fill="#fff" opacity=".28"/>
  </g>

  <!-- neck + cap -->
  <path d="M60,40 L140,40 L144,56 L56,56 Z" fill="rgba(235,243,248,.55)" stroke="rgba(255,255,255,.6)" stroke-width="1"/>
  <rect x="54" y="38" width="92" height="7" rx="3" fill="rgba(255,255,255,.65)"/>
  <rect x="50" y="2" width="100" height="38" rx="6" fill="url(#${id}-cap)"/>
  <g stroke="#000" stroke-opacity=".38" stroke-width="1.1">
    ${Array.from({ length: 18 }, (_, i) => `<line x1="${55 + i * 5.3}" y1="8" x2="${55 + i * 5.3}" y2="38"/>`).join("")}
  </g>
  <rect x="50" y="2" width="100" height="6" rx="3" fill="#3446b0"/>
</svg>`;
  }

  /* ------------------------------------------------------------------
     RENDER CONTENT
     ------------------------------------------------------------------ */
  function render() {
    const heroSlot = $('[data-bottle="hero"]');
    if (heroSlot) heroSlot.innerHTML = bottleSVG({ size: "0.5L", shape: "tall" });

    $(".journey__steps").innerHTML = CONTENT.journey.map((s, i) => `
      <li class="step" style="transition-delay:${i * 0.15}s">
        <div class="step__num">0${i + 1}</div>
        <p class="step__place">${s.place}</p>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </li>`).join("");

    $(".minerals").innerHTML = CONTENT.minerals.map(m => `
      <li><div><small>${m.symbol}</small><b>${m.name}</b></div><span>${m.value ?? "On label"}</span></li>`).join("");

    $(".range__grid").innerHTML = CONTENT.range.map((p, i) => `
      <article class="product reveal ${p.featured ? "product--featured" : ""}" style="transition-delay:${i * 0.12}s">
        ${p.featured ? '<span class="product__badge">Signature</span>' : ""}
        <div class="product__stage" style="--h:${p.h}">${bottleSVG({ size: p.label, shape: p.shape })}</div>
        <div class="product__size">${p.size}<small style="font-size:.45em;margin-left:4px">${p.unit}</small></div>
        <h3 class="product__name">${p.name}</h3>
        <p class="product__desc">${p.desc}</p>
      </article>`).join("");

    $(".faq__list").innerHTML = CONTENT.faq.map((f, i) => `
      <div class="faq__item reveal${i === 0 ? " is-open" : ""}">
        <button class="faq__q" aria-expanded="${i === 0}" aria-controls="faq-${i}" id="faq-q-${i}">
          ${f.q}<span class="faq__icon" aria-hidden="true"></span>
        </button>
        <div class="faq__a" id="faq-${i}" role="region" aria-labelledby="faq-q-${i}"><div><p>${f.a}</p></div></div>
      </div>`).join("");

    $$("[data-year]").forEach(el => (el.textContent = new Date().getFullYear()));
  }

  /* ------------------------------------------------------------------
     LOADER
     ------------------------------------------------------------------ */
  function initLoader() {
    const loader = $(".loader");
    const done = () => {
      loader.classList.add("is-done");
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
      setTimeout(() => loader.remove(), 1200);
    };
    const minTime = reduceMotion ? 0 : 1700;
    const start = performance.now();
    const finish = () => setTimeout(done, Math.max(0, minTime - (performance.now() - start)));
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish, { once: true });
    setTimeout(done, 5000); // safety net on slow connections
  }

  /* ------------------------------------------------------------------
     HEADER, MENU, ACTIVE LINKS
     ------------------------------------------------------------------ */
  function initHeader() {
    const header = $(".header");
    let lastY = window.scrollY;
    window.addEventListener("scroll", () => {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 40);
      header.classList.toggle("is-hidden", y > lastY && y > 600 && !document.body.classList.contains("menu-open"));
      lastY = y;
    }, { passive: true });

    const burger = $(".burger");
    const menu = $(".mobile-menu");
    const toggle = (open) => {
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      menu.setAttribute("aria-hidden", !open);
      document.body.style.overflow = open ? "hidden" : "";
    };
    burger.addEventListener("click", () => toggle(!document.body.classList.contains("menu-open")));
    $$("a", menu).forEach(a => a.addEventListener("click", () => toggle(false)));
    document.addEventListener("keydown", e => e.key === "Escape" && toggle(false));

    const links = $$(".nav a");
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(l => { const t = $(l.getAttribute("href")); if (t) io.observe(t); });
  }

  /* ------------------------------------------------------------------
     REVEAL ON SCROLL
     ------------------------------------------------------------------ */
  function initReveal() {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    $$(".reveal, .reveal-img, .step").forEach(el => io.observe(el));
  }

  /* ------------------------------------------------------------------
     SCROLL-LINKED EFFECTS (parallax, statement words, journey line)
     ------------------------------------------------------------------ */
  function initScrollFX() {
    const parallax = $$("[data-parallax]");

    const statement = $("[data-split]");
    const words = statement.textContent.trim().split(/\s+/);
    statement.innerHTML = words.map(w => `<span class="w">${w}</span>`).join(" ");
    const wordEls = $$(".w", statement);

    const path = $(".journey__line path");
    path.setAttribute("pathLength", "1");
    const journey = $(".journey__track");

    const progress = (el, startAt = 1, endAt = 0) => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * startAt, end = vh * endAt - r.height;
      return Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight;
      if (!reduceMotion) {
        parallax.forEach(el => {
          const r = el.parentElement.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const speed = parseFloat(el.dataset.parallax);
          const offset = (r.top + r.height / 2 - vh / 2) * -speed;
          el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
        });
      }
      const p = progress(statement, 0.85, 0.55);
      const lit = Math.round(p * wordEls.length);
      wordEls.forEach((w, i) => w.classList.toggle("is-lit", i < lit));

      path.style.strokeDashoffset = 1 - progress(journey, 0.9, 0.5);
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  /* ------------------------------------------------------------------
     HERO — rising bubbles canvas + 3D bottle tilt
     ------------------------------------------------------------------ */
  function initBubbles() {
    const canvas = $(".hero__bubbles");
    if (!canvas || reduceMotion) return;
    const ctx = canvas.getContext("2d");
    const hero = $(".hero");
    let w, h, dpr, bubbles = [], running = true;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(70, w / 22));
      bubbles = Array.from({ length: count }, () => make(true));
    };
    const make = (anywhere) => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 20,
      r: Math.random() * 3.2 + 0.6,
      s: Math.random() * 0.45 + 0.15,
      a: Math.random() * Math.PI * 2,
      o: Math.random() * 0.45 + 0.12,
    });

    const draw = () => {
      if (!running) return;
      ctx.clearRect(0, 0, w, h);
      bubbles.forEach((b, i) => {
        b.y -= b.s; b.a += 0.012; b.x += Math.sin(b.a) * 0.3;
        const dx = b.x - mouse.x, dy = b.y - mouse.y, d = Math.hypot(dx, dy);
        if (d < 120) { b.x += (dx / d) * 1.4; b.y += (dy / d) * 1.4; }
        if (b.y < -10) bubbles[i] = make(false);
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(245,244,234,${b.o})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
        ctx.fillStyle = `rgba(199,213,185,${b.o * 0.25})`;
        ctx.fill();
      });
      requestAnimationFrame(draw);
    };

    hero.addEventListener("mousemove", e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener("mouseleave", () => { mouse.x = mouse.y = -999; });
    new IntersectionObserver(([en]) => { const was = running; running = en.isIntersecting; if (running && !was) draw(); }).observe(hero);
    window.addEventListener("resize", resize);
    resize(); draw();
  }

  function initTilt() {
    const wrap = $("[data-tilt]");
    if (!wrap || !finePointer || reduceMotion) return;
    const slot = $(".bottle-slot", wrap);
    const hero = $(".hero");
    hero.addEventListener("mousemove", e => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      slot.style.transform = `rotateY(${x * 18}deg) rotateX(${-y * 8}deg) translate(${x * 16}px, ${y * 10}px)`;
      slot.style.transition = "transform .8s cubic-bezier(.22,.8,.2,1)";
    });
    hero.addEventListener("mouseleave", () => { slot.style.transform = ""; });
  }

  /* ------------------------------------------------------------------
     CURSOR + MAGNETIC BUTTONS
     ------------------------------------------------------------------ */
  function initCursor() {
    if (!finePointer || reduceMotion) return;
    const cursor = $(".cursor");
    let x = 0, y = 0, cx = 0, cy = 0;
    window.addEventListener("mousemove", e => { x = e.clientX; y = e.clientY; cursor.classList.add("is-active"); });
    document.addEventListener("mouseleave", () => cursor.classList.remove("is-active"));
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      cursor.style.left = `${cx}px`; cursor.style.top = `${cy}px`;
      requestAnimationFrame(loop);
    };
    loop();
    document.addEventListener("mouseover", e => {
      cursor.classList.toggle("is-hover", !!e.target.closest("a, button, .tile, .product, select, input, textarea"));
    });

    $$(".magnetic").forEach(btn => {
      btn.addEventListener("mousemove", e => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2;
        const my = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${mx * 0.22}px, ${my * 0.3}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  /* ------------------------------------------------------------------
     FAQ ACCORDION
     ------------------------------------------------------------------ */
  function initFAQ() {
    $(".faq__list").addEventListener("click", e => {
      const btn = e.target.closest(".faq__q");
      if (!btn) return;
      const item = btn.parentElement;
      const open = !item.classList.contains("is-open");
      $$(".faq__item").forEach(i => { i.classList.remove("is-open"); $(".faq__q", i).setAttribute("aria-expanded", "false"); });
      item.classList.toggle("is-open", open);
      btn.setAttribute("aria-expanded", open);
    });
  }

  /* ------------------------------------------------------------------
     ENQUIRY FORM (front-end validation; connect to your backend below)
     ------------------------------------------------------------------ */
  function initForm() {
    const form = $(".form");
    const status = $(".form__status");
    const rules = {
      name: v => v.trim().length > 1,
      phone: v => /^[+\d][\d\s-]{6,}$/.test(v.trim()),
      email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
    };
    form.addEventListener("submit", async e => {
      e.preventDefault();
      let ok = true;
      Object.entries(rules).forEach(([name, test]) => {
        const input = form.elements[name];
        const valid = test(input.value);
        input.closest(".field").classList.toggle("is-invalid", !valid);
        if (!valid) ok = false;
      });
      if (!ok) { status.textContent = "Please check the highlighted fields."; return; }

      const data = Object.fromEntries(new FormData(form));
      const btn = $("button[type=submit]", form);
      btn.disabled = true; btn.textContent = "Sending…";

      // TODO: replace with your endpoint, e.g.
      // await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      await new Promise(r => setTimeout(r, 900));
      console.info("Nifty enquiry", data);

      form.reset();
      btn.disabled = false; btn.textContent = "Send enquiry";
      status.textContent = `Thank you, ${data.name.split(" ")[0]}. Our team will be in touch shortly.`;
    });
    form.addEventListener("input", e => e.target.closest(".field")?.classList.remove("is-invalid"));
  }

  /* ------------------------------------------------------------------
     VIDEO — play only while visible
     ------------------------------------------------------------------ */
  function initVideo() {
    $$("video").forEach(v => {
      new IntersectionObserver(([en]) => {
        if (en.isIntersecting && !reduceMotion) v.play().catch(() => {});
        else v.pause();
      }, { threshold: 0.25 }).observe(v);
    });
  }

  /* ------------------------------------------------------------------ */
  render();
  initLoader();
  initHeader();
  initReveal();
  initScrollFX();
  initBubbles();
  initTilt();
  initCursor();
  initFAQ();
  initForm();
  initVideo();
})();
