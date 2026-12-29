(() => {
  const { projects, roles } = globalThis.portfolio;
  const { contactEmail, location } = globalThis.hiring;
  const normalize = text => text.toLowerCase().replace(/[’']/g, "").replace(/[^\p{L}\p{N}+#]+/gu, " ").trim();
  const ownerAliases = /\b(?:the )?(?:robot (?:jackson )?bowie|robert(?: jackson)?(?: bowie)?)(s?)\b/g;
  const ownerQuestion = text => normalize(text).replace(ownerAliases, "robert$1");
  const ownerIntro = "Robert Jackson Bowie is a senior backend and full-stack engineer with ten years of experience. He builds APIs and distributed systems in Python, TypeScript, and Java and deploys LLM and retrieval-augmented generation pipelines on AWS.";
  const education = "Robert earned a Bachelor of Science in Computer Science and Mathematics from the University of Houston–Downtown in Houston, Texas. He attended from August 2013 to August 2016.";
  const omegaIntro = "I’m Omega, the AI assistant for Robert Jackson Bowie’s portfolio. I can answer questions about his work and availability or help with general questions.";
  const greeting = /^(?:hi|hey|hello|good morning|good afternoon|good evening)(?: (?:there|omega))?(?=[\s,!.?]|$)[\s,!.?]*/i;
  const leadIn = /^(?:(?:ok(?:ay)?|alright|got it|sounds good|sure|great|thank you|thanks|thx)[\s,.!?]+)+(?=(?:who|what|when|where|why|how|can|could|would|do|does|is|are|tell|show|explain|describe|introduce|please)\b)/i;
  const politeRequest = /^(?:(?:can|could|would) you (?:please )?|please )(?=(?:tell|explain|describe|show|introduce)\b)/;
  const ownerOverview = /^(?:robert(?: jackson)?|(?:tell me (?:a (?:bit|little) )?about|what can you tell me about|what do you know about|about|introduce|who(?:s| is)) robert(?: (?:here|on (?:the|this) (?:site|portfolio)|and his work))?|tell me who robert is|what (?:kind of work )?does robert do(?: for (?:work|a living))?|whose portfolio is this|whos behind this (?:site|portfolio))(?: please)?$/;
  const casualFollowUp = /^(?:(?:can|could) you )?(?:tell me more|go into more detail|keep going)(?: please)?$/;
  const followUp = /\b(it|that|this|there|he|his|they|them|the (?:project|app|system|client|stack|team|results?|challenge|process|goal|outcome))\b|\b(?:security|authorization|audit|team size|how many people|how long|tech stack|who was the client|development process|hardest part|biggest challenge|(?:full|complete) (?:explanation|writeup|write up|details)|any results|what changed)\b/;
  const startup = /\b(?:startups?|early stage (?:company|companies|business|ventures?|teams?)|venture backed (?:company|companies|business|ventures?|teams?))\b/;
  const careerLink = { href: "#experience", label: "View career timeline" };
  const experienceTopics = [
    [/\b(?:testing|pytest|junit|jest|playwright|tdd|test driven development|code review)\b/, "Robert lists Pytest, JUnit, Jest, and Playwright. His engineering practice includes test-driven development and code reviews.", "#stack", "See testing and quality skills"],
    [/\b(?:oauth|jwt|event driven architecture|api security)\b/, "Robert’s architecture experience includes microservices, distributed systems, and event-driven architecture. His API security stack includes OAuth 2.0 and JWT.", "#stack", "See architecture and security skills"],
    [/\b(?:enterprise|large companies|big companies|corporate clients)\b/, "At Turing, Robert built evaluation and document retrieval systems for enterprise clients. Earlier at TDK Technologies, he built Java services that connected an industrial storefront with inventory and order systems.", "#case-studies", "Browse case studies"],
    [/\b(?:mentor\w*|coach\w*|technical leadership|team leadership|leadership experience|led (?:a |the )?team|manage (?:a |the )?team)\b/, "At TDK Technologies, Robert mentored client developers on test-driven development and JUnit, then helped hand the system over to their team. His portfolio documents technical leadership and mentoring. It doesn’t list a formal people-management role.", "#project-7", "Read the Triad case study"],
    [/\b(?:cloud|aws|kubernetes|docker|devops|terraform|ci cd|deploy\w*)\b/, "Robert moved Cortex onto AWS EKS without downtime for daily users. The project used Docker, Kubernetes, and Terraform. He also set up health checks, monitoring, and deployment pipelines.", "#project-5", "Read the Cortex case study"],
    [/\b(?:python|fastapi|django|flask)\b/, "Robert used Python and FastAPI for production APIs, AI evaluation, and enterprise search. At Turing, he also used Django and Pytest. Flask is listed in his tech stack.", "#project-1", "Read the code evaluation case study"],
    [/\b(?:java|spring boot|junit)\b/, "Robert built Java and Spring Boot services for B2B commerce at TDK Technologies and enterprise integrations at Factom. At Turing, he used JUnit to evaluate AI-generated Java code.", "#project-7", "Read the Triad case study"],
    [/\b(?:react native|react|typescript|frontend|front end|mobile apps?|full stack)\b/, "Robert built web and React Native apps at The BHW Group. He later used React and TypeScript for products at Diffco, including the Cortex project-planning dashboards.", "#project-5", "Read the Cortex case study"],
    [/\b(?:ai|llms?|rag|machine learning|generative ai|large language models?|lang(?:uage)? models?)\b/, "At Turing, Robert built evaluation tools for AI-generated code and a search system that cites its sources. At Diffco, he built an AI pipeline to extract data from receipts in SaveIT.", "#case-studies", "Browse the AI case studies"],
    [/\b(?:databases?|sql|postgresql|redis|data pipelines?|kafka|distributed systems?|backend|back end|apis?|microservices)\b/, "Robert has built production APIs with Python and Java, worked with PostgreSQL and Redis, and tuned data and worker pipelines. One example is his financial microservices work, where peak-load API response times fell by 30%.", "#project-3", "Read the financial microservices case study"],
  ];
  const asksAboutExperience = /\b(?:experience|background|worked (?:on|with|in|at|for)|used|built|know|familiar|skilled|can .+ (?:build|use|work with)|technical leadership|mentor\w*|coach\w*|led (?:a |the )?team|manage (?:a |the )?team|deployed)\b/;
  const projectDetails = [
    [/\b(code evaluation|test harness|pass rate|generated code|py(test)? and junit)\b/, "Robert built isolated Pytest and JUnit harnesses to test model-generated Python and Java code and validate tool calls. Automated pass-rate accuracy improved by 35%, and background job latency fell by 40% after he tuned the database and worker queues."],
    [/\b(knowledge retrieval|document automation|hybrid search|verifiable citations|manual review|rag project)\b/, "Robert built a search system that combined keyword and vector retrieval so people could get answers backed by source documents. Retrieval stayed under a second, and structured output validation helped cut manual review time by 45%."],
    [/\b(financial microservices|financial api|peak load reporting|transaction endpoints|financial services project)\b/, "Robert split legacy transaction endpoints into FastAPI and Spring Boot services. He redesigned PostgreSQL schemas, indexes, and batch queries, which cut peak-load API response times by 30%."],
    [/\b(vero(?: k12)?|school districts?|school finance|district payroll)\b/, "On Vero K12, Robert built fund-level accounting, payroll, and reconciliation services for U.S. school districts. Each fund had an audit trail, and automated checks flagged irregular ledger entries for review."],
    [/\b(cortex|deltek|eks migration)\b/, "Robert moved Cortex, a platform for architecture and engineering firms, to AWS EKS without downtime for daily users. He also built APIs for staffing forecasts, project profitability, and Deltek accounting integration."],
    [/\b(save ?it|receipt (?:automation|parsing|extraction)|quickbooks)\b/, "On SaveIT, Robert built the pipeline that extracts details from emailed or photographed receipts. He also rebuilt the two-way QuickBooks Online sync so receipts and ledger records could stay in step."],
    [/\b(triad(?: technologies)?|industrial commerce|industrial buyers|order lookup)\b/, "Robert built inventory, pricing, and order-status APIs for Triad’s industrial storefront. Tuning SQL indexes and query plans reduced peak API latency by 45% on busy catalog and order-lookup endpoints."],
    [/\b(factom harmony|document provenance|mortgage (?:documents|systems)|blockchain proof)\b/, "Robert connected mortgage and document systems to Factom’s blockchain proof services. That gave lenders a way to verify document integrity during audits using cryptographic hashes and Merkle proofs."],
    [/\b(hatchways|coworking|room booking|cafe ordering)\b/, "Robert brought membership, meeting-room reservations, café ordering, and billing into one account for Hatchways. He also cut load times in half by improving mobile data fetching and SQL Server queries."],
    [/\b(docket navigator|patent litigation|legal research|court order datasets)\b/, "Robert built search and analytics tools that let attorneys compare patent litigation rulings across dozens of fields. He also tuned SQL queries and API endpoints for large court-order datasets."],
    [/\b(health ?care|clinical (?:care|portal|dashboard)|clinician dashboard|ehr|hl7|fhir|provider interoperability|care coordination|patient charts?)\b/, "Robert built a healthcare prototype that combined records from simulated EHR systems. He used Java and HAPI FHIR R4 to validate the records and Angular to show clinicians one chart across systems."],
  ];
  const definitions = new Map([
    ["redis", "Redis is an in-memory data store often used for caching. For example, an app can serve frequently requested data from Redis and save a trip to its main database."],
    ["rag", "Retrieval-augmented generation finds relevant documents before asking a language model to answer. For example, an internal help desk can pull the right policy and include a source the reader can check."],
    ["hybrid search", "Hybrid search combines keyword matching with search by meaning. Exact terms can find a part number, while semantic search can find results that describe the same idea in different words."],
    ["pgvector", "pgvector lets PostgreSQL store embeddings and search for similar ones. An app can use it to find documents that are close in meaning to a visitor’s question."],
    ["kafka", "Apache Kafka lets services publish and read streams of events. For example, when inventory changes, several systems can update their own records from the same stream."],
    ["kubernetes", "Kubernetes runs and manages containerized apps across a group of machines. It can replace a failed container and roll out a new version while other instances keep serving traffic."],
  ]);
  const questionWords = new Set("about built build choose did does explain from have into just made more much over please project robert should than that their them there these they this used using what when where which while with work would".split(" "));

  function withoutLeadIn(text) {
    return text.trim().replace(greeting, "").replace(leadIn, "");
  }

  function statedName(text) {
    const intro = withoutLeadIn(text).split(/[.!?](?:\s|$)/, 1)[0];
    if (/^(?:i am|im|my name is|call me) robert$/.test(ownerQuestion(intro))) return "Robert Jackson Bowie";
    const match = intro.match(/^(?:my name is|call me)\s+([\p{L}][\p{L}'’ -]{0,49})$/iu) ??
      intro.match(/^[Ii](?: am|['’]m)\s+([\p{Lu}][\p{L}'’-]*(?:\s+[\p{Lu}][\p{L}'’-]*){0,2})$/u);
    return match?.[1].trim();
  }

  function visitorName(messages) {
    for (const message of [...messages].reverse()) {
      if (message.role !== "user") continue;
      const name = statedName(message.content);
      if (name) return name;
    }
  }

  function questionFrom(text) {
    const latest = withoutLeadIn(text);
    const intro = latest.match(/^([^.!?\n]+)[.!]\s+(.+)$/s);
    const request = intro && statedName(intro[1]) ? withoutLeadIn(intro[2]) : latest;
    return ownerQuestion(request.replace(/(?<![\p{L}\p{N}])\.net\b/giu, "dotnet")).replace(politeRequest, "").replace(/\bstart ups?\b/g, "startup").replace(/\bexperence\b/g, "experience");
  }

  function asksForProfile(question) {
    return ownerOverview.test(question) ||
      /\b(?:about|on) robert(?: himself)?(?: please)?$/.test(question) &&
      /\b(?:know|learn|hear|read|information|info|details|find out|looking|curious|interested)\b/.test(question);
  }

  function followsProfile(messages) {
    return asksForProfile(lastTopic(messages, true));
  }

  function lastTopic(messages, skipDetails = false) {
    for (let index = messages.length - 3; index >= 0; index -= 2) {
      const earlier = questionFrom(messages[index].content);
      if (skipDetails && casualFollowUp.test(earlier)) continue;
      if (!socialReply(messages.slice(0, index + 1), earlier)) return earlier;
    }
    return "";
  }

  function careerReply(question, previous, aboutRobert) {
    const asksAboutRole = /\b(?:work(?:ed|ing)? (?:at|for)|role at|job at|position at|employed by|do (?:at|for)|when|how long)\b/;
    const role = roles.find(([company]) => ` ${question} `.includes(` ${normalize(company).replace(/^the /, "")} `));
    if (role && asksAboutRole.test(question)) {
      const [company, title, dates, workLocation, highlight] = role;
      return { reply: `Robert worked at ${company} as a ${title.replace(" · Contract", " on contract")} from ${dates.replace(" – ", " to ")}. Work location: ${workLocation}.\n\n${highlight}`, link: careerLink };
    }
    if (startup.test(previous) && /^(?:and )?(?:which (?:company|one|ones|startup)(?: was (?:that|it))?|what did he do there|what was his role there|tell me more)(?: please)?$/.test(question)) {
      return { reply: "Factom was the startup Robert worked for directly. He built its Java integration layer so enterprise systems could use the platform to verify documents. At Diffco, he also worked with startup founders to take full-stack and AI products from architecture to launch.", link: { href: "#project-8", label: "Read the Factom case study" } };
    }
    if (startup.test(question) && (aboutRobert || asksAboutExperience.test(question) || /^(?:startup|startups)$/.test(question))) {
      return { reply: "Yes. Robert worked at Factom, a blockchain startup, where he built its Java integration layer. At Diffco, he also worked with startup founders to bring full-stack and AI products from architecture to launch.", link: careerLink };
    }
    if (aboutRobert && /\b(?:where (?:did|has) (?:robert|he) work\w*|who (?:did|has) (?:robert|he) work\w* for|(?:past|previous) employers?|companies (?:has|did) (?:robert|he)|(?:his|roberts) (?:career (?:path|history)|work history|employment history))\b/.test(question)) {
      return { reply: "Robert worked at The BHW Group, Factom, TDK Technologies, Diffco, and most recently Turing. His roles moved from web and mobile development into enterprise Java, full-stack products, and production AI.", link: careerLink };
    }
    if (aboutRobert && /\b(?:resume|cv)\b/.test(question)) {
      return { reply: `The career timeline covers Robert’s roles and dates. To request his résumé, email ${contactEmail}.`, link: { href: "#contact", label: "Contact Robert" } };
    }
    if (aboutRobert && asksAboutExperience.test(question)) {
      const matches = experienceTopics.filter(([pattern]) => pattern.test(question));
      if (matches.length) {
        const [, , href, label] = matches[0];
        return { reply: matches.slice(0, 2).map(([, reply]) => reply).join("\n\n"), link: { href, label } };
      }
    }
  }

  function identityReply(messages, question) {
    if (/^(?:what can i do|what is your mission|whats your mission|what is omegas mission)$/.test(question)) {
      return { reply: "I can walk you through what Robert built, how he built it, and what changed as a result. If you’re hiring, you can ask me about his skills, availability, or how to reach him." };
    }
    if (/^(?:who am i|who is me|whats my name|what is my name|do you (?:know|remember) (?:who i am|my name))$/.test(question)) {
      const name = visitorName(messages);
      return { reply: name ? `You introduced yourself as ${name}.` : "I don’t know your name yet. I’m Omega, and Robert Jackson Bowie is the engineer whose portfolio you’re visiting." };
    }
    if (/^(?:i am|im|my name is|call me)\b/.test(question)) {
      const name = visitorName([messages.at(-1)]);
      if (name) return { reply: `Hi, ${name}. I’m Omega. How can I help?` };
    }
    if (/\b(?:what does omega mean|why (?:are you|is it) called omega|what (?:is|does) (?:the |your )?omega (?:mark|symbol|icon))\b/.test(question)) {
      return { reply: "Omega is the last letter of the Greek alphabet. Its uppercase form is Ω, the mark I use in this chat." };
    }
    if (/\b(?:who are you and who is robert|difference between (?:you|omega) and robert|are (?:you and robert|omega and robert) the same)\b/.test(question)) {
      return { reply: "I’m Omega, the AI assistant. Robert Jackson Bowie is the engineer whose portfolio you’re visiting." };
    }
    if (/^(?:(?:are you (?:robert|omega|an ai|a bot|a robot|human))|(?:who is|whos|what is|whats|tell me about) the robot|is robert your name|(?:so )?who are you(?: exactly)?|what(?:s| is) your name|what (?:can you do(?: for me)?|do you do|can i ask you|are your capabilities)|tell me about yourself|(?:who|what) is omega)(?: please)?$/.test(question)) {
      return { reply: omegaIntro };
    }
    if (asksForProfile(question)) {
      return { reply: ownerIntro, link: { href: "#about", label: "Read about Robert" } };
    }
  }

  function socialReply(messages, question) {
    if (!question) {
      return messages.length === 1
        ? "Hey! What brings you by today?"
        : "Hey! What’s on your mind?";
    }
    if (/^(?:how (?:are you(?: doing)?|is your day(?: going)?|is it going|are things)|hows (?:your day(?: going)?|it going)|whats up)(?: (?:today|omega))?$/.test(question)) {
      const name = visitorName(messages);
      return `Doing well, thanks for asking${name ? `, ${name}` : ""}! How’s your day going?`;
    }
    if (/^(?:(?:im|i am|my day is|its) )?(?:good|great|pretty good|doing (?:well|good|great)|not bad)(?: (?:too|today|thanks|thank you)){0,2}$/.test(question)) {
      return "Glad to hear it! Are you here to check out Robert’s work, or is there something specific you’d like to ask?";
    }
    if (/^(?:nice to meet you(?: too)?|pleasure to meet you)(?: omega)?$/.test(question)) return "Nice to meet you, too!";
    if (/^(?:(?:ok(?:ay)?|alright|great|got it) )?(?:thx|(?:thanks|thank you)(?: (?:so much|very much|for (?:that|your help|the info)))?|(?:that|this) (?:helps|was helpful))(?: omega)?$/.test(question)) return "You’re welcome!";
    if (/^(?:ok|okay|alright|got it|i see|makes sense|sounds good|understood|sure|great|cool)(?: omega)?$/.test(question)) return "Got it.";
    if (/^(?:bye|goodbye|see you|see you later|talk later|have a (?:good|great) day)(?: omega)?$/.test(question)) return "Take care!";
    if (/^(?:i need help|can you help(?: me)?|could you help(?: me)?)$/.test(question)) return "Of course. What would you like a hand with?";
    if (/^(?:are you (?:there|still there)|you there|still there)$/.test(question)) return "I’m here. What’s on your mind?";
  }

  function matchingProjects(text) {
    const named = projects.filter(project => ` ${text} `.includes(` ${normalize(project.title)} `));
    return named.length ? named : projects.filter((_, index) => projectDetails[index][0].test(text));
  }

  function findProjects(messages, question = questionFrom(messages.at(-1).content)) {
    const current = matchingProjects(question);
    if (current.length || !(followUp.test(question) || casualFollowUp.test(question))) return current;
    for (let index = messages.length - 3; index >= 0; index -= 2) {
      const previous = questionFrom(messages[index].content);
      const matches = matchingProjects(previous);
      if (matches.length) return matches;
      if (!followUp.test(previous) && !casualFollowUp.test(previous) && !socialReply(messages.slice(0, index + 1), previous)) break;
    }
    return [];
  }

  function projectWriteup(project) {
    const { title, metadata, sections } = project.writeup;
    return ["Here’s the full project write-up in Robert Jackson Bowie’s own words.", title,
      metadata.join("\n"), ...sections.map(({ heading, paragraphs }) => `${heading}\n${paragraphs.join("\n")}`),
    ].join("\n\n");
  }

  function answer(messages) {
    const originalQuestion = questionFrom(messages.at(-1).content);
    const identity = identityReply(messages, originalQuestion);
    if (identity) return identity;
    const social = socialReply(messages, originalQuestion);
    if (social) return { reply: social };
    const visitorAsksAboutThemself = /\b(?:my (?:hourly )?(?:rate|salary|availability|work authorization|work history|time zone|visa)|am i (?:authorized|available|based|eligible)|(?:do|will) i need (?:a visa|sponsorship)|where (?:am i (?:based|located)|do i live)|why did i (?:leave|quit|resign)|when can i start|how many hours can i work)\b/.test(originalQuestion);
    if (visitorAsksAboutThemself && visitorName(messages) !== "Robert Jackson Bowie" && !/\broberts?\b/.test(originalQuestion)) {
      return { reply: "I don’t know those details about you. If you mean Robert Jackson Bowie, ask about him by name and I can share his portfolio information." };
    }
    const question = visitorAsksAboutThemself && visitorName(messages) === "Robert Jackson Bowie"
      ? originalQuestion.replace(/\bmy\b/g, "roberts").replace(/\bam i\b/g, "is robert").replace(/\b(?:do|will) i need\b/g, "does robert need").replace(/\bi\b/g, "robert")
      : originalQuestion;
    const current = matchingProjects(question);
    const candidates = findProjects(messages, question);
    const [project, other] = candidates;
    const previous = lastTopic(messages);
    const explicitOwner = /\b(roberts?|he|his|him|portfolio)\b/.test(question);
    const asksAboutWork = explicitOwner ||
      Boolean(project && /\b(?:what did you (?:build|do)|how did you (?:build|use|improve)|your role in)\b/.test(question));
    const comparison = /\b(compare|versus|difference between|vs)\b/.test(question);
    const definition = question.match(/^(?:what is|explain|what does) (redis|rag|hybrid search|pgvector|(?:apache )?kafka|kubernetes)(?: used for| do)?(?: answer in one sentence)?$/);
    if (definition) {
      const reply = definitions.get(definition[1].replace(/^apache /, ""));
      return { reply: question.endsWith("answer in one sentence") ? reply.split(". ")[0] + "." : reply };
    }
    if (!project || !/\b(budget|salary|source code)\b/.test(question)) {
      const hiringAnswer = globalThis.hiring.answer([...messages.slice(0, -1), { role: "user", content: question }]);
      if (hiringAnswer) return hiringAnswer;
    }
    if (!current.length) {
      const relatedOwner = /^(?:and |how about |what about )/.test(question) &&
        (asksForProfile(previous) || startup.test(previous) || /\broberts?\b/.test(previous));
      const career = careerReply(question, previous, explicitOwner || relatedOwner);
      if (career) return career;
    }
    if (other && casualFollowUp.test(question)) {
      return { reply: `Which project would you like to dig into? ${candidates.map(({ title }) => title).join(" or ")}?` };
    }
    if (comparison && current.length === 2 && !/\b(?:cost|budget|revenue|clients?|users?|faster|cheaper|which (?:one )?is better)\b/.test(question)) {
      const summaries = current.map(item => `${item.title}\n${projectDetails[projects.indexOf(item)][1]}`);
      return { reply: summaries.join("\n\n"), link: { href: "#case-studies", label: "Compare the case studies" } };
    }
    if (comparison || other) return;
    if (casualFollowUp.test(question) && !project && followsProfile(messages)) {
      return { reply: "Robert started out building web and mobile apps, then moved into enterprise Java and distributed backend systems. More recently at Turing, he built ways to test AI-generated code and search enterprise documents with citations. Want to hear how he built one of those systems?", link: { href: "#experience", label: "View career timeline" } };
    }
    if (casualFollowUp.test(question) && !project && messages.length === 1) {
      return { reply: "Sure. What would you like to know more about?" };
    }
    if (!project && /\b(contact|reach|email|get in touch)\b/.test(question) && (asksAboutWork || /^(contact|email|contact info)$/.test(question))) {
      return { reply: `You can reach Robert at ${contactEmail}.`, link: { href: "#contact", label: "Contact Robert" } };
    }
    if (!project && /\b(graduat\w*|degree|study|education|college|university)\b/.test(question) && asksAboutWork) {
      return { reply: education, link: { href: "#education", label: "See education" } };
    }
    if (!project && /\blinkedin\b|\bgithub\b(?! (?:actions|copilot))/.test(question) &&
        (asksAboutWork || /^(?:linkedin|github|linkedin profile|github profile)$/.test(question))) {
      return { reply: "You’ll find Robert’s LinkedIn and GitHub profiles in the Contact section. His GitHub username is robotbowie.", link: { href: "#contact", label: "See professional profiles" } };
    }
    if (project?.company !== "Confidential healthcare client" && /\b(clients?|customers?)\b/.test(question) && /\b(turing|nda|confidential)\b/.test(question) &&
        /\b(who|which|identit\w*|names?)\b/.test(question)) {
      return { reply: "Robert’s three Turing projects are under NDA, so the client names and private application links aren’t listed. You can still explore what he built in each case study.", link: { href: "#case-studies", label: "Browse case studies" } };
    }
    if (!project && asksAboutWork && /\b(?:reduce|lower|cut|improve)\b.*\blatency\b/.test(question)) {
      return { reply: "Which project do you mean? Peak API response times fell by 30% on the financial microservices project and by 45% at Triad. On the code evaluation project, background job latency fell by 40%." };
    }
    if (project) {
      const index = projects.indexOf(project);
      const { title, company, team, development } = project;
      const link = { href: `#project-${index + 1}`, label: `Read about ${title}` };
      const normalizedTitle = normalize(title);
      const processTarget = question.replace(normalizedTitle, "it");
      const asksProcess = /\b(?:development process|development steps|walk (?:me|us) through|how (?:was|were) .+ (?:built|developed|made))\b/.test(question) ||
        /^how did (?:robert|he|you|they|the team) (?:develop|build) (?:it|that)$/.test(processTarget);
      if (company === "Confidential healthcare client") {
        if (/\b(client|website|link|url|nda|live site)\b/.test(question)) return { reply: "The healthcare portal is under NDA, so Robert keeps the client name and site private. I can walk you through the prototype instead.", link };
        if (/\b(hipaa|production|real patients|deployed|real data)\b/.test(question)) return { reply: "Robert used simulated healthcare systems for this prototype. The case study doesn’t document production use or HIPAA certification.", link };
        if (/\b(security|authorization|audit|oauth|smart on fhir)\b/.test(question)) return { reply: project.highlights[1], link };
      }
      if (asksProcess || casualFollowUp.test(question)) return { reply: projectWriteup(project), link };
      if (/\b(?:hardest|biggest) (?:part|problem|challenge)\b|\b(?:technical challenge|what was the challenge|obstacles)\b/.test(question)) {
        return { reply: `Here’s how Robert described the challenge and the solution:\n\n${project.writeup.sections[1].paragraphs.join("\n")}`, link };
      }
      if (/\b(?:business goal|project goal|what was the goal|what was the purpose|why was (?:it|this|the project) built)\b/.test(question)) {
        return { reply: `Here’s the business goal from Robert’s write-up:\n\n${project.writeup.sections[0].paragraphs.join("\n")}`, link };
      }
      if (/\b(?:what did (?:robert|he|you) own|(?:roberts|his|your) (?:role|contributions?)|what was the (?:role|ownership))\b/.test(question)) {
        return { reply: `Here’s how Robert described his role:\n\n${project.writeup.sections[2].paragraphs.join("\n")}`, link };
      }
      if (/\b(?:what (?:was|were) the (?:results?|impact|outcome)|how much did (?:it|that) improve|measured impact|any results|what changed)\b/.test(question)) {
        return { reply: development.outcome, link };
      }
      if (/\b(?:project details|details about|details of|more about the project)\b/.test(question)) {
        return { reply: projectWriteup(project), link };
      }
      const dates = project.dates.replace(/(\d{2})\/(\d{4})/g, (_, month, year) =>
        `${new Intl.DateTimeFormat("en", { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(2000, Number(month) - 1)))} ${year}`);
      if (/\b(revenue|budget|salary|source code|how many users|number of users)\b/.test(question)) {
        return { reply: `The ${title} case study doesn’t give that detail. It covers Robert’s contribution, the technology, and the results he can share.`, link };
      }
      if (/\b(which client|who was the client|who was (?:it|that) for|client name)\b/.test(question) && company === "Turing") {
        return { reply: `Robert worked on ${title} through Turing. The client’s identity is private under NDA.`, link };
      }
      if (/\b(?:how long did (?:it |that )?take to (?:build|develop)|how long (?:was|did) (?:the project|it|that)\b|how long did .+ (?:last|run)|how long did (?:robert|he|you) work|how many months|project duration)\b/.test(question)) {
        return { reply: `The project ran for ${development.months} months (${dates.replace(" – ", " to ")}).`, link };
      }
      if (/^(when|what (?:were the dates|year|month|dates))\b/.test(question)) {
        return { reply: `Robert worked on ${title} from ${dates.replace(" – ", " to ")} ${company === "Confidential healthcare client" ? "on contract" : `while at ${company}`}.`, link };
      }
      if (/\b(team size|how big was the team|how many (?:people|engineers)|who did he work with|who was on the team|team composition)\b/.test(question)) {
        if (!development.team) return { reply: `Robert was the backend developer on a ${team}-person team. The case study doesn’t list the other roles.`, link };
        return { reply: `Robert worked on ${title} at ${company} as part of a ${team}-person team. The team included ${development.team}.`, link };
      }
      if (/\b(tech stack|technologies|tools|frameworks|what (?:tech|stack)|what did (?:he|they|robert) use)\b/.test(question)) {
        return { reply: `The stack for ${title} included ${project.skills}.`, link };
      }
      if (title === "Cortex" && /\bdeltek\b/.test(question) && /\b(cortex|robert|he|it|that)\b/.test(question)) {
        return { reply: "Deltek provided the accounting integration for Cortex. Robert built the APIs that kept its financial and staffing views in sync, alongside tools for resource forecasting and project profitability.", link };
      }
      if (company === "Confidential healthcare client" && !/full|complete|details/.test(question) && normalizedTitle !== question) return { reply: projectDetails[index][1], link };
      const shortTopic = question.replace(/^(tell me (?:more )?about|what is|describe|explain) /, "");
      const asksFullOverview = normalizedTitle === shortTopic || /\b(?:full (?:explanation|writeup|write up|details)|complete (?:explanation|writeup|write up|details))\b/.test(question);
      if (asksFullOverview) return { reply: projectWriteup(project), link };
      const asksOverview = /^(tell me about|describe|what did (?:robert|he|you) (?:build|do)|how did (?:robert|he|you) improve|what (?:were|was) the (?:result|impact))\b/.test(question);
      const asksFollowUpOverview = !current.length && /^(how did (?:he|they) do (?:it|that)|how much did (?:it|that) improve|what happened|what did (?:he|they) do)\b/.test(question);
      if (asksFollowUpOverview || asksOverview && asksAboutWork && !/\b(?:versus|using|without|why|how many)\b/.test(question)) {
        const reply = /^how did (?:robert|he|you) improve\b/.test(question) ? projectDetails[index][1] : projectWriteup(project);
        return { reply, link };
      }
      if (asksAboutWork || !current.length || ` ${question} `.includes(` ${normalizedTitle} `)) {
        const titleWords = normalizedTitle.split(" ");
        const terms = new Set(question.split(" ").filter(word => word.length > 3 && !questionWords.has(word) && !titleWords.includes(word)));
        const facts = [development.challenge, ...development.approach, development.ownership, development.outcome,
          ...project.highlights.map(text => `Robert ${text[0].toLowerCase()}${text.slice(1)}`)];
        const relevant = facts.map(text => {
          const words = new Set(normalize(text).split(" "));
          return { text, score: [...terms].filter(term => words.has(term)).length };
        }).sort((a, b) => b.score - a.score)[0];
        if (relevant.score > 0) {
          return { reply: relevant.text, link };
        }
        return { reply: `I don’t see that detail in the ${title} case study. ${projectDetails[index][1]}`, link };
      }
    }
    if (!current.length &&
        (/\broberts?\b/.test(question) && /\b(?:professional background|career background|years of (?:engineering )?experience|roberts background)\b/.test(question) ||
          /^(?:who is he|what (?:kind of work )?does he do(?: for (?:work|a living))?)$/.test(question) && followsProfile(messages))) {
      return { reply: ownerIntro, link: { href: "#about", label: "Read about Robert" } };
    }
    if (!current.length && asksAboutWork &&
        /\b(?:(?:roberts|his) (?:(?:technical )?skills|tech stack)|(?:languages|technologies|frameworks) does (?:robert|he) use|(?:technical )?skills does (?:robert|he) have|what does (?:robert|he) work with)\b/.test(question)) {
      return { reply: "Robert specializes in Python, TypeScript, and Java. He builds backend services with FastAPI, Django, Spring Boot, and NestJS, and works with React and Next.js on the frontend. His AI stack includes RAG, hybrid search, function calling, structured outputs, and LLM evaluation.", link: { href: "#stack", label: "See the Tech Stack" } };
    }
    if (!project && asksAboutWork && /\b(?:what|which|see|show|examples|overview|interested|looking|curious)\b/.test(question) && /\b(?:projects|case studies)\b/.test(question)) {
      return { reply: "If you’re interested in AI, start with Robert’s code evaluation or knowledge retrieval projects. For backend engineering, look at his financial microservices work. SaveIT is a good example of how he combined AI document extraction with a full-stack product.", link: { href: "#case-studies", label: "Browse case studies" } };
    }
  }

  function reference(messages) {
    const selected = findProjects(messages);
    const question = questionFrom(messages.at(-1).content);
    const mentionsPortfolio = text => /\b(roberts?|bowie|portfolio|ndas?)\b/.test(text) ||
      roles.some(([company]) => ` ${text} `.includes(` ${normalize(company)} `));
    const previous = messages.length > 2 && questionFrom(messages.at(-3).content);
    if (!selected.length && !mentionsPortfolio(question) &&
        !(previous && followUp.test(question) && mentionsPortfolio(previous))) return "";
    const catalog = projects.map(({ title, company, summary }) => `${title} (${company}): ${summary.replace(/^I /, "Robert ")}`).join("\n");
    const hiringReference = !selected.length && /\b(hire|hiring|recruit\w*|interview|career|contract|role|availability|leav\w*|left)\b/.test(question)
      ? `\nHiring details:\n${globalThis.hiring.reference()}` : "";
    return `${ownerIntro} Based in ${location}. ${education} Contact email: ${contactEmail}.
Career history (company, role, dates, location, contribution):\n${roles.map(role => role.join(" | ")).join("\n")}
Project index (the three Turing projects and the clinical prototype are under NDA. The clinical prototype used simulated systems):\n${catalog}
${selected.slice(0, 2).map(({ title, dates, team, skills, development }) =>
  [title, dates, `${development.months} months`, development.team ? `Team of ${team}: ${development.team}` : `Team of ${team}`, skills, development.goal, development.challenge, ...development.approach, development.ownership, development.outcome].join(" | ")).join("\n")}${hiringReference}`;
  }

  function offlineReply(messages) {
    const question = questionFrom(messages.at(-1).content);
    if (findProjects(messages, question).length > 1) {
      return "Which project should we start with? I can walk you through each case study one at a time.";
    }
    if (/\b(roberts?|portfolio|bowie)\b/.test(question)) {
      return "I don’t have a verified answer to that in Robert’s portfolio. I can share his career history, walk through a case study, or help you reach him.";
    }
    if (followUp.test(question) || casualFollowUp.test(question)) {
      return "Which company, project, or part of Robert’s background do you mean?";
    }
    return "I can answer questions about Robert’s portfolio here. For example, you can ask about his projects, skills, or availability.";
  }

  globalThis.portfolioReplies = { answer, reference, offlineReply };
})();
