# Knowledge base (generated from the site; do not edit by hand)

## Contact
- Email: msaha4@asu.edu
- LinkedIn: https://www.linkedin.com/in/mainaksaha08/
- GitHub: https://github.com/MAINAKSAHA07
- GitScore 90/100 across 68 repos: https://githired.tech/developer/MAINAKSAHA07
- Résumé PDF: [/assets/MAINAKSAHA.pdf](/assets/MAINAKSAHA.pdf)
- Contact form: [/#contact](/#contact)

## Experience (newest first)
### Backend Engineer, Cetana, US (Sep 2026 – Present) (current role)
Backend, AI agent and cloud work on client and internal platforms, from health care to professional services.
- Health-benefits client: built an AI care-navigation assistant on Amazon Bedrock AgentCore with FastAPI and React, plus its AWS platform (Terraform, EKS, Argo CD GitOps) and a privacy-safe analytics console.
- AI agent orchestration: GitHub work items run by Claude Code agents in Docker containers, on an event-sourced hexagonal architecture with full simulation tests.
- Commercial and workforce risk engine where deterministic Python owns every number and the LLM only narrates cited facts (439 tests, 42 architecture checks).
- Client builds across NestJS, Prisma, FastAPI and PostgreSQL: an HOA portal with Plaid/Moov payments, plain-English analytics over ClickHouse, a privacy-first autism activity monitor and a self-service deployment assistant.

### Co-Founder & CTO, Smono.app (Apr 2026 – Sep 2026)
Architected and shipped the full product across web and mobile, with AI personalization.
- React/TypeScript + PocketBase product live in 9 languages with country-aware pricing across 30 countries.
- Server-side AI proxy with rate limiting, caching and graceful fallback: keys never touch the client.
- Behavioral learning and belief tracking that measure change across a 30-day program.

### Backend Developer, Supatrack (Feb 2026 – May 2026)
First backend engineer on a live fitness-coaching platform.
- Owned FastAPI, PostgreSQL and AWS services from architecture through deployment.
- AI nutrition pipelines with OpenAI and external APIs for automated meal logging.
- WebSocket services for live coach–client chat and notifications.

### Graduate Research Assistant, Adidas project, Arizona State University (May 2025 – Aug 2026)
Real-time sports tech: sensor streaming, computer vision and closed-loop feedback.
- 500 Hz dual-device sensor streaming (ESP32 + iOS) with sync, visualization and haptics.
- Swift + OpenCV detection stack for live and recorded training feedback.
- End-to-end AI emotion platform with FastAPI, AWS, PostgreSQL and React.

### Software Engineer, LLM Evaluation, AfterQuery Experts (Aug 2025 – Dec 2025)
High-throughput evaluation infrastructure for frontier LLM agent workflows.
- Distributed evaluation runs with CI-integrated testing and observability.
- Adversarial multi-step Unix and infrastructure scenarios for agent reliability.

### Graduate Research Associate, ASU TEAL Lab (Aug 2025 – Oct 2025)
Interactive haptics research tooling for human-subjects studies.
- Audio-Vibration Rating Explorer across 1,000+ sounds and 4,000+ ratings.
- Real-time audio-to-vibration mapping with WaveSurfer.js, hosted on AWS EC2.

### Full Stack Developer, The Language Network (Aug 2021 – Dec 2022)
Built and scaled the core edtech platform.
- Full-stack LMS in React, Node.js and MongoDB with third-party integrations.
- SEO and analytics work that lifted search visibility and organic traffic.

## Case studies (each has its own page)
### AI Care Navigation Assistant for a Health-Benefits Client, page [/work/ai-care-navigation](/work/ai-care-navigation)
- Kind: Client work · Cetana
- Role: Backend, agent and platform engineer at Cetana (client name withheld)
- Stack: FastAPI, Bedrock AgentCore, React, Terraform, EKS, Argo CD, PostgreSQL, Keycloak
- Summary: A member-facing AI assistant for a US health-benefits company, from sign-up to a booked nurse callback.
- Overview: An AI assistant that helps members of employer health plans with onboarding and specialty care: it checks who they are and what they are covered for, matches providers, estimates costs, reads their documents and books a nurse callback. The agent runs on Amazon Bedrock AgentCore with Claude Haiku. The platform runs on AWS, built with Terraform and deployed through Argo CD.
- Problem: Finding specialty care meant phone calls about eligibility, providers, costs and nurses. The client wanted one assistant to handle all of it safely: verify the member, use only approved data, catch urgent symptoms, and never expose protected health information.
- What he built:
  - Passwordless sign-up and sign-in (Keycloak magic links sent through Amazon SES) with checks for census identity, adult age, current coverage and four versioned consents.
  - Agent runtime on Amazon Bedrock AgentCore: Strands orchestration, seven Gateway/MCP business tools, AgentCore Memory and member context resolved on the server.
  - Provider matching, plan-benefit cost estimates, encrypted document uploads with knowledge-base retrieval, and nurse callback booking through Cal.com.
  - Red-flag screening in the backend with fixed urgent guidance. Guest chats are rate-limited and can never call member tools.
  - Analytics console for staff: 8 sections and 45 defined metrics. Small counts are hidden on the server before they reach the browser, every read goes to an append-only access log, and sign-in is an email link limited to the company domain.
  - Imaging hand-off: exam lookup and nearby-center search through an imaging marketplace API, with orders and files passed to the client’s Salesforce.
- Architecture:
  - React 19 + TypeScript web app, FastAPI backend (async SQLAlchemy, Alembic, PostgreSQL), and the agent runtime deployed separately on AgentCore.
  - Every action writes an event to a transactional outbox (31 event types) that is delivered to S3. The analytics aggregator reads it read-only and stores counts only.
  - AWS in Terraform: EKS, ALB, RDS, ECR, KMS and External Secrets. Argo CD GitOps with Image Updater promotes builds through dev, stage and prod.
  - Security Hub controls handled in Terraform rather than by hand, and a 13-stage setup guide with an architecture and cost review handed to the client.

### AI Agent Orchestration Platform, page [/work/agent-orchestration-platform](/work/agent-orchestration-platform)
- Kind: Internal platform · Cetana
- Role: Backend engineer at Cetana
- Stack: Python, Docker, Claude Code, GitHub API, Redis, OpenTelemetry
- Summary: AI coding agents that pick up GitHub work items and run in containers, with every step event-sourced.
- Overview: A platform that automates software delivery with specialized AI agents. GitHub work items come in, Claude Code agents work on them in isolated Docker containers, and results go back to the repository. Built on a hexagonal architecture with event sourcing, so every run has a full audit trail and whole workflows can be simulated in tests.
- Problem: Handing development work to AI agents only helps if a team can see and trust what happened: which ticket, which agent, what changed and why a run failed. It also has to be testable without spending model credits or touching real repositories.
- What he built:
  - Workflow engine that moves GitHub work items through pipeline stages to specialized agents.
  - Containerized agent execution with Claude Code, isolated per run.
  - Event-sourced audit trail of every workflow step, with web API, CLI, WebSocket and webhook entry points.
  - Web UI for configuration, with settings stored in the database instead of files.
  - Simulation adapters (in-memory GitHub, Docker and agent) so full workflows run end to end in tests.
- Architecture:
  - Hexagonal (ports and adapters): pure domain models, ports such as ITicketSystem, ICodingAgent and IContainer, and adapters for GitHub, Docker and Claude Code.
  - Python 3.11 services with Redis and Elasticsearch pipelines and an OpenTelemetry collector.
  - Unit, integration and full-workflow simulation test suites, with Docker multi-arch builds and GitHub Actions CI.

### Pestyfi — Pest Control Booking Platform, page [/work/pestyfi](/work/pestyfi)
- Kind: Production · Live
- Role: Full-stack engineer, built end to end
- Stack: React, PocketBase, Express, WhatsApp, Web Push
- Summary: A live booking platform for Hindustan Pest Control, from first tap to technician dispatch.
- Overview: Production booking platform for Hindustan Pest Control: multi-step scheduling, pin-code serviceability, realtime updates, WhatsApp and web-push notifications, and an admin operations dashboard.
- Problem: Booking a pest-control visit meant phone calls and manual follow-up. Customers needed to see rates, check whether their area is served and pick a slot themselves, while staff needed one place to run the day.
- What he built:
  - Live booking flow with service rates, property types, calendar scheduling and address validation by pin code.
  - Realtime booking status sync, with WhatsApp and web-push alerts for both customers and staff.
  - Admin dashboard for operations, customer profiles and sales notifications.
- Architecture:
  - React client talking to PocketBase for auth, data and realtime subscriptions.
  - Express service for notification fan-out (WhatsApp + Web Push).
  - Pin-code serviceability checked before a slot can be booked.
- Links: [Live site](https://pestyfi.com), [Code](https://github.com/MAINAKSAHA07/pestify)

### Smono — Addiction Recovery Platform, page [/work/smono](/work/smono)
- Kind: Startup · Co-Founder & CTO
- Role: Co-Founder & CTO (Apr 2026 – Sep 2026)
- Stack: React, TypeScript, PocketBase, Docker, React Query, Recharts, OpenAI
- Summary: A multilingual quit program with private, server-side AI personalization.
- Overview: Mobile-first behavioral quit program with KYC onboarding, quit archetypes, craving support, journaling, a structured multi-day program and an RBAC admin backoffice.
- Problem: People trying to quit need support at the moment a craving hits, in their own language, and personalized without their data or the AI keys leaking into the client.
- What he built:
  - Full product on React/TypeScript + PocketBase, live in 9 languages with country-aware pricing across 30 countries.
  - 10-day and smoke-free support flows: daily sessions, craving support, journaling and achievement tracking.
  - Multi-step KYC, archetype assignment, reminders and web-push notifications.
  - Behavioral learning and belief tracking that measure change across a 30-day program.
  - Admin backoffice with RBAC, analytics, support tickets and Recharts progress views.
- Architecture:
  - Server-side AI proxy with rate limiting, caching and graceful fallback: keys never touch the client.
  - Open Knowledge Format (OKF), a git-versioned knowledge base so AI decisions are auditable.
  - React Query caching over PocketBase, shipped in Docker.
- Links: [Code](https://github.com/MAINAKSAHA07/QUITHERO)

### AI Calling Agent System, page [/work/ai-calling-agent](/work/ai-calling-agent)
- Kind: Applied AI · Voice
- Role: Solo build: architecture and implementation
- Stack: FastAPI, Twilio, OpenAI Realtime, PostgreSQL, Redis, Celery
- Summary: An outbound voice agent that qualifies leads and books meetings on its own.
- Overview: Outbound sales calling bot using Twilio telephony and the OpenAI Realtime API for natural conversations, lead qualification, objection handling and autonomous meeting booking.
- Problem: Sales teams spend hours dialing lists to find the few people ready to talk. The agent needed to hold a natural, low-latency conversation and hand back only booked, qualified meetings.
- What he built:
  - CSV lead upload, queueing and timezone-aware scheduling of calls.
  - Natural conversations with lead qualification and objection handling, in an Indian English voice.
  - Google Calendar booking straight from the call.
  - Analytics, call-recording hooks and DNC/compliance-minded lead handling.
- Architecture:
  - Twilio media stream → WebSocket → FastAPI → OpenAI Realtime, a full-duplex audio pipeline.
  - Celery workers on Redis for call queueing and scheduling.
  - PostgreSQL for leads, call outcomes and analytics.

### Rave — Event Ticketing Platform, page [/work/rave](/work/rave)
- Kind: Full-stack · Payments
- Role: Full-stack engineer, built end to end
- Stack: Next.js, TypeScript, Node.js, Razorpay, PocketBase, D3.js, Docker
- Summary: Ticketing with real-time seat inventory, refunds and QR check-in.
- Overview: Full-stack ticketing platform with real-time seat inventory, concurrent payment processing, automated refunds, QR check-in and D3.js organizer dashboards.
- Problem: Selling seats for live events means many buyers racing for the same inventory, money that has to settle correctly, and a door team that needs to check people in fast.
- What he built:
  - Multi-currency ticketing with a Next.js frontend, organizer dashboard and Node.js service layer.
  - Razorpay integration with automated refunds and GST-aware T+2 settlements.
  - Real-time seat inventory and QR check-in.
  - D3.js dashboards for sales, attendance and revenue.
- Architecture:
  - PocketBase + Google OAuth with RBAC roles: owner, organizer, marketer, volunteer.
  - Separate customer app and back-office app.
  - AWS-ready Docker infrastructure.
- Links: [Live site](https://rave-eta.vercel.app/), [Back office](https://ravebackoffice.vercel.app/), [Code](https://github.com/MAINAKSAHA07/rave)

### Restaurant Management System — Multi-Tenant SaaS, page [/work/restaurant-saas](/work/restaurant-saas)
- Kind: SaaS · Multi-tenant
- Role: Full-stack engineer, built end to end
- Stack: Next.js 14, TypeScript, TurboRepo, PocketBase, Razorpay, D3.js
- Summary: One multi-tenant platform for QR ordering, the kitchen and the books.
- Overview: Operating platform for restaurants: QR ordering, live table state, a Kitchen Display System, payments, GST-aware financial reporting and analytics dashboards.
- Problem: Restaurants juggle separate tools for ordering, the kitchen, payments and tax reports. Each restaurant’s data also had to stay isolated on shared infrastructure.
- What he built:
  - QR ordering with coupons, GST-aware carts and Razorpay payments.
  - Interactive floor plans with drag-and-drop tables and live table state.
  - Kitchen Display System for real-time tickets.
  - Reservations, reporting, daily sales and GST summaries.
- Architecture:
  - TurboRepo monorepo: customer web app and back office sharing packages.
  - Tenant isolation on PocketBase with Admin / Manager / Staff RBAC.
  - D3.js analytics dashboards.
- Links: [Live site](https://restaurant-customer-web.netlify.app/), [Back office](https://restaurant-backoffice.netlify.app/orders), [Code](https://github.com/MAINAKSAHA07/resturantmanager)

### Adidas Sports Research — BounceBackTrainer & Bee Data Logger, page [/work/adidas-sports-research](/work/adidas-sports-research)
- Kind: Research · iOS + Hardware
- Role: Graduate Research Assistant, ASU (May 2025 – Aug 2026)
- Stack: Swift, SwiftUI, CoreBluetooth, OpenCV, ESP32, iOS 17
- Summary: 500 Hz sensor streaming and computer-vision feedback for athletes, on iPhone.
- Overview: Real-time sports tech for an Adidas-sponsored project at Arizona State University: dual-device sensor streaming, computer vision and closed-loop training feedback.
- Problem: Coaches wanted objective, instant feedback on ball control and force during training, which meant fast, reliable data from two sensors and the camera at once, on a phone.
- What he built:
  - Bee Data Logger: a SwiftUI app that connects to two ESP32 loggers at once and streams FSR readings at 500 Hz, with per-device reconnect and diagnostics.
  - BounceBackTrainer: live and recorded video analysis for trajectory, target hits and instant accuracy feedback.
  - FFT-based and contour/color ball detection with temporal consistency and confidence scores.
  - Bullseye target and boundary-tape detection for structured training sessions.
- Architecture:
  - Single-central CoreBluetooth manager on a dedicated queue for dual-device scan, connect and notify.
  - CSV sensor packets (epoch + FSR channels) parsed off the main thread into live dashboard cards.
  - Swift + OpenCV detection pipeline for camera and offline video.
- Links: [BounceBackTrainer code](https://github.com/MAINAKSAHA07/Bounceapp), [Bee Data Logger code](https://github.com/MAINAKSAHA07/volleyball-app)

## Client work at Cetana (listed at /#work; client names are withheld, never guess them)
- Commercial and workforce risk engine: Operating platform for professional-services firms that ties contracts (MSAs, SOWs, rate cards) to capacity, timesheets and actuals. Deterministic Python owns every financial number; the LLM only narrates cited facts and fails closed. 439 automated tests and 42 architecture checks, enforced by AST analysis on every build. Stack: FastAPI, Next.js, Supabase, PostgreSQL, Terraform, Cloud Run.
- Natural-language analytics: Plain-English questions over 68 ClickHouse models: a FastAPI service plans the query with GPT-4o-mini, runs it through the Wren semantic layer and streams a narrated answer, with a DuckDB fallback. Stack: FastAPI, Wren Engine, ClickHouse, OpenAI, EC2.
- HOA community portal: Portal for homeowners and boards plus a platform admin console on one shared API: dues payments through Plaid and Moov, Google sign-in and Gmail, a Gemini assistant and WhatsApp messaging. Stack: NestJS, TypeORM, PostgreSQL, React, Plaid, Supabase.
- Privacy-first autism activity monitor: Families record on their own device; clips are scored after capture by an X-CLIP few-shot action-detection service, and families decide what clinicians can see through grant-scoped rows. An earlier prototype classified three behavioral states from body landmarks at about 29 FPS. Stack: FastAPI, X-CLIP, Supabase RLS, React, Backblaze B2.
- Portfolio and project operations platform: Portfolios, projects, capacity, financials, RAID logs and people operations for services teams, in one NestJS and React monorepo. Stack: NestJS, Prisma, Supabase Auth, React, MUI.
- Self-service deployment assistant: Browser-guided installer that clients run locally: verified release download (SHA-256), preflight, install, validation, an evidence bundle and rollback. Privileged steps go through a root helper that accepts only five commands. Stack: Python, Streamlit, nginx, GKE.

## Other projects (listed under "More work" at /#work)
- AI-Powered Emotion Detection Platform: LLM conversation flows, real-time inference APIs and analytics dashboards. Built and deployed solo. Stack: FastAPI, React, PostgreSQL, AWS EC2, OpenAI.
- Audio-Vibration Rating Explorer: How vibration designs map to 1,000+ real-world sounds across 4,000+ ratings, for ASU TEAL Lab. Stack: React, TypeScript, WaveSurfer.js, D3.js, AWS EC2. Links: [Live](https://sound2hap.netlify.app/), [Code](https://github.com/MAINAKSAHA07/Audio-Vibration-Rating-Explorer)
- AI Resume Checker: Scores a résumé against any job description: skills gaps, risk flags and rewrite suggestions via GPT-4. Stack: Python, Flask, OpenAI. Links: [Live](https://resumejdcustom.netlify.app/), [Code](https://github.com/MAINAKSAHA07/AI-RESUME-CHECKER)
- Stitch3D — 3D Clothing Configurator: Real-time fabric dyeing, decal and text placement, undo/redo and studio lighting. Stack: React, Three.js, R3F, Valtio. Links: [Code](https://github.com/MAINAKSAHA07/clothingbrand)
- AI Travel Planner: LLM itineraries with Google Maps routing, weather context and saveable trips. Stack: Next.js, OpenAI, Google Maps, PocketBase.
- E-commerce Platform: Storefront, seller panel, admin moderation, Razorpay payments and cloud media. Stack: React, Node.js, PostgreSQL, Docker. Links: [Code](https://github.com/MAINAKSAHA07/Ecommerce)
- TLS Handshake with PAKE: OPAQUE-flavored protocol: OPRF hardening, X25519 PAKE, HKDF secrets and AES-GCM data. Stack: Python, Cryptography. Links: [Code](https://github.com/MAINAKSAHA07/CSE-539-project)
- VizCoach: Classroom toolkit for teaching visualization design, iteration and critique. Stack: React, MUI, Monaco, TipTap. Links: [Code](https://github.com/svl-at-asu/viz-coach)
- Soccer Ball Detection: Custom-trained YOLOv8 detector served from Flask on Google Cloud Run. Stack: YOLOv8, Flask, OpenCV, Cloud Run. Links: [Code](https://github.com/MAINAKSAHA07/Soccer-ball-image-recoginazation-ml-models)
- Multi-Drone Distributed SLAM: ROS 2 multi-UAV mapping with PX4 SITL, Gazebo and RTAB-Map, with offline map fusion. Stack: ROS 2, PX4, Gazebo, SLAM. Links: [Code](https://github.com/khushalrs/multi_drone_slam)
- AgenticVQA: Multi-agent visual question answering with OCR/detection tools and evaluator agents. Stack: Python, LLMs, Multimodal. Links: [Code](https://github.com/KaramSahoo/VR-Visual-Question-Answering)
- Emotion Classification: Excitement vs Fear: CNN and LSTM models on HRV and SpO₂ signals. Stack: Python, TensorFlow, scikit-learn. Links: [Code](https://github.com/MAINAKSAHA07/MLA_Project)
- Ball Tracking with Live Trajectory: Real-time tracking with physics-based prediction and Rerun 3D views. Stack: Python, OpenCV. Links: [Code](https://github.com/MAINAKSAHA07/Balltracking_pathploting)
- iOS SDK for Scosche Rhythm Sensors: BLE SDK and demo app for heart-rate and HRV data. Stack: Swift, Bluetooth. Links: [Code](https://github.com/MAINAKSAHA07/Wearable-band)
- Smart Wearable Safety Device: Concept for GPS tracking, emergency alerts and stress detection. Stack: IoT, Embedded. Links: [Live](https://streeguardian.netlify.app/)
- Automated Warehouse Scenario: Answer Set Programming simulation of multi-robot warehouse coordination. Stack: ASP, Python, Robotics. Links: [Code](https://github.com/MAINAKSAHA07/Automated-Warehouse_Scenario)

## Skills
- Languages: TypeScript, Python, JavaScript, Swift, C++, SQL
- Backend & AI: NestJS, FastAPI, Node.js, Prisma, OpenAI, PyTorch
- Data & Cloud: PostgreSQL, Redis, Elasticsearch, Docker, AWS, GitHub Actions
- Product: React, Next.js, WebSockets, CI/CD, Observability, RBAC

## Education
- M.S. Robotics & Autonomous Systems (AI), Arizona State University, GPA 3.80 (2024 – 2026)
- B.E. Computer Engineering, Terna Engineering College, Mumbai University, GPA 3.3 (2020 – 2024)

## Leadership
- Entrepreneurship Cell Secretary, Terna Engineering College: Ran startup competitions and workshops with 500+ participants, mentored student founders and led a team of 150+ volunteers.
- McKinsey.org Forward Program, McKinsey & Company: Structured problem-solving, communication and a digital toolkit for the future of work.

## Blog posts (on /blog)
- [The Visa Barrier: Why International Students Struggle to Find Jobs in the US](/blog/the-visa-barrier-why-international-students-struggle-to-find-jobs-in-the-us) (Career, May 15, 2024): Exploring the challenges international students face in the US job market due to visa restrictions, and why STEM graduates with OPT extensions deserve more opportunities.
- [Navigating International Student Life: A Comprehensive Guide](/blog/navigating-international-student-life-a-comprehensive-guide) (Education, May 10, 2024): Essential insights and practical advice for international students adapting to life abroad, from cultural adjustment to academic success and building meaningful connections.
- [Sentiment Analysis for Stress Detection During Jogging](/blog/sentiment-analysis-for-stress-detection-during-jogging) (Technology, May 6, 2024): Exploring how sentiment analysis and biometric data can be used to detect and manage stress levels during physical exercise.
- [The Critical Need for Analysts in Today's Data-Driven World](/blog/the-critical-need-for-analysts-in-todays-data-driven-world) (Business, May 5, 2024): Exploring why analysts are more crucial than ever in modern business, from data interpretation to strategic decision-making and competitive advantage.
- [AI Revolution in Food Delivery: Transforming How We Get Our Meals](/blog/ai-revolution-in-food-delivery-transforming-how-we-get-our-meals) (Technology, May 1, 2024): Discover how artificial intelligence is revolutionizing the food delivery industry through smart routing, demand prediction, and personalized recommendations.
- [The Fine Line Between Fear and Excitement: A Scientific Perspective](/blog/the-fine-line-between-fear-and-excitement-a-scientific-perspective) (Psychology, April 28, 2024): Understanding how our brain processes fear and excitement, and why these seemingly opposite emotions are more closely related than you might think.
- [The Future of Education: AI-Powered Learning](/blog/the-future-of-education-ai-powered-learning) (Education, April 25, 2024): Exploring how artificial intelligence is transforming education through personalized learning, intelligent tutoring systems, and adaptive assessment tools.
- [India's Rising Role in Artificial Intelligence](/blog/indias-rising-role-in-artificial-intelligence) (AI, April 20, 2024): Exploring India's growing influence in the global AI landscape, from research and development to practical applications and policy initiatives.
- [Nvidia's Contribution to the Development of AI](/blog/nvidias-contribution-to-the-development-of-ai) (Technology, April 17, 2024): Explore how Nvidia has revolutionized AI development through its cutting-edge GPUs, frameworks like CUDA, and AI research initiatives.
- [AI in Healthcare: Transforming Patient Care](/blog/ai-in-healthcare-transforming-patient-care) (AI, April 10, 2024): Exploring how artificial intelligence is revolutionizing healthcare delivery, from diagnosis to treatment planning and patient monitoring.
- [Import/Export Perks in the USA: A Comprehensive Guide](/blog/importexport-perks-in-the-usa-a-comprehensive-guide) (Business, April 7, 2024): Discover the key benefits and advantages of import/export operations in the United States, from tax incentives to market access and trade agreements.
- [AI for Women's Safety: Empowering Through Technology](/blog/ai-for-womens-safety-empowering-through-technology) (AI, March 25, 2024): Examining how artificial intelligence and smart technologies are creating safer environments for women through innovative safety solutions and emergency response systems.
- [AI in Safety: Protecting Lives Through Technology](/blog/ai-in-safety-protecting-lives-through-technology) (AI, March 20, 2024): Exploring how artificial intelligence is revolutionizing safety measures across industries, from workplace safety to public security and emergency response systems.
- [The Future of Robotics in Healthcare](/blog/the-future-of-robotics-in-healthcare) (Robotics, March 15, 2024): Exploring how autonomous robots are revolutionizing medical procedures and patient care through advanced AI and machine learning technologies.
- [Machine Learning in Financial Markets](/blog/machine-learning-in-financial-markets) (AI, March 10, 2024): How AI is transforming trading strategies and risk management in modern finance through predictive analytics and automated decision-making systems.
- [The Rise of Computer Vision](/blog/the-rise-of-computer-vision) (Technology, March 5, 2024): Analyzing the impact of computer vision technologies in everyday applications, from security systems to autonomous vehicles and medical imaging.
- [Deep Learning Breakthroughs](/blog/deep-learning-breakthroughs) (AI, March 1, 2024): Recent advances in neural networks and their practical applications in solving complex real-world problems across various industries.
- [The Evolution of Autonomous Systems](/blog/the-evolution-of-autonomous-systems) (Robotics, February 28, 2024): How self-driving technology is reshaping transportation and logistics through advanced sensors, AI algorithms, and real-time decision making.

## Quick answers (also shown on the home page at /#faq)
- Q: Who is Mainak Saha?
  A: Mainak Saha is a backend and applied-AI engineer at Cetana in the US. He builds multi-tenant APIs, AI agent systems and the cloud infrastructure under them, and holds an M.S. in Robotics and Autonomous Systems (AI) from Arizona State University.
- Q: What does Mainak Saha work on at Cetana?
  A: At Cetana he builds client and internal platforms: an AI care-navigation assistant for a health-benefits company on Amazon Bedrock AgentCore with its AWS platform (Terraform, EKS, Argo CD), an AI agent orchestration platform that runs Claude Code agents in containers, and a commercial and workforce risk engine with deterministic finance logic.
- Q: What is his tech stack?
  A: TypeScript and Python first: NestJS, FastAPI, Node.js and Prisma on the backend; PostgreSQL, Redis and Elasticsearch for data; Docker, AWS, Terraform and GitHub Actions for delivery; React and Next.js on the front end; and OpenAI, Amazon Bedrock and PyTorch for AI work.
- Q: What AI systems has he built?
  A: An AI care-navigation assistant with seven MCP business tools and safety screening, an agent orchestration platform for coding agents, an autonomous AI calling agent on FastAPI, Twilio and the OpenAI Realtime API, plain-English analytics over ClickHouse, and LLM evaluation infrastructure at AfterQuery.
- Q: Is Mainak Saha open to new roles?
  A: Yes. He is open to backend, applied-AI and forward-deployed engineering roles in San Francisco, New York or remote, and to interesting product work.
- Q: How can I contact Mainak Saha?
  A: Email msaha4@asu.edu, use the contact form at mainaksaha.in, or message him on LinkedIn at linkedin.com/in/mainaksaha08. His code is on GitHub at github.com/MAINAKSAHA07.
- Q: Where did Mainak Saha study?
  A: He earned an M.S. in Robotics and Autonomous Systems (AI) at Arizona State University (2024 to 2026, GPA 3.80) and a B.E. in Computer Engineering from Terna Engineering College, Mumbai University (2020 to 2024).
