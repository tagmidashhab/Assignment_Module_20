/* Builds the page from PORTFOLIO (data.js) and adds the interactions. */
(function () {
  "use strict";
  const data = PORTFOLIO;
  const $ = (selector) => document.querySelector(selector);

  // Small helper for creating elements safely (text is never parsed as HTML).
  function el(tag, attrs = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    node.append(...children);
    return node;
  }
  const externalLink = (url, label, cls) => {
    const link = el("a", { href: url, class: cls }, label);
    if (!url.startsWith("#")) { link.target = "_blank"; link.rel = "noopener noreferrer"; }
    return link;
  };
  const tags = (list) => list.map((t) => el("li", {}, t));

  /* ---------- Content ---------- */
  document.querySelectorAll("[data-bind]").forEach((n) => (n.textContent = data[n.dataset.bind]));
  document.title = `${data.name} | ${data.title}`;
  $("#year").textContent = new Date().getFullYear();
  $("#photo").src = data.photo;
  if (data.cv) $("#cvBtn").href = data.cv; else $("#cvBtn").hidden = true;

  data.about.forEach((text) => $("#aboutText").append(el("p", {}, text)));
  const firstEdu = data.education[0];
  $("#aboutEdu").textContent = firstEdu ? `${firstEdu.title}, ${firstEdu.place}` : "";
  $("#interests").append(...tags(data.interests));

  data.skills.forEach((group) => {
    const card = el("article", { class: "card hover" }, el("h3", {}, group.category));
    group.items.forEach(({ name, level }) => {
      const fill = el("span");
      fill.style.setProperty("--level", `${level}%`);
      card.append(el("div", { class: "skill" },
        el("div", { class: "skill-head" }, el("span", {}, name), el("span", {}, `${level}%`)),
        el("div", { class: "bar", "aria-hidden": "true" }, fill)));
    });
    $("#skillGrid").append(card);
  });

  ["education", "experience", "certifications"].forEach((key) => {
    data[key].forEach((item) => {
      $(`#${key}`).append(el("li", {},
        el("small", {}, item.period), el("strong", {}, item.title),
        el("span", {}, item.place), el("p", {}, item.detail)));
    });
  });

  data.projects.forEach((p) => {
    const links = el("div", { class: "actions" });
    if (p.github) links.append(externalLink(p.github, "GitHub", "btn small"));
    if (p.live) links.append(externalLink(p.live, "Live demo", "btn small primary"));
    $("#projectGrid").append(el("article", { class: "card hover project", "data-type": p.type },
      el("h3", {}, p.title), el("p", {}, p.description),
      el("ul", { class: "tags" }, ...tags(p.stack)), links));
  });

  /* ---------- Project filtering ---------- */
  ["all", ...new Set(data.projects.map((p) => p.type))].forEach((type) => {
    const button = el("button", { type: "button", class: "btn small", "aria-pressed": String(type === "all") },
      type[0].toUpperCase() + type.slice(1));
    button.addEventListener("click", () => {
      $("#filters").querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
      document.querySelectorAll(".project").forEach((card) => {
        card.hidden = type !== "all" && card.dataset.type !== type;
      });
    });
    $("#filters").append(button);
  });

  /* ---------- Contact ---------- */
  $("#emailLink").textContent = data.email;
  $("#emailLink").href = `mailto:${data.email}`;
  [{ label: "GitHub", url: data.github }, { label: "LinkedIn", url: data.linkedin }, ...data.otherSocials]
    .filter((s) => s.url)
    .forEach((s) => $("#socials").append(externalLink(s.url, s.label, "btn small")));

  $("#contactForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const form = event.target;
    const status = $("#formStatus");
    const fields = Object.fromEntries(new FormData(form));

    if (!data.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${fields.name}`);
      const body = encodeURIComponent(`${fields.message}\n\nFrom: ${fields.name} (${fields.email})`);
      location.href = `mailto:${data.email}?subject=${subject}&body=${body}`;
      status.textContent = "Opening your email app. Press send there to deliver the message.";
      return;
    }
    status.textContent = "Sending…";
    try {
      const response = await fetch(data.formEndpoint, {
        method: "POST", headers: { Accept: "application/json" }, body: new FormData(form)
      });
      if (!response.ok) throw new Error(response.status);
      form.reset();
      status.textContent = "Thank you. Your message was sent.";
    } catch (error) {
      status.textContent = "The message could not be sent. Please email me directly.";
    }
  });

  /* ---------- Theme ---------- */
  $("#themeBtn").addEventListener("click", () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch (e) { /* storage blocked */ }
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn");
  const navLinks = $("#navLinks");
  function setMenu(open) {
    navLinks.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menuBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("open")));
  navLinks.addEventListener("click", (e) => { if (e.target.tagName === "A") setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* ---------- Scroll animations and active nav link ---------- */
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js");
    const reveal = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("visible"); reveal.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -60px 0px" });
    document.querySelectorAll(".reveal").forEach((n) => reveal.observe(n));

    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.querySelectorAll("a").forEach((a) =>
          a.classList.toggle("active", a.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main section").forEach((s) => spy.observe(s));
  } else {
    document.querySelectorAll(".reveal").forEach((n) => n.classList.add("visible"));
  }

  /* ---------- Custom cursor ring (mouse users only) ---------- */
  if (matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ring = el("div", { class: "cursor", "aria-hidden": "true" });
    document.body.append(ring);
    document.addEventListener("mousemove", (e) => {
      ring.style.opacity = "1";
      ring.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      ring.classList.toggle("big", !!e.target.closest("a, button"));
    });
    document.documentElement.addEventListener("mouseleave", () => (ring.style.opacity = "0"));
  }
})();
