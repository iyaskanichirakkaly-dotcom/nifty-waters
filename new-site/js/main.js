/* NIFTY — vanilla JS, no libraries. */
{
  const DATA = {
    journey: [
      { place: "The mountains", title: "Rain and snowmelt", text: "Water falls on protected mountain land in Portugal and sinks slowly into the earth." },
      { place: "The stone", title: "Filtered by rock", text: "Layers of rock filter it naturally and give it its gentle balance of minerals." },
      { place: "The source", title: "Bottled where it rises", text: "Sealed at the source straight away. Nothing added, nothing taken away." },
      { place: "The Emirates", title: "Delivered to you", text: "To homes, offices, hotels and stores across all seven Emirates." },
    ],
    // Studio photo of each bottle and its height relative to the 1.5L.
    sizes: [
      { id: "0.33L", name: "The Compact", text: "For the gym bag, the meeting room and the school run.", img: "bottle-330.png", h: .44 },
      { id: "0.5L", name: "The Everyday", text: "Our signature bottle, for the desk, the commute and training.", img: "bottle-500.png", h: .58 },
      { id: "1.5L", name: "The Table", text: "For sharing at home, at work and around the dinner table.", img: "bottle-1500.png", h: .86 },
    ],
    faq: [
      ["Where does Nifty come from?", "Nifty is natural mineral water sourced from protected mountain surroundings in Portugal and bottled at the source."],
      ["Is anything added to the water?", "No. Its minerals come from the rock the water passes through. Nothing is added to change its natural character."],
      ["Where can I see the mineral composition?", "The full mineral analysis is printed on every Nifty label. Our team can also share it on request."],
      ["Which sizes are available?", "Nifty comes in 0.33L, 0.5L and 1.5L bottles."],
      ["Do you deliver across the UAE?", "Yes. We serve homes, offices and businesses in all seven Emirates. Send a request and we'll confirm the options for your area."],
      ["Can my business stock or serve Nifty?", "Yes. We work with hotels, restaurants, cafés, gyms, retailers and event organisers. Choose \"Business\" in the order form."],
    ],
  };

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;


  /* ---------- sizes background: a faint "nifty" watermark, drawn in the logo font ---------- */
  const paintTile = (ink, name) => {
    const W = 520, H = 300, s = 2, c = document.createElement("canvas");
    c.width = W * s; c.height = H * s;
    const g = c.getContext("2d");
    g.scale(s, s);
    g.fillStyle = ink;
    g.font = "900 24px Nunito";
    g.textBaseline = "middle";
    [[60, 80], [320, 230]].forEach(([x, y]) => {
      g.save(); g.translate(x, y); g.rotate(-8 * Math.PI / 180);
      g.fillText("nifty", 0, 0); g.restore();
    });
    document.documentElement.style.setProperty(name, `url(${c.toDataURL()})`);
  };
  document.fonts.load("900 24px Nunito").then(() => {
    paintTile("rgba(16, 45, 34, .05)", "--nf-sage");
  }).catch(() => {});

  /* ---------- render ---------- */
  $(".journey__list").innerHTML = DATA.journey.map(s => `
    <li class="stop rv"><p class="stop__place">${s.place}</p><h3>${s.title}</h3><p>${s.text}</p></li>`).join("");
  $(".sizes__list").innerHTML = DATA.sizes.map((s, i) => `
    <button class="size" role="tab" aria-selected="${i === 1}" data-i="${i}">
      <span class="size__num">${s.id}</span>
      <span><b>${s.name}</b><span>${s.text}</span></span>
    </button>`).join("");
  $(".stage__row").innerHTML = DATA.sizes.map((s, i) => `
    <button class="bottle" type="button" data-i="${i}" style="--h:${s.h};--d:-${i * 1.7}s" aria-label="Show the ${s.id} bottle" tabindex="-1">
      <span class="bottle__shadow"></span><span class="bottle__ripple"></span>
      <img src="assets/img/${s.img}" alt="" class="bottle__img" />
    </button>`).join("");
  $(".faq__list").innerHTML = DATA.faq.map(([q, a], i) => `
    <details class="qa"${i === 0 ? " open" : ""}><summary>${q}<i aria-hidden="true">+</i></summary><p>${a}</p></details>`).join("");
  $$("[data-year]").forEach(e => (e.textContent = new Date().getFullYear()));

  const statement = $("[data-words]");
  const ROCK = /^(underground|stone|minerals|rises)/i;
  statement.innerHTML = statement.textContent.trim().split(/\s+/).map(w => `<span class="w${ROCK.test(w) ? " w--rock" : ""}">${w}</span>`).join(" ");
  const words = $$(".w", statement);

  /* ---------- nav ---------- */
  const nav = $(".nav"), burger = $(".nav__burger"), drawer = $(".drawer");
  const setMenu = open => {
    document.body.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    drawer.setAttribute("aria-hidden", !open);
  };
  burger.addEventListener("click", () => setMenu(!document.body.classList.contains("open")));
  $$("a", drawer).forEach(a => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

  const links = $$(".nav__links a");
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle("is-active", l.hash === `#${e.target.id}`));
  }), { rootMargin: "-45% 0px -50% 0px" });
  links.forEach(l => { const t = $(l.hash); if (t) spy.observe(t); });

  /* ---------- reveal ---------- */
  const revealer = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("is-in"); revealer.unobserve(e.target); }
  }), { threshold: .12, rootMargin: "0px 0px -5% 0px" });
  $$(".rv").forEach(el => revealer.observe(el));


  /* ---------- statement: down through the stone ---------- */
  const stSec = $(".statement"), strata = $(".strata"), drop = $(".drop");
  const NS = "http://www.w3.org/2000/svg";
  const wave = (y, amp, seed) => {
    let d = `M -20 ${y}`;
    for (let x = -20; x < 1460; x += 240) {
      const a = amp * Math.sin(seed + x / 190), b = amp * Math.cos(seed * 1.7 + x / 150);
      d += ` C ${x + 80} ${(y + a).toFixed(1)}, ${x + 160} ${(y + b).toFixed(1)}, ${x + 240} ${y}`;
    }
    return d;
  };
  const mk = (d, cls) => { const p = document.createElementNS(NS, "path"); p.setAttribute("d", d); p.setAttribute("class", cls); strata.appendChild(p); return p; };
  const layers = [110, 230, 345, 470, 590, 710, 815].map((y, i) => mk(wave(y, 16 + (i % 3) * 9, i * 1.3), "layer"));
  const trail = mk(((X, A) => `M ${X} -20 C ${X - A} 120, ${X + A * 1.2} 200, ${X + 10} 330 S ${X - A * 1.4} 520, ${X} 620 S ${X + A * 1.2} 800, ${X + 10} 930`)(innerWidth < 700 ? 1385 : 1290, innerWidth < 700 ? 22 : 50), "trail");
  const lens = [...layers, trail].map(p => p.getTotalLength());
  [...layers, trail].forEach((p, i) => { p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = lens[i]; });

  /* ---------- scroll-linked effects ---------- */
  const hero = $(".hero"), fill = $(".hero__fill");
  const sourceSec = $(".source"), sourceImg = $("[data-parallax]");
  const stage = $(".stage"), bottles = $$(".bottle");
  const journey = $(".journey__list"), stops = $$(".stop");
  const clamp = v => Math.min(1, Math.max(0, v));
  const progress = (el, start, end) => {
    const r = el.getBoundingClientRect(), vh = innerHeight;
    return clamp((vh * start - r.top) / (vh * start - vh * end + r.height));
  };

  // the photo inside "nifty" glides towards its scroll position instead of jumping
  let heroTarget = 0, heroNow = 0, gliding = false;
  const heroGlide = () => {
    heroNow += (heroTarget - heroNow) * .09;
    if (Math.abs(heroTarget - heroNow) < .0005) heroNow = heroTarget;
    const e = heroNow * heroNow * (3 - 2 * heroNow); // smoothstep
    fill.style.backgroundPosition = `${(42 + e * 16).toFixed(3)}% ${(6 + e * 88).toFixed(3)}%`;
    if (heroNow !== heroTarget) requestAnimationFrame(heroGlide); else gliding = false;
  };
  let ticking = false;
  const update = () => {
    ticking = false;
    if (!calm) {
      // river travels down inside the word "nifty" (eased in heroGlide)
      heroTarget = clamp(scrollY / (hero.offsetHeight * .85));
      if (!gliding) { gliding = true; requestAnimationFrame(heroGlide); }

      // gentle parallax on the source photograph
      const r = sourceSec.getBoundingClientRect();
      if (r.bottom > 0 && r.top < innerHeight) {
        const q = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        sourceImg.style.transform = `translate3d(0, ${(q * -9).toFixed(2)}%, 0)`;
      }
    }
    // statement: the page goes underground, stone layers draw in,
    // a drop works its way down and the words surface one by one
    const sr = stSec.getBoundingClientRect();
    const sp = calm ? 1 : clamp(-sr.top / Math.max(1, sr.height - innerHeight));
    stSec.style.setProperty("--dark", calm ? 1 : clamp((.7 - sr.top / innerHeight) / .7).toFixed(3));
    const lit = Math.round(clamp((sp - .12) / .62) * words.length);
    words.forEach((w, i) => w.classList.toggle("on", calm || i < lit));
    layers.forEach((p, i) => { p.style.strokeDashoffset = (lens[i] * (1 - clamp((sp - i * .045) / .4))).toFixed(1); });
    const tp = clamp((sp - .08) / .8);
    trail.style.strokeDashoffset = (lens[layers.length] * (1 - tp)).toFixed(1);
    const pt = trail.getPointAtLength(lens[layers.length] * tp);
    drop.style.transform = `translate(${(pt.x / 1440 * strata.clientWidth).toFixed(1)}px, ${(pt.y / 900 * strata.clientHeight).toFixed(1)}px)`;
    drop.classList.toggle("is-on", !calm && tp > 0 && tp < 1);

    // bottles rise into place one after another
    const rise = calm ? 1 : progress(stage, .95, .55);
    bottles.forEach((b, i) => {
      const t = clamp(rise * 1.7 - i * .35);
      b.style.setProperty("--in", (1 - Math.pow(1 - t, 3)).toFixed(3));
    });

    // journey line fills and stops light up
    const j = progress(journey, .8, .45);
    journey.style.setProperty("--j", j.toFixed(3));
    stops.forEach((s, i) => s.classList.toggle("on", j >= i / (stops.length - 1) - .01));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("scroll", () => nav.classList.toggle("is-scrolled", scrollY > 30), { passive: true });
  addEventListener("resize", onScroll);
  update();

  /* ---------- sizes: the real bottles on stage ---------- */
  const tag = $(".stage__tag"), sizeBtns = $$(".size");
  const pick = i => {
    const s = DATA.sizes[i];
    sizeBtns.forEach((b, k) => b.setAttribute("aria-selected", k === i));
    bottles.forEach((b, k) => b.classList.toggle("is-on", k === i));
    stage.dataset.pick = i;
    tag.textContent = `${s.id} · ${s.name}`;
    const sel = $("select[name=size]");
    if (sel) sel.value = s.id;
  };
  stage.addEventListener("click", e => { const b = e.target.closest(".bottle"); if (b) pick(+b.dataset.i); });
  // bottles drift with the pointer, the tallest one the most
  if (!calm && matchMedia("(hover: hover)").matches) {
    stage.addEventListener("pointermove", e => {
      const r = stage.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      bottles.forEach((b, i) => { b.style.setProperty("--px", `${(x * (8 + i * 7)).toFixed(1)}px`); b.style.setProperty("--py", `${(y * (4 + i * 3)).toFixed(1)}px`); });
    });
    stage.addEventListener("pointerleave", () => bottles.forEach(b => { b.style.setProperty("--px", "0px"); b.style.setProperty("--py", "0px"); }));
  }
  $(".sizes__list").addEventListener("click", e => { const b = e.target.closest(".size"); if (b) pick(+b.dataset.i); });
  $(".sizes__list").addEventListener("keydown", e => {
    const i = sizeBtns.findIndex(b => b.getAttribute("aria-selected") === "true");
    const n = ["ArrowDown", "ArrowRight"].includes(e.key) ? Math.min(2, i + 1) : ["ArrowUp", "ArrowLeft"].includes(e.key) ? Math.max(0, i - 1) : null;
    if (n !== null) { e.preventDefault(); pick(n); sizeBtns[n].focus(); }
  });
  pick(1);


  /* ---------- pointer: a dot, a trailing ring, and a ripple on click ---------- */
  if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const cur = document.createElement("div");
    cur.className = "cursor";
    cur.setAttribute("aria-hidden", "true");
    cur.innerHTML = '<span class="cursor__ring"><em class="cursor__label"></em></span><span class="cursor__dot"></span>';
    document.body.appendChild(cur);
    document.documentElement.classList.add("has-cursor");
    const dot = $(".cursor__dot", cur), ring = $(".cursor__ring", cur), label = $(".cursor__label", cur);
    let mx = -100, my = -100, rx = -100, ry = -100, moving = false;
    const follow = () => {
      rx += (mx - rx) * .16; ry += (my - ry) * .16;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(mx - rx) > .1 || Math.abs(my - ry) > .1) requestAnimationFrame(follow); else moving = false;
    };
    addEventListener("pointermove", e => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!moving) { moving = true; requestAnimationFrame(follow); }
      const t = e.target instanceof Element ? e.target : document.body;
      const field = t.closest("input, textarea, select");
      const bottle = t.closest(".bottle");
      const hot = t.closest("a, button, summary, label, .size");
      const dark = t.closest(".order, .statement, .source, .btn--dark, .nav__burger, .size[aria-selected='true']") && !t.closest(".form, .source__card");
      cur.classList.toggle("is-hidden", !!field);
      cur.classList.toggle("is-hot", !!hot && !bottle);
      cur.classList.toggle("is-pick", !!bottle);
      cur.classList.toggle("is-light", !!dark);
      label.textContent = bottle ? "Pick" : "";
    }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.add("is-out"));
    document.addEventListener("pointerenter", () => cur.classList.remove("is-out"));
    addEventListener("pointerdown", e => {
      cur.classList.add("is-down");
      const r = document.createElement("span");
      r.className = "cursor__ripple";
      r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
      cur.appendChild(r);
      r.addEventListener("animationend", () => r.remove());
    });
    addEventListener("pointerup", () => cur.classList.remove("is-down"));
  }

  /* ---------- video plays only while visible ---------- */
  $$("video").forEach(v => new IntersectionObserver(([en]) => {
    if (en.isIntersecting && !calm) v.play().catch(() => {}); else v.pause();
  }, { threshold: .3 }).observe(v));

  /* ---------- order form ---------- */
  const form = $(".form"), status = $(".form__status");
  const checks = {
    name: v => v.trim().length > 1,
    phone: v => /^[+\d][\d\s-]{6,}$/.test(v.trim()),
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    for (const [k, fn] of Object.entries(checks)) {
      const good = fn(form.elements[k].value);
      form.elements[k].closest(".in").classList.toggle("bad", !good);
      if (!good) ok = false;
    }
    if (!ok) { status.textContent = "Please check the highlighted fields."; return; }
    // TODO: connect a backend or form service here; until then nothing is sent.
    console.info("Nifty order request", Object.fromEntries(new FormData(form)));
    status.textContent = "Thank you. Online sending isn't connected yet; please reach us through niftywater.ae.";
  });
  form.addEventListener("input", e => e.target.closest(".in")?.classList.remove("bad"));
}
