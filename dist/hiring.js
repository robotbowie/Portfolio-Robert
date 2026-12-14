(() => {
  const location = "Pflugerville, TX";
  const contactEmail = "jacksonbowie1993@gmail.com";
  const entries = [
    ["Work authorization", "Robert is a U.S. citizen and does not need employer sponsorship.", /\b(?:work authori[sz]\w*|sponsor\w*|citizen\w*|right to work|authori[sz]ed to work|work visa|eligible to work)\b/],
    ["Hourly rate", "Robert’s target rate is $55–$65 USD per hour.", /\b(?:hourly rate|billing rate|pay rate|rate range|salary|compensation|how much do(?:es)? (?:you|he|robert) charge|what (?:is|are) (?:your|his|roberts) rates?|whats (?:your|his|roberts) rate|rate per hour|charge per hour)\b/],
    ["Contract types", "Robert prefers W-2 contract engagements and is also open to 1099 contracts.", /\b(?:w ?2|1099|c2c|contract types?|engagement types?|employment types?|work types?|what kinds? of engagements|full time role|permanent role)\b/],
    ["Engagement length", "Robert is open to both short projects and longer contracts, with a preference for long-term engagements.", /\b(?:short term|long term|engagement length|contract length|contract duration|short projects|longer contracts)\b/],
    ["Start date", "Robert is available to start immediately.", /\b(?:start date|notice period|can (?:you|he|robert) start|when (?:are you|is he|is robert) available to start|available immediately|immediate start|ready to start|how soon (?:could|can|would) (?:he|robert|you) (?:start|begin)|(?:earliest|soonest) (?:he|robert|you) can start)\b/],
    ["Weekly commitment", "Robert can commit 40 hours per week with flexibility in how those hours are scheduled.", /\b(?:weekly hours|weekly commitment|hours (?:per|a|each) week|how many hours can (?:you|he|robert) (?:work|commit)|40 hours|part time|full time hours)\b/],
    ["Time zone", "Robert works on Eastern Time and can adjust his schedule when the team needs time-zone overlap.", /\b(?:time ?zones?|est|edt|eastern time|working hours|schedule flexibility|time overlap)\b/],
    ["Location and remote work", "Robert is based in Pflugerville, Texas, and is looking for fully remote work.", /\b(?:work location|fully remote|full remote|remote work|work remotely|hybrid|on site|onsite|where (?:are you|is he|is robert) (?:based|located)|wheres (?:he|robert) (?:based|located)|where do(?:es)? (?:you|he|robert) (?:work|live)|work from home|open to remote)\b/],
    ["Travel", "Robert is available to travel up to 10% for work.", /\b(?:available to travel|open to travel|willing to travel|work travel|travel (?:availability|requirements|for work)|business trips?|(?:can|will|do|does) (?:you|he|robert) travel|how (?:often|much) can (?:you|he|robert) travel)\b|^travel$/],
    ["On-call support", "Yes. Robert is open to on-call, evening, and weekend support.", /\b(?:on call|after hours|weekends?|evenings?)\b/],
    ["Role preference", "Robert is open to senior engineering roles and especially interested in technical lead opportunities across backend, full-stack, and AI engineering.", /\b(?:lead roles?|lead position|technical lead|role preference|next role|what roles?|what (?:kind|type) of role|looking for (?:a|in your|in his) (?:next |new )?role)\b/],
    ["Industry interests", "Robert is especially interested in finance, SaaS, and healthcare, and is open to projects in other industries.", /\b(?:industries|industry interests|sectors|kinds of projects|best fit projects|interested in (?:finance|saas|healthcare))\b/],
    ["Work samples", "Start with the portfolio case studies. They describe Robert’s role, the technical decisions he made, and the results he can share.", /\b(?:work samples?|code samples?|portfolio examples|examples of (?:your|his|roberts) work|proof of work|project demos?)\b/],
    ["Interview availability", `Robert is available Monday through Friday, 9:00 a.m. to 6:00 p.m. Eastern Time. Email ${contactEmail} to reach him or arrange a phone call.`, /\b(?:interview (?:availability|hours|schedule)|schedule (?:an interview|a call)|phone (?:number|call)|best (?:time|way) to (?:contact|reach)|(?:can i|should i) (?:call|contact|reach)|contact hours|recruiter call)\b/],
  ];
  const transitions = [
    ["Turing", /\bturing\b/, "Robert’s two-year remote contract at Turing wrapped up after the team delivered the core AI evaluation milestones. He’s now looking for his next senior backend or AI engineering role, with a preference for technical leadership."],
    ["Diffco", /\bdiffco\b/, "After three years at Diffco taking full-stack and AI products from architecture to launch, Robert wanted to focus more deeply on high-concurrency Python services and production AI."],
    ["TDK Technologies", /\btdk(?: technologies)?\b/, "Robert’s Java backend contract at TDK Technologies ended after the team delivered the AWS microservices and handed ownership over to the client’s engineers. He then joined Diffco full-time."],
    ["Factom", /\bfactom\b/, "Robert built Factom’s Java integration layer. When the startup faced funding uncertainty in early 2020, he moved into senior Java backend consulting."],
    ["The BHW Group", /\b(?:the )?bhw(?: group)?\b/, "After two and a half years building web and React Native apps at The BHW Group, Robert wanted to move into enterprise Java and distributed systems engineering."],
  ];

  const normalized = text => text.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, " ").trim();
  const definition = /^(?:what is|what does|define|explain) (?:a |an )?(?:w ?2|1099|c2c|sponsorship|work authorization|on call|eastern time|hybrid|remote)(?:\b|$)/;

  function answer(messages) {
    const question = normalized(messages.at(-1).content);
    if (definition.test(question)) return;
    if (/\b(?:why .*\b(?:leav\w*|left|quit|resign\w*|end\w*|move on)|reason for leav\w*|what made .*\b(?:leave|resign)|what happened at (?:his|your|roberts) last job)\b/.test(question)) {
      const explicit = transitions.filter(([, pattern]) => pattern.test(question));
      if (explicit.length) return { reply: explicit.map(([, , reply]) => reply).join("\n\n") };
      if (/\b(last|most recent|previous|latest)\b/.test(question)) return { reply: transitions[0][2] };
      const previous = messages.length > 2 ? normalized(messages.at(-3).content) : "";
      const prior = transitions.filter(([, pattern]) => pattern.test(previous));
      if (prior.length === 1) return { reply: prior[0][2] };
      return { reply: "Which role are you asking about? I can explain Robert’s transition from Turing, Diffco, TDK Technologies, Factom, or The BHW Group." };
    }
    if (/^(?:what is|whats|tell me about) (?:your|his|roberts) availability$|^(?:are you|is (?:he|robert)) (?:currently )?(?:available(?: for (?:work|a project|hire))?|open to (?:work|new opportunities)|looking for work)$|\b(?:hiring faq|recruiter faq)\b/.test(question)) {
      return { reply: "Robert is available immediately for fully remote work and can commit 40 hours per week. He works on Eastern Time and can be flexible about scheduling." };
    }
    if (/\b(?:previous|historical|last) (?:salary|compensation|rate)\b|\b(?:salary|pay|rate|compensation)\b.*\b(?:at|while at) (?:turing|diffco|tdk|factom|(?:the )?bhw)\b/.test(question)) {
      return { reply: "Robert’s past compensation isn’t listed. His target rate for new engagements is $55–$65 USD per hour." };
    }
    const matches = entries.filter(([, , pattern]) => pattern.test(question));
    if (!matches.length) return;
    if (/^(?:how does|how to|what is the difference|compare|why do|i need help|can you explain)\b/.test(question)) return;
    const reply = matches.map(([, text]) => text).join("\n\n");
    if (matches.length === 1 && matches[0][0] === "Work samples") {
      return { reply, link: { href: "#case-studies", label: "Browse case studies" } };
    }
    return { reply };
  }

  function reference() {
    return [...entries.map(([label, reply]) => `${label}: ${reply}`),
      ...transitions.map(([company, , reply]) => `Why Robert left ${company}: ${reply}`)].join("\n");
  }

  globalThis.hiring = { location, contactEmail, answer, reference };
})();
