import { Module, Quiz } from "./types";

export const MODULES: Module[] = [
  // ─────────────────────────────────────────
  // BEGINNER PATH (Levels 1–2)
  // ─────────────────────────────────────────
  {
    id: "b1",
    path: ["beginner"],
    title: "What is Product Discovery?",
    subtitle: "The foundation every PM needs",
    estimatedMinutes: 5,
    sections: [
      {
        body: "Every product starts with an idea. But here's a hard truth: **most ideas, even great ones, fail in the market.** Not because teams can't build them — but because they built the wrong thing.\n\nProduct Discovery is the process teams use to figure out *what* to build before they spend time and money building it. Think of it as the research and validation phase that comes before engineering.",
      },
      {
        heading: "A simple definition",
        body: "**Product Discovery answers one question: Are we solving a real problem that real people have — and are they willing to change their behaviour because of it?**\n\nIt is the opposite of assumptions-driven development, where a stakeholder has an idea and engineers build it without checking whether anyone actually needs it.",
        callout: {
          type: "stat",
          text: "80% of software features are rarely or never used after launch. Discovery exists to prevent this.",
        },
      },
      {
        heading: "Discovery vs. Delivery",
        body: "These two tracks live side by side in a healthy product team:\n\n**Discovery** — figuring out the right thing to build (research, interviews, prototypes, experiments)\n\n**Delivery** — building it correctly (engineering sprints, QA, deployment)\n\nMost teams are great at delivery. Discovery is where the real leverage is.",
        diagram: "dual-track",
      },
      {
        heading: "Why it matters",
        body: "Skipping discovery feels fast — until it isn't. Teams that skip it often spend months building features that get low adoption, then spend more months rewriting them. Discovery is an investment that pays for itself in avoided waste.",
        callout: {
          type: "stat",
          text: "$29.5 billion in R&D is wasted globally every year on software features that never get used.",
        },
      },
    ],
  },
  {
    id: "b2",
    path: ["beginner"],
    title: "The Core Question",
    subtitle: "Why 'build it and they will come' doesn't work",
    estimatedMinutes: 4,
    sections: [
      {
        body: "Before any line of code is written, a product team should be able to answer three questions clearly:\n\n1. **Who exactly has this problem?**\n2. **How badly do they have it?**\n3. **What are they doing about it today?**",
      },
      {
        heading: "The No Market Need trap",
        body: "The #1 reason startups fail is not bad code or wrong technology. It's building something no one wanted.",
        callout: {
          type: "stat",
          text: "38% of failed startups cite 'No Market Need' as their primary failure reason.",
        },
      },
      {
        heading: "Real problems vs. assumed problems",
        body: "When someone inside a company says 'users need X', that's a hypothesis — not a fact. Discovery is what turns hypotheses into validated knowledge.\n\n**Assumed problem:** 'Users want a dashboard.'\n**Validated problem:** '7 out of 10 interviewed users spend 30+ minutes per week manually pulling data from three tools into a spreadsheet because they can't see their KPIs in one place.'",
        callout: {
          type: "example",
          text: "Slack was originally a gaming company (Glitch) that discovered their internal communication tool was more valuable than the game they were building.",
        },
      },
      {
        heading: "The cost of being wrong late",
        body: "The later you discover you built the wrong thing, the more expensive the mistake. A five-minute customer conversation during discovery can prevent three months of wasted engineering. This is the economic argument for discovery.",
      },
    ],
  },
  {
    id: "b3",
    path: ["beginner"],
    title: "Who Does Discovery?",
    subtitle: "It's a team sport, not a PM solo act",
    estimatedMinutes: 4,
    sections: [
      {
        body: "Product Discovery is not something the PM does alone and hands to the team. The best discovery work involves the **whole product trio** — product manager, designer, and engineer — each bringing a different lens.",
      },
      {
        heading: "The Product Trio",
        body: "**Product Manager** — owns the 'why'. What's the business outcome? What customer problem are we solving? Is this viable?\n\n**Designer** — owns the 'how it feels'. Can users understand and use the solution? What's the interaction model?\n\n**Engineer** — owns the 'how it works'. Is this feasible? What are the technical constraints? Where are the hidden risks?",
        callout: {
          type: "insight",
          text: "Including engineers in discovery early prevents the painful moment where a 'validated' solution turns out to be technically impossible or 6x more expensive than planned.",
        },
      },
      {
        heading: "Other stakeholders",
        body: "Depending on the company, discovery may also involve:\n\n- **Research/UX** — running deeper qualitative and quantitative studies\n- **Data/Analytics** — surfacing behavioural signals from existing usage\n- **Marketing/Sales** — bringing in market intelligence and customer feedback from the field\n- **Legal/Finance** — for viability checks on pricing or compliance-sensitive areas",
      },
      {
        heading: "Who doesn't 'do' discovery",
        body: "Users are the *subjects* of discovery, not the doers. And while stakeholders (executives, heads of sales) can input into discovery, their opinions are hypotheses — not validated findings. A common mistake is treating HiPPO opinion (Highest Paid Person's Opinion) as a substitute for customer evidence.",
        callout: {
          type: "warning",
          text: "Stakeholder opinion ≠ customer evidence. Build the habit of separating the two early.",
        },
      },
    ],
  },
  {
    id: "b4",
    path: ["beginner"],
    title: "The Three Pillars",
    subtitle: "Desirability, Viability, Feasibility",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Every product idea needs to pass three tests before it's worth building. These are the three pillars of product discovery, sometimes called the **DVF framework**.",
        diagram: "dvf-venn",
      },
      {
        heading: "Desirability — Do they want it?",
        body: "This is the human question. Does this solution address a real, felt pain point for a real group of people?\n\nActivities: customer interviews, user surveys, prototype testing, journey mapping\n\n**Key question:** If we build this, will people actually use it?",
        callout: {
          type: "example",
          text: "Google Glass was technically impressive but failed on desirability. People didn't want to wear a computer on their face in public.",
        },
      },
      {
        heading: "Viability — Should we build it?",
        body: "This is the business question. Even if users want it, does it make sense for our company to build it?\n\nActivities: business model analysis, market sizing, pricing experiments, competitor research\n\n**Key question:** Will this sustain the business or advance our strategy?",
        callout: {
          type: "example",
          text: "A feature users love but that costs 10x more to run than it generates in revenue fails viability — no matter how popular it is.",
        },
      },
      {
        heading: "Feasibility — Can we build it?",
        body: "This is the engineering question. Do we have the technical capability, time, and resources to deliver this?\n\nActivities: tech spikes, architecture reviews, resource planning\n\n**Key question:** Can we actually build this with what we have?",
      },
      {
        heading: "All three, not just one",
        body: "The sweet spot is ideas that sit at the intersection of all three pillars. Chasing only desirability without viability = user-loved feature that doesn't generate business value. Chasing only feasibility = technically neat solution to a problem no one has.",
        callout: {
          type: "insight",
          text: "In early-stage startups, teams over-index on feasibility ('what can we build?'). In large companies, they over-index on viability ('what will legal/finance approve?'). Great PMs fight for all three.",
        },
      },
    ],
  },
  {
    id: "b5",
    path: ["beginner"],
    title: "Talking to Users",
    subtitle: "The most important skill in discovery",
    estimatedMinutes: 5,
    sections: [
      {
        body: "The customer interview is the core activity of product discovery. It sounds simple — just talk to users — but most interviews done poorly produce bad data that leads to wrong conclusions.",
      },
      {
        heading: "What a customer interview is NOT",
        body: "- It is **not** a sales call\n- It is **not** a feature pitch disguised as research\n- It is **not** a survey with verbal questions\n- It is **not** asking people what they want (people are notoriously bad at predicting their own behaviour)",
        callout: {
          type: "warning",
          text: "If you ask 'Would you use a feature that does X?' and someone says yes — that data is nearly worthless. People say yes to be polite.",
        },
      },
      {
        heading: "What a customer interview IS",
        body: "A customer interview is a conversation to understand someone's **past behaviour, current struggles, and the context of their life or work**.\n\nYou are not pitching. You are listening. Your goal is to understand their world so deeply that you can identify real problems worth solving.",
      },
      {
        heading: "The best interview questions",
        body: "Focus on behaviour, not opinions:\n\n✓ 'Tell me about the last time you had to do X.'\n✓ 'Walk me through what you did when that happened.'\n✓ 'What did you try? How did that go?'\n\n✗ 'Would you use a feature that...'\n✗ 'How much would you pay for...'\n✗ 'Do you think X is important?'",
        diagram: "interview-questions",
        callout: {
          type: "insight",
          text: "The goal of an interview is to understand the problem space — not to validate your solution. Resist the urge to pitch.",
        },
      },
      {
        heading: "How many interviews?",
        body: "5 interviews reveal ~85% of the key patterns in a user segment. Start there. After 5, you'll often hear the same themes repeating — that's your signal to move to synthesis and ideation.",
      },
    ],
  },
  {
    id: "b6",
    path: ["beginner"],
    title: "Your First Discovery Exercise",
    subtitle: "Apply what you've learned",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Let's make this real. Walk through a scenario step by step, applying everything from the previous modules.",
      },
      {
        heading: "The scenario",
        body: "**You are a PM at a mid-size company.** A VP of Sales walks into your office and says: 'I just got off a call with three customers who want a mobile app. We need to build one in Q3.'\n\nWhat do you do?",
      },
      {
        heading: "Step 1 — Separate the request from the problem",
        body: "The VP said 'mobile app'. That's a **solution**. Your first job is to find the **problem** behind the request.\n\nQuestions to ask: 'What are these customers trying to do that they can't do today? What happens when they try? What's the cost to them of this friction?'",
        callout: {
          type: "insight",
          text: "PMs work in problem space. Stakeholders often arrive with solutions. Your job is to walk back upstream to the real need.",
        },
      },
      {
        heading: "Step 2 — Apply the three pillars",
        body: "Before committing to a mobile app, you'd want to know:\n\n**Desirability:** Do enough users have a mobile-specific use case, or is it a convenience request?\n**Viability:** What's the ROI of building and maintaining a native app vs. a responsive web experience?\n**Feasibility:** Does the team have mobile engineering capability? What's the build cost?",
      },
      {
        heading: "Step 3 — Run discovery",
        body: "You'd schedule 5–7 customer interviews with the users who made the request. Your interview focuses on:\n- What they're trying to accomplish\n- When they try to use the current product on mobile\n- What breaks or frustrates them\n- What they do instead today\n\nAfter interviews, you synthesize findings and present back: here's the real problem, here are three solution options, here's our recommendation.",
      },
      {
        heading: "The outcome",
        body: "Maybe the evidence supports building a mobile app. Maybe it surfaces that a progressive web app would solve 90% of the need at 20% of the cost. Maybe interviews reveal the real issue is slow load times, not mobile at all.\n\n**That's discovery. Turning assumptions into evidence before you commit resources.**",
        callout: {
          type: "insight",
          text: "You're not there to say no to the VP. You're there to ensure what gets built actually solves the problem. Evidence is your ally.",
        },
      },
    ],
  },

  // ─────────────────────────────────────────
  // INTERMEDIATE PATH (Level 3)
  // ─────────────────────────────────────────
  {
    id: "i1",
    path: ["intermediate"],
    title: "Quick Recap: The Three Pillars",
    subtitle: "Desirability, Viability, Feasibility — fast",
    estimatedMinutes: 3,
    sections: [
      {
        body: "Since you have some familiarity with product discovery, let's move quickly through the foundations and get to the frameworks that will sharpen your practice.",
      },
      {
        heading: "The DVF framework in 60 seconds",
        body: "**Desirability** — Do real users have this problem badly enough to change behaviour?\n**Viability** — Does solving it make business sense for our company?\n**Feasibility** — Can our team build it with available resources?\n\nAll three must be true. Most discovery work lives in de-risking desirability first, then viability, then feasibility.",
        callout: {
          type: "insight",
          text: "At Level 3, the gap isn't usually knowing the framework. It's having a systematic process to run it week over week.",
        },
      },
    ],
  },
  {
    id: "i2",
    path: ["intermediate"],
    title: "The Opportunity Solution Tree",
    subtitle: "Teresa Torres's framework for structured discovery",
    estimatedMinutes: 7,
    sections: [
      {
        body: "The **Opportunity Solution Tree (OST)** is a visual framework developed by Teresa Torres. It connects business outcomes → customer opportunities → potential solutions → experiments — all in one view.",
      },
      {
        heading: "The four levels of an OST",
        body: "**1. Desired Outcome** (top) — the business metric you're trying to move. e.g. 'Increase weekly active users by 20%.'\n\n**2. Opportunities** — customer problems, unmet needs, or desires that, if addressed, would move that outcome. e.g. 'Users can't find relevant content quickly.'\n\n**3. Solutions** — specific ideas for addressing each opportunity. e.g. 'Personalised home feed', 'Smart search with filters'\n\n**4. Experiments** — the smallest test to validate a solution assumption. e.g. 'A/B test new feed algorithm with 5% of users'",
        diagram: "ost-tree",
        callout: {
          type: "insight",
          text: "The OST prevents the trap of jumping from outcome → solution (skipping the opportunity layer). Most product teams live in solution space — OST forces you back into problem space.",
        },
      },
      {
        heading: "How to build one",
        body: "1. Start with ONE clear business outcome (not three — focus matters)\n2. List every customer opportunity you've discovered through research\n3. For each opportunity, brainstorm multiple solutions (not just one)\n4. For each solution, define the smallest experiment that would tell you if you're right\n\nThe tree makes your thinking visible and helps teams align on what to test next.",
      },
      {
        heading: "Common mistakes",
        body: "- **One solution per opportunity** — always brainstorm at least three. Anchoring on one solution too early is how confirmation bias enters.\n- **Skipping the outcome** — building an OST without a clear business outcome at the top produces busywork, not direction.\n- **Treating the tree as static** — it should evolve weekly as you run experiments and learn.",
        callout: {
          type: "warning",
          text: "An OST isn't a one-time artifact. It's a living document that reflects your current understanding of the problem space.",
        },
      },
    ],
  },
  {
    id: "i3",
    path: ["intermediate"],
    title: "Continuous Discovery Habits",
    subtitle: "From project-based to always-on research",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Most teams do discovery in bursts — a big research sprint at the start of a project, then nothing for months. **Continuous discovery** replaces that with a steady, lightweight cadence of customer contact woven into every sprint.",
      },
      {
        heading: "The weekly cadence",
        body: "The goal: at least **one structured customer conversation per week** per product trio.\n\nThis sounds like a lot. It isn't. A 30-minute interview per week, with a lightweight synthesis afterwards, is sustainable for most teams — and radically changes the quality of decisions.",
        callout: {
          type: "insight",
          text: "Teams that do weekly interviews don't produce 'big research reports'. They produce better product decisions — quietly, continuously.",
        },
      },
      {
        heading: "Building a recruiting system",
        body: "The bottleneck isn't willingness to interview — it's finding users to talk to. Fix this with a system:\n\n- **In-app recruitment prompt** — automated trigger inviting users to a research session after key actions\n- **Customer success handoffs** — CS team flags relevant users and makes warm intros\n- **Standing advisory panel** — 20–30 users who've opted in to monthly contact\n\nOnce recruiting is systematic, the cadence becomes easy.",
      },
      {
        heading: "What to do with what you learn",
        body: "Each interview produces raw notes. Synthesis converts raw notes into insights. The minimum viable synthesis:\n\n1. After each interview, write 3–5 opportunity statements: 'Users struggle to [X] when [context].'\n2. Add these to the relevant branch of your OST\n3. Flag patterns that appear in 3+ interviews as high-signal\n\nThis keeps the OST current without requiring heavy research infrastructure.",
      },
    ],
  },
  {
    id: "i4",
    path: ["intermediate"],
    title: "Running Effective Customer Interviews",
    subtitle: "From surface-level feedback to deep insight",
    estimatedMinutes: 7,
    sections: [
      {
        body: "You've probably run customer interviews before. This module focuses on the habits that separate useful interviews from ones that produce confirmation bias.",
      },
      {
        heading: "The Jobs-to-be-Done lens",
        body: "**Jobs-to-be-Done (JTBD)** frames user behaviour around the 'job' someone is trying to get done — not the features they want.\n\nWhen someone 'hires' your product, what job are they hiring it for? What does progress look like for them?\n\nExample: Users don't want project management software. They want to feel in control and confident that nothing is slipping.",
        callout: {
          type: "insight",
          text: "JTBD reframes your mental model from 'what features do users want' to 'what progress are users trying to make in their lives or work'.",
        },
      },
      {
        heading: "The four stages of a great interview",
        body: "**1. Warm-up (5 min)** — build rapport, explain the goal ('I want to understand your world, not pitch you anything')\n\n**2. Story elicitation (15–20 min)** — ask about a specific recent moment: 'Tell me about the last time you had to do X.'\n\n**3. Deep-dive (10 min)** — follow interesting threads: 'What happened next?', 'How did that feel?', 'What did you do about it?'\n\n**4. Wrap-up (5 min)** — 'Is there anything else I should have asked?' (gold often lives here)",
      },
      {
        heading: "The listening trap",
        body: "Most PMs listen to respond — they're already forming a solution while the user is still talking. Discipline yourself to listen to *understand*.\n\nWhen you feel the urge to pitch or suggest, ask another question instead: 'Tell me more about that.'",
        callout: {
          type: "warning",
          text: "Silence is your friend. After a user finishes speaking, wait 3 seconds before responding. The best insights often come from what users say to fill the silence.",
        },
      },
      {
        heading: "Synthesis after interviews",
        body: "Within 24 hours of each interview, write:\n- 3–5 key moments or quotes from the conversation\n- What surprised you\n- 1–2 opportunity statements\n\nDon't wait. Memory fades fast and you'll rationalise what you heard to match what you believed before.",
      },
    ],
  },
  {
    id: "i5",
    path: ["intermediate"],
    title: "Dual-Track Agile",
    subtitle: "Running discovery and delivery in parallel",
    estimatedMinutes: 5,
    sections: [
      {
        body: "**Dual-Track Agile** is a product development model where discovery and delivery run in parallel — not sequentially. The discovery track feeds validated work into the delivery track.",
      },
      {
        heading: "The two tracks",
        body: "**Discovery Track (upstream)**\n- Weekly customer interviews\n- OST updates\n- Prototype and experiment design\n- Assumption testing\n\n**Delivery Track (downstream)**\n- Building what's been validated in discovery\n- Standard sprint cadence (2-week sprints)\n- QA, deploy, monitoring\n\nDiscovery is always 1–2 sprints ahead of delivery.",
        diagram: "dual-track",
        callout: {
          type: "insight",
          text: "The output of the discovery track is not a spec — it's a validated opportunity with enough evidence that the team trusts the problem is real before writing a line of code.",
        },
      },
      {
        heading: "Why this beats waterfall discovery",
        body: "Traditional waterfall does all research upfront, then builds. The problem: market conditions change, early assumptions prove wrong, and by the time the product ships, the research is stale.\n\nDual-track keeps learning and building simultaneous, so the team is always incorporating fresh customer signal.",
      },
      {
        heading: "Making it work in practice",
        body: "- **Weekly discovery sync** — 30-min meeting where the trio reviews what was learned this week and what to test next\n- **Discovery backlog** — a list of assumptions to test, maintained separately from the delivery backlog\n- **'Discovery done' definition** — before any story enters the delivery backlog, it must have evidence of desirability",
      },
    ],
  },
  {
    id: "i6",
    path: ["intermediate"],
    title: "Common Discovery Pitfalls",
    subtitle: "What goes wrong and how to avoid it",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Even teams with good intentions make the same mistakes in discovery. Recognising these patterns early saves months of wasted effort.",
      },
      {
        heading: "Confirmation bias",
        body: "The most common and most dangerous pitfall. You have a hypothesis, you run interviews, and you unconsciously steer conversations towards confirming what you already believe.\n\nSigns: all your interviews seem to validate the idea; you dismiss users who don't confirm the hypothesis as 'outliers'.",
        callout: {
          type: "warning",
          text: "Assign a 'devil's advocate' in your trio whose job is to argue against the hypothesis after each round of interviews.",
        },
      },
      {
        heading: "Stakeholder as proxy user",
        body: "Talking to your VP of Sales instead of actual customers. Or taking feature requests from internal teams as validated user needs.\n\nStakeholders have valuable context — market signals, competitive intel, strategic priorities. But they are not your users. Their pain ≠ user pain.",
      },
      {
        heading: "Solving for a problem with no market value",
        body: "The problem is real — a handful of users have it — but not enough users have it badly enough to justify the investment.\n\nFix this early: before deep discovery, do a quick market sizing check. If the affected population is tiny or their willingness to pay is near zero, it may not be worth the full discovery investment.",
      },
      {
        heading: "Analysis paralysis",
        body: "The flip side of rushing: teams that do discovery indefinitely because they want 'more data' before committing.\n\nDiscovery is about reducing uncertainty enough to make a smart bet — not eliminating all uncertainty. At some point, you must decide.",
        callout: {
          type: "insight",
          text: "A good discovery process has an explicit 'decision gate': after X interviews and Y experiments, we will decide. Without a gate, discovery becomes procrastination.",
        },
      },
      {
        heading: "Targeting 'everyone'",
        body: "Vague target users produce vague insights. If your customer is 'anyone who uses software', your interviews will reveal everything and nothing.\n\nBefore every discovery sprint, define your target customer precisely: role, company size, use case context, level of pain.",
      },
    ],
  },
  {
    id: "i7",
    path: ["intermediate"],
    title: "The Discovery Toolbox",
    subtitle: "Tools that make the work faster",
    estimatedMinutes: 4,
    sections: [
      {
        body: "You don't need expensive tooling to do good discovery. But the right tools reduce friction and free you to focus on insight, not logistics.",
      },
      {
        heading: "Research & insight tools",
        body: "**UserTesting** — recruit participants and run moderated or unmoderated usability tests\n**Sprig** — in-product micro-surveys and session replays triggered by user behaviour\n**Dovetail** — repository for interview notes, tagging themes across sessions\n**Condens** — similar to Dovetail; good for smaller teams",
      },
      {
        heading: "Prototyping tools",
        body: "**Figma** — industry standard for interactive mockups and prototype testing\n**Proto.io** — higher-fidelity prototyping for mobile flows",
      },
      {
        heading: "AI-assisted synthesis",
        body: "AI tools (Claude, ChatGPT) are genuinely useful for discovery tasks:\n- Summarising interview transcripts\n- Clustering themes across multiple interviews\n- Generating counter-hypotheses ('what would need to be true for this NOT to work?')\n- Drafting survey questions\n\nUse them to accelerate synthesis, not to replace the judgment that comes from sitting in interviews.",
        callout: {
          type: "insight",
          text: "The fastest discovery teams are not the ones with the most tools — they're the ones with the most disciplined interview cadence and sharpest synthesis habits.",
        },
      },
    ],
  },

  // ─────────────────────────────────────────
  // ADVANCED PATH (Levels 4–5)
  // ─────────────────────────────────────────
  {
    id: "a1",
    path: ["advanced"],
    title: "Discovery at Scale",
    subtitle: "How discovery changes as organisations grow",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Discovery at a 10-person startup looks nothing like discovery at a 500-person company. As organisations grow, discovery faces new structural challenges — and new forms of dysfunction.",
      },
      {
        heading: "The startup mode",
        body: "In early-stage companies, the PM and founder often *are* the customer. Discovery is informal, fast, and continuous by necessity. The risk is moving too fast and pattern-matching on a small, non-representative sample.",
        callout: {
          type: "insight",
          text: "Early-stage discovery should be wide before it's deep. Resist the urge to go deep on the first pattern you find.",
        },
      },
      {
        heading: "The scale problem",
        body: "In large organisations, discovery faces:\n\n- **Coordination overhead** — multiple PMs, multiple customer segments, and no shared view of what's been learned\n- **Specialisation silos** — research is owned by a research team, removed from the product trio\n- **Distance from customers** — senior PMs and VPs stop doing interviews; 'research' becomes a document others produce\n- **HiPPO culture** — the louder the stakeholder, the more influence they have over the roadmap",
      },
      {
        heading: "Discovery infrastructure at scale",
        body: "Scaling discovery means building systems:\n\n**Research repository** — a shared database of insights across all teams (Dovetail, Notion, Confluence)\n**Customer advisory boards** — standing panels of 15–30 customers segmented by persona\n**Democratised research** — training PMs to run lightweight discovery so it's not bottlenecked on one research team\n**Discovery reviews** — a regular forum where teams share what they've learned, preventing duplicated effort",
      },
      {
        heading: "The senior PM trap",
        body: "The most dangerous pattern at scale: senior PMs who stopped doing interviews years ago, now making strategic decisions based on intuition and stakeholder input alone.\n\nExperience is valuable — but it calcifies. Market conditions shift. User contexts change. The senior PMs closest to recent customer conversations are the ones making the best strategic bets.",
      },
    ],
  },
  {
    id: "a2",
    path: ["advanced"],
    title: "OST Deep Dive",
    subtitle: "Multi-level trees, assumption mapping, and experiment design",
    estimatedMinutes: 8,
    sections: [
      {
        body: "By now you know the Opportunity Solution Tree. At the advanced level, the value is in how you use it — specifically in assumption testing and experiment prioritisation.",
      },
      {
        heading: "Multi-level opportunity mapping",
        body: "Real OSTs are rarely flat. Opportunities nest: a broad opportunity ('users struggle to collaborate across time zones') breaks into sub-opportunities ('async updates are hard to find', 'context gets lost between meetings', 'timezone-aware scheduling is manual').\n\nDrilling into sub-opportunities reveals where the most tractable leverage lives — and prevents building a solution that addresses the broad opportunity but misses the specific friction.",
      },
      {
        heading: "Assumption mapping",
        body: "For each solution on the tree, surface all the assumptions that must be true for it to work:\n\n- **Desirability assumptions**: Will users want this? Will they understand it? Will it change their behaviour?\n- **Viability assumptions**: Will this generate enough value to justify the investment? Will pricing work?\n- **Feasibility assumptions**: Can we build it? How long? What technical risks?\n\nThen rank them by **importance** (how much the outcome depends on this being true) × **uncertainty** (how confident are we it is true). The high-importance, high-uncertainty assumptions are what you test first.",
        callout: {
          type: "insight",
          text: "Most teams test the easiest assumptions first. The best teams test the most important assumptions first — even when they're harder to test.",
        },
      },
      {
        heading: "Experiment design principles",
        body: "A good discovery experiment has:\n\n1. **A clear assumption** being tested — 'We believe that [users in context X] will [do Y] because [Z]'\n2. **A falsifiable outcome** — what specific evidence would prove us wrong?\n3. **A minimum viable test** — the cheapest, fastest way to get signal\n4. **A decision rule** — if we see X, we proceed; if we don't, we pivot\n\nWithout a decision rule, experiments generate data but not decisions.",
      },
      {
        heading: "Experiment types by stage",
        body: "- **Conceptual stage**: Customer interviews, paper prototypes, landing page tests\n- **Solution stage**: Clickable prototypes, concierge MVPs, fake door tests\n- **Market stage**: A/B tests, beta programs, limited rollouts\n\nChoose the experiment type based on the assumption you're testing, not on what's easiest to run.",
      },
    ],
  },
  {
    id: "a3",
    path: ["advanced"],
    title: "Assumption Testing Hierarchy",
    subtitle: "Which risks to de-risk first, and why",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Not all risks are equal. One of the highest-leverage decisions in discovery is choosing which assumptions to test first. Getting this order wrong wastes months.",
      },
      {
        heading: "The hierarchy",
        body: "The recommended order is **Desirability → Viability → Feasibility**, but with important nuances:\n\n- Start with desirability because if no one wants the solution, nothing else matters\n- Test viability early when there are strong business model constraints (regulated industries, low-margin businesses)\n- Test feasibility early when there are genuine technical unknowns that would invalidate the solution entirely",
        diagram: "assumption-matrix",
        callout: {
          type: "warning",
          text: "Engineering teams often want to start with feasibility spikes because it feels productive. Resist this unless feasibility genuinely blocks everything else.",
        },
      },
      {
        heading: "The 'riskiest assumption first' principle",
        body: "Within each category, always test the assumption that, if wrong, would most fundamentally change your approach. This is called the **Critical Assumption Test**.\n\nAsk: 'If I found out tomorrow that this assumption is false, would I still pursue this solution?' If yes — that's not your critical assumption. Keep going until you find the one that would change everything.",
      },
      {
        heading: "Testing viability early: when to break the hierarchy",
        body: "In three situations, viability testing should come before deep desirability work:\n\n1. **Pricing sensitivity is the core question** — some solutions are only viable above a certain price point; test willingness to pay early\n2. **Regulatory constraints** — if legal approval is required and uncertain, gate discovery on it first\n3. **Strategic fit** — if the solution would require capabilities or partnerships the company doesn't have and can't acquire, de-risk that first",
      },
      {
        heading: "When discovery ends",
        body: "Discovery should end — and a decision should be made — when you've tested enough critical assumptions to make a confident investment decision. Not when all uncertainty is eliminated (it never is), but when the remaining uncertainty is acceptable given the potential upside.\n\nThis is a judgment call. The best PMs have an explicit threshold: 'We will invest when we've validated X, Y, and Z.'",
      },
    ],
  },
  {
    id: "a4",
    path: ["advanced"],
    title: "Market Sizing in Discovery",
    subtitle: "TAM, SAM, SOM — and when they actually matter",
    estimatedMinutes: 6,
    sections: [
      {
        body: "Market sizing is often done either too much (endless spreadsheets before any customer contact) or not at all. The right answer is: do a quick sizing early to sanity-check viability, then refine as you learn more.",
      },
      {
        heading: "The three market lenses",
        body: "**TAM (Total Addressable Market)** — the total demand for the solution if it had 100% market share. Useful for framing the opportunity ceiling.\n\n**SAM (Serviceable Addressable Market)** — the segment of TAM that you can realistically reach given your business model, geography, and go-to-market.\n\n**SOM (Serviceable Obtainable Market)** — the slice of SAM you can realistically capture in 3–5 years. This is your actual target.",
      },
      {
        heading: "Bottom-up vs. top-down sizing",
        body: "**Top-down**: Start with a published market report, take a percentage. Fast, but often wrong. 'The CRM market is $50B, we'll capture 1%' is a red flag, not a business case.\n\n**Bottom-up**: Start from the customer unit. 'There are 200,000 companies that fit our ICP. We estimate 20% will have this problem acutely. Average contract value is $5K. That's a $200M SAM.'\n\nBottom-up is more credible and forces real customer thinking.",
        callout: {
          type: "insight",
          text: "Investors and senior stakeholders distrust top-down market sizing. If you can't build a bottom-up case, you probably don't understand the customer well enough yet.",
        },
      },
      {
        heading: "Market sizing as a discovery tool",
        body: "Market sizing during discovery isn't about precise numbers. It's about answering: 'Is this opportunity large enough to be worth pursuing?'\n\nA rough bottom-up calculation after 5–7 interviews can tell you: the problem is real, but the affected population is too small to justify investment. That's a discovery success — not a failure. You saved the team from building the wrong thing.",
      },
    ],
  },
  {
    id: "a5",
    path: ["advanced"],
    title: "Discovery Anti-Patterns at Senior Level",
    subtitle: "The traps that catch experienced PMs",
    estimatedMinutes: 7,
    sections: [
      {
        body: "Senior PMs make different mistakes than junior PMs. Experience helps — but it also creates blind spots. These are the patterns to watch for in yourself and your team.",
      },
      {
        heading: "Political discovery",
        body: "Running discovery not to find the truth but to build a political case for a decision already made. Interviews are cherry-picked, quotes taken out of context, and findings shaped to match the outcome stakeholders want.\n\nThis is common in large organisations where roadmap decisions are heavily political. It destroys trust in research over time and produces bad products.",
        callout: {
          type: "warning",
          text: "If your discovery process always confirms the direction you started with, something is wrong — either with your interviews, your synthesis, or your honesty.",
        },
      },
      {
        heading: "HiPPO-driven roadmaps",
        body: "The Highest-Paid Person's Opinion systematically overrides customer evidence. Senior PMs often know this is happening and don't push back because the political cost feels too high.\n\nThe fix isn't confrontation — it's building shared exposure. Invite the HiPPO to sit in on customer interviews. Let them hear the evidence firsthand. It's much harder to override data you were in the room for.",
      },
      {
        heading: "Research theater",
        body: "The appearance of discovery without the substance. A workshop with sticky notes. A customer journey map that took three weeks but wasn't grounded in actual user research. A survey with leading questions.\n\nResearch theater satisfies stakeholder appetite for 'we did research' without producing actionable insight. It's worse than no research because it gives false confidence.",
      },
      {
        heading: "Expertise overconfidence",
        body: "Experienced PMs who know the domain deeply sometimes stop interviewing customers because they feel they already know the answers. Domain expertise is valuable — but markets shift and user behaviour evolves.\n\nThe best antidote: institutionalise the cadence so it doesn't depend on anyone's motivation. If interviews happen every week by default, expertise overconfidence can't fully take hold.",
        callout: {
          type: "insight",
          text: "Steve Jobs famously said customers don't know what they want. This is sometimes true — but it's also the most common excuse experienced PMs use to skip discovery.",
        },
      },
    ],
  },
  {
    id: "a6",
    path: ["advanced"],
    title: "AI in Product Discovery",
    subtitle: "Where it genuinely helps — and where it doesn't",
    estimatedMinutes: 5,
    sections: [
      {
        body: "AI tools have become genuinely useful in the discovery process. But the use cases that work are specific — and the ones that don't work are specific too.",
      },
      {
        heading: "Where AI adds real value",
        body: "**Synthesis at scale** — transcribe 20 customer interviews, feed them to Claude or ChatGPT, ask it to cluster themes, surface contradictions, and identify the highest-frequency pain points. What used to take 2 days takes 30 minutes.\n\n**Counter-hypothesis generation** — 'Here's our solution. What are 10 reasons this might fail?' AI is useful for stress-testing your assumptions.\n\n**Survey and interview guide drafts** — a good starting point that you refine; saves the blank-page problem.\n\n**Competitive research synthesis** — processing competitor reviews on G2, Capterra, or app stores at scale to find systematic complaints.",
        callout: {
          type: "insight",
          text: "AI excels at pattern recognition across large text corpora. Discovery involves a lot of text (interview transcripts, survey responses, support tickets). That's a genuine fit.",
        },
      },
      {
        heading: "Where AI does NOT replace judgment",
        body: "- **The interview itself** — AI cannot read body language, detect hesitation, or follow unexpected threads the way a skilled interviewer can\n- **Deciding what to build** — AI can surface patterns but cannot weigh business context, strategic priorities, and technical constraints the way a PM must\n- **Building trust with users** — customers open up to humans, not chatbots, in research contexts\n- **Ethical judgment calls** — what problem is worth solving and for whom",
      },
      {
        heading: "A practical AI-augmented discovery stack",
        body: "1. Recruit and schedule interviews (human)\n2. Conduct interviews (human)\n3. Transcribe with Otter.ai or equivalent (AI)\n4. Synthesise themes across transcripts (AI-assisted)\n5. Map opportunities to OST (human + AI draft)\n6. Design experiments (human)\n7. Run experiments (human + tooling)\n8. Interpret results and decide (human)",
      },
    ],
  },
  {
    id: "a7",
    path: ["advanced"],
    title: "Building a Discovery Culture",
    subtitle: "Making it stick beyond one PM or one team",
    estimatedMinutes: 6,
    sections: [
      {
        body: "The hardest part of product discovery isn't learning the frameworks. It's making discovery a durable cultural practice that survives leadership changes, deadline pressure, and organisational growth.",
      },
      {
        heading: "Why discovery culture breaks down",
        body: "- **Deadline pressure** — 'We don't have time for research' when a launch is 4 weeks away\n- **Short-termism** — quarterly OKRs incentivise shipping fast over learning well\n- **Lack of role models** — if senior PMs don't do discovery, junior PMs won't either\n- **No shared language** — without common frameworks (OST, DVF), every PM does discovery differently and the organisation can't learn collectively",
        callout: {
          type: "warning",
          text: "Discovery culture can't be sustained through individual heroics. It needs to be encoded in rituals, incentives, and shared tools.",
        },
      },
      {
        heading: "Building the rituals",
        body: "**Weekly discovery syncs** — a standing 30-min meeting across product trios to share what was learned this week\n\n**Discovery showcases** — monthly or quarterly forum where teams present what they discovered and what they decided as a result\n\n**Shared research repository** — a Notion or Dovetail space where every team's findings are accessible to every other team\n\n**Onboarding into discovery** — every new PM and designer runs their first 5 customer interviews within their first 30 days",
      },
      {
        heading: "Coaching discovery skills",
        body: "Culture is transmitted through observation and feedback, not documents.\n\n- **Shadow interviews** — senior PMs sit in on junior PM interviews and debrief afterward\n- **Interview critiques** — reviewing recorded interviews together as a team, noting technique\n- **OST reviews** — regular sessions where a PM walks the team through their current tree and gets challenged on assumptions\n\nSkills spread when they're taught in practice, not in training decks.",
      },
      {
        heading: "The executive sponsorship question",
        body: "Discovery culture ultimately requires leadership that values learning over shipping speed. If the CEO rewards the team that ships fastest regardless of outcome, discovery will always be squeezed.\n\nThe PM's role is to make the business case: teams that do discovery ship less, but what they ship succeeds more. Build that case with data from your own team's outcomes.",
        callout: {
          type: "insight",
          text: "The best discovery cultures aren't built top-down through mandates. They're built bottom-up through visible wins that make the case for the practice.",
        },
      },
    ],
  },
];

export const QUIZZES: Quiz[] = [
  // ─── BEGINNER QUIZZES ───
  {
    id: "bq1",
    afterModuleId: "b2",
    path: ["beginner"],
    title: "Check Your Understanding",
    questions: [
      {
        id: "bq1_1",
        question: "What is the primary purpose of product discovery?",
        options: [
          "To speed up the engineering process",
          "To validate whether you're solving a real problem before building",
          "To create a detailed product specification",
          "To get stakeholder sign-off on a roadmap",
        ],
        correct: 1,
        explanation:
          "Discovery is about de-risking ideas before investing in building. The core question is: are we solving a real problem that real users have?",
      },
      {
        id: "bq1_2",
        question: "What does 'No Market Need' mean as a startup failure reason?",
        options: [
          "The product was too expensive to build",
          "The team ran out of funding",
          "The product solved a problem that wasn't real or important enough to users",
          "The market was already saturated with competitors",
        ],
        correct: 2,
        explanation:
          "38% of failed startups cite 'No Market Need' — they built something technically functional but that people didn't actually need or want badly enough.",
      },
      {
        id: "bq1_3",
        question: "What is the difference between Discovery and Delivery?",
        options: [
          "Discovery is done by designers, delivery by engineers",
          "Discovery figures out what to build; delivery is the act of building it",
          "Discovery is optional; delivery is mandatory",
          "Delivery comes before discovery in the product process",
        ],
        correct: 1,
        explanation:
          "Discovery = finding the right thing to build. Delivery = building it correctly. Both matter, but discovery determines whether what you build will succeed.",
      },
      {
        id: "bq1_4",
        question:
          "A VP asks you to build a new feature based on their gut feeling. What's the discovery-minded response?",
        options: [
          "Build it immediately — VPs know the business best",
          "Decline the request — opinions don't belong in product decisions",
          "Treat it as a hypothesis and run discovery to validate whether there's a real customer problem behind it",
          "Put it at the bottom of the backlog and hope it's forgotten",
        ],
        correct: 2,
        explanation:
          "The VP's intuition is a hypothesis, not a fact. Discovery-minded PMs use it as a starting point for research — not a mandate to build.",
      },
    ],
  },
  {
    id: "bq2",
    afterModuleId: "b4",
    path: ["beginner"],
    title: "The Three Pillars Quiz",
    questions: [
      {
        id: "bq2_1",
        question:
          "Which pillar asks: 'Do real people have this problem and want it solved?'",
        options: ["Feasibility", "Viability", "Desirability", "Scalability"],
        correct: 2,
        explanation:
          "Desirability is the human question — does this solution address a real, felt pain point for enough people?",
      },
      {
        id: "bq2_2",
        question:
          "A team builds a popular feature but it costs more to run than the revenue it generates. Which pillar did they fail?",
        options: ["Desirability", "Feasibility", "Viability", "Usability"],
        correct: 2,
        explanation:
          "Viability is the business question. Even desirable features must make economic sense. If the unit economics don't work, the feature isn't viable.",
      },
      {
        id: "bq2_3",
        question:
          "Google Glass is often cited as an example of failure in which pillar?",
        options: [
          "Feasibility — it was too hard to build",
          "Viability — it was too expensive",
          "Desirability — people didn't want to wear it in public",
          "All three pillars equally",
        ],
        correct: 2,
        explanation:
          "Google Glass was technically impressive (high feasibility) but failed on desirability — people didn't want the social experience of wearing a camera on their face.",
      },
      {
        id: "bq2_4",
        question:
          "Where should teams spend most of their discovery energy first?",
        options: [
          "Feasibility — to know what's technically possible",
          "Viability — to ensure business model works",
          "Desirability — to confirm the problem is real",
          "Equally across all three from day one",
        ],
        correct: 2,
        explanation:
          "Start with desirability. If no one wants the solution, nothing else matters. Once desirability is validated, move to viability, then feasibility.",
      },
    ],
  },
  {
    id: "bq3",
    afterModuleId: "b6",
    path: ["beginner"],
    title: "Final Beginner Quiz",
    questions: [
      {
        id: "bq3_1",
        question:
          "Which interview question is most likely to produce useful discovery insight?",
        options: [
          "'Would you use a feature that automatically categorises your files?'",
          "'How important is file organisation to you, on a scale of 1–10?'",
          "'Tell me about the last time you had trouble finding a file you needed.'",
          "'Do you think better file organisation would make you more productive?'",
        ],
        correct: 2,
        explanation:
          "Behaviour-based questions about past experiences produce reliable data. 'Would you use' questions produce polite yes answers that mean little.",
      },
      {
        id: "bq3_2",
        question: "How many customer interviews does research suggest are needed to surface ~85% of key patterns?",
        options: ["2–3", "5", "15–20", "50+"],
        correct: 1,
        explanation:
          "5 interviews within a defined user segment typically reveal the majority of key themes. After 5, you start hearing repetition — that's your signal to synthesise.",
      },
      {
        id: "bq3_3",
        question:
          "In the discovery exercise scenario, a VP requests a mobile app. What's your first move?",
        options: [
          "Start designing the mobile app immediately",
          "Decline — mobile apps are too expensive",
          "Separate the solution (mobile app) from the underlying problem and research what users are actually trying to do",
          "Ask the VP to write a detailed spec first",
        ],
        correct: 2,
        explanation:
          "'Mobile app' is a solution. Your first job is to discover the problem it's meant to solve — and whether that problem is real.",
      },
      {
        id: "bq3_4",
        question: "What makes the product trio (PM + Designer + Engineer) valuable in discovery?",
        options: [
          "It splits work equally so no one is overloaded",
          "Each brings a different lens: why, how it feels, and how it works — catching risks that a solo PM would miss",
          "It ensures all three departments sign off before building",
          "It speeds up the process by running three parallel workstreams",
        ],
        correct: 1,
        explanation:
          "The trio's value is in perspective diversity. PMs catch 'why' risks, designers catch usability risks, engineers catch technical risks — together they de-risk discovery more completely.",
      },
    ],
  },

  // ─── INTERMEDIATE QUIZZES ───
  {
    id: "iq1",
    afterModuleId: "i2",
    path: ["intermediate"],
    title: "OST & Continuous Discovery",
    questions: [
      {
        id: "iq1_1",
        question:
          "In an Opportunity Solution Tree, what sits directly below the desired outcome?",
        options: [
          "Solutions",
          "Experiments",
          "Opportunities (customer problems and unmet needs)",
          "Features",
        ],
        correct: 2,
        explanation:
          "The OST structure is: Outcome → Opportunities → Solutions → Experiments. Jumping from outcome to solutions is the trap the OST is designed to prevent.",
      },
      {
        id: "iq1_2",
        question:
          "A PM has one solution in mind for an opportunity. What does best practice say about this?",
        options: [
          "One solution is fine if the PM is confident in the research",
          "Always have at least three solutions per opportunity to avoid premature anchoring",
          "The number of solutions doesn't matter — only the quality",
          "Add more solutions only if stakeholders ask for alternatives",
        ],
        correct: 1,
        explanation:
          "Anchoring on one solution too early is how confirmation bias enters the process. Always generate at least 3 solutions before evaluating which to test.",
      },
      {
        id: "iq1_3",
        question:
          "How often should a product trio be conducting customer interviews in continuous discovery?",
        options: [
          "Once per quarter, before each planning cycle",
          "Monthly",
          "At least once per week",
          "Only when there is a specific research question",
        ],
        correct: 2,
        explanation:
          "Continuous discovery means at least one structured customer conversation per week. This keeps the team's picture of the customer current and feeds the OST with fresh signal.",
      },
      {
        id: "iq1_4",
        question:
          "What is the most common bottleneck when teams try to establish a weekly interview cadence?",
        options: [
          "Lack of interview skill",
          "Not having a systematic recruiting system to find participants",
          "Not having enough research questions",
          "Engineering not wanting to participate",
        ],
        correct: 1,
        explanation:
          "The bottleneck is almost always recruiting — finding users to talk to. Solve this with automated in-product recruitment, CS handoffs, and standing advisory panels.",
      },
    ],
  },
  {
    id: "iq2",
    afterModuleId: "i4",
    path: ["intermediate"],
    title: "Interviewing & Dual-Track Agile",
    questions: [
      {
        id: "iq2_1",
        question:
          "A user says 'I'd really like a notification when my report is ready.' What should a skilled interviewer do?",
        options: [
          "Note it as a validated feature request",
          "Ask 'Tell me about a time when your report wasn't ready when you needed it — what happened?'",
          "Ask 'How often do you check for your report?'",
          "Confirm by asking 'So notifications are important to you?'",
        ],
        correct: 1,
        explanation:
          "Users offer solutions. Interviewers go behind the solution to find the problem. 'Tell me about a time...' surfaces the real behaviour and context.",
      },
      {
        id: "iq2_2",
        question:
          "In Dual-Track Agile, what should be true before work enters the delivery backlog?",
        options: [
          "The spec must be fully written",
          "Design must be pixel-perfect",
          "There must be evidence of desirability from discovery",
          "Engineering must have estimated the story",
        ],
        correct: 2,
        explanation:
          "The 'definition of discovery done' is having evidence that the problem is real before committing to building. This is the key gate between discovery and delivery tracks.",
      },
      {
        id: "iq2_3",
        question: "What is the Jobs-to-be-Done framework primarily about?",
        options: [
          "Documenting what tasks users perform step by step",
          "Understanding what progress users are trying to make in their lives or work",
          "Mapping all the features users want in a product",
          "Defining job titles and responsibilities in a product team",
        ],
        correct: 1,
        explanation:
          "JTBD reframes product thinking from 'what features do users want' to 'what progress are users trying to make'. People hire products to help them move from a current state to a desired state.",
      },
      {
        id: "iq2_4",
        question:
          "After each interview, what is the minimum viable synthesis a PM should do?",
        options: [
          "Nothing — wait until after 10 interviews to synthesise",
          "Write a full research report",
          "Write 3–5 opportunity statements and flag what surprised you",
          "Update the product roadmap",
        ],
        correct: 2,
        explanation:
          "Minimum viable synthesis: 3–5 opportunity statements ('users struggle to X when Y') written within 24 hours. This keeps the OST current without requiring heavy infrastructure.",
      },
    ],
  },
  {
    id: "iq3",
    afterModuleId: "i6",
    path: ["intermediate"],
    title: "Discovery Pitfalls & Toolbox",
    questions: [
      {
        id: "iq3_1",
        question:
          "After 8 customer interviews, every user seems to validate your hypothesis. What's the right response?",
        options: [
          "Proceed to build — the research is clear",
          "Run 2 more interviews to be safe",
          "Be suspicious — check whether you steered conversations towards confirmation or screened out contradicting users",
          "Share the results with stakeholders as validated evidence",
        ],
        correct: 2,
        explanation:
          "When all interviews confirm your hypothesis, confirmation bias is the most likely explanation. Review your interview questions and synthesis for steering. Assign a devil's advocate to challenge the findings.",
      },
      {
        id: "iq3_2",
        question:
          "Your head of sales says 'customers are asking for feature X'. What do you do?",
        options: [
          "Build feature X — the sales team knows customers best",
          "Treat it as a hypothesis and go talk directly to the customers who requested it to understand their underlying problem",
          "Add it to the backlog for next quarter",
          "Ask sales to get more customers to request it before taking it seriously",
        ],
        correct: 1,
        explanation:
          "Sales-reported requests are a starting point, not a validated requirement. Go directly to the customers to understand the underlying job, context, and severity of the problem.",
      },
      {
        id: "iq3_3",
        question:
          "Which scenario best describes 'analysis paralysis' in discovery?",
        options: [
          "A team that runs too few interviews",
          "A team that never commits to a decision because they always want more data",
          "A team that uses too many tools",
          "A team that does discovery without a framework",
        ],
        correct: 1,
        explanation:
          "Analysis paralysis is endless discovery without a decision. The fix is an explicit decision gate: after X interviews and Y experiments, we decide. Discovery reduces uncertainty — it doesn't eliminate it.",
      },
      {
        id: "iq3_4",
        question:
          "What is the most valuable use of AI tools in product discovery today?",
        options: [
          "Running automated customer interviews",
          "Making product decisions autonomously based on data",
          "Synthesising themes across large sets of interview transcripts and support data",
          "Replacing the need for any human research",
        ],
        correct: 2,
        explanation:
          "AI excels at pattern recognition in text. Using it to synthesise 20 interview transcripts, cluster themes, or surface contradictions is a genuine productivity multiplier. It cannot replace the human judgment and relationship that comes from live interviews.",
      },
    ],
  },

  // ─── ADVANCED QUIZZES ───
  {
    id: "aq1",
    afterModuleId: "a2",
    path: ["advanced"],
    title: "OST Mastery & Assumption Testing",
    questions: [
      {
        id: "aq1_1",
        question:
          "A team has a solution idea they're excited about. According to the assumption testing principle, what should they test first?",
        options: [
          "The easiest assumption to test, to build early momentum",
          "The feasibility assumption, to know if it can be built",
          "The highest-importance, highest-uncertainty assumption — even if it's harder to test",
          "All assumptions simultaneously to save time",
        ],
        correct: 2,
        explanation:
          "The Critical Assumption Test principle: test the assumption that, if wrong, would most fundamentally change your approach. Not the easiest assumption — the most important one.",
      },
      {
        id: "aq1_2",
        question:
          "What is the key distinguishing feature of a good discovery experiment?",
        options: [
          "It uses quantitative data only",
          "It has a decision rule: if we see X we proceed, if we don't, we pivot",
          "It involves at least 100 participants",
          "It must be run by a dedicated research team",
        ],
        correct: 1,
        explanation:
          "Without a pre-defined decision rule, experiments generate data but not decisions. A good experiment tells you in advance what evidence would change your course.",
      },
      {
        id: "aq1_3",
        question:
          "In an OST, a PM has one solution listed under each opportunity. What's the risk?",
        options: [
          "The tree will be too complex to maintain",
          "Engineers won't have enough to build",
          "The PM may have anchored on the first solution that came to mind and skipped exploring the full solution space",
          "Stakeholders may be confused by too many options",
        ],
        correct: 2,
        explanation:
          "One solution per opportunity is a signal of premature anchoring. Best practice: 3+ solutions per opportunity to force exploration of the solution space before committing.",
      },
      {
        id: "aq1_4",
        question:
          "A 'fake door test' is best used at which stage of assumption testing?",
        options: [
          "Conceptual stage — testing if people are interested before building anything",
          "Market stage — after the product is live with real users",
          "Feasibility stage — testing if engineering can build it",
          "Viability stage — testing if the business model works",
        ],
        correct: 0,
        explanation:
          "Fake door tests (a CTA for a feature that doesn't exist yet, measuring click-through) are a lightweight desirability experiment at the conceptual stage. They test interest without building the feature.",
      },
    ],
  },
  {
    id: "aq2",
    afterModuleId: "a4",
    path: ["advanced"],
    title: "Market Sizing & Scale",
    questions: [
      {
        id: "aq2_1",
        question:
          "A PM says: 'The project management market is $10B. We'll capture 2%, so our opportunity is $200M.' What's wrong with this?",
        options: [
          "The percentage is too low",
          "This is a top-down estimate that doesn't demonstrate understanding of who specifically will buy and why",
          "Market size data is always unreliable",
          "Nothing — this is standard market sizing",
        ],
        correct: 1,
        explanation:
          "Top-down sizing ('take a % of a big market') is a red flag. A bottom-up case forces you to think: who specifically is the customer, how many of them are there, what will they pay? That requires customer understanding.",
      },
      {
        id: "aq2_2",
        question:
          "In large organisations, which pattern most commonly degrades discovery quality?",
        options: [
          "Using too many tools",
          "Research being siloed from the product trio, creating distance between insight and decision",
          "Teams running too many experiments at once",
          "Market sizing that is too conservative",
        ],
        correct: 1,
        explanation:
          "When research is owned by a separate team and delivered as a document, the product trio loses the texture and context of direct customer contact. The best insight comes from being in the room.",
      },
      {
        id: "aq2_3",
        question:
          "What is the SAM (Serviceable Addressable Market) and why does it matter more than TAM for product decisions?",
        options: [
          "SAM is always smaller than TAM and therefore more conservative",
          "SAM is the segment you can realistically reach with your business model — it's the relevant market for near-term strategy and investment decisions",
          "SAM accounts for competitor market share",
          "SAM is the market 5 years from now; TAM is today's market",
        ],
        correct: 1,
        explanation:
          "TAM is the theoretical maximum. SAM reflects what you can actually pursue given your model, geography, and GTM. For product and investment decisions, SAM is the relevant number.",
      },
      {
        id: "aq2_4",
        question:
          "Discovery research finds a real problem affecting only 500 companies globally, but with high willingness to pay. Is this a failure?",
        options: [
          "Yes — a small TAM is always a red flag",
          "No — if WTP is high enough, a small, well-defined market can be a strong opportunity",
          "Yes — discovery should only pursue mass-market problems",
          "Impossible to say without knowing the company's revenue",
        ],
        correct: 1,
        explanation:
          "Discovery is a success when it gives you clarity — even if that clarity is 'this market is small but deep'. A niche with high WTP and low competition can be a better opportunity than a large market with thin margins.",
      },
    ],
  },
  {
    id: "aq3",
    afterModuleId: "a6",
    path: ["advanced"],
    title: "Anti-Patterns & Culture",
    questions: [
      {
        id: "aq3_1",
        question:
          "A senior PM's discovery always confirms the direction leadership wanted. What should a product leader investigate?",
        options: [
          "Nothing — alignment between discovery and leadership vision is a good sign",
          "Whether interview questions were leading, participants were screened to fit expectations, or synthesis was shaped to match desired outcomes",
          "Whether the PM is too junior for the role",
          "Whether the research tool being used is reliable",
        ],
        correct: 1,
        explanation:
          "Discovery that always confirms the direction you started with is a signal of political discovery, confirmation bias, or research theater. A healthy discovery process regularly surfaces inconvenient truths.",
      },
      {
        id: "aq3_2",
        question:
          "The most effective way to counter HiPPO-driven product decisions is:",
        options: [
          "Formal escalation to the CPO",
          "Creating a discovery committee with voting rights",
          "Inviting the HiPPO into customer interviews so they hear evidence directly",
          "Publishing weekly research reports",
        ],
        correct: 2,
        explanation:
          "It's much harder to override data you were present for. Direct exposure to customer evidence shifts stakeholders more reliably than reports, memos, or escalations.",
      },
      {
        id: "aq3_3",
        question:
          "Which practice most effectively embeds discovery culture in a growing product organisation?",
        options: [
          "A mandatory discovery training course for all PMs",
          "A research team that owns all discovery centrally",
          "Institutionalised rituals (weekly syncs, discovery showcases, shared repository) that don't depend on individual motivation",
          "An annual discovery audit",
        ],
        correct: 2,
        explanation:
          "Culture that depends on individual motivation doesn't survive turnover or deadline pressure. Rituals encode the practice into the operating cadence of the organisation.",
      },
      {
        id: "aq3_4",
        question:
          "A team presents polished customer journey maps, workshop outputs, and personas — but hasn't spoken directly to a customer in 6 weeks. This is an example of:",
        options: [
          "Excellent discovery documentation",
          "Research theater — the appearance of discovery without the substance of current customer contact",
          "Efficient discovery that scales through artifacts",
          "A research-led product culture",
        ],
        correct: 1,
        explanation:
          "Research theater produces artifacts that look like discovery but aren't grounded in current customer reality. Artifacts are useful when they reflect recent, direct customer contact — not as a substitute for it.",
      },
    ],
  },
];
