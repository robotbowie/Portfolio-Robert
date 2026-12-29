globalThis.portfolio = {
  "projects": [
    {
      "title": "Enterprise code evaluation",
      "kind": "LLM evaluation",
      "company": "Turing",
      "dates": "09/2024 – 08/2025",
      "team": "8",
      "summary": "I built isolated Python and Java test environments to measure how reliably a model could generate code and call tools.",
      "skills": "Python, FastAPI, Django, Java, Spring Boot, PostgreSQL, Redis, Celery, LLMs, Function Calling, Pytest, JUnit, Docker, AWS (EC2, S3, RDS, Lambda), Git",
      "highlights": [
        "Architected and maintained asynchronous REST microservices using FastAPI and Django, integrating with existing enterprise Java (Spring Boot) backend services to orchestrate multi-step LLM inference and tool-calling requests.",
        "Built isolated Pytest and JUnit sandbox execution harnesses with schema validation checks to benchmark model-generated Python and Java code, improving automated pass-rate accuracy by 35%.",
        "Tuned PostgreSQL indexing and distributed Redis/Celery worker queues to process high-volume evaluation batches, cutting background job latency by 40%.",
        "Standardized peer code reviews, automated test coverage, and containerized AWS/Docker deployments across a distributed remote engineering team."
      ],
      "development": {
        "goal": "Benchmark generated Python and Java code, multi-step tool calls, and structured JSON before production rollout.",
        "challenge": "High test volumes produced worker bottlenecks and inconsistent results. Each evaluation needed an isolated environment.",
        "approach": [
          "Route jobs through FastAPI and Django alongside existing Spring Boot services.",
          "Queue jobs with Redis and Celery and execute them in isolated Docker test runners.",
          "Validate Python with Pytest, Java with JUnit, and structured outputs with JSON schemas. Tune PostgreSQL indexes and worker concurrency."
        ],
        "ownership": "Robert owned evaluation APIs, runner orchestration, and queue reliability.",
        "outcome": "Automated pass-rate accuracy improved by 35%, and batch evaluation latency fell by 40%.",
        "months": 12,
        "team": "five backend engineers, two AI researchers, and one DevOps lead"
      },
      "writeup": {
        "title": "Enterprise AI & Multi-Language Code Evaluation Platform",
        "metadata": [
          "Senior Python & Backend Developer  •  Contract  |  09/2024 – 08/2025",
          "Duration: 12 Months   |   Team size: 8 (5 Backend Engineers, 2 AI Researchers, 1 DevOps Lead)",
          "Website / app: Enterprise AI Client — NDA Protected"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "This project kicked off in September 2024 to build a high-throughput backend and automated code-evaluation platform for a frontier AI enterprise client. The goal was to benchmark how reliably large language models generate real-world Python and Java code, execute multi-step tool calls, and return valid structured JSON outputs before models were promoted to production workflows."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Running thousands of untrusted, AI-generated Python and Java code snippets concurrently caused severe worker bottlenecks, flaky test results, and security isolation risks. We solved this by building containerized, network-isolated Docker sandbox runners orchestrated through asynchronous FastAPI services and distributed Redis/Celery queues, paired with deterministic Pytest, JUnit, and strict JSON-schema validation gates."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I served as the senior Python backend engineer owning the evaluation APIs, sandbox runner orchestration, and queue reliability.",
              "• Architected asynchronous REST microservices in FastAPI and Django that connected with existing enterprise Java (Spring Boot) services to route multi-step LLM inference and function-calling workflows.",
              "• Built the isolated Pytest and JUnit execution harnesses and schema validators that benchmarked generated Python and Java repositories, raising automated pass-rate accuracy by 35%.",
              "• Tuned PostgreSQL composite indexes and Redis/Celery worker concurrency, cutting batch evaluation latency by 40%.",
              "• Led peer code reviews, standardized automated test coverage, and maintained containerized AWS (EC2, S3, RDS, Lambda) deployments across our distributed team."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, FastAPI, Django, Java, Spring Boot, PostgreSQL, Redis, Celery, LLMs, Function Calling, Pytest, JUnit, Docker, AWS (EC2, S3, RDS, Lambda), Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Enterprise knowledge retrieval",
      "kind": "Document automation",
      "company": "Turing",
      "dates": "09/2025 – 03/2026",
      "team": "6",
      "summary": "I connected technical documents and legacy records to a search system that returns answers with verifiable citations.",
      "skills": "Python, FastAPI, Java, Spring Boot, PostgreSQL (pgvector), Redis, LLMs, RAG, Vector Search, Embeddings, Docker, AWS, Git",
      "highlights": [
        "Built ingestion, chunking, and hybrid semantic/keyword retrieval APIs in Python (FastAPI) alongside Java Spring Boot connectors to sync structured records from core enterprise databases into PostgreSQL (pgvector).",
        "Implemented deterministic post-processing rules alongside LLM reasoning prompts with strict JSON schema validation, reducing manual review time by 45%.",
        "Optimized vector indexing parameters and Redis caching, maintaining sub-second retrieval latency across large enterprise document repositories."
      ],
      "development": {
        "goal": "Let operations and compliance teams search documents and legacy records together and verify answers against the sources.",
        "challenge": "Vector search missed exact compliance IDs and database codes, and generated answers needed to follow a strict audit format.",
        "approach": [
          "Chunk and embed documents with FastAPI, and sync legacy records through Spring Boot connectors.",
          "Combine keyword and semantic search in PostgreSQL with pgvector.",
          "Validate structured JSON and require citations to exact source chunks. Tune the HNSW index and Redis caching."
        ],
        "ownership": "Robert owned ingestion, retrieval APIs, and database connectors.",
        "outcome": "Manual compliance review time fell by 45%, and end-to-end query latency stayed under one second.",
        "months": 7,
        "team": "four backend and AI engineers, a data engineer, and a product lead"
      },
      "writeup": {
        "title": "Enterprise RAG Knowledge & Document Automation System",
        "metadata": [
          "Senior Python & Backend Developer  •  Contract  |  09/2025 – 03/2026",
          "Duration: 7 Months   |   Team size: 6 (4 Backend/AI Engineers, 1 Data Engineer, 1 Product Lead)",
          "Website / app: Enterprise Client — NDA Protected"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "Starting in September 2025, a 6-person engineering team set out to build an internal Retrieval-Augmented Generation (RAG) and document-automation platform for an enterprise client. Operations and compliance teams were spending hours manually cross-referencing legacy Java/SQL databases against thousands of technical manuals and regulatory policies, so the goal was to let employees query both structured records and unstructured documents with verifiable source citations."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Pure vector similarity search frequently missed exact compliance IDs and database codes, while LLM responses occasionally drifted from strict audit formatting. We solved both issues by combining hybrid semantic-plus-keyword retrieval in PostgreSQL (pgvector) with deterministic post-processing rules and strict JSON-schema guardrails that forced every answer to cite exact source chunks."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I owned the end-to-end ingestion pipeline, hybrid retrieval APIs, and enterprise database connectors.",
              "• Built document chunking, embedding, and hybrid semantic/keyword search APIs in Python (FastAPI) alongside Java Spring Boot connectors that synced live records from legacy enterprise SQL systems into PostgreSQL (pgvector).",
              "• Implemented deterministic validation rules and structured JSON output enforcement on top of LLM prompts, cutting manual compliance review time by 45%.",
              "• Tuned pgvector HNSW index parameters and Redis caching layers, keeping end-to-end query latency under one second across large enterprise document stores."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, FastAPI, Java, Spring Boot, PostgreSQL (pgvector), Redis, LLMs, RAG, Vector Search, Embeddings, Docker, AWS, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Financial microservices",
      "kind": "Financial infrastructure",
      "company": "Turing",
      "dates": "04/2026 – 10/2026",
      "team": "9",
      "summary": "I replaced legacy transaction endpoints with independent services and redesigned the queries behind peak-load reporting.",
      "skills": "Python, FastAPI, Django, Java, Spring Boot, PostgreSQL, Redis, Celery, REST APIs, SQL, Docker, AWS, CI/CD, Git",
      "highlights": [
        "Refactored legacy monolithic endpoints into modular FastAPI and Java Spring Boot microservices with idempotent REST API contracts and automated Pytest/JUnit test suites.",
        "Built fault-tolerant integrations with third-party verification and financial data providers using retry queues, circuit breakers, and Redis caching.",
        "Redesigned PostgreSQL schemas, composite indexes, and batch SQL queries, cutting peak-load API response times by 30%."
      ],
      "development": {
        "goal": "Modernize a financial transaction and reporting backend without interrupting daily payments and credit verification.",
        "challenge": "Third-party API timeouts caused cascading failures and duplicate retries.",
        "approach": [
          "Move legacy endpoints into FastAPI and Spring Boot services with idempotency keys and regression tests.",
          "Isolate provider failures with circuit breakers, exponential-backoff Celery and Redis retries, and dead-letter queues.",
          "Improve reporting with PostgreSQL schema changes, composite indexes, and batch queries."
        ],
        "ownership": "Robert bridged the existing Java backend and new Python services and worked on provider integrations and reporting.",
        "outcome": "Peak-load API response times fell by 30%.",
        "months": 6,
        "team": "six backend engineers, a QA engineer, a DevOps engineer, and a tech lead"
      },
      "writeup": {
        "title": "High-Volume Financial Microservices & Data Pipeline",
        "metadata": [
          "Senior Python & Java Backend Developer  •  Contract  |  04/2026 – 10/2026",
          "Duration: 6 Months   |   Team size: 9 (6 Backend Engineers, 1 QA Engineer, 1 DevOps Engineer, 1 Tech Lead)",
          "Website / app: Financial Services Client — NDA Protected"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "In April 2026, I joined a 9-engineer team tasked with breaking up a slow, monolithic financial transaction and reporting backend for an enterprise financial services client. The goal was to modernize core payment-processing, credit-verification, and real-time reporting workflows into resilient Python and Java microservices without interrupting daily transaction volume."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Upstream third-party credit and compliance APIs suffered from intermittent timeouts, which previously caused cascading failures and duplicate transaction retries inside the monolith. We solved this by introducing idempotency keys on every API endpoint, isolating external calls behind circuit breakers and exponential-backoff Celery/Redis retry queues, and partitioning heavy reporting queries."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "Because I had deep production experience in both Python and Java, I bridged the legacy Spring Boot services and the new FastAPI microservices.",
              "• Refactored tightly coupled monolithic endpoints into modular FastAPI and Java Spring Boot microservices with idempotent REST contracts and automated Pytest/JUnit regression suites.",
              "• Built fault-tolerant integrations with external credit and compliance data providers using circuit breakers, dead-letter queues, and Redis caching.",
              "• Redesigned PostgreSQL schemas, composite indexes, and batch reporting SQL queries, reducing peak-load API response times by 30%."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, FastAPI, Django, Java, Spring Boot, PostgreSQL, Redis, Celery, REST APIs, SQL, Docker, AWS, CI/CD, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Vero K12",
      "kind": "School finance",
      "company": "Diffco",
      "dates": "08/2021 – 12/2022",
      "team": "8",
      "summary": "I built accounting, payroll and reconciliation services for U.S. school districts, with an audit trail for each fund.",
      "skills": "Python, FastAPI, Node.js (NestJS), React, Next.js, TypeScript, PostgreSQL, Redis, Apache Kafka, AI Anomaly Detection, Docker, Terraform, AWS, Git",
      "highlights": [
        "Architected fund-level accounting, AP/AR, and school district payroll services in Python and Node.js backed by PostgreSQL with double-entry integrity and audit trails.",
        "Built automated reconciliation workflows and ledger anomaly-detection checks that flagged irregular entries and shortened district financial close cycles.",
        "Developed responsive administrative and finance portals in React, Next.js, and TypeScript with role-based access controls, legacy district data-migration tools, and state-compliant financial reporting.",
        "Engineered asynchronous Kafka and Redis caching pipelines for external banking and timekeeping integrations alongside Terraform and Docker CI/CD deployments on AWS."
      ],
      "development": {
        "goal": "Build a cloud accounting and payroll platform for school districts that track restricted funds and file state reports.",
        "challenge": "A misclassified payroll or month-end entry could delay reporting, so the team needed to catch fund imbalances early.",
        "approach": [
          "Build accounting and payroll APIs in FastAPI and NestJS. Enforce double-entry ledger rules in PostgreSQL.",
          "Run reconciliation and anomaly checks before close to flag unusual account codes and fund imbalances.",
          "Build React and Next.js finance dashboards and reporting exports. Use Kafka and Redis for banking and timekeeping integrations."
        ],
        "ownership": "Robert owned payroll and accounting APIs, anomaly workflows, and finance dashboards.",
        "outcome": "Districts could catch irregular entries earlier and shorten financial close cycles.",
        "months": 17,
        "team": "four full-stack and backend engineers, two frontend engineers, a QA engineer, and a product manager"
      },
      "writeup": {
        "title": "Vero K12 — Cloud K-12 Financial, Payroll & Fund-Accounting ERP",
        "metadata": [
          "Full Stack & AI Engineer  •  Full-Time  |  08/2021 – 12/2022",
          "Duration: 17 Months   |   Team size: 8 (4 Full-Stack/Backend Engineers, 2 Frontend Engineers, 1 QA, 1 Product Manager)",
          "Website / app: https://verok12.app/"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "This project began in August 2021 with an 8-person product team to build a modern, cloud-native financial, HR, and payroll ERP tailored for small and mid-sized U.S. K–12 school districts. Unlike standard corporate accounting tools, school districts must track every dollar by restricted government fund and generate strict state compliance reports, so our goal was to replace clunky legacy on-premise systems with a fast, auditable web platform."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "School district payroll runs and month-end close cycles involved complex multi-fund splits where a single misclassified entry could stall state audit reporting for days. We solved this by enforcing strict double-entry ledger invariants at the PostgreSQL database level and building an automated AI anomaly-detection pipeline that scanned ledger batches before close to flag unusual account codes or fund imbalances."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I worked across the full stack, owning the core accounting/payroll APIs, anomaly-detection workflows, and finance administrator dashboards.",
              "• Architected fund-level accounting, accounts payable/receivable (AP/AR), and district payroll backend services in Python (FastAPI) and Node.js (NestJS) backed by PostgreSQL with immutable audit trails.",
              "• Built automated reconciliation jobs and ledger anomaly-detection checks that caught irregular entries early and shortened district financial close cycles.",
              "• Built responsive finance and district-admin portals in React, Next.js, and TypeScript featuring role-based access controls, legacy data-migration tools, and state-compliant reporting exports.",
              "• Engineered asynchronous Kafka event pipelines and Redis caching for banking and timekeeping integrations alongside Terraform and Docker CI/CD deployments on AWS."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, FastAPI, Node.js (NestJS), React, Next.js, TypeScript, PostgreSQL, Redis, Apache Kafka, AI Anomaly Detection, Docker, Terraform, AWS, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Cortex",
      "kind": "Project management",
      "company": "Diffco",
      "dates": "01/2023 – 10/2023",
      "team": "6",
      "summary": "I migrated an architecture and engineering management platform to AWS EKS with zero downtime for daily users.",
      "skills": "Python, Node.js, React, TypeScript, PostgreSQL, Redis, REST APIs, Deltek Accounting Integration, Docker, Kubernetes (AWS EKS), Terraform, Git",
      "highlights": [
        "Refactored legacy backend modules into containerized microservices and migrated live production workloads onto AWS EKS with zero downtime for daily A/E/C firm users.",
        "Built resource-forecasting, project-profitability, and Deltek accounting integration APIs backed by PostgreSQL and Redis caching to keep financial and staffing views synchronized.",
        "Developed interactive project-planning and analytics dashboards in React and TypeScript, giving firm leaders real-time visibility into utilization and budget variance.",
        "Set up automated health checks, log monitoring, and CI/CD deployment pipelines so ongoing product updates shipped smoothly without disrupting client operations."
      ],
      "development": {
        "goal": "Modernize Cortex, a project and financial management platform for architecture, engineering, and construction firms.",
        "challenge": "The application had to stay available, and concurrent edits could collide during two-way Deltek accounting sync.",
        "approach": [
          "Replace legacy modules gradually behind an API gateway and move containerized Python and Node.js services to AWS EKS.",
          "Make Deltek sync updates idempotent and use Redis locking to prevent collisions.",
          "Ship resource forecasting and profitability APIs, React dashboards, and automated release health checks."
        ],
        "ownership": "Robert led the backend refactor and Deltek APIs and contributed forecasting and utilization dashboards.",
        "outcome": "The AWS EKS migration caused zero downtime for daily users.",
        "months": 10,
        "team": "four full-stack and backend engineers, a cloud and DevOps engineer, and a product owner"
      },
      "writeup": {
        "title": "Cortex (Tipping Applications) — A/E/C Project & Financial Management SaaS Platform",
        "metadata": [
          "Full Stack & AI Engineer  •  Full-Time  |  01/2023 – 10/2023",
          "Duration: 10 Months   |   Team size: 6 (4 Full-Stack/Backend Engineers, 1 Cloud/DevOps Engineer, 1 Product Owner)",
          "Website / app: https://tippingapplications.com/db/cortex/"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "Starting in January 2023, a 6-person team took on the modernization and cloud migration of Cortex, a specialized B2B CRM and project-management SaaS platform built for architecture, engineering, and construction (A/E/C) firms. The goal was to move an aging, tightly coupled application onto managed Kubernetes on AWS while unifying project staffing, profitability forecasting, and Deltek accounting integrations."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "A/E/C firms relied on Cortex every single workday for live project staffing and Deltek accounting syncs, meaning we could not afford downtime during the cloud migration, and bi-directional accounting syncs frequently collided on concurrent edits. We solved this by strangling the legacy monolith piece by piece behind an API gateway on AWS EKS and introducing idempotent sync queues with Redis locking for Deltek financial updates."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I led the backend service refactoring, Deltek accounting integration APIs, and resource-forecasting UI modules.",
              "• Refactored legacy backend modules into containerized Python and Node.js microservices and migrated live production workloads onto AWS EKS with zero downtime for daily A/E/C users.",
              "• Built resource-forecasting, project-profitability, and Deltek accounting integration APIs backed by PostgreSQL and Redis caching so staffing and financial views stayed synchronized.",
              "• Developed interactive utilization and budget-variance dashboards in React and TypeScript for firm principals and project managers.",
              "• Configured automated health checks, structured log monitoring, and CI/CD pipelines so new releases shipped reliably without disrupting client operations."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, Node.js, React, TypeScript, PostgreSQL, Redis, REST APIs, Deltek Accounting Integration, Docker, Kubernetes (AWS EKS), Terraform, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "SaveIT",
      "kind": "Receipt automation",
      "company": "Diffco",
      "dates": "11/2023 – 08/2024",
      "team": "5",
      "summary": "I built a receipt extraction pipeline and two-way QuickBooks sync for purchases captured by email or phone.",
      "skills": "Python, Node.js, React, TypeScript, PostgreSQL, Redis, LLM APIs, OCR / Document Extraction, QuickBooks Online API, OAuth 2.0, Docker, AWS, Git",
      "highlights": [
        "Engineered an in-house AI receipt-parsing pipeline and benchmark evaluation harness that extracted merchants, dates, sales tax, and line items from email and mobile receipts with automated category tagging and duplicate prevention.",
        "Rebuilt the QuickBooks Online integration with two-way ledger synchronization, credit-card account mapping, per-receipt sync status tracking, and Google/Microsoft OAuth inbox connections.",
        "Built interactive spending charts by category, vendor filters, sales-tax toggles, and tax-ready receipt exports, streamlining monthly expense reviews for individuals and small businesses."
      ],
      "development": {
        "goal": "Capture email and mobile receipts, turn them into categorized line items, and sync them with QuickBooks Online.",
        "challenge": "Generic OCR struggled with tax lines and messy receipts. Forwarded copies created duplicates, and multiple credit cards complicated account mapping.",
        "approach": [
          "Connect Gmail and Outlook via OAuth and benchmark the in-house LLM extraction pipeline on receipts.",
          "Extract merchant, date, sales tax, and line items. Use deterministic hashes to prevent duplicate receipts.",
          "Map cards to ledger accounts and track each receipt’s QuickBooks sync state. Build spending reports and tax-ready exports."
        ],
        "ownership": "Robert owned extraction, email ingestion, the two-way QuickBooks sync, and the reporting dashboard.",
        "outcome": "The rebuilt workflow automated receipt capture, categorization, and ledger sync.",
        "months": 10,
        "team": "three full-stack and AI engineers, a mobile engineer, and a product lead"
      },
      "writeup": {
        "title": "SaveIT — AI-Powered Receipt Management & QuickBooks Sync Platform",
        "metadata": [
          "Full Stack & AI Engineer • Full-Time | 11/2023 – 08/2024",
          "Duration: 10 Months | Team size: 5 (3 Full-Stack/AI Engineers, 1 Mobile Engineer, 1 Product Lead)",
          "Website / app: saveitreceipts.com"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "In November 2023, a lean 5-person team set out to re-architect SaveIT, an automated receipt-management and expense-tracking platform across web, iOS, and Android. Users wanted receipts from their Gmail and Outlook inboxes automatically captured, itemized, categorized, and synced directly to their QuickBooks Online credit-card and bank accounts without manual data entry."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Off-the-shelf OCR struggled with messy email receipts, inconsistent tax lines, and duplicate forwarding, while QuickBooks syncs often broke when users mapped multiple corporate cards to different ledger accounts. We solved this by building an in-house LLM extraction pipeline backed by a benchmark evaluation dataset, paired with deterministic deduplication hashes and an explicit card-to-account QuickBooks sync state machine."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I owned the AI receipt-extraction backend, OAuth email ingestion, QuickBooks Online sync engine, and web reporting dashboard.",
              "• Engineered an in-house LLM receipt-parsing pipeline and evaluation harness that extracted merchants, dates, sales tax, and line items from email and mobile receipts with automated category tagging and duplicate prevention.",
              "• Rebuilt the two-way QuickBooks Online integration with credit-card account mapping, per-receipt sync status tracking, and secure Google/Microsoft OAuth inbox connections.",
              "• Built interactive spending analytics in React and TypeScript with category drill-downs, vendor filters, sales-tax toggles, and tax-ready exports for individuals and small businesses."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Python, Node.js, React, TypeScript, PostgreSQL, Redis, LLM APIs, OCR / Document Extraction, QuickBooks Online API, OAuth 2.0, Docker, AWS, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Triad Technologies",
      "kind": "Industrial commerce",
      "company": "TDK Technologies",
      "dates": "04/2020 – 12/2020",
      "team": "6",
      "summary": "I modernized inventory and order lookup for industrial buyers and reduced peak API latency by 45%.",
      "skills": "Java, Spring Boot, Spring Data JPA, PostgreSQL, Redis, RabbitMQ, OAuth 2.0, JWT, Docker, AWS (ECS, RDS, SQS, API Gateway), JUnit, Git",
      "highlights": [
        "Designed and built versioned REST microservices in Java (Spring Boot) backed by PostgreSQL and a Redis caching layer to expose real-time product availability, pricing, and B2B order status.",
        "Added asynchronous event-driven messaging with RabbitMQ and AWS SQS alongside OAuth 2.0 / JWT authentication to synchronize ERP inventory feeds and handle peak customer traffic reliably.",
        "Tuned composite SQL indexes and query execution plans, cutting peak API response latency by 45% across high-volume catalog and order-lookup endpoints.",
        "Automated container builds and AWS deployments while mentoring internal client developers on test-driven development (TDD) and JUnit test coverage before transitioning ownership to the internal team."
      ],
      "development": {
        "goal": "Modernize industrial ordering so buyers could see availability, contract pricing, and order status online.",
        "challenge": "Live warehouse feeds and customer pricing queries caused lock contention and slow pages during peak ordering.",
        "approach": [
          "Build versioned Spring Boot APIs for availability, pricing, and order status.",
          "Cache catalog and pricing reads with Redis and decouple ERP inventory updates using RabbitMQ and AWS SQS.",
          "Tune PostgreSQL indexes and query plans, automate AWS deployments, and hand ownership to the client team."
        ],
        "ownership": "Robert owned Java ordering services, ERP messaging, and client team enablement.",
        "outcome": "Peak API response latency on catalog and order lookup fell by 45%.",
        "months": 8,
        "team": "four backend developers, a frontend developer, and a scrum master and tech lead"
      },
      "writeup": {
        "title": "Triad Technologies — B2B Industrial Ordering & Account Management Backend",
        "metadata": [
          "Backend Developer • Contract | 04/2020 – 12/2020",
          "Duration: 8 Months | Team size: 6 (4 Backend Developers, 1 Frontend Developer, 1 Scrum Master/Tech Lead)",
          "Website / app: triadtechnologies.com"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "This engagement started in April 2020 when I joined a 6-person consulting squad embedded inside Triad Technologies' digital engineering team. The goal was to modernize their legacy B2B ordering, real-time inventory lookup, and customer account-management backend into modular Java microservices on AWS so industrial buyers could place and track complex part orders online."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Catalog searches and customer-specific contract pricing queries had to pull live availability across multiple warehouse ERP feeds, causing slow page loads and lock contention during peak ordering hours. We solved this by introducing a Redis read-through caching layer for catalog and pricing rules, tuning composite PostgreSQL indexes, and decoupling ERP inventory updates via RabbitMQ and AWS SQS."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I worked as a senior Java backend developer owning core catalog/ordering microservices, asynchronous ERP messaging, and client team enablement.",
              "• Designed and built versioned REST microservices in Java (Spring Boot) backed by PostgreSQL and Redis caching to serve real-time product availability, contract pricing, and B2B order status.",
              "• Implemented asynchronous event-driven messaging with RabbitMQ and AWS SQS alongside OAuth 2.0 / JWT authentication to keep warehouse ERP inventory synchronized under peak traffic.",
              "• Tuned composite SQL indexes and query execution plans, cutting peak API response latency by 45% across high-volume catalog and order-lookup endpoints.",
              "• Automated Docker builds and AWS (ECS, RDS) deployments while pairing with internal client developers on TDD and JUnit test coverage before handing over full ownership."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Java, Spring Boot, Spring Data JPA, PostgreSQL, Redis, RabbitMQ, OAuth 2.0, JWT, Docker, AWS (ECS, RDS, SQS, API Gateway), JUnit, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Factom Harmony",
      "kind": "Document provenance",
      "company": "Factom",
      "dates": "02/2019 – 03/2020",
      "team": "7",
      "summary": "I connected mortgage systems to blockchain proof services so lenders could verify the integrity of loan documents.",
      "skills": "Java, Spring Boot, REST APIs, JSON-RPC, Go (factomd / walletd), PostgreSQL, Cryptographic Hashing, Docker, Linux, Git",
      "highlights": [
        "Built Java (Spring Boot) integration services and REST/JSON-RPC connectors bridging enterprise mortgage and document-management systems with Factom's Go-based protocol nodes (factomd and walletd).",
        "Developed verifiable audit-room and document-anchoring workflows using asynchronous Entry Credit (EC) commit queues, cryptographic hash verification, and Merkle-tree proof validation so lenders could prove document integrity during compliance audits.",
        "Implemented offline transaction signing and PostgreSQL audit-trail persistence layers, insulating enterprise customers from cryptocurrency volatility while maintaining predictable fixed-cost API operations.",
        "Collaborated with core Go protocol engineers and enterprise solutions architects to benchmark API throughput, resolve node synchronization edge cases, and support production client integrations."
      ],
      "development": {
        "goal": "Help mortgage lenders and servicers verify document integrity during audits without managing cryptocurrency.",
        "challenge": "Bursts of loan documents and blockchain confirmation delays constrained throughput.",
        "approach": [
          "Connect enterprise mortgage systems to Factom’s Go nodes with Spring Boot and REST/JSON-RPC.",
          "Batch anchoring requests asynchronously, sign transactions offline, and verify hashes and Merkle proofs.",
          "Store the audit trail in PostgreSQL so API calls can return while blockchain commits settle."
        ],
        "ownership": "Robert owned the Java integration layer linking client mortgage systems to Factom’s protocol nodes.",
        "outcome": "Lenders could verify document integrity while blockchain settlement ran in the background.",
        "months": 14,
        "team": "three enterprise Java engineers, three Go protocol engineers, and a solutions architect"
      },
      "writeup": {
        "title": "Factom Harmony — Enterprise Blockchain Audit & Mortgage Compliance Platform",
        "metadata": [
          "Java / Enterprise Integration Developer • Full-Time | 02/2019 – 03/2020",
          "Duration: 14 Months | Team size: 7 (3 Enterprise/Java Engineers, 3 Go Protocol Engineers, 1 Solutions Architect)",
          "Website / app: inveniam.io (Factom Harmony Platform — Acquired by Inveniam)"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "I joined the Factom Harmony team in Austin in February 2019 as part of a 7-person engineering group building enterprise blockchain audit and document-provenance software for mortgage lenders and loan servicers. The goal was to let regulated financial institutions anchor tamper-proof loan files and compliance events onto the Factom blockchain through standard REST APIs—without ever holding or managing cryptocurrency directly."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Enterprise mortgage systems generated bursts of thousands of loan documents that needed cryptographic anchoring, yet blockchain block confirmation times and Entry Credit wallet management created throughput bottlenecks and key-security risks. We solved this by building an asynchronous Java batching queue with offline transaction signing, Merkle-tree proof verification, and local PostgreSQL audit persistence so enterprise APIs responded immediately while commits settled reliably in the background."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I owned the Java enterprise integration middleware that bridged corporate client systems with our Go protocol team's core blockchain nodes.",
              "• Built Java (Spring Boot) integration services and REST/JSON-RPC connectors linking enterprise mortgage and document-management software to Factom's Go nodes (factomd and walletd).",
              "• Developed verifiable audit-room and document-anchoring workflows using asynchronous Entry Credit commit queues, SHA-256 hash verification, and Merkle-tree proof checks for compliance audits.",
              "• Implemented offline transaction signing and PostgreSQL audit-trail storage, shielding enterprise customers from crypto volatility while maintaining fixed-cost API operations.",
              "• Partnered with Go protocol engineers and solutions architects to stress-test throughput, resolve node sync edge cases, and support production mortgage client rollouts."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Java, Spring Boot, REST APIs, JSON-RPC, Go (factomd / walletd), PostgreSQL, Cryptographic Hashing, Docker, Linux, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Hatchways",
      "kind": "Member experience",
      "company": "The BHW Group",
      "dates": "12/2017 – 01/2019",
      "team": "6",
      "summary": "I built membership, room booking and café ordering into a single account for a Dallas coworking space.",
      "skills": "React, React Native, TypeScript, JavaScript, SQL Server, REST APIs, Payment Integration, HTML5, CSS3, Git",
      "highlights": [
        "Built self-service member workflows for membership tiers, conference-room reservations, café ordering, and unified billing using React, TypeScript, and RESTful backend APIs.",
        "Refactored mobile data-fetching flows and SQL Server queries across companion mobile and responsive web views, cutting load times in half across client releases.",
        "Worked side-by-side with Austin product owners, UX designers, and Hatchways founders from initial scoping and prototyping through production launch and post-launch monitoring."
      ],
      "development": {
        "goal": "Give coworking members one account for memberships, room bookings, café orders, and billing.",
        "challenge": "Fragmented mobile requests slowed screens on cellular networks, and simultaneous bookings risked double reservations.",
        "approach": [
          "Build membership, booking, and café workflows in React and React Native.",
          "Consolidate mobile API requests and tune SQL Server queries for calendars, menus, and balances.",
          "Use server-side booking locks and update the interface when reservations change."
        ],
        "ownership": "Robert owned member self-service workflows, booking and billing screens, and API performance tuning.",
        "outcome": "Screen load times fell by half across client releases.",
        "months": 14,
        "team": "three web and mobile developers, a backend developer, a UX designer, and a product manager"
      },
      "writeup": {
        "title": "Hatchways — Coworking Member Portal & Mobile Workspace App",
        "metadata": [
          "Web & Mobile Developer • Full-Time | 12/2017 – 01/2019",
          "Duration: 14 Months | Team size: 6 (3 Web/Mobile Developers, 1 Backend Developer, 1 UX Designer, 1 Product Manager)",
          "Website / app: hatchways.com"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "Starting in December 2017, a 6-person product and design team built a custom member web portal and companion mobile/tablet app for Hatchways, a Dallas coworking workspace. The goal was to give full-time members and day-pass visitors one seamless digital experience to manage memberships, reserve conference rooms, order food from the on-site café, and pay through a single unified account."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Mobile and tablet users experienced noticeable lag when loading live room-availability calendars alongside café menus and account balances over cellular connections, and simultaneous room bookings risked double-reservations. We solved this by consolidating fragmented mobile API calls into streamlined payloads, optimizing SQL Server queries, and adding server-side booking locks with instant UI state updates."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I worked across the React web portal and React Native mobile app, owning member self-service flows, booking/billing UI, and API performance tuning.",
              "• Built self-service workflows for membership plans, real-time conference-room reservations, café ordering, and unified billing using React, React Native, TypeScript, and REST APIs.",
              "• Refactored mobile data-fetching flows and SQL Server queries across companion mobile and responsive web views, cutting screen load times in half across client releases.",
              "• Collaborated closely with Austin product managers, UX designers, and Hatchways founders from wireframes through App Store/web launch and post-launch monitoring."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "React, React Native, TypeScript, JavaScript, SQL Server, REST APIs, Payment Integration, HTML5, CSS3, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Docket Navigator",
      "kind": "Legal research",
      "company": "The BHW Group",
      "dates": "09/2016 – 11/2017",
      "team": "6",
      "summary": "I built multi-field patent litigation search and case analytics for attorneys working across U.S. courts.",
      "skills": "JavaScript, TypeScript, React, Angular, SQL Server, MySQL, REST APIs, HTML5, CSS3, Git",
      "highlights": [
        "Built interactive multi-criteria search interfaces and case/judge analytics views in React and TypeScript, allowing attorneys to filter and compare litigation rulings across dozens of structured data fields.",
        "Optimized relational SQL queries and backend API endpoints for large court-order datasets, keeping search and report-rendering response times fast under peak daily usage.",
        "Collaborated directly with UX designers, product managers, and legal domain stakeholders in Austin through iterative sprint demos, code reviews, and production releases."
      ],
      "development": {
        "goal": "Help patent litigators search structured court orders and compare cases, judges, and outcomes.",
        "challenge": "Combining many legal filters led to expensive SQL joins and sluggish rendering on large result tables.",
        "approach": [
          "Build multi-filter search and analytics views in React, Angular, and TypeScript.",
          "Optimize SQL Server and MySQL filters and REST endpoints, and pre-aggregate common judge and venue analytics.",
          "Paginate and virtualize large result grids so the browser renders only the rows it needs."
        ],
        "ownership": "Robert focused on interactive search, analytics reports, and relational query optimization.",
        "outcome": "The changes kept search and custom report generation responsive during peak usage.",
        "months": 15,
        "team": "four full-stack and frontend engineers, a UX designer, and a product manager"
      },
      "writeup": {
        "title": "Docket Navigator — Legal Research & Litigation Analytics Web Platform",
        "metadata": [
          "Web & Mobile Developer • Full-Time | 09/2016 – 11/2017",
          "Duration: 15 Months | Team size: 6 (4 Full-Stack/Frontend Engineers, 1 UX Designer, 1 Product Manager)",
          "Website / app: docketnavigator.com"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "I joined this 6-person engineering team in September 2016 to build and expand web application features for Docket Navigator, a specialized patent litigation research and analytics platform used by intellectual property attorneys across U.S. district courts and the PTAB. The goal was to help legal teams search hundreds of thousands of structured court orders and generate custom judge, patent, and party analytics reports in seconds."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Attorneys frequently ran complex multi-filter searches combining dozens of legal criteria (judge, venue, motion type, patent claim, outcome) at the same time, which caused heavy SQL Server/MySQL joins and sluggish browser rendering on large result tables. We solved this by optimizing relational query filters, paginating and virtualizing large result grids on the frontend, and pre-aggregating common judge/venue analytics views."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "I focused on interactive search UI components, analytics report views, and relational query optimization.",
              "• Built multi-criteria search builders and interactive case/judge analytics views in React, Angular, and TypeScript so attorneys could filter and compare rulings across dozens of structured fields.",
              "• Optimized SQL Server and MySQL queries alongside REST API endpoints for large court-order datasets, keeping search and custom report generation fast during peak weekday usage.",
              "• Worked directly with UX designers, product managers, and legal domain editors in Austin through iterative sprint demos, code reviews, and production releases."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "JavaScript, TypeScript, React, Angular, SQL Server, MySQL, REST APIs, HTML5, CSS3, Git"
            ]
          }
        ]
      }
    },
    {
      "title": "Clinical Care & Provider Interoperability Portal",
      "kind": "Healthcare interoperability",
      "company": "Confidential healthcare client",
      "dates": "01/2021 – 07/2021",
      "team": "4",
      "summary": "I built a prototype that brought records from simulated EHR systems into one clinician dashboard using HL7 FHIR R4.",
      "skills": "Java, Spring Boot, Spring Security, HAPI FHIR, HL7 FHIR (R4), PostgreSQL (JSONB), REST APIs, OAuth 2.0 / SMART on FHIR, Angular, TypeScript, Docker, AWS (ECS, RDS), JUnit, Git",
      "highlights": [
        "Built a Spring Boot service that validated and normalized FHIR R4 bundles with HAPI FHIR and stored them in PostgreSQL using JSONB.",
        "Implemented scope-based access with OAuth 2.0 and SMART on FHIR, and logged access for auditing.",
        "Built an Angular and TypeScript dashboard so clinicians could review care plans, medications, and encounter histories in one place."
      ],
      "development": {
        "goal": "Built a full-stack clinical care-coordination and EHR interoperability prototype designed to unify patient demographics, care plans, medications, and encounter histories across simulated healthcare systems using HL7 FHIR R4 REST APIs.",
        "challenge": "Patient information was split across simulated EHR systems. The dashboard needed a consistent view of each chart while respecting access scopes.",
        "approach": [
          "Built a Spring Boot service that validated and normalized FHIR R4 bundles with HAPI FHIR and stored them in PostgreSQL using JSONB.",
          "Implemented scope-based access with OAuth 2.0 and SMART on FHIR, and logged access for auditing.",
          "Built an Angular and TypeScript dashboard so clinicians could review care plans, medications, and encounter histories in one place."
        ],
        "ownership": "Backend Developer (Primary Focus: Java & HL7 FHIR) — Architected and built the core Java (Spring Boot) integration backend using HAPI FHIR R4 to ingest, validate, and normalize clinical FHIR bundles into PostgreSQL. Implemented OAuth 2.0 / SMART on FHIR scope-based security and audit logging, and built the companion Angular and TypeScript clinician dashboard to eliminate manual cross-portal chart lookups.",
        "outcome": "The prototype brought demographics, care plans, medications, and encounter histories into a single clinician dashboard.",
        "months": 7
      },
      "writeup": {
        "title": "Clinical Care & Provider Interoperability Portal",
        "metadata": [
          "Backend Developer • Contract | 01/2021 – 07/2021",
          "Duration: 7 Months | Team size: 4",
          "Website: NDA"
        ],
        "sections": [
          {
            "heading": "The Story & Business Goal",
            "paragraphs": [
              "Built a full-stack clinical care-coordination and EHR interoperability prototype designed to unify patient demographics, care plans, medications, and encounter histories across simulated healthcare systems using HL7 FHIR R4 REST APIs."
            ]
          },
          {
            "heading": "The Hardest Technical Problem & How We Solved It",
            "paragraphs": [
              "Patient information was split across simulated EHR systems. The dashboard needed a consistent view of each chart while respecting access scopes.",
              "Built a Spring Boot service that validated and normalized FHIR R4 bundles with HAPI FHIR and stored them in PostgreSQL using JSONB.",
              "Implemented scope-based access with OAuth 2.0 and SMART on FHIR, and logged access for auditing.",
              "Built an Angular and TypeScript dashboard so clinicians could review care plans, medications, and encounter histories in one place."
            ]
          },
          {
            "heading": "My Specific Role & Ownership",
            "paragraphs": [
              "Backend Developer (Primary Focus: Java & HL7 FHIR) — Architected and built the core Java (Spring Boot) integration backend using HAPI FHIR R4 to ingest, validate, and normalize clinical FHIR bundles into PostgreSQL. Implemented OAuth 2.0 / SMART on FHIR scope-based security and audit logging, and built the companion Angular and TypeScript clinician dashboard to eliminate manual cross-portal chart lookups."
            ]
          },
          {
            "heading": "Technical skills",
            "paragraphs": [
              "Java, Spring Boot, Spring Security, HAPI FHIR, HL7 FHIR (R4), PostgreSQL (JSONB), REST APIs, OAuth 2.0 / SMART on FHIR, Angular, TypeScript, Docker, AWS (ECS, RDS), JUnit, Git"
            ]
          }
        ]
      }
    }
  ],
  "roles": [
    [
      "Turing",
      "Senior Python Developer · Contract",
      "Sep 2024 – Oct 2026",
      "Remote, US",
      "Standardized code reviews, OpenTelemetry tracing, and containerized deployments across remote engineering teams."
    ],
    [
      "Diffco",
      "Full Stack & AI Engineer",
      "Aug 2021 – Aug 2024",
      "Sunnyvale, CA · Remote from Austin, TX",
      "Shortened feature release cycles by about 40% with automated testing and CI/CD. Mentored junior developers through code reviews and design discussions."
    ],
    [
      "TDK Technologies",
      "Backend Developer · Contract",
      "Apr 2020 – Jul 2021",
      "Chesterfield, MO · Remote, US",
      "Automated Docker builds and AWS deployments, and paired with client engineers on code reviews and integration testing."
    ],
    [
      "Factom",
      "Java / Enterprise Integration Developer",
      "Feb 2019 – Mar 2020",
      "Onsite · Austin, TX",
      "Built Java integrations and Python verification tools to help enterprise clients validate documents and audit records."
    ],
    [
      "The BHW Group",
      "Web & Mobile Developer",
      "Sep 2016 – Jan 2019",
      "Onsite · Austin, TX",
      "Built cross-platform mobile apps and automated client data onboarding with Python migration scripts."
    ]
  ]
};
