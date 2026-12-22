/* ==========================================================================
   FAQ page
   The questions come from APOS.faq and are written into faq.html by
   scripts/prerender.py. This script only adds behaviour: smooth open/close,
   topic filters, search, and links straight to a question (faq.html#cost).
   ========================================================================== */
window.APOS_PAGE = () => {
  const { $, $$ } = window.APOS_UI;
  const items = $$(".faq__item");
  const groups = $$(".faq__group");
  const tabs = $$("#faqTabs button");
  const search = $("#faqSearch");
  const empty = $("#faqEmpty");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const refresh = () => window.ScrollTrigger && ScrollTrigger.refresh();

  /* ---------- open / close with a height animation ---------- */
  const toggle = (item, open) => {
    const a = $(".faq__a", item);
    item.classList.toggle("is-open", open);
    a.getAnimations().forEach((x) => x.cancel());
    if (open) item.open = true;
    if (calm) { item.open = open; return refresh(); }
    const h = a.offsetHeight;
    const run = a.animate(
      open ? [{ height: "0px", opacity: 0 }, { height: `${h}px`, opacity: 1 }] : [{ height: `${h}px`, opacity: 1 }, { height: "0px", opacity: 0 }],
      { duration: open ? 480 : 340, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
    );
    run.onfinish = () => { if (!open) item.open = false; refresh(); };
  };

  items.forEach((item) => {
    $("summary", item).addEventListener("click", (e) => {
      e.preventDefault();
      const open = !item.classList.contains("is-open");
      toggle(item, open);
      if (open) history.replaceState(null, "", `#${item.id}`);
    });
    // the browser's own find-in-page can open a closed answer
    item.addEventListener("toggle", () => item.classList.toggle("is-open", item.open));
  });

  /* ---------- topic filters and search ---------- */
  let topic = "all";
  const norm = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  const text = new Map(items.map((i) => [i, norm(i.textContent)]));

  const apply = () => {
    const words = norm(search.value.trim()).split(/\s+/).filter(Boolean);
    let shown = 0;
    groups.forEach((g) => {
      const inTopic = topic === "all" || g.dataset.topic === topic;
      let any = false;
      $$(".faq__item", g).forEach((i) => {
        const ok = inTopic && words.every((w) => text.get(i).includes(w));
        i.hidden = !ok;
        if (ok) { any = true; shown++; }
      });
      g.hidden = !any;
    });
    empty.hidden = shown > 0;
    if (!shown) empty.innerHTML = `Nothing matches “${window.APOS_UI.esc(search.value.trim())}”. Ask us at <a class="link-u" href="mailto:${window.APOS.contact.email}">${window.APOS.contact.email}</a>.`;
    // a search with one hit opens it
    if (words.length && shown === 1) { const i = items.find((x) => !x.hidden); if (!i.classList.contains("is-open")) toggle(i, true); }
    refresh();
  };

  tabs.forEach((b) => b.addEventListener("click", () => {
    topic = b.dataset.topic;
    tabs.forEach((t) => { t.classList.toggle("on", t === b); t.setAttribute("aria-pressed", t === b); });
    apply();
  }));
  search.addEventListener("input", apply);

  /* ---------- faq.html#question opens and scrolls to that answer ---------- */
  const fromHash = () => {
    const item = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (!item || !item.classList.contains("faq__item")) return;
    if (!item.classList.contains("is-open")) toggle(item, true);
    const lenis = window.APOS_UI.lenis;
    setTimeout(() => (lenis ? lenis.scrollTo(item, { offset: -120 }) : item.scrollIntoView({ block: "start" })), 120);
  };
  fromHash();
  addEventListener("hashchange", fromHash);
};
