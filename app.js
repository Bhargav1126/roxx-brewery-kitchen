(() => {
  const { SHOP, DETAILS, BAR_POURS, MENU, FAVOURITES } = window;
  const $ = (id) => document.getElementById(id);
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  const el = (tag, props = {}, ...kids) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...kids.filter(Boolean));
    return node;
  };

  if (SHOP.endsOn && Date.now() > Date.parse(SHOP.endsOn + "T23:59:59+05:30")) {
    $("site").remove();
    $("ended").hidden = false;
    return;
  }

  const ICONS = {
    dine: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 10v11M16 3v18M16 3c2.5 0 4 2.5 4 6s-1.5 5-4 5"/></svg>',
    music: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>',
    glass: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h14l-7 8-7-8zM12 12v8M8 20h8"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3z"/></svg>',
    car: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17h14v-5l-2-5H7l-2 5v5z"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></svg>',
    pay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14h4"/></svg>',
    rest: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="6" r="2"/><path d="M5 20v-7a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v7"/><circle cx="17" cy="6" r="2"/><path d="M14 20l1.5-8h3L20 20"/></svg>',
  };

  document.querySelectorAll("[data-t]").forEach((n) => { n.textContent = SHOP[n.dataset.t] ?? ""; });
  $("heroImg").src = SHOP.hero.image;
  $("heroImg").alt = SHOP.hero.alt;
  $("flightImg").src = SHOP.flightImage.image;
  $("flightImg").alt = SHOP.flightImage.alt;
  $("ratingScore").textContent = SHOP.rating.score;
  $("ratingMeta").textContent = `${SHOP.rating.count} reviews · ${SHOP.rating.source}`;

  document.title = `${SHOP.name}, ${SHOP.street}, ${SHOP.place}${SHOP.sample ? " | Preview" : ""}`;
  $("ribbon").hidden = !SHOP.sample;
  $("ribbon").textContent = `Sample preview by ${SHOP.madeBy} — not ${SHOP.name}'s official website.`;
  document.querySelectorAll("[data-sample]").forEach((n) => { n.hidden = !SHOP.sample; });

  // OpenStreetMap embed on exact verified coordinates
  const dLat = 0.0045, dLng = 0.0065;
  const bbox = `${SHOP.lng - dLng},${SHOP.lat - dLat},${SHOP.lng + dLng},${SHOP.lat + dLat}`;
  $("map").src = `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${SHOP.lat},${SHOP.lng}`;

  // Links
  const wa = (text) => `https://wa.me/${SHOP.orderNumber}?text=${encodeURIComponent(text)}`;
  const links = {
    call: `tel:${SHOP.phone}`,
    directions: SHOP.directions,
    reviews: SHOP.reviews,
    whatsapp: wa(`Hello ${SHOP.name}, I'd like to ask about table availability and tonight's live performances.`),
  };
  for (const [key, href] of Object.entries(links)) {
    document.querySelectorAll(`[data-${key}]`).forEach((a) => {
      a.href = href;
      if (key !== "call") { a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  // Open / Closed live status (IST)
  const clock = (hhmm) => {
    const [hRaw, m] = hhmm.split(":").map(Number);
    const h = hRaw % 24;
    return `${h % 12 || 12}${m ? ":" + String(m).padStart(2, "0") : ""} ${h < 12 ? "AM" : "PM"}`;
  };
  const mins = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; };
  const showStatus = () => {
    const nowStr = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
    const now = mins(nowStr), open = mins(SHOP.open), close = mins(SHOP.close);
    const info = now < open || now >= close
      ? ["shut", `Closed now · Opens ${clock(SHOP.open)}`]
      : now >= close - 45
        ? ["soon", `Closing soon · ${clock(SHOP.close)}`]
        : ["open", `Open now · till ${clock(SHOP.close)}`];
    $("status").dataset.state = info[0];
    $("status").querySelector("span").textContent = info[1];
  };
  showStatus();
  setInterval(showStatus, 60000);

  // Bar Pours (split card)
  $("pourList").replaceChildren(...BAR_POURS.map((p) =>
    el("div", { className: "pour-row" },
      el("strong", { textContent: p.title }),
      el("span", { textContent: p.note }),
    )));

  // Venue Details ("wood-band" cards)
  $("detailGrid").replaceChildren(...DETAILS.map((d) => {
    const icon = el("div", { className: "d-icon" });
    icon.innerHTML = ICONS[d.icon] || ICONS.spark;
    return el("li", { className: "detail-tile" },
      icon,
      el("h3", { textContent: d.title }),
      el("div", { className: "d-tags" }, ...d.items.map((txt) => el("span", { textContent: txt }))),
    );
  }));

  // Shortlist / Order
  const all = new Map(MENU.flatMap((c) => c.items).map((i) => [i.name, i]));
  $("dishCountLink").textContent = `${all.size} dishes`;
  const cart = new Map();
  const count = () => [...cart.values()].reduce((a, b) => a + b, 0);
  const total = () => [...cart].reduce((a, [name, q]) => a + all.get(name).price * q, 0);

  let toastTimer;
  const toast = (text) => {
    $("toast").textContent = text;
    $("toast").classList.add("on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $("toast").classList.remove("on"), 1600);
  };

  const change = (name, by) => {
    const next = Math.min(20, (cart.get(name) || 0) + by);
    if (next <= 0) cart.delete(name); else cart.set(name, next);
    if (by > 0) toast(`Added ${name}`);
    refresh();
  };

  const control = (name) => {
    const box = el("span", { className: "qty" });
    box.dataset.dish = name;
    return box;
  };
  const paint = (box) => {
    const name = box.dataset.dish, q = cart.get(name) || 0;
    const button = (text, label, by) => {
      const b = el("button", { type: "button", textContent: text, onclick: () => change(name, by) });
      b.setAttribute("aria-label", label);
      return b;
    };
    box.replaceChildren(...(q
      ? [button("−", `Remove one ${name}`, -1), el("b", { textContent: q }), button("+", `Add one more ${name}`, 1)]
      : [button("Add", `Add ${name}`, 1)]));
    box.classList.toggle("has", q > 0);
  };

  const refresh = () => {
    document.querySelectorAll(".qty").forEach(paint);
    const n = count();
    $("trayLabel").textContent = n ? "Shortlist" : "Menu";
    $("trayTotal").textContent = n ? rupees(total()) : "";
    $("trayCount").textContent = n;
    $("trayCount").hidden = n === 0;
    $("trayBtn").classList.toggle("full", n > 0);
    $("desktopTray").hidden = n === 0;
    $("deskCount").textContent = n;
    $("deskTotal").textContent = rupees(total());
    if ($("order").open) drawOrder();
  };

  const openOrder = () => {
    if (!cart.size) { $("menu").scrollIntoView(); return; }
    $("order").showModal();
    drawOrder();
  };
  $("trayBtn").onclick = openOrder;
  $("desktopTray").onclick = openOrder;
  $("close").onclick = () => $("order").close();
  $("order").addEventListener("click", (e) => { if (e.target === $("order")) $("order").close(); });

  const writeMessage = () => {
    const mode = document.querySelector("input[name=mode]:checked").value;
    const name = $("name").value.trim();
    const lines = [...cart].map(([dish, q]) => `${q} × ${dish}  ${rupees(all.get(dish).price * q)}`);
    const text = [
      `${mode} shortlist for ${SHOP.name}`,
      name && `Name: ${name}`,
      "",
      ...lines,
      "",
      `Food estimate: ${rupees(total())}`,
    ].filter((l) => l !== false && l !== undefined).join("\n");
    $("send").href = wa(text);
    $("sendNote").textContent = SHOP.orderNumber
      ? "WhatsApp opens with your shortlist typed. Press send there."
      : "Sample preview: WhatsApp opens with your message typed and asks who to send it to. Once live, it goes straight to the venue.";
  };

  const drawOrder = () => {
    if (!cart.size) { $("order").close(); return; }
    $("lines").replaceChildren(...[...cart].map(([name, q]) => {
      const box = control(name);
      const li = el("li", {}, el("span", { textContent: name }), box, el("b", { textContent: rupees(all.get(name).price * q) }));
      paint(box);
      return li;
    }));
    $("sum").textContent = rupees(total());
    writeMessage();
  };
  $("name").oninput = writeMessage;
  document.querySelectorAll("input[name=mode]").forEach((r) => { r.onchange = writeMessage; });

  // Signature picks row
  $("pickGrid").replaceChildren(...FAVOURITES.map((f) => {
    const dish = all.get(f.name);
    return el("li", { className: "pick-box" },
      el("span", { className: "pick-badge", textContent: f.tag }),
      el("h3", { textContent: f.name }),
      el("p", { textContent: f.line }),
      el("div", { className: "pick-foot" },
        el("strong", { textContent: rupees(dish.price) }),
        control(f.name)));
  }));

  // Menu
  let current = MENU[0].id, vegOnly = false;
  const draw = () => {
    const q = $("search").value.trim().toLowerCase();
    const source = q ? MENU : MENU.filter((c) => c.id === current);
    const found = source.flatMap((c) => c.items).filter((i) => (!vegOnly || i.veg) && i.name.toLowerCase().includes(q));
    $("list").replaceChildren(...(found.length
      ? found.map((i) => {
          const mark = el("i", { className: "mark " + (i.veg ? "veg" : "non") });
          mark.setAttribute("role", "img");
          mark.setAttribute("aria-label", i.veg ? "Vegetarian" : "Non-vegetarian");
          return el("li", {}, mark, el("span", { className: "dish", textContent: i.name }), el("span", { className: "price", textContent: rupees(i.price) }), control(i.name));
        })
      : [el("li", { className: "empty", textContent: vegOnly ? "No vegetarian items in this section. Try another category or turn Veg only off." : "No matching dish found. Try a shorter word." })]));
    $("list").querySelectorAll(".qty").forEach(paint);
    [...$("chips").children].forEach((b) => b.setAttribute("aria-selected", String(!q && b.dataset.id === current)));
  };

  $("chips").replaceChildren(...MENU.map((c) => {
    const b = el("button", {
      type: "button",
      textContent: c.title,
      onclick: () => {
        current = c.id;
        $("search").value = "";
        draw();
        b.scrollIntoView({ inline: "center", block: "nearest" });
      },
    });
    b.setAttribute("role", "tab");
    b.dataset.id = c.id;
    return b;
  }));
  $("search").oninput = draw;
  $("veg").onclick = () => {
    vegOnly = !vegOnly;
    $("veg").setAttribute("aria-pressed", String(vegOnly));
    draw();
  };

  $("copy").onclick = async () => {
    try { await navigator.clipboard.writeText(`${SHOP.name}, ${SHOP.address}`); toast("Address copied"); }
    catch { toast("Press and hold the address to copy it"); }
  };

  draw();
  refresh();
})();
