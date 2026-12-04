"use strict";
(() => {
    const replies = {
        approach: {
            text: "Robert’s AI workflow starts with the request, retrieves relevant context, gives the model bounded tools, and checks the result before delivery.",
            label: "Explore the AI workflow",
            section: "#approach",
        },
        stack: {
            text: "Python, FastAPI, and Django for services. TypeScript and Node.js for full-stack work. PostgreSQL, AWS, and Docker for the systems around them.",
            label: "See the engineering stack",
            section: "#stack",
        },
        career: {
            text: "Robert has 9+ years across software and data engineering. His recent backend work at AnchorStackTech reduced p95 data latency by 32%.",
            label: "View career and education",
            section: "#experience",
        },
    };
    const answer = document.querySelector("#robot-answer");
    const card = document.querySelector(".robot-card");
    const motionAllowed = matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)");
    if (card) {
        const resetTilt = () => {
            card.style.removeProperty("--tilt-x");
            card.style.removeProperty("--tilt-y");
        };
        card.addEventListener("pointermove", (event) => {
            if (!motionAllowed.matches)
                return;
            const bounds = card.getBoundingClientRect();
            const x = (event.clientX - bounds.left) / bounds.width - 0.5;
            const y = (event.clientY - bounds.top) / bounds.height - 0.5;
            card.style.setProperty("--tilt-x", `${-y * 9}deg`);
            card.style.setProperty("--tilt-y", `${x * 13}deg`);
        });
        card.addEventListener("pointerleave", resetTilt);
        motionAllowed.addEventListener("change", resetTilt);
    }
    if (!answer)
        return;
    const buttons = document.querySelectorAll("[data-robot-topic]");
    function isTopic(key) {
        return key !== undefined && Object.prototype.hasOwnProperty.call(replies, key);
    }
    for (const button of buttons) {
        button.addEventListener("click", () => {
            const topic = button.dataset.robotTopic;
            if (!isTopic(topic))
                return;
            const reply = replies[topic];
            const text = document.createElement("p");
            text.textContent = reply.text;
            const link = document.createElement("a");
            link.href = reply.section;
            link.textContent = reply.label;
            answer.replaceChildren(text, link);
            for (const choice of buttons) {
                choice.setAttribute("aria-pressed", String(choice === button));
            }
        });
    }
})();
