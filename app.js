/* Learning Journal — rendering + interactions. Content comes from data.js. */

(function () {
  "use strict";

  const els = {
    title: document.getElementById("note-title"),
    subtitle: document.getElementById("note-subtitle"),
    meta: document.getElementById("note-meta"),
    dimensions: document.getElementById("dimensions"),
    content: document.getElementById("content"),
    footer: document.getElementById("note-footer"),
    toast: document.getElementById("toast"),
    settingsBtn: document.getElementById("settings-btn"),
    settingsPanel: document.getElementById("settings-panel"),
    settings: document.getElementById("settings"),
    themeToggle: document.getElementById("theme-toggle"),
  };

  /* ---------------- Theme ---------------- */
  const THEME_KEY = "lj-theme";
  const VIEW_KEY = "lj-view";
  const FEATURE_KEY = "lj-feature-seen";

  // Which tab you were on, which sections you had open, and how far down you
  // were. Without this, following an external link and coming back rebuilds
  // the page from defaults — first tab, everything collapsed, scrolled to the
  // top — because the whole view is re-rendered from data.js on every load.
  let viewState = { dim: null, open: {}, y: 0 };
  // Set by renderDimension so the section builders can key their open-state.
  let currentDim = null;
  // True while we are putting the scroll position back, so the scroll handler
  // doesn't save the intermediate positions as if you had scrolled there.
  let restoringScroll = false;

  function readView() {
    try {
      const raw = JSON.parse(localStorage.getItem(VIEW_KEY));
      if (raw && typeof raw === "object") {
        return {
          dim: typeof raw.dim === "string" ? raw.dim : null,
          open: raw.open && typeof raw.open === "object" ? raw.open : {},
          y: typeof raw.y === "number" ? raw.y : 0,
        };
      }
    } catch (e) {}
    return { dim: null, open: {}, y: 0 };
  }

  function saveView() {
    try { localStorage.setItem(VIEW_KEY, JSON.stringify(viewState)); } catch (e) {}
  }

  // Every open <details> in the current tab, by the key its builder gave it.
  function captureOpen() {
    if (!currentDim) return;
    const keys = [];
    els.content.querySelectorAll("details[data-key]").forEach((d) => {
      if (d.open) keys.push(d.dataset.key);
    });
    viewState.open[currentDim] = keys;
  }

  // A tab we have never recorded falls back to the data's own `open` flags;
  // once recorded, the stored list wins, so closing a default-open section
  // sticks.
  function shouldOpen(key, fallback) {
    const saved = currentDim && viewState.open[currentDim];
    return Array.isArray(saved) ? saved.indexOf(key) > -1 : fallback;
  }

  function systemPrefersDark() {
    return window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  function applyTheme(theme) {
    const dark = theme === "dark";
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    if (els.themeToggle) els.themeToggle.setAttribute("aria-checked", String(dark));
  }

  function initTheme() {
    let stored;
    try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
    const theme = stored || (systemPrefersDark() ? "dark" : "light");
    applyTheme(theme);

    els.themeToggle.addEventListener("click", () => {
      const next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    });
  }

  /* ---------------- Settings panel ---------------- */
  function initSettings() {
    const open = () => {
      els.settingsPanel.hidden = false;
      els.settingsBtn.setAttribute("aria-expanded", "true");
    };
    const close = () => {
      els.settingsPanel.hidden = true;
      els.settingsBtn.setAttribute("aria-expanded", "false");
    };
    els.settingsBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      els.settingsPanel.hidden ? open() : close();
    });
    document.addEventListener("click", (e) => {
      if (!els.settings.contains(e.target)) close();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  /* ---------------- Icons ---------------- */
  const chevronSVG = `<svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
  const copyIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>`;
  const checkIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;
  const downloadIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0-4.5-4.5M12 15l4.5-4.5"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>`;

  /* ---------------- Helpers ---------------- */
  function formatDate(iso) {
    if (!iso) return "";
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d)) return iso;
    return d.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  let toastTimer;
  function showToast(text) {
    els.toast.textContent = text;
    els.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove("show"), 1400);
  }

  async function copyText(text, btn) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      flashCopied(btn);
      showToast("Copied — go use it");
    } catch (err) {
      showToast("Couldn't copy — select and copy manually");
    }
  }

  function flashCopied(btn) {
    if (!btn) return;
    const label = btn.querySelector(".copy-label");
    btn.classList.add("copied");
    btn.querySelector(".copy-icon").innerHTML = checkIconSVG;
    if (label) label.textContent = "Copied";
    setTimeout(() => {
      btn.classList.remove("copied");
      btn.querySelector(".copy-icon").innerHTML = copyIconSVG;
      if (label) label.textContent = btn.dataset.copyLabel || "Copy";
    }, 1300);
  }

  /* ---------------- Data shaping ---------------- */
  // Group notes by dimension, preserving first-seen order. Fully dynamic.
  const dimensions = [];
  const byDimension = new Map();
  // A note marked `feature: true` flags its whole dimension as the featured
  // one: its tab chip gets the gradient treatment. Kept in the data so no
  // dimension name has to be hardcoded here.
  let featuredDim = null;
  for (const note of journal) {
    const dim = note.dimension || "Notes";
    if (!byDimension.has(dim)) {
      byDimension.set(dim, []);
      dimensions.push(dim);
    }
    if (note.feature === true && !featuredDim) featuredDim = dim;
    byDimension.get(dim).push(note);
  }

  /* ---------------- Rendering ---------------- */
  // Items can be: a plain string (copyable prompt), { prompt } (copyable),
  // { text } (plain reading line), { heading } (a small sub-heading), or a
  // { builder }. Add `plain: true` to any text/prompt to hide its number badge.
  function normalizeItem(item) {
    if (typeof item === "string") return { text: item, copyable: true, plain: false };
    if (item && item.prompt != null)
      return { text: item.prompt, copyable: true, plain: item.plain === true };
    if (item && item.text != null)
      return { text: item.text, copyable: item.copy === true, plain: item.plain === true };
    return { text: String(item), copyable: false, plain: false };
  }

  function buildHeading(text) {
    const h = document.createElement("p");
    h.className = "item-heading";
    h.textContent = text;
    return h;
  }

  // A copyable monospace snippet. Borrows the catalog's install-command
  // styling (.skill-install/.skill-cmd) rather than inventing a second
  // code treatment; multi-line switches to the pre-wrapped variant.
  function buildCodeBlock(cfg) {
    const text = typeof cfg === "string" ? cfg : (cfg && cfg.text) || "";
    const label = cfg && cfg.label;

    const wrap = document.createElement("div");
    wrap.className = "code-block";

    if (label) {
      const lab = document.createElement("p");
      lab.className = "code-block-label";
      lab.textContent = label;
      wrap.appendChild(lab);
    }

    const multi = text.indexOf("\n") > -1;
    const box = document.createElement("div");
    box.className = multi ? "skill-install skill-install--multi" : "skill-install";

    const code = document.createElement("code");
    code.className = multi ? "skill-cmd skill-cmd--multi" : "skill-cmd";
    code.textContent = text;

    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Copy " + (label || "code snippet"));
    btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    btn.addEventListener("click", () => copyText(text, btn));

    box.append(code, btn);
    wrap.appendChild(box);
    return wrap;
  }

  // A dependency-free stand-in for the hover-tilt library, so the effect can
  // actually be felt on the page. Driven by pointer events rather than
  // :hover, because hover doesn't exist on a phone — which is where this
  // journal mostly gets read. Stands down entirely under reduced motion.
  function buildTiltDemo(cfg) {
    const opts = cfg && typeof cfg === "object" ? cfg : {};

    const wrap = document.createElement("div");
    wrap.className = "tilt-demo";

    const stage = document.createElement("div");
    stage.className = "tilt-stage";

    const card = document.createElement("div");
    card.className = "tilt-card";

    const inner = document.createElement("div");
    inner.className = "tilt-card-inner";
    const eyebrow = document.createElement("p");
    eyebrow.className = "tilt-eyebrow";
    eyebrow.textContent = opts.eyebrow || "Hover tilt";
    const title = document.createElement("h4");
    title.className = "tilt-title";
    title.textContent = opts.title || "Tilt me";
    const sub = document.createElement("p");
    sub.className = "tilt-sub";
    sub.textContent = opts.subtitle || "Move your cursor across the card — or drag a finger sideways on it.";
    inner.append(eyebrow, title, sub);

    const glare = document.createElement("span");
    glare.className = "tilt-glare";
    glare.setAttribute("aria-hidden", "true");

    card.append(inner, glare);
    stage.appendChild(card);
    wrap.appendChild(stage);

    if (opts.note) {
      const note = document.createElement("p");
      note.className = "skill-note tilt-note";
      note.textContent = opts.note;
      wrap.appendChild(note);
    }

    const reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    const maxTilt = Number(opts.maxTilt) || 12;

    function reset() {
      card.style.transform = "";
      glare.style.opacity = "0";
    }

    function move(e) {
      if (reduce && reduce.matches) return;
      const r = card.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      // rotateY follows the horizontal axis, rotateX the vertical — and X is
      // inverted so the card leans toward the pointer rather than away.
      const ry = (px - 0.5) * 2 * maxTilt;
      const rx = (0.5 - py) * 2 * maxTilt;
      card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(1.02)`;
      glare.style.opacity = "1";
      glare.style.setProperty("--gx", (px * 100).toFixed(1) + "%");
      glare.style.setProperty("--gy", (py * 100).toFixed(1) + "%");
    }

    card.addEventListener("pointermove", move);
    card.addEventListener("pointerdown", move);
    card.addEventListener("pointerleave", reset);
    card.addEventListener("pointercancel", reset);
    if (reduce && reduce.addEventListener) reduce.addEventListener("change", reset);

    reset();
    return wrap;
  }

  // A bold group label spanning multiple sections (e.g. "Strategic Planning"
  // over several accordion sections). `isFirst` tightens the top margin for
  // a pillar heading that opens a dimension, right under the subtitle/meta.
  function buildPillarHeading(text, isFirst) {
    const h = document.createElement("h2");
    h.className = "pillar-heading" + (isFirst ? " pillar-heading--first" : "");
    h.textContent = text;
    return h;
  }

  // A before/after example pair — two labelled images side by side, with an
  // optional caption. Used to show what a prompt produces.
  function buildBeforeAfter(cfg) {
    const fig = document.createElement("figure");
    fig.className = "ba-figure";

    const grid = document.createElement("div");
    grid.className = "ba-grid";

    [
      ["before", cfg.beforeLabel || "Before"],
      ["after", cfg.afterLabel || "After"],
    ].forEach(([key, label]) => {
      const src = cfg[key];
      if (!src) return;
      const cell = document.createElement("div");
      cell.className = "ba-cell";

      const img = document.createElement("img");
      img.className = "ba-img";
      img.src = src;
      img.loading = "lazy";
      img.alt = label + " example";

      const tag = document.createElement("span");
      tag.className = "ba-label";
      tag.textContent = label;

      cell.append(img, tag);
      grid.appendChild(cell);
    });
    fig.appendChild(grid);

    if (cfg.caption) {
      const cap = document.createElement("figcaption");
      cap.className = "ba-caption";
      cap.textContent = cfg.caption;
      fig.appendChild(cap);
    }
    return fig;
  }

  // A browsable, selectable list of skills. Two kinds:
  //   • single skill  — one SKILL.md; multi-selectable, combined into one
  //     `npx skills add` install prompt.
  //   • plugin marketplace — a bundle of many skills; not selectable, each
  //     installs with its own command shown on the card.
  // A filter switches between All / single skills / marketplaces.
  function buildSkillList(skills) {
    skills = Array.isArray(skills) ? skills : [];
    const isMkt = (s) => s && s.type === "marketplace";

    const singles = skills.filter((s) => !isMkt(s));
    const markets = skills.filter(isMkt);

    const wrap = document.createElement("div");
    wrap.className = "skill-tool";

    // ----- Filter (only shown when both kinds are present) -----
    const modes = [
      { key: "all", label: "All", n: skills.length },
      { key: "skill", label: "Single skills", n: singles.length },
      { key: "marketplace", label: "Marketplaces", n: markets.length },
    ];
    let current = "all";
    const filterBtns = {};
    const filter = document.createElement("div");
    filter.className = "skill-filter";
    filter.setAttribute("role", "tablist");
    filter.setAttribute("aria-label", "Filter skills by type");
    modes.forEach((m) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "skill-filter-btn";
      b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", m.key === current ? "true" : "false");
      b.textContent = m.label + " (" + m.n + ")";
      b.addEventListener("click", () => applyFilter(m.key));
      filterBtns[m.key] = b;
      filter.appendChild(b);
    });
    if (singles.length && markets.length) wrap.appendChild(filter);

    const list = document.createElement("div");
    list.className = "skill-list";

    const selected = new Set();
    const singleChecks = []; // { cb, skill, card }
    const cardEls = []; // { card, marketplace }

    // Assemble one install prompt from the chosen single skills.
    function buildPrompt() {
      const chosen = singles.filter((s) => selected.has(s));
      const lines = chosen
        .map((s) => "- " + (s.name || "Skill") + " — " + (s.repo || ""))
        .join("\n");
      return (
        "Install the following Claude Code skills so I can use them in this project.\n\n" +
        "For each skill below, run `npx skills add <owner/repo or repo URL>` — the skills CLI finds the SKILL.md inside each repo automatically. By default it adds to my skills library; pass `-a claude-code` to target Claude Code, or `-g` for a global install. If a repo's README gives a different step, follow that instead.\n\n" +
        "Show me exactly what you added and where, and don't commit anything unless I ask. When you're done, list every skill now available, each with a one-line description and how to invoke it.\n\n" +
        "Skills to install:\n" +
        lines
      );
    }

    skills.forEach((s) => {
      const marketplace = isMkt(s);

      const card = document.createElement("article");
      card.className = "skill-card";
      card.dataset.type = marketplace ? "marketplace" : "skill";

      const head = document.createElement("div");
      head.className = "skill-head";

      // Single skills get a checkbox; marketplaces just show the name.
      if (marketplace) {
        const name = document.createElement("h3");
        name.className = "skill-name";
        name.textContent = s.name || "";
        head.appendChild(name);
      } else {
        const select = document.createElement("label");
        select.className = "skill-select";

        const cb = document.createElement("input");
        cb.type = "checkbox";
        cb.className = "skill-check";
        cb.setAttribute("aria-label", "Select " + (s.name || "skill"));

        const name = document.createElement("h3");
        name.className = "skill-name";
        name.textContent = s.name || "";

        select.append(cb, name);
        head.appendChild(select);

        cb.addEventListener("change", () => {
          if (cb.checked) {
            selected.add(s);
            card.classList.add("selected");
          } else {
            selected.delete(s);
            card.classList.remove("selected");
          }
          syncBar();
        });
        singleChecks.push({ cb: cb, skill: s, card: card });
      }

      const type = document.createElement("span");
      type.className = "skill-type";
      type.dataset.type = marketplace ? "marketplace" : "skill";
      type.textContent = marketplace ? "Plugin marketplace" : "Single skill";
      head.appendChild(type);

      if (s.tag) {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = s.tag;
        head.appendChild(tag);
      }
      card.appendChild(head);

      if (s.desc) {
        const desc = document.createElement("p");
        desc.className = "skill-desc";
        desc.textContent = s.desc;
        card.appendChild(desc);
      }

      if (s.install) {
        const inst = document.createElement("div");
        inst.className = "skill-install";

        const code = document.createElement("code");
        code.className = "skill-cmd";
        code.textContent = s.install;

        const btn = document.createElement("button");
        btn.className = "copy-btn";
        btn.type = "button";
        btn.setAttribute("aria-label", "Copy install command for " + (s.name || "skill"));
        btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
        btn.addEventListener("click", () => copyText(s.install, btn));

        inst.append(code, btn);
        card.appendChild(inst);
      }

      if (s.repo) {
        const link = document.createElement("a");
        link.className = "skill-link";
        link.href = s.repo;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = "View on GitHub →";
        card.appendChild(link);
      }

      cardEls.push({ card: card, marketplace: marketplace });
      list.appendChild(card);
    });

    wrap.appendChild(list);

    // ----- Action bar — only for single skills -----
    const bar = document.createElement("div");
    bar.className = "skill-actions";

    const selectAll = document.createElement("button");
    selectAll.type = "button";
    selectAll.className = "skill-selectall";

    const status = document.createElement("span");
    status.className = "skill-status";

    const copyAll = document.createElement("button");
    copyAll.className = "copy-btn skill-copy-all";
    copyAll.type = "button";
    copyAll.dataset.copyLabel = "Copy install prompt";
    copyAll.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy install prompt</span>`;
    copyAll.addEventListener("click", () => {
      if (selected.size === 0) return;
      copyText(buildPrompt(), copyAll);
    });

    selectAll.addEventListener("click", () => {
      const makeAll = selected.size !== singles.length;
      singleChecks.forEach(({ cb, skill, card }) => {
        cb.checked = makeAll;
        if (makeAll) {
          selected.add(skill);
          card.classList.add("selected");
        } else {
          selected.delete(skill);
          card.classList.remove("selected");
        }
      });
      syncBar();
    });

    function syncBar() {
      const n = selected.size;
      status.textContent = n
        ? n + (n === 1 ? " skill selected" : " skills selected")
        : "Tick single skills to build one install prompt";
      selectAll.textContent =
        n === singles.length && n > 0 ? "Clear all" : "Select all";
      copyAll.disabled = n === 0;
    }

    bar.append(selectAll, status, copyAll);
    if (singles.length) wrap.appendChild(bar);

    // ----- Filtering -----
    function applyFilter(mode) {
      current = mode;
      Object.keys(filterBtns).forEach((k) =>
        filterBtns[k].setAttribute("aria-selected", k === mode ? "true" : "false")
      );
      cardEls.forEach(({ card, marketplace }) => {
        const type = marketplace ? "marketplace" : "skill";
        card.style.display = mode === "all" || mode === type ? "" : "none";
      });
      // The combined-prompt bar is only relevant when single skills are visible.
      const showBar = singles.length > 0 && mode !== "marketplace";
      bar.style.display = showBar ? "" : "none";
    }

    syncBar();
    applyFilter("all");
    return wrap;
  }


  // A copyable prompt offered in more than one language. A toggle switches the
  // shown text; Copy always grabs whichever language is currently displayed.
  function buildI18nPrompt(cfg) {
    cfg = cfg || {};
    const langs = [
      { key: "zh", label: "中文" },
      { key: "en", label: "English" },
    ].filter((l) => cfg[l.key]);
    if (!langs.length) return buildItem(String(cfg.zh || cfg.en || ""), 0);

    let current =
      cfg.defaultLang && cfg[cfg.defaultLang] ? cfg.defaultLang : langs[0].key;

    const el = document.createElement("div");
    el.className = "item i18n-prompt";

    const head = document.createElement("div");
    head.className = "i18n-head";

    const toggle = document.createElement("div");
    toggle.className = "lang-toggle";
    toggle.setAttribute("role", "group");
    toggle.setAttribute("aria-label", "Prompt language");

    const btns = {};
    langs.forEach((l) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "lang-btn";
      b.textContent = l.label;
      b.setAttribute("aria-pressed", l.key === current ? "true" : "false");
      b.addEventListener("click", () => setLang(l.key));
      btns[l.key] = b;
      toggle.appendChild(b);
    });

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy prompt");
    copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    copyBtn.addEventListener("click", () => copyText(cfg[current], copyBtn));

    head.append(toggle, copyBtn);

    const text = document.createElement("p");
    text.className = "item-text i18n-text";

    function setLang(k) {
      current = k;
      Object.keys(btns).forEach((key) =>
        btns[key].setAttribute("aria-pressed", key === current ? "true" : "false")
      );
      text.textContent = cfg[current];
    }
    setLang(current);

    el.append(head, text);
    return el;
  }

  // A tappable link rendered as a CTA button. Opens in a new tab.
  const externalIconSVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>`;
  function buildLinkButton(cfg) {
    const a = document.createElement("a");
    a.className = cfg.compact ? "item-link item-link--soft" : "item-link";
    a.href = cfg.href || "#";
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    const label = document.createElement("span");
    label.textContent = cfg.label || cfg.href || "Open link";
    const icon = document.createElement("span");
    icon.className = "item-link-icon";
    icon.innerHTML = externalIconSVG;
    a.append(label, icon);
    return a;
  }

  // A grid of labelled reference images (e.g. carousel slides).
  function buildGallery(cfg) {
    const fig = document.createElement("figure");
    fig.className = "ba-figure";

    const grid = document.createElement("div");
    grid.className = "gallery-grid";

    (cfg.images || []).forEach((im) => {
      if (!im || !im.src) return;
      const cell = document.createElement("div");
      cell.className = "ba-cell";

      const img = document.createElement("img");
      img.className = "ba-img";
      img.src = im.src;
      img.loading = "lazy";
      img.alt = im.label || "";

      cell.appendChild(img);
      if (im.label) {
        const tag = document.createElement("span");
        tag.className = "ba-label";
        tag.textContent = im.label;
        cell.appendChild(tag);
      }
      grid.appendChild(cell);
    });
    fig.appendChild(grid);

    if (cfg.caption) {
      const cap = document.createElement("figcaption");
      cap.className = "ba-caption";
      cap.textContent = cfg.caption;
      fig.appendChild(cap);
    }
    return fig;
  }

  // A catalog of installable items (plug-ins, skills, MCP servers). Each card
  // carries a `type` (plugin|skill|mcp) and a `domain`; install may be a string
  // OR an array of lines (two-step plugin installs) copied as one block.
  // When cfg.filters is true, render Type + Domain chip filters over the cards.
  function buildCatalog(cfg) {
    const items = cfg && Array.isArray(cfg.items) ? cfg.items : [];
    const withFilters = cfg && cfg.filters === true;
    const typeLabel = { plugin: "Plug-in", skill: "Skill", mcp: "MCP" };
    const typeChip = { all: "All", plugin: "Plug-ins", skill: "Skills", mcp: "MCP servers" };

    const wrap = document.createElement("div");
    wrap.className = "catalog";

    const cards = [];
    let curType = "all";
    let curDomain = "all";
    const typeBtns = {};
    const domainBtns = {};
    let status = null;

    function uniq(arr) {
      const out = [];
      arr.forEach((v) => { if (v && out.indexOf(v) === -1) out.push(v); });
      return out;
    }

    function chipRow(labelText, values, current, btnMap, labelFor, onPick) {
      const row = document.createElement("div");
      row.className = "catalog-filter";
      const lab = document.createElement("span");
      lab.className = "catalog-filter-label";
      lab.textContent = labelText;
      const group = document.createElement("div");
      group.className = "skill-filter";
      group.setAttribute("role", "tablist");
      group.setAttribute("aria-label", labelText + " filter");
      values.forEach((v) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "skill-filter-btn";
        b.setAttribute("role", "tab");
        b.setAttribute("aria-selected", v === current ? "true" : "false");
        b.textContent = labelFor(v);
        b.addEventListener("click", () => onPick(v));
        btnMap[v] = b;
        group.appendChild(b);
      });
      row.append(lab, group);
      return row;
    }

    if (withFilters) {
      const types = ["all"].concat(uniq(items.map((i) => i.type)));
      const domains = ["all"].concat(uniq(items.map((i) => i.domain)));
      wrap.appendChild(chipRow("Type", types, curType, typeBtns,
        (v) => typeChip[v] || v, (v) => { curType = v; apply(); }));
      wrap.appendChild(chipRow("Domain", domains, curDomain, domainBtns,
        (v) => (v === "all" ? "All" : v), (v) => { curDomain = v; apply(); }));
      status = document.createElement("p");
      status.className = "catalog-count";
      wrap.appendChild(status);
    }

    const list = document.createElement("div");
    list.className = "skill-list";

    items.forEach((s) => {
      const card = document.createElement("article");
      card.className = "skill-card";

      const head = document.createElement("div");
      head.className = "skill-head";

      const name = document.createElement("h3");
      name.className = "skill-name";
      name.textContent = s.name || "";
      head.appendChild(name);

      if (s.type && typeLabel[s.type]) {
        const badge = document.createElement("span");
        badge.className = "skill-type";
        badge.dataset.type = s.type;
        badge.textContent = typeLabel[s.type];
        head.appendChild(badge);
      }
      if (s.star) {
        const star = document.createElement("span");
        star.className = "skill-star";
        star.textContent = "★ start here";
        head.appendChild(star);
      }
      if (s.tag) {
        const tag = document.createElement("span");
        tag.className = "skill-tag";
        tag.textContent = s.tag;
        head.appendChild(tag);
      }
      card.appendChild(head);

      if (s.desc) {
        const desc = document.createElement("p");
        desc.className = "skill-desc";
        desc.textContent = s.desc;
        card.appendChild(desc);
      }

      if (s.install) {
        const lines = Array.isArray(s.install) ? s.install : [s.install];
        const text = lines.join("\n");
        const multi = lines.length > 1;

        const inst = document.createElement("div");
        inst.className = multi ? "skill-install skill-install--multi" : "skill-install";

        const code = document.createElement("code");
        code.className = multi ? "skill-cmd skill-cmd--multi" : "skill-cmd";
        code.textContent = text;

        const btn = document.createElement("button");
        btn.className = "copy-btn";
        btn.type = "button";
        btn.setAttribute("aria-label", "Copy install command for " + (s.name || "item"));
        btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
        btn.addEventListener("click", () => copyText(text, btn));

        inst.append(code, btn);
        card.appendChild(inst);
      }

      if (s.note) {
        const note = document.createElement("p");
        note.className = "skill-note";
        note.textContent = s.note;
        card.appendChild(note);
      }

      if (s.demo || s.repo) {
        const links = document.createElement("div");
        links.className = "skill-links";

        if (s.demo) {
          const demo = document.createElement("a");
          demo.className = "skill-link skill-link--demo";
          demo.href = s.demo;
          demo.target = "_blank";
          demo.rel = "noopener noreferrer";
          demo.textContent = s.demoLabel || "▶ Watch demo";
          links.appendChild(demo);
        }

        if (s.repo) {
          const link = document.createElement("a");
          link.className = "skill-link";
          link.href = s.repo;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = s.linkLabel || (s.repo.indexOf("github.com") > -1 ? "View on GitHub →" : "Open →");
          links.appendChild(link);
        }

        card.appendChild(links);
      }

      cards.push({ el: card, type: s.type || "", domain: s.domain || "" });
      list.appendChild(card);
    });

    wrap.appendChild(list);

    function setActive(map, cur) {
      Object.keys(map).forEach((k) =>
        map[k].setAttribute("aria-selected", k === cur ? "true" : "false"));
    }
    function apply() {
      let n = 0;
      cards.forEach((c) => {
        const show = (curType === "all" || c.type === curType) &&
          (curDomain === "all" || c.domain === curDomain);
        c.el.style.display = show ? "" : "none";
        if (show) n++;
      });
      if (status) status.textContent = n + " of " + cards.length + " shown";
      setActive(typeBtns, curType);
      setActive(domainBtns, curDomain);
    }
    if (withFilters) apply();

    return wrap;
  }

  // A swipeable gallery of idea/use-case cards. Native scroll-snap does the
  // swiping on touch; arrows + a counter give the same control on desktop.
  // Each card is a scenario: where you are, what you ask, what comes back.
  function buildIdeaDeck(cfg) {
    const cards = Array.isArray(cfg && cfg.cards) ? cfg.cards : [];

    const wrap = document.createElement("div");
    wrap.className = "ideadeck";

    const track = document.createElement("div");
    track.className = "ideadeck-track";

    cards.forEach((card, idx) => {
      const c = document.createElement("article");
      c.className = "ideadeck-card";

      const head = document.createElement("div");
      head.className = "ideadeck-head";
      const num = document.createElement("span");
      num.className = "ideadeck-num";
      num.textContent = String(idx + 1).padStart(2, "0");
      head.appendChild(num);
      if (card.tag) {
        const tag = document.createElement("span");
        tag.className = "ideadeck-tag";
        tag.textContent = card.tag;
        head.appendChild(tag);
      }
      c.appendChild(head);

      if (card.title) {
        const h = document.createElement("h3");
        h.className = "ideadeck-title";
        h.textContent = card.title;
        c.appendChild(h);
      }

      // Three beats per card: the moment, the ask, the payoff.
      const rows = [
        ["Looking at", card.looking],
        ["You ask", card.ask],
        ["You get", card.get],
      ];
      rows.forEach(([label, value]) => {
        if (!value) return;
        const row = document.createElement("div");
        row.className = "ideadeck-row";
        const lab = document.createElement("span");
        lab.className = "ideadeck-label";
        lab.textContent = label;
        const val = document.createElement("p");
        val.className = "ideadeck-value";
        if (label === "You ask") val.classList.add("ideadeck-value--ask");
        val.textContent = label === "You ask" ? "\u201c" + value + "\u201d" : value;
        row.append(lab, val);
        c.appendChild(row);
      });

      if (card.ask) {
        const btn = document.createElement("button");
        btn.className = "copy-btn ideadeck-copy";
        btn.type = "button";
        btn.setAttribute("aria-label", "Copy the ask for " + (card.title || "this use case"));
        btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy the ask</span>`;
        btn.addEventListener("click", () => copyText(card.ask, btn));
        c.appendChild(btn);
      }

      track.appendChild(c);
    });

    wrap.appendChild(track);

    // Controls — a counter plus prev/next. Hidden entirely for a single card.
    if (cards.length > 1) {
      const nav = document.createElement("div");
      nav.className = "ideadeck-nav";

      const prev = document.createElement("button");
      prev.type = "button";
      prev.className = "ideadeck-arrow";
      prev.setAttribute("aria-label", "Previous card");
      prev.textContent = "\u2190";

      const count = document.createElement("span");
      count.className = "ideadeck-count";

      const next = document.createElement("button");
      next.type = "button";
      next.className = "ideadeck-arrow";
      next.setAttribute("aria-label", "Next card");
      next.textContent = "\u2192";

      // The index is authoritative: arrows drive it and update instantly, so
      // rapid clicks can't compound off a half-finished smooth scroll. A manual
      // swipe re-derives it, but only once the scroll has settled.
      let idx = 0;
      let programmatic = false;
      let settle = null;

      function maxScroll() {
        return track.scrollWidth - track.clientWidth;
      }
      // Centre the card, clamped to the scrollable range — the first and last
      // cards can never truly centre, so they pin to the ends instead.
      function offsetFor(i) {
        const el = track.children[i];
        if (!el) return 0;
        const centred = el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2;
        return Math.max(0, Math.min(maxScroll(), centred));
      }
      function render() {
        count.textContent = (idx + 1) + " / " + cards.length;
        prev.disabled = idx === 0;
        next.disabled = idx === cards.length - 1;
      }
      function go(delta) {
        idx = Math.min(Math.max(idx + delta, 0), cards.length - 1);
        programmatic = true;
        track.scrollTo({ left: offsetFor(idx), behavior: "smooth" });
        render();
      }
      // Because the ends clamp, treat "scrolled to the edge" as the edge card
      // rather than asking which card is nearest the centre.
      function fromScroll() {
        if (track.scrollLeft <= 2) {
          idx = 0;
        } else if (track.scrollLeft >= maxScroll() - 2) {
          idx = cards.length - 1;
        } else {
          const mid = track.scrollLeft + track.clientWidth / 2;
          let best = 0;
          let bestDist = Infinity;
          [...track.children].forEach((el, i) => {
            const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
            if (d < bestDist) { bestDist = d; best = i; }
          });
          idx = best;
        }
        render();
      }

      prev.addEventListener("click", () => go(-1));
      next.addEventListener("click", () => go(1));

      track.addEventListener("scroll", () => {
        clearTimeout(settle);
        settle = setTimeout(() => {
          if (programmatic) { programmatic = false; render(); return; }
          fromScroll();
        }, 120);
      });

      nav.append(prev, count, next);
      wrap.appendChild(nav);
      render();
    }

    return wrap;
  }

  // Live hover demos — one builder per interaction, all 24 of them.
  // Every stage is a fixed size and animates transforms/opacity only, so a
  // demo can never reflow the page. Pointer listeners are attached to the demo
  // element itself, so a tab switch that drops the node drops them with it.
  // Pointer-driven demos expose a representative state on :focus-visible.
  const hlIcon = {
    arrow:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    hand:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11m0-1.5v-4a1.5 1.5 0 0 1 3 0V11m0-2a1.5 1.5 0 0 1 3 0v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6v-2a1.5 1.5 0 0 1 3 0"/></svg>',
  };

  // Shared helper: track the pointer over `el` and publish --x/--y in px.
  function hlTrack(el, onMove) {
    el.addEventListener("pointermove", (e) => {
      if (e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      el.style.setProperty("--x", x + "px");
      el.style.setProperty("--y", y + "px");
      if (onMove) onMove(x, y, r);
    });
    el.addEventListener("pointerleave", () => {
      el.style.removeProperty("--x");
      el.style.removeProperty("--y");
      if (onMove) onMove(null, null, null);
    });
  }

  const hoverStages = {
    /* ---------------- Feedback ---------------- */

    // The face rolls over to a second one.
    rotation(stage) {
      stage.innerHTML =
        '<button type="button" class="hl-rot" aria-label="Get in touch">' +
        '<span class="hl-rot-box" aria-hidden="true">' +
        '<span class="hl-rot-face hl-rot-front">Get in touch</span>' +
        '<span class="hl-rot-face hl-rot-back">Say hello</span>' +
        "</span></button>";
    },

    // A rule draws itself under the item you are exploring.
    underline(stage) {
      const nav = document.createElement("nav");
      nav.className = "hl-nav";
      ["Work", "About", "Contact"].forEach((w) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hl-nav-link";
        b.innerHTML = w + '<span class="hl-nav-rule" aria-hidden="true"></span>';
        nav.appendChild(b);
      });
      stage.appendChild(nav);
    },

    // The control leans toward the cursor, then springs back.
    magnet(stage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hl-magnet";
      btn.textContent = "Pull me";
      stage.appendChild(btn);

      const MAX = 10; // px — small enough that the hit area stays honest
      stage.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = btn.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const d = Math.hypot(dx, dy) || 1;
        const pull = Math.min(1, 90 / d);
        btn.style.transform =
          "translate(" + (dx / d) * MAX * pull + "px," + (dy / d) * MAX * pull + "px)";
      });
      stage.addEventListener("pointerleave", () => { btn.style.transform = ""; });
      btn.addEventListener("blur", () => { btn.style.transform = ""; });
    },

    // Letters roll to their twins, staggered across the word.
    roll(stage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hl-roll";
      btn.setAttribute("aria-label", "Read more");
      [..."Read more"].forEach((ch, i) => {
        const slot = document.createElement("span");
        slot.className = "hl-roll-slot";
        slot.setAttribute("aria-hidden", "true");
        slot.style.setProperty("--i", String(i));
        const inner = document.createElement("span");
        inner.className = "hl-roll-inner";
        const a = document.createElement("span");
        const b = document.createElement("span");
        a.textContent = ch === " " ? " " : ch;
        b.textContent = ch === " " ? " " : ch;
        inner.append(a, b);
        slot.appendChild(inner);
        btn.appendChild(slot);
      });
      stage.appendChild(btn);
    },

    // Colour blooms from wherever the pointer crossed the edge.
    fill(stage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hl-fill";
      const ink = document.createElement("span");
      ink.className = "hl-fill-ink";
      const label = document.createElement("span");
      label.className = "hl-fill-label";
      label.textContent = "Fill me";
      btn.append(ink, label);
      stage.appendChild(btn);
      btn.addEventListener("pointerenter", (e) => {
        const r = btn.getBoundingClientRect();
        ink.style.left = e.clientX - r.left + "px";
        ink.style.top = e.clientY - r.top + "px";
      });
    },

    // One arrow leaves as the next arrives.
    arrow(stage) {
      stage.innerHTML =
        '<button type="button" class="hl-arrow">Continue' +
        '<span class="hl-arrow-slot" aria-hidden="true">' +
        '<span class="hl-arrow-a">' + hlIcon.arrow + "</span>" +
        '<span class="hl-arrow-b">' + hlIcon.arrow + "</span>" +
        "</span></button>";
    },

    // A pool of light travels the rim, following the pointer.
    spotlight(stage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hl-spot";
      btn.innerHTML = '<span class="hl-spot-glow" aria-hidden="true"></span><span class="hl-spot-label">Spotlight</span>';
      stage.appendChild(btn);
      hlTrack(btn);
    },

    // A hand rises to greet the cursor and waves.
    wave(stage) {
      stage.innerHTML =
        '<button type="button" class="hl-wave">' +
        '<span class="hl-wave-hand" aria-hidden="true">' + hlIcon.hand + "</span>" +
        '<span class="hl-wave-label">Say hi</span></button>';
    },

    /* ---------------- Discovery ---------------- */

    // Hovering a row brings out a card to introduce it.
    preview(stage) {
      const list = document.createElement("ul");
      list.className = "hl-list";
      [["Cobalt bloom", "a"], ["Sunlit lemon", "b"], ["Chrome loop", "c"]].forEach(([name, key]) => {
        const li = document.createElement("li");
        li.innerHTML =
          '<button type="button" class="hl-list-row">' + name +
          '<span class="hl-list-card hl-sw-' + key + '" aria-hidden="true"></span></button>';
        list.appendChild(li);
      });
      stage.appendChild(list);
    },

    // A neat stack fans open.
    fan(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-fan";
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "A stack of three cards that fans open");
      ["a", "b", "c"].forEach((k, i) => {
        const c = document.createElement("span");
        c.className = "hl-fan-card hl-sw-" + k;
        c.style.setProperty("--i", String(i - 1));
        wrap.appendChild(c);
      });
      stage.appendChild(wrap);
    },

    // Strips lift in sequence to uncover what is underneath.
    blinds(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-blinds";
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "Panel revealed by lifting strips");
      for (let i = 0; i < 6; i++) {
        const strip = document.createElement("span");
        strip.className = "hl-blind";
        strip.style.setProperty("--i", String(i));
        wrap.appendChild(strip);
      }
      stage.appendChild(wrap);
    },

    // The panel you point at takes a little more room and names itself.
    accordion(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-acc";
      [["Bloom", "a"], ["Lemon", "b"], ["Chrome", "c"], ["Dusk", "d"]].forEach(([name, k]) => {
        const p = document.createElement("button");
        p.type = "button";
        p.className = "hl-acc-panel hl-sw-" + k;
        p.innerHTML = '<span class="hl-acc-name">' + name + "</span>";
        wrap.appendChild(p);
      });
      stage.appendChild(wrap);
    },

    // A little window travels with the cursor, uncovering another layer.
    window(stage) {
      const card = document.createElement("div");
      card.className = "hl-win";
      card.tabIndex = 0;
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", "Card with a hidden image revealed by a moving window");
      card.innerHTML =
        '<span class="hl-win-base" aria-hidden="true"></span>' +
        '<span class="hl-win-reveal" aria-hidden="true"></span>';
      stage.appendChild(card);
      hlTrack(card);
    },

    // A folded corner opens on a note tucked underneath.
    peel(stage) {
      const card = document.createElement("div");
      card.className = "hl-peel";
      card.tabIndex = 0;
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", "Card with a note under a folded corner");
      card.innerHTML =
        '<span class="hl-peel-note">Turn me over</span>' +
        '<span class="hl-peel-sheet" aria-hidden="true"></span>' +
        '<span class="hl-peel-corner" aria-hidden="true"></span>';
      stage.appendChild(card);
    },

    // The panel lifts just enough to make room for its own detail.
    caption(stage) {
      stage.innerHTML =
        '<div class="hl-caption" tabindex="0" role="group" aria-label="Card with hidden caption">' +
        '<div class="hl-caption-photo"></div>' +
        '<p class="hl-caption-text">Blue Flower &middot; 2026</p></div>';
    },

    // The composition separates so you can see how it is built.
    layers(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-layers";
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "Composition that separates into three layers");
      ["a", "b", "c"].forEach((k, i) => {
        const l = document.createElement("span");
        l.className = "hl-layer hl-sw-" + k;
        l.style.setProperty("--i", String(i));
        wrap.appendChild(l);
      });
      stage.appendChild(wrap);
    },

    /* ---------------- Delight ---------------- */

    // A friendly word does a soft wobble.
    jelly(stage) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hl-jelly";
      btn.textContent = "Squish";
      stage.appendChild(btn);
    },

    // A glossy finish catches the light as you move.
    holo(stage) {
      const card = document.createElement("div");
      card.className = "hl-holo";
      card.tabIndex = 0;
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", "Card with a holographic finish");
      card.innerHTML =
        '<span class="hl-holo-sheen" aria-hidden="true"></span>' +
        '<span class="hl-holo-label">Foil</span>';
      stage.appendChild(card);
      hlTrack(card);
    },

    // Foreground and background drift at different speeds.
    parallax(stage) {
      const card = document.createElement("div");
      card.className = "hl-para";
      card.tabIndex = 0;
      card.setAttribute("role", "group");
      card.setAttribute("aria-label", "Card whose layers drift at different speeds");
      card.innerHTML =
        '<span class="hl-para-bg" aria-hidden="true"></span>' +
        '<span class="hl-para-mid" aria-hidden="true"></span>' +
        '<span class="hl-para-fg">Drift</span>';
      stage.appendChild(card);

      const bg = card.querySelector(".hl-para-bg");
      const mid = card.querySelector(".hl-para-mid");
      const fg = card.querySelector(".hl-para-fg");
      hlTrack(card, (x, y, r) => {
        if (x === null) {
          [bg, mid, fg].forEach((el) => { el.style.transform = ""; });
          return;
        }
        const nx = (x / r.width - 0.5) * 2;
        const ny = (y / r.height - 0.5) * 2;
        bg.style.transform = "translate(" + nx * 5 + "px," + ny * 4 + "px)";
        mid.style.transform = "translate(" + nx * 12 + "px," + ny * 9 + "px)";
        fg.style.transform = "translate(" + nx * 20 + "px," + ny * 14 + "px)";
      });
    },

    // Small accents orbit a word, then settle back.
    orbit(stage) {
      stage.innerHTML =
        '<button type="button" class="hl-orbit">' +
        '<span class="hl-orbit-word">Magic</span>' +
        '<span class="hl-orbit-ring" aria-hidden="true">' +
        '<i style="--i:0"></i><i style="--i:1"></i><i style="--i:2"></i>' +
        "</span></button>";
    },

    // A typographic strip strolls while you are there, and waits when you go.
    marquee(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-marq";
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "Scrolling typographic strip");
      const inner = document.createElement("div");
      inner.className = "hl-marq-track";
      inner.setAttribute("aria-hidden", "true");
      for (let i = 0; i < 6; i++) {
        const s = document.createElement("span");
        s.textContent = "NEW WORK";
        inner.appendChild(s);
      }
      wrap.appendChild(inner);
      stage.appendChild(wrap);
    },

    // The pointer becomes a light source and the shadow answers to it.
    shadow(stage) {
      const el = document.createElement("div");
      el.className = "hl-shadow";
      el.tabIndex = 0;
      el.setAttribute("role", "group");
      el.setAttribute("aria-label", "Text whose shadow follows a light source");
      el.innerHTML = '<span class="hl-shadow-word">LIGHT</span>';
      stage.appendChild(el);

      const word = el.querySelector(".hl-shadow-word");
      hlTrack(el, (x, y, r) => {
        if (x === null) { word.style.textShadow = ""; return; }
        const dx = (0.5 - x / r.width) * 16;
        const dy = (0.5 - y / r.height) * 12;
        word.style.textShadow =
          dx + "px " + dy + "px 0 var(--accent), " +
          dx * 1.9 + "px " + dy * 1.9 + "px 0 var(--line-strong)";
      });
    },

    // Soft labels lift and compress while their lettering stays crisp.
    chips(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-chips";
      ["Design", "Motion", "Type", "Colour"].forEach((t) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "hl-chip";
        b.innerHTML = "<span>" + t + "</span>";
        wrap.appendChild(b);
      });
      stage.appendChild(wrap);
    },

    // The field gives the pointer a little space, then falls back in.
    dots(stage) {
      const wrap = document.createElement("div");
      wrap.className = "hl-dots";
      wrap.tabIndex = 0;
      wrap.setAttribute("role", "group");
      wrap.setAttribute("aria-label", "A field of dots that moves away from the pointer");
      const dots = [];
      for (let i = 0; i < 45; i++) {
        const d = document.createElement("span");
        d.className = "hl-dot";
        wrap.appendChild(d);
        dots.push(d);
      }
      stage.appendChild(wrap);

      stage.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        dots.forEach((d) => {
          const r = d.getBoundingClientRect();
          const dx = r.left + r.width / 2 - e.clientX;
          const dy = r.top + r.height / 2 - e.clientY;
          const dist = Math.hypot(dx, dy) || 1;
          if (dist > 70) { d.style.transform = ""; return; }
          const push = (1 - dist / 70) * 14;
          d.style.transform =
            "translate(" + (dx / dist) * push + "px," + (dy / dist) * push + "px)";
        });
      });
      stage.addEventListener("pointerleave", () => {
        dots.forEach((d) => { d.style.transform = ""; });
      });
    },
  };

  // The 24 demos, filterable by principle.
  function buildHoverLab(cfg) {
    const demos = Array.isArray(cfg && cfg.demos) ? cfg.demos : [];

    const wrap = document.createElement("div");
    wrap.className = "hoverlab";

    const principles = ["All"].concat(
      demos.reduce((acc, d) => (d.principle && acc.indexOf(d.principle) === -1 ? acc.concat(d.principle) : acc), [])
    );
    let current = "All";
    const chipEls = {};

    const bar = document.createElement("div");
    bar.className = "hoverlab-filter";
    bar.setAttribute("role", "tablist");
    bar.setAttribute("aria-label", "Filter by principle");

    const count = document.createElement("p");
    count.className = "hoverlab-count";

    const grid = document.createElement("div");
    grid.className = "hoverlab-grid";
    const cards = [];

    demos.forEach((d) => {
      const card = document.createElement("article");
      card.className = "hoverlab-card";

      const stage = document.createElement("div");
      stage.className = "hoverlab-stage";
      stage.dataset.demo = d.id || "";
      const build = hoverStages[d.id];
      if (build) build(stage);
      card.appendChild(stage);

      const meta = document.createElement("div");
      meta.className = "hoverlab-meta";

      const head = document.createElement("div");
      head.className = "hoverlab-head";
      if (d.principle) {
        const chip = document.createElement("span");
        chip.className = "hoverlab-chip";
        chip.textContent = d.principle;
        head.appendChild(chip);
      }
      const title = document.createElement("h3");
      title.className = "hoverlab-title";
      title.textContent = d.title || "";
      head.appendChild(title);
      meta.appendChild(head);

      if (d.note) {
        const note = document.createElement("p");
        note.className = "hoverlab-note";
        note.textContent = d.note;
        meta.appendChild(note);
      }

      if (d.prompt) {
        const btn = document.createElement("button");
        btn.className = "copy-btn hoverlab-copy";
        btn.type = "button";
        btn.setAttribute("aria-label", "Copy the build prompt for " + (d.title || "this interaction"));
        btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy prompt</span>`;
        btn.addEventListener("click", () => copyText(d.prompt, btn));
        meta.appendChild(btn);
      }

      card.appendChild(meta);
      grid.appendChild(card);
      cards.push({ el: card, principle: d.principle || "" });
    });

    function apply() {
      let n = 0;
      cards.forEach((c) => {
        const show = current === "All" || c.principle === current;
        c.el.style.display = show ? "" : "none";
        if (show) n++;
      });
      count.textContent = n + " of " + cards.length + " shown";
      Object.keys(chipEls).forEach((k) =>
        chipEls[k].setAttribute("aria-selected", k === current ? "true" : "false"));
    }

    principles.forEach((pr) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "skill-filter-btn";
      b.setAttribute("role", "tab");
      b.textContent = pr;
      b.addEventListener("click", () => { current = pr; apply(); });
      chipEls[pr] = b;
      bar.appendChild(b);
    });

    const hint = document.createElement("p");
    hint.className = "hoverlab-hint";
    hint.textContent =
      "Hover any of them — or tab through, every demo answers to keyboard focus too.";

    wrap.append(hint, bar, count, grid);
    apply();
    return wrap;
  }

  function buildItem(item, i) {
    if (item && item.deck) return buildPersonaDeck(item.deck);
    if (item && item.ideaDeck) return buildIdeaDeck(item.ideaDeck);
    if (item && item.hoverLab) return buildHoverLab(item.hoverLab);
    if (item && item.skills) return buildSkillList(item.skills);
    if (item && item.catalog) return buildCatalog(item.catalog);
    if (item && item.compare) return buildBeforeAfter(item.compare);
    if (item && item.gallery) return buildGallery(item.gallery);
    if (item && typeof item === "object" && item.link) return buildLinkButton(item.link);
    if (item && item.promptI18n) return buildI18nPrompt(item.promptI18n);
    if (item && item.builder) return buildBuilder(item.builder);
    if (item && item.fontLibrary) return buildFontLibrary(item.fontLibrary);
    if (item && item.stickerLibrary) return buildStickerLibrary(item.stickerLibrary);
    if (item && item.iconPreview) return buildIconPreview(item.iconPreview);
    if (item && item.progressBarBuilder) return buildProgressBarBuilder(item.progressBarBuilder);
    if (item && item.posterLibrary) return buildPosterLibrary(item.posterLibrary);
    if (item && item.uiStyleLibrary) return buildUIStyleLibrary(item.uiStyleLibrary);
    if (item && item.sketchLibrary) return buildSketchLibrary(item.sketchLibrary);
    if (item && item.stylePicker) return buildStylePicker(item.stylePicker);
    if (item && item.tipDeck) return buildTipDeck(item.tipDeck);
    if (item && item.tiltDemo) return buildTiltDemo(item.tiltDemo);
    if (item && item.code) return buildCodeBlock(item.code);
    if (item && item.heading != null) return buildHeading(item.heading);

    const { text, copyable, plain } = normalizeItem(item);

    const el = document.createElement("div");
    el.className = copyable ? "item" : "item item--read";
    if (plain) el.classList.add("item--plain");

    if (!plain) {
      const num = document.createElement("span");
      num.className = "item-num";
      num.textContent = String(i + 1).padStart(2, "0");
      el.append(num);
    }

    const p = document.createElement("p");
    p.className = "item-text";
    p.textContent = text;
    el.append(p);

    if (copyable) {
      const btn = document.createElement("button");
      btn.className = "copy-btn";
      btn.type = "button";
      btn.setAttribute("aria-label", "Copy to clipboard");
      btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
      btn.addEventListener("click", () => copyText(text, btn));
      el.append(btn);
    }

    return el;
  }

  // Interactive prompt builder: pick options, the prompt assembles live.
  // Controls are choice pills by default, or { type: "input" } for free text.
  // A control with { showWhen: { otherId: index } } only appears for that choice.
  function buildBuilder(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "builder";

    const controls = Array.isArray(cfg.controls) ? cfg.controls : [];
    const state = {}; // id -> selected choice index, or input string
    const groups = {}; // id -> control's DOM wrapper (for show/hide)

    function resolve(id) {
      const ctrl = controls.find((c) => c.id === id);
      if (!ctrl) return null;
      if (ctrl.type === "input") {
        const v = String(state[id] || "").trim();
        return v || ctrl.fallback || "";
      }
      const choice = ctrl.choices[state[id] || 0];
      return choice ? choice.value : "";
    }

    // Resolve tokens repeatedly so choice values may themselves hold {tokens}.
    function assemble() {
      let out = cfg.template;
      for (let pass = 0; pass < 6 && /\{(\w+)\}/.test(out); pass++) {
        out = out.replace(/\{(\w+)\}/g, (m, id) => {
          const r = resolve(id);
          return r == null ? m : r;
        });
      }
      return out;
    }

    const output = document.createElement("p");
    output.className = "item-text";

    function refreshVisibility() {
      controls.forEach((ctrl) => {
        if (!ctrl.showWhen) return;
        const depId = Object.keys(ctrl.showWhen)[0];
        groups[ctrl.id].hidden = state[depId] !== ctrl.showWhen[depId];
      });
    }

    function update() {
      output.textContent = assemble();
      refreshVisibility();
    }

    controls.forEach((ctrl) => {
      const group = document.createElement("div");
      group.className = "builder-control";
      groups[ctrl.id] = group;

      const label = document.createElement("span");
      label.className = "builder-label";
      label.textContent = ctrl.label;
      group.appendChild(label);

      if (ctrl.type === "input") {
        state[ctrl.id] = ctrl.default || "";
        const input = document.createElement("input");
        input.type = "text";
        input.className = "builder-input";
        input.placeholder = ctrl.placeholder || "";
        input.value = state[ctrl.id];
        input.addEventListener("input", () => {
          state[ctrl.id] = input.value;
          update();
        });
        group.appendChild(input);
      } else {
        state[ctrl.id] = 0;
        const choices = document.createElement("div");
        choices.className = "builder-choices";
        ctrl.choices.forEach((choice, idx) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          // A choice may carry `swatch: "#hex"` to preview the colour it
          // names. The label goes in its own span because assigning
          // textContent would wipe the swatch back out.
          if (choice.swatch) {
            btn.classList.add("choice-btn--swatch");
            const sw = document.createElement("span");
            sw.className = "choice-swatch";
            sw.style.background = choice.swatch;
            btn.appendChild(sw);
          }
          const lab = document.createElement("span");
          lab.textContent = choice.label;
          btn.appendChild(lab);
          btn.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
          btn.addEventListener("click", () => {
            state[ctrl.id] = idx;
            choices
              .querySelectorAll(".choice-btn")
              .forEach((b) => b.setAttribute("aria-pressed", "false"));
            btn.setAttribute("aria-pressed", "true");
            update();
          });
          choices.appendChild(btn);
        });
        group.appendChild(choices);
      }

      wrap.appendChild(group);
    });

    // Live output + copy
    const out = document.createElement("div");
    out.className = "item builder-output";
    out.appendChild(output);

    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.setAttribute("aria-label", "Copy to clipboard");
    btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    btn.addEventListener("click", () => copyText(assemble(), btn));
    out.appendChild(btn);

    wrap.appendChild(out);
    update();
    return wrap;
  }

  // Swipeable deck of investor personas. Each card copies that investor's
  // master prompt with a shared ticker substituted into the {TICKER} token.
  function buildPersonaDeck(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "persona";

    const cards = Array.isArray(cfg.cards) ? cfg.cards : [];
    const tcfg = cfg.ticker || {};
    const fallback = tcfg.fallback || "[TICKER]";
    let ticker = "";

    function resolvePrompt(p) {
      const t = ticker.trim().toUpperCase() || fallback;
      return String(p).replace(/\{TICKER\}/g, t);
    }

    // Shared ticker input — read live at copy time.
    const tickerGroup = document.createElement("div");
    tickerGroup.className = "builder-control persona-ticker";
    const tlabel = document.createElement("span");
    tlabel.className = "builder-label";
    tlabel.textContent = tcfg.label || "Ticker";
    const input = document.createElement("input");
    input.type = "text";
    input.className = "builder-input";
    input.placeholder = tcfg.placeholder || "";
    input.setAttribute("aria-label", tcfg.label || "Ticker");
    input.addEventListener("input", () => { ticker = input.value; });
    tickerGroup.append(tlabel, input);
    wrap.appendChild(tickerGroup);

    // Card track — native scroll-snap handles touch/trackpad swiping.
    const deck = document.createElement("div");
    deck.className = "persona-deck";

    cards.forEach((card) => {
      const c = document.createElement("article");
      c.className = "persona-card";
      c.dataset.camp = card.camp || "";

      // Optional semi-transparent portrait behind the card content. Removes
      // itself if the image is missing, so the card falls back to its tint.
      if (card.image) {
        const bg = document.createElement("img");
        bg.className = "persona-bg";
        bg.src = card.image;
        bg.alt = "";
        bg.setAttribute("aria-hidden", "true");
        bg.addEventListener("error", () => bg.remove());
        c.appendChild(bg);
      }

      const avatar = document.createElement("div");
      avatar.className = "persona-avatar";
      avatar.textContent = card.initials || "";

      const name = document.createElement("h3");
      name.className = "persona-name";
      name.textContent = card.name || "";

      const tag = document.createElement("p");
      tag.className = "persona-tag";
      tag.textContent = card.tag || "";

      const voice = document.createElement("p");
      voice.className = "persona-voice";
      voice.textContent = card.voice ? "Voice — " + card.voice : "";

      const btn = document.createElement("button");
      btn.className = "copy-btn persona-copy";
      btn.type = "button";
      btn.setAttribute("aria-label", "Copy " + (card.name || "investor") + " prompt");
      btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy prompt</span>`;
      btn.addEventListener("click", () => copyText(resolvePrompt(card.prompt), btn));

      c.append(avatar, name, tag, voice, btn);
      deck.appendChild(c);
    });

    wrap.appendChild(deck);

    // Navigation — prev/next arrows plus a dot per card.
    const nav = document.createElement("div");
    nav.className = "persona-nav";

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "persona-arrow";
    prev.setAttribute("aria-label", "Previous investor");
    prev.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`;

    const next = document.createElement("button");
    next.type = "button";
    next.className = "persona-arrow";
    next.setAttribute("aria-label", "Next investor");
    next.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;

    const dots = document.createElement("div");
    dots.className = "persona-dots";
    const dotEls = cards.map((card, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "persona-dot";
      d.setAttribute("aria-label", "Go to " + (card.name || "card " + (idx + 1)));
      d.addEventListener("click", () => scrollToCard(idx));
      dots.appendChild(d);
      return d;
    });

    function cardStep() {
      const first = deck.querySelector(".persona-card");
      if (!first) return deck.clientWidth || 1;
      const cs = getComputedStyle(deck);
      const gap = parseFloat(cs.columnGap || cs.gap || "0") || 0;
      return first.getBoundingClientRect().width + gap;
    }

    function activeIndex() {
      return Math.round(deck.scrollLeft / cardStep());
    }

    function scrollToCard(i) {
      const idx = Math.max(0, Math.min(cards.length - 1, i));
      deck.scrollTo({ left: idx * cardStep(), behavior: "smooth" });
    }

    function syncDots() {
      const a = Math.max(0, Math.min(cards.length - 1, activeIndex()));
      dotEls.forEach((d, i) => d.setAttribute("aria-current", i === a ? "true" : "false"));
      prev.disabled = a <= 0;
      next.disabled = a >= cards.length - 1;
    }

    prev.addEventListener("click", () => scrollToCard(activeIndex() - 1));
    next.addEventListener("click", () => scrollToCard(activeIndex() + 1));

    let raf;
    deck.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncDots);
    });

    nav.append(prev, dots, next);
    wrap.appendChild(nav);

    // Set initial dot/arrow state once laid out.
    requestAnimationFrame(syncDots);

    return wrap;
  }

  // Font Library — swipeable deck of live-rendered type samples. Spacing and
  // case are style preferences that persist across cards (wrapper-level CSS
  // classes); weight and use-case are font-specific and rebuild per active
  // card. Output assembles a natural-language style brief, not CSS.
  function buildFontLibrary(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "font-library";

    const fonts = Array.isArray(cfg.fonts) ? cfg.fonts : [];
    const spacingModes = Array.isArray(cfg.spacingModes) ? cfg.spacingModes : [];
    const caseModes = Array.isArray(cfg.caseModes) ? cfg.caseModes : [];
    const categoryTemplates = cfg.categoryTemplates || {};

    const state = {
      spacing: (spacingModes.find((m) => m.default) || spacingModes[0] || {}).key,
      case: (caseModes.find((m) => m.default) || caseModes[0] || {}).key,
      weightIdx: 0,
      useCaseIdx: 0,
      customUseCase: "",
    };

    function genericFamily(category) {
      if (category === "serif") return "serif";
      if (category === "script") return "cursive";
      return "sans-serif";
    }

    function applyWrapperClasses() {
      wrap.classList.toggle("fl-spacing-narrow", state.spacing === "narrow");
      wrap.classList.toggle("fl-case-upper", state.case === "uppercase");
    }

    // A pill-button row, styled exactly like buildBuilder's choice controls.
    function pillGroup(labelText, options, currentKey, onPick) {
      const group = document.createElement("div");
      group.className = "builder-control";
      const label = document.createElement("span");
      label.className = "builder-label";
      label.textContent = labelText;
      const choices = document.createElement("div");
      choices.className = "builder-choices";
      options.forEach((opt) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        // Optional colour dot, same treatment buildBuilder's choice pills use.
        if (opt.swatch) {
          btn.classList.add("choice-btn--swatch");
          const sw = document.createElement("span");
          sw.className = "choice-swatch";
          sw.style.background = opt.swatch;
          btn.appendChild(sw);
          const lab = document.createElement("span");
          lab.textContent = opt.label;
          btn.appendChild(lab);
        } else {
          btn.textContent = opt.label;
        }
        btn.setAttribute("aria-pressed", opt.key === currentKey ? "true" : "false");
        btn.addEventListener("click", () => {
          choices.querySelectorAll(".choice-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
          btn.setAttribute("aria-pressed", "true");
          onPick(opt.key);
        });
        choices.appendChild(btn);
      });
      group.append(label, choices);
      return group;
    }

    const globalControls = document.createElement("div");
    globalControls.className = "builder fl-global-controls";
    if (spacingModes.length) {
      globalControls.appendChild(
        pillGroup("Spacing", spacingModes, state.spacing, (key) => {
          state.spacing = key;
          applyWrapperClasses();
        })
      );
    }
    if (caseModes.length) {
      globalControls.appendChild(
        pillGroup("Case", caseModes, state.case, (key) => {
          state.case = key;
          applyWrapperClasses();
          updateOutput();
        })
      );
    }

    // Deck — one live-rendered card per font. Built once; each card's own
    // sample carries its real (or stand-in) font-family/weight permanently.
    const deck = document.createElement("div");
    deck.className = "persona-deck fl-deck";

    const cardEls = fonts.map((font) => {
      const card = document.createElement("article");
      card.className = "fl-card";
      if (font.paid) card.dataset.standin = "true";

      const label = document.createElement("h3");
      label.className = "fl-label";
      label.textContent = font.label || "";

      const sample = document.createElement("p");
      sample.className = "fl-sample";
      sample.textContent = font.sample || "";

      const renderFamily = font.paid ? font.paid.standInFamily : font.family;
      const defaultWeight = font.weights && (font.weights.find((w) => w.default) || font.weights[0]);
      const renderWeight = font.paid ? font.paid.standInWeight : defaultWeight && defaultWeight.value;
      if (font.familyCSS) sample.style.fontFamily = font.familyCSS;
      else if (renderFamily) sample.style.fontFamily = `'${renderFamily}', ${genericFamily(font.category)}`;
      if (renderWeight) sample.style.fontWeight = String(renderWeight);
      if (font.fontStyle) sample.style.fontStyle = font.fontStyle;

      card.append(label, sample);

      const noteText = font.paid ? font.paid.note : font.note;
      if (noteText) {
        const note = document.createElement("p");
        note.className = "fl-standin-note skill-note";
        note.textContent = noteText;
        card.appendChild(note);
      }

      deck.appendChild(card);
      return card;
    });

    // Nav — prev/next arrows plus a dot per card, identical mechanics to
    // buildPersonaDeck's scroll-snap sync (cardStep/activeIndex/scrollToCard).
    const nav = document.createElement("div");
    nav.className = "persona-nav";

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "persona-arrow";
    prev.setAttribute("aria-label", "Previous font");
    prev.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`;

    const next = document.createElement("button");
    next.type = "button";
    next.className = "persona-arrow";
    next.setAttribute("aria-label", "Next font");
    next.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;

    const dots = document.createElement("div");
    dots.className = "persona-dots";
    const dotEls = fonts.map((font, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "persona-dot";
      d.setAttribute("aria-label", "Go to " + (font.label || "font " + (idx + 1)));
      d.addEventListener("click", () => scrollToCard(idx));
      dots.appendChild(d);
      return d;
    });

    function cardStep() {
      const first = deck.querySelector(".fl-card");
      if (!first) return deck.clientWidth || 1;
      const cs = getComputedStyle(deck);
      const gap = parseFloat(cs.columnGap || cs.gap || "0") || 0;
      return first.getBoundingClientRect().width + gap;
    }

    // With scroll-snap-align:center, a card's true snap position isn't
    // idx*cardStep() — it's offset by half the gap between the deck's
    // visible width and a single card's width (deck.clientWidth is wide
    // enough to show more than one card, so centering card i pulls the
    // deck left by that gap). Ignoring this offset was fine for a short
    // deck but compounds into real drift over many cards, causing the last
    // few cards near either end to collide onto the same clamped scroll
    // position and become unreachable/misreported via dot or arrow nav.
    function centerOffset() {
      const first = deck.querySelector(".fl-card");
      if (!first) return 0;
      return (deck.clientWidth - first.getBoundingClientRect().width) / 2;
    }

    function maxScrollLeft() {
      return Math.max(0, deck.scrollWidth - deck.clientWidth);
    }

    function activeIndex() {
      const idx = Math.round((deck.scrollLeft + centerOffset()) / cardStep());
      return Math.max(0, Math.min(fonts.length - 1, idx));
    }

    function scrollToCard(i) {
      const idx = Math.max(0, Math.min(fonts.length - 1, i));
      const target = idx * cardStep() - centerOffset();
      deck.scrollTo({ left: Math.max(0, Math.min(maxScrollLeft(), target)), behavior: "smooth" });
    }

    nav.append(prev, dots, next);

    // Per-card controls — weight and use-case rebuild for the active font.
    const panel = document.createElement("div");
    panel.className = "builder fl-panel";

    let activeFont = fonts[0] || {};

    function resolveWeight() {
      if (!activeFont.weights || activeFont.weights.length <= 1) return null;
      return activeFont.weights[state.weightIdx] || activeFont.weights[0];
    }

    function resolveUseCase() {
      if (state.useCaseIdx === "custom") {
        const v = state.customUseCase.trim();
        if (v) return v;
      }
      const list = activeFont.useCases || [];
      const choice =
        (state.useCaseIdx !== "custom" && list[state.useCaseIdx]) ||
        list.find((u) => u.default) ||
        list[0];
      return choice ? choice.label : "";
    }

    function assemble() {
      const isPaid = !!activeFont.paid;
      const template = isPaid
        ? cfg.paidTemplate
        : activeFont.template || categoryTemplates[activeFont.category] || categoryTemplates.default;
      if (!template) return "";

      const family = isPaid ? activeFont.paid.trueName : activeFont.family || activeFont.label;
      const weight = resolveWeight();
      const weightClause = weight ? ` in its ${weight.phrase} weight` : "";
      const useCase = resolveUseCase();
      const caseApplicable = activeFont.caseToggleApplicable !== false;
      const caseClause = state.case === "uppercase" && caseApplicable ? ", set in all caps" : "";
      const categoryDescriptor = isPaid ? activeFont.paid.categoryDescriptor || "" : "";

      const tokens = { family, weightClause, useCase, caseClause, categoryDescriptor };
      return template.replace(/\{(\w+)\}/g, (m, id) => (id in tokens ? tokens[id] : m));
    }

    const output = document.createElement("p");
    output.className = "item-text";
    const outBox = document.createElement("div");
    outBox.className = "item builder-output";
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy font prompt");
    copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    copyBtn.addEventListener("click", () => copyText(assemble(), copyBtn));
    outBox.append(output, copyBtn);

    function updateOutput() {
      output.textContent = assemble();
      copyBtn.setAttribute("aria-label", "Copy prompt for " + (activeFont.label || "font"));
      // The sticker mirrors whichever card is active, so it re-renders from
      // the same single call every control already funnels through.
      syncSticker();
    }

    function buildPanel() {
      panel.innerHTML = "";

      const weightList = activeFont.weights || [];
      if (weightList.length > 1) {
        const defIdx = weightList.findIndex((w) => w.default);
        state.weightIdx = defIdx >= 0 ? defIdx : 0;
        panel.appendChild(
          pillGroup(
            "Weight",
            weightList.map((w, idx) => ({ key: idx, label: w.label })),
            state.weightIdx,
            (idx) => {
              state.weightIdx = idx;
              updateOutput();
            }
          )
        );
      } else {
        state.weightIdx = 0;
      }

      const useCaseList = activeFont.useCases || [];
      const defUCIdx = useCaseList.findIndex((u) => u.default);
      state.useCaseIdx = defUCIdx >= 0 ? defUCIdx : 0;
      state.customUseCase = "";

      const ucOptions = useCaseList.map((u, idx) => ({ key: idx, label: u.label }));
      if (activeFont.allowCustomUseCase) ucOptions.push({ key: "custom", label: "Custom…" });

      const customInput = document.createElement("input");
      customInput.type = "text";
      customInput.className = "builder-input";
      customInput.placeholder = "Describe the use case…";
      customInput.hidden = true;
      customInput.addEventListener("input", () => {
        state.customUseCase = customInput.value;
        updateOutput();
      });

      const ucGroup = pillGroup("Use case", ucOptions, state.useCaseIdx, (key) => {
        state.useCaseIdx = key;
        customInput.hidden = key !== "custom";
        updateOutput();
      });
      ucGroup.appendChild(customInput);
      panel.appendChild(ucGroup);
    }

    let lastActive = -1;
    function onCardChange(idx) {
      activeFont = fonts[idx] || fonts[0] || {};
      buildPanel();
      updateOutput();
    }

    function syncDots() {
      const a = Math.max(0, Math.min(fonts.length - 1, activeIndex()));
      dotEls.forEach((d, i) => d.setAttribute("aria-current", i === a ? "true" : "false"));
      prev.disabled = a <= 0;
      next.disabled = a >= fonts.length - 1;
      if (a !== lastActive) {
        lastActive = a;
        onCardChange(a);
      }
    }

    prev.addEventListener("click", () => scrollToCard(activeIndex() - 1));
    next.addEventListener("click", () => scrollToCard(activeIndex() + 1));

    let raf;
    deck.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncDots);
    });

    // ---- Sticker generator ------------------------------------------------
    // Renders your text in whichever font the deck is showing and rasterises
    // it to a transparent PNG for Instagram. Spacing and case ride on the
    // same wrapper classes as .fl-sample, so the sticker always matches the
    // card rather than keeping a second copy of that state.
    const stk = {
      text: "",
      color: "#FFFFFF",
      bg: "none",
      size: "md",
      align: "center",
      legibility: "shadow",
    };

    const SIZES = { sm: 34, md: 52, lg: 76, xl: 104 };

    const stickerBlock = document.createElement("div");
    stickerBlock.className = "builder fl-sticker-block";

    const stickerHeading = document.createElement("p");
    stickerHeading.className = "item-heading";
    stickerHeading.textContent = "Make a sticker";

    const stickerIntro = document.createElement("p");
    stickerIntro.className = "skill-note fl-sticker-intro";
    stickerIntro.textContent =
      "Type your text, then download or copy it as a transparent PNG and drop it onto an Instagram story.";

    stickerBlock.append(stickerHeading, stickerIntro);

    const textGroup = document.createElement("div");
    textGroup.className = "builder-control";
    const textLabel = document.createElement("span");
    textLabel.className = "builder-label";
    textLabel.textContent = "Sticker text";
    const textArea = document.createElement("textarea");
    textArea.className = "builder-input builder-textarea fl-sticker-input";
    textArea.rows = 2;
    textArea.placeholder = "soft launch";
    textArea.addEventListener("input", () => {
      stk.text = textArea.value;
      syncSticker();
    });
    textGroup.append(textLabel, textArea);
    stickerBlock.appendChild(textGroup);

    stickerBlock.appendChild(
      pillGroup(
        "Text colour",
        [
          { key: "#FFFFFF", label: "White", swatch: "#FFFFFF" },
          { key: "#151312", label: "Black", swatch: "#151312" },
          { key: "#C4612F", label: "Terracotta", swatch: "#C4612F" },
          { key: "#E0553F", label: "Coral", swatch: "#E0553F" },
          { key: "#1B3A6B", label: "Navy", swatch: "#1B3A6B" },
          { key: "#F2C230", label: "Yellow", swatch: "#F2C230" },
        ],
        stk.color,
        (key) => {
          stk.color = key;
          syncSticker();
        }
      )
    );

    stickerBlock.appendChild(
      pillGroup(
        "Background",
        [
          { key: "none", label: "Transparent" },
          { key: "pill", label: "Pill" },
          { key: "card", label: "Card" },
        ],
        stk.bg,
        (key) => {
          stk.bg = key;
          syncSticker();
        }
      )
    );

    stickerBlock.appendChild(
      pillGroup(
        "Size",
        [
          { key: "sm", label: "S" },
          { key: "md", label: "M" },
          { key: "lg", label: "L" },
          { key: "xl", label: "XL" },
        ],
        stk.size,
        (key) => {
          stk.size = key;
          syncSticker();
        }
      )
    );

    stickerBlock.appendChild(
      pillGroup(
        "Align",
        [
          { key: "left", label: "Left" },
          { key: "center", label: "Centre" },
          { key: "right", label: "Right" },
        ],
        stk.align,
        (key) => {
          stk.align = key;
          syncSticker();
        }
      )
    );

    stickerBlock.appendChild(
      pillGroup(
        "Legibility",
        [
          { key: "none", label: "None" },
          { key: "shadow", label: "Soft shadow" },
          { key: "outline", label: "Outline" },
        ],
        stk.legibility,
        (key) => {
          stk.legibility = key;
          syncSticker();
        }
      )
    );

    // Checkerboard stage makes the transparency legible; only .fl-sticker
    // itself gets rasterised, so the checks never end up in the PNG.
    const stickerStage = document.createElement("div");
    stickerStage.className = "fl-sticker-stage";
    const stickerEl = document.createElement("div");
    stickerEl.className = "fl-sticker";
    const stickerText = document.createElement("span");
    stickerText.className = "fl-sticker-text";
    stickerEl.appendChild(stickerText);
    stickerStage.appendChild(stickerEl);
    stickerBlock.appendChild(stickerStage);

    // Shown only for the stand-in fonts (Gotham → Montserrat, Futura PT →
    // Poppins): the PNG will contain the stand-in, not the licensed face,
    // and a downloaded file shouldn't imply otherwise.
    const standInWarning = document.createElement("p");
    standInWarning.className = "skill-note fl-sticker-standin";
    standInWarning.hidden = true;
    stickerBlock.appendChild(standInWarning);

    const stickerActions = document.createElement("div");
    stickerActions.className = "sticker-actions fl-sticker-actions";

    const dlBtn = document.createElement("button");
    dlBtn.className = "copy-btn sticker-download";
    dlBtn.type = "button";
    dlBtn.dataset.copyLabel = "Download PNG";
    dlBtn.setAttribute("aria-label", "Download the sticker as a PNG image");
    dlBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Download PNG</span>`;
    dlBtn.addEventListener("click", () => {
      // The first export has to inline the webfont, which can take a moment
      // on a cold cache — say so rather than leaving a dead-looking button.
      setBusy(dlBtn, true);
      exportNodeBlob(stickerEl)
        .then((blob) => {
          setBusy(dlBtn, false);
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = (activeFont.id || "sticker") + "-sticker.png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          flashCopied(dlBtn);
        })
        .catch(() => {
          setBusy(dlBtn, false);
          showToast("Couldn't export the image — try again");
        });
    });
    stickerActions.appendChild(dlBtn);

    // Same guard the sticker library uses — Firefox can't write images to
    // the clipboard, so hide the button rather than ship one that fails.
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard && navigator.clipboard.write) {
      const copyImgBtn = document.createElement("button");
      copyImgBtn.className = "copy-btn sticker-copy-image";
      copyImgBtn.type = "button";
      copyImgBtn.dataset.copyLabel = "Copy image";
      copyImgBtn.setAttribute("aria-label", "Copy the sticker image to the clipboard");
      copyImgBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy image</span>`;
      copyImgBtn.addEventListener("click", () => {
        // The blob promise must reach ClipboardItem synchronously or Safari
        // rejects the write as not user-initiated.
        try {
          setBusy(copyImgBtn, true);
          const item = new ClipboardItem({ "image/png": exportNodeBlob(stickerEl) });
          navigator.clipboard
            .write([item])
            .then(() => {
              setBusy(copyImgBtn, false);
              flashCopied(copyImgBtn);
            })
            .catch(() => {
              setBusy(copyImgBtn, false);
              showToast("Couldn't copy the image — try Download instead");
            });
        } catch (err) {
          setBusy(copyImgBtn, false);
          showToast("Couldn't copy the image — try Download instead");
        }
      });
      stickerActions.appendChild(copyImgBtn);
    }

    stickerBlock.appendChild(stickerActions);

    function syncSticker() {
      const font = activeFont || {};
      const renderFamily = font.paid ? font.paid.standInFamily : font.family;
      const weight = resolveWeight();
      const renderWeight = font.paid
        ? font.paid.standInWeight
        : (weight && weight.value) ||
          ((font.weights && (font.weights.find((w) => w.default) || font.weights[0]) || {}).value);

      if (font.familyCSS) stickerText.style.fontFamily = font.familyCSS;
      else if (renderFamily) stickerText.style.fontFamily = `'${renderFamily}', ${genericFamily(font.category)}`;
      else stickerText.style.fontFamily = "";
      stickerText.style.fontWeight = renderWeight ? String(renderWeight) : "";
      stickerText.style.fontStyle = font.fontStyle || "";

      stickerText.textContent = stk.text || textArea.placeholder;
      stickerEl.style.color = stk.color;
      stickerEl.style.textAlign = stk.align;
      stickerText.style.fontSize = SIZES[stk.size] + "px";

      stickerEl.classList.toggle("fl-sticker--pill", stk.bg === "pill");
      stickerEl.classList.toggle("fl-sticker--card", stk.bg === "card");

      // The sticker lands on someone's photo, not on this page, so its
      // backdrop and halo track the chosen text colour rather than the site
      // theme — var(--surface) would put black text on a black pill in dark
      // mode. Light text gets a dark backdrop and vice versa.
      const light = isLight(stk.color);
      stickerEl.style.background = stk.bg === "none" ? "" : light ? "#151312" : "#FFFDFA";

      const halo = light ? "rgba(0,0,0,0.45)" : "rgba(255,255,255,0.55)";
      if (stk.legibility === "shadow") {
        stickerText.style.textShadow = `0 2px 10px ${halo}, 0 1px 2px ${halo}`;
        stickerText.style.webkitTextStroke = "";
      } else if (stk.legibility === "outline") {
        stickerText.style.textShadow = "";
        stickerText.style.webkitTextStroke = `2px ${light ? "rgba(0,0,0,0.75)" : "rgba(255,255,255,0.8)"}`;
      } else {
        stickerText.style.textShadow = "";
        stickerText.style.webkitTextStroke = "";
      }

      const note = font.paid ? font.paid.note : "";
      standInWarning.hidden = !note;
      standInWarning.textContent = note ? "Heads up — " + note : "";
    }

    wrap.append(globalControls, deck, nav, panel, outBox, stickerBlock);

    applyWrapperClasses();
    lastActive = 0;
    onCardChange(0);
    requestAnimationFrame(syncDots);

    return wrap;
  }

  // Poster prompt carousel — each card is fully self-contained (own image,
  // own subject input, own live output/copy button), unlike the Font
  // Library's shared per-active-card panel: a typed subject must survive
  // swiping away and back, so nothing resets on card change here.
  function buildPosterLibrary(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "poster-library";

    const posters = Array.isArray(cfg.posters) ? cfg.posters : [];

    const deck = document.createElement("div");
    deck.className = "persona-deck poster-deck";

    posters.forEach((poster) => {
      const card = document.createElement("article");
      card.className = "poster-card";

      const name = document.createElement("h3");
      name.className = "persona-name";
      name.textContent = poster.label || "";
      card.appendChild(name);

      if (poster.category) {
        const category = document.createElement("p");
        category.className = "poster-category";
        category.textContent = poster.category;
        card.appendChild(category);
      }

      if (poster.image) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "poster-image-wrap";
        const img = document.createElement("img");
        img.className = "poster-image";
        img.src = poster.image;
        img.loading = "lazy";
        img.alt = poster.label || "Example poster";
        imgWrap.appendChild(img);
        card.appendChild(imgWrap);
      }

      if (poster.bestFor) {
        const bestFor = document.createElement("p");
        bestFor.className = "persona-tag";
        bestFor.textContent = poster.bestFor;
        card.appendChild(bestFor);
      }

      const inputGroup = document.createElement("div");
      inputGroup.className = "builder-control";
      const inputLabel = document.createElement("span");
      inputLabel.className = "builder-label";
      inputLabel.textContent = "Subject / context";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "builder-input";
      input.placeholder = poster.fallback || "";
      inputGroup.append(inputLabel, input);
      card.appendChild(inputGroup);

      const output = document.createElement("p");
      output.className = "item-text";
      const outBox = document.createElement("div");
      outBox.className = "item builder-output";
      const copyBtn = document.createElement("button");
      copyBtn.className = "copy-btn";
      copyBtn.type = "button";
      copyBtn.setAttribute("aria-label", "Copy prompt for " + (poster.label || "poster"));
      copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;

      // Mirrors buildBuilder's resolve() for a type:"input" control: trim
      // the typed value, substitute it into {subject}, or fall back to the
      // poster's own bracketed example when the field is empty.
      function assemble() {
        const subject = input.value.trim() || poster.fallback || "";
        return String(poster.template || "").replace(/\{subject\}/g, subject);
      }
      function update() {
        output.textContent = assemble();
      }
      input.addEventListener("input", update);
      copyBtn.addEventListener("click", () => copyText(assemble(), copyBtn));

      outBox.append(output, copyBtn);
      card.appendChild(outBox);

      if (poster.tip) {
        const tip = document.createElement("p");
        tip.className = "skill-note";
        tip.textContent = poster.tip;
        card.appendChild(tip);
      }

      update();
      deck.appendChild(card);
    });

    wrap.appendChild(deck);

    // Nav — identical scroll-snap-center-aware mechanics to the Font
    // Library's deck (cardStep/centerOffset/activeIndex/scrollToCard),
    // minus onCardChange since no per-card panel needs rebuilding here.
    const nav = document.createElement("div");
    nav.className = "persona-nav";

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "persona-arrow";
    prev.setAttribute("aria-label", "Previous poster");
    prev.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`;

    const next = document.createElement("button");
    next.type = "button";
    next.className = "persona-arrow";
    next.setAttribute("aria-label", "Next poster");
    next.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;

    const dots = document.createElement("div");
    dots.className = "persona-dots";
    const dotEls = posters.map((poster, idx) => {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "persona-dot";
      d.setAttribute("aria-label", "Go to " + (poster.label || "poster " + (idx + 1)));
      d.addEventListener("click", () => scrollToCard(idx));
      dots.appendChild(d);
      return d;
    });

    function cardStep() {
      const first = deck.querySelector(".poster-card");
      if (!first) return deck.clientWidth || 1;
      const cs = getComputedStyle(deck);
      const gap = parseFloat(cs.columnGap || cs.gap || "0") || 0;
      return first.getBoundingClientRect().width + gap;
    }

    function centerOffset() {
      const first = deck.querySelector(".poster-card");
      if (!first) return 0;
      return (deck.clientWidth - first.getBoundingClientRect().width) / 2;
    }

    function maxScrollLeft() {
      return Math.max(0, deck.scrollWidth - deck.clientWidth);
    }

    function activeIndex() {
      const idx = Math.round((deck.scrollLeft + centerOffset()) / cardStep());
      return Math.max(0, Math.min(posters.length - 1, idx));
    }

    function scrollToCard(i) {
      const idx = Math.max(0, Math.min(posters.length - 1, i));
      const target = idx * cardStep() - centerOffset();
      deck.scrollTo({ left: Math.max(0, Math.min(maxScrollLeft(), target)), behavior: "smooth" });
    }

    function syncDots() {
      const a = activeIndex();
      dotEls.forEach((d, i) => d.setAttribute("aria-current", i === a ? "true" : "false"));
      prev.disabled = a <= 0;
      next.disabled = a >= posters.length - 1;
    }

    prev.addEventListener("click", () => scrollToCard(activeIndex() - 1));
    next.addEventListener("click", () => scrollToCard(activeIndex() + 1));

    let raf;
    deck.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncDots);
    });

    nav.append(prev, dots, next);
    wrap.appendChild(nav);

    requestAnimationFrame(syncDots);

    return wrap;
  }

  // Shared arrows + dots for a scroll-snap deck. Same mechanics the Font
  // Library and Poster decks each spell out inline (they predate this
  // helper and are left alone); new decks call this instead of copying it
  // a third time. `noun` only labels the controls for screen readers.
  function buildDeckNav(deck, cardSelector, count, noun) {
    const nav = document.createElement("div");
    nav.className = "persona-nav";

    const prev = document.createElement("button");
    prev.type = "button";
    prev.className = "persona-arrow";
    prev.setAttribute("aria-label", "Previous " + noun);
    prev.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>`;

    const next = document.createElement("button");
    next.type = "button";
    next.className = "persona-arrow";
    next.setAttribute("aria-label", "Next " + noun);
    next.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>`;

    const dots = document.createElement("div");
    dots.className = "persona-dots";
    const dotEls = [];
    for (let i = 0; i < count; i++) {
      const d = document.createElement("button");
      d.type = "button";
      d.className = "persona-dot";
      d.setAttribute("aria-label", "Go to " + noun + " " + (i + 1));
      d.addEventListener("click", () => scrollToCard(i));
      dots.appendChild(d);
      dotEls.push(d);
    }

    function cardStep() {
      const first = deck.querySelector(cardSelector);
      if (!first) return deck.clientWidth || 1;
      const cs = getComputedStyle(deck);
      const gap = parseFloat(cs.columnGap || cs.gap || "0") || 0;
      return first.getBoundingClientRect().width + gap;
    }
    function centerOffset() {
      const first = deck.querySelector(cardSelector);
      if (!first) return 0;
      return (deck.clientWidth - first.getBoundingClientRect().width) / 2;
    }
    function maxScrollLeft() {
      return Math.max(0, deck.scrollWidth - deck.clientWidth);
    }
    function activeIndex() {
      const idx = Math.round((deck.scrollLeft + centerOffset()) / cardStep());
      return Math.max(0, Math.min(count - 1, idx));
    }
    function scrollToCard(i) {
      const idx = Math.max(0, Math.min(count - 1, i));
      const target = idx * cardStep() - centerOffset();
      deck.scrollTo({ left: Math.max(0, Math.min(maxScrollLeft(), target)), behavior: "smooth" });
    }
    function syncDots() {
      const a = activeIndex();
      dotEls.forEach((d, i) => d.setAttribute("aria-current", i === a ? "true" : "false"));
      prev.disabled = a <= 0;
      next.disabled = a >= count - 1;
    }

    prev.addEventListener("click", () => scrollToCard(activeIndex() - 1));
    next.addEventListener("click", () => scrollToCard(activeIndex() + 1));

    let raf;
    deck.addEventListener("scroll", () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(syncDots);
    });

    nav.append(prev, dots, next);
    requestAnimationFrame(syncDots);
    return nav;
  }

  // Line-art icons for the tip deck, one per tip, drawn at a single stroke
  // weight so they sit together as a set.
  const tipIcons = {
    bulb: `<path d="M12 3.2a5.6 5.6 0 0 0-3.3 10.1c.5.4.8.9.9 1.5l.2 1h4.4l.2-1c.1-.6.4-1.1.9-1.5A5.6 5.6 0 0 0 12 3.2Z"/><path d="M12 7.2 12.8 9.4 15 10.2 12.8 11 12 13.2 11.2 11 9 10.2 11.2 9.4Z"/><path d="M9.6 18.2h4.8"/><path d="M10.4 20.6h3.2"/>`,
    flag: `<path d="M2.5 20h19"/><path d="m2.5 20 5.5-8.5 3 4 2.5-3.5L21 20"/><path d="M13.5 12V3.5"/><path d="M13.5 4h4.2l-1.4 1.9L17.7 7.8h-4.2"/>`,
    hands: `<path d="M2.5 10.8 6.6 6.7a2 2 0 0 1 2.8 0L12 9.3l2.6-2.6a2 2 0 0 1 2.8 0l4.1 4.1"/><path d="m8 12.2 3 3a1.6 1.6 0 0 0 2.3 0l.4-.4.9.9a1.5 1.5 0 0 0 2.1-2.1l-.9-.9"/><path d="m2.5 10.8 3 3"/><path d="m21.5 10.8-3 3"/>`,
    glass: `<circle cx="10.4" cy="10.4" r="6.1"/><path d="m14.9 14.9 5.6 5.6"/>`,
    chats: `<path d="M3.6 5.3a1.8 1.8 0 0 1 1.8-1.8h6.9a1.8 1.8 0 0 1 1.8 1.8v4a1.8 1.8 0 0 1-1.8 1.8H8l-3.3 2.4a.4.4 0 0 1-.6-.3v-2.3a1.8 1.8 0 0 1-.5-1.3Z"/><path d="M10.6 13.4v1.3a1.8 1.8 0 0 0 1.8 1.8h3.5l3.3 2.4a.4.4 0 0 0 .6-.3v-2.3a1.8 1.8 0 0 0 .6-1.3v-3.4a1.8 1.8 0 0 0-1.8-1.8h-3.2"/>`,
    checks: `<rect x="3" y="3" width="5.4" height="5.4" rx="1.3"/><path d="m4.4 5.6 1.3 1.3 2.5-2.7"/><path d="M11.5 5.7H21"/><rect x="3" y="9.3" width="5.4" height="5.4" rx="1.3"/><path d="M11.5 12H21"/><rect x="3" y="15.6" width="5.4" height="5.4" rx="1.3"/><path d="M11.5 18.3H21"/>`,
  };

  // Swipeable deck of prompting tips, laid out the way the carousel they came
  // from does: a badge and icon up top, the tip and its one line, then the
  // example prompt sitting in a bubble on a tinted panel. Each card carries
  // its own tint as --tint. Nav comes from the shared buildDeckNav helper
  // rather than another hand-rolled copy.
  function buildTipDeck(cfg) {
    const cards = Array.isArray(cfg && cfg.cards) ? cfg.cards : [];

    const wrap = document.createElement("div");
    wrap.className = "tipdeck";

    const deck = document.createElement("div");
    deck.className = "tipdeck-deck";

    cards.forEach((card, idx) => {
      const c = document.createElement("article");
      c.className = "tipdeck-card";
      if (card.tint) c.style.setProperty("--tint", card.tint);

      const head = document.createElement("div");
      head.className = "tipdeck-head";

      const badge = document.createElement("span");
      badge.className = "tipdeck-badge";
      badge.textContent = card.badge || "Tip " + (idx + 1);
      head.appendChild(badge);

      const art = tipIcons[card.icon];
      if (art) {
        const icon = document.createElement("span");
        icon.className = "tipdeck-icon";
        icon.setAttribute("aria-hidden", "true");
        icon.innerHTML =
          `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${art}</svg>`;
        head.appendChild(icon);
      }

      const title = document.createElement("h3");
      title.className = "tipdeck-title";
      title.textContent = card.title || "";

      const line = document.createElement("p");
      line.className = "tipdeck-line";
      line.textContent = card.line || "";

      c.append(head, title, line);

      const panel = document.createElement("div");
      panel.className = "tipdeck-panel";

      const bubble = document.createElement("div");
      bubble.className = "tipdeck-bubble";

      const text = document.createElement("p");
      text.className = "tipdeck-prompt";
      text.textContent = card.prompt || "";
      bubble.appendChild(text);

      if (card.prompt) {
        const btn = document.createElement("button");
        btn.className = "copy-btn tipdeck-copy";
        btn.type = "button";
        btn.setAttribute(
          "aria-label",
          "Copy the example for " + (card.title || "this tip")
        );
        btn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
        btn.addEventListener("click", () => copyText(card.prompt, btn));
        bubble.appendChild(btn);
      }

      panel.appendChild(bubble);

      // Tip 5 carries a follow-on line under its bubble on the slide.
      if (card.note) {
        const note = document.createElement("p");
        note.className = "tipdeck-note";
        note.textContent = card.note;
        panel.appendChild(note);
      }

      c.appendChild(panel);
      deck.appendChild(c);
    });

    wrap.appendChild(deck);
    wrap.appendChild(buildDeckNav(deck, ".tipdeck-card", cards.length, "tip"));
    return wrap;
  }

  // UI style library — swipe through design directions, each showing the
  // same mock component rendered in that style (sandboxed iframe, same
  // isolation trick the stickers use) above the prompt that produces it.
  // The prompt takes a {subject} the way poster prompts do, so it drops
  // straight into a real brief instead of needing an edit first.
  function buildUIStyleLibrary(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "uistyle-library";

    const styles = Array.isArray(cfg.styles) ? cfg.styles : [];
    const reset = cfg.previewReset || "";

    const deck = document.createElement("div");
    deck.className = "persona-deck uistyle-deck";

    styles.forEach((style) => {
      const card = document.createElement("article");
      card.className = "uistyle-card";

      const name = document.createElement("h3");
      name.className = "persona-name";
      name.textContent = style.label || "";
      card.appendChild(name);

      if (style.category) {
        const category = document.createElement("p");
        category.className = "poster-category";
        category.textContent = style.category;
        card.appendChild(category);
      }

      if (style.preview) {
        const previewWrap = document.createElement("div");
        previewWrap.className = "uistyle-preview";
        const iframe = document.createElement("iframe");
        iframe.className = "uistyle-preview-frame";
        iframe.setAttribute("sandbox", "");
        iframe.setAttribute("loading", "lazy");
        iframe.setAttribute("title", (style.label || "Style") + " preview");
        iframe.srcdoc = wrapStickerDoc(reset, style.preview);
        previewWrap.appendChild(iframe);
        card.appendChild(previewWrap);
      }

      if (style.bestFor) {
        const bestFor = document.createElement("p");
        bestFor.className = "persona-tag";
        bestFor.textContent = style.bestFor;
        card.appendChild(bestFor);
      }

      // The decomposed spec — what actually makes the look, named so you
      // can lift one row into a prompt without taking the whole style.
      if (Array.isArray(style.elements) && style.elements.length) {
        const specs = document.createElement("dl");
        specs.className = "uistyle-specs";
        style.elements.forEach((row) => {
          const dt = document.createElement("dt");
          dt.textContent = row.name;
          const dd = document.createElement("dd");
          dd.textContent = row.value;
          specs.append(dt, dd);
        });
        card.appendChild(specs);
      }

      const inputGroup = document.createElement("div");
      inputGroup.className = "builder-control";
      const inputLabel = document.createElement("span");
      inputLabel.className = "builder-label";
      inputLabel.textContent = "What are you building?";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "builder-input";
      input.placeholder = style.fallback || "";
      inputGroup.append(inputLabel, input);
      card.appendChild(inputGroup);

      const output = document.createElement("p");
      output.className = "item-text";
      const outBox = document.createElement("div");
      outBox.className = "item builder-output";
      const copyBtn = document.createElement("button");
      copyBtn.className = "copy-btn";
      copyBtn.type = "button";
      copyBtn.setAttribute("aria-label", "Copy prompt for " + (style.label || "style"));
      copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;

      function assemble() {
        const subject = input.value.trim() || style.fallback || "";
        return String(style.template || "").replace(/\{subject\}/g, subject);
      }
      function update() {
        output.textContent = assemble();
      }
      input.addEventListener("input", update);
      copyBtn.addEventListener("click", () => copyText(assemble(), copyBtn));

      outBox.append(output, copyBtn);
      card.appendChild(outBox);

      if (style.tip) {
        const tip = document.createElement("p");
        tip.className = "skill-note";
        tip.textContent = style.tip;
        card.appendChild(tip);
      }

      update();
      deck.appendChild(card);
    });

    wrap.appendChild(deck);
    wrap.appendChild(buildDeckNav(deck, ".uistyle-card", styles.length, "style"));

    return wrap;
  }

  // Sketch library — swipe through illustration styles, each card carrying a
  // reference crop plus its own full builder. Unlike the poster deck (one
  // subject box per card), the whole control set lives inside the card, so
  // buildBuilder is embedded wholesale rather than reimplemented; per-card
  // state then survives swiping away and back for free.
  function buildSketchLibrary(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "sketch-library";

    const styles = Array.isArray(cfg.styles) ? cfg.styles : [];

    const deck = document.createElement("div");
    deck.className = "persona-deck sketch-deck";

    styles.forEach((style) => {
      const card = document.createElement("article");
      card.className = "sketch-card";

      const name = document.createElement("h3");
      name.className = "persona-name";
      name.textContent = style.label || "";
      card.appendChild(name);

      if (style.category) {
        const category = document.createElement("p");
        category.className = "poster-category";
        category.textContent = style.category;
        card.appendChild(category);
      }

      if (style.image) {
        const imgWrap = document.createElement("div");
        imgWrap.className = "poster-image-wrap";
        const img = document.createElement("img");
        img.className = "poster-image";
        img.src = style.image;
        img.loading = "lazy";
        img.alt = style.label ? style.label + " reference" : "Style reference";
        imgWrap.appendChild(img);
        card.appendChild(imgWrap);
      }

      if (style.bestFor) {
        const bestFor = document.createElement("p");
        bestFor.className = "persona-tag";
        bestFor.textContent = style.bestFor;
        card.appendChild(bestFor);
      }

      if (style.builder) card.appendChild(buildBuilder(style.builder));

      if (style.tip) {
        const tip = document.createElement("p");
        tip.className = "skill-note";
        tip.textContent = style.tip;
        card.appendChild(tip);
      }

      deck.appendChild(card);
    });

    wrap.appendChild(deck);
    wrap.appendChild(buildDeckNav(deck, ".sketch-card", styles.length, "style"));

    return wrap;
  }

  // --- Style swatches -------------------------------------------------
  // 50 styles need 50 previews, and the source article's artwork can't be
  // republished — so each style declares a palette plus one of these motifs
  // and the tile is composed from CSS gradients. Twelve generators across
  // fifty palettes gives every style a distinct, instantly-loading preview
  // with no image assets. These read as palette-and-texture swatches, not
  // as finished artwork, which is what the copy beside them says.
  function hexA(hex, alpha) {
    const h = String(hex).replace("#", "");
    const n = parseInt(h.length === 3 ? h.replace(/./g, (c) => c + c) : h, 16);
    return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
  }

  // Each generator returns { image, size? } and is handed the style's
  // palette as [ground, primary, secondary, accent]; accent falls back to
  // primary so a 3-colour palette is legal.
  const STYLE_MOTIFS = {
    flat: (p) => ({
      image: `linear-gradient(148deg, ${p[1]} 0%, ${p[2]} 58%, ${p[3]} 100%)`,
    }),
    grid: (p) => ({
      image:
        `radial-gradient(circle at 50% 62%, ${p[3]} 0 14%, transparent 14.5%),` +
        `repeating-linear-gradient(90deg, ${hexA(p[1], 0.55)} 0 1px, transparent 1px 14px),` +
        `repeating-linear-gradient(0deg, ${hexA(p[1], 0.45)} 0 1px, transparent 1px 18px),` +
        `linear-gradient(180deg, ${p[2]} 0%, ${p[0]} 70%)`,
    }),
    dots: (p) => ({
      image:
        `radial-gradient(${p[1]} 26%, transparent 27%),` +
        `radial-gradient(${p[3]} 22%, transparent 23%),` +
        `linear-gradient(160deg, ${p[2]}, ${p[0]})`,
      size: "18px 18px, 18px 18px, cover",
      position: "0 0, 9px 9px, 0 0",
    }),
    arcs: (p) => ({
      image:
        `radial-gradient(circle at 0% 100%, transparent 30%, ${p[1]} 31% 46%, transparent 47%),` +
        `radial-gradient(circle at 100% 0%, transparent 24%, ${p[3]} 25% 40%, transparent 41%),` +
        `radial-gradient(circle at 100% 100%, ${p[2]} 0 28%, transparent 29%),` +
        `linear-gradient(140deg, ${p[0]}, ${p[2]})`,
    }),
    stripes: (p) => ({
      image:
        `repeating-linear-gradient(48deg, ${p[1]} 0 11px, ${p[0]} 11px 22px, ${p[3]} 22px 27px, ${p[0]} 27px 38px)`,
    }),
    blobs: (p) => ({
      image:
        `radial-gradient(ellipse 62% 48% at 22% 26%, ${hexA(p[1], 0.95)}, transparent 70%),` +
        `radial-gradient(ellipse 58% 52% at 82% 34%, ${hexA(p[3], 0.9)}, transparent 72%),` +
        `radial-gradient(ellipse 78% 56% at 50% 96%, ${hexA(p[2], 0.95)}, transparent 74%),` +
        `linear-gradient(180deg, ${p[0]}, ${p[2]})`,
    }),
    rays: (p) => ({
      image:
        `conic-gradient(from 12deg at 50% 58%, ${p[1]} 0 8deg, transparent 8deg 30deg, ${p[3]} 30deg 38deg, transparent 38deg 60deg),` +
        `radial-gradient(circle at 50% 58%, ${p[3]} 0 12%, transparent 13%),` +
        `linear-gradient(180deg, ${p[2]}, ${p[0]})`,
    }),
    glass: (p) => ({
      image:
        `linear-gradient(122deg, ${hexA("#ffffff", 0.5)} 0 26%, transparent 26.5% 44%, ${hexA("#ffffff", 0.28)} 44.5% 62%, transparent 63%),` +
        `radial-gradient(ellipse 60% 60% at 26% 22%, ${p[1]}, transparent 68%),` +
        `radial-gradient(ellipse 62% 62% at 78% 76%, ${p[3]}, transparent 70%),` +
        `linear-gradient(150deg, ${p[2]}, ${p[0]})`,
    }),
    mosaic: (p) => ({
      image:
        `linear-gradient(45deg, ${p[1]} 25%, transparent 25% 75%, ${p[1]} 75%),` +
        `linear-gradient(45deg, ${p[3]} 25%, transparent 25% 75%, ${p[3]} 75%),` +
        `linear-gradient(160deg, ${p[2]}, ${p[0]})`,
      size: "16px 16px, 16px 16px, cover",
      position: "0 0, 8px 8px, 0 0",
    }),
    grain: (p) => ({
      image:
        `repeating-linear-gradient(101deg, ${hexA(p[1], 0.5)} 0 1px, transparent 1px 4px),` +
        `repeating-linear-gradient(7deg, ${hexA(p[3], 0.42)} 0 1px, transparent 1px 3px),` +
        `linear-gradient(155deg, ${p[2]}, ${p[0]})`,
    }),
    ornate: (p) => ({
      image:
        `radial-gradient(circle at 50% 0%, transparent 44%, ${p[3]} 45% 50%, transparent 51%),` +
        `radial-gradient(circle at 0% 50%, transparent 44%, ${p[1]} 45% 50%, transparent 51%),` +
        `radial-gradient(circle at 100% 50%, transparent 44%, ${p[1]} 45% 50%, transparent 51%),` +
        `linear-gradient(150deg, ${p[0]}, ${p[2]})`,
      size: "26px 26px, 26px 26px, 26px 26px, cover",
    }),
    chiaroscuro: (p) => ({
      image:
        `radial-gradient(ellipse 46% 40% at 38% 28%, ${p[3]} 0%, ${hexA(p[1], 0.75)} 34%, transparent 68%),` +
        `radial-gradient(ellipse 90% 80% at 38% 28%, ${p[2]} 0%, transparent 76%),` +
        `linear-gradient(150deg, ${p[0]}, #000)`,
    }),
  };

  function applySwatch(el, style) {
    const p = Array.isArray(style.palette) ? style.palette.slice() : [];
    while (p.length < 4) p.push(p[p.length - 1] || "#888888");
    const gen = STYLE_MOTIFS[style.motif] || STYLE_MOTIFS.flat;
    const spec = gen(p);
    el.style.backgroundColor = p[0];
    el.style.backgroundImage = spec.image;
    if (spec.size) el.style.backgroundSize = spec.size;
    if (spec.position) el.style.backgroundPosition = spec.position;
  }

  // Prefers a real preview image when the style has one; falls back to the
  // generated CSS tile otherwise (and if the image 404s, since a partial
  // asset batch should never leave a style rendering blank). Used both to
  // build a fresh swatch element and to re-target an existing one (the
  // trigger and detail-panel swatches persist across selections, so their
  // content has to be swappable in place, not just built once).
  function setSwatchContent(el, style) {
    el.innerHTML = "";
    el.style.backgroundImage = "";
    if (style.image) {
      const img = document.createElement("img");
      img.className = "style-swatch-img";
      img.src = style.image;
      img.loading = "lazy";
      img.alt = "";
      img.addEventListener("error", () => {
        img.remove();
        applySwatch(el, style);
      });
      el.appendChild(img);
    } else {
      applySwatch(el, style);
    }
  }

  function styleSwatch(style, cls) {
    const el = document.createElement("span");
    el.className = "style-swatch" + (cls ? " " + cls : "");
    el.setAttribute("aria-hidden", "true");
    setSwatchContent(el, style);
    return el;
  }

  // --- 50 design styles picker ----------------------------------------
  // A searchable listbox rather than buildBuilder's pills: fifty options as
  // pills would be unusable. Everything else borrows the builder's class
  // vocabulary so it reads as the same family of control.
  function buildStylePicker(cfg) {
    const styles = Array.isArray(cfg.styles) ? cfg.styles : [];
    const outputTypes = Array.isArray(cfg.outputTypes) ? cfg.outputTypes : [];
    if (!styles.length) return document.createElement("div");

    const wrap = document.createElement("div");
    wrap.className = "style-picker";

    let selIdx = 0;
    let outIdx = 0;
    let sourceIdx = 0; // 0 = describe, 1 = uploaded image
    let open = false;

    // ---- trigger ----
    const field = document.createElement("div");
    field.className = "builder-control";
    const fieldLabel = document.createElement("span");
    fieldLabel.className = "builder-label";
    fieldLabel.textContent = "Design style";

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "style-trigger";
    trigger.setAttribute("aria-haspopup", "listbox");
    trigger.setAttribute("aria-expanded", "false");

    const trigSwatch = styleSwatch(styles[0]);
    const trigText = document.createElement("span");
    trigText.className = "style-trigger-text";
    const trigName = document.createElement("span");
    trigName.className = "style-trigger-name";
    const trigCat = document.createElement("span");
    trigCat.className = "style-trigger-cat";
    trigText.append(trigName, trigCat);
    const chev = document.createElement("span");
    chev.className = "style-chevron";
    chev.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>`;
    trigger.append(trigSwatch, trigText, chev);

    // ---- popup ----
    const popup = document.createElement("div");
    popup.className = "style-popup";
    popup.hidden = true;

    const search = document.createElement("input");
    search.type = "text";
    search.className = "builder-input style-search";
    search.placeholder = "Search " + styles.length + " styles…";
    search.setAttribute("aria-label", "Search design styles");

    const list = document.createElement("div");
    list.className = "style-list";
    list.setAttribute("role", "listbox");
    list.setAttribute("aria-label", "Design styles");

    const empty = document.createElement("p");
    empty.className = "style-empty";
    empty.textContent = "No styles match that search.";
    empty.hidden = true;

    // Options are built once and shown/hidden on filter, so the swatches
    // aren't recomposed on every keystroke.
    const optionEls = [];
    const groupEls = [];
    let currentCat = null;
    styles.forEach((s, i) => {
      if (s.category !== currentCat) {
        currentCat = s.category;
        const g = document.createElement("p");
        g.className = "style-group";
        g.textContent = s.category;
        list.appendChild(g);
        groupEls.push({ el: g, cat: s.category });
      }
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "style-option";
      opt.setAttribute("role", "option");
      opt.setAttribute("aria-selected", i === 0 ? "true" : "false");
      opt.dataset.index = String(i);

      const t = document.createElement("span");
      t.className = "style-option-text";
      const n = document.createElement("span");
      n.className = "style-option-name";
      n.textContent = s.name;
      const d = document.createElement("span");
      d.className = "style-option-desc";
      d.textContent = s.desc || "";
      t.append(n, d);

      opt.append(styleSwatch(s), t);
      opt.addEventListener("click", () => {
        select(i);
        closePopup(true);
      });
      list.appendChild(opt);
      optionEls.push({ el: opt, style: s, cat: s.category });
    });

    popup.append(search, list, empty);
    field.append(fieldLabel, trigger, popup);

    // ---- detail panel ----
    const detail = document.createElement("div");
    detail.className = "style-detail";
    const detailSwatch = document.createElement("span");
    detailSwatch.className = "style-swatch style-swatch--lg";
    detailSwatch.setAttribute("aria-hidden", "true");
    const detailDesc = document.createElement("p");
    detailDesc.className = "style-detail-desc";
    const detailEls = document.createElement("p");
    detailEls.className = "style-detail-elements";
    detail.append(detailSwatch, detailDesc, detailEls);

    // ---- source fork (mirrors the Doodle Icon Sheet's describe/upload) ----
    const srcGroup = document.createElement("div");
    srcGroup.className = "builder-control";
    const srcLabel = document.createElement("span");
    srcLabel.className = "builder-label";
    srcLabel.textContent = "Source";
    const srcChoices = document.createElement("div");
    srcChoices.className = "builder-choices";
    const SOURCES = ["Describe an object", "From my uploaded image"];
    const srcBtns = SOURCES.map((label, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.textContent = label;
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", () => {
        sourceIdx = i;
        srcBtns.forEach((o, j) => o.setAttribute("aria-pressed", j === i ? "true" : "false"));
        objGroup.hidden = i !== 0;
        update();
      });
      srcChoices.appendChild(b);
      return b;
    });
    srcGroup.append(srcLabel, srcChoices);

    const objGroup = document.createElement("div");
    objGroup.className = "builder-control";
    const objLabel = document.createElement("span");
    objLabel.className = "builder-label";
    objLabel.textContent = "Object to render";
    const objInput = document.createElement("input");
    objInput.type = "text";
    objInput.className = "builder-input";
    objInput.placeholder = cfg.placeholder || "e.g. a coffee cup, a running shoe, a landing page hero";
    objInput.addEventListener("input", update);
    objGroup.append(objLabel, objInput);

    // ---- output type ----
    const outGroup = document.createElement("div");
    outGroup.className = "builder-control";
    const outLabel = document.createElement("span");
    outLabel.className = "builder-label";
    outLabel.textContent = "What are you making?";
    const outChoices = document.createElement("div");
    outChoices.className = "builder-choices";
    const outBtns = outputTypes.map((o, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "choice-btn";
      b.textContent = o.label;
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.addEventListener("click", () => {
        outIdx = i;
        outBtns.forEach((x, j) => x.setAttribute("aria-pressed", j === i ? "true" : "false"));
        update();
      });
      outChoices.appendChild(b);
      return b;
    });
    outGroup.append(outLabel, outChoices);

    // ---- output ----
    const outBox = document.createElement("div");
    outBox.className = "item builder-output";
    const outText = document.createElement("p");
    outText.className = "item-text";
    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy style prompt");
    copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    copyBtn.addEventListener("click", () => copyText(assemble(), copyBtn));
    outBox.append(outText, copyBtn);

    function assemble() {
      const s = styles[selIdx];
      const out = outputTypes[outIdx] || { value: "An image" };
      const subject =
        sourceIdx === 1
          ? "the subject of the uploaded image"
          : objInput.value.trim() || "[describe your object]";
      let text = `${out.value} of ${subject}. STYLE: ${s.name} — ${s.directive}`;
      if (sourceIdx === 1) {
        text +=
          " Keep the subject, proportions and composition of the uploaded image; restyle it completely in this style rather than redrawing it from scratch.";
      }
      return text;
    }

    function update() {
      outText.textContent = assemble();
    }

    function select(i) {
      selIdx = i;
      const s = styles[i];
      setSwatchContent(trigSwatch, s);
      setSwatchContent(detailSwatch, s);
      trigName.textContent = s.name;
      trigCat.textContent = s.category || "";
      detailDesc.textContent = s.desc || "";
      detailEls.textContent = s.elements ? "Core elements — " + s.elements : "";
      optionEls.forEach((o, j) => o.el.setAttribute("aria-selected", j === i ? "true" : "false"));
      update();
    }

    function applyFilter() {
      const q = search.value.trim().toLowerCase();
      let shown = 0;
      const catHas = {};
      optionEls.forEach((o) => {
        const hit =
          !q ||
          o.style.name.toLowerCase().indexOf(q) > -1 ||
          String(o.style.category || "").toLowerCase().indexOf(q) > -1 ||
          String(o.style.desc || "").toLowerCase().indexOf(q) > -1;
        o.el.hidden = !hit;
        if (hit) {
          shown++;
          catHas[o.cat] = true;
        }
      });
      groupEls.forEach((g) => (g.el.hidden = !catHas[g.cat]));
      empty.hidden = shown > 0;
    }

    function visibleOptions() {
      return optionEls.filter((o) => !o.el.hidden).map((o) => o.el);
    }

    function openPopup() {
      open = true;
      popup.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      search.value = "";
      applyFilter();
      search.focus();
    }
    function closePopup(focusTrigger) {
      open = false;
      popup.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      if (focusTrigger) trigger.focus();
    }

    trigger.addEventListener("click", () => (open ? closePopup(false) : openPopup()));
    search.addEventListener("input", applyFilter);

    // Keyboard: Escape closes, Down enters the list, Enter picks the first
    // match so searching then pressing Enter selects without reaching.
    search.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closePopup(true);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        const v = visibleOptions();
        if (v.length) v[0].focus();
      } else if (e.key === "Enter") {
        e.preventDefault();
        const v = visibleOptions();
        if (v.length) {
          select(Number(v[0].dataset.index));
          closePopup(true);
        }
      }
    });

    list.addEventListener("keydown", (e) => {
      const v = visibleOptions();
      const at = v.indexOf(document.activeElement);
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (at > -1 && at < v.length - 1) v[at + 1].focus();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (at > 0) v[at - 1].focus();
        else search.focus();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closePopup(true);
      }
    });

    document.addEventListener("click", (e) => {
      if (open && !field.contains(e.target)) closePopup(false);
    });

    wrap.append(field, detail, srcGroup, objGroup, outGroup, outBox);

    select(0);
    return wrap;
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    }[c]));
  }

  function wrapStickerDoc(sharedStyle, bodyHtml) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${sharedStyle}</style></head><body>${bodyHtml}</body></html>`;
  }

  // Rasterizes the sticker's own element (not the .stage preview canvas)
  // into a transparent PNG blob, read fresh from the iframe each call since
  // its srcdoc gets rebuilt on every keystroke. Requires the iframe's
  // sandbox to include "allow-same-origin" so contentDocument is reachable.
  function exportStickerBlob(iframe) {
    const node = iframe.contentDocument && iframe.contentDocument.querySelector(".sticker-capture");
    if (!node || !window.htmlToImage) return Promise.reject(new Error("Sticker preview not ready"));
    return window.htmlToImage.toBlob(node, { pixelRatio: 3, backgroundColor: undefined, cacheBust: true });
  }

  // Same rasterisation for a node living in this document (the font
  // library's sticker), where there's no iframe to reach into. The webfont
  // has to be inlined explicitly: without fontEmbedCSS the capture can
  // silently fall back to a system face and hand back a plausible-looking
  // PNG in the wrong font. getFontEmbedCSS walks every stylesheet, so it's
  // computed once and reused rather than on every export.
  // Swaps a copy-btn's label while an export is in flight and blocks a
  // second click; flashCopied restores the real label afterwards.
  function setBusy(btn, busy) {
    const label = btn.querySelector(".copy-label");
    btn.disabled = busy;
    if (!label) return;
    if (busy) label.textContent = "Preparing\u2026";
    else label.textContent = btn.dataset.copyLabel || "Copy";
  }

  // Relative luminance of a #rrggbb colour, used to decide whether a
  // sticker needs a dark or a light backdrop behind it.
  function isLight(hex) {
    const m = /^#?([0-9a-f]{6})$/i.exec(String(hex || ""));
    if (!m) return false;
    const n = parseInt(m[1], 16);
    const r = (n >> 16) & 255;
    const g = (n >> 8) & 255;
    const b = n & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
  }

  let fontEmbedCSSPromise = null;
  function exportNodeBlob(node) {
    if (!node || !window.htmlToImage) return Promise.reject(new Error("Sticker not ready"));
    if (!fontEmbedCSSPromise) {
      fontEmbedCSSPromise = window.htmlToImage
        .getFontEmbedCSS(node)
        .catch(() => "");
    }
    return fontEmbedCSSPromise.then((fontEmbedCSS) =>
      window.htmlToImage.toBlob(node, {
        pixelRatio: 3,
        backgroundColor: undefined,
        cacheBust: true,
        fontEmbedCSS: fontEmbedCSS || undefined,
      })
    );
  }

  // Instagram Story sticker mockups: fill in per-sticker fields (or leave
  // blank), see a live iframe-isolated preview update instantly, and get a
  // natural-language "overlay this onto my photo" prompt for an AI image
  // tool. Each sticker owns its own buildHtml/buildPrompt in the data.
  function buildStickerLibrary(cfg) {
    const wrap = document.createElement("div");
    wrap.className = "sticker-library";
    const stickers = Array.isArray(cfg.stickers) ? cfg.stickers : [];
    stickers.forEach((sticker) => wrap.appendChild(buildStickerCard(sticker, cfg.sharedStyle)));
    return wrap;
  }

  function buildStickerCard(sticker, sharedStyle) {
    const card = document.createElement("div");
    card.className = "sticker-card";

    const label = document.createElement("h3");
    label.className = "fl-label";
    label.textContent = sticker.label || "";
    card.appendChild(label);

    const fields = Array.isArray(sticker.fields) ? sticker.fields : [];
    const fieldEls = {};
    const choiceState = {};
    const choiceEls = {}; // rowChoice key -> its .builder-choices holder
    // Rows ticked off in the preview, by position. Only stickers that
    // declare `tickableList` use this; see the iframe load handler below.
    const ticked = new Set();
    let refocusRow = -1; // row to re-focus after a keyboard tick reloads the frame
    let tickViaKeyboard = false; // was the pending toggle a keypress, not a tap?

    const fieldsWrap = document.createElement("div");
    fieldsWrap.className = "builder sticker-fields";

    // Kept verbatim (no trim/split-filter) so typed blank lines and
    // leading/trailing spaces survive — that's how a sticker's rendered
    // panel height can be padded out with plain whitespace. Only
    // `resolved()`'s emptiness check decides fallback to the field's
    // default; the stored value itself is never altered.
    function readRaw() {
      const raw = {};
      fields.forEach((f) => {
        if (f.type === "choice" || f.type === "rowChoice") {
          raw[f.key] = choiceState[f.key];
          return;
        }
        const v = fieldEls[f.key].value;
        raw[f.key] = f.type === "list" ? v.split("\n") : v;
      });
      return raw;
    }

    function resolved(raw) {
      const out = {};
      fields.forEach((f) => {
        if (f.type === "choice" || f.type === "rowChoice") {
          out[f.key] = raw[f.key];
          return;
        }
        const v = raw[f.key];
        // Only a field with literally nothing typed falls back to its
        // default — pure whitespace/blank lines count as real content
        // (that's how "just blank lines, no text" pads a panel's height),
        // so this checks length/shape, not .trim().
        const empty = Array.isArray(v) ? v.length === 1 && v[0] === "" : v.length === 0;
        out[f.key] = empty ? f.default : v;
      });
      return out;
    }

    // A `rowChoice` field is a pill picker whose options come from another
    // field's list, so they have to be re-derived whenever that list is
    // edited — same shape as buildBuilder's refreshVisibility(), which
    // re-derives a control from another control's value on every update.
    // Pills are labelled with each row's own text; separator and blank
    // rows aren't offered (you'd never select those), and a leading "None"
    // pill clears the selection. Rebuilding only touches the DOM and never
    // dispatches input events, so this can't loop back into update().
    function selectableRows(f, raw) {
      const src = Array.isArray(raw[f.from]) ? raw[f.from] : [];
      const out = [];
      src.forEach((label, i) => {
        const t = String(label).trim();
        if (t === "" || t === "---") return;
        out.push({ index: i, label: t });
      });
      return out;
    }

    function refreshRowChoices(raw) {
      fields.forEach((f) => {
        if (f.type !== "rowChoice") return;
        const rows = selectableRows(f, raw);
        // The selection is positional, so it survives renaming a row —
        // the common case, since you're typing your own labels. It clears
        // only when that position stops being selectable at all (the list
        // got shorter, or that line became a divider or blank).
        if (!rows.some((r) => r.index === choiceState[f.key])) choiceState[f.key] = null;

        const holder = choiceEls[f.key];
        holder.innerHTML = "";
        const opts = [{ index: null, label: "None" }].concat(rows);
        opts.forEach((o) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          btn.textContent = o.label.length > 18 ? o.label.slice(0, 17) + "…" : o.label;
          btn.setAttribute("aria-pressed", o.index === choiceState[f.key] ? "true" : "false");
          btn.addEventListener("click", () => {
            choiceState[f.key] = o.index;
            update();
          });
          holder.appendChild(btn);
        });
      });
    }

    let currentDoc = "";
    function update() {
      const raw = readRaw();
      const res = resolved(raw);
      // Derive the pills from the RESOLVED rows — an untouched field holds
      // its default as a placeholder, not a value, so `raw` would be blank
      // and offer no rows to pick. Clamping happens here, before render, so
      // the preview never draws a selection that just went stale.
      refreshRowChoices(res);
      fields.forEach((f) => {
        if (f.type !== "rowChoice") return;
        raw[f.key] = choiceState[f.key];
        res[f.key] = choiceState[f.key];
      });
      // Ticks are positional, like rowChoice's selection: one survives
      // renaming a row (the common case, since you type your own labels)
      // and clears only when that position stops existing or goes blank.
      // Clamped here, before render, so the preview never draws a stale one.
      if (sticker.tickableList) {
        const rows = res[sticker.tickableList];
        const list = Array.isArray(rows) ? rows : [];
        Array.from(ticked).forEach((i) => {
          if (i >= list.length || String(list[i]) === "") ticked.delete(i);
        });
      }
      currentDoc = wrapStickerDoc(sharedStyle, sticker.buildHtml(res, escapeHtml, ticked));
      iframe.srcdoc = currentDoc;
      output.textContent = sticker.buildPrompt(raw, ticked);
    }

    fields.forEach((f) => {
      const group = document.createElement("div");
      group.className = "builder-control";
      const lab = document.createElement("span");
      lab.className = "builder-label";
      const isPicker = f.type === "choice" || f.type === "rowChoice";
      // Text fields say so when blank means "the AI picks". A field whose
      // blank means something else (fall back to a preset, say) sets its own
      // labelNote — "" for none.
      const labelNote =
        f.labelNote !== undefined ? f.labelNote : " (optional — leave blank to let the AI choose)";
      lab.textContent = isPicker ? f.label : f.label + labelNote;
      group.appendChild(lab);

      if (f.type === "rowChoice") {
        choiceState[f.key] = f.default == null ? null : f.default;
        const choices = document.createElement("div");
        choices.className = "builder-choices";
        choiceEls[f.key] = choices; // pills are filled in by refreshRowChoices
        group.appendChild(choices);
        fieldsWrap.appendChild(group);
        return;
      }

      if (f.type === "choice") {
        choiceState[f.key] = f.default || (f.choices[0] && f.choices[0].value);
        const choices = document.createElement("div");
        choices.className = "builder-choices";
        (f.choices || []).forEach((c) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "choice-btn";
          // Same optional `swatch: "#hex"` preview buildBuilder's pills
          // support — label goes in its own span so setting textContent
          // can't wipe the swatch back out.
          if (c.swatch) {
            btn.classList.add("choice-btn--swatch");
            const sw = document.createElement("span");
            sw.className = "choice-swatch";
            sw.style.background = c.swatch;
            btn.appendChild(sw);
          }
          const lab = document.createElement("span");
          lab.textContent = c.label;
          btn.appendChild(lab);
          btn.setAttribute("aria-pressed", c.value === choiceState[f.key] ? "true" : "false");
          btn.addEventListener("click", () => {
            choiceState[f.key] = c.value;
            choices.querySelectorAll(".choice-btn").forEach((b) => b.setAttribute("aria-pressed", "false"));
            btn.setAttribute("aria-pressed", "true");
            update();
          });
          choices.appendChild(btn);
        });
        group.appendChild(choices);
        fieldsWrap.appendChild(group);
        return;
      }

      let el;
      if (f.type === "text") {
        el = document.createElement("input");
        el.type = "text";
        el.className = "builder-input";
      } else {
        el = document.createElement("textarea");
        el.className = "builder-input builder-textarea";
        el.rows = f.type === "list" ? Math.max(2, (f.default || []).length) : 3;
      }
      el.placeholder = Array.isArray(f.default) ? f.default.join("\n") : f.default || "";
      el.addEventListener("input", update);
      fieldEls[f.key] = el;
      group.appendChild(el);
      fieldsWrap.appendChild(group);
    });
    card.appendChild(fieldsWrap);

    // Nothing else on the card says the preview itself is interactive, so
    // say it — but only while there's actually something tickable in there.
    // No `display` rule on this element: an author one would beat the UA
    // [hidden] rule and it would never hide.
    const tickHint = document.createElement("p");
    tickHint.className = "skill-note";
    tickHint.textContent = "Tap a line in the preview to tick it off.";
    tickHint.hidden = true;
    card.appendChild(tickHint);

    const previewWrap = document.createElement("div");
    previewWrap.className = "sticker-preview";
    const tickLayer = document.createElement("div");
    tickLayer.className = "sticker-tick-layer";
    const iframe = document.createElement("iframe");
    iframe.className = "sticker-preview-frame";
    iframe.setAttribute("sandbox", "allow-same-origin");
    iframe.setAttribute("title", (sticker.label || "Sticker") + " preview");
    // .stage grows past its 340px min-height when blank lines/long text
    // push a panel taller — resize the iframe itself to match on every
    // srcdoc reload, so that growth is visible in the preview, not just
    // in the exported PNG (which already sizes to content).
    iframe.addEventListener("load", () => {
      const doc = iframe.contentDocument;
      if (!doc) return;
      iframe.style.height = Math.max(380, doc.documentElement.scrollHeight) + "px";
      // Driven off the same data-tickable contract the handlers use, so no
      // sticker-specific knowledge leaks in here.
      tickHint.hidden = !doc.querySelector("[data-tickable]");
      if (sticker.tickableList) {
        wireTicking(doc);
        buildTickLayer(doc);
      }
    });

    function toggleRow(idx, keepFocus) {
      if (idx < 0) return;
      if (ticked.has(idx)) ticked.delete(idx);
      else ticked.add(idx);
      // Ticking rebuilds the srcdoc, which throws away the focused element
      // — so a keyboard tick asks for focus back on the same row.
      refocusRow = keepFocus ? idx : -1;
      // Routed through update() rather than mutating the preview document,
      // so currentDoc — what "Copy sticker HTML" hands out — stays in step
      // with the picture.
      update();
    }

    // Fallback path only. It works in Chromium, but iOS Safari would not
    // deliver a tap to it: the row is a plain <li>, the listener is
    // delegated on the document, and the frame is sandboxed without
    // allow-scripts. The overlay below is what actually makes tapping work;
    // this stays because it costs nothing and covers the case where the
    // overlay can't measure the rows. The two can't both fire for one tap —
    // an overlay button sitting on a row swallows the click.
    function wireTicking(doc) {
      doc.addEventListener("click", (e) => {
        const li = e.target && e.target.closest && e.target.closest("[data-tickable] > li");
        // A blank row is spacing, not a task — no circle, no tick.
        if (!li || li.textContent === "") return;
        toggleRow(Array.prototype.indexOf.call(li.parentElement.children, li), false);
      });
    }

    // The real hit targets: transparent <button>s in THIS document, laid
    // over the preview. Events inside the iframe can't be relied on —
    // WebKit won't synthesise a click for a plain <li> reached through a
    // document-level handler, and may not fire one at all inside a
    // scripts-disabled sandbox — but a button out here is just a button.
    // Rebuilt on every srcdoc load, which is also every keystroke.
    function buildTickLayer(doc) {
      tickLayer.innerHTML = "";
      const ul = doc.querySelector("[data-tickable]");
      if (!ul) return;

      const rows = [];
      Array.prototype.forEach.call(ul.children, (li, idx) => {
        if (li.textContent === "") return; // blank rows aren't tickable
        const r = li.getBoundingClientRect();
        if (!r.height) return;
        rows.push({ idx, text: li.textContent, top: r.top, bottom: r.bottom, mid: r.top + r.height / 2 });
      });
      if (!rows.length) return;

      // The card is rotated -1.5deg, so each row's *axis-aligned* rect is
      // taller than the row and overlaps its neighbours' by a few pixels —
      // a tap near a boundary would hit the wrong line. Splitting at the
      // midpoints between row centres gives contiguous bands instead: no
      // overlap, and no dead zone between them either.
      const ulRect = ul.getBoundingClientRect();
      const dx = iframe.offsetLeft;
      const dy = iframe.offsetTop;

      rows.forEach((row, i) => {
        const top = i === 0 ? row.top : (rows[i - 1].mid + row.mid) / 2;
        const bottom = i === rows.length - 1 ? row.bottom : (row.mid + rows[i + 1].mid) / 2;

        const hit = document.createElement("button");
        hit.type = "button";
        hit.className = "sticker-tick-hit";
        hit.dataset.row = String(row.idx);
        hit.setAttribute("aria-pressed", ticked.has(row.idx) ? "true" : "false");
        hit.setAttribute("aria-label", "Tick off \u201c" + row.text + "\u201d");
        hit.style.left = dx + ulRect.left + "px";
        hit.style.top = dy + top + "px";
        hit.style.width = ulRect.width + "px";
        hit.style.height = Math.max(1, bottom - top) + "px";
        // Enter/Space already fire click on a button, so the keydown only
        // records HOW the click was made. It can't just set refocusRow
        // directly: the click that follows would immediately clear it.
        hit.addEventListener("pointerdown", () => {
          tickViaKeyboard = false;
        });
        hit.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") tickViaKeyboard = true;
        });
        hit.addEventListener("click", () => {
          const kb = tickViaKeyboard;
          tickViaKeyboard = false;
          toggleRow(row.idx, kb);
        });
        tickLayer.appendChild(hit);
      });

      if (refocusRow >= 0) {
        const back = tickLayer.querySelector('[data-row="' + refocusRow + '"]');
        if (back) back.focus();
        refocusRow = -1;
      }
    }

    // The iframe is width:100%/max-width:320px, so it reflows — re-measure
    // rather than leave the buttons stranded where the rows used to be.
    if (sticker.tickableList) {
      let reflow;
      window.addEventListener("resize", () => {
        cancelAnimationFrame(reflow);
        reflow = requestAnimationFrame(() => {
          const doc = iframe.contentDocument;
          if (doc) buildTickLayer(doc);
        });
      });
    }
    previewWrap.appendChild(iframe);
    previewWrap.appendChild(tickLayer);
    card.appendChild(previewWrap);

    const actionsRow = document.createElement("div");
    actionsRow.className = "sticker-actions";

    const downloadBtn = document.createElement("button");
    downloadBtn.className = "copy-btn sticker-download";
    downloadBtn.type = "button";
    downloadBtn.dataset.copyLabel = "Download PNG";
    downloadBtn.setAttribute("aria-label", "Download " + (sticker.label || "sticker") + " as a PNG image");
    downloadBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Download PNG</span>`;
    downloadBtn.addEventListener("click", () => {
      exportStickerBlob(iframe)
        .then((blob) => {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = (sticker.id || "sticker") + ".png";
          document.body.appendChild(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(url);
          flashCopied(downloadBtn);
        })
        .catch(() => showToast("Couldn't export the image — try again"));
    });
    actionsRow.appendChild(downloadBtn);

    // Writing images to the clipboard isn't universally supported (notably
    // Firefox) — hide the button rather than show one that would just fail.
    if (typeof ClipboardItem !== "undefined" && navigator.clipboard && navigator.clipboard.write) {
      const copyImageBtn = document.createElement("button");
      copyImageBtn.className = "copy-btn sticker-copy-image";
      copyImageBtn.type = "button";
      copyImageBtn.dataset.copyLabel = "Copy image";
      copyImageBtn.setAttribute("aria-label", "Copy " + (sticker.label || "sticker") + " image to clipboard");
      copyImageBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy image</span>`;
      copyImageBtn.addEventListener("click", () => {
        // The Blob promise must be handed to ClipboardItem synchronously
        // (not awaited first) — Safari revokes clipboard-write permission
        // once the call stack leaves the original user-gesture handler.
        try {
          const item = new ClipboardItem({ "image/png": exportStickerBlob(iframe) });
          navigator.clipboard
            .write([item])
            .then(() => flashCopied(copyImageBtn))
            .catch(() => showToast("Couldn't copy — try Download instead"));
        } catch (err) {
          showToast("Couldn't copy — try Download instead");
        }
      });
      actionsRow.appendChild(copyImageBtn);
    }
    card.appendChild(actionsRow);

    const htmlCopyBtn = document.createElement("button");
    htmlCopyBtn.className = "copy-btn sticker-html-copy";
    htmlCopyBtn.type = "button";
    htmlCopyBtn.dataset.copyLabel = "Copy sticker HTML";
    htmlCopyBtn.setAttribute("aria-label", "Copy " + (sticker.label || "sticker") + " HTML");
    htmlCopyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy sticker HTML</span>`;
    htmlCopyBtn.addEventListener("click", () => copyText(currentDoc, htmlCopyBtn));
    card.appendChild(htmlCopyBtn);

    const output = document.createElement("p");
    output.className = "item-text";
    const outBox = document.createElement("div");
    outBox.className = "item builder-output";
    const promptCopyBtn = document.createElement("button");
    promptCopyBtn.className = "copy-btn";
    promptCopyBtn.type = "button";
    promptCopyBtn.setAttribute("aria-label", "Copy prompt for " + (sticker.label || "sticker"));
    promptCopyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy</span>`;
    promptCopyBtn.addEventListener("click", () => copyText(output.textContent, promptCopyBtn));
    outBox.append(output, promptCopyBtn);
    card.appendChild(outBox);

    update();
    return card;
  }

  function buildIconPreview(cfg) {
    const modes = Array.isArray(cfg.modes) ? cfg.modes : [];
    const formats = Array.isArray(cfg.formats) ? cfg.formats : [];
    if (!modes.length) return document.createElement("div");

    const card = document.createElement("div");
    card.className = "icon-preview-card";

    const label = document.createElement("h3");
    label.className = "fl-label";
    label.textContent = (cfg.brand || "") + " logo";
    card.appendChild(label);

    let activeMode = modes.find((m) => m.default) || modes[0];

    const modeGroup = document.createElement("div");
    modeGroup.className = "builder-control";
    const modeLabel = document.createElement("span");
    modeLabel.className = "builder-label";
    modeLabel.textContent = "Style";
    modeGroup.appendChild(modeLabel);
    const modeChoices = document.createElement("div");
    modeChoices.className = "builder-choices";
    modeGroup.appendChild(modeChoices);
    card.appendChild(modeGroup);

    const swatch = document.createElement("div");
    swatch.className = "icon-preview-swatch";
    card.appendChild(swatch);

    const formatsRow = document.createElement("div");
    formatsRow.className = "icon-preview-formats";
    const formatLinks = formats.map((format) => {
      const a = document.createElement("a");
      a.className = "copy-btn icon-download-btn";
      a.innerHTML = `<span class="copy-icon">${downloadIconSVG}</span><span class="copy-label">${format.label}</span>`;
      formatsRow.appendChild(a);
      return { format, el: a };
    });
    card.appendChild(formatsRow);

    if (cfg.credit) {
      const credit = document.createElement("p");
      credit.className = "skill-note icon-preview-credit";
      credit.textContent = cfg.credit;
      card.appendChild(credit);
    }

    function render() {
      swatch.innerHTML = activeMode.markup || "";
      swatch.style.fontSize = activeMode.previewSize || "72px";
      modeChoices.querySelectorAll(".choice-btn").forEach((b) => {
        b.setAttribute("aria-pressed", b.dataset.modeKey === activeMode.key ? "true" : "false");
      });
      formatLinks.forEach(({ format, el }) => {
        const href = (cfg.basePath || "") + format.dir + "/" + activeMode.slug + "." + format.ext;
        el.href = href;
        el.download = activeMode.slug + "-" + format.key + "." + format.ext;
        el.setAttribute("aria-label", "Download " + activeMode.label + " " + (cfg.brand || "") + " logo as " + format.label);
      });
    }

    modes.forEach((mode) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "choice-btn";
      btn.textContent = mode.label;
      btn.dataset.modeKey = mode.key;
      btn.addEventListener("click", () => {
        activeMode = mode;
        render();
      });
      modeChoices.appendChild(btn);
    });

    render();
    return card;
  }

  function buildProgressBarBuilder(cfg) {
    const d = cfg.defaults || {};
    const state = {
      labels: (d.labels || []).slice(),
      activeIndex: d.activeIndex != null ? d.activeIndex : 0,
      width: d.width || 600,
      height: d.height || 60,
      barThickness: d.barThickness || 6,
      fontSize: d.fontSize || 11,
      accentColor: d.accentColor || "#2B1E1A",
      trackColor: d.trackColor || "#E2E2E2",
      bracketColor: d.bracketColor || "#CCCCCC",
      inactiveColor: d.inactiveColor || "#777777",
    };

    const card = document.createElement("div");
    card.className = "progress-bar-card";

    const label = document.createElement("h3");
    label.className = "fl-label";
    label.textContent = cfg.title || "Segmented Progress Bar";
    card.appendChild(label);

    // Labels
    const labelsGroup = document.createElement("div");
    labelsGroup.className = "builder-control";
    const labelsLabel = document.createElement("span");
    labelsLabel.className = "builder-label";
    labelsLabel.textContent = "Section labels (one per line)";
    labelsGroup.appendChild(labelsLabel);
    const labelsTextarea = document.createElement("textarea");
    labelsTextarea.className = "builder-input builder-textarea";
    labelsTextarea.rows = Math.max(3, state.labels.length);
    labelsTextarea.value = state.labels.join("\n");
    labelsGroup.appendChild(labelsTextarea);
    card.appendChild(labelsGroup);

    // Active section — pills derived from the labels field above, same
    // "options come from a sibling field" idea as the Windows 95 sticker's
    // rowChoice, rebuilt here since this builder has no shared field engine
    // to hook into. Selection is positional: renaming a label keeps it
    // selected, and it only clamps when that position stops existing.
    const activeGroup = document.createElement("div");
    activeGroup.className = "builder-control";
    const activeLabel = document.createElement("span");
    activeLabel.className = "builder-label";
    activeLabel.textContent = "Active section";
    activeGroup.appendChild(activeLabel);
    const activeChoices = document.createElement("div");
    activeChoices.className = "builder-choices";
    activeGroup.appendChild(activeChoices);
    card.appendChild(activeGroup);

    function renderActivePills() {
      activeChoices.innerHTML = "";
      state.labels.forEach((lab, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "choice-btn";
        btn.textContent = String(lab).trim() || `(blank ${i + 1})`;
        btn.setAttribute("aria-pressed", i === state.activeIndex ? "true" : "false");
        btn.addEventListener("click", () => {
          state.activeIndex = i;
          renderActivePills();
          render();
        });
        activeChoices.appendChild(btn);
      });
    }

    labelsTextarea.addEventListener("input", () => {
      state.labels = labelsTextarea.value === "" ? (d.labels || []).slice() : labelsTextarea.value.split("\n");
      state.activeIndex = Math.max(0, Math.min(state.activeIndex, state.labels.length - 1));
      renderActivePills();
      render();
    });

    // Colors
    const colorRow = document.createElement("div");
    colorRow.className = "pbb-row";
    function colorControl(text, key) {
      const group = document.createElement("div");
      group.className = "builder-control";
      const lab = document.createElement("span");
      lab.className = "builder-label";
      lab.textContent = text;
      group.appendChild(lab);
      const input = document.createElement("input");
      input.type = "color";
      input.className = "pbb-color-input";
      input.value = state[key];
      input.addEventListener("input", () => {
        state[key] = input.value;
        render();
      });
      group.appendChild(input);
      return group;
    }
    colorRow.append(
      colorControl("Accent", "accentColor"),
      colorControl("Track", "trackColor"),
      colorControl("Brackets", "bracketColor"),
      colorControl("Inactive text", "inactiveColor")
    );
    card.appendChild(colorRow);

    // Sizes
    const sizeRow = document.createElement("div");
    sizeRow.className = "pbb-row";
    function sizeControl(text, key, min, max, step) {
      const group = document.createElement("div");
      group.className = "builder-control";
      const lab = document.createElement("span");
      lab.className = "builder-label";
      lab.textContent = text;
      group.appendChild(lab);
      const input = document.createElement("input");
      input.type = "number";
      input.className = "builder-input pbb-size-input";
      input.min = min;
      input.max = max;
      input.step = step;
      input.value = state[key];
      input.addEventListener("input", () => {
        const v = parseFloat(input.value);
        if (!Number.isNaN(v)) state[key] = v;
        render();
      });
      group.appendChild(input);
      return group;
    }
    sizeRow.append(
      sizeControl("Width", "width", 300, 900, 10),
      sizeControl("Height", "height", 40, 120, 5),
      sizeControl("Bar thickness", "barThickness", 3, 14, 1),
      sizeControl("Font size", "fontSize", 8, 18, 1)
    );
    card.appendChild(sizeRow);

    const preview = document.createElement("div");
    preview.className = "svg-preview";
    card.appendChild(preview);

    const copyBtn = document.createElement("button");
    copyBtn.className = "copy-btn";
    copyBtn.type = "button";
    copyBtn.setAttribute("aria-label", "Copy the progress bar as SVG");
    copyBtn.innerHTML = `<span class="copy-icon">${copyIconSVG}</span><span class="copy-label">Copy SVG</span>`;
    card.appendChild(copyBtn);

    let currentSvg = "";

    function generateSvg() {
      const n = state.labels.length || 1;
      const pad = 20;
      const gap = 8;
      const w = state.width;
      const h = state.height;
      const trackY = Math.round(h * 0.25);
      const tick = Math.round(h * 0.1) || 6;
      const labelY = trackY + tick + 6 + state.fontSize;
      const usable = Math.max(0, w - pad * 2 - gap * (n - 1));
      const segW = usable / n;

      const segs = [];
      for (let i = 0; i < n; i++) {
        const x0 = pad + i * (segW + gap);
        segs.push({ x0, x1: x0 + segW, cx: x0 + segW / 2 });
      }
      const active = segs[state.activeIndex] || segs[0];

      const track = `<line x1="${pad}" y1="${trackY}" x2="${w - pad}" y2="${trackY}" stroke="${state.trackColor}" stroke-width="2"/>`;
      // Inset the bar from its segment's own edges — its rounded ends sit
      // in the same y-range as the bracket ticks (both straddle trackY),
      // so a bar spanning the full segment width visually collides with
      // the tick marks on both sides instead of leaving a clean gap.
      const barInset = Math.min(gap / 2, segW / 4);
      const barX = active ? active.x0 + barInset : 0;
      const barW = active ? Math.max(0, active.x1 - active.x0 - barInset * 2) : 0;
      const bar = active
        ? `<rect x="${barX.toFixed(1)}" y="${(trackY - state.barThickness / 2).toFixed(1)}" width="${barW.toFixed(1)}" height="${state.barThickness}" rx="${(state.barThickness / 2).toFixed(1)}" fill="${state.accentColor}"/>`
        : "";
      const brackets = segs
        .map((s) => `<path d="M ${s.x0.toFixed(1)} ${trackY} v ${tick} M ${s.x1.toFixed(1)} ${trackY} v ${tick}" stroke="${state.bracketColor}" stroke-width="1.5"/>`)
        .join("\n  ");
      const texts = segs
        .map((s, i) => {
          const isActive = i === state.activeIndex;
          const fill = isActive ? state.accentColor : state.inactiveColor;
          const weight = isActive ? 700 : 500;
          return `<text x="${s.cx.toFixed(1)}" y="${labelY}" text-anchor="middle" font-family="system-ui, sans-serif" font-size="${state.fontSize}" font-weight="${weight}" fill="${fill}">${escapeHtml(state.labels[i] || "")}</text>`;
        })
        .join("\n  ");

      return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Base grey track -->
  ${track}

  <!-- Active indicator bar -->
  ${bar}

  <!-- Section brackets -->
  ${brackets}

  <!-- Text labels -->
  ${texts}
</svg>`;
    }

    function render() {
      currentSvg = generateSvg();
      preview.innerHTML = currentSvg;
    }

    copyBtn.addEventListener("click", () => copyText(currentSvg, copyBtn));

    renderActivePills();
    render();
    return card;
  }

  function buildSection(section, openByDefault) {
    const details = document.createElement("details");
    details.className = "section";
    // Keyed by title rather than position, so adding a section elsewhere in
    // the tab doesn't restore the wrong one.
    const key = section.title || "Untitled";
    details.dataset.key = key;
    if (shouldOpen(key, openByDefault)) details.open = true;

    const tips = Array.isArray(section.tips) ? section.tips : null;
    const items = Array.isArray(section.items) ? section.items : [];
    const count = tips ? tips.length : items.length;

    const summary = document.createElement("summary");
    summary.className = "section-head";
    summary.innerHTML = `
      <span class="section-title"></span>
      <span class="section-aside">
        <span class="section-count">${count}</span>
        ${chevronSVG}
      </span>`;
    summary.querySelector(".section-title").textContent = section.title || "Untitled";
    details.appendChild(summary);

    const body = document.createElement("div");
    body.className = "section-body";
    if (tips) {
      tips.forEach((tip) => body.appendChild(buildSubsection(tip, key)));
    } else {
      items.forEach((item, i) => body.appendChild(buildItem(item, i)));
    }
    details.appendChild(body);
    return details;
  }

  // A nested, collapsible tip inside a section.
  // Open only when the tip asks for it, so a section can expand into a clean
  // list of collapsed subsections.
  function buildSubsection(tip, parentKey) {
    const details = document.createElement("details");
    details.className = "subsection";
    const key = (parentKey || "") + "||" + (tip.title || "Untitled");
    details.dataset.key = key;
    if (shouldOpen(key, tip.open === true)) details.open = true;

    const items = Array.isArray(tip.items) ? tip.items : [];

    const summary = document.createElement("summary");
    summary.className = "subsection-head";
    summary.innerHTML = `
      <span class="subsection-title"></span>
      ${chevronSVG}`;
    summary.querySelector(".subsection-title").textContent = tip.title || "Untitled";
    details.appendChild(summary);

    const body = document.createElement("div");
    body.className = "section-body";
    items.forEach((item, i) => body.appendChild(buildItem(item, i)));
    details.appendChild(body);
    return details;
  }

  function renderDimension(dimension) {
    currentDim = dimension;
    const notes = byDimension.get(dimension) || [];
    const primary = notes[0] || {};

    els.title.textContent = primary.title || dimension;
    els.subtitle.textContent = primary.subtitle || "";
    els.subtitle.style.display = primary.subtitle ? "" : "none";

    const dateStr = formatDate(primary.date);
    els.meta.textContent = [dimension, dateStr].filter(Boolean).join("  ·  ");

    els.content.innerHTML = "";
    const footerParts = [];

    notes.forEach((note, noteIdx) => {
      // Label additional notes that share a dimension.
      if (noteIdx > 0 && note.title) {
        const h = document.createElement("h2");
        h.className = "section-title";
        h.style.cssText = "display:block;margin:40px 0 12px";
        h.textContent = note.title;
        els.content.appendChild(h);
        // The masthead only carries the first note's subtitle, so a follow-on
        // note shows its own under its heading rather than losing it.
        if (note.subtitle) {
          const sub = document.createElement("p");
          sub.className = "note-lede";
          sub.textContent = note.subtitle;
          els.content.appendChild(sub);
        }
      }

      // Sections may be grouped under a shared `pillar` label — insert a
      // divider whenever it changes, so groups within one note get a
      // heading without needing separate note objects.
      let lastPillar = null;
      (note.sections || []).forEach((section) => {
        if (section.pillar && section.pillar !== lastPillar) {
          const isFirst = els.content.children.length === 0;
          els.content.appendChild(buildPillarHeading(section.pillar, isFirst));
          lastPillar = section.pillar;
        }
        els.content.appendChild(buildSection(section, section.open === true));
      });

      if (note.footer) footerParts.push(note.footer);
    });

    els.footer.textContent = footerParts.join("  ");
  }

  function renderDimensionTabs() {
    els.dimensions.innerHTML = "";
    // Single dimension → no need for tabs.
    els.dimensions.style.display = dimensions.length <= 1 ? "none" : "";

    dimensions.forEach((dim, i) => {
      const btn = document.createElement("button");
      btn.className =
        "dimension-btn" + (dim === featuredDim ? " dimension-btn--feature" : "");
      btn.type = "button";
      btn.textContent = dim;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", dim === activeDim ? "true" : "false");
      btn.addEventListener("click", () => {
        els.dimensions
          .querySelectorAll(".dimension-btn")
          .forEach((b) => b.setAttribute("aria-selected", "false"));
        btn.setAttribute("aria-selected", "true");
        renderDimension(dim);
        // Switching tabs deliberately starts at the top, so the stored
        // position has to go with it or the next load would jump.
        viewState.dim = dim;
        viewState.y = 0;
        saveView();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      els.dimensions.appendChild(btn);
    });
  }

  // Put the scroll position back once the content has settled. Sticker
  // previews live in iframes that resize on load and images arrive late, so
  // the page keeps growing for a moment after render — one scrollTo would
  // land short. Retry briefly, and stop the moment the reader takes over.
  function restoreScroll(y) {
    if (!(y > 0)) return;
    restoringScroll = true;
    let cancelled = false;
    const stop = () => { cancelled = true; };
    ["wheel", "touchstart", "keydown"].forEach((ev) =>
      window.addEventListener(ev, stop, { once: true, passive: true }));

    const deadline = Date.now() + 1500;
    (function attempt() {
      if (cancelled) { restoringScroll = false; return; }
      const max = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo(0, Math.min(y, max));
      if (Date.now() < deadline) {
        setTimeout(attempt, 120);
      } else {
        restoringScroll = false;
        ["wheel", "touchstart", "keydown"].forEach((ev) =>
          window.removeEventListener(ev, stop));
      }
    })();
  }

  /* ---------------- Init ---------------- */
  initTheme();
  initSettings();

  if (!Array.isArray(journal) || journal.length === 0) {
    els.title.textContent = "No notes yet";
    els.subtitle.textContent = "Add one in data.js to get started.";
    return;
  }
  // Restore the tab first: the section builders read viewState while the
  // tab renders, so it has to be loaded before either call.
  viewState = readView();
  let activeDim =
    viewState.dim && dimensions.indexOf(viewState.dim) > -1 ? viewState.dim : dimensions[0];

  // dimensions[0] only lands readers who have no saved tab. Without this, the
  // remembered-tab feature would send every returning reader straight back to
  // where they were and hide the featured tab from exactly the people who have
  // been here before. Fires once per browser, then normal memory resumes.
  try {
    if (featuredDim && !localStorage.getItem(FEATURE_KEY)) {
      localStorage.setItem(FEATURE_KEY, "1");
      activeDim = featuredDim;
      viewState.y = 0;
    }
  } catch (e) {}

  viewState.dim = activeDim;

  // Stop the browser applying its own remembered position on top of ours.
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  renderDimensionTabs();
  renderDimension(activeDim);
  restoreScroll(viewState.y);

  // `toggle` doesn't bubble, so listen in the capture phase to catch every
  // section and subsection without wiring each one up.
  document.addEventListener("toggle", (e) => {
    if (e.target instanceof HTMLDetailsElement && e.target.dataset.key) {
      captureOpen();
      saveView();
    }
  }, true);

  let scrollTimer = null;
  window.addEventListener("scroll", () => {
    if (restoringScroll) return;
    clearTimeout(scrollTimer);
    scrollTimer = setTimeout(() => {
      viewState.y = window.scrollY || window.pageYOffset || 0;
      saveView();
    }, 150);
  }, { passive: true });

  // The important one: leaving for an external link fires these, and a
  // debounced scroll save may still be pending when it does.
  const flush = () => {
    if (restoringScroll) return;
    viewState.y = window.scrollY || window.pageYOffset || 0;
    captureOpen();
    saveView();
  };
  window.addEventListener("pagehide", flush);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
})();
