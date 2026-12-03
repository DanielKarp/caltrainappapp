const $ = <T extends HTMLElement = HTMLElement>(selector: string) =>
  document.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => [
  ...document.querySelectorAll<T>(selector),
];
// Storage can be unavailable in private/restricted browser contexts.
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Keep this visit functional. */
  }
};
let toastTimeout: ReturnType<typeof setTimeout>;
function toast(message: string) {
  const el = $("#toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    el.hidden = true;
  }, 5000);
}
let favorites: string[] = [];
try {
  const saved: unknown = JSON.parse(read("caltrain-favorites") || "[]");
  if (Array.isArray(saved))
    favorites = saved.filter((id): id is string => typeof id === "string");
} catch {
  /* Recover malformed storage. */
}
const cards = all<HTMLElement>(".app-card");
let platform = "all";
function filterApps() {
  const query = $<HTMLInputElement>("#search").value.trim().toLowerCase();
  let visible = 0;
  cards.forEach((card) => {
    const matchesPlatform =
      platform === "all" ||
      (platform === "Favorites"
        ? favorites.includes(card.dataset.id!)
        : card.dataset.platform!.split(" ").includes(platform));
    card.hidden = !matchesPlatform || !card.dataset.name!.includes(query);
    if (!card.hidden) visible++;
  });
  $("#results-count").textContent =
    `${visible} ${visible === 1 ? "app" : "apps"} on the platform. The train platform.`;
  $("#empty-state").hidden = visible > 0;
}
function renderFavorites() {
  all<HTMLButtonElement>("[data-vote]").forEach((button) => {
    const selected = favorites.includes(button.dataset.vote!);
    button.setAttribute("aria-pressed", String(selected));
    button.querySelector(".vote-count")!.textContent = selected ? "1" : "0";
  });
}
all<HTMLButtonElement>("[data-vote]").forEach((button) =>
  button.addEventListener("click", () => {
    const id = button.dataset.vote!;
    favorites = favorites.includes(id)
      ? favorites.filter((value) => value !== id)
      : [...favorites, id];
    write("caltrain-favorites", JSON.stringify(favorites));
    renderFavorites();
    filterApps();
  }),
);
function selectFilter(value: string) {
  platform = value;
  all<HTMLButtonElement>("[data-filter]").forEach((button) => {
    const active = button.dataset.filter === value;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  filterApps();
}
all<HTMLButtonElement>("[data-filter]").forEach((button) =>
  button.addEventListener("click", () => selectFilter(button.dataset.filter!)),
);
$("#search").addEventListener("input", filterApps);
$("#clear-filters").addEventListener("click", () => {
  $<HTMLInputElement>("#search").value = "";
  selectFilter("all");
});
renderFavorites();
$("#random-app").addEventListener("click", () => {
  $<HTMLInputElement>("#search").value = "";
  selectFilter("all");
  const card = cards[Math.floor(Math.random() * cards.length)];
  card.scrollIntoView({
    block: "center",
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
  const link = card.querySelector<HTMLAnchorElement>("h3 a")!;
  link.focus({ preventScroll: true });
  toast(
    `The algorithm has chosen ${link.textContent?.trim()}. A tiny committee of imaginary conductors has reached a unanimous decision. 🚆`,
  );
});
const menuButton = $<HTMLButtonElement>(".mobile-menu");
function closeMenu() {
  $("#navigation").classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation");
}
menuButton.addEventListener("click", () => {
  const open = $("#navigation").classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation",
  );
});
all(".nav-links a").forEach((link) =>
  link.addEventListener("click", closeMenu),
);
$("#slop-toggle").addEventListener("click", () => {
  const enabled = document.body.classList.toggle("extra-slop");
  $("#slop-toggle").setAttribute(
    "aria-label",
    enabled ? "Turn off extra slop" : "Turn on extra slop",
  );
  $("#slop-toggle").setAttribute("aria-pressed", String(enabled));
  toast(
    enabled
      ? "Slop temperature: 2.0. The gradients have achieved consciousness."
      : "Slop restored to an irresponsible baseline.",
  );
});
$("#billing-toggle").addEventListener("click", () => {
  const annual = $("#billing-toggle").getAttribute("aria-checked") !== "true";
  $("#billing-toggle").setAttribute("aria-checked", String(annual));
  toast(
    annual
      ? "Annual total: still $0. Your CFO is going to love us."
      : "Monthly total: $0. Recurring disruption.",
  );
});
all<HTMLButtonElement>("[data-plan]").forEach((button) =>
  button.addEventListener("click", () =>
    toast(
      `${button.dataset.plan} activated emotionally. Every feature is already free. No payment needed.`,
    ),
  ),
);
const cookie = $("#cookie-banner");
if (read("caltrain-cookie-dismissed")) cookie.hidden = true;
all("[data-dismiss-cookie]").forEach((button) =>
  button.addEventListener("click", () => {
    cookie.hidden = true;
    write("caltrain-cookie-dismissed", "yes");
  }),
);
const concepts = [
  "Railly — It’s giving on-time.",
  "CaltrAIn — The AI was in the name all along.",
  "Trackrly — We disrupted the vowels.",
  "PeninsulaGPT — Your commute, hallucinated.",
  "ChooChoo.ai — Pre-seed. Post-platform.",
  "Railationship — It’s complicated.",
  "CaltrainAppAppApp — An app for this app.",
  "DelayOS — Wait smarter, not harder.",
];
let previousConcept = -1;
$("#generate").addEventListener("click", () => {
  let index = Math.floor(Math.random() * concepts.length);
  if (index === previousConcept) index = (index + 1) % concepts.length;
  previousConcept = index;
  $("#generated-name").textContent = concepts[index];
});
const panel = $("#chat-panel");
const chatToggle = $("#chat-toggle");
function setChat(open: boolean) {
  panel.hidden = !open;
  chatToggle.setAttribute("aria-expanded", String(open));
  if (open) $("#chat-input").focus();
  else chatToggle.focus();
}
chatToggle.addEventListener("click", () => setChat(panel.hidden));
$("#close-chat").addEventListener("click", () => setChat(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!panel.hidden) setChat(false);
    closeMenu();
  }
});
let replyIndex = 0;
const replies = [
  "Great question. Have you tried downloading another Caltrain app? Our research suggests that is the entire economy.",
  "I ran that through our proprietary rail-gorithm. The answer is: check the actual app. I bring prepared jokes and the confidence of a man blocking the train doors. 🧍",
  "Let’s circle back after the next station. For real schedules, visit caltrain.com or one of the apps above.",
  "We are leveraging cross-platform commuter synergies to deliver unprecedented waiting. Our Head of Benches has called this a sit-down opportunity. 🪑",
  "I asked the train to arrive sooner. It left me on read. We are now exploring a strategic partnership with patience. 🫠",
];
$("#chat-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = $<HTMLInputElement>("#chat-input");
  const text = input.value.trim();
  if (!text) return;
  const log = $("#chat-log");
  for (const [content, className] of [
    [text, "user-message"],
    [replies[replyIndex++ % replies.length], "bot-message"],
  ]) {
    const p = document.createElement("p");
    p.className = className;
    p.textContent = content;
    log.appendChild(p);
  }
  input.value = "";
  log.scrollTop = log.scrollHeight;
});
