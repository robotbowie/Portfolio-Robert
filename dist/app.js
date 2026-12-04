const stageInfo = {
  request: { index: "STAGE / 01", title: "Start with the user’s intent.", copy: "Turn a natural language request into a clear task, validate what is needed, and keep the interaction moving with a useful response.", question: "What does the person need to accomplish?" },
  context: { index: "STAGE / 02", title: "Bring the right context.", copy: "Retrieve relevant, current information from trusted sources and pass only the useful context into the next step.", question: "What information should the system rely on?" },
  action: { index: "STAGE / 03", title: "Give the model a safe way to act.", copy: "Connect bounded tools to real application workflows. Validate inputs, keep permissions explicit, and make failures recoverable.", question: "What should the assistant be allowed to do?" },
  quality: { index: "STAGE / 04", title: "Check the result, then learn.", copy: "Evaluate useful outcomes, trace each step, and build a feedback loop that helps the experience become more dependable.", question: "How will we know this is working well?" }
};

const stageButtons = [...document.querySelectorAll(".stage")];
function activateStage(key) {
  const info = stageInfo[key];
  if (!info) return;
  stageButtons.forEach((button) => {
    const active = button.dataset.stage === key;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  document.querySelector(".pipeline-track span").style.width = `${(Object.keys(stageInfo).indexOf(key) + 1) * 25}%`;
  document.querySelector("#detail-number").textContent = info.index;
  document.querySelector("#detail-title").textContent = info.title;
  document.querySelector("#detail-copy").textContent = info.copy;
  document.querySelector("#detail-question").textContent = info.question;
}
stageButtons.forEach((button) => button.addEventListener("click", () => activateStage(button.dataset.stage)));

const grid = document.querySelector("#project-grid");
const projects = Array.isArray(window.portfolioProjects) ? window.portfolioProjects : [];
function safeLink(link) {
  const anchor = document.createElement("a");
  anchor.href = link.href;
  anchor.textContent = link.label;
  anchor.className = "project-link";
  if (/^https?:/.test(link.href)) { anchor.target = "_blank"; anchor.rel = "noreferrer"; }
  return anchor;
}
function renderProject(project) {
  const card = document.createElement("article");
  card.className = "project-card";
  const visual = document.createElement("div");
  visual.className = "project-visual";
  visual.setAttribute("aria-hidden", "true");
  const mark = document.createElement("div");
  mark.className = "empty-visual-mark";
  mark.textContent = "✳";
  const coord = document.createElement("span");
  coord.className = "project-coord mono";
  coord.textContent = `CASE STUDY / ${project.kind || "BUILD"}`;
  visual.append(mark, coord);
  const copy = document.createElement("div");
  copy.className = "project-card-copy";
  const kind = document.createElement("p"); kind.className = "project-kind"; kind.textContent = project.kind || "PROJECT";
  const title = document.createElement("h3"); title.textContent = project.title;
  const summary = document.createElement("p"); summary.textContent = project.summary;
  const tags = document.createElement("div"); tags.className = "tag-row";
  (project.stack || []).forEach((name) => { const tag = document.createElement("span"); tag.textContent = name; tags.append(tag); });
  copy.append(kind, title, summary, tags);
  if (project.outcome) { const outcome = document.createElement("p"); outcome.className = "project-outcome"; outcome.textContent = project.outcome; copy.append(outcome); }
  if (Array.isArray(project.links) && project.links.length) { const links = document.createElement("div"); links.className = "project-links"; project.links.forEach((link) => links.append(safeLink(link))); copy.append(links); }
  card.append(visual, copy);
  return card;
}
if (projects.length) projects.forEach((project) => grid.append(renderProject(project)));
else {
  const template = document.querySelector("#empty-project-template");
  for (let i = 0; i < 3; i += 1) grid.append(template.content.cloneNode(true));
}
document.querySelector("#year").textContent = new Date().getFullYear();

const assistantPanel = document.querySelector("#assistant-panel");
const assistantLauncher = document.querySelector("#assistant-launcher");
const assistantClose = document.querySelector(".assistant-close");
const assistantForm = document.querySelector("#assistant-form");
const assistantInput = document.querySelector("#assistant-input");
const assistantMessages = document.querySelector("#assistant-messages");

function setAssistantOpen(open) {
  assistantPanel.hidden = !open;
  assistantLauncher.setAttribute("aria-expanded", String(open));
  if (open) {
    assistantInput.focus();
    assistantRoot.classList.add("is-waving");
    window.setTimeout(() => assistantRoot.classList.remove("is-waving"), 1100);
  } else assistantLauncher.focus();
}

assistantLauncher.addEventListener("click", () => setAssistantOpen(assistantPanel.hidden));
assistantClose.addEventListener("click", () => setAssistantOpen(false));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !assistantPanel.hidden) setAssistantOpen(false);
});

function addAssistantMessage(text, sender, link) {
  const row = document.createElement("div");
  row.className = sender === "user" ? "user-message" : "bot-message";
  if (sender !== "user") {
    const mark = document.createElement("span");
    mark.className = "message-bot-mark";
    mark.setAttribute("aria-hidden", "true");
    mark.textContent = "✳";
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
    bubble.append(action);
  }
  row.append(bubble);
  assistantMessages.append(row);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function answerFor(question) {
  const q = question.toLowerCase();
  if (/career|experience|role|company|history/.test(q) && /education|degree|university|school/.test(q)) return {
    text: "Robert has 9+ years across software and data engineering, from Sketch Development through BairesDev and Diffco to his most recent role at AnchorStackTech. He earned a B.S. in Computer Science and Mathematics from the University of Houston–Downtown in 2016.",
    link: { label: "View career & education", href: "#experience" }
  };
  if (/education|degree|university|school/.test(q)) return {
    text: "Robert earned a B.S. in Computer Science and Mathematics from the University of Houston–Downtown in 2016.",
    link: { label: "See education", href: "#experience" }
  };
  if (/career|experience|role|company|history/.test(q)) return {
    text: "Robert has 9+ years across software and data engineering. His path includes Sketch Development, BairesDev, Diffco, and most recently AnchorStackTech.",
    link: { label: "View career & education", href: "#experience" }
  };
  if (/project|portfolio|demo|work sample/.test(q)) return {
    text: "The project area is ready for real case studies. Details are still being added, so I won’t invent project examples.",
    link: { label: "See project slots", href: "#work" }
  };
  if (/contact|email|reach|hire/.test(q)) return {
    text: "You can reach Robert by email. The contact link will open your email app.",
    link: { label: "Email Robert", href: "mailto:robert.bow209@outlook.com" }
  };
  if (/ai|python|build|backend|assistant|system/.test(q)) return {
    text: "This portfolio focuses on Python-first AI engineering, useful assistants, and dependable backend systems. The assistant-flow diagram is an illustrative blueprint, not a shipped project.",
    link: { label: "Explore the systems view", href: "#approach" }
  };
  return {
    text: "I can point you to Robert’s AI engineering approach, project slots, career history, education, or contact details. Try one of the suggested questions below."
  };
}

function submitAssistantQuestion(question) {
  const clean = question.trim();
  if (!clean) return;
  addAssistantMessage(clean, "user");
  const answer = answerFor(clean);
  addAssistantMessage(answer.text, "bot", answer.link);
  assistantInput.value = "";
  assistantInput.focus();
}

assistantForm.addEventListener("submit", (event) => {
  event.preventDefault();
  submitAssistantQuestion(assistantInput.value);
});
document.querySelectorAll(".assistant-suggestions [data-question]").forEach((button) => {
  button.addEventListener("click", () => submitAssistantQuestion(button.dataset.question));
});

const assistantRoot = document.querySelector(".assistant-root");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const robotGestures = ["is-waving", "is-hopping", "is-looking"];
function scheduleRobotGesture() {
  if (reducedMotion.matches) return;
  const delay = 5200 + Math.random() * 3600;
  window.setTimeout(() => {
    if (!reducedMotion.matches && document.visibilityState === "visible") {
      const gesture = robotGestures[Math.floor(Math.random() * robotGestures.length)];
      assistantRoot.classList.add(gesture);
      window.setTimeout(() => assistantRoot.classList.remove(gesture), 1100);
    }
    scheduleRobotGesture();
  }, delay);
}
reducedMotion.addEventListener("change", (event) => {
  if (!event.matches) scheduleRobotGesture();
});
scheduleRobotGesture();
