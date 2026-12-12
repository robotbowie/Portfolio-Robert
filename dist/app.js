const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
if (!reducedMotion.matches && "IntersectionObserver" in window && "animate" in Element.prototype) {
  const reveals = new Set();
  const observer = new IntersectionObserver(entries => {
    for (const [index, { target }] of entries.filter(entry => entry.isIntersecting).entries()) {
      observer.unobserve(target);
      if (reducedMotion.matches) continue;
      const animation = target.animate(
        [{ opacity: .35, translate: "0 26px" }, { opacity: 1, translate: "0 0" }],
        { duration: 520, delay: Math.min(index, 4) * 45, easing: "cubic-bezier(.22,1,.36,1)", fill: "backwards" },
      );
      reveals.add(animation);
      animation.finished.then(() => reveals.delete(animation), () => reveals.delete(animation));
    }
  }, { rootMargin: "0px 0px -5% 0px" });
  const revealTargets = [
    ".cover-text > *", ".system-study", ".about h2", ".about-copy p", ".evidence a",
    ".paper h2", ".archive-controls", ".project-card", ".skills > h2", ".skill-group",
    ".career > h2", ".roles li", ".education > h2", ".degree-card",
    ".contact-panel > h2", ".contact-card", ".colophon",
  ];
  document.querySelectorAll(revealTargets.join(",")).forEach(element => observer.observe(element));
  reducedMotion.addEventListener("change", event => {
    if (!event.matches) return;
    observer.disconnect();
    for (const animation of reveals) animation.cancel();
  });
}
const traceSteps = {
  interface: "I build web and mobile interfaces with React, Next.js, and React Native.",
  services: "I build Python and Java services that connect the application to databases, queues, and cloud infrastructure.",
  ai: "I integrate language models with retrieval, structured outputs, and evaluation so teams can check how they behave in production.",
};
const traceButtons = [...document.querySelectorAll("[data-trace]")];
const traceDescription = document.querySelector("#trace-description");
for (const button of traceButtons) {
  button.addEventListener("click", () => {
    for (const choice of traceButtons) choice.setAttribute("aria-pressed", String(choice === button));
    traceDescription.textContent = traceSteps[button.dataset.trace];
  });
}

const projectFilters = [...document.querySelectorAll("[data-project-filter]")];
const caseStudies = [...document.querySelectorAll("[data-project-group]")];
const archiveCount = document.querySelector("#archive-count");
const cardAnimations = new Map();
function filterProjects(filter, animate = false) {
  const previous = new Map();
  if (animate && !reducedMotion.matches) {
    for (const card of caseStudies) {
      if (!card.hidden) previous.set(card, card.getBoundingClientRect());
    }
  }
  for (const animation of cardAnimations.values()) animation.cancel();
  cardAnimations.clear();
  let count = 0;
  for (const project of caseStudies) {
    project.hidden = filter !== "all" && !project.dataset.projectGroup.split(" ").includes(filter);
    if (!project.hidden) count++;
  }
  for (const button of projectFilters) button.setAttribute("aria-pressed", String(button.dataset.projectFilter === filter));
  archiveCount.textContent = count === 1 ? "1 project" : `${count} projects`;
  if (!previous.size) return;
  const visible = caseStudies.filter(card => !card.hidden).map(card => [card, card.getBoundingClientRect()]);
  for (const [card, bounds] of visible) {
    const before = previous.get(card);
    const x = before ? before.left - bounds.left : 0;
    const y = before ? before.top - bounds.top : 14;
    if (before && x === 0 && y === 0) continue;
    const animation = card.animate([
      { transform: `translate(${x}px, ${y}px)`, opacity: before ? 1 : 0 },
      { transform: "translate(0, 0)", opacity: 1 },
    ], { duration: 380, easing: "cubic-bezier(.2,.8,.2,1)" });
    cardAnimations.set(card, animation);
    animation.onfinish = () => cardAnimations.delete(card);
  }
}
for (const button of projectFilters) button.addEventListener("click", () => {
  if (button.getAttribute("aria-pressed") !== "true") filterProjects(button.dataset.projectFilter, true);
});

function openLinkedCase(hash = location.hash) {
  const target = document.getElementById(hash.slice(1));
  if (!(target instanceof HTMLDetailsElement)) return;
  const project = target.closest(".project-card");
  if (!project) return;
  if (project.hidden) {
    filterProjects("all");
    requestAnimationFrame(() => target.scrollIntoView({ block: "start" }));
  }
  target.open = true;
}
window.addEventListener("hashchange", () => openLinkedCase());
document.querySelector("main").addEventListener("click", event => {
  const link = event.target.closest('a[href^="#project-"]');
  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) openLinkedCase(link.hash);
});
openLinkedCase();
document.querySelector("#year").textContent = new Date().getFullYear();

const assistantPanel = document.querySelector("#assistant-panel");
const assistantLauncher = document.querySelector("#assistant-launcher");
const assistantClose = document.querySelector(".assistant-close");
const assistantForm = document.querySelector("#assistant-form");
const assistantInput = document.querySelector("#assistant-input");
const assistantMessages = document.querySelector("#assistant-messages");
const assistantThinking = document.querySelector("#assistant-thinking");
const guideContext = document.querySelector("#assistant-guide-context");
const guideLink = document.querySelector("#assistant-guide-next");
const robotAvatar = assistantLauncher.querySelector(".bot-avatar");
const robotDock = assistantLauncher.closest(".assistant-root");
const sectionLinks = document.querySelectorAll(".mast nav a");
const guideStops = [
  { id: "top", name: "Home", label: "Back to Home" },
  { id: "about", name: "About", label: "Get to know Robert" },
  { id: "case-studies", name: "Projects", label: "Explore the projects" },
  { id: "stack", name: "Tech Stack", label: "See the tech stack" },
  { id: "experience", name: "Careers", label: "Browse the career timeline" },
  { id: "education", name: "Education", label: "See Robert’s education" },
  { id: "contact", name: "Contact", label: "Get in touch" },
].map(stop => ({ ...stop, section: document.getElementById(stop.id) }));
let guideDestination;
let lastGuideSection;
let lastScrollY = window.scrollY;
let guideFrame = 0;
let settleRobot = 0;
let greeting;
let robotDrag;
let ignoreDragClick = false;
let dockGlide;
let dockLift;

function updateRobotDock() {
  if (robotDrag) return;
  const start = guideStops[0].section.offsetTop;
  const progress = Math.min(1, Math.max(0, (window.scrollY - start) / (window.innerHeight * .58)));
  const centerLift = Math.max(0, (window.innerHeight - assistantLauncher.offsetHeight) / 2 - dockInset);
  const lift = Math.round(progress * centerLift);
  if (lift === dockLift) return;
  dockLift = lift;
  robotDock.style.setProperty("--dock-lift", `${lift}px`);
}
let dockInset = parseFloat(getComputedStyle(robotDock).getPropertyValue("--dock-inset")) || 0;

assistantLauncher.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  ignoreDragClick = false;
  const visible = assistantLauncher.getBoundingClientRect();
  dockGlide?.cancel();
  const dock = robotDock.getBoundingClientRect();
  robotDrag = {
    id: event.pointerId, startX: event.clientX, startY: event.clientY,
    gripX: event.clientX - visible.left, gripY: event.clientY - visible.top,
    dock, width: visible.width, height: visible.height,
    moved: false,
  };
  assistantLauncher.style.setProperty("--drag-x", `${visible.left - dock.left}px`);
  assistantLauncher.style.setProperty("--drag-y", `${visible.top - dock.top}px`);
  robotDock.style.setProperty("--drag-bottom", `${window.innerHeight - dock.bottom}px`);
  robotDock.classList.add("is-dragging");
  assistantLauncher.setPointerCapture(event.pointerId);
});

function robotDragPosition(event) {
  const { width, height, gripX, gripY } = robotDrag;
  return {
    left: Math.min(Math.max(0, window.innerWidth - width), Math.max(0, event.clientX - gripX)),
    top: Math.min(Math.max(0, window.innerHeight - height), Math.max(0, event.clientY - gripY)),
    width,
  };
}

window.addEventListener("pointermove", event => {
  if (robotDrag?.id !== event.pointerId) return;
  if (!robotDrag.moved && Math.hypot(event.clientX - robotDrag.startX, event.clientY - robotDrag.startY) < 5) return;
  robotDrag.moved = true;
  const target = robotDragPosition(event);
  const { dock } = robotDrag;
  assistantLauncher.style.setProperty("--drag-x", `${target.left - dock.left}px`);
  assistantLauncher.style.setProperty("--drag-y", `${target.top - dock.top}px`);
}, { passive: true });

function glideRobotTo(side) {
  const visible = assistantLauncher.getBoundingClientRect();
  dockGlide?.cancel();
  robotDock.classList.remove("is-dragging");
  robotDock.style.removeProperty("--drag-bottom");
  robotDock.dataset.dock = side;
  assistantLauncher.style.removeProperty("--drag-x");
  assistantLauncher.style.removeProperty("--drag-y");
  const dock = robotDock.getBoundingClientRect();
  const dx = visible.left - dock.left;
  const dy = visible.top - dock.top;
  if (!reducedMotion.matches && Math.hypot(dx, dy) > 1) {
    dockGlide = assistantLauncher.animate([
      { translate: `${dx}px ${dy}px` },
      { translate: "0px 0px" },
    ], { duration: 480, easing: "cubic-bezier(.18,.86,.24,1)" });
  }
}

function finishRobotDrag(event) {
  if (robotDrag?.id !== event.pointerId) return;
  let side = robotDock.dataset.dock || "right";
  if (robotDrag.moved) {
    ignoreDragClick = true;
    if (event.type === "pointerup") {
      const target = robotDragPosition(event);
      side = target.left + target.width / 2 < window.innerWidth / 2 ? "left" : "right";
    }
  }
  robotDrag = undefined;
  glideRobotTo(side);
  updateRobotDock();
}
window.addEventListener("pointerup", finishRobotDrag);
window.addEventListener("pointercancel", finishRobotDrag);
assistantLauncher.addEventListener("lostpointercapture", finishRobotDrag);
assistantLauncher.addEventListener("keydown", event => {
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  glideRobotTo(event.key === "ArrowLeft" ? "left" : "right");
});

function updateGuide() {
  const stops = guideStops.filter(stop => stop.section && !stop.section.hidden);
  const readingLine = window.innerHeight * .37;
  let index = stops.findLastIndex(stop => stop.section.getBoundingClientRect().top <= readingLine);
  index = Math.max(index, 0);
  if (window.scrollY > 0 && document.documentElement.scrollHeight - window.innerHeight - window.scrollY < 4) {
    index = stops.length - 1;
  }
  const current = stops[index];
  if (lastGuideSection === current.id) return;
  lastGuideSection = current.id;
  for (const link of sectionLinks) {
    if (link.hash === `#${current.id}`) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  guideDestination = stops[(index + 1) % stops.length];
  guideContext.textContent = current.id === "top" ? "Just getting started?" : `You’re viewing ${current.name}.`;
  guideLink.textContent = guideDestination.label;
  guideLink.href = `#${guideDestination.id}`;
}

function reactToScroll() {
  guideFrame = 0;
  const y = window.scrollY;
  const movement = y - lastScrollY;
  lastScrollY = y;
  updateRobotDock();
  updateGuide();
  if (!movement || robotDrag || !assistantPanel.hidden || reducedMotion.matches) return;
  const lean = Math.max(-12, Math.min(12, movement * -.18));
  robotAvatar.style.setProperty("--scroll-lift", `${-Math.min(18, Math.abs(movement) * .28)}px`);
  robotAvatar.style.setProperty("--scroll-lean", `${lean}deg`);
  window.clearTimeout(settleRobot);
  settleRobot = window.setTimeout(resetRobotPose, 150);
}

function resetRobotPose() {
  robotAvatar.style.removeProperty("--scroll-lift");
  robotAvatar.style.removeProperty("--scroll-lean");
}

window.addEventListener("scroll", () => {
  if (!guideFrame) guideFrame = requestAnimationFrame(reactToScroll);
}, { passive: true });
window.addEventListener("resize", () => {
  dockInset = parseFloat(getComputedStyle(robotDock).getPropertyValue("--dock-inset")) || 0;
  updateGuide();
  updateRobotDock();
});
reducedMotion.addEventListener("change", () => {
  resetRobotPose();
  greeting?.cancel();
  dockGlide?.cancel();
  for (const animation of cardAnimations.values()) animation.cancel();
  cardAnimations.clear();
});
updateGuide();
updateRobotDock();

function setAssistantOpen(open, returnFocus = true) {
  assistantPanel.inert = !open;
  assistantPanel.hidden = !open;
  assistantLauncher.setAttribute("aria-expanded", String(open));
  resetRobotPose();
  if (open) {
    updateGuide();
    refreshAssistantConnection();
    guideLink.focus({ preventScroll: true });
    if (!reducedMotion.matches) {
      greeting?.cancel();
      greeting = robotAvatar.animate([
        { transform: "translateY(0) rotate(0)" },
        { transform: "translateY(-16px) rotate(-9deg)", offset: .34 },
        { transform: "translateY(-7px) rotate(6deg)", offset: .7 },
        { transform: "translateY(0) rotate(0)" },
      ], { duration: 610, easing: "ease-out" });
    }
  } else if (returnFocus) assistantLauncher.focus({ preventScroll: true });
}

assistantLauncher.addEventListener("click", event => {
  if (ignoreDragClick && event.detail) {
    ignoreDragClick = false;
    return;
  }
  setAssistantOpen(assistantPanel.hidden);
});
assistantClose.addEventListener("click", () => setAssistantOpen(false));
const contactOmega = document.querySelector("[data-open-omega]");
contactOmega.hidden = false;
contactOmega.addEventListener("click", () => {
  if (assistantPanel.hidden) setAssistantOpen(true);
  assistantInput.focus({ preventScroll: true });
});
const copyEmail = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("#copy-status");
copyEmail.hidden = !navigator.clipboard?.writeText;
copyEmail.addEventListener("click", async () => {
  const address = document.querySelector(".contact-email .contact-action span").textContent.trim();
  try {
    await navigator.clipboard.writeText(address);
    copyStatus.textContent = "Email copied.";
  } catch {
    copyStatus.textContent = "Copy unavailable. You can select the address or open your email app.";
  }
});
guideLink.addEventListener("click", () => {
  if (!guideDestination) return;
  setAssistantOpen(false, false);
  guideDestination.section.tabIndex = -1;
  guideDestination.section.focus({ preventScroll: true });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !assistantPanel.hidden && !document.querySelector("dialog[open]")) {
    setAssistantOpen(false);
  }
});

function addAssistantMessage(text, sender, link) {
  const row = document.createElement("div");
  row.className = sender === "user" ? "user-message" : "bot-message";
  if (sender === "bot") {
    const mark = document.createElement("img");
    mark.className = "message-bot-mark";
    mark.src = "omega-mark.svg";
    mark.alt = "";
    row.append(mark);
  }
  const bubble = document.createElement("div");
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  bubble.append(paragraph);
  if (link) {
    const action = document.createElement("a");
    action.className = "assistant-reply-link";
    action.href = link.href;
    action.textContent = link.label;
    action.addEventListener("click", event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      openLinkedCase(action.hash);
      setAssistantOpen(false, false);
    });
    bubble.append(action);
  }
  row.append(bubble);
  assistantMessages.insertBefore(row, assistantThinking);
  let top = assistantMessages.scrollHeight;
  if (sender === "bot" && row.offsetHeight > assistantMessages.clientHeight) {
    top = assistantMessages.scrollTop + row.getBoundingClientRect().top - assistantMessages.getBoundingClientRect().top - 10;
  }
  assistantMessages.scrollTo({ top, behavior: reducedMotion.matches ? "instant" : "smooth" });
}

const assistantStatus = document.querySelector("#assistant-status");
const assistantNote = document.querySelector(".assistant-note");
const assistantSend = assistantForm.querySelector('button[type="submit"]');
const assistantHistory = [];
let awaitingReply = false;
let modelAvailable = false;
let assistantConnectionCheck;

function refreshAssistantConnection() {
  if (assistantConnectionCheck) return assistantConnectionCheck;
  assistantConnectionCheck = (async () => {
    let connection;
    try {
      const response = await fetch("/api/assistant", {
        cache: "no-store", signal: AbortSignal.timeout(2200),
      });
      if (response.ok) connection = await response.json();
    } catch {
      // The hosted static portfolio can answer locally without this endpoint.
    }
    modelAvailable = connection?.available === true;
    assistantNote.textContent = connection?.provider === "local" && modelAvailable
      ? "Your questions stay on this computer."
      : connection?.provider === "openai" && modelAvailable
        ? "Questions that need the live model are sent to the AI service."
        : "Ask about Robert’s work, projects, or availability.";
    if (!awaitingReply) assistantStatus.textContent = modelAvailable ? "Ready to chat" : "Portfolio Q&A";
  })().finally(() => { assistantConnectionCheck = undefined; });
  return assistantConnectionCheck;
}
refreshAssistantConnection();

function showPortfolioFallback(messages) {
  assistantStatus.textContent = "Portfolio Q&A";
  addAssistantMessage(portfolioReplies.offlineReply(messages), "bot");
}

async function submitAssistantQuestion(question) {
  const clean = question.trim();
  if (!clean || awaitingReply) return;
  awaitingReply = true;
  assistantSend.disabled = true;
  assistantInput.value = "";
  assistantStatus.textContent = "Thinking…";
  assistantThinking.hidden = false;
  robotDock.toggleAttribute("data-thinking", true);
  addAssistantMessage(clean, "user");

  const userTurn = { role: "user", content: clean };
  const messages = [...assistantHistory.slice(-8), userTurn];
  try {
    const knownReply = portfolioReplies.answer(messages);
    if (knownReply) {
      // Give instant local answers time to show the same feedback as a model reply.
      if (!reducedMotion.matches) await new Promise(resolve => setTimeout(resolve, 480));
      assistantHistory.splice(0, assistantHistory.length, ...messages, { role: "assistant", content: knownReply.reply.slice(0, 1200) });
      addAssistantMessage(knownReply.reply, "bot", knownReply.link);
      assistantStatus.textContent = modelAvailable ? "Ready to chat" : "Portfolio Q&A";
      return;
    }
    if (assistantConnectionCheck) await assistantConnectionCheck;
    if (!modelAvailable) {
      showPortfolioFallback(messages);
      return;
    }
    const response = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages }),
      signal: AbortSignal.timeout(90_000),
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || typeof data?.reply !== "string") {
      if ([404, 405, 501, 503].includes(response.status) || response.ok) modelAvailable = false;
      showPortfolioFallback(messages);
      return;
    }
    assistantHistory.splice(0, assistantHistory.length, ...messages, { role: "assistant", content: data.reply.slice(0, 1200) });
    addAssistantMessage(data.reply, "bot");
    assistantStatus.textContent = "Ready to chat";
  } catch {
    showPortfolioFallback(messages);
  } finally {
    awaitingReply = false;
    assistantThinking.hidden = true;
    robotDock.removeAttribute("data-thinking");
    assistantSend.disabled = false;
    if (!assistantPanel.hidden && document.activeElement === document.body) assistantInput.focus();
  }
}

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitAssistantQuestion(assistantInput.value);
});
document.querySelectorAll(".assistant-suggestions [data-question]").forEach((button) => {
  button.addEventListener("click", () => submitAssistantQuestion(button.dataset.question));
});

for (const card of caseStudies) {
  const title = card.querySelector(".case-name").textContent;
  const shortcut = document.createElement("button");
  shortcut.type = "button";
  shortcut.className = "case-action case-ask";
  shortcut.textContent = "Ask Omega";
  shortcut.setAttribute("aria-label", `Ask Omega about how ${title} was developed`);
  shortcut.setAttribute("aria-controls", "assistant-panel");
  shortcut.addEventListener("click", () => {
    if (assistantPanel.hidden) setAssistantOpen(true);
    assistantInput.value = `How was ${title} developed?`;
    assistantInput.focus({ preventScroll: true });
  });
  card.querySelector(".case-links").append(shortcut);
}
