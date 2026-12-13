// @ts-nocheck
// Canvas and terminal engine for the portfolio. Plain DOM code: React renders the
// markup, this file drives the particles, the scroll-driven city and the terminal.
import type { Content } from "@/content/content";

const HEIGHTS = [70, 110, 130, 170, 200, 240, 285];

export type Engine = { refresh: () => void; destroy: () => void };

export function startEngine(getC: () => Content, fonts: { disp: string; body: string }): Engine {
  const $ = (s: string) => document.querySelector(s) as any;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const ac = new AbortController();
  const on = (t: any, ev: string, fn: any) => t.addEventListener(ev, fn, { signal: ac.signal });
  let dead = false;
  let raf = 0;

  /* hero: name made of particles */
  const pc = $("#pc"), px = pc.getContext("2d");
  let ps: any[] = [], W = 0, H = 0, mx = -999, my = -999;
  function build() {
    W = pc.clientWidth; H = pc.clientHeight; pc.width = W * dpr; pc.height = H * dpr;
    px.setTransform(dpr, 0, 0, dpr, 0, 0);
    const o = document.createElement("canvas"); o.width = W; o.height = H;
    const c = o.getContext("2d"); c.textAlign = "center"; c.textBaseline = "middle";
    c.font = `800 100px ${fonts.disp}`;
    const fs = Math.min(150, H / 2.6, ((W - 32) * 100) / c.measureText("MELDEBEK").width);
    c.font = `800 ${fs}px ${fonts.disp}`;
    c.fillText("ALISHER", W / 2, H / 2 - fs * 0.55); c.fillText("MELDEBEK", W / 2, H / 2 + fs * 0.6);
    const a = c.getImageData(0, 0, W, H).data, st = W < 600 ? 3 : 5; ps = [];
    for (let y = 0; y < H; y += st) for (let x = 0; x < W; x += st) if (a[(y * W + x) * 4 + 3] > 128) {
      const k = x / W;
      ps.push({ x: still ? x : Math.random() * W, y: still ? y : Math.random() * H, tx: x, ty: y, vx: 0, vy: 0, s: W < 600 ? 2.2 : 3.4, c: k < 0.38 ? "#6e8bff" : k < 0.66 ? "#eef0f8" : "#ff5c38" });
    }
  }
  const at = (e: any) => { const r = pc.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
  pc.onpointermove = at;
  pc.onpointerleave = pc.onpointercancel = () => { mx = my = -999; };
  pc.onpointerdown = (e: any) => {
    at(e); if (still) return;
    for (const p of ps) { const dx = p.x - mx, dy = p.y - my, l = Math.hypot(dx, dy) || 1, f = Math.max(0, 34 - l / 12); p.vx += (dx / l) * f; p.vy += (dy / l) * f; }
  };
  function particles() {
    px.clearRect(0, 0, W, H); const R = W < 600 ? 60 : 100;
    for (const p of ps) {
      const dx = p.x - mx, dy = p.y - my, q = dx * dx + dy * dy;
      if (q < R * R) { const l = Math.sqrt(q) || 1, f = (1 - l / R) * 5; p.vx += (dx / l) * f; p.vy += (dy / l) * f; }
      p.vx = (p.vx + (p.tx - p.x) * 0.028) * 0.87; p.vy = (p.vy + (p.ty - p.y) * 0.028) * 0.87;
      p.x += p.vx; p.y += p.vy; px.fillStyle = p.c; px.fillRect(p.x, p.y, p.s, p.s);
    }
  }

  /* career route */
  const jobsNow = () => getC().jobs.map((j, i) => ({ ...j, h: HEIGHTS[i] }));
  const N = HEIGHTS.length;
  const mc = $("#mc"), m = mc.getContext("2d"), way = $("#way"), GAP = 6;
  let cam = -3, now = -1, mw = 0, mh = 0;
  const rnd = (x: number, y: number) => Math.abs(Math.sin(x * 91.7 + y * 37.3) * 4375) % 1;
  const progress = () => Math.min(1, Math.max(0, -way.getBoundingClientRect().top / (way.offsetHeight - innerHeight)));
  const goTo = (i: number) => scrollTo({ top: scrollY + way.getBoundingClientRect().top + ((way.offsetHeight - innerHeight) * i) / (N - 1) });
  const dots = $("#dots");
  function renderDots() {
    dots.innerHTML = jobsNow().map((j, i) => `<button aria-label="${j.n}, ${j.w}" data-i="${i}"></button>`).join("");
    [...dots.children].forEach((d: any, k) => d.setAttribute("aria-current", String(k === now)));
  }
  dots.onclick = (e: any) => { if (e.target.dataset.i) goTo(+e.target.dataset.i); };
  function show(i: number) {
    now = i; const j = jobsNow()[i];
    $("#card").innerHTML = `<span class="when">${j.w}</span><h3>${j.n}</h3><b>${j.r}</b><ul>${j.l.map((t) => `<li>${t}</li>`).join("")}</ul><span class="stack">${j.s}</span>`;
    [...dots.children].forEach((d: any, k) => d.setAttribute("aria-current", String(k === i)));
  }
  function city(t: number) {
    const w = mc.clientWidth, h = mc.clientHeight;
    if (w !== mw || h !== mh) { mw = w; mh = h; mc.width = w * dpr; mc.height = h * dpr; }
    m.setTransform(dpr, 0, 0, dpr, 0, 0);
    const target = progress() * (N - 1) * GAP; cam += (target - cam) * (still ? 1 : 0.09);
    const near = Math.min(N - 1, Math.max(0, Math.round(target / GAP))); if (near !== now) show(near);
    const wide = w > 760, U = w < 600 ? 30 : 46, cx = wide ? w * 0.64 : w * 0.56, cy = wide ? h * 0.62 : h * 0.38;
    const iso = (x: number, y: number, z = 0) => [cx + (x - cam - y) * U, cy + (x - cam + y) * U * 0.5 - z];
    const poly = (a: any[], c: string) => { m.beginPath(); a.forEach((q, i) => (i ? m.lineTo(...q) : m.moveTo(...q))); m.closePath(); m.fillStyle = c; m.fill(); };
    const box = (x: number, y: number, s: number, z: number, top: string, l: string, r: string, win: string | null) => {
      poly([iso(x - s, y + s), iso(x + s, y + s), iso(x + s, y + s, z), iso(x - s, y + s, z)], l);
      poly([iso(x + s, y + s), iso(x + s, y - s), iso(x + s, y - s, z), iso(x + s, y + s, z)], r);
      poly([iso(x - s, y - s, z), iso(x + s, y - s, z), iso(x + s, y + s, z), iso(x - s, y + s, z)], top);
      if (win) for (let f = 12; f < z - 8; f += 14) for (let k = -2; k <= 1; k++) {
        if (rnd(x + k, f + y) < 0.45) continue;
        const a = x + k * s * 0.45 + s * 0.08, b = a + s * 0.28;
        poly([iso(a, y + s, f), iso(b, y + s, f), iso(b, y + s, f + 7), iso(a, y + s, f + 7)], win);
      }
    };
    m.clearRect(0, 0, w, h);
    const items: any[] = [], span = Math.ceil((w + h) / U / 1.6) + 4, c0 = Math.round(cam);
    for (let x = c0 - span; x <= c0 + span; x++) for (let y = -14; y < 15; y++) {
      if (Math.abs(y) < 3) continue; const r = rnd(x, y); if (r > 0.55) continue;
      const [sx, sy] = iso(x, y); if (sx < -60 || sx > w + 60 || sy < -20 || sy > h + 120) continue;
      items.push([x + y, () => box(x, y, 0.34, 10 + r * (y < 0 ? 120 : 55), "#232845", "#131730", "#1b1f3a", r < 0.16 ? "#6e8bff66" : null)]);
    }
    jobsNow().forEach((j, i) => {
      const x = i * GAP, k = Math.max(0, 1 - Math.abs(x - cam) / GAP), z = 26 + j.h * (0.3 + 0.7 * k), hot = k > 0.5;
      items.push([x - 2.2, () => {
        box(x, -2.2, 0.75, z, hot ? "#ffc0ad" : "#55609f", hot ? "#b43e24" : "#272e58", hot ? "#ff5c38" : "#384074", hot ? "#ffe9b0" : "#8a96d855");
        const [tx, ty] = iso(x, -2.2, z + 34); m.font = `600 13px ${fonts.body}`; m.textAlign = "center"; m.fillStyle = hot ? "#fff" : "#9aa0b8"; if (w > 620 || ty > 150) m.fillText(j.n, tx, ty); // keep labels out from under the heading on phones
      }]);
    });
    poly([iso(cam - 40, -0.8), iso(cam + 40, -0.8), iso(cam + 40, 0.8), iso(cam - 40, 0.8)], "#171b2e");
    items.sort((a, b) => a[0] - b[0]).forEach((i) => i[1]());
    m.strokeStyle = "#4cf0b4"; m.lineWidth = 4; m.shadowColor = "#4cf0b4"; m.shadowBlur = 16; m.beginPath(); m.moveTo(...iso(cam - 40, 0)); m.lineTo(...iso(cam, 0)); m.stroke();
    const bob = still ? 0 : Math.sin(t / 250) * 2; m.fillStyle = "#fff"; m.beginPath(); m.arc(...iso(cam, 0, 9 + bob), 9, 0, 7); m.fill(); m.shadowBlur = 0;
  }

  /* terminal */
  const out = $("#out"), cmd = $("#cmd"), dlg = $("#dlg"), term = $("#term");
  const say = (text: string, cls?: string) => { const d = document.createElement("div"); d.textContent = text; if (cls) d.className = cls; out.append(d); out.scrollTop = out.scrollHeight; };
  const answerOf = (c: string) => {
    const C = getC();
    if (c === "work") return jobsNow().reverse().map((j) => `${j.w.split(" ·")[0].padEnd(20)} ${j.n}`).join("\n");
    return Object.hasOwn(C.answers, c) ? C.answers[c] : null;
  };
  function run(raw: string) {
    const C = getC(), c = raw.trim().toLowerCase(); if (!c) return;
    say("❯ " + raw.trim(), "c");
    if (c === "clear") { out.textContent = ""; return; }
    if (c === "ride") { say(C.ride); if (dlg.open) dlg.close(); goTo(0); return; }
    if (c === "cv") { say("https://alishergani.github.io/mycv.pdf"); window.open("https://alishergani.github.io/mycv.pdf", "_blank"); return; }
    if (c === "sudo hire alisher") { say(C.sudoStart); C.sudo.forEach((s, i) => setTimeout(() => !dead && say(s), 500 * (i + 1))); return; }
    const a = answerOf(c); say(a ?? C.termNotFound(c));
  }
  const hist: string[] = []; let hi = 0;
  cmd.onkeydown = (e: any) => {
    if (e.key === "Enter") { if (cmd.value.trim()) { hist.push(cmd.value); hi = hist.length; } run(cmd.value); cmd.value = ""; }
    else if (e.key === "ArrowUp" || e.key === "ArrowDown") { e.preventDefault(); hi = Math.max(0, Math.min(hist.length, hi + (e.key === "ArrowUp" ? -1 : 1))); cmd.value = hist[hi] || ""; }
    else if (e.key === "Tab" && cmd.value) { const f = [...Object.keys(getC().answers), "work", "clear", "ride", "cv"].find((k) => k.startsWith(cmd.value)); if (f) { e.preventDefault(); cmd.value = f; } }
  };
  const chips = $("#chips"); chips.textContent = "";
  for (const c of ["help", "about", "now", "work", "skills", "wins", "contact", "ride", "sudo hire alisher"]) {
    const b = document.createElement("button"); b.textContent = c; b.onclick = () => run(c); chips.append(b);
  }
  const boot = () => { out.textContent = ""; say(getC().termBoot); };
  function openTerm() { if (dlg.open) { dlg.close(); return; } dlg.append(term); dlg.showModal(); cmd.focus(); }
  dlg.onclose = () => $("#slot").append(term);
  dlg.onclick = (e: any) => { if (e.target === dlg) dlg.close(); };
  $("#openT").onclick = openTerm;
  on(window, "keydown", (e: any) => { if ((e.metaKey || e.ctrlKey) && e.code === "KeyK") { e.preventDefault(); openTerm(); } });

  /* loop: draw only what is on screen */
  const vis = new Set<string>();
  const io = new IntersectionObserver((es) => es.forEach((e) => vis[e.isIntersecting ? "add" : "delete"]((e.target as any).id)));
  io.observe(pc); io.observe(way);
  function tick(t: number) {
    if (dead) return;
    if (vis.has("pc")) particles(); if (vis.has("way")) city(t);
    raf = requestAnimationFrame(tick);
  }
  on(window, "resize", () => { if (pc.clientWidth !== W) build(); });

  renderDots(); show(0); boot();
  const fam = fonts.disp;
  (document.fonts.load(`800 40px ${fam}`, "AM") as Promise<any>).catch(() => {}).finally(() => { if (dead) return; build(); raf = requestAnimationFrame(tick); });

  return {
    refresh() { renderDots(); show(Math.max(0, now)); boot(); },
    destroy() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ac.abort();
      if (dlg.open) dlg.close();
    },
  };
}
