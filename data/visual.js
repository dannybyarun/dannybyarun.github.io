/* Visual learning for the CSIT 6 site.
   Loaded by learn.html. Every visual is one small machine, keyed to a unit:
   flow (a procedure), layers (a stack), ladder (levels), tree (structure),
   table (a decision table), matrix (two axes), compare (alternatives),
   stack (activation records), graph (boxes and arrows), funnel (drop-off).
   No dependencies and no network: plain DOM and inline SVG only. */
(function () {
  "use strict";

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  /* Auto-play, but never against the OS setting. Any pointer-down cancels the
     scheduled start, so a reader who wants to drive can take over at once. */
  const motionOK = () => { try { return !window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) { return true; } };
  const auto = (root, fn) => {
    if (!motionOK()) return;
    let cancelled = false;
    root.addEventListener("pointerdown", () => { cancelled = true; }, { once: true });
    setTimeout(() => { if (!cancelled && root.isConnected) fn(); }, 450);
  };

  /* ---------------- flow: a procedure, one stage at a time ---------------- */
  function vFlow(spec) {
    const html = `
  <div class="panel">
    ${spec.scenarios ? `<div class="row" data-vscen>${spec.scenarios.map((s, i) => `<button class="ghost" data-scen="${i}">${esc(s.label)}</button>`).join("")}</div>` : ""}
    <div class="row" style="margin-top:${spec.scenarios ? 10 : 0}px">
      <button class="act" data-play>▶ Play</button>
      <button class="ghost" data-pause>Pause</button>
      <button class="ghost" data-step>Step →</button>
      <button class="ghost" data-reset>Reset</button>
    </div>
    <div class="vizlog" data-log>${esc(spec.log || "Press Play, or step through one stage at a time.")}</div>
  </div>
  <div class="panel">
    <div class="pipe" data-pipe>
      ${spec.stages.map((s, i) => `<div class="stage" data-i="${i}"><span class="no">${i + 1}</span><span class="name">${esc(s.name)}</span><span class="desc">${esc(s.desc)}</span></div>`).join("")}
    </div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    const wire = (root) => {
      const stages = [...root.querySelectorAll("[data-pipe] .stage")];
      const logEl = root.querySelector("[data-log]");
      const scenBar = root.querySelector("[data-vscen]");
      let cur = -1, timers = [], scen = 0;
      const clear = () => { timers.forEach(clearTimeout); timers = []; };
      const draw = (st) => stages.forEach((el, i) => { el.className = "stage" + (st[i] ? " " + st[i] : ""); });
      const append = (t) => { logEl.textContent += (logEl.textContent ? "\n" : "") + t; logEl.scrollTop = logEl.scrollHeight; };
      const reset = (msg) => { clear(); cur = -1; draw({}); logEl.textContent = msg || spec.log || "Press Play, or step through one stage at a time."; };
      const step = () => {
        if (cur >= stages.length - 1) return;
        cur++;
        const st = {};
        for (let j = 0; j < cur; j++) st[j] = "pass";
        st[cur] = "now";
        draw(st);
        append("→ " + spec.stages[cur].name);
      };
      const play = () => {
        reset("");
        const s = spec.scenarios ? spec.scenarios[scen] : null;
        const last = s && s.stop != null ? s.stop : stages.length - 1;
        for (let i = 0; i <= last; i++) {
          timers.push(setTimeout(() => {
            const st = {};
            for (let j = 0; j < i; j++) st[j] = "pass";
            st[i] = "now";
            draw(st);
            append("→ " + spec.stages[i].name);
            if (i === last) {
              timers.push(setTimeout(() => {
                const fin = {};
                for (let j = 0; j <= last; j++) fin[j] = "pass";
                if (s && s.stop != null) {
                  fin[last] = "stop";
                  for (let j = last + 1; j < stages.length; j++) fin[j] = "skip";
                  append("\n■ stops here — " + s.code + "\n" + s.why);
                } else {
                  append("\n✔ complete" + (s ? " — " + s.code : "") + "\n" + (s ? s.why : ""));
                }
                draw(fin);
                logEl.scrollTop = logEl.scrollHeight;
              }, 420));
            }
          }, i * 420));
        }
      };
      root.querySelector("[data-step]").addEventListener("click", step);
      root.querySelector("[data-play]").addEventListener("click", play);
      root.querySelector("[data-reset]").addEventListener("click", () => reset());
      if (scenBar) {
        scenBar.addEventListener("click", (e) => {
          const b = e.target.closest("[data-scen]");
          if (!b) return;
          scen = Number(b.dataset.scen);
          scenBar.querySelectorAll("[data-scen]").forEach((x) => (x.style.borderColor = ""));
          b.style.borderColor = "var(--acc)";
          reset(spec.scenarios[scen].label + " — press Play.");
        });
        scenBar.querySelector("[data-scen]").style.borderColor = "var(--acc)";
      }
      root.querySelector("[data-pause]").addEventListener("click", () => {
        if (!timers.length) return;
        clear();
        append("⏸ paused — press Play to restart.");
      });
      auto(root, play);
    };
    return { html, wire };
  }

  /* ---------------- layers: a stack, top to bottom ---------------- */
  function vLayers(spec) {
    const html = `
  <div class="panel">
    <div class="vlayers">
      ${spec.layers.map((l, i) => `
      <div class="vlayer" data-i="${i}" style="--i:${i};max-width:${100 - i * 4}%">
        <b>${esc(l.name)}</b><span>${esc(l.desc)}</span>
      </div>`).join("")}
    </div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      root.querySelectorAll(".vlayer").forEach((el) => el.addEventListener("click", () => {
        const on = el.classList.contains("on");
        root.querySelectorAll(".vlayer").forEach((x) => x.classList.remove("on"));
        if (!on) el.classList.add("on");
      }));
    } };
  }

  /* ---------------- ladder: ordered levels ---------------- */
  function vLadder(spec) {
    const html = `
  <div class="panel">
    <div class="row"><button class="act" data-climb>Climb ▶</button><button class="ghost" data-pause>Pause</button><button class="ghost" data-reset>Reset</button></div>
    <div class="vladder" data-ladder>
      ${spec.levels.map((l, i) => `<div class="vlvl" data-i="${i}"><b>${esc(l.name)}</b><p>${esc(l.desc)}</p></div>`).join("")}
    </div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const levels = [...root.querySelectorAll(".vlvl")];
      let timer = null;
      const light = (i) => levels.forEach((el, j) => el.classList.toggle("on", j === i));
      const pause = () => { clearInterval(timer); timer = null; };
      const climb = () => {
        pause();
        let i = 0;
        light(0);
        timer = setInterval(() => { i++; if (i >= levels.length) { pause(); return; } light(i); }, 700);
      };
      root.querySelector("[data-climb]").addEventListener("click", climb);
      root.querySelector("[data-pause]").addEventListener("click", pause);
      root.querySelector("[data-reset]").addEventListener("click", () => { pause(); light(-1); });
      levels.forEach((el, i) => el.addEventListener("click", () => { pause(); light(i); }));
      auto(root, climb);
    } };
  }

  /* ---------------- tree: structure, with optional bottom-up values ---------------- */
  function vTree(spec) {
    const order = [];
    const build = (n, path) => {
      const kids = (n.c || []).map((c, i) => build(c, path + "." + i)).join("");
      order.push(path);
      const val = n.v != null ? `<span class="tv" data-v="${esc(n.v)}"${spec.reveal ? ` style="visibility:hidden"` : ""}>${esc(n.v)}</span>` : "";
      return `<li><span class="tnode" data-path="${path}" data-note="${esc(n.d || "")}"><span>${esc(n.t)}</span>${val}</span>${kids ? `<ul>${kids}</ul>` : ""}</li>`;
    };
    const tree = build(spec.root, "0");
    const html = `
  <div class="panel">
    ${spec.reveal ? `<div class="row"><button class="act" data-eval>Evaluate bottom-up ▶</button><button class="ghost" data-pause>Pause</button><button class="ghost" data-reset>Hide values</button></div>` : ""}
    <ul class="vtree">${tree}</ul>
    <div class="vizlog" data-log>${esc(spec.log || "Click a node for the rule that produced it.")}</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const logEl = root.querySelector("[data-log]");
      root.querySelectorAll(".tnode").forEach((el) => el.addEventListener("click", () => {
        root.querySelectorAll(".tnode").forEach((x) => x.classList.remove("on"));
        el.classList.add("on");
        logEl.textContent = el.dataset.note || el.textContent.trim();
      }));
      if (spec.reveal) {
        let timers = [];
        const clear = () => { timers.forEach(clearTimeout); timers = []; };
        const hide = () => root.querySelectorAll(".tv").forEach((t) => (t.style.visibility = "hidden"));
        const evaluate = () => {
          clear(); hide();
          order.forEach((p, i) => timers.push(setTimeout(() => {
            const el = root.querySelector('.tnode[data-path="' + p + '"] .tv');
            if (el) { el.style.visibility = "visible"; el.classList.add("on"); }
          }, i * 380)));
        };
        const pause = () => clear();
        root.querySelector("[data-eval]").addEventListener("click", evaluate);
        root.querySelector("[data-pause]").addEventListener("click", pause);
        root.querySelector("[data-reset]").addEventListener("click", () => { clear(); hide(); });
        auto(root, evaluate);
      }
    } };
  }

  /* ---------------- table: a decision table, optionally with modes ---------------- */
  function vTable(spec) {
    const modes = spec.modes || [{ label: spec.label || "Table", cols: spec.cols || [], rows: spec.rows || [], note: spec.note }];
    const html = `
  <div class="panel">
    ${spec.modes ? `<div class="vgtabs" data-modes>${modes.map((m, i) => `<button data-m="${i}" class="${i === 0 ? "on" : ""}">${esc(m.label)}</button>`).join("")}</div>` : ""}
    <div data-table></div>
    <div class="vizlog" data-log>Click any cell for what it means.</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const holder = root.querySelector("[data-table]");
      const logEl = root.querySelector("[data-log]");
      const paint = (mi) => {
        const m = modes[mi];
        holder.innerHTML = `<div class="vtablewrap"><table class="vtable">
          <thead><tr><th></th>${m.cols.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>${m.rows.map((r, ri) => `<tr><td class="rowh">${esc(r.h)}</td>${r.cells.map((c, ci) => {
            const o = typeof c === "string" ? { t: c } : c;
            return `<td data-note="${esc(o.d || "")}" class="${o.hl ? "hl" : ""}">${esc(o.t)}</td>`;
          }).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
        if (m.note) logEl.textContent = m.note;
        holder.querySelectorAll("td[data-note]").forEach((td) => td.addEventListener("click", () => {
          holder.querySelectorAll("td").forEach((x) => x.classList.remove("on"));
          td.classList.add("on");
          logEl.textContent = td.dataset.note || td.textContent;
        }));
      };
      paint(0);
      const bar = root.querySelector("[data-modes]");
      if (bar) bar.addEventListener("click", (e) => {
        const b = e.target.closest("[data-m]");
        if (!b) return;
        bar.querySelectorAll("[data-m]").forEach((x) => x.classList.toggle("on", x === b));
        paint(Number(b.dataset.m));
      });
    } };
  }

  /* ---------------- matrix: two axes ---------------- */
  function vMatrix(spec) {
    const cols = `130px repeat(${spec.x.length}, minmax(120px, 1fr))`;
    const html = `
  <div class="panel">
    <div class="vmatrixwrap"><div class="vmatrix" style="grid-template-columns:${cols}">
      <div class="vmhead">${esc(spec.yLabel || "")} × ${esc(spec.xLabel || "")}</div>
      ${spec.x.map((x) => `<div class="vmhead">${esc(x)}</div>`).join("")}
      ${spec.y.map((y, ri) => `<div class="vmhead">${esc(y)}</div>` + spec.x.map((x, ci) => {
        const c = spec.cells[ri][ci];
        const o = typeof c === "string" ? { t: c } : c;
        return `<div class="vmcell" data-note="${esc(o.d || "")}"><b style="display:block;font-size:12.5px;color:var(--txt)">${esc(o.t)}</b>${o.d ? `<span style="font-size:11.5px;color:var(--mut)">${esc(o.d)}</span>` : ""}</div>`;
      }).join("")).join("")}
    </div></div>
    <div class="vizlog" data-log>Click a cell for the tactic.</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const logEl = root.querySelector("[data-log]");
      root.querySelectorAll(".vmcell").forEach((c) => c.addEventListener("click", () => {
        root.querySelectorAll(".vmcell").forEach((x) => x.classList.remove("on"));
        c.classList.add("on");
        logEl.textContent = c.dataset.note || c.textContent;
      }));
    } };
  }

  /* ---------------- compare: alternatives side by side ---------------- */
  function vCompare(spec) {
    const html = `
  <div class="panel">
    <div class="vcompare">
      ${spec.items.map((it) => `<div class="vcol"><h4>${esc(it.title)}</h4>${it.tag ? `<span class="tag" style="margin-bottom:8px;display:inline-block">${esc(it.tag)}</span>` : ""}<ul>${it.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}
    </div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire() {} };
  }

  /* ---------------- stack: activation records ---------------- */
  function vStack(spec) {
    const html = `
  <div class="panel">
    <div class="row">
      <button class="act" data-push>Push next frame ↓</button>
      <button class="ghost" data-auto>Auto ▶</button>
      <button class="ghost" data-pause>Pause</button>
      <button class="ghost" data-pop>Pop ↑</button>
      <button class="ghost" data-reset>Reset</button>
    </div>
    <div class="vstack" data-stack></div>
    <div class="vizlog" data-log>${esc(spec.log || "Each call pushes a frame; each return pops one.")}</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const stack = root.querySelector("[data-stack]");
      const logEl = root.querySelector("[data-log]");
      let depth = 0;
      const paint = () => {
        stack.innerHTML = spec.frames.slice(0, depth).map((f) => `<div class="vframe"><b>${esc(f.name)}</b><div class="slots">${(f.slots || []).map((s) => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("");
        logEl.textContent = depth ? "depth " + depth + " · top frame: " + spec.frames[depth - 1].name : "stack empty";
      };
      let timer = null;
      const pause = () => { clearInterval(timer); timer = null; };
      const autoPush = () => {
        pause();
        if (depth >= spec.frames.length) { depth = 0; paint(); }
        timer = setInterval(() => {
          if (depth >= spec.frames.length) { pause(); return; }
          depth++; paint();
        }, 650);
      };
      root.querySelector("[data-push]").addEventListener("click", () => { pause(); if (depth < spec.frames.length) depth++; paint(); });
      root.querySelector("[data-pop]").addEventListener("click", () => { pause(); if (depth > 0) depth--; paint(); });
      root.querySelector("[data-reset]").addEventListener("click", () => { pause(); depth = 0; paint(); });
      root.querySelector("[data-auto]").addEventListener("click", autoPush);
      root.querySelector("[data-pause]").addEventListener("click", pause);
      paint();
      auto(root, autoPush);
    } };
  }

  /* ---------------- graph: boxes and arrows, with a walk ---------------- */
  let vgSeq = 0;
  function vGraph(spec) {
    const W = spec.w || 620, H = spec.h || 300;
    const by = {};
    spec.nodes.forEach((n) => { by[n.id] = n; });
    const cx = (n) => n.x + n.w / 2, cy = (n) => n.y + n.h / 2;
    const clip = (n, ux, uy) => {
      const hw = n.w / 2, hh = n.h / 2;
      const tx = ux ? hw / Math.abs(ux) : Infinity;
      const ty = uy ? hh / Math.abs(uy) : Infinity;
      const t = Math.min(tx, ty);
      return { x: cx(n) + ux * t, y: cy(n) + uy * t };
    };
    const uid = "vg" + ++vgSeq;
    let svg = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img">
      <defs><marker id="${uid}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--mut)"/></marker></defs>`;
    const paths = [];
    (spec.edges || []).forEach((e, i) => {
      const a = by[e.a], b = by[e.b];
      if (!a || !b) return;
      const dx = cx(b) - cx(a), dy = cy(b) - cy(a);
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len, uy = dy / len;
      const p1 = clip(a, ux, uy), p2 = clip(b, -ux, -uy);
      const d = "M" + p1.x + "," + p1.y + " L" + p2.x + "," + p2.y;
      paths.push(d);
      svg += `<path class="vgedge" data-e="${i}" d="${d}" marker-end="url(#${uid})"${e.dash ? ` stroke-dasharray="5 4"` : ""}/>`;
      if (e.label) {
        svg += `<text class="vgedgelabel" x="${(p1.x + p2.x) / 2}" y="${(p1.y + p2.y) / 2 - 5}" text-anchor="middle">${esc(e.label)}</text>`;
      }
    });
    spec.nodes.forEach((n) => {
      const lines = String(n.label).split("\n");
      const y0 = cy(n) - (lines.length - 1) * 6 + 4;
      const tspan = lines.map((l, i) => `<tspan x="${cx(n)}" dy="${i === 0 ? 0 : 13}">${esc(l)}</tspan>`).join("");
      svg += `<g class="vgnode" data-n="${n.id}"><rect x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="8"/><text y="${y0}">${tspan}</text></g>`;
    });
    svg += `</svg>`;
    const html = `
  <div class="panel">
    ${spec.steps ? `<div class="row"><button class="act" data-play>▶ Walk</button><button class="ghost" data-pause>Pause</button><button class="ghost" data-step>Step →</button><button class="ghost" data-reset>Reset</button></div>` : ""}
    <div class="vgwrap">${svg}</div>
    <div class="vizlog" data-log>${esc(spec.log || "Click a box for what it does.")}</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const logEl = root.querySelector("[data-log]");
      const nodes = [...root.querySelectorAll(".vgnode")];
      const edges = [...root.querySelectorAll(".vgedge")];
      const paint = (st) => {
        nodes.forEach((g) => g.classList.toggle("hl", !st || (st.nodes || []).includes(g.dataset.n)));
        edges.forEach((p, i) => p.classList.toggle("hl", !!st && (st.edges || []).includes(i)));
      };
      nodes.forEach((g) => g.addEventListener("click", () => {
        const n = spec.nodes.find((x) => x.id === g.dataset.n);
        paint({ nodes: [g.dataset.n] });
        logEl.textContent = (n && n.d) || g.textContent.trim();
      }));
      if (!spec.steps) return;
      let cur = -1, timers = [];
      const clear = () => { timers.forEach(clearTimeout); timers = []; };
      const reset = () => { clear(); cur = -1; paint(null); logEl.textContent = spec.log || "Press Walk to trace the path."; };
      const step = () => {
        if (cur >= spec.steps.length - 1) return;
        cur++;
        const s = spec.steps[cur];
        paint(s);
        logEl.textContent = s.label + "\n" + s.desc;
      };
      const walk = () => {
        reset();
        spec.steps.forEach((s, i) => timers.push(setTimeout(() => {
          paint(s);
          logEl.textContent = s.label + "\n" + s.desc;
        }, i * 900)));
      };
      const pause = () => { clear(); logEl.textContent = "⏸ paused — press Walk to restart."; };
      root.querySelector("[data-step]").addEventListener("click", step);
      root.querySelector("[data-play]").addEventListener("click", walk);
      root.querySelector("[data-pause]").addEventListener("click", pause);
      root.querySelector("[data-reset]").addEventListener("click", reset);
      auto(root, walk);
    } };
  }

  /* ---------------- funnel: drop-off ---------------- */
  function vFunnel(spec) {
    const max = Math.max(...spec.stages.map((s) => s.value || 0), 1);
    const html = `
  <div class="panel">
    <div class="vfunnel">
      ${spec.stages.map((s, i) => `<div class="vfstep" data-i="${i}" style="width:${Math.max(30, Math.round((s.value / max) * 100))}%">
        <b>${esc(s.name)}</b><span class="fv">${esc(s.value)}</span><p>${esc(s.desc)}</p></div>`).join("")}
    </div>
    <div class="vizlog" data-log>Click a stage for the drop-off.</div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const logEl = root.querySelector("[data-log]");
      if (motionOK()) {
        const steps = [...root.querySelectorAll(".vfstep")];
        const finals = steps.map((el) => el.style.width);
        steps.forEach((el) => (el.style.width = "0%"));
        steps.forEach((el, i) => setTimeout(() => { el.style.width = finals[i]; }, 80 + i * 120));
      }
      root.querySelectorAll(".vfstep").forEach((el, i) => el.addEventListener("click", () => {
        root.querySelectorAll(".vfstep").forEach((x) => x.classList.remove("on"));
        el.classList.add("on");
        const s = spec.stages[i], prev = spec.stages[i - 1];
        logEl.textContent = prev ? s.name + ": " + s.value + " of " + prev.value + " (" + Math.round((s.value / prev.value) * 100) + "% survive)" : s.name + ": " + s.value;
      }));
    } };
  }

  /* ---------------- tabs: a small set of alternatives ---------------- */
  function vTabs(spec) {
    const html = `
  <div class="panel">
    <div class="vgtabs" data-tabs>${spec.tabs.map((t, i) => `<button data-t="${i}" class="${i === 0 ? "on" : ""}">${esc(t.label)}</button>`).join("")}</div>
    <div data-body></div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const body = root.querySelector("[data-body]");
      const show = (i) => {
        root.querySelectorAll("[data-t]").forEach((b) => b.classList.toggle("on", Number(b.dataset.t) === i));
        const r = spec.tabs[i].render();
        body.innerHTML = r.html;
        if (r.wire) r.wire(body);
      };
      root.querySelector("[data-tabs]").addEventListener("click", (e) => {
        const b = e.target.closest("[data-t]");
        if (b) show(Number(b.dataset.t));
      });
      show(0);
    } };
  }

  /* ---------------- symbol table: hash buckets with chaining ---------------- */
  function symbolViz(spec) {
    const N = spec.buckets || 8;
    const hash = (s) => { let h = 0; for (const ch of String(s).toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h % N; };
    const table = Array.from({ length: N }, () => []);
    (spec.seed || []).forEach(([k, v]) => table[hash(k)].push({ k, v }));
    const html = `
  <div class="panel">
    <div class="row">
      <div class="field"><label>Identifier</label><input id="symk" value="rate" spellcheck="false" /></div>
      <div class="field"><label>Type / value</label><input id="symv" value="float" spellcheck="false" /></div>
      <button class="act" data-ins>Insert</button>
      <button class="ghost" data-look>Lookup</button>
      <button class="ghost" data-del>Delete</button>
    </div>
    <div class="vizlog" data-log>Hash = (h × 31 + charCode) mod ${N}. A collision chains in the same bucket.</div>
  </div>
  <div class="panel"><div data-buckets></div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const holder = root.querySelector("[data-buckets]");
      const logEl = root.querySelector("[data-log]");
      const keyEl = root.querySelector("#symk");
      const valEl = root.querySelector("#symv");
      const paint = (hot) => {
        holder.innerHTML = table.map((chain, i) => `<div class="unitrow" style="gap:8px">
          <span style="font:11px ui-monospace,monospace;color:var(--dim);min-width:22px">[${i}]</span>
          <span style="display:flex;gap:6px;flex-wrap:wrap;flex:1">${chain.length ? chain.map((e) => `<span class="tag" style="${hot === e.k ? "border-color:var(--acc);color:var(--txt)" : ""}">${esc(e.k)} : ${esc(e.v)}</span>`).join(`<span style="color:var(--dim)">→</span>`) : `<span style="font-size:11.5px;color:var(--dim)">empty</span>`}</span>
        </div>`).join("");
      };
      paint(null);
      root.querySelector("[data-ins]").addEventListener("click", () => {
        const k = keyEl.value.trim(); if (!k) return;
        const b = hash(k);
        if (table[b].some((e) => e.k === k)) { logEl.textContent = k + " already in bucket " + b + " — update in place."; table[b].find((e) => e.k === k).v = valEl.value; }
        else { table[b].push({ k, v: valEl.value }); logEl.textContent = "insert " + k + " → hash " + b + " → bucket " + b + (table[b].length > 1 ? " (collision, chained)" : ""); }
        paint(k);
      });
      root.querySelector("[data-look]").addEventListener("click", () => {
        const k = keyEl.value.trim(); const b = hash(k);
        const hit = table[b].find((e) => e.k === k);
        logEl.textContent = hit ? "lookup " + k + " → hash " + b + " → found " + hit.v + " after " + (table[b].indexOf(hit) + 1) + " probe(s)" : "lookup " + k + " → hash " + b + " → not found";
        paint(hit ? k : null);
      });
      root.querySelector("[data-del]").addEventListener("click", () => {
        const k = keyEl.value.trim(); const b = hash(k);
        const at = table[b].findIndex((e) => e.k === k);
        if (at >= 0) { table[b].splice(at, 1); logEl.textContent = "delete " + k + " → bucket " + b + " → chain shortened"; }
        else logEl.textContent = "delete " + k + " → not in bucket " + b;
        paint(null);
      });
    } };
  }

  /* ---------------- optimizer: toggles that rewrite the code ---------------- */
  function optViz(spec) {
    const html = `
  <div class="panel">
    <div class="row" data-opts>
      <label class="hintline" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-opt="fold" checked> constant folding</label>
      <label class="hintline" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-opt="cse" checked> common subexpression</label>
      <label class="hintline" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-opt="copy" checked> copy propagation</label>
      <label class="hintline" style="display:flex;gap:6px;align-items:center"><input type="checkbox" data-opt="dce" checked> dead code</label>
    </div>
    <pre data-code style="margin-top:10px"></pre>
    <div class="vizlog" data-log></div>
    ${spec.note ? `<p class="viznote">${esc(spec.note)}</p>` : ""}
  </div>`;
    return { html, wire(root) {
      const code = root.querySelector("[data-code]");
      const logEl = root.querySelector("[data-log]");
      const state = {};
      root.querySelectorAll("[data-opt]").forEach((c) => { state[c.dataset.opt] = c.checked; c.addEventListener("change", () => { state[c.dataset.opt] = c.checked; paint(); }); });
      const paint = () => {
        let lines = ["t1 = 2 * 3", "t2 = a + t1", "t3 = a + t1", "t4 = t2 * t3", "x = t4", "if (false) y = 1"];
        const did = [];
        if (state.fold) { lines[0] = "t1 = 6"; did.push("folding: 2 * 3 → 6"); }
        if (state.cse) { lines[2] = "t3 = t2"; did.push("CSE: t3 reuses t2"); }
        if (state.copy) { lines[3] = "t4 = t2 * t2"; did.push("copy propagation: t3 → t2"); }
        if (state.dce) { lines = lines.filter((l) => !l.startsWith("if (false)")); did.push("dead code: unreachable branch removed"); }
        code.textContent = lines.join("\n");
        logEl.textContent = (did.length ? did.join(" · ") : "no optimisation — six lines, four temporaries") + "\n" + lines.length + " lines · " + lines.filter((l) => /^t\d/.test(l)).length + " temporaries";
      };
      paint();
    } };
  }

  /* ---------------- registry (filled below) ---------------- */
  const VIZ = [];
  /* ===== Compiler Design ===== */
  VIZ.push(
    { id: "compiler-phases", sub: "cdc", n: 1, tag: "CDC U1", title: "Compiler phases", desc: "Follow one source file from characters to target code, and see which phase catches which error.", render: () => vFlow({
      stages: [
        { name: "Source program", desc: "characters on disk" },
        { name: "Preprocessor", desc: "macros, #include, conditional compilation" },
        { name: "Lexical analysis", desc: "characters → tokens; strips whitespace and comments" },
        { name: "Syntax analysis", desc: "tokens → parse tree; checks the grammar" },
        { name: "Semantic analysis", desc: "types, scopes, declarations; consults the symbol table" },
        { name: "Intermediate code", desc: "three-address code or a syntax tree" },
        { name: "Optimiser", desc: "same meaning, fewer instructions" },
        { name: "Code generation", desc: "target assembly and registers" },
        { name: "Target program", desc: "object code ready to link" }
      ],
      scenarios: [
        { label: "Valid program", stop: null, code: "no errors", why: "Every phase hands its output to the next. The symbol table is read and written throughout, and the error handler stays quiet." },
        { label: "Illegal character", stop: 2, code: "lexical error: @ at line 4", why: "The scanner cannot form a token, so the parser never sees the input. Report the line and stop." },
        { label: "Missing semicolon", stop: 3, code: "syntax error: expected ; at line 9", why: "Tokens are valid individually, but they do not fit the grammar, so no parse tree is produced." },
        { label: "Undeclared variable", stop: 4, code: "semantic error: x undeclared", why: "The tree is well formed, but the symbol table has no entry for x. This is a meaning error, not a syntax one." }
      ],
      note: "Front end = lexical + syntax + semantic (analysis). Back end = intermediate code + optimiser + codegen (synthesis). The symbol table and error handler span both halves."
    }) },
    { id: "parser-table", sub: "cdc", n: 2, tag: "CDC U2", title: "LL(1) and SLR parsing tables", desc: "Read a grammar, its FIRST/FOLLOW sets, and the table a parser actually executes — then see why a conflict matters.", render: () => vTable({
      modes: [
        { label: "LL(1) table", cols: ["id", "+", "*", "(", ")", "$"], rows: [
          { h: "E", cells: ["E→TE′", "—", "—", "E→TE′", "—", "—"] },
          { h: "E′", cells: ["—", "E′→+TE′", "—", "—", "E′→ε", "E′→ε"] },
          { h: "T", cells: ["T→FT′", "—", "—", "T→FT′", "—", "—"] },
          { h: "T′", cells: ["—", "T′→ε", "T′→*FT′", "—", "T′→ε", "T′→ε"] },
          { h: "F", cells: ["F→id", "—", "—", "F→(E)", "—", "—"] }
        ], note: "LL(1) reads left to right, builds a leftmost derivation, and needs one lookahead token. A blank cell is an error; no cell may hold two productions." },
        { label: "SLR table", cols: ["c", "d", "$", "S", "C"], rows: [
          { h: "0", cells: ["s3", "s4", "—", "1", "2"] },
          { h: "1", cells: ["—", "—", "acc", "—", "—"] },
          { h: "2", cells: ["s3", "s4", "—", "—", "5"] },
          { h: "3", cells: ["s3", "s4", "—", "—", "6"] },
          { h: "4", cells: ["r3", "r3", "r3", "—", "—"] },
          { h: "5", cells: ["—", "—", "r1", "—", "—"] },
          { h: "6", cells: ["r2", "r2", "r2", "—", "—"] }
        ], note: "Grammar: S→CC, C→cC | d. s = shift and push the state; r = reduce by that production; acc = accept. A cell with two actions is a shift/reduce or reduce/reduce conflict." }
      ],
      note: "The table is the parser. FIRST tells you which production can start a string; FOLLOW tells you when ε is the right choice. Build the table once and parsing is mechanical."
    }) },
    { id: "sdt-tree", sub: "cdc", n: 3, tag: "CDC U3", title: "Syntax-directed translation", desc: "Evaluate 3 * 4 + 5 on the tree, bottom-up, and watch synthesized attributes reach the root.", render: () => vTree({
      reveal: true,
      root: { t: "+", v: "17", d: "The root rule E → E + T takes the value of both children and adds them.", c: [
        { t: "*", v: "12", d: "E → E * T: 3 and 4 are both known, so 3 * 4 = 12 is synthesized here.", c: [
          { t: "3", v: "3", d: "A leaf: its value is the token itself." },
          { t: "4", v: "4", d: "A leaf: its value is the token itself." }
        ] },
        { t: "5", v: "5", d: "A leaf: its value is the token itself." }
      ] },
      note: "S-attributed definitions use only synthesized attributes, so one bottom-up pass is enough. L-attributed definitions also allow inherited attributes, which flow down the tree and need a left-to-right pass."
    }) },
    { id: "type-check", sub: "cdc", n: 4, tag: "CDC U4", title: "Type checking an expression", desc: "Walk x + y * 2 and see the widening rule assign a type to every node.", render: () => vTree({
      root: { t: "+ : float", d: "Rule: if either operand is float, widen the other to float. The root type is the expression's type.", c: [
        { t: "x : float", d: "Declared float in the symbol table." },
        { t: "* : int", d: "int * int stays int; both children agree." , c: [
          { t: "y : int", d: "Declared int in the symbol table." },
          { t: "2 : int", d: "An integer literal." }
        ] }
      ] },
      note: "A type checker is a syntax-directed translation that computes a type attribute at every node. A mismatch is reported at the smallest subtree that contains it, which is why the error points at y * 2, not at the whole line."
    }) },
    { id: "symbol-table", sub: "cdc", n: 5, tag: "CDC U5", title: "Symbol table with chaining", desc: "Insert, look up and delete identifiers; collisions chain in the same hash bucket.", render: () => symbolViz({
      buckets: 8,
      seed: [["sum", "int"], ["name", "string"], ["rate", "float"], ["total", "int"]],
      note: "The table stores name, type, scope, storage class and location. A hash table gives O(1) average lookup; chaining handles collisions. The compiler writes here during lexical and semantic analysis and reads here during code generation."
    }) },
    { id: "activation-stack", sub: "cdc", n: 6, tag: "CDC U6", title: "Run-time activation records", desc: "Push and pop call frames; see parameters, locals, return address and links.", render: () => vStack({
      frames: [
        { name: "main()", slots: ["return: —", "locals: x = 2", "control link: —"] },
        { name: "compute(n = 4)", slots: ["return: main + 12", "params: n = 4", "locals: i = 0", "control link: main"] },
        { name: "fact(n = 3)", slots: ["return: compute + 8", "params: n = 3", "locals: acc = 1", "control link: compute"] }
      ],
      note: "Each call pushes an activation record: actual parameters, return address, saved registers, locals and temporaries. The control link points to the caller's frame; the access link points to the enclosing scope. A return pops the frame and jumps to the saved address."
    }) },
    { id: "flow-graph", sub: "cdc", n: 8, tag: "CDC U8", title: "Basic blocks and flow graph", desc: "Split a loop into basic blocks and trace the back edge that makes it a loop.", render: () => vGraph({
      w: 660, h: 290,
      nodes: [
        { id: "B1", x: 20, y: 120, w: 100, h: 50, label: "B1\ni = 0", d: "Entry block: initialise the induction variable." },
        { id: "B2", x: 180, y: 120, w: 120, h: 50, label: "B2\nif i < n", d: "The loop test. Two successors: body on true, exit on false." },
        { id: "B3", x: 360, y: 40, w: 130, h: 50, label: "B3\nsum += a[i]", d: "Loop body: one straight-line block." },
        { id: "B4", x: 360, y: 200, w: 110, h: 50, label: "B4\ni++", d: "Increment, then jump back to the test." },
        { id: "B5", x: 540, y: 120, w: 100, h: 50, label: "B5\nreturn sum", d: "Exit block." }
      ],
      edges: [
        { a: "B1", b: "B2" }, { a: "B2", b: "B3", label: "T" }, { a: "B2", b: "B5", label: "F" }, { a: "B3", b: "B4" }, { a: "B4", b: "B2", label: "back" }
      ],
      steps: [
        { label: "Entry", desc: "B1 falls through to B2. A basic block has one entry and one exit; control never branches into its middle.", nodes: ["B1", "B2"], edges: [0] },
        { label: "Loop body", desc: "B2 is true, so B3 runs, then B4 increments and jumps back. The edge B4 → B2 is the back edge.", nodes: ["B2", "B3", "B4"], edges: [1, 3, 4] },
        { label: "Exit", desc: "When i < n is false, control leaves through B5. That is the only way out of the loop.", nodes: ["B2", "B5"], edges: [2] }
      ],
      note: "A basic block is a maximal straight-line sequence: no jumps in except at the top, no jumps out except at the bottom. The flow graph makes loops visible, which is what optimisation and register allocation work on."
    }) },
    { id: "optimizer", sub: "cdc", n: 9, tag: "CDC U9", title: "Code optimisation, one pass at a time", desc: "Toggle folding, CSE, copy propagation and dead-code removal; watch the instruction count fall.", render: () => optViz({
      note: "Optimisation must preserve meaning. Local passes work inside a basic block; global passes need the flow graph. The exam usually asks for the transformation and one before/after example, not a compiler."
    }) }
  );

  /* ===== Software Engineering ===== */
  VIZ.push(
    { id: "process-models", sub: "se", n: 2, tag: "SE U2", title: "Process models compared", desc: "Waterfall, incremental and spiral side by side — what each one assumes about change.", render: () => vCompare({
      items: [
        { title: "Waterfall", tag: "plan-driven", points: ["Requirements → design → code → test → maintain, once, in order.", "A phase is signed off before the next starts.", "Change is expensive because it flows back up.", "Fits stable, well-understood, regulated work."] },
        { title: "Incremental", tag: "delivery in slices", points: ["Build the system in increments, each usable.", "Requirements are prioritised, not frozen.", "Early increments expose risk sooner.", "Fits most business systems."] },
        { title: "Spiral", tag: "risk-driven", points: ["Each loop = objective, risk analysis, engineering, review.", "The spiral is a risk-reduction device, not a delivery order.", "Expensive; fits large, high-risk projects.", "Prototyping sits inside the loop."] }
      ],
      note: "The examiner wants the shape, one strength, one weakness and one system where it fits. Never say one model is simply better: say what it assumes."
    }) },
    { id: "agile-sprint", sub: "se", n: 3, tag: "SE U3", title: "One agile sprint", desc: "Run a sprint from backlog to increment, then break it with scope creep and a blocker.", render: () => vFlow({
      stages: [
        { name: "Product backlog", desc: "ordered stories, owned by the product owner" },
        { name: "Sprint planning", desc: "pick a sprint goal and a sprint backlog" },
        { name: "Design + build", desc: "short iterations, pair review, continuous integration" },
        { name: "Daily scrum", desc: "15 minutes: done, next, blocked" },
        { name: "Sprint review", desc: "demo the working increment to stakeholders" },
        { name: "Retrospective", desc: "inspect the process, choose one improvement" },
        { name: "Increment", desc: "potentially shippable, tested, documented" }
      ],
      scenarios: [
        { label: "Healthy sprint", stop: null, code: "increment shipped", why: "The team keeps the sprint goal fixed, reviews daily, and demos real software. The retrospective changes the process, not the product." },
        { label: "Scope creep", stop: 2, code: "sprint goal abandoned", why: "New stories are added mid-sprint. The team either drops the goal or works overtime; both destroy the estimate. New work goes back to the product backlog." },
        { label: "Blocker ignored", stop: 3, code: "no increment", why: "An impediment is raised in the daily scrum but not removed. The scrum master owns removing it; the team does not silently absorb it." }
      ],
      note: "Agile is not no-planning. It is short planning with a fixed goal, a visible backlog and a working increment at the end. The four values and twelve principles are the exam framing."
    }) },
    { id: "requirements", sub: "se", n: 4, tag: "SE U4", title: "Requirements engineering process", desc: "Elicit, analyse, specify, validate, manage — and see where each failure enters.", render: () => vFlow({
      stages: [
        { name: "Elicitation", desc: "interviews, observation, workshops, prototypes" },
        { name: "Analysis + negotiation", desc: "resolve conflicts, prioritise, check feasibility" },
        { name: "Specification", desc: "write the SRS: functional + non-functional" },
        { name: "Validation", desc: "review, prototype, test against the real need" },
        { name: "Requirements management", desc: "trace, version and control change" }
      ],
      scenarios: [
        { label: "Conflicting stakeholders", stop: 1, code: "unresolved conflict", why: "Two departments want incompatible rules. Negotiation must choose and record the trade-off; writing both into the SRS guarantees a failed build." },
        { label: "Ambiguous requirement", stop: 3, code: "rework after review", why: "The sentence is grammatically fine but untestable. Validation catches it before design, which is why validation is cheaper than testing." },
        { label: "Change after sign-off", stop: 4, code: "controlled change", why: "A change request is assessed for cost and impact, then traced through design and tests. Uncontrolled change is scope creep." }
      ],
      note: "A good SRS is correct, unambiguous, complete, consistent, ranked, verifiable, modifiable and traceable. The paper often asks for those characteristics with an example."
    }) },
    { id: "uml-models", sub: "se", n: 5, tag: "SE U5", title: "UML models: use case and class", desc: "Read a use-case diagram and a class diagram, then see what each one is for.", render: () => vTabs({
      tabs: [
        { label: "Use case", render: () => vGraph({
          w: 620, h: 270,
          nodes: [
            { id: "C", x: 20, y: 105, w: 110, h: 55, label: "Customer\n(actor)", d: "An actor is a role outside the system, not a person." },
            { id: "B", x: 190, y: 35, w: 120, h: 55, label: "Browse\ncatalog", d: "A use case is a service the system offers, written as a verb phrase." },
            { id: "O", x: 190, y: 155, w: 120, h: 55, label: "Place\norder", d: "The base use case for the checkout story." },
            { id: "P", x: 380, y: 155, w: 110, h: 55, label: "Pay", d: "A separate use case; Place order may include it." },
            { id: "L", x: 380, y: 35, w: 120, h: 55, label: "«include»\nLogin", d: "Included behaviour is always executed. The dashed arrow points TO the included case." }
          ],
          edges: [
            { a: "C", b: "B" }, { a: "C", b: "O" }, { a: "O", b: "P" }, { a: "O", b: "L", dash: true, label: "include" }
          ],
          steps: [
            { label: "Actor", desc: "The customer interacts through the system boundary.", nodes: ["C"], edges: [0, 1] },
            { label: "Base case", desc: "Place order is the service being described.", nodes: ["O"], edges: [1, 2] },
            { label: "«include»", desc: "Login is always part of Place order. «extend» would be optional and point the other way.", nodes: ["L"], edges: [3] }
          ],
          note: "Use case diagram: actors, ovals, associations, «include» and «extend». It says who can do what, not how."
        }) },
        { label: "Class", render: () => vGraph({
          w: 640, h: 280,
          nodes: [
            { id: "Cu", x: 20, y: 30, w: 130, h: 70, label: "Customer\nid\nname", d: "A class box: name, attributes, operations. Multiplicity sits at both ends of every association." },
            { id: "O", x: 210, y: 30, w: 130, h: 80, label: "Order\nid\ndate\ntotal()", d: "The order owns its lines; deleting an order deletes its lines (composition)." },
            { id: "OL", x: 400, y: 30, w: 150, h: 80, label: "OrderLine\nqty\nlineTotal()", d: "A line records quantity and the price at the time of order." },
            { id: "P", x: 400, y: 170, w: 150, h: 70, label: "Product\nid\nprice", d: "A product can appear on many order lines." }
          ],
          edges: [
            { a: "Cu", b: "O", label: "1 .. *" }, { a: "O", b: "OL", label: "1 .. *" }, { a: "OL", b: "P", label: "* .. 1" }
          ],
          steps: [
            { label: "Objects", desc: "Each box is a class: name, attributes, operations.", nodes: ["Cu", "O", "OL", "P"], edges: [] },
            { label: "Associations", desc: "Read the multiplicity at the far end: one customer has many orders.", nodes: ["Cu", "O", "OL"], edges: [0, 1] },
            { label: "Product link", desc: "An order line refers to exactly one product; a product can appear on many lines.", nodes: ["OL", "P"], edges: [2] }
          ],
          note: "A class diagram is structural. A sequence diagram is behavioural: lifelines, calls and returns over time. The paper often asks for both."
        }) }
      ],
      note: "Draw the boundary, label every arrow, and give every association a multiplicity. Those are the marks."
    }) },
    { id: "architecture-patterns", sub: "se", n: 6, tag: "SE U6", title: "Architectural patterns", desc: "MVC, layered, client-server and pipe-filter as boxes and arrows.", render: () => vTabs({
      tabs: [
        { label: "MVC", render: () => vGraph({
          w: 620, h: 270,
          nodes: [
            { id: "V", x: 20, y: 30, w: 130, h: 55, label: "View\n(HTML)", d: "Renders the model; never contains business rules." },
            { id: "C", x: 230, y: 30, w: 140, h: 55, label: "Controller\naction", d: "Takes input, updates the model, chooses the view." },
            { id: "M", x: 230, y: 165, w: 140, h: 55, label: "Model\n+ rules", d: "Owns state and invariants. It does not know about HTML." },
            { id: "D", x: 450, y: 165, w: 120, h: 55, label: "Database", d: "Persistence behind the model." }
          ],
          edges: [
            { a: "V", b: "C" }, { a: "C", b: "M" }, { a: "M", b: "V", dash: true, label: "notify" }, { a: "M", b: "D" }
          ],
          note: "MVC separates presentation, control and domain state. The view can change without touching the model."
        }) },
        { label: "Layered", render: () => vGraph({
          w: 440, h: 290,
          nodes: [
            { id: "U", x: 110, y: 20, w: 210, h: 55, label: "UI layer", d: "User interaction only." },
            { id: "D", x: 110, y: 105, w: 210, h: 55, label: "Domain layer", d: "Business rules and entities." },
            { id: "P", x: 110, y: 190, w: 210, h: 55, label: "Data layer", d: "Persistence and external services." }
          ],
          edges: [{ a: "U", b: "D" }, { a: "D", b: "P" }],
          note: "Calls go downward only. A layer exposes an interface and hides its implementation, so a layer can be replaced."
        }) },
        { label: "Client-server", render: () => vGraph({
          w: 620, h: 220,
          nodes: [
            { id: "C", x: 20, y: 75, w: 150, h: 55, label: "Clients\nbrowser / app", d: "Many clients, one protocol." },
            { id: "S", x: 240, y: 75, w: 160, h: 55, label: "Server\nlogic", d: "Centralised rules, shared state." },
            { id: "D", x: 460, y: 75, w: 130, h: 55, label: "Database", d: "One authoritative store." }
          ],
          edges: [{ a: "C", b: "S" }, { a: "S", b: "D" }],
          note: "Easy to secure and back up; the server is a single point of failure and a scaling bottleneck."
        }) },
        { label: "Pipe-filter", render: () => vGraph({
          w: 660, h: 200,
          nodes: [
            { id: "S", x: 10, y: 70, w: 100, h: 55, label: "Source", d: "Produces a stream." },
            { id: "A", x: 150, y: 70, w: 100, h: 55, label: "Filter A", d: "Transforms, no shared state." },
            { id: "B", x: 290, y: 70, w: 100, h: 55, label: "Filter B", d: "Transforms, no shared state." },
            { id: "C", x: 430, y: 70, w: 100, h: 55, label: "Filter C", d: "Transforms, no shared state." },
            { id: "K", x: 570, y: 70, w: 80, h: 55, label: "Sink", d: "Consumes the result." }
          ],
          edges: [{ a: "S", b: "A" }, { a: "A", b: "B" }, { a: "B", b: "C" }, { a: "C", b: "K" }],
          note: "Filters are independent and composable, which fits compilers and data pipelines. The cost is parsing the stream at every boundary."
        }) }
      ],
      note: "For each pattern the paper wants boxes, arrows, one advantage, one disadvantage and one system where it fits."
    }) },
    { id: "testing-levels", sub: "se", n: 8, tag: "SE U8", title: "Testing levels and the V-model", desc: "Unit, integration, system, acceptance — and the development activity each one pairs with.", render: () => vLadder({
      levels: [
        { name: "Unit testing", desc: "One function or class in isolation. Written by the developer, often with a mock. Pairs with detailed design." },
        { name: "Integration testing", desc: "Modules together: interfaces, data formats, error paths. Pairs with architectural design." },
        { name: "System testing", desc: "The whole product against the requirements, including non-functional tests. Pairs with requirements." },
        { name: "Acceptance testing", desc: "The customer decides whether it is fit for purpose: alpha, beta, or user acceptance. Pairs with the business case." }
      ],
      note: "Verification asks are we building it right (reviews, inspections). Validation asks are we building the right thing (system and acceptance tests). The V-model makes the pairing explicit: every level of build has a matching level of test."
    }) }
  );

  /* ===== E-Governance ===== */
  VIZ.push(
    { id: "egov-lifecycle", sub: "egov", n: 1, tag: "EGOV U1", title: "E-government service lifecycle", desc: "Presence, interaction, transaction, transformation — the four steps from a brochure site to a one-stop service.", render: () => vFlow({
      stages: [
        { name: "Presence", desc: "publish information: rules, forms, contact details" },
        { name: "Interaction", desc: "download and submit forms; email and search" },
        { name: "Transaction", desc: "pay, book, file and receive a decision online" },
        { name: "Transformation", desc: "back-office integration; one counter, many agencies" }
      ],
      scenarios: [
        { label: "Brochure site", stop: 0, code: "information only", why: "The citizen can read but not act. Most early portals stopped here." },
        { label: "Form download", stop: 1, code: "one-way interaction", why: "The form leaves the site; the citizen still queues at a counter to submit it." },
        { label: "Online payment", stop: 2, code: "end-to-end transaction", why: "The service is complete online: submit, pay, receive a receipt. Back office may still be manual." },
        { label: "One-stop shop", stop: null, code: "transformed service", why: "Agencies share data, so the citizen submits once. This is the transformation stage, not just a website." }
      ],
      note: "E-government is the use of ICT by government. E-governance is the wider relationship: citizens, business and government using ICT to govern. The maturity ladder is presence → interaction → transaction → transformation."
    }) },
    { id: "maturity-ladder", sub: "egov", n: 2, tag: "EGOV U2", title: "Five maturity levels", desc: "Climb from an emerging web presence to seamless service delivery.", render: () => vLadder({
      levels: [
        { name: "1 · Emerging", desc: "A static site: who we are, what we do, a phone number. Information is one-way." },
        { name: "2 · Enhanced", desc: "More content, search, downloadable forms, an archive. Still one-way, but useful." },
        { name: "3 · Interactive", desc: "The citizen can submit a query or a form and get a response. Two-way, but not a transaction." },
        { name: "4 · Transactional", desc: "The whole transaction happens online: pay a tax, renew a licence, get a receipt." },
        { name: "5 · Seamless", desc: "Agencies integrate; the citizen sees one service, not five departments. Proactive delivery." }
      ],
      note: "The five levels are also a diagnostic: most failures are claimed at level 4 while the back office is still at level 2."
    }) },
    { id: "infra-stack", sub: "egov", n: 3, tag: "EGOV U3", title: "E-government infrastructure stack", desc: "From the physical layer up to the service the citizen sees.", render: () => vLayers({
      layers: [
        { name: "Service / application", desc: "Portals, forms, payment, identity, the workflows the citizen touches." },
        { name: "Interoperability framework", desc: "Standards and gateways that let agencies exchange data: XML, APIs, metadata, e-GIF." },
        { name: "Data infrastructure", desc: "Databases, data centres, registries, backup and disaster recovery." },
        { name: "Computing infrastructure", desc: "Servers, storage, virtualisation, cloud tenancy." },
        { name: "Network infrastructure", desc: "Fibre, wireless, the government network, internet exchange, last-mile access." },
        { name: "Legal + institutional + human", desc: "Cyber law, procurement rules, trained staff, digital literacy. A stack of technology alone does not deliver a service." }
      ],
      note: "E-readiness is the gap between the stack you have and the stack a service needs. The paper often asks you to place a named initiative on this stack."
    }) },
    { id: "security-arch", sub: "egov", n: 4, tag: "EGOV U4", title: "E-government security architecture", desc: "Policy, administration, technical controls and physical controls around one asset.", render: () => vLayers({
      layers: [
        { name: "Policy + governance", desc: "Security policy, roles, audit, legal compliance, incident response." },
        { name: "Administrative controls", desc: "Separation of duties, least privilege, training, change control." },
        { name: "Application security", desc: "Authentication, authorization, input validation, session management, audit logs." },
        { name: "Network security", desc: "Firewalls, segmentation, IDS/IPS, VPN, TLS." },
        { name: "Host + data security", desc: "Patching, hardening, encryption at rest, backup, key management." },
        { name: "Physical security", desc: "Data-centre access, power, fire suppression, device control." }
      ],
      note: "Security is a management problem before it is a product. The standard answer names confidentiality, integrity and availability, then maps a control to each layer."
    }) },
    { id: "data-warehouse", sub: "egov", n: 5, tag: "EGOV U5", title: "From registers to decisions", desc: "Source systems, ETL, warehouse, OLAP and mining — the path from a citizen record to a policy decision.", render: () => vFlow({
      stages: [
        { name: "Source systems", desc: "census, land, tax, health, education registers" },
        { name: "Extract", desc: "pull and stage the raw records" },
        { name: "Transform", desc: "clean, standardise, de-duplicate, conform dimensions" },
        { name: "Load", desc: "write into the warehouse, keep history" },
        { name: "OLAP / mining", desc: "slice, drill down, cluster, classify, find associations" },
        { name: "Decision", desc: "budget, target a scheme, detect fraud, plan a service" }
      ],
      scenarios: [
        { label: "Census warehouse", stop: null, code: "population profile", why: "Clean, conformed data supports drill-down by district, age and sex without re-querying every register." },
        { label: "Dirty source", stop: 2, code: "ETL rejects rows", why: "Duplicate and malformed records are caught in transform. A warehouse built without this step reports confidently wrong numbers." },
        { label: "Mining only", stop: 4, code: "pattern without action", why: "A cluster is not a decision. The value appears only when the pattern changes a budget, a target or a check." }
      ],
      note: "A warehouse is subject-oriented, integrated, time-variant and non-volatile. Data mining finds patterns; OLAP lets a human explore them."
    }) }
  );

  /* ===== NET Centric Computing ===== */
  VIZ.push(
    { id: "clr-pipeline", sub: "ncc", n: 1, tag: "NCC U1", title: "From C# to machine code", desc: "Roslyn, MSIL, the CLR loader, JIT — and why the first run is slower than the second.", render: () => vFlow({
      stages: [
        { name: "C# source", desc: ".cs files" },
        { name: "Compiler (Roslyn)", desc: "syntax and semantic analysis, then emit" },
        { name: "Assembly", desc: "MSIL + metadata in a .dll or .exe" },
        { name: "CLR loader", desc: "resolves references, lays out types" },
        { name: "JIT compiler", desc: "MSIL → native code for this CPU, method by method" },
        { name: "Execution", desc: "native code runs under the CLR" }
      ],
      scenarios: [
        { label: "First run", stop: null, code: "JIT on demand", why: "Each method is compiled the first time it is called, so startup pays the JIT cost." },
        { label: "Second run", stop: 5, code: "cached native image", why: "ReadyToRun or a persisted profile can skip much of the JIT work; the assembly is unchanged." },
        { label: "AOT publish", stop: 2, code: "native ahead of time", why: "PublishAot compiles the whole assembly before it ships, trading startup time for a larger, platform-specific binary." }
      ],
      note: "MSIL is CPU-independent and verifiable. The CLR provides memory management, exception handling, type safety and the JIT. That is why the same assembly runs on Windows, Linux and macOS."
    }) },
    { id: "dotnet-stack", sub: "ncc", n: 2, tag: "NCC U2", title: "The .NET stack", desc: "Where ASP.NET Core, the BCL, the CLR and the OS sit relative to each other.", render: () => vLayers({
      layers: [
        { name: "Your application", desc: "Controllers, Razor views, minimal APIs, services." },
        { name: "ASP.NET Core", desc: "Web framework: routing, middleware, model binding, DI, Razor." },
        { name: "Base Class Library (BCL)", desc: "Collections, LINQ, IO, networking, JSON, cryptography." },
        { name: "Common Language Runtime (CLR)", desc: "JIT, GC, type system, exception handling, threading." },
        { name: "Operating system", desc: "Windows, Linux or macOS. .NET Core is cross-platform; .NET Framework was not." }
      ],
      note: ".NET Framework, .NET Core and Mono are implementations. Modern .NET (5+) is the successor to .NET Core. Web Forms is legacy; MVC, Web API and minimal APIs are current."
    }) },
    { id: "mvc-lifecycle", sub: "ncc", n: 4, tag: "NCC U4", title: "ASP.NET Core MVC request lifecycle", desc: "Follow a request through routing, controller, model and view — then break it.", render: () => vFlow({
      stages: [
        { name: "Request", desc: "Kestrel parses the HTTP message" },
        { name: "Middleware pipeline", desc: "exception, HTTPS, static files, authentication, authorization" },
        { name: "Routing", desc: "matches the URL to a controller action" },
        { name: "Model binding", desc: "query, form and route values → action parameters" },
        { name: "Controller action", desc: "runs the application logic" },
        { name: "View / result", desc: "Razor renders HTML, or JSON is serialised" },
        { name: "Response", desc: "status, headers and body back through the pipeline" }
      ],
      scenarios: [
        { label: "Valid page", stop: null, code: "200 · HTML", why: "Every stage runs, the action returns a ViewResult, and Razor renders the model." },
        { label: "No route", stop: 2, code: "404", why: "Routing finds no endpoint, so no controller or view runs." },
        { label: "Invalid model", stop: 4, code: "400 · validation errors", why: "Model binding records errors in ModelState; the action checks IsValid and returns the view with messages." },
        { label: "Not logged in", stop: 1, code: "302 → /Account/Login", why: "Authentication sets no principal, authorization challenges, and the action never executes." }
      ],
      note: "MVC separates the model (state and rules), the view (presentation) and the controller (input and coordination). The pipeline is the part candidates forget: order decides behaviour."
    }) },
    { id: "ef-query", sub: "ncc", n: 5, tag: "NCC U5", title: "How EF Core runs a LINQ query", desc: "Expression tree, translation, SQL, materialisation — and where N+1 hides.", render: () => vFlow({
      stages: [
        { name: "LINQ query", desc: "C# against DbSet<T>, not executed yet" },
        { name: "Expression tree", desc: "the compiler records the query as data" },
        { name: "Query provider", desc: "EF Core translates the tree to the provider's SQL" },
        { name: "SQL", desc: "parameterised, sent to the database" },
        { name: "Database", desc: "executes the plan and returns rows" },
        { name: "Materialisation", desc: "rows become tracked entities in the change tracker" }
      ],
      scenarios: [
        { label: "One query", stop: null, code: "1 round trip", why: "The whole expression becomes one SQL statement. Deferred execution means nothing happens until ToList, First or foreach." },
        { label: "N + 1", stop: 5, code: "1 + N round trips", why: "Loading orders then touching order.Customer per row runs a query per order. Use Include or a projection." },
        { label: "AsNoTracking", stop: 5, code: "read-only, faster", why: "No change tracking means less memory and no identity resolution. Use it for display queries." }
      ],
      note: "EF Core is an ORM: objects in, SQL out. ADO.NET is the lower layer: connection, command, reader, adapter. Know which one the question is asking about."
    }) },
    { id: "state-map", sub: "ncc", n: 6, tag: "NCC U6", title: "Where state lives", desc: "Session, TempData, cache, cookies, query strings and hidden fields, compared on lifetime and trust.", render: () => vTable({
      cols: ["Where", "Lifetime", "Size", "Trust"],
      rows: [
        { h: "Session", cells: [{ t: "Server memory", d: "Per session, usually 20 minutes idle." }, { t: "Per session", d: "Ends on timeout or abandon." }, { t: "Small", d: "Keep ids, not objects." }, { t: "Server-controlled", d: "The client holds only a session id." }] },
        { h: "TempData", cells: [{ t: "Session or cookie", d: "Survives exactly one redirect." }, { t: "One request", d: "Read once, then gone." }, { t: "Tiny", d: "Flash messages." }, { t: "Server-controlled", d: "Use for a confirmation message." }] },
        { h: "Cache", cells: [{ t: "Server memory / disk", d: "Shared across users." }, { t: "Minutes to hours", d: "Set absolute or sliding expiry." }, { t: "Medium", d: "Budget it." }, { t: "Shared", d: "Key by user if the data is personal." }] },
        { h: "Cookie", cells: [{ t: "Client browser", d: "Sent on every request to the domain." }, { t: "Set expiry", d: "Session cookie dies with the browser." }, { t: "4 KB", d: "Hard browser limit." }, { t: "Client can read/change", d: "Sign or encrypt it; never trust it." }] },
        { h: "Query string", cells: [{ t: "URL", d: "Bookmarkable and shareable." }, { t: "Until the link changes", d: "Lives in history and logs." }, { t: "2 KB practical", d: "Keep it short." }, { t: "Visible", d: "Never put secrets here." }] },
        { h: "Hidden field", cells: [{ t: "Form post", d: "Round-trips with the form." }, { t: "One request", d: "Gone after the post." }, { t: "Page size", d: "Fine for an id." }, { t: "Client can change", d: "Validate server-side." }] }
      ],
      note: "HTTP is stateless. Every strategy is a choice about where to put the state, how long it lives, and whether the client can tamper with it."
    }) },
    { id: "auth-flow", sub: "ncc", n: 8, tag: "NCC U8", title: "Authentication and authorization", desc: "Login, cookie or JWT, then the two middleware stages that decide access.", render: () => vFlow({
      stages: [
        { name: "Login request", desc: "username + password over HTTPS" },
        { name: "Identity check", desc: "hash the password, compare, check lockout" },
        { name: "Principal issued", desc: "cookie or JWT carrying claims" },
        { name: "Later request", desc: "browser sends the cookie or bearer token" },
        { name: "Authentication", desc: "validates the token and sets HttpContext.User" },
        { name: "Authorization", desc: "checks [Authorize], roles, claims or policy" },
        { name: "Endpoint", desc: "the action runs only if both pass" }
      ],
      scenarios: [
        { label: "Anonymous", stop: 4, code: "401 / redirect to login", why: "No principal, so the authorization stage challenges the request. The action never runs." },
        { label: "Wrong role", stop: 5, code: "403 Forbidden", why: "The user is authenticated but lacks the role or policy. Authentication succeeded; authorization refused." },
        { label: "Valid user", stop: null, code: "200", why: "The token validates, the principal carries the right claim, and the action executes." }
      ],
      note: "Authentication answers who you are; authorization answers what you may do. Common vulnerabilities: XSS (encode output), SQL injection (parameterise), CSRF (anti-forgery token), open redirect (allowlist return URLs)."
    }) }
  );

  /* ===== Technical Writing ===== */
  VIZ.push(
    { id: "audience-purpose", sub: "tw", n: 2, tag: "TW U2", title: "Audience × purpose", desc: "The same fact needs a different document for an expert, a novice and an executive.", render: () => vMatrix({
      xLabel: "Purpose", yLabel: "Audience",
      x: ["Inform", "Instruct", "Persuade"],
      y: ["Expert", "Novice", "Executive"],
      cells: [
        [{ t: "Skip background", d: "Lead with data; define only genuinely new terms." }, { t: "Reference steps", d: "Give the procedure and the edge cases; skip the basics." }, { t: "Evidence first", d: "Claim, proof, then the ask. Cite sources." }],
        [{ t: "Context first", d: "Define terms and say why it matters before any detail." }, { t: "Numbered steps", d: "One action per step, with a check after each." }, { t: "Problem, then fix", d: "Name the pain in their words before the solution." }],
        [{ t: "Bottom line", d: "Answer first; detail on request. One page." }, { t: "Decision brief", d: "Options, cost, risk, recommendation." }, { t: "Cost of inaction", d: "Quantify the status quo and the window." }]
      ],
      note: "Audience analysis decides vocabulary, depth, examples and format. Purpose decides whether the document informs, instructs or persuades. Choose both before the first sentence."
    }) },
    { id: "writing-process", sub: "tw", n: 3, tag: "TW U3", title: "The writing process", desc: "Plan, research, draft, revise, copyedit, publish — and what skipping a stage costs.", render: () => vFlow({
      stages: [
        { name: "Plan", desc: "audience, purpose, scope, medium, outline" },
        { name: "Research", desc: "sources, interviews, tests, existing docs" },
        { name: "Draft", desc: "get the argument down; do not polish yet" },
        { name: "Revise", desc: "structure, order, completeness, tone" },
        { name: "Copyedit", desc: "grammar, spelling, consistency, style guide" },
        { name: "Publish", desc: "format, review, version, distribute" }
      ],
      scenarios: [
        { label: "Rushed draft", stop: 2, code: "rewrite", why: "Skipping research and planning produces a draft that answers the wrong question. Revision cannot fix a missing argument." },
        { label: "No revision", stop: 3, code: "first draft shipped", why: "Copyediting fixes sentences, not structure. A well-spelled document can still be in the wrong order." },
        { label: "Collaborative", stop: null, code: "one voice", why: "Assign sections, agree a style sheet, and give one editor the final pass so the document reads as one writer." }
      ],
      note: "Drafting and revising are different jobs. Trying to do both at once is the most common cause of writer's block and of documents that never get shorter."
    }) },
    { id: "design-crap", sub: "tw", n: 5, tag: "TW U5", title: "Document design: CRAP", desc: "Contrast, repetition, alignment and proximity — the four decisions behind every page.", render: () => vCompare({
      items: [
        { title: "Contrast", tag: "differentiate", points: ["Make different things look different: size, weight, colour, space.", "If two elements are not the same, do not make them merely similar.", "Contrast creates hierarchy and tells the eye where to start."] },
        { title: "Repetition", tag: "unify", points: ["Repeat colours, type, spacing, rules and icons across the document.", "Repetition says these parts belong together.", "A style sheet makes repetition cheap."] },
        { title: "Alignment", tag: "connect", points: ["Every element shares an edge with something else.", "Nothing is placed by eye alone.", "A visible grid is what makes a page look deliberate."] },
        { title: "Proximity", tag: "group", points: ["Related items sit close; unrelated items get space.", "Space is a grouping device, not leftover margin.", "A heading belongs to the text below it, not the text above."] }
      ],
      note: "Graphics earn their place when they carry a comparison, a trend or a structure that prose makes slow. Label axes, give units, and write a caption that states the point."
    }) },
    { id: "web-writing", sub: "tw", n: 6, tag: "TW U6", title: "Writing for the web", desc: "Inverted pyramid, F-pattern scanning and chunking — why a web page is not a printed page.", render: () => vCompare({
      items: [
        { title: "Inverted pyramid", tag: "order", points: ["Conclusion first, then the supporting detail, then background.", "A reader who leaves after one paragraph still has the answer.", "Print often builds up to the point; the web cannot afford to."] },
        { title: "F-pattern", tag: "scan path", points: ["Eyes sweep across the top, then down the left edge.", "Front-load headings, links and the first two words of every paragraph.", "Bold sparingly: if everything is bold, nothing is."] },
        { title: "Chunking", tag: "structure", points: ["One idea per paragraph, two to three sentences.", "Descriptive headings, not clever ones.", "Short sentences, active voice, concrete nouns."] }
      ],
      note: "Web readers scan before they read. Structure is not decoration: headings, lists and links are how the page is actually consumed. Also write for mobile first, then widen."
    }) },
    { id: "slides-6x6", sub: "tw", n: 9, tag: "TW U9", title: "The 6×6 slide", desc: "What a slide is for, and the discipline that stops it becoming a document.", render: () => vCompare({
      items: [
        { title: "Slide that fails", tag: "before", points: ["A paragraph copied from the report.", "The presenter reads it aloud.", "The audience reads ahead and stops listening.", "No single idea is visible."] },
        { title: "6×6 slide", tag: "after", points: ["At most six lines, six words per line.", "One idea per slide, 24-point minimum.", "A chart or image carries the comparison.", "The slide supports the talk; it does not replace it."] },
        { title: "Talk around it", tag: "delivery", points: ["One sentence the audience must remember.", "Three to five points, each with evidence.", "Rehearse out loud with a timer, twice.", "Back up the deck as PDF, USB and cloud."] }
      ],
      note: "The 6×6 rule is a guard, not a law. The real test: could a stranger get the argument from the slides alone, and would the talk still add something?"
    }) }
  );

  /* ===== E-Commerce ===== */
  VIZ.push(
    { id: "revenue-models", sub: "ecom", n: 2, tag: "ECOM U2", title: "Revenue models", desc: "Six ways an e-commerce business actually earns money, and the model each one implies.", render: () => vTree({
      root: { t: "Revenue model", d: "A revenue model says where the money comes from. A business model says how the whole thing creates and captures value.", c: [
        { t: "Sales", d: "Sell a product or service at a margin.", c: [
          { t: "E-tailer", d: "Amazon, Daraz: inventory or marketplace, margin or commission." },
          { t: "Manufacturer", d: "Dell: direct-to-customer, skip the distributor." }
        ] },
        { t: "Subscription", d: "Recurring fee for continuing access.", c: [
          { t: "SaaS", d: "Per seat or per month; churn is the number that matters." },
          { t: "Content", d: "Netflix, Spotify: catalogue plus recommendation." }
        ] },
        { t: "Advertising", d: "Attention sold to advertisers.", c: [
          { t: "Display / search", d: "Google, Facebook: the user is not the customer." },
          { t: "Sponsored listing", d: "Marketplace sellers bid for placement." }
        ] },
        { t: "Transaction fee", d: "Take a cut of each deal.", c: [
          { t: "Marketplace", d: "eBay, Airbnb: connect buyer and seller." },
          { t: "Payment", d: "Gateway or wallet fee per transaction." }
        ] },
        { t: "Affiliate", d: "Commission for sending a buyer.", c: [
          { t: "Content site", d: "Review sites and comparison engines." }
        ] },
        { t: "Licensing / freemium", d: "Free tier, paid features or a licence.", c: [
          { t: "Freemium", d: "Free basic, paid pro; conversion rate is the lever." },
          { t: "Licence", d: "Software or content licensed per organisation." }
        ] }
      ] },
      note: "The paper often asks you to classify a named company. Name the model, then the mechanism that makes it work, then one risk."
    }) },
    { id: "payment-flow", sub: "ecom", n: 3, tag: "ECOM U3", title: "Card payment flow", desc: "Follow an online card payment from the browser to the issuer and back, then break it.", render: () => vFlow({
      stages: [
        { name: "Customer", desc: "enters card details on the checkout page" },
        { name: "Merchant", desc: "creates an order and a payment intent" },
        { name: "Payment gateway", desc: "tokenises the card, applies 3-D Secure if required" },
        { name: "Acquirer", desc: "the merchant's bank; routes the authorisation" },
        { name: "Card network", desc: "Visa / Mastercard routes to the issuing bank" },
        { name: "Issuer", desc: "checks balance, limits and fraud; approves or declines" },
        { name: "Settlement", desc: "funds move later; the authorisation is not the money" }
      ],
      scenarios: [
        { label: "Approved", stop: null, code: "authorisation code", why: "The issuer reserves the amount; capture and settlement follow. The customer sees a receipt before the money moves." },
        { label: "Declined", stop: 5, code: "decline code", why: "The issuer refuses: insufficient funds, expired card, fraud rule. The merchant must not retry blindly." },
        { label: "3-D Secure", stop: 2, code: "extra authentication", why: "The gateway redirects to the issuer for a password or biometric, then resumes. It shifts liability but adds friction." }
      ],
      note: "Security in e-commerce: TLS in transit, tokenisation so the merchant never stores the card, PCI-DSS for the rest, and fraud scoring at the issuer. SET was an early standard; it lost to TLS plus tokenisation."
    }) },
    { id: "ecom-architecture", sub: "ecom", n: 4, tag: "ECOM U4", title: "E-commerce system architecture", desc: "The five tiers behind a storefront, from the browser to the infrastructure.", render: () => vLayers({
      layers: [
        { name: "Presentation", desc: "Storefront, product pages, cart, checkout, mobile app. Responsive, fast, accessible." },
        { name: "Application", desc: "Web server, session, search, recommendations, CMS, API gateway." },
        { name: "Business", desc: "Catalog, pricing, inventory, orders, payments, fulfilment, returns." },
        { name: "Data", desc: "Product database, customer store, order history, analytics, search index." },
        { name: "Infrastructure", desc: "Hosting, CDN, load balancer, queue, backup, monitoring, security." }
      ],
      note: "A storefront is a distributed system: the catalog, the cart and the payment must each be able to fail without taking the others down. The paper often asks for the three-tier view; add the business and infrastructure tiers to show depth."
    }) },
    { id: "conversion-funnel", sub: "ecom", n: 6, tag: "ECOM U6", title: "The conversion funnel", desc: "Ten thousand visits become 380 orders; click any stage to see where the drop happens.", render: () => vFunnel({
      stages: [
        { name: "Visits", value: 10000, desc: "Traffic from search, ads, email and direct." },
        { name: "Product views", value: 4200, desc: "The landing page led to a product. 42% of visits." },
        { name: "Add to cart", value: 1200, desc: "The product page persuaded. 29% of product views." },
        { name: "Checkout started", value: 600, desc: "Half of carts reach checkout; the rest abandon at the cart." },
        { name: "Purchase", value: 380, desc: "63% of checkouts complete. Overall conversion 3.8%." }
      ],
      note: "Digital marketing fills the top; UX and trust fix the middle; payment and delivery fix the bottom. Optimising the wrong stage spends money to widen a leak. Measure each step, not just the total."
    }) }
  );


  const VIZ_FOR = {};
  VIZ.forEach((v) => { VIZ_FOR[v.sub + "." + v.n] = v; });

  /* ---------------- gallery ---------------- */
  let vizSub = "all";
  function vizView() {
    const subs = ["all"].concat(SUBORDER);
    const list = VIZ.filter((v) => vizSub === "all" || v.sub === vizSub);
    view.innerHTML = `
    <h1>Visual</h1>
    <p class="sub">One small machine per unit — ${VIZ.length} visualisations across the six papers, plus the four run-it labs. Change the input, break it, watch what happens.</p>
    <div class="vizsub">${subs.map((s) => `<button data-vs="${s}" class="${s === vizSub ? "on" : ""}">${s === "all" ? "All" : SUBJ[s]}</button>`).join("")}</div>
    <div class="grid">
      ${list.map((v) => `<div class="card" data-viz="${v.id}"><span class="tag">${esc(v.tag)}</span><h3>${esc(v.title)}</h3><p>${esc(v.desc)}</p><div class="go">Open visual →</div></div>`).join("")}
    </div>
    <h2 style="font-size:17px;margin:30px 0 6px">Run-it labs</h2>
    <p class="sub" style="margin-bottom:14px">The four that take input and compute: regex → automata, TAC, COCOMO, and the ASP.NET pipeline.</p>
    <div class="grid">
      ${LABS.map((l) => `<a class="card" href="#${l.id}" style="text-decoration:none;color:inherit"><span class="tag">${esc(l.tag)}</span><h3>${esc(l.title)}</h3><p>${esc(l.desc)}</p><div class="go">Open lab →</div></a>`).join("")}
    </div>`;
    view.querySelectorAll("[data-vs]").forEach((b) => b.addEventListener("click", () => { vizSub = b.dataset.vs; vizView(); }));
    view.querySelectorAll("[data-viz]").forEach((c) => c.addEventListener("click", () => openViz(c.dataset.viz)));
  }

  function vizRender(id) {
    const v = VIZ.find((x) => x.id === id);
    if (!v) { vizView(); return; }
    const r = v.render();
    view.innerHTML = `
    <div class="labhead">
      <button class="back" onclick="go('visual')">← Visual</button>
      <div class="labtitle">${esc(v.title)} <small>${esc(v.tag)}</small></div>
    </div>
    <p class="sub" style="margin:-8px 0 16px">${esc(v.desc)}</p>
    ${r.html}`;
    if (r.wire) r.wire(view);
    window.scrollTo(0, 0);
  }

  function openViz(id) {
    const v = VIZ.find((x) => x.id === id);
    if (!v) { go("visual"); return; }
    route = { view: "viz", id };
    try { history.replaceState(null, "", location.pathname + location.search + "#viz-" + id); } catch (e) {}
    document.querySelectorAll("#nav button").forEach((b) => b.classList.toggle("on", b.dataset.view === "visual"));
    vizRender(id);
  }

  window.VIZ = VIZ;
  window.VIZ_FOR = VIZ_FOR;
  window.vizView = vizView;
  window.openViz = openViz;
  window.vizRender = vizRender;
})();
