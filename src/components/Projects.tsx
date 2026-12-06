import React from 'react';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
    {
      title: "Pestyfi — Pest Control Booking Platform",
      description: "Production booking platform for Hindustan Pest Control: multi-step scheduling, pin-code serviceability, realtime updates, WhatsApp/push notifications, and an admin operations dashboard.",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "PocketBase", "Express", "WhatsApp", "Web Push"],
      achievements: [
        "Shipped live booking flows with service rates, property types, calendar scheduling, and address validation by pincode.",
        "Built realtime booking status sync plus WhatsApp and web-push alerts for customers and staff.",
        "Delivered admin dashboard tooling for operations, customer profiles, and sales notifications."
      ],
      liveLink: "https://pestyfi.com",
      githubLink: "https://github.com/MAINAKSAHA07/pestify",
    },
    {
      title: "Stitch3D — Interactive 3D Clothing Configurator",
      description: "SaaS-ready 3D apparel customizer with real-time fabric dyeing, decal/logo placement, text overlays, undo/redo history, and studio lighting for brand showcases.",
      image: "https://images.unsplash.com/photo-1523381211138-1e6517369590?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Three.js", "React Three Fiber", "Valtio", "GSAP"],
      achievements: [
        "Built a high-fidelity customizer with base-color dyeing, PNG/SVG/JPEG decals, and canvas-mapped text overlays.",
        "Added parametric body-type fitting cues and orbit/inspect showcases under professional 3-point lighting.",
        "Implemented Valtio-backed undo/redo state and smooth fabric material transitions."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/clothingbrand",
    },
    {
      title: "Rave — Event Ticketing Platform",
      description: "Full-stack ticketing platform with real-time seat inventory, concurrent payment processing, automated refunds, QR check-in, and D3.js organizer dashboards.",
      image: "/assets/rave.png",
      tags: ["Next.js", "TypeScript", "Node.js", "Razorpay", "Docker"],
      achievements: [
        "Engineered multi-currency ticketing with Next.js frontend, organizer dashboard, and Node.js service layer.",
        "Integrated Razorpay with automated refunds, GST-aware T+2 settlements, and PocketBase + Google OAuth RBAC (owner, organizer, marketer, volunteer).",
        "Real-time seat inventory, QR check-in, and D3.js dashboards for sales, attendance, and revenue on AWS-ready Docker infra."
      ],
      liveLink: "https://rave-eta.vercel.app/",
      backofficeLink: "https://ravebackoffice.vercel.app/",
      githubLink: "https://github.com/MAINAKSAHA07/rave",
    },
    {
      title: "Restaurant Management System — Multi-Tenant SaaS",
      description: "Complete operating platform for restaurant operators: QR ordering, live table state, Kitchen Display System, payment processing, GST-aware financial reporting, and analytics dashboards.",
      image: "/assets/resturant.png",
      tags: ["Next.js 14", "TypeScript", "TurboRepo", "PocketBase", "Razorpay", "D3.js"],
      achievements: [
        "Built multi-tenant flows with QR ordering, coupons, GST-aware carts, and Razorpay payments.",
        "Interactive floor plans with drag-and-drop tables, live table state, and a KDS for real-time tickets.",
        "RBAC (Admin / Manager / Staff), tenant isolation on PocketBase, reservations, reporting, daily sales, and GST summaries."
      ],
      liveLink: "https://restaurant-customer-web.netlify.app/",
      backofficeLink: "https://restaurant-backoffice.netlify.app/orders",
      githubLink: "https://github.com/MAINAKSAHA07/resturantmanager",
    },
    {
      title: "Smono — Addiction Recovery Platform",
      description: "Mobile-first behavioral quit program with KYC onboarding, quit archetypes, craving support, journaling, a structured multi-day clinical program, and RBAC admin backoffice.",
      image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "TypeScript", "PocketBase", "Docker", "Recharts", "React Query"],
      achievements: [
        "Shipped 10-day + smoke-free support flows, daily sessions, craving support, journaling, and achievement tracking.",
        "Implemented multi-step KYC, archetype assignment, reminders, React Query caching, and web-push notifications.",
        "Built admin backoffice with RBAC, analytics, support tickets, and Recharts progress visualizations."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/QUITHERO",
    },
    {
      title: "AI Resume Checker",
      description: "Full-stack ATS-style resume analyzer that scores a resume against any job description with skills-gap analysis, risk flags, and targeted improvement suggestions via GPT-4.",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80",
      tags: ["Python", "Flask", "OpenAI GPT-4", "Netlify"],
      achievements: [
        "Built end-to-end analysis spanning ATS match scoring, tech-stack alignment, and experience-level assessment.",
        "Surfaced strengths, risks, and actionable rewrite suggestions in a responsive report UI.",
        "Deployed the analysis API and frontend for public use."
      ],
      liveLink: "https://resumejdcustom.netlify.app/",
      githubLink: "https://github.com/MAINAKSAHA07/AI-RESUME-CHECKER",
    },
    {
      title: "AI Calling Agent System",
      description: "Outbound sales calling bot using Twilio telephony and OpenAI Realtime API for natural conversations, lead qualification, objection handling, and autonomous meeting booking.",
      image: "https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=800&q=80",
      tags: ["FastAPI", "Twilio", "OpenAI Realtime", "PostgreSQL", "Redis", "Celery"],
      achievements: [
        "Architected Twilio → WebSocket → FastAPI → OpenAI Realtime pipeline with Indian English voice.",
        "Added CSV lead upload, queueing, timezone-aware scheduling, and Google Calendar booking.",
        "Included analytics, call recording hooks, and DNC/compliance-minded lead handling."
      ],
    },
    {
      title: "Bee Data Logger — Dual-Device BLE iOS App",
      description: "Production SwiftUI iPhone app that connects to two ESP32 Bee Data Loggers simultaneously and streams FSR sensor readings in real time with reconnect and diagnostics.",
      image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=800&q=80",
      tags: ["SwiftUI", "CoreBluetooth", "iOS 17", "MVVM", "ESP32"],
      achievements: [
        "Built a single-central BLE manager on a dedicated queue for dual-device scan, connect, and notify.",
        "Parsed off-main-thread CSV sensor packets (epoch + FSR channels) into live dashboard cards.",
        "Shipped scan/dashboard UX with per-device reconnect and bounded BLE event logging."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/volleyball-app",
    },
    {
      title: "BounceBackTrainer — Sports CV iOS App",
      description: "iOS training coach that analyzes ball control with live and recorded computer vision—FFT/traditional ball detection, target hits, and instant accuracy feedback.",
      image: "/assets/balltracking.png",
      tags: ["Swift", "OpenCV", "Computer Vision", "iOS"],
      achievements: [
        "Implemented live camera and offline video analysis for trajectory and target-hit feedback.",
        "Combined FFT-based and contour/color ball detection with temporal consistency and confidence scores.",
        "Detected bullseye targets and pink-tape boundaries for structured training sessions."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Bounceapp",
    },
    {
      title: "AI-Powered Emotion Detection & Intelligence Platform",
      description: "Full-stack AI platform with LLM-driven conversation flows, real-time inference APIs, and interactive analytics dashboards. Built and deployed solo as sole engineer.",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80",
      tags: ["FastAPI", "React", "PostgreSQL", "AWS EC2", "OpenAI"],
      achievements: [
        "Built end-to-end AI services for real-time emotion analysis integrating sentiment, valence, and arousal with a conversational agent.",
        "Architected FastAPI backend on AWS EC2 with PostgreSQL for low-latency inference and high-availability APIs.",
        "Delivered dashboards for emotional trends, session history, and engagement analytics."
      ],
    },
    {
      title: "Audio-Vibration Rating Explorer",
      description: "Interactive research platform exploring how vibration designs map to 1,000+ real-world sounds across 4,000+ ratings—audio/vibration playback and WaveSurfer.js visualization.",
      image: "/assets/audio.png",
      tags: ["React", "TypeScript", "WaveSurfer.js", "D3.js", "AWS EC2"],
      achievements: [
        "Built the explorer analyzing vibration designs against 1,000+ sounds and 4,000+ ratings.",
        "Deployed ML-driven audio-to-vibration with feature extraction, classification, and synchronized playback.",
        "Hosted for low-latency interaction with waveform views via WaveSurfer.js."
      ],
      liveLink: "https://sound2hap.netlify.app/",
      githubLink: "https://github.com/MAINAKSAHA07/Audio-Vibration-Rating-Explorer",
    },
    {
      title: "AI Travel Planner",
      description: "Next.js itinerary planner that combines LLM planning with Google Maps Distance Matrix routing, weather context, PocketBase persistence, and saveable trip views.",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80",
      tags: ["Next.js", "OpenAI", "Google Maps", "PocketBase", "TypeScript"],
      achievements: [
        "Generated city itineraries with budget, duration, and stop-level summaries.",
        "Optimized routes via Distance Matrix + nearest-neighbor heuristics with API fallbacks.",
        "Persisted saved itineraries through PocketBase auth and health-aware clients."
      ],
    },
    {
      title: "E-commerce Platform",
      description: "Full-stack marketplace with customer storefront, seller panel, admin moderation, Razorpay payments, and Google Cloud Storage for media.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Node.js", "PostgreSQL", "Razorpay", "Docker", "GCS"],
      achievements: [
        "Delivered cart, wishlist, reviews, and JWT auth on a React + Redux Toolkit storefront.",
        "Built seller inventory/order tools and admin moderation with platform analytics.",
        "Containerized Express + Sequelize + PostgreSQL stack with Razorpay and cloud media uploads."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Ecommerce",
    },
    {
      title: "TLS Handshake with PAKE (CSE 539)",
      description: "TLS-like, OPAQUE-flavored protocol: OPRF password hardening, X25519 PAKE, HKDF traffic secrets, certificate-verified handshake, and AES-GCM application data.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80",
      tags: ["Python", "Cryptography", "X25519", "HKDF", "AES-GCM"],
      achievements: [
        "Implemented client/server socket protocol with CA-issued cert verification and signed handshake transcripts.",
        "Added OPAQUE-flavored OPRF registration plus mutual HMAC proofs over X25519.",
        "Derived handshake/application traffic secrets (TLS 1.3-style) and protected post-handshake data with AEAD."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/CSE-539-project",
    },
    {
      title: "VizCoach — Visualization Education Toolkit",
      description: "Classroom orchestration toolkit for visualization education—design rationale, iteration, and critique workflows beyond generic chart builders.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "MUI", "Monaco Editor", "TipTap", "TypeScript"],
      achievements: [
        "Contributed to a classroom-focused viz learning platform with rich editing and review affordances.",
        "Integrated Monaco + TipTap surfaces for assignment and critique loops.",
        "Collaborated under ASU SVL / team tooling for visualization pedagogy."
      ],
      githubLink: "https://github.com/svl-at-asu/viz-coach",
    },
    {
      title: "Soccer Ball Detection (YOLOv8)",
      description: "Flask web app with a custom-trained YOLOv8 model for frame-by-frame soccer ball detection, confidence analytics, and Dockerized Cloud Run deployment.",
      image: "/assets/ball_light.png",
      tags: ["YOLOv8", "Flask", "OpenCV", "Docker", "Cloud Run"],
      achievements: [
        "Trained and served a custom YOLOv8 ball detector with per-frame bounding boxes and confidence scores.",
        "Built drag-and-drop video upload UX with detection-rate analytics.",
        "Packaged for Google Cloud Run via Docker and Cloud Build."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Soccer-ball-image-recoginazation-ml-models",
    },
    {
      title: "Multi-Drone Distributed SLAM",
      description: "ROS 2 Humble multi-UAV SLAM stack with Gazebo Harmonic, PX4 SITL, MAVROS2, and RTAB-Map—independent mapping per drone with offline map fusion.",
      image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&w=800&q=80",
      tags: ["ROS 2", "PX4", "Gazebo", "RTAB-Map", "SLAM"],
      achievements: [
        "Tuned RTAB-Map pipelines for concurrent multi-drone mapping in simulation.",
        "Integrated PX4 SITL + MAVROS2 for simultaneous multi-vehicle operation.",
        "Collaborated on spawning, SLAM configuration, and distributed map combination."
      ],
      githubLink: "https://github.com/khushalrs/multi_drone_slam",
    },
    {
      title: "AgenticVQA — Multimodal Vision QA",
      description: "Multi-agent vision question-answering system combining LLMs and multimodal models, with OCR/OD tools, audio transcription, and evaluation agents.",
      image: "https://images.unsplash.com/photo-1535378917041-10a22f959212?auto=format&fit=crop&w=800&q=80",
      tags: ["Python", "Flask", "LLMs", "Multimodal", "Agents"],
      achievements: [
        "Built agent workflows for VQA, Florence-based answering, and answer quality evaluation.",
        "Exposed generate APIs with OCR/object-detection tool use via Flask blueprints.",
        "Added optional audio transcription paths for multimodal question inputs."
      ],
      githubLink: "https://github.com/KaramSahoo/VR-Visual-Question-Answering",
    },
    {
      title: "Emotion Classification: Excitement vs Fear",
      description: "ML models classifying physiological signals (HRV, SpO₂) in real time with evaluation datasets, quality metrics, and robustness experiments on clinical-style signal data.",
      image: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=800&q=80",
      tags: ["Python", "CNN", "LSTM", "TensorFlow", "scikit-learn"],
      achievements: [
        "Trained CNN and LSTM models on HRV and SpO₂ to distinguish excitement from fear.",
        "Applied signal processing for feature extraction oriented toward responsive deployment.",
        "Visualized emotional transitions, signal dynamics, and model performance."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/MLA_Project",
    },
    {
      title: "Ball Tracking with Live Trajectory Visualization",
      description: "Real-time ball tracking with live trajectory visualization using OpenCV and Matplotlib—physics-based prediction, blitting optimization, and Rerun SDK views.",
      image: "/assets/balltracking.png",
      tags: ["Computer Vision", "Python", "OpenCV", "Physics"],
      achievements: [
        "Implemented real-time ball tracking with OpenCV computer vision.",
        "Developed live trajectory visualization with Matplotlib blitting.",
        "Created physics-based prediction using polynomial fitting and advanced 3D views with Rerun."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Balltracking_pathploting",
    },
    {
      title: "iOS SDK for Scosche Rhythm Series Sensors",
      description: "iOS SDK and demo app for integrating Scosche Rhythm series sensors and detailed fitness data into applications over BLE.",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
      tags: ["iOS", "Swift", "Bluetooth", "Health Tech"],
      achievements: [
        "Implemented BLE communication with Scosche sensors.",
        "Developed comprehensive data collection and a user-friendly demo application.",
        "Added support for heart rate variability (HRV) monitoring."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Wearable-band",
    },
    {
      title: "Smart Wearable Safety Device for Women",
      description: "IoT-enabled wearable concept integrating GPS tracking, emergency alerts, and physiological monitoring to enhance personal safety.",
      image: "/assets/women.png",
      tags: ["IoT", "Embedded Systems", "AI", "Safety Tech"],
      achievements: [
        "Designed a concept for real-time GPS tracking and emergency alerts.",
        "Proposed physiological monitoring for stress detection.",
        "Explored multi-tier emergency response and self-defense mechanisms."
      ],
      liveLink: "https://streeguardian.netlify.app/",
    },
    {
      title: "Automated Warehouse Scenario",
      description: "Answer Set Programming (ASP) simulation of an automated warehouse—optimizing robot movement, shelf handling, and task completion.",
      image: "/assets/warehouse.png",
      tags: ["Answer Set Programming", "Python", "Robotics", "Optimization"],
      achievements: [
        "Implemented multi-robot coordination and shelf/delivery optimization.",
        "Created path tracking, logging, and multiple simulation test instances."
      ],
      githubLink: "https://github.com/MAINAKSAHA07/Automated-Warehouse_Scenario",
    },
  ];

const Projects = () => {
  return (
    <section id="projects" className="section-padding relative z-20">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-lede">
          Selected product and systems work — booking platforms, AI agents, and research tools shipped end to end.
        </p>

        <div className="mt-12 space-y-4">
          {projects.map((project) => (
            <article key={project.title} className="surface overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-[240px_1fr]">
                <div className="relative h-44 border-b border-[var(--hairline)] bg-ink-deep lg:h-auto lg:border-b-0 lg:border-r">
                  <img
                    src={project.image}
                    alt=""
                    className="h-full w-full object-cover opacity-90"
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="text-[18px] font-medium text-ink-text">{project.title}</h3>
                      <p className="mt-2 max-w-2xl text-[14px] leading-6 text-ink-secondary">
                        {project.description}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet inline-flex items-center gap-1.5 text-[13px]"
                        >
                          <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                          Live
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-quiet inline-flex items-center gap-1.5 text-[13px]"
                        >
                          <Github className="h-4 w-4" strokeWidth={1.5} />
                          Code
                        </a>
                      )}
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-control border border-[var(--hairline)] px-2.5 py-1 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <ul className="mt-5 space-y-2">
                    {project.achievements.slice(0, 3).map((item) => (
                      <li key={item} className="flex gap-3 text-[14px] leading-6 text-ink-secondary">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
