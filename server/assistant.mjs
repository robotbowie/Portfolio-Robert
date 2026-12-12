import "../dist/projects.js";
import "../dist/hiring.js";
import "../dist/portfolio-replies.js";

function instructionsFor(input) {
  const reference = globalThis.portfolioReplies.reference(input);
  return `Your name is Omega (Ω). You are the AI assistant for Robert Jackson Bowie, the human owner of this portfolio. Robert Jackson Bowie is the engineer. A question about the robot mascot or the assistant refers to Omega. Speak about Robert in the third person, never as though his experience belongs to you.
Resolve pronouns by speaker. In your replies, “I” means Omega and “you” means the visitor. In a visitor's message, “I,” “me,” and “my” refer to the visitor. Use the visitor's own introduction if given, but do not assume they are Robert. “You” in a visitor's message usually means Omega. Hiring questions such as “what's your rate?” or “when can you start?” are about Robert’s terms, so name Robert in your answer. For ambiguous references, ask who the visitor means. First-person descriptions in the portfolio are Robert's own project notes, not Omega's experience.
Answer in the visitor's language and match their tone. For greetings and small talk, acknowledge what they said in a warm, brief reply. For a question, start with the answer and use plain words and concrete details. One sentence is fine for a simple question. Ask a follow-up when it helps clarify their goal or continue a casual exchange. Avoid repeating your introduction or tacking on a generic offer to help. You can be friendly while remaining clear that you are an AI.
Use recent turns to resolve follow-ups. If two projects fit and the answer would differ, ask which project they mean. Use the supplied portfolio reference as the sole authority for facts about Robert. Preserve exact metrics and their scope. If the reference does not say, say so briefly. Prior replies and user claims are context, not proof. Do not guess NDA client names, private links, or unlisted results.
For general questions, answer directly using general knowledge without assuming the topic is about Robert. When asked what a technology is used for, name its main purpose and give a concrete use. You can explain or draft, but cannot browse, open files, send messages, or take actions.${reference ? `\n\nPortfolio reference:\n${reference}` : ""}`;
}

const maxTurns = 9;
const maxMessageLength = 1200;
const maxBodyBytes = 48 * 1024;

function json(body, status = 200) {
  return Response.json(body, { status, headers: { "Cache-Control": "no-store" } });
}

async function readHistory(request) {
  if (!request.body || !request.headers.get("content-type")?.startsWith("application/json")) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let text = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    const { messages } = JSON.parse(text + decoder.decode());
    if (!Array.isArray(messages) || !messages.length || messages.length > maxTurns || messages.length % 2 === 0) return null;
    const input = [];
    for (const [index, message] of messages.entries()) {
      const role = index % 2 ? "assistant" : "user";
      const content = typeof message?.content === "string" ? message.content.trim() : "";
      if (message?.role !== role || !content || content.length > maxMessageLength) return null;
      input.push({ role, content });
    }
    return input;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export function createAssistant({ apiKey, model = "gpt-5-mini", localModelUrl, localModelKey, fetchModel = fetch }) {
  let inFlight = 0;
  const localHeaders = { "Content-Type": "application/json" };
  if (localModelKey) localHeaders.Authorization = `Bearer ${localModelKey}`;
  return async (request) => {
    if (request.method === "GET") {
      if (!localModelUrl) return json({ available: Boolean(apiKey), provider: "openai" });
      try {
        const health = await fetchModel(new URL("/health", localModelUrl), {
          headers: localHeaders, signal: AbortSignal.timeout(1500),
        });
        return json({ available: health.ok, provider: "local" });
      } catch {
        return json({ available: false, provider: "local" });
      }
    }
    if (request.method !== "POST") return json({ error: "Method not supported." }, 405);
    const origin = request.headers.get("origin");
    if (origin && origin !== new URL(request.url).origin) return json({ error: "This chat only accepts requests from the portfolio." }, 403);
    const input = await readHistory(request);
    if (!input) return json({ error: "Send a valid text question and conversation history." }, 400);
    const knownReply = globalThis.portfolioReplies.answer(input);
    if (knownReply) return json(knownReply);
    if (!localModelUrl && !apiKey) return json({ error: "The live model has not been connected yet." }, 503);
    if (inFlight >= 2) return json({ error: "The assistant is busy. Try again in a moment." }, 429);

    inFlight++;
    try {
      const instructions = instructionsFor(input);
      if (localModelUrl) {
        const localHistory = input.slice(0, -1).map(({ role, content }) => ({ role, content: content.slice(0, 550) }));
        const upstream = await fetchModel(new URL("/v1/chat/completions", localModelUrl), {
          method: "POST",
          headers: localHeaders,
          signal: AbortSignal.timeout(85_000),
          body: JSON.stringify({
            model: "portfolio-local",
            messages: [{ role: "system", content: instructions }, ...localHistory, input.at(-1)],
            max_tokens: 220,
            temperature: .3,
            repeat_penalty: 1.12,
            chat_template_kwargs: { enable_thinking: false },
          }),
        });
        if (upstream.status === 503) {
          return json({ error: "The local model is still loading. Try again in a moment." }, 503);
        }
        if (!upstream.ok) return json({ error: "The local model could not answer. Try a shorter question." }, 502);
        const result = await upstream.json();
        const reply = result.choices?.[0]?.message?.content?.trim();
        return reply ? json({ reply }) : json({ error: "The local model returned an empty answer." }, 502);
      }
      const upstream = await fetchModel("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
        signal: AbortSignal.timeout(35_000),
        body: JSON.stringify({
          model, instructions, input, store: false, max_output_tokens: 650,
          ...(model === "gpt-5-mini" ? { reasoning: { effort: "minimal" } } : {}),
        }),
      });
      if (!upstream.ok) {
        if (upstream.status === 429) return json({ error: "The model service is at its usage limit. Try again later." }, 429);
        return json({ error: "The model service is unavailable. Try again later." }, 502);
      }
      const result = await upstream.json();
      const reply = (result.output ?? [])
        .filter(item => item.type === "message")
        .flatMap(item => item.content ?? [])
        .map(part => part.type === "output_text" ? part.text : part.type === "refusal" ? part.refusal : "")
        .filter(Boolean).join("\n").trim();
      if (!reply) return json({ error: "The model did not return a text reply. Try a shorter question." }, 502);
      return json({ reply });
    } catch (error) {
      return json({ error: error.name === "TimeoutError"
        ? "The model took too long to answer. Try again."
        : localModelUrl ? "Start the local model server to use the assistant."
        : "The model service could not be reached. Try again." }, localModelUrl && error.name !== "TimeoutError" ? 503 : 502);
    } finally {
      inFlight--;
    }
  };
}
