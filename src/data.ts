import {
  Lesson,
  ObjectionData,
  FollowUpScript,
  WordOfPower,
  SwipeItem,
  Challenge,
  ProofItem,
  BattleQuestion,
  Mission
} from './types';

export const LESSONS: Lesson[] = [
  {
    id: 1,
    title: "Understanding Buyer Psychology",
    category: "Psychology",
    duration: "10 mins",
    summary: "Master the invisible triggers that make someone click 'buy' in a private chat context.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3", // Mock valid audio asset
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4", // Free mock video
    writtenContent: [
      "No one buys products or services out of blue sky. Every single purchase in human history is driven by two primal emotions: the desire to gain pleasure or the absolute necessity to escape pain.",
      "In DMs, people make purchasing decisions emotionally first, then justify them with logic. If you start pitching specifications, prices, or feature lists prematurely, you trigger the critical analytical center of their brain, causing hesitation and friction.",
      "The key is to understand their status delta—where they are right now (Problem State A) and where they desperately want to be (Dream State B). Your conversation is the bridge. To close more deals, stop thinking like a salesperson and start acting like a trusted advisor or medical diagnostician."
    ],
    keyTakeaways: [
      "People buy outcomes, not inputs or vehicles.",
      "Logical arguments trigger defense mechanism; emotional alignment speeds up trust.",
      "DMs are personal spaces. Act like a consultant holding a diagnostic interview."
    ],
    actionSteps: [
      "Define State A (pain points) and State B (desired status changes) for your perfect target lead.",
      "List 3 emotional triggers relevant to your core audience."
    ],
    quiz: [
      {
        id: 1,
        question: "Why do people buy products or services in private messages primarily?",
        options: [
          "To analyze dry features and specifications.",
          "To resolve an emotional pain or transition to a desired pleasure state.",
          "Because they enjoy responding to cold outbound pitches.",
          "Simply to clear their inbox notifications."
        ],
        correctAnswer: 1,
        explanation: "Purchase decisions are fundamentally driven by the emotional gap between their current situation and where they want to be."
      },
      {
        id: 2,
        question: "What is a 'Status Delta'?",
        options: [
          "A feature in social media chat clients.",
          "The distance between a lead's current pain point and their desired outcome.",
          "The number of messages sent per hour.",
          "A metric measuring outbound cold calling conversion."
        ],
        correctAnswer: 1,
        explanation: "Status Delta represents the perceived shift in value, feeling, or social position that your offer promises."
      }
    ]
  },
  {
    id: 2,
    title: "Why People Don't Buy",
    category: "Psychology",
    duration: "8 mins",
    summary: "Decode the five hidden friction walls that prevent prospects from taking action.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "If you have an attractive offer and warm leads, but still find closing difficult, it comes down to five fundamental obstacles: No Trust, No Need, No Money, No Urgency, or No Faith in Themselves.",
      "A client who says 'I don't have the money' often genuinely means 'I don't perceive the value relative to this price tag.' A prospect who says 'Send me details' is actually putting up a soft wall because they don't fully trust you yet.",
      "By understanding exactly which friction wall is preventing the deal from advancing, you can use surgical conversation pathways to answer the unasked questions and ease their hidden anxieties."
    ],
    keyTakeaways: [
      "Obstacles are usually masks for a lack of trust or perceived value.",
      "Premature pricing is the number one cause of sticker shock.",
      "A quiet ghost is someone whose internal friction was never addressed."
    ],
    actionSteps: [
      "Review your last 3 ghosted conversations to identify which of the 5 blockers was of greatest influence.",
      "Write down the genuine objection beneath a prospect saying 'I'll think about it'."
    ],
    quiz: [
      {
        id: 1,
        question: "What does 'It is too expensive' usually mean in high-converting conversations?",
        options: [
          "The prospect is mocking your business.",
          "They absolute cannot legally afford a single cent.",
          "They do not yet perceive the value of the solution as greater than the cost.",
          "They want to proceed with a lawsuit."
        ],
        correctAnswer: 2,
        explanation: "'Too expensive' is almost always a relative perception of value. Increase perceived transformation size to reduce price resistance."
      }
    ]
  },
  {
    id: 3,
    title: "The DM Conversion Framework",
    category: "Framework",
    duration: "12 mins",
    summary: "The 5-step blueprint that guides any user from a cold/warm opener to a paid close.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "High converting conversations follow a reliable structural cycle. We call this the DM Conversion Framework: 1. Connection (Opener), 2. Discovery (Qualifying & Finding Pain), 3. Diagnosis (Summarizing their situation), 4. Presentation (Connecting your solution to their specific pain), and 5. Commit (The Close).",
      "The golden rule of DM selling: Never skip a phase. If you propose the offer (Phase 4) before diagnosing their current challenge (Phase 3), you look greedy. If you ask deeply personal qualifying questions (Phase 2) without building initial connection (Phase 1), you look invasive.",
      "Learn to control the pace of the discussion naturally. The person asking the questions controls the direction of the conversation. The person talking the most is the one revealing their needs."
    ],
    keyTakeaways: [
      "Do not pitch your offer in the first 3 messages.",
      "Keep questions open-ended to encourage complete responses.",
      "Always seek explicit permission before sharing offer details."
    ],
    actionSteps: [
      "Memorize the 5 phases of the framework.",
      "Draft a neutral, low-friction opening line for your top social channel."
    ],
    quiz: [
      {
        id: 1,
        question: "What happens if you present an offer before completing the Discovery phase?",
        options: [
          "It accelerates the sale.",
          "It creates sticker shock and makes you appear pushy or tone-deaf.",
          "It forces the prospect to admire your efficiency.",
          "It is recommended for premium high-ticket items."
        ],
        correctAnswer: 1,
        explanation: "Pitching prematurely cuts off discovery. The prospect won't see how your service resolves their specific issue."
      }
    ]
  },
  {
    id: 4,
    title: "Building Trust Fast",
    category: "Framework",
    duration: "9 mins",
    summary: "Establish peer-to-peer authority and empathy without coming across like a standard salesman.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "Trust is the currency of the digital age. In a direct messaging thread, trust is built through three main assets: Relevance (Do you understand my industry?), Empathy (Do you care about my specific problem?), and Authority (Do you have the solution to fix it?).",
      "Avoid using robotic corporate lingo, spammy hype-marketing words, or overly friendly greetings that feel artificial. Text like a confident, respectful peer. Speak as if you are leaving the office with a trusted colleague.",
      "Leverage micro-agreements. When you ask simple questions that they answer affirmatively, it builds a subconscious connection of agreement."
    ],
    keyTakeaways: [
      "Peer-to-peer positioning beats student-to-teacher or master-to-slave dynamics.",
      "Use social proof smoothly, rather than bragging directly.",
      "Acknowledge their challenges to validate their past efforts."
    ],
    actionSteps: [
      "Re-write an aggressive opener to highlight peer-to-peer respect.",
      "Ensure your personal profile acts as an authority trust banner."
    ],
    quiz: [
      {
        id: 1,
        question: "Which messaging style builds peer-to-peer trust most effectively in the DMs?",
        options: [
          "Sending complex 400-word product specification lists.",
          "Using overly dramatic sales hype and artificial caps ('ACT NOW!!!').",
          "A respectful, natural, conversational style that mirrors a confident advisor.",
          "Ignoring the prospect's answers and pasting scripts."
        ],
        correctAnswer: 2,
        explanation: "Conversational peer-to-peer language establishes authority and removes immediate defensive walls."
      }
    ]
  },
  {
    id: 5,
    title: "Asking Better Questions",
    category: "Closing",
    duration: "11 mins",
    summary: "Learn to ask highly illuminating, non-invasive questions that make prospects self-diagnose.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "Amateurs make pitches. Experts ask questions. The objective of your questions should never be to trick the prospect. It should be to help them realize the true, compounding cost of staying exactly where they are.",
      "Transition from shallow binary questions ('Are you getting clients?') to deep impact-focused questions ('What is the bottleneck in your customer acquisition right now, and how is that impacting your monthly bottom line?').",
      "When they answer, do not immediately hop to your solution. Reflect and affirm. Show that you listened to their words before you proceed."
    ],
    keyTakeaways: [
      "Deep open questions yield descriptive answers containing critical selling ammunition.",
      "The reflection model: 'It sounds like [challenge] is causing you [frustration]... is that right?'",
      "Qualify leads on both desire AND capability."
    ],
    actionSteps: [
      "Create 3 diagnostic questions specific to your service or coaching offer.",
      "Practice reflecting a painful customer answer before offering relief."
    ],
    quiz: [
      {
        id: 1,
        question: "Which of the following is a high-value diagnostic open-ended question?",
        options: [
          "Do you want to buy my course today?",
          "What is currently the biggest roadblock in your business, and how does that affect your stress levels?",
          "Are you happy with your life?",
          "Can you afford custom high-ticket consulting?"
        ],
        correctAnswer: 1,
        explanation: "Diagnostic open questions invite the prospect to share their core challenges, enabling you to tailor the eventual solution."
      }
    ]
  },
  {
    id: 6,
    title: "Finding Pain Points",
    category: "Closing",
    duration: "10 mins",
    summary: "Uncover the real emotional and financial costs that drive a client's purchase decisions.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      " prospects hide their true pain behind surface metrics. If you ask what their goal is, they might say 'I want to reach 10,000 followers.' That is not their core pain or desire.",
      "Ask 'Why is 10k followers important to you?' They might say 'To get more leads.' Ask again: 'If you don't get those leads, what happens to your business?' The answer changes to: 'If I don't get leads, I'll have to close my agency and get a regular desk job.'",
      "The fear of moving backward is the real emotional pain point. Connect your product directly to preventing that specific outcome."
    ],
    keyTakeaways: [
      "The 'Three Whys' technique uncovers deep, visceral motives.",
      "Surface concerns (followers, traffic) mask deep pains (job security, peace of mind).",
      "Keep pain centered so the prospect recognizes the urgency of resolving it."
    ],
    actionSteps: [
      "Map 3 generic surface needs of your market to their matching deeply rooted survival fears.",
      "Draft a transition phrase to bridge from a surface goal to a core why."
    ],
    quiz: [
      {
        id: 1,
        question: "What is the goal of the 'Three Whys' technique?",
        options: [
          "To exhaust and frustrate the prospect so they buy to stop the questions.",
          "To bypass polite surface responses and reveal their core emotional driver.",
          "To check if the prospect is paying attention.",
          "To extend the call duration metrics."
        ],
        correctAnswer: 1,
        explanation: "Iterative questioning peels back polite barriers to reveal the personal driver behind a professional goal."
      }
    ]
  },
  {
    id: 7,
    title: "Presenting Your Offer",
    category: "Framework",
    duration: "10 mins",
    summary: "Pitch your offer with supreme confidence by custom-framing it to match their exact needs.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "Once a prospect has confirmed their pain and asked how you can help, do not dump a generic sales page. Present a custom-framed solution.",
      "Use the 'So You Can' formula: state a key feature, connect it immediately to their specific pain point, and highlight the personal benefit. For example: 'We handle your content creation (Feature), so you don't have to spend 4 hours scriptwriting every evening (Pain), which means you can consistently generate inbound leads while having dinner with your family (Benefit).'",
      "Conclude your presentation with a low-friction question, such as: 'Does that sound like what you are looking for?'"
    ],
    keyTakeaways: [
      "Avoid dumping massive feature list paragraphs in the thread.",
      "Connect every mechanism in your offer directly to a previously revealed pain point.",
      "Check for alignment immediately after presenting the offer details."
    ],
    actionSteps: [
      "Write out your core offer using the 'So You Can' formula for three core modules.",
      "Develop a low-resistance transition script to introduce your pricing details."
    ],
    quiz: [
      {
        id: 1,
        question: "What is the primary action in the 'So You Can' framework?",
        options: [
          "Bragging about client count.",
          "Stating a feature, linking to their pain, and demonstrating the personal benefit.",
          "Pressuring the user to make a deposit.",
          "Offering a 90% discount on first contact."
        ],
        correctAnswer: 1,
        explanation: "By combining Feature -> Pain relief -> Emotional Benefit in a single beat, the presentation feels highly personalized and valuable."
      }
    ]
  },
  {
    id: 8,
    title: "Handling Objections",
    category: "Objection",
    duration: "11 mins",
    summary: "Soothe objections by aligning with the prospect, bypassing defensive shields, and reframing value.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "An objection is not a rejection; it is an invitation for clarity. When a prospect raises an objection, they are simply saying: 'I want to buy, but I have a pocket of fear that is holding me back. Please help me overcome it.'",
      "Never argue with a prospect. Use the classic 'Acknowledge, Reframe, Check' model. Agree with their concern first to join their side of the table: 'I completely understand. A program like this is indeed an investment...' This immediately lowers their defenses.",
      "Next, pivot the focus: 'If this system could guarantee the consistent flow of leads you need to scale to $10k, would the investment still feel like a barrier?' Finally, check for confirmation to advance."
    ],
    keyTakeaways: [
      "Arguments destroy rapport. Always validate their perspective first.",
      "Isolate the real blocker to prevent chasing false objections.",
      "Position the cost of staying the same against the investment of moving forward."
    ],
    actionSteps: [
      "Map out your primary objections and prepare positive, validating frame resets.",
      "Practice neutralizing defensive armor using the peer-to-peer alignment strategy."
    ],
    quiz: [
      {
        id: 1,
        question: "What should you do first when a customer raises an objection?",
        options: [
          "Argue aggressive to prove their assumptions wrong.",
          "Ignore their comment and give them a checkout link.",
          "Acknowledge and validate their feeling to side with them before reframing.",
          "Immediately drop your price by half."
        ],
        correctAnswer: 2,
        explanation: "Validating their perspective lowers defensive shields, making them receptive to receiving a new logical framework."
      }
    ]
  },
  {
    id: 9,
    title: "Follow-Up Mastery",
    category: "Follow-Up",
    duration: "9 mins",
    summary: "Reactivate lost or quiet threads using polite, high-value, pressure-free touchpoints.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "80% of sales are closed on the 5th to 12th touchpoint. Yet, 48% of salespeople never make a single follow-up attempt.",
      "In DMs, people get interrupted, receive phone calls, or simply forget to reply. This ghosting is rarely malicious. Stop taking it personally.",
      "Move away from annoying 'Did you see this?' check-ins. Instead, provide valuable follow-up assets, such as a helpful case study, a relevant customer result, or ask a low-friction question: 'Hey! Did you end up launching that campaign we discussed last week?'"
    ],
    keyTakeaways: [
      "Ghosting is usually a sign of distraction, not rejection.",
      "Always lead with value or a low-friction diagnostic question during follow-ups.",
      "Set a structured calendar loop so you never let opportunities fall through."
    ],
    actionSteps: [
      "Create a list of 5 high-value assets you can send as follow-up value drops.",
      "Schedule a dedicated 15-minute slot daily to follow up with active leads."
    ],
    quiz: [
      {
        id: 1,
        question: "What is the primary reason prospects ghost in the DMs?",
        options: [
          "They have blocked your contact.",
          "They are busy and forgot to reply to your message.",
          "They resolved their entire business challenge overnight.",
          "They want to challenge your persistent willpower."
        ],
        correctAnswer: 1,
        explanation: "Life, meetings, and notifications easily derail chat sessions. Distraction runs high; non-aggressive follow-up is essential."
      }
    ]
  },
  {
    id: 10,
    title: "Closing The Sale",
    category: "Closing",
    duration: "10 mins",
    summary: "The final step: secure their financial commitment and transition them into a successful onboarding flow.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "The close is a natural progression of a well-navigated diagnostic conversation. If you have done the work of identifying pain and presenting value, asking for the sale is straightforward.",
      "Transition with clarity. Provide specific, narrow choices: 'We can set up your onboarding kickoff for either Tuesday at 2 PM or Thursday at 10 AM. Which works better for you?'",
      "Do not send muddy checkout links with no instruction. Walk them through the steps: 'I will send over the secure registration link. Once completed, your portal setup is automated. Ready to proceed?'"
    ],
    keyTakeaways: [
      "Offer binary choices to simplify decision making.",
      "Remove checkout friction by explaining exactly what happens next.",
      "Confidence in your price point conveys confidence in your capability."
    ],
    actionSteps: [
      "Write your precise closing transition phrase.",
      "Simplify your checkout/payment onboarding flow to under 2 screens."
    ],
    quiz: [
      {
        id: 1,
        question: "Which of these is a highly effective, low-friction closing question?",
        options: [
          "Would you like to buy this now?",
          "Would Tuesday morning or Thursday afternoon fit better for your onboarding kickoff?",
          "Can you send me some money?",
          "Are you ready to commit for life?"
        ],
        correctAnswer: 1,
        explanation: "Suggesting a concrete onboarding time shifts focus from 'parting with funds' to 'getting started on real progress'."
      }
    ]
  },
  {
    id: 11,
    title: "Reopening Dead Leads",
    category: "Follow-Up",
    duration: "9 mins",
    summary: "Bring cold threads back to life of prospects who ghosted weeks or months ago.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "Dead leads are a goldmine. The prospect already knows you, understands the problem, and has shown interest in the past. Their circumstances may have changed entirely since your last conversation.",
      "Use the '9-Word Email' variation for DMs: 'Hey [Name], are you still looking to solve [Pain Point]?' For example: 'Hey Sarah, are you still looking to get 5 new high-ticket clients this quarter?'",
      "This question is direct, light, non-promotional, and easy to answer with a simple 'Yes' or 'No', instantly reopening the dialogue."
    ],
    keyTakeaways: [
      "Re-engagement should be short, low-pressure, and focus on their goals.",
      "Circumstances change. An objection last quarter may be resolved today.",
      "Keep the opener simple; avoid lengthy apologetic introductions."
    ],
    actionSteps: [
      "Identify 10 quiet contacts who showed interest over 30 days ago.",
      "Send them a personalized re-engagement message to test responsiveness."
    ],
    quiz: [
      {
        id: 1,
        question: "Why is the direct 'Are you still looking to solve [problem]?' message so effective?",
        options: [
          "It sounds aggressive and demands a fast reply.",
          "It requires zero commitment, is low friction, and confirms if the need is active.",
          "It forces them to apologize for ghosting.",
          "It automatically runs their credit card."
        ],
        correctAnswer: 1,
        explanation: "Simple, highly focused questions are easy to reply to, immediately highlighting active interest without guilt."
      }
    ]
  },
  {
    id: 12,
    title: "Increasing Conversion Rates",
    category: "Closing",
    duration: "11 mins",
    summary: "Fine-tune and scale your chat flows to achieve a closing percentage of 25% or higher.",
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "Optimizing your performance requires tracking key pipeline metrics: Opener-to-Response Rate, Diagnosis-to-Offer Rate, and Offer-to-Closed Rate.",
      "If you started 100 chats, got 40 replies, pitched 10, and closed 2, you have a solid foundation but room to improve. Focusing on the drop-offs tells you exactly where your communication needs refinement.",
      "Review transcripts weekly. Keep high-converting conversation templates (your Swipe File) updated, and constantly improve your qualification criteria to ensure you only pitch qualified prospects."
    ],
    keyTakeaways: [
      "Measure metrics at each step to identify drop-offs.",
      "Constantly refine qualifying filters.",
      "Establish a robust system for persistent follow-up."
    ],
    actionSteps: [
      "Draft a target metrics scorecard based on your current weekly performance.",
      "Establish a weekly review cadence to study chat drop-offs."
    ],
    quiz: [
      {
        id: 1,
        question: "How do you identify exactly where a DM conversation system is failing?",
        options: [
          "By spending more money on advertising.",
          "By measuring drop-off percentages at each progressive phase of your chat flow.",
          "By deleting all existing contacts.",
          "By blaming the product pricing."
        ],
        correctAnswer: 1,
        explanation: "Pipeline tracking highlights precisely where prospects lose interest, showing if the challenge lies in discovery, trust, or the offer presentation itself."
      }
    ]
  }
];

export const OBJECTIONS: ObjectionData[] = [
  {
    id: "expensive",
    title: "Too expensive / I don't have the budget",
    whyTheySayIt: "They feel the financial risk of investing with you exceeds the certainty of obtaining the actual result.",
    whatItReallyMeans: "You have not yet demonstrated a clear return on investment (ROI) or created a wide enough gap between their problem and your solution.",
    recommendedResponse: "I completely understand. Price is always a factor when investing. Let me ask: if you knew with 100% certainty that this system would generate an extra $3,000/month in your business, would the $997 investment still be an obstacle, or is it more about finding the launch cash?",
    alternativeResponse: "That makes total sense. If the price feels prohibitive right now, we do have a structural 3-month payment plan of $390/mo to ease cash flow while you build momentum. Would starting there make it more comfortable to join?",
    mistakesToAvoid: [
      "Getting defensive or arguing about the premium quality of your work.",
      "Dropping the price immediately without isolating the underlying cause of their hesitation.",
      "Apologizing for your rates."
    ]
  },
  {
    id: "think",
    title: "I need to think about it",
    whyTheySayIt: "The prospect is experiencing decision fatigue, or has a polite fear of saying 'no' directly.",
    whatItReallyMeans: "There is an unspoken concern regarding trust, capability, or timing that was left unaddressed.",
    recommendedResponse: "Totally fair. An investment in yourself requires reflection. Usually, when people say they need to think, they either want to make sure it's the right fit, or they don't see it working. To help save you some head space, which of those is it for you?",
    alternativeResponse: "No rush at all. Just out of curiosity, what is the primary question or detail you want to mull over to ensure you make the best decision for your business?",
    mistakesToAvoid: [
      "Agreeing and leaving the conversation dead with a generic 'Okay, let me know!'",
      "Pressuring them aggressively, which damages rapport.",
      "Failing to ask clarifying questions about what they need to evaluate."
    ]
  },
  {
    id: "time",
    title: "I don't have time right now",
    whyTheySayIt: "The prospect feels overwhelmed by their current schedule and fears your solution requires heavy effort.",
    whatItReallyMeans: "They perceive your system as an additional time-consuming burden rather than an efficiency tool that saves time.",
    recommendedResponse: "I hear you, time is our most precious asset. The reality is, this system is designed specifically for busy founders. It takes just 2 hours a week to implement and actually saves you 10+ hours of manual outreach. If we could give you back 10 hours a week, would it be worth finding that initial setup window?",
    alternativeResponse: "I completely respect that. If we started with our 'micro-onboarding' pathway (taking only 15 minutes a day), would you be able to fit that in to secure these outcomes sooner?",
    mistakesToAvoid: [
      "Preeching at them about time management.",
      "Accepting 'no time' as an absolute defeat.",
      "Failing to explain how your program lightens their operational load."
    ]
  },
  {
    id: "trust",
    title: "I don't trust online courses/coaches",
    whyTheySayIt: "They may have been burned by low-quality programs in the past.",
    whatItReallyMeans: "They want to trust you, but need reassurance that your methodology actually produces results.",
    recommendedResponse: "I completely appreciate your skepticism. The industry is full of empty promises, and there's nothing worse than investing and getting burned. That's exactly why we publish our audited client case studies and offer a risk-free 14-day refund guarantee. Let me send over a 2-minute video showing behind-the-scenes of how we deliver results. Would that help set your mind at ease?",
    alternativeResponse: "I don't blame you at all; I'd feel the same way. How about we do a quick, no-pitch 5-minute audit of your current flow so you can experience our approach firsthand before deciding?",
    mistakesToAvoid: [
      "Taking their skepticism personally.",
      "Insisting that you are different without showing tangible proof.",
      "Dismissing their past negative experiences."
    ]
  },
  {
    id: "money",
    title: "I strictly don't have any money",
    whyTheySayIt: "Genuinely in financial distress, or using cash as an absolute shield to end the conversation.",
    whatItReallyMeans: "If genuine, they are not qualified. If a shield, value was not built.",
    recommendedResponse: "I hear you, resource constraints are tough. I never want anyone going into debt for our programs. Let me send you our free 'Sprint Guide' to help you land your next client first. Once you have some cash flow, we can revisit the full program. Sounds good?",
    alternativeResponse: "Understood. Let's bookmark this for when things stabilize. In the meantime, feel free to use our free guides on our profile to build up some baseline cash.",
    mistakesToAvoid: [
      "Pushing high-ticket products onto insolvent leads.",
      "Berating their financial situation.",
      "Failing to transition them to a helpful free resource to nurture them for the future."
    ]
  },
  {
    id: "send_details",
    title: "Just send me the details/link",
    whyTheySayIt: "They want to scan a sales page or escape the live dialogue.",
    whatItReallyMeans: "They are impatient or think this is a transactional commodity rather than a tailored solution.",
    recommendedResponse: "I'd love to send the link! But we have three completely different packages depending on your active lead flow. To make sure I send the page that actually matches where you are, are you currently closing most of your leads in DMs or over video calls?",
    alternativeResponse: "No problem at all! Here is the overview page: [Your Link]. Before you dive in, look specifically at page 3—it shows exactly how we solved the lead bottleneck for [similar client]. Let me know what you think!",
    mistakesToAvoid: [
      "Refusing flat out to send the link.",
      "Dumping the link immediately with zero explanation, losing control of the sales conversation."
    ]
  }
];

export const SCRIPTS: FollowUpScript[] = [
  {
    id: "fu_1",
    title: "First Follow-Up (24-Hour Cooloff)",
    category: "First Follow-Up",
    text: "Hey [Name]! Just circling back here. I know messenger notifications can get buried easily. Did you have a chance to look over the roadmap we mapped out yesterday?",
    proTip: "Keep it light, low-friction, and conversational. Never sound demanding."
  },
  {
    id: "fu_2",
    title: "Value-Drop Follow-Up (Day 3)",
    category: "Second Follow-Up",
    text: "Hey [Name], I just put together a quick 1-page PDF showing exactly how we handle the 'Too Expensive' objection in DMs. Remembering that you mentioned pricing was a friction point, I thought you'd find this super useful. Want me to send it over?",
    proTip: "Value drops reopen threads because you are giving value instead of demanding a purchase decision."
  },
  {
    id: "fu_3",
    title: "Ghosted Lead Re-engagement",
    category: "Ghosted Lead",
    text: "Hey [Name], are you still looking to scale your DM conversion rate to 20% this quarter, or has that project been put on the back burner for now?",
    proTip: "This direct line compels a reply because it asks if their core goal is still active, avoiding awkwardness."
  },
  {
    id: "fu_4",
    title: "Warm Lead / Quick check-in",
    category: "Warm Lead",
    text: "Hey [Name]! Hope your week is going great. We have 2 spots left for our DM accelerator kickoff this Friday. Are we still on track to get you set up, or do you need to push things back?",
    proTip: "Provides gentle scarcity (2 spots left) without being aggressive."
  },
  {
    id: "fu_5",
    title: "Cart Abandonment",
    category: "Cart Abandonment",
    text: "Hey [Name], I noticed you clicked through to the checkout but got interrupted before finalizing. Did the system glitch on you, or did you have a quick question about the onboarding material?",
    proTip: "Often, abandonment is due to technical issues, card limits, or distraction. Treat it as a helpful check-in."
  }
];

export const POWER_WORDS: WordOfPower[] = [
  {
    id: "w1",
    word: "So you can...",
    category: "Emotion",
    meaning: "Bridges a dry features to its direct, emotional benefit.",
    example: "We build your templates (Feature), so you can stop staring at a blank screen for hours (Benefit)."
  },
  {
    id: "w2",
    word: "Audited",
    category: "Trust",
    meaning: "Implies objective truth, verification, and absolute quality.",
    example: "Here is our audited case study showing a 32% increase in sales."
  },
  {
    id: "w3",
    word: "Because",
    category: "Authority",
    meaning: "Triggers compliance. Humans are highly receptive when a logical reason is provided.",
    example: "We only take 5 clients because our onboarding is completely customized."
  },
  {
    id: "w4",
    word: "Custom-fit",
    category: "Trust",
    meaning: "Removes fear of cookie-cutter systems that don't apply to their unique business.",
    example: "We design a custom-fit script database for your specific niche."
  },
  {
    id: "w5",
    word: "Skeptical",
    category: "Emotion",
    meaning: "Joining their skepticism disarms their defense. It shows high emotional intelligence.",
    example: "I completely expect you to be skeptical. Let the results speak for themselves."
  },
  {
    id: "w6",
    word: "Before you commit",
    category: "Trust",
    meaning: "Lowers immediate safety barriers. Assures the contact they have complete freedom.",
    example: "Let's align on your custom roadmap first before you commit to any financial package."
  }
];

export const SWIPE_FILES: SwipeItem[] = [
  {
    id: "sw1",
    title: "Insight Opener (Warm)",
    category: "Openers",
    text: "Hey [Name], loved your latest post on [Topic]. That perspective on [Specific Point] was super interesting. Are you currently focusing more on that or [Alternative Topic]?",
    context: "Best sent to people who interact with your social content to open dialogue naturally."
  },
  {
    id: "sw2",
    title: "Case Study Pitch",
    category: "Openers",
    text: "Hey [Name]! Happy Friday. I just put together a breakdown of how we took a coaching business from $2k/mo to $15k/mo using simple DM re-engagement hooks. No strings attached—want me to drop the link here?",
    context: "High value incentive opener; highly responsive."
  },
  {
    id: "sw3",
    title: "The Urgency Close",
    category: "Urgency",
    text: "Our bonus material and personalized 1-on-1 review calls are only included for members who join before tomorrow at midnight. Ready to jump in and secure these bonuses, or shall we start with the standard tier next week?",
    context: "Used to convert warm leads who are wavering near deadlines."
  },
  {
    id: "sw4",
    title: "Re-engagement Push",
    category: "Re-engagement",
    text: "Hey [Name], we just launched a new 3-day sprint targeting [Goal]. Since we discussed this last month, I wanted to see if you'd like to join us? We kick off on Monday.",
    context: "Gives a fresh, time-sensitive reason to message historic ghost leads."
  }
];

export const PROOFS: ProofItem[] = [
  {
    id: "p1",
    title: "+$12.5k Coaching Launch Win",
    category: "Client Wins",
    caption: "Proof that simple DM frameworks outperform high-cost ad funnels any day of the week! 🍾",
    description: "Sarah had zero paid leads last month. Using the Diagnostic Discovery Framework, she turned 14 conversation threads into 4 coaching sales in 9 days. Total value: $12,500. Average ticket size: $3,125.",
    date: "2026-05-24",
    rating: 5
  },
  {
    id: "p2",
    title: "E-comm Cart Re-engagement Win",
    category: "Success Stories",
    caption: "Recovering 'lost' income is the easiest way to instantly grow your baseline. 💸",
    description: "Our agency implemented the 9-Word Abandonment Follow-up. Within 48 hours, they reactivated 21 abandoned cart leads, closing 8 sales for a high-ticket supplement suite, generating $4,800 in extra revenue instantly.",
    date: "2026-05-18",
    rating: 5
  },
  {
    id: "p3",
    title: "Zero to $6k Blueprint In 14 Days",
    category: "Student Wins",
    caption: "From completely lost to a structured sales strategy in under two weeks. So proud!",
    description: "Freelance developer Alex used the Objection Matrix to calmly handle 'too expensive' objections. Closed a $6,000 custom web build on his first diagnostic call without lowering his rates.",
    date: "2026-05-11",
    rating: 5
  }
];

export const BATTLE_ARENA: BattleQuestion[] = [
  {
    id: "b1",
    scenario: "A hot lead in your DMs suddenly says truth: 'This sounds fantastic and exactly what I need, but I just don't have the budget right now.'",
    prospectSay: "I absolutely love it, but the price is too high for my current budget.",
    options: [
      {
        text: "Okay no worries! Let me know if you get the funds later.",
        score: 2,
        feedback: "Too passive! You immediately surrendered. This confirms the objection and cuts off any chance of finding a creative path forward."
      },
      {
        text: "Are you serious? This is the best deal online. You must not care about growing your business.",
        score: 0,
        feedback: "Aggressive and offensive! You attacked the customer. This completely breaks rapport and guarantees you'll get blocked."
      },
      {
        text: "I completely understand. Price is always an important consideration. If we had a flexible 3-month payment plan to make the cash flow easy, would that make it possible to get started today?",
        score: 10,
        feedback: "Perfect! You validated their perspective to disarm them, isolated the money problem, and provided a comfortable cash-flow solution."
      }
    ]
  },
  {
    id: "b2",
    scenario: "You've been chatting with a prospect about their marketing goals, and they write: 'Just send me your website link so I can read it myself.'",
    prospectSay: "Just send me the link, I'll check it out.",
    options: [
      {
        text: "I'd love to! But since we have three custom tracks depending on your active lead numbers, to send the perfect link, are you currently closing most deals in DMs or over Zoom?",
        score: 10,
        feedback: "Outstanding! You agreed politely while maintaining absolute control of the conversation, using a diagnostic filter question."
      },
      {
        text: "No, I can't send links unless you hop on a 45-minute sales call with me first.",
        score: 1,
        feedback: "Robotic and defensive! This creates massive unnecessary friction and makes you look incredibly difficult to work with."
      },
      {
        text: "[Sends Link immediately with no text]",
        score: 4,
        feedback: "Passive or lazy. You completely handed over control of the sales conversation. Most prospects will scan and ghost."
      }
    ]
  }
];

export const CHALLENGES: Challenge[] = [
  {
    id: "ch_lessons",
    title: "Academia Master",
    description: "Complete all 12 lessons of the DM Conversion Course.",
    xpReward: 500,
    targetCount: 12,
    progressKey: "lessonsCompleted",
    badgeId: "badge_edu",
    badgeName: "Conversation Expert",
    badgeIcon: "GraduationCap"
  },
  {
    id: "ch_workbook",
    title: "Strategic Architect",
    description: "Complete all 7 interactive workbook sheets.",
    xpReward: 400,
    targetCount: 7,
    progressKey: "workbookCount",
    badgeId: "badge_work",
    badgeName: "Conversion Specialist",
    badgeIcon: "FileText"
  },
  {
    id: "ch_simulate",
    title: "Arena Veteran",
    description: "Complete 3 mock or AI sales conversations.",
    xpReward: 600,
    targetCount: 3,
    progressKey: "simulationsCount",
    badgeId: "badge_sim",
    badgeName: "DM Master",
    badgeIcon: "MessageSquareCode"
  },
  {
    id: "ch_objection",
    title: "Shield Breaker",
    description: "Review and master 5 key objection response templates.",
    xpReward: 300,
    targetCount: 5,
    progressKey: "objectionsReviewed",
    badgeId: "badge_obj",
    badgeName: "Objection Master",
    badgeIcon: "ShieldAlert"
  }
];

export const MISSIONS: Mission[] = [
  {
    id: "m1",
    task: "Follow up with 5 leads using the 24-hour cooloff script",
    completed: false,
    xp: 50,
    category: "Follow-Up"
  },
  {
    id: "m2",
    task: "Solve a 'Price Objection' simulation battle",
    completed: false,
    xp: 60,
    category: "Simulator"
  },
  {
    id: "m3",
    task: "Complete the Customer Avatar Workbook sheet",
    completed: false,
    xp: 70,
    category: "Workbook"
  }
];
