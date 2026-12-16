/* MNM — shared header and footer for every page. Edit the menu here once. */
(() => {
  const here = location.pathname.split("/").pop() || "index.html";
  const is = (f) => (here === f ? ' aria-current="page"' : "");
  const tracks = [
    ["track-neuroscience.html", "Neuroscience", "The brain, mind and behaviour", "var(--purple-hi)", "◉"],
    ["track-medicine.html", "Medicine", "The body, disease and care", "var(--teal-hi)", "✚"],
    ["track-mathematics.html", "Mathematics", "The language of science", "var(--mint)", "π"],
  ];
  const about = [
    ["about.html", "About MNM", "Who we are and what we believe", "var(--teal-hi)", "i"],
    ["partners.html", "Official partners", "Organisations we partner with", "#4f8cff", "◆"],
    ["scholars.html", "Professors &amp; scholars", "Researchers who trusted MNM", "var(--purple-hi)", "✦"],
    ["sponsors.html", "Sponsors", "Who funds free STEM learning", "#d8b04a", "★"],
    ["workshops.html", "Workshops", "Free live sessions with MNM", "var(--mint)", "◷"],
  ];
  const lab = ["neuron.html", "Neuron Lab", "Fire a real neuron, interactive", "#ffd27a", "⚡"];
  const chevron = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';

  /* Signed in? Clerk keeps a readable "__client_uat" cookie (non-zero when a session exists);
     admins use a session-storage token. The name comes from a small cache the dashboard writes. */
  const me = (() => {
    try {
      const uat = document.cookie.match(/(?:^|; )__client_uat=([^;]*)/);
      const signed = (uat && uat[1] && uat[1] !== "0") || !!sessionStorage.getItem("mnm-admin-session");
      if (!signed) return null;
      const cached = JSON.parse(localStorage.getItem("mnm-me") || "null") || {};
      return {
        name: cached.name || "",
        initials: cached.initials || "",
        avatar: cached.avatarSource === "database" ? cached.avatar || "" : "",
      };
    } catch { return null; }
  })();
  const escTxt = (t) => String(t).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const meChip = me ? `<a class="me-chip" href="dashboard.html" title="My dashboard">${me.avatar ? `<img src="${escTxt(me.avatar)}" alt="" referrerpolicy="no-referrer" />` : `<span>${escTxt(me.initials || "★")}</span>`}<b>${escTxt(me.name ? me.name.split(" ")[0] : "My dashboard")}</b></a>` : "";

  const header = document.getElementById("site-header");
  if (header) {
    header.outerHTML = `
  <header class="nav">
    <a class="brand" href="/" aria-label="MNM home">
<img src="assets/logo-dark.webp" alt="MediNeuroMatics (MNM) logo" width="47" height="46" />
    </a>
    <nav class="nav-links" aria-label="Main">
      <a href="/"${is("index.html")}>Home</a>
      <div class="dd">
        <button class="dd-btn" type="button" aria-expanded="false" aria-haspopup="true">Tracks ${chevron}</button>
        <div class="dd-menu" role="menu">
          ${tracks.map(([href, t, s, c, g]) => `<a role="menuitem" href="${href}"${is(href)} style="--c:${c}"><i aria-hidden="true">${g}</i><span><b>${t}</b><small>${s}</small></span></a>`).join("")}
        </div>
      </div>
      <div class="dd">
        <button class="dd-btn" type="button" aria-expanded="false" aria-haspopup="true">Interactives ${chevron}</button>
        <div class="dd-menu" role="menu">
          <a role="menuitem" href="${lab[0]}"${is(lab[0])} style="--c:${lab[3]}"><i aria-hidden="true">${lab[4]}</i><span><b>${lab[1]}</b><small>${lab[2]}</small></span></a>
        </div>
      </div>
      <a href="hub.html"${is("hub.html")}>Opportunities</a>
      <div class="dd">
        <button class="dd-btn" type="button" aria-expanded="false" aria-haspopup="true">About ${chevron}</button>
        <div class="dd-menu" role="menu">
          ${about.map(([href, t, s, c, g]) => `<a role="menuitem" href="${href}"${is(href)} style="--c:${c}"><i aria-hidden="true">${g}</i><span><b>${t}</b><small>${s}</small></span></a>`).join("")}
        </div>
      </div>
      ${me ? `<a class="btn btn-sm magnetic" href="dashboard.html"><span>Dashboard</span></a>${meChip}` : `<a href="login.html"${is("login.html")}>Sign in</a>
      <a class="btn btn-sm magnetic" href="join.html"${is("join.html")}><span>Join MNM</span></a>`}
    </nav>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><i></i><i></i></button>
  </header>
  <div class="mobile-menu" aria-hidden="true">
   <a href="/">Home</a>
    ${tracks.map(([href, t, , c]) => `<a href="${href}" style="--c:${c}">${t}</a>`).join("")}
    <div class="mobile-group">
      <button class="mobile-group-btn" type="button" aria-expanded="false" aria-controls="mobile-interactives">Interactives ${chevron}</button>
      <div class="mobile-submenu" id="mobile-interactives" hidden><a href="${lab[0]}" style="--c:${lab[3]}">${lab[1]}</a></div>
    </div>
    <a href="hub.html">Opportunities</a>
    <div class="mobile-group">
      <button class="mobile-group-btn" type="button" aria-expanded="false" aria-controls="mobile-about">About ${chevron}</button>
      <div class="mobile-submenu" id="mobile-about" hidden>${about.map(([h, t, , c]) => `<a href="${h}" style="--c:${c}">${t}</a>`).join("")}</div>
    </div>
    ${me ? `<a class="btn" href="dashboard.html"><span>My dashboard →</span></a>` : `<a href="login.html">Sign in</a>
    <a class="btn" href="join.html"><span>Join MNM →</span></a>`}
  </div>`;
  }

  const footer = document.getElementById("site-footer");
  if (footer) {
    footer.outerHTML = `
  <footer class="footer">
    <div class="wrap footer-top">
      <div>
        <img class="footer-logo" src="assets/logo-dark.webp" alt="MediNeuroMatics (MNM) logo" width="84" height="82" loading="lazy" decoding="async" />
        <p><b>MediNeuroMatics (MNM)</b><span class="footer-brand-sub">International Student STEM Community</span><span class="footer-brand-sub">Medicine · Neuroscience · Mathematics</span><span class="footer-brand-sub">A YIMO-affiliated STEM initiative</span></p>
      </div>
      <nav class="footer-cols" aria-label="Footer">
        <div><b>Tracks</b>${tracks.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
        <div><b>Learn</b><a href="hub.html">Opportunities</a><a href="workshops.html">Workshops</a><a href="neuron.html">Neuron Lab</a></div>
        <div><b>MNM</b><a href="about.html">About</a><a href="partners.html">Official partners</a><a href="scholars.html">Professors &amp; scholars</a><a href="join.html">Join</a></div>
        <div><b>Support</b><a href="sponsors.html">Our sponsors</a><a href="sponsor.html">Sponsor &amp; partner</a><a href="sponsor.html?type=volunteer#contact">Volunteer</a></div>
        <div><b>Community</b><a data-link="discord">Discord</a><a data-link="email">Email us</a></div>
      </nav>
    </div>
    <div class="footer-word" aria-hidden="true">MNM</div>
    <div class="wrap footer-bottom">
      <span>© ${new Date().getFullYear()} MediNeuroMatics (MNM). Made by students, for students.</span>
      <nav aria-label="Legal"><a href="privacy.html">Privacy</a><a href="partners.html">Partners</a><a href="sponsor.html#contact">Contact</a></nav>
    </div>
    <p class="wrap small footer-legal">MNM is fiscally sponsored by The Hack Foundation (d.b.a. Hack Club), a 501(c)(3) nonprofit organization (EIN: 81-2908499). Contributions made through our HCB donation page are tax-deductible to the fullest extent of the law.</p>
  </footer>`;
  }

  async function refreshMeAvatar() {
    try {
      if (!window.MNM_API) {
        await new Promise((resolve, reject) => {
          const script = document.createElement("script");
          script.src = "js/api.js";
          script.onload = resolve;
          script.onerror = reject;
          document.head.append(script);
        });
      }
      const user = await window.MNM_API.auth.ready();
      if (!user) return;

      const avatar = user.avatarUrl || "";
      const initials = user.name.split(/\s+/).map((part) => part[0]).slice(0, 2).join("").toUpperCase() || "★";
      try {
        localStorage.setItem("mnm-me", JSON.stringify({
          name: user.name,
          initials,
          avatar,
          avatarSource: "database",
        }));
      } catch (error) {
        console.error("Could not update the cached database avatar URL:", error);
      }

      const chip = document.querySelector(".me-chip");
      if (!chip) return;
      const existingImage = chip.querySelector("img");
      const existingInitials = chip.querySelector("span");
      if (avatar) {
        const image = existingImage || document.createElement("img");
        image.src = avatar;
        image.alt = "";
        image.referrerPolicy = "no-referrer";
        image.onerror = () => {
          image.remove();
          if (!chip.querySelector("span")) {
            const fallback = document.createElement("span");
            fallback.textContent = initials;
            chip.prepend(fallback);
          }
        };
        if (!existingImage) {
          existingInitials?.remove();
          chip.prepend(image);
        }
      } else {
        existingImage?.remove();
        if (!existingInitials) {
          const fallback = document.createElement("span");
          fallback.textContent = initials;
          chip.prepend(fallback);
        } else {
          existingInitials.textContent = initials;
        }
      }
      const name = chip.querySelector("b");
      if (name) name.textContent = user.name.split(" ")[0] || "My dashboard";
    } catch (error) {
      console.error("Could not refresh the account avatar from the profile database:", error);
    }
  }

  if (me) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", refreshMeAvatar, { once: true });
    } else {
      refreshMeAvatar();
    }
  }

  /* dropdown */
  const dropdowns = [...document.querySelectorAll(".dd")];
  const closeDropdowns = (except) => dropdowns.forEach((dd) => {
    if (dd === except) return;
    const btn = dd.querySelector(".dd-btn");
    dd.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
  });
  dropdowns.forEach((dd) => {
    const btn = dd.querySelector(".dd-btn");
    const links = [...dd.querySelectorAll('[role="menuitem"]')];
    const set = (open, focus = false) => {
      closeDropdowns(open ? dd : null);
      dd.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", String(open));
      if (focus && open) links[0]?.focus();
      if (focus && !open) btn.focus();
    };
    btn.addEventListener("click", (e) => { e.stopPropagation(); set(!dd.classList.contains("open")); });
    dd.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && set(true));
    dd.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && set(false));
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); set(true, true); }
    });
    dd.addEventListener("keydown", (e) => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key) || !links.length) return;
      const index = links.indexOf(document.activeElement);
      if (index < 0) return;
      e.preventDefault();
      const next = e.key === "Home" ? 0 : e.key === "End" ? links.length - 1 :
        (index + (e.key === "ArrowDown" ? 1 : links.length - 1)) % links.length;
      links[next].focus();
    });
  });
  document.addEventListener("click", () => closeDropdowns());
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    const open = dropdowns.find((dd) => dd.classList.contains("open"));
    if (!open) return;
    e.stopPropagation();
    open.querySelector(".dd-btn").focus();
    closeDropdowns();
  });

  /* mobile menu: focus stays inside while open, Escape closes, focus returns to the burger */
  const burger = document.querySelector(".burger"), mm = document.querySelector(".mobile-menu");
  if (burger && mm) {
    const behind = () => document.querySelectorAll("main, .footer, .nav-links, .brand");
    const setMenu = (open) => {
      document.body.classList.toggle("menu-open", open);
      burger.setAttribute("aria-expanded", open);
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      mm.setAttribute("aria-hidden", !open);
      mm.inert = !open;
      behind().forEach((el) => (el.inert = open));
      if (open) mm.querySelector("a")?.focus(); else burger.focus();
    };
    mm.inert = true;
    burger.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
    mm.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
    mm.querySelectorAll(".mobile-group-btn").forEach((button) => {
      const submenu = button.nextElementSibling;
      button.addEventListener("click", () => {
        const expanded = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(expanded));
        submenu.hidden = !expanded;
      });
    });
    document.addEventListener("keydown", (e) => {
      if (!document.body.classList.contains("menu-open")) return;
      if (e.key === "Escape") return setMenu(false);
      if (e.key !== "Tab") return;
      const visibleItems = [...mm.querySelectorAll("a, button")].filter((el) => !el.closest("[hidden]"));
      const f = [burger, ...visibleItems], i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    });
  }
})();
