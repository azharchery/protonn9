/* ===== Proton Negeri Sembilan · shared header, footer, floating buttons, "Find Your Next Car" panel ===== */
const $ = id => document.getElementById(id);
const rm = (n, d = 2) => "RM " + n.toLocaleString("en-MY", {minimumFractionDigits:d, maximumFractionDigits:d});
const rm0 = n => "RM" + n.toLocaleString("en-MY", {minimumFractionDigits:2, maximumFractionDigits:2});
const wa = msg => `https://wa.me/${AGENT.phone}?text=${encodeURIComponent(msg)}`;
const monthly = p => p * 0.9 * (1 + 0.03 * 9) / 108;
const WA_SVG = '<svg viewBox="0 0 24 24"><path d="M12 0C5.4 0 0 5.4 0 12c0 2.1.6 4.2 1.6 6L0 24l6.2-1.6c1.8 1 3.8 1.5 5.8 1.5 6.6 0 12-5.4 12-12S18.6 0 12 0zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.5-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-1.8-.9-3.2-2.4-3.9-3.4-.2-.3 0-.5.1-.6l.7-1c.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 2.5 1 3 .8 3.6.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>';
/* Google Analytics 4 events (gtag.js is loaded in each page's <head>) */
const track = (name, params = {}) => { try { if (typeof gtag === "function") gtag("event", name, params); } catch (e) {} };
const LOGO = `<img src="images/logo.png" alt="Proton Negeri Sembilan logo" onerror="this.outerHTML='<span class=txt>PROTON<small>NEGERI SEMBILAN</small></span>'">`;

/* image with fallback (a function returning an element, or text for a placeholder box) */
function pic(src, alt, cls, fallback){
  const i = document.createElement("img");
  i.src = "images/" + src; i.alt = alt || ""; i.loading = "lazy"; if (cls) i.className = cls;
  i.onerror = () => {
    const el = typeof fallback === "function" ? fallback()
      : Object.assign(document.createElement("div"), {className:(cls ? cls + " " : "") + "ph", innerHTML: fallback ?? alt});
    i.replaceWith(el);
  };
  return i;
}
/* local image first, then a remote copy, then a placeholder */
function picRemote(local, remote, alt, label){
  const viaRemote = () => {
    const r = document.createElement("img"); r.src = remote; r.alt = alt; r.loading = "lazy";
    r.onerror = () => r.replaceWith(Object.assign(document.createElement("div"), {className:"ph", textContent:label}));
    return r;
  };
  return local ? pic(local, alt, "", viaRemote) : viaRemote();
}

/* ---------- header / footer / floating ---------- */
const HOME = location.pathname.endsWith("loan-calculator.html") ? "index.html" : "";
$("site-header").outerHTML = `
<header>
  <nav class="nav">
    <a href="${HOME || "#top"}" class="logo">${LOGO}</a>
    <ul class="menu" id="menu">
      <li><a href="${HOME}#cars" class="on">Car Models</a></li>
      <li><a href="${HOME}#news">News &amp; Promotions</a></li>
      <li><a href="${HOME}#contact">Contacts</a></li>
    </ul>
    <div class="nav-r">
      <a class="calc-ic" href="loan-calculator.html" aria-label="Loan calculator">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="5" y="2.5" width="14" height="19" rx="2"/><path d="M8 6.5h8M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5h.01M8.5 18h.01M12 18h.01M15.5 18h.01"/></svg>
      </a>
      <a class="btn-slant" href="${wa(`Hi ${AGENT.name}, I'd like to book a test drive.`)}" target="_blank" rel="noopener" data-test-drive data-track-loc="header">Book A Test Drive</a>
    </div>
    <button class="burger" aria-label="Menu" onclick="$('menu').classList.toggle('open')">☰</button>
  </nav>
</header>`;

$("site-footer").outerHTML = `
<footer>
  <div class="f-grid">
    <div>
      <a href="${HOME || "#top"}" class="logo">${LOGO}</a>
      <p>${AGENT.fullName} is a Sales Advisor at Proton Sendayan 3S, under LHM Group, specialising in PROTON and PROTON e.MAS vehicles, serving buyers across Negeri Sembilan (Seremban, Senawang, Nilai, Port Dickson, Rembau, Kuala Pilah, Tampin, Bahau, Gemas and Jempol) and nearby Sepang, Bangi, Semenyih, Kajang, Putrajaya, Alor Gajah, Melaka Tengah, Bentong, Temerloh and Segamat.</p>
    </div>
    <div class="f-show">
      <h2>Showroom</h2>
      <address><b>${AGENT.showroom}</b><br>${AGENT.address}</address>
      <p>Call or WhatsApp: <a href="tel:+${AGENT.phone}" data-track-loc="footer">${AGENT.phoneLabel}</a></p>
      <p>${AGENT.hours}</p>
      <p><a href="${AGENT.maps}" target="_blank" rel="noopener">Google Maps</a> · <a href="${AGENT.waze}" target="_blank" rel="noopener">Waze</a></p>
    </div>
    <div>
      <h2>Quick Links</h2>
      <ul class="links">
        <li><a href="${HOME}#cars">Car Models</a></li>
        <li><a href="${HOME}#agent">Sales Advisor</a></li>
        <li><a href="${HOME}#news">News &amp; Promotion</a></li>
      </ul>
    </div>
  </div>
  <p class="copy">All Right Reserved @ 2026 Proton Negeri Sembilan.</p>
</footer>
<button class="to-top" id="toTop" aria-label="Back to top" onclick="scrollTo({top:0})"><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button>
<a class="float-wa" href="${wa(`Hi ${AGENT.name}, I'm interested in a Proton.`)}" target="_blank" rel="noopener" aria-label="WhatsApp ${AGENT.name}" data-track-loc="floating_button">${WA_SVG}</a>
<button class="bubble" aria-label="Chat with ${AGENT.name}" onclick="Panel.open()">
  <span class="face"><img src="images/agent-avatar.jpg" alt="Akmar Afiqah, Proton Sales Advisor" onerror="this.onerror=function(){this.outerHTML='<span class=ini>${AGENT.name[0]}</span>'};this.src='images/agent.jpg'"></span>
  <span class="hello"><b>Hello!</b>How can I help<br>you today?</span>
</button>
<aside class="panel" id="panel" aria-label="Find Your Next Car">
  <div class="p-head">
    <button class="back" aria-label="Back" onclick="Panel.home()">‹</button>
    <h3>Find Your Next Car</h3>
    <button aria-label="Close" onclick="Panel.close()">✕</button>
  </div>
  <div class="p-body" id="pBody"></div>
  <div class="p-foot" id="pFoot"></div>
</aside>`;

addEventListener("scroll", () => $("toTop").classList.toggle("show", scrollY > 600), {passive:true});
document.querySelectorAll("#menu a").forEach(a => a.addEventListener("click", () => $("menu").classList.remove("open")));

/* ---------- "Find Your Next Car" panel ---------- */
const ALL_MODELS = [
  ...CARS.map(c => ({name:c.name, type:c.type, from:c.now, img:c.card, tag:"Promotion", alt:`Proton ${c.name} in Armour Silver, ${c.name === "X50" ? "rear three-quarter" : "side"} view`})),
  ...OTHER.map(o => ({name:o.name, type:o.type, from:o.from, img:o.img, tag:""})),
  ...EMAS.map(e => ({name:e.name, type:"EV", from:e.variants[0][1], img:e.variants[0][2], remote:e.variants[0][3], tag:"EV", alt:`Proton ${e.name} ${e.variants[0][0]}, front three-quarter view`})),
];
const Panel = {
  el: () => $("panel"),
  open(){ this.el().classList.add("open"); this.home(); },
  close(){ this.el().classList.remove("open"); },
  set(body, foot = "", sub = true){ $("pBody").innerHTML = body; $("pFoot").innerHTML = foot; this.el().classList.toggle("sub", sub); $("pBody").scrollTop = 0; },
  home(){
    this.set(`<h4>Welcome! What can we help you with today?</h4>
      <button class="opt main" onclick="Panel.cars()"><span class="emo">🚙</span><span><b>Explore Our Cars</b><span>Browse models, variants, prices and current promotions.</span></span><span class="go">›</span></button>
      <button class="opt" onclick="Panel.enquiry()"><span class="emo">💬</span><span><b>General Enquiry</b><span>Have a question? Send a message and ${AGENT.name} will get back to you.</span></span><span class="go">›</span></button>
      <a class="opt dash" href="tel:+${AGENT.phone}"><span class="emo">🔧</span><span><b>Service and Aftersales</b><span>Servicing, repairs, parts or warranty? Call or WhatsApp us.</span></span><span class="go">☏</span></a>
      <p class="p-link">Prefer WhatsApp? <a href="${wa(`Hi ${AGENT.name}, I'm interested in a Proton.`)}" target="_blank" rel="noopener">Chat with us</a></p>`, "", false);
  },
  cars(filter = "All"){
    const list = ALL_MODELS.filter(m => filter === "All" || m.type === filter);
    this.set(`<h4>Explore Our Cars</h4>
      <div class="pchips">${["All","Sedan","SUV","EV"].map(f => `<button class="pchip${f===filter?" on":""}" onclick="Panel.cars('${f}')">${f}</button>`).join("")}</div>
      <div class="pgrid" id="pGrid"></div>`, `<button class="pbtn" onclick="Panel.home()">Back</button>`);
    list.forEach(m => {
      const c = document.createElement("div"); c.className = "pcar";
      c.innerHTML = `<div class="pic">${m.tag ? `<span class="tag${m.tag==="EV"?" ev":""}">${m.tag === "EV" ? "Electric" : m.tag}</span>` : ""}</div>
        <div class="inf"><b>Proton ${m.name}</b><small>From <strong>${rm0(m.from)}</strong></small><br>
        <a href="#" onclick="Panel.enquiry('Car price','${m.name}');return false">View Details ›</a></div>`;
      c.querySelector(".pic").append(m.remote ? picRemote(m.img, m.remote, m.alt || "Proton " + m.name, "PROTON " + m.name.toUpperCase())
                                              : pic(m.img, m.alt || "Proton " + m.name, "", `<span class="ph" style="background:none">PROTON ${m.name.toUpperCase()}</span>`));
      $("pGrid").append(c);
    });
  },
  enquiry(topic = "", car = ""){
    if (!this.el().classList.contains("open")) this.el().classList.add("open");
    const topics = ["Car price","Current promotion","Booking or test drive","Trade-in","Financing question","Other"];
    this.set(`<h4>General Enquiry</h4>
      <p style="font-size:.85rem;color:#555;margin:-6px 0 14px">Have a question? Send a message and ${AGENT.name} will get back to you.</p>
      <div class="fld"><label for="eName">Full name</label><input id="eName" autocomplete="name"></div>
      <div class="fld"><label>What is your enquiry about?</label>
        <div class="pchips" id="eTopic">${topics.map(t => `<button type="button" class="pchip${t===topic?" on":""}" data-t="${t}">${t}</button>`).join("")}</div></div>
      <div class="fld"><label for="eCar">Related car <i>(optional)</i></label>
        <select id="eCar"><option value="">Not about a specific car</option>${ALL_MODELS.map(m => `<option${m.name===car?" selected":""}>Proton ${m.name}</option>`).join("")}</select></div>
      <div class="fld"><label for="eMsg">Your question or message</label><textarea id="eMsg" maxlength="3000"></textarea></div>
      <label class="consent"><input type="checkbox" id="eOk"> I agree to be contacted about my enquiry and to the processing of my personal data for this purpose.</label>`,
      `<button class="pbtn" onclick="Panel.home()">Back</button><button class="pbtn wa" id="eSend" disabled onclick="Panel.send()">${WA_SVG}Send via WhatsApp</button>`);
    $("eTopic").querySelectorAll(".pchip").forEach(b => b.onclick = () => { $("eTopic").querySelectorAll(".pchip").forEach(x => x.classList.remove("on")); b.classList.add("on"); });
    $("eOk").onchange = () => $("eSend").disabled = !$("eOk").checked;
  },
  send(){
    const t = $("eTopic").querySelector(".on")?.dataset.t || "General enquiry";
    const lines = [`Hi ${AGENT.name}, I have an enquiry.`, `Name: ${$("eName").value.trim() || "-"}`, `About: ${t}`];
    if ($("eCar").value) lines.push(`Car: ${$("eCar").value}`);
    if ($("eMsg").value.trim()) lines.push(`Message: ${$("eMsg").value.trim()}`);
    track("whatsapp_click", {link_location: "enquiry_form", enquiry_topic: t});
    if (t === "Booking or test drive") track("test_drive_click", {link_location: "enquiry_form_send", car: $("eCar").value || "not_specified"});
    open(wa(lines.join("\n")), "_blank");
  },
};
addEventListener("keydown", e => { if (e.key === "Escape") Panel.close(); });

/* ---------- shared sections ---------- */
function buildBanks(){
  const run = $("bRun"); if (!run) return;
  for (let k = 0; k < 2; k++) BANKS.forEach(([f, n, col]) => {
    const d = document.createElement("div"); d.className = "bank";
    d.append(pic(f, n + " logo", "", () => Object.assign(document.createElement("span"), {className:"bname", textContent:n, style:`color:${col}`})));
    run.append(d);
  });
}

/* ---------- Digital Showroom design (only design) ---------- */
(() => {
  document.documentElement.dataset.theme = "digital";
  try { localStorage.removeItem("pns-theme"); } catch (e) {}

  const m = document.getElementById("dxModels"), v = document.getElementById("dxVariants");
  if (m) m.textContent = CARS.length + EMAS.length;
  if (v) v.textContent = CARS.reduce((n, c) => n + c.variants.length, 0) + EMAS.reduce((n, e) => n + e.variants.length, 0);
})();

/* ---------- click tracking (GA4): WhatsApp, phone and test drive ----------
   Test drive buttons are real WhatsApp links, so they still work without JavaScript;
   with JavaScript they open the booking form in the panel instead. */
document.addEventListener("click", e => {
  const el = e.target.closest("a, button");
  if (!el) return;
  const where = el.dataset.trackLoc || el.closest("[id]")?.id || "page";
  if (el.hasAttribute("data-test-drive")) {
    e.preventDefault();
    track("test_drive_click", {link_location: where, car: el.dataset.car || "not_specified"});
    Panel.enquiry("Booking or test drive", el.dataset.car || "");
    return;
  }
  const href = el.getAttribute("href") || "";
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) track("whatsapp_click", {link_location: where});
  else if (href.startsWith("tel:")) track("phone_click", {link_location: where});
}, true);

/* ---------- scroll motion: reveal on scroll, count-up, parallax, progress bar ---------- */
(() => {
  const root = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (still || !("IntersectionObserver" in window)) return;

  /* what moves, and how: up · left · right · zoom; children of a group come in one after another */
  const RULES = [
    ["main h2, .eyebrow, .kick, .process .sub, .d-head, .ev-head, .fine", "up"],
    [".dx-card, .dx-stats > div, .deal, .step, .c-list li, .n-row > *, .calc, .contact .map", "up"],
    [".agent .photo, .gift .g-img", "left"],
    [".agent > div, .gift > div", "right"],
    [".banks, .hero .in", "zoom"]
  ];
  const STAGGER = ".dx-grid, .dx-stats, .deals, .steps, .c-list, .n-row";

  root.classList.add("rv-on");
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io.unobserve(e.target);
    e.target.classList.add("rv-in");
    setTimeout(() => e.target.style.removeProperty("--rv-d"), 1400);
    countUp(e.target);
  }), { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

  const tag = scope => RULES.forEach(([sel, how]) => scope.querySelectorAll(sel).forEach(el => {
    if (el.dataset.rv || el.closest("header, footer, #site-footer, .panel, .p-slide")) return;
    el.dataset.rv = how;
    const g = el.parentElement && el.parentElement.matches(STAGGER) ? [...el.parentElement.children].indexOf(el) : 0;
    if (g) el.style.setProperty("--rv-d", Math.min(g, 6) * 90 + "ms");
    io.observe(el);
  }));

  /* numbers in the showroom stats count up when they appear */
  const countUp = el => el.querySelectorAll(".dx-stats b").forEach(b => {
    const n = parseInt(b.textContent, 10); if (!n || /\D/.test(b.textContent.trim())) return;
    const t0 = performance.now(), run = t => { const k = Math.min(1, (t - t0) / 1200); b.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(run); };
    requestAnimationFrame(run);
  });

  /* thin progress bar under the header */
  const bar = Object.assign(document.createElement("div"), { className: "rv-progress" });
  document.body.append(bar);

  /* soft parallax on big pictures */
  const par = () => [...document.querySelectorAll(".hero > img, .agent .photo.rv-in, .gift .g-img.rv-in")];
  let ticking = false;
  const onScroll = () => {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const h = root.scrollHeight - innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      par().forEach(img => {
        const r = img.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        img.style.setProperty("--rv-py", (k * -28).toFixed(1) + "px");
      });
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);

  const start = () => {
    tag(document);
    onScroll();
    /* deal cards are rebuilt when a tab is clicked: animate the new ones too */
    new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => n.nodeType === 1 && tag(n.parentElement || document))))
      .observe(document.querySelector("main") || document.body, { childList: true, subtree: true });
  };
  document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", start) : start();
})();
