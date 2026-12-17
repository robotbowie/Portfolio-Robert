import assert from "node:assert/strict";
import { test } from "node:test";
import { createAssistant } from "./assistant.mjs";

const { answer, offlineReply } = globalThis.portfolioReplies;
const turns = (...messages) => messages.map((content, index) => ({
  role: index % 2 ? "assistant" : "user",
  content,
}));

const questions = [
  ["He has startup experence?", /Factom.*blockchain startup/],
  ["He worked at startup company>", /Factom.*Java integration/],
  ["Has Robert worked for a start-up before?", /Factom/],
  ["Did he work with any early-stage companies?", /Diffco.*startup founders/],
  ["Has he worked in enterprise environments?", /Turing.*enterprise clients/],
  ["Did he mentor junior developers?", /mentored.*JUnit/],
  ["Does Robert have hands-on Kubernetes experience?", /AWS EKS without downtime/],
  ["Does he know Python?", /FastAPI/],
  ["Is he familiar with Spring Boot?", /Java and Spring Boot/],
  ["Has he built mobile apps?", /React Native/],
  ["Has Robert used AI in a real product?", /SaveIT/],
  ["Does he have backend API experience?", /financial microservices/],
  ["Where did he work before?", /The BHW Group.*Turing/],
  ["What was his job at Factom?", /Java \/ Enterprise Integration Developer/],
  ["Can I see Robert’s CV?", /request his résumé/],
  ["What degree does he have?", /University of Houston–Downtown.*August 2013 to August 2016/],
  ["How soon could he begin?", /immediately/],
  ["Where’s he based?", /Pflugerville/],
  ["What was his role at Diffco?", /Sunnyvale, CA · Remote from Austin, TX/],
  ["What did he do at Diffco?", /Shortened feature release cycles by about 40%/],
  ["What did Robert do at Turing?", /OpenTelemetry tracing/],
  ["How do I email Robert?", /jacksonbowie1993@gmail\.com/],
  ["Can I see Robert’s LinkedIn?", /Contact section/],
  ["What skills does he have?", /Python, TypeScript, and Java.*C# and \.NET/],
  ["Does he know C# and .NET?", /C# and \.NET/],
  ["Does he have experience with .NET?", /C# and \.NET/],
  ["Does he have testing experience?", /Pytest, JUnit, Jest, and Playwright/],
  ["Has he used OAuth?", /OAuth 2\.0 and JWT/],
  ["What’s his rate?", /\$55–\$65/],
  ["Is he currently available for a project?", /40 hours per week/],
  ["Does he need sponsorship?", /U\.S\. citizen/],
  ["Can he travel for work?", /up to 10%/],
  ["Which projects has Robert worked on?", /knowledge retrieval/],
  ["Who was the client on enterprise code evaluation?", /private under NDA/],
  ["Compare Cortex and SaveIT", /Cortex[\s\S]*SaveIT/],
  ["How was Cortex developed?", /full project write-up/],
  ["What is hybrid search?", /keyword matching/],
  ["I looking for hear about the robert", /Robert Jackson Bowie is a senior/],
  ["What is my hourly rate?", /about you/],
  ["Who is the robot?", /I’m Omega/],
];

for (const [question, expected] of questions) {
  test(question, () => assert.match(answer(turns(question))?.reply ?? "", expected));
}

test("keeps the startup topic through a brief acknowledgment", () => {
  const question = "Has he worked at a startup?";
  const history = [question, answer(turns(question)).reply, "Okay", "Got it."];
  assert.match(answer(turns(...history, "Which one?")).reply, /Factom was the startup/);
  assert.match(answer(turns(...history, "What did he do there?")).reply, /verify documents/);
  assert.match(answer(turns(...history, "What about AWS experience?")).reply, /AWS EKS/);
});

test("answers project outcomes and distinguishes unknown details", () => {
  const cortex = answer(turns("Tell me about Cortex.")).reply;
  assert.match(answer(turns("Tell me about Cortex.", cortex, "Any results?")).reply, /zero downtime/i);
  assert.match(answer(turns("What was the salary on Cortex?")).reply, /doesn’t give that detail/);
  assert.equal(answer(turns("What’s Robert’s favorite book?")), undefined);
  assert.match(offlineReply(turns("What’s Robert’s favorite book?")), /verified answer/);
});

test("the API can answer the reported startup question without a model", async () => {
  const assistant = createAssistant({ fetchModel: () => assert.fail("Should not call a model") });
  const response = await assistant(new Request("http://localhost/api/assistant", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages: turns("He worked at startup company>") }),
  }));
  assert.equal(response.status, 200);
  assert.match((await response.json()).reply, /Factom/);
});

test("explains C# and .NET in the enterprise code evaluation case study", () => {
  const overview = answer(turns("Tell me about Enterprise code evaluation."));
  assert.match(overview.reply, /How I used C# and \.NET/);
  assert.match(overview.reply, /Technical skills\n[^\n]*C#, \.NET/);
  const direct = answer(turns("How did Robert use .NET in code evaluation?"));
  assert.match(direct.reply, /C# with \.NET.*Pytest and JUnit/);
  assert.equal(direct.link.href, "#project-1");
  const followUp = answer(turns("Tell me about Enterprise code evaluation.", overview.reply, "What about C#?"));
  assert.deepEqual(followUp, direct);
});
