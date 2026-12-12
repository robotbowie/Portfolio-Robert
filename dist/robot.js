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
            text: "Robert has 10 years across software and data engineering. His latest contract was at Turing, building Python services and evaluation systems.",
            label: "View career and education",
            section: "#experience",
        },
    };
    const answer = document.querySelector("#robot-answer");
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
