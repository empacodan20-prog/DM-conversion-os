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
    audioUrl: "https://audio-samples.github.io/samples/mp3/ids_v1_l1.mp3",
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    writtenContent: [
      "No one buys products or services out of blue sky. Every single purchase in human history is driven by two primal emotions: the desire to gain pleasure or the absolute necessity to escape pain.",
      "In DMs, people make purchasing decisions emotionally first, then justify them with logic. If you start pitching specifications, prices, or feature lists prematurely, you trigger the critical analytical center of their brain, causing hesitation and friction.",
      "The key is to understand their status delta—where they are right now (Problem State A) and where they desperately want to be (Dream State B). Your conversation is the bridge. To close more deals, stop thinking like a salesperson and start acting like a trusted advisor or medical diagnostician."
    ],
    story: {
      title: "The PDF Price List Trap",
      character: "Tobi",
      niche: "Freelance Graphic Designer in Lagos",
      problem: "Tobi was sending a 4-page PDF price list every time someone asked 'How much for a logo?' in his DMs.",
      tension: "Leads kept leaving him on 'Read' or replying 'Too expensive, I'll get back to you'. He worked 14-hour days for meager pay.",
      mistake: "He treated DMs like an automated vending machine, pitching features and price tags before understanding what his clients were actually trying to build.",
      realization: "Clients weren't buying vector files or logo PNGs; they were buying relief from looking amateurish in front of high-paying corporate clients.",
      solution: "Tobi stopped sending PDFs immediately. Instead, he asked 2 diagnostic questions first: 'What business are you launching, and what's your target launch date?'",
      result: "His DM close rate jumped from 5% to 35%, and he doubled his average ticket size to ₦150,000 per brand identity."
    },
    salesPsychology: {
      headline: "The Dual-Brain Purchase Mechanism in DMs",
      points: [
        { concept: "Emotional Decision First", explanation: "The limbic system decides whether to trust and desire the transformation before the rational prefrontal cortex calculates cost." },
        { concept: "Premature Price Penalty", explanation: "Stating a price before establishing value forces the brain into comparative expense analysis instead of status elevation." },
        { concept: "Status Delta", explanation: "Value is perceived as the gap between where the buyer feels trapped today (State A) and where they want to be seen tomorrow (State B)." },
        { concept: "The Diagnostician Effect", explanation: "People trust specialists who ask probing questions far more than vendors who immediately pitch product catalogs." }
      ]
    },
    realDmConversations: [
      {
        title: "Handling the 'How Much?' Opener",
        messages: [
          { sender: "CUSTOMER", message: "Hi, how much is a website for my clothing brand?" },
          { sender: "SELLER", message: "Hey there! Happy to help with that. Before I give you an exact figure, can I ask: are you looking for a simple catalog site or a fully automated online store with payment checkout?" },
          { sender: "CUSTOMER", message: "Automated store. I'm losing sales on WhatsApp because taking manual orders is exhausting." },
          { sender: "SELLER", message: "Got it! That makes total sense. Automating that manual headache is huge. Based on that, our e-commerce setup is [PRICE]. Would you like me to show you how we configure the instant payment gateway?" }
        ],
        keyInsight: "By asking a diagnostic question first, the seller uncovered the customer's true pain point (manual WhatsApp exhaustion), making the price feel like a solution rather than an arbitrary cost."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Responding to Initial Price Questions",
        customerPrompt: "How much is your branding package?",
        badReply: "₦50,000 for 3 logo options, business cards, and flyer design. Let me know if you want to order!",
        badExplanation: "You answered with a dry feature list and price tag, triggering instant analytical price comparison with cheaper competitors.",
        betterReply: "It ranges depending on what you need! Before I quote you, what specific business are you launching, and what is your main launch goal?",
        betterExplanation: "This pauses the transaction, establishes peer authority, and opens a diagnostic conversation to discover their status delta."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Initial Inquiry Handling",
        before: "₦25,000. Let me know when you are ready to pay.",
        after: "Absolutely! To make sure I recommend the exact package that gets you results without wasting funds, can I ask what your biggest goal is for [PRODUCT/SERVICE] right now?",
        strategicDifference: "The 'Before' treats the customer as a transaction; the 'After' frames the seller as a high-value consultant."
      }
    ],
    scripts: [
      {
        title: "The Diagnostic Opener",
        situation: "When a prospect opens a DM asking for prices immediately.",
        whenToUse: "Within 5 minutes of receiving a price inquiry.",
        scriptText: "Hey [NAME]! I'd love to give you the exact price. To make sure I recommend the right setup for [PRODUCT/SERVICE], can I ask: what is your main goal with this right now?",
        customizationNotes: "Replace [PRODUCT/SERVICE] with your actual offer (e.g., your website, coaching program, fitness routine).",
        placeholders: ["[NAME]", "[PRODUCT/SERVICE]"]
      },
      {
        title: "Status Delta Discovery Script",
        situation: "When a prospect shares a surface request.",
        whenToUse: "Phase 2 Discovery of the DM framework.",
        scriptText: "Got it! And if you get this [RESULT] in place over the next 30 days, what will that change for your [BUSINESS/LIFE]?",
        customizationNotes: "Use this to uncover their deeper emotional motivation beyond surface features.",
        placeholders: ["[RESULT]", "[BUSINESS/LIFE]"]
      }
    ],
    practiceScenario: {
      customerMessage: "Just send me your price list. I don't need a long conversation.",
      customerContext: "A prospect who is busy and resistant to sales questions.",
      suggestedAnswers: {
        weak: "Okay here is our price list: Package A is ₦30k, Package B is ₦60k.",
        strong: "I completely respect your time! Our packages range from ₦30k to ₦75k depending on scope. To send you the exact 1-page summary that applies to you, are you buying for [OPTION A] or [OPTION B]?"
      },
      keyKeywordsToInclude: ["respect your time", "range", "exact summary", "option"]
    },
    cheatSheet: {
      threeToRemember: [
        "People buy outcomes and status changes, not raw features.",
        "Stating prices too early triggers instant price sensitivity.",
        "The person asking questions controls the direction of the DM."
      ],
      threeMistakesToAvoid: [
        "Sending price PDFs or long link dumps on the first message.",
        "Treating DMs like an automated product catalog.",
        "Getting defensive when prospects ask 'How much?' immediately."
      ],
      threeScriptsToSave: [
        { title: "Price Question Pivot", script: "I'd love to share the exact price! To ensure I give you the right tier, what is your main goal for [OFFER]?" },
        { title: "Status Gap Finder", script: "Where are you currently stuck with [PROBLEM], and where do you want to be in 30 days?" },
        { title: "Value Anchor", script: "Our system is built specifically to solve [PAIN] so you can get [RESULT] without [FRICTION]." }
      ]
    },
    actionChallenge: {
      title: "The DM Audit Challenge",
      task: "Review your last 10 customer DMs. Identify 3 places where you quoted price too early without asking a diagnostic question, and rewrite those openers using the Diagnostic Opener Script.",
      estimatedTime: "15 minutes"
    },
    keyTakeaways: [
      "Purchases in DMs are emotional decisions justified logically later.",
      "Diagnose before pitching to establish authority and trust.",
      "Uncover the Status Delta (distance between State A pain and State B dream).",
      "Avoid premature pricing—it forces comparison against cheaper options.",
      "Control the conversation by asking thoughtful, open diagnostic questions."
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
    story: {
      title: "The Ghost of 'I'll Think About It'",
      character: "Chiamaka",
      niche: "Instagram Fitness & Weight Loss Coach",
      problem: "Chiamaka's leads were super excited during chat, but as soon as she mentioned her ₦60,000 8-week coaching fee, they replied 'Awesome! I'll think about it and get back to you', then ghosted completely.",
      tension: "She kept reducing her prices down to ₦20,000 out of panic, but leads STILL said 'I'll think about it'.",
      mistake: "She assumed 'I'll think about it' meant they lacked money. She kept lowering the price instead of diagnosing their real hidden fear.",
      realization: "Their real fear wasn't money—it was 'No Faith in Themselves'. They had bought 3 failed fitness teas before and feared failing again.",
      solution: "When a lead hesitated, Chiamaka asked: 'Is it the price holding you back, or are you worried you won't have time to stick to the meal plan?'",
      result: "She uncovered their self-doubt, shared a 1-minute video of a busy mother who lost 8kg on her plan, and closed 8 out of 10 leads at her full ₦60k rate."
    },
    salesPsychology: {
      headline: "The 5 Hidden Friction Walls in DM Sales",
      points: [
        { concept: "No Trust", explanation: "They doubt whether your brand is legitimate or if you can actually deliver promised results." },
        { concept: "No Need", explanation: "They don't feel their current pain is severe enough to justify taking immediate action today." },
        { concept: "No Money (Value Deficit)", explanation: "The perceived risk of spending funds feels larger than the certainty of receiving transformation." },
        { concept: "No Urgency", explanation: "They believe they can solve this problem later, so they postpone deciding indefinitely." },
        { concept: "No Faith in Themselves", explanation: "They believe your product works for others, but fear THEY lack the discipline or ability to execute." }
      ]
    },
    realDmConversations: [
      {
        title: "Isolating the Real Friction Wall",
        messages: [
          { sender: "CUSTOMER", message: "This sounds really good, but ₦50k is too expensive for me right now." },
          { sender: "SELLER", message: "I completely understand! ₦50k is a real investment. Just so I understand, if this guaranteed you got [RESULT] in 30 days, would the cost still be the issue, or is it finding the initial launch cash?" },
          { sender: "CUSTOMER", message: "To be honest, I bought a course last month for ₦30k and didn't get any results, so I'm scared of wasting money again." },
          { sender: "SELLER", message: "I really appreciate your honesty! That makes total sense—nobody wants to burn money. That's actually why we do live weekly implementation reviews with you personally. Does having that live support give you more confidence?" }
        ],
        keyInsight: "The seller didn't drop the price; they isolated the true objection (No Trust / Past Burn) and addressed it directly."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Handling 'I'll Think About It'",
        customerPrompt: "Okay, I'll think about it and let you know.",
        badReply: "Alright no problem! Let me know when you're ready.",
        badExplanation: "This kills the thread completely. 95% of prospects who say this never return because life distracts them.",
        betterReply: "Totally fair! Usually when people say they need to think, it's either because of the price or they aren't sure it will work for them. To save you time, which one is it for you?",
        betterExplanation: "This respectfully probes beneath polite resistance to isolate the real objection while momentum is alive."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Handling Price Pushback",
        before: "Okay, I can give you a 30% discount if you pay today!",
        after: "I understand cash flow is key. Is it the total price that feels heavy, or would a 2-part installment plan make it comfortable for you to get started today?",
        strategicDifference: "The 'Before' devalues your offer and smells like desperation; the 'After' protects offer value while offering structural flexibility."
      }
    ],
    scripts: [
      {
        title: "The Friction Wall Isolator",
        situation: "When a customer hesitates or gives a vague excuse.",
        whenToUse: "Immediately after a soft objection like 'I'll think about it'.",
        scriptText: "Totally understand [NAME]! Usually when someone says they need time, it's either because of [OBJECTION A] or [OBJECTION B]. Which of those is holding you back right now?",
        customizationNotes: "Use common objection pairs e.g. 'the price' or 'wondering if you'll have time'.",
        placeholders: ["[NAME]", "[OBJECTION A]", "[OBJECTION B]"]
      },
      {
        title: "The Self-Doubt Reframe Script",
        situation: "When a lead fears they won't get results.",
        whenToUse: "When customer mentions past failures or lack of experience.",
        scriptText: "I hear you! Most of our successful clients felt the exact same way before starting. That's why we guide you step-by-step through [SPECIFIC FEATURE/SUPPORT]. You won't be doing this alone.",
        customizationNotes: "Highlight your support system or step-by-step guidance.",
        placeholders: ["[SPECIFIC FEATURE/SUPPORT]"]
      }
    ],
    practiceScenario: {
      customerMessage: "I really love your course, but I don't have money right now.",
      customerContext: "Prospect interested in your ₦15,000 digital product.",
      suggestedAnswers: {
        weak: "Oh okay, let me know when you get money then!",
        strong: "I completely understand cash can be tight! Out of curiosity, if money wasn't an issue, is this something you feel would genuinely help you solve [PROBLEM] right now?"
      },
      keyKeywordsToInclude: ["understand", "money wasn't an issue", "genuinely help", "solve"]
    },
    cheatSheet: {
      threeToRemember: [
        "'Too expensive' is almost always a 'lack of perceived value' issue.",
        "Soft objections ('I'll think about it') hide true fears.",
        "Never lower your price without isolating the underlying blocker first."
      ],
      threeMistakesToAvoid: [
        "Panic discounting the moment someone hesitates.",
        "Accepting vague excuses without polite clarification.",
        "Taking ghosting personally instead of seeing it as unaddressed friction."
      ],
      threeScriptsToSave: [
        { title: "Soft Wall Penetrator", script: "Totally fair! Out of curiosity, what is the main detail you want to reflect on before deciding?" },
        { title: "Price vs Value Check", script: "If this guaranteed you got [RESULT], would [PRICE] still feel like an obstacle?" },
        { title: "Installment Bridge", script: "Would splitting this into [NUMBER] payments make getting started easier today?" }
      ]
    },
    actionChallenge: {
      title: "The Ghost Revival Challenge",
      task: "Review your last 3 ghosted conversations. Identify which of the 5 Friction Walls caused the stall, and send the Friction Wall Isolator script to 1 of those leads.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "There are only 5 reasons people don't buy: No Trust, No Need, No Money, No Urgency, No Faith in Self.",
      "Vague responses are polite shields—politely isolate the true issue.",
      "Price cuts devalue your offer if value hasn't been established.",
      "Address self-doubt with social proof and step-by-step support reassurance.",
      "Always maintain peer-to-peer composure when handling resistance."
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
    story: {
      title: "The Premature Pitch Disaster",
      character: "Emeka",
      niche: "Web Developer & Sales Funnel Specialist",
      problem: "Emeka reached out to e-commerce store owners on Twitter DMs. After saying 'Hi', his second message was a 300-word block detailing his package with a payment link.",
      tension: "98% of people ignored him or blocked him immediately. He felt DM selling was a scam that didn't work in Nigeria.",
      mistake: "He was jumping straight from Phase 1 (Opener) to Phase 4 (Presentation), skipping Discovery and Diagnosis entirely.",
      realization: "Nobody buys a solution from someone who hasn't even asked what is broken.",
      solution: "Emeka adopted the 5-Phase Framework: Opener -> Discovery -> Diagnosis -> Custom Presentation -> Close.",
      result: "Instead of being marked as spam, store owners engaged in 15-minute diagnostic chats, landing him 4 new ₦350k funnel clients in his first month."
    },
    salesPsychology: {
      headline: "The 5 Sequential Steps of Conversational Closing",
      points: [
        { concept: "1. Connection", explanation: "Establish rapport and permission to chat without raising immediate sales defenses." },
        { concept: "2. Discovery", explanation: "Ask diagnostic questions to uncover goals, current roadblocks, and past attempts." },
        { concept: "3. Diagnosis", explanation: "Mirror their pain back to them so they verbally agree that staying in State A is unacceptable." },
        { concept: "4. Presentation", explanation: "Custom-frame your offer as the precise bridge from State A to State B using 'So You Can'." },
        { concept: "5. Commit", explanation: "Execute a low-friction close with clear next steps or binary options." }
      ]
    },
    realDmConversations: [
      {
        title: "Navigating Phase 2 to Phase 3 Seamlessly",
        messages: [
          { sender: "SELLER", message: "Hey Sarah! Saw you recently launched your new digital product—congrats! How is traffic going so far?" },
          { sender: "CUSTOMER", message: "Thanks! Traffic is okay from IG, but almost nobody is buying on the landing page." },
          { sender: "SELLER", message: "Ah, I see. So you're getting visitors, but they're dropping off before checking out. Is that affecting your revenue goals this month?" },
          { sender: "CUSTOMER", message: "Yes! It's super frustrating because I spent 2 weeks building that page." },
          { sender: "SELLER", message: "I totally hear you. So if we could fix that page conversion so visitors actually buy, would you be open to taking a look at how we audit landing pages?" }
        ],
        keyInsight: "Notice how the seller smoothly transitioned through Connection -> Discovery -> Diagnosis -> Permission to Present without rushing."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Pitching vs Framework Progression",
        customerPrompt: "Hi, I saw your post about Facebook Ads.",
        badReply: "Awesome! Here is my portfolio link [LINK]. My retainer is $500/mo. Send payment here to start!",
        badExplanation: "Skipped Discovery and Diagnosis completely. High friction, zero rapport.",
        betterReply: "Hey there! Glad the post hit home. Are you currently running ads for your business, or looking to launch your first campaign?",
        betterExplanation: "Initiates Phase 2 Discovery to understand their current setup before pitching."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Moving to Presentation Phase",
        before: "Here is everything included in my course: Module 1, Module 2, Module 3... Buy here: [LINK]",
        after: "Based on what you just told me about struggling with [PROBLEM], the specific part of our system that will help you is [FEATURE], so you can [BENEFIT]. Would you like to see how that works?",
        strategicDifference: "The 'Before' is a generic link dump; the 'After' is a tailored diagnostic recommendation."
      }
    ],
    scripts: [
      {
        title: "Phase 1 Connection Opener",
        situation: "Starting a conversation with a warm or engaged lead.",
        whenToUse: "When someone likes, comments on, or views your profile/content.",
        scriptText: "Hey [NAME]! Thanks for engaging with my post on [TOPIC]. Out of curiosity, are you currently dealing with [PROBLEM] in your business right now?",
        customizationNotes: "Keep it casual and conversational.",
        placeholders: ["[NAME]", "[TOPIC]", "[PROBLEM]"]
      },
      {
        title: "Phase 3 Diagnostic Mirror Script",
        situation: "Summarizing the prospect's problem before presenting.",
        whenToUse: "Right before sharing offer details.",
        scriptText: "So if I heard you right, your main roadblock is [PAIN], and that's preventing you from reaching [GOAL]. Is that accurate?",
        customizationNotes: "Wait for their explicit 'Yes' before presenting your solution.",
        placeholders: ["[PAIN]", "[GOAL]"]
      }
    ],
    practiceScenario: {
      customerMessage: "Hi, I saw your DM automation service. How much is it?",
      customerContext: "Inquiry on Instagram DMs.",
      suggestedAnswers: {
        weak: "It's ₦40,000 per month!",
        strong: "Hey there! Thanks for reaching out. Our automation setups range depending on your chat volume. Are you looking to automate lead capture or sales follow-ups?"
      },
      keyKeywordsToInclude: ["Thanks for reaching out", "range", "lead capture", "sales follow-ups"]
    },
    cheatSheet: {
      threeToRemember: [
        "Never skip a phase in the 5-step framework.",
        "The person asking questions controls the conversation momentum.",
        "Seek permission before presenting your offer details."
      ],
      threeMistakesToAvoid: [
        "Pitching on message #1 or #2.",
        "Dumping 500-word feature descriptions into chat.",
        "Assuming you know their problem without asking."
      ],
      threeScriptsToSave: [
        { title: "Phase 1 Opener", script: "Hey [NAME]! Glad you reached out. Are you currently working on [GOAL]?" },
        { title: "Phase 3 Diagnostic Check", script: "So the main thing stopping you right now is [PAIN], correct?" },
        { title: "Phase 4 Permission Bridge", script: "If I showed you how we eliminate [PAIN], would you be open to taking a look?" }
      ]
    },
    actionChallenge: {
      title: "The 5-Phase Mapping Challenge",
      task: "Take your last active DM conversation and label each message with Phase 1, 2, 3, 4, or 5. Spot where you jumped ahead too fast.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Follow the 5 Phases: Connection -> Discovery -> Diagnosis -> Presentation -> Commit.",
      "Skipping phases triggers instant sales resistance.",
      "Use diagnostic summary questions to get agreement before pitching.",
      "Always gain permission before sharing offer links or pricing.",
      "Control the chat flow by consistently asking purposeful questions."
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
    story: {
      title: "The Overly Desperate Salesperson",
      character: "Fatima",
      niche: "WhatsApp Seller & E-commerce Vendor",
      problem: "Fatima used overly formal, robotic language: 'Dear Esteemed Sir/Madam, I humbly request you to patronize my store today for 100% genuine products!'",
      tension: "Leads felt awkward and suspicious. They viewed her as a desperate spammer or potential scammer.",
      mistake: "She placed herself in a 'beggar' position instead of a confident 'peer advisor' position.",
      realization: "High-paying clients want to buy from confident experts, not desperate pleaders.",
      solution: "Fatima switched to clean, peer-to-peer language: 'Hey [Name]! Thanks for checking out our page. Are you shopping for yourself or picking out a gift today?'",
      result: "Her response rate tripled, and customers treated her like a trusted boutique advisor."
    },
    salesPsychology: {
      headline: "The 3 Pillars of Instant DM Authority",
      points: [
        { concept: "Peer-to-Peer Positioning", explanation: "Talk as an equal partner consulting on a shared goal, never as a subordinate begging for a sale." },
        { concept: "Micro-Agreements", explanation: "Securing small 'Yes' responses builds momentum and subconscious psychological alignment." },
        { concept: "Social Validation Mirroring", explanation: "Referencing clients in similar situations proves you have successfully solved this exact problem before." },
        { concept: "Zero-Hype Tone", explanation: "Calm, objective descriptions build far more credibility than exclamation marks and ALL CAPS hype." }
      ]
    },
    realDmConversations: [
      {
        title: "Establishing Peer Authority in Chat",
        messages: [
          { sender: "CUSTOMER", message: "Hi, I saw your post. Do you really know how to fix Facebook ad bans?" },
          { sender: "SELLER", message: "Hey Alex! Yes, ad account restrictions are a huge pain right now—Meta's compliance bots have been strict all month. Are you dealing with a disabled page or restricted business manager?" },
          { sender: "CUSTOMER", message: "Restricted Business Manager. It happened 2 days ago out of nowhere." },
          { sender: "SELLER", message: "Got it. We just unblocked 3 client accounts with that exact restriction last week. Let's do a quick check to see if your account qualifies for appeal." }
        ],
        keyInsight: "The seller didn't boast or hype; they validated the customer's exact pain with industry expertise, instilling immediate trust."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Cold Greeting Style",
        customerPrompt: "Hi, I need help with my taxes.",
        badReply: "DEAR VALUED CLIENT! Welcome to our elite tax consulting agency! WE ARE THE #1 RATED FIRM IN AFRICA!!! How can we serve you today??",
        badExplanation: "Excessive hype and robotic uppercase text screams spam and low quality.",
        betterReply: "Hey there! Happy to help. Are you looking for personal tax filing or business tax optimization?",
        betterExplanation: "Calm, professional, and peer-focused."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Sharing Results",
        before: "I am the best coach in Nigeria! Look at my results!",
        after: "We worked with a client in your exact niche who was stuck at the same roadblock last month. Here is how we structured their fix...",
        strategicDifference: "Switches from self-aggrandizing bragging to relatable, proof-driven storytelling."
      }
    ],
    scripts: [
      {
        title: "Peer-to-Peer Authority Opener",
        situation: "Greettng new leads in DMs.",
        whenToUse: "First message to establish expert posture.",
        scriptText: "Hey [NAME]! Glad you reached out. I see you're in [INDUSTRY]. Are you looking to solve [PROBLEM] or upgrade your [GOAL] right now?",
        customizationNotes: "Mentions their specific industry to show instant relevance.",
        placeholders: ["[NAME]", "[INDUSTRY]", "[PROBLEM]", "[GOAL]"]
      },
      {
        title: "Micro-Agreement Hook",
        situation: "Securing initial alignment.",
        whenToUse: "Early in the conversation.",
        scriptText: "Makes total sense! Would it be helpful if I shared a quick 2-minute breakdown of how we solved this for a client in your exact situation?",
        customizationNotes: "Saves them time while getting a 'Yes' agreement.",
        placeholders: []
      }
    ],
    practiceScenario: {
      customerMessage: "Honestly, I'm scared of getting scammed online.",
      customerContext: "A cautious buyer on WhatsApp.",
      suggestedAnswers: {
        weak: "Trust me! I am not a scammer, I swear on my life!",
        strong: "I completely respect that! Online scams are way too common, so being cautious is smart. Would it help if I sent you a quick video showing behind the scenes of our registered company and real student reviews?"
      },
      keyKeywordsToInclude: ["completely respect that", "cautious is smart", "video behind the scenes", "real reviews"]
    },
    cheatSheet: {
      threeToRemember: [
        "Position yourself as a peer consultant, not a needy salesperson.",
        "Calm clarity builds more trust than loud marketing hype.",
        "Micro-agreements lead to major purchase decisions."
      ],
      threeMistakesToAvoid: [
        "Using robotic, formal greetings ('Dear Sir/Madam').",
        "Bragging about yourself instead of showcasing client proof.",
        "Getting defensive when leads express natural skepticism."
      ],
      threeScriptsToSave: [
        { title: "Peer Opener", script: "Hey [NAME]! Glad you connected. What's your top priority for [AREA] this week?" },
        { title: "Empathy Anchor", script: "I hear you—that exact issue causes so much wasted effort. Here is how we fix it." },
        { title: "Proof Bridge", script: "Would you like to see how [CLIENT] achieved [RESULT] using this exact framework?" }
      ]
    },
    actionChallenge: {
      title: "The Profile & Greeting Polish",
      task: "Audit your greeting scripts. Remove any needy or hype language ('Dear Sir', 'Best offer in town!'), and rewrite them in a calm peer-to-peer tone.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Trust rests on Relevance, Empathy, and Authority.",
      "Peer-to-peer posture commands respect and removes sales friction.",
      "Use micro-agreements to build conversation momentum.",
      "Validate buyer skepticism calmly with transparent proof.",
      "Text like a human advisor, not a marketing broadcast."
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
    story: {
      title: "The One-Word Answer Problem",
      character: "Seyi",
      niche: "Facebook Ads & Lead Gen Consultant",
      problem: "Seyi's DM questions got dry one-word answers: 'Are you running ads?' -> 'Yes.' 'Are you happy with results?' -> 'No.' Then the chat died.",
      tension: "He couldn't get leads to open up or share details needed to pitch a retainer.",
      mistake: "He was asking binary closed questions (questions answered with Yes or No).",
      realization: "Closed questions feel like an interrogation. Open diagnostic questions invite conversation.",
      solution: "Seyi switched to open-ended questions: 'What is currently your biggest bottleneck with ad conversion, and how is that affecting your sales targets?'",
      result: "Leads began sending 3-paragraph voice notes and detailed messages explaining their exact struggles."
    },
    salesPsychology: {
      headline: "The Science of Diagnostic Questioning",
      points: [
        { concept: "Closed vs Open Questions", explanation: "Closed questions trigger quick defensive binary replies; open questions encourage narrative self-reflection." },
        { concept: "Cost of Inaction (COI)", explanation: "Questions that illuminate what happens if the problem persists create natural urgency without high-pressure tactics." },
        { concept: "The Reflection Model", explanation: "Repeating a summary of their answer back to them proves deep active listening and builds immense trust." },
        { concept: "Self-Diagnosis", explanation: "When a prospect states their own problem in their own words, they sell themselves on needing a solution." }
      ]
    },
    realDmConversations: [
      {
        title: "Deepening Discovery with Open Questions",
        messages: [
          { sender: "SELLER", message: "What is currently your main strategy for getting new consulting clients?" },
          { sender: "CUSTOMER", message: "Mostly word of mouth and posting on LinkedIn occasionally." },
          { sender: "SELLER", message: "I see. And how predictable is that word-of-mouth flow for you month to month?" },
          { sender: "CUSTOMER", message: "Not predictable at all. Some months I get 3 clients, other months zero. It's super stressful." },
          { sender: "SELLER", message: "That stress is totally understandable. How long has that inconsistency been going on?" }
        ],
        keyInsight: "The seller asked layered open questions that helped the customer articulate their own frustration and need for predictability."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Question Formats",
        customerPrompt: "I want to grow my business.",
        badReply: "Do you need a marketing course?",
        badExplanation: "Binary question that invites a quick 'No' or hesitation.",
        betterReply: "Awesome! What is the biggest hurdle stopping you from growing right now?",
        betterExplanation: "Open question that prompts them to explain their exact roadblock."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Probing Pain Severity",
        before: "Is this problem bad?",
        after: "How is [PROBLEM] impacting your monthly revenue and daily workload right now?",
        strategicDifference: "Moves from a vague subjective query to a concrete impact analysis."
      }
    ],
    scripts: [
      {
        title: "Deep Impact Diagnostic Question",
        situation: "When a prospect mentions a challenge.",
        whenToUse: "Discovery Phase.",
        scriptText: "What is currently the biggest bottleneck in your [AREA], and how is that affecting your [GOAL/REVENUE]?",
        customizationNotes: "Customizes to their specific field.",
        placeholders: ["[AREA]", "[GOAL/REVENUE]"]
      },
      {
        title: "The Reflection Mirror Script",
        situation: "Validating their response.",
        whenToUse: "Right after they share a pain point.",
        scriptText: "So it sounds like [PAIN] is causing a lot of [FRUSTRATION/COST]... is that right?",
        customizationNotes: "Wait for them to confirm before proceeding.",
        placeholders: ["[PAIN]", "[FRUSTRATION/COST]"]
      }
    ],
    practiceScenario: {
      customerMessage: "Our sales are okay, but could be better.",
      customerContext: "A business owner being reserved about their numbers.",
      suggestedAnswers: {
        weak: "Do you want to buy our sales training to make them better?",
        strong: "Glad to hear things are moving! When you say 'could be better', what is the specific sales target you're aiming for that you haven't hit yet?"
      },
      keyKeywordsToInclude: ["Glad to hear", "specific sales target", "aiming for", "haven't hit yet"]
    },
    cheatSheet: {
      threeToRemember: [
        "Open-ended questions build rapport; binary questions kill momentum.",
        "Reflect their words back to them before offering solutions.",
        "Help the prospect self-diagnose their cost of inaction."
      ],
      threeMistakesToAvoid: [
        "Asking rapid-fire interrogation questions.",
        "Interrupting their explanation with a premature pitch.",
        "Asking closed Yes/No questions during discovery."
      ],
      threeScriptsToSave: [
        { title: "Open Discovery", script: "What is the single biggest challenge holding back your [GOAL] right now?" },
        { title: "Cost of Inaction", script: "If nothing changes with [PROBLEM] over the next 3 months, where will that leave your business?" },
        { title: "Reflection Bridge", script: "It sounds like [PAIN] is taking up way too much of your time... am I reading that right?" }
      ]
    },
    actionChallenge: {
      title: "The Question Rewrite Challenge",
      task: "Take 3 questions you commonly ask in customer chats and convert them from binary closed questions into open diagnostic questions.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Open questions encourage detailed, revealing answers.",
      "The Reflection Model builds deep empathy and trust.",
      "Self-diagnosis makes the prospect persuade themselves.",
      "Highlight the Cost of Inaction (COI) to build natural urgency.",
      "Listen actively before transitioning to solutions."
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
      "Prospects hide their true pain behind surface metrics. If you ask what their goal is, they might say 'I want to reach 10,000 followers.' That is not their core pain or desire.",
      "Ask 'Why is 10k followers important to you?' They might say 'To get more leads.' Ask again: 'If you don't get those leads, what happens to your business?' The answer changes to: 'If I don't get leads, I'll have to close my agency and get a regular desk job.'",
      "The fear of moving backward is the real emotional pain point. Connect your product directly to preventing that specific outcome."
    ],
    story: {
      title: "The Handbag & The Wedding",
      character: "Blessing",
      niche: "Instagram Fashion & Luxury Goods Vendor",
      problem: "Blessing's customers asked 'Is this designer handbag genuine leather?' Blessing replied with handbag materials, zippers, and strap lengths, but made few sales.",
      tension: "Competitors were selling similar bags at twice her price while she struggled to move inventory.",
      mistake: "She focused on surface product specifications instead of the emotional pain and status desire.",
      realization: "Her buyers weren't buying leather; they were buying social validation for high-society events.",
      solution: "Blessing started asking: 'Are you picking this out for daily work or a special event?' When a buyer said 'My ex-boyfriend's wedding next week', Blessing focused on status and elegance.",
      result: "By selling the emotional feeling of looking stunning and confident, she sold out her inventory in 5 days."
    },
    salesPsychology: {
      headline: "The '3 Whys' Deep-Dig Framework",
      points: [
        { concept: "Surface Request vs Core Desire", explanation: "Surface requests (followers, websites, leather) mask emotional outcomes (respect, security, status)." },
        { concept: "Fear of Regression", explanation: "Human psychology is twice as motivated by preventing loss or failure as by achieving potential gain." },
        { concept: "Emotional Anchoring", explanation: "Connecting your offer to their specific personal nightmare creates undeniable personal relevance." },
        { concept: "Relief Validation", explanation: "When a customer feels you understand their private struggle, buying feels like instant emotional relief." }
      ]
    },
    realDmConversations: [
      {
        title: "Using the '3 Whys' in Chat",
        messages: [
          { sender: "CUSTOMER", message: "I want a course to learn video editing." },
          { sender: "SELLER", message: "Awesome! What kind of videos are you looking to edit?" },
          { sender: "CUSTOMER", message: "Short TikTok and Reels videos for my brand." },
          { sender: "SELLER", message: "Got it! And why is producing those videos important for your brand right now?" },
          { sender: "CUSTOMER", message: "Because my competitors are going viral and stealing all our local clients. If I don't catch up, I might have to lay off my assistant." }
        ],
        keyInsight: "Uncovered the true root pain: fear of losing market share and having to lay off staff."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Focusing on Material vs Emotional Pain",
        customerPrompt: "I need a better website.",
        badReply: "Our websites feature HTML5, React JS, CSS grid, and 99.9% uptime!",
        badExplanation: "Boring technical specs that fail to touch emotional drivers.",
        betterReply: "Got it! What is your current website failing to do that is hurting your business right now?",
        betterExplanation: "Directly invites them to share their operational pain."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Pitching Fitness Coaching",
        before: "Get 4 workouts a week and a PDF meal guide.",
        after: "Eliminate the low energy holding you back at work, so you can show up confident without feeling exhausted every afternoon.",
        strategicDifference: "Connects fitness tasks directly to daily emotional and professional relief."
      }
    ],
    scripts: [
      {
        title: "The '3 Whys' Deep Dig Script",
        situation: "When a customer states a surface requirement.",
        whenToUse: "During Phase 2 Discovery.",
        scriptText: "Got it! And why is achieving [SURFACE GOAL] so critical for you right now?",
        customizationNotes: "Use gently to peel back layers.",
        placeholders: ["[SURFACE GOAL]"]
      },
      {
        title: "Pain-to-Consequence Bridge Script",
        situation: "Highlighting the cost of the problem.",
        whenToUse: "Before presenting the offer.",
        scriptText: "If [PROBLEM] isn't resolved soon, how will that affect your [BUSINESS/PERSONAL GOAL] over the next few months?",
        customizationNotes: "Helps them quantify the risk of waiting.",
        placeholders: ["[PROBLEM]", "[BUSINESS/PERSONAL GOAL]"]
      }
    ],
    practiceScenario: {
      customerMessage: "I just need a simple graphic flyer for my event.",
      customerContext: "A corporate event planner asking for design work.",
      suggestedAnswers: {
        weak: "Okay, flyers are ₦10,000. Send text details!",
        strong: "I can definitely help with that! Is this flyer for driving paid ticket sales or brand awareness, and what number of attendees are you aiming to hit?"
      },
      keyKeywordsToInclude: ["definitely help", "paid ticket sales", "number of attendees", "aiming to hit"]
    },
    cheatSheet: {
      threeToRemember: [
        "Surface requests hide root emotional drivers.",
        "Fear of loss is 2x more powerful than desire for gain.",
        "Find the real pain before presenting the solution."
      ],
      threeMistakesToAvoid: [
        "Accepting surface goals without asking 'Why?'.",
        "Selling technical specifications instead of emotional outcomes.",
        "Ignoring the personal consequences of their problem."
      ],
      threeScriptsToSave: [
        { title: "Root Cause Finder", script: "What is the main consequence if [PROBLEM] stays unfixed?" },
        { title: "Emotion Uncoverer", script: "Why is fixing [ISSUE] a priority for you today specifically?" },
        { title: "Pain Validation", script: "Dealing with [PAIN] must be super exhausting... let's get that fixed." }
      ]
    },
    actionChallenge: {
      title: "The Pain Mapping Challenge",
      task: "Take your top product or service. Write down 3 surface features and map each one to its deep emotional pain relief.",
      estimatedTime: "15 minutes"
    },
    keyTakeaways: [
      "Peel back surface metrics with the '3 Whys'.",
      "Connect your product directly to preventing their worst-case scenario.",
      "Emotional pain drives fast purchasing decisions.",
      "Frame your offer as emotional and financial relief.",
      "Validate their struggle to establish deep diagnostic rapport."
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
    story: {
      title: "The 500-Word Essay Mistake",
      character: "Victor",
      niche: "SaaS & WhatsApp Automation Provider",
      problem: "Whenever someone asked 'How does your software work?', Victor pasted a 500-word block of technical jargon detailing API endpoints and cloud servers.",
      tension: "Leads felt overwhelmed and replied 'Whoa, looks complicated. Let me study this later', then never bought.",
      mistake: "He dumped feature lists without connecting them to the buyer's personal pain.",
      realization: "Prospects don't care about the engine under the hood; they care about where the car can take them.",
      solution: "Victor adopted the 'So You Can' formula: 'We automate your WhatsApp replies (Feature), so you don't lose sales while sleeping (Pain), which means you make money 24/7 (Benefit).'",
      result: "His offer presentation conversion rate jumped from 8% to 42% overnight."
    },
    salesPsychology: {
      headline: "The 'So You Can' Offer Architecture",
      points: [
        { concept: "Custom Framing", explanation: "Only highlight the 2-3 aspects of your offer that directly solve the specific pain points they revealed in Discovery." },
        { concept: "The 'So You Can' Bridge", explanation: "Feature + Pain Relief + Emotional Outcome = Unassailable Perceived Value." },
        { concept: "Chunking Information", explanation: "Break offer details into short, scannable bullet points with white space for easy mobile reading." },
        { concept: "Low-Friction Alignment Check", explanation: "End your presentation with a soft check-in question rather than an immediate high-pressure payment demand." }
      ]
    },
    realDmConversations: [
      {
        title: "Presenting with the 'So You Can' Formula",
        messages: [
          { sender: "CUSTOMER", message: "Okay, how exactly does your DM closing program work?" },
          { sender: "SELLER", message: "Based on what you shared about losing leads to ghosting, here is how we structure it for you:\n\n1. The Script Vault — so you know exact responses to 'Too expensive' without panicking.\n2. Live Chat Audits — so we review your active DMs weekly and fix stalls in real-time.\n3. Re-engagement System — so you can reactivate old dead leads into fast revenue.\n\nDoes that sound like what you need right now?" },
          { sender: "CUSTOMER", message: "Wow, yes! Point #2 is exactly what I need. How do we get started?" }
        ],
        keyInsight: "Custom-framed the presentation around their specific pain points and ended with an alignment check."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Offer Presentation Style",
        customerPrompt: "What is included in your coaching?",
        badReply: "Includes 12 video modules, 40 PDFs, 5 templates, access to Facebook group, weekly Q&A calls, and bonus eBook!",
        badExplanation: "Sounds like a daunting mountain of homework rather than a streamlined solution.",
        betterReply: "We focus on 2 core things for you: fixing your opener so leads actually reply, and giving you copy-paste objection scripts so you close more sales. Sound like the right fit?",
        betterExplanation: "Streamlined, pain-focused, and inviting."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Presenting Website Design",
        before: "Includes 5 pages, SEO optimization, and SSL certificate.",
        after: "We build a streamlined 5-page setup optimized for fast loading, so visitors convert into paying leads without leaving your site.",
        strategicDifference: "Connects technical deliverables to revenue generation."
      }
    ],
    scripts: [
      {
        title: "The 'So You Can' Custom Presentation",
        situation: "Presenting your offer after Discovery.",
        whenToUse: "Phase 4 Presentation.",
        scriptText: "Based on what you told me about [PAIN], here is what we do for you: We handle [FEATURE], so you can [BENEFIT] without [FRICTION]. Does that sound like what you're looking for?",
        customizationNotes: "Personalize with their exact words from Discovery.",
        placeholders: ["[PAIN]", "[FEATURE]", "[BENEFIT]", "[FRICTION]"]
      },
      {
        title: "Low-Friction Alignment Check",
        situation: "Ending your pitch.",
        whenToUse: "Immediately after presenting the solution.",
        scriptText: "How does that approach feel to you based on what you're trying to achieve right now?",
        customizationNotes: "Gauges their reaction before bringing up price.",
        placeholders: []
      }
    ],
    practiceScenario: {
      customerMessage: "Can you tell me what I get in your ₦25,000 package?",
      customerContext: "A lead wanting a clear pitch breakdown.",
      suggestedAnswers: {
        weak: "You get 5 ebooks, 1 video, and 2 templates.",
        strong: "Absolutely! You get our core DM Framework + 20 Copy-and-Paste Objection Scripts, so you never get stuck when a buyer says 'Too expensive', allowing you to close sales confidently."
      },
      keyKeywordsToInclude: ["core DM Framework", "Copy-and-Paste", "never get stuck", "close sales confidently"]
    },
    cheatSheet: {
      threeToRemember: [
        "Use the 'So You Can' formula to link features to benefits.",
        "Chunk presentation details for easy mobile readability.",
        "End with an alignment check before discussing payment."
      ],
      threeMistakesToAvoid: [
        "Sending overwhelming 500-word text blocks.",
        "Listing dry deliverables without explaining their value.",
        "Demanding payment before verifying alignment."
      ],
      threeScriptsToSave: [
        { title: "So You Can Formula", script: "We do [FEATURE], so you can [BENEFIT] without [PAIN]." },
        { title: "Alignment Check", script: "Does that sound like the solution you've been looking for?" },
        { title: "Custom Tailor", script: "Since you mentioned [PROBLEM], we'll focus specifically on [MODULE]." }
      ]
    },
    actionChallenge: {
      title: "The 'So You Can' Rewrite",
      task: "Rewrite your main offer description using the 'So You Can' formula for your top 3 deliverables.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Custom-frame your offer based on Discovery answers.",
      "Use Feature -> 'So You Can' -> Benefit structure.",
      "Keep text scannable and mobile-friendly.",
      "Verify alignment with soft check questions.",
      "Focus on transformation, not homework."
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
    story: {
      title: "The Defensive Argument Trap",
      character: "Kemi",
      niche: "Skincare & Natural Beauty Brand Owner",
      problem: "When leads said 'Your face cream is too expensive for ₦18,000', Kemi argued back aggressively: 'It's imported organic ingredients! If you don't know quality, go buy cheap fake creams!'",
      tension: "Leads felt insulted, argued back, and blocked her account.",
      mistake: "She viewed objections as personal attacks and fought her customers.",
      realization: "Objections are buying signals wrapped in fear. Fighting a buyer destroys trust instantly.",
      solution: "Kemi adopted the ARC Model (Acknowledge -> Reframe -> Check): 'I completely hear you! ₦18k is an investment. But compared to spending ₦50k on laser treatments that burn skin, our organic formula restores natural glow safely. Would that feel worth it?'",
      result: "She converted 60% of price objection chats into loyal recurring buyers."
    },
    salesPsychology: {
      headline: "The ARC Objection Handling System",
      points: [
        { concept: "1. Acknowledge & Validate", explanation: "Side with the prospect first to dissolve their defensive fight-or-flight posture." },
        { concept: "2. Reframe Perspective", explanation: "Pivot the lens from short-term cost to long-term transformation or cost of inaction." },
        { concept: "3. Check Alignment", explanation: "Ask a confirmation question to ensure their pocket of fear has been neutralized." },
        { concept: "Objection as Interest", explanation: "Uninterested leads ghost quietly; leads who object are actively asking to be persuaded." }
      ]
    },
    realDmConversations: [
      {
        title: "Overcoming 'I Don't Have Money'",
        messages: [
          { sender: "CUSTOMER", message: "I really want this coaching, but ₦40,000 is too much for me right now." },
          { sender: "SELLER", message: "I completely understand, cash flow is key! Let me ask: if this coaching helps you land just ONE client at ₦100,000 next month, would the ₦40,000 investment pay for itself?" },
          { sender: "CUSTOMER", message: "Well yeah, if I land one client it pays for itself twice over." },
          { sender: "SELLER", message: "Exactly! And that's our main focus in week 1. Would starting with our 2-part split payment of ₦20,000 make it easier for you to join today?" }
        ],
        keyInsight: "Validated cash concern, reframed ROI, and offered a structural payment bridge."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Handling Competitor Price Comparison",
        customerPrompt: "Your competitor charges ₦10,000 and you want ₦30,000!",
        badReply: "Their product is trash and fake! You get what you pay for!",
        badExplanation: "Bashes competitor, looks unprofessional and defensive.",
        betterReply: "I know them! They offer a solid basic package. The main difference is we include live weekly implementation and a 1-on-1 review so you actually get the result without getting stuck. Is live support important to you?",
        betterExplanation: "Respectful, highlights key differentiator, checks alignment."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Handling 'I Need To Ask My Partner'",
        before: "Why do you need permission? Are you not the boss?",
        after: "I completely respect that! It's great to be aligned. What specific details will your partner want to see so I can send you a 1-page summary for them?",
        strategicDifference: "Switches from disrespecting their process to empowering them with sales ammunition."
      }
    ],
    scripts: [
      {
        title: "The ARC Objection Framework Script",
        situation: "When facing any objection.",
        whenToUse: "Immediately after an objection.",
        scriptText: "I completely hear you [NAME]! [OBJECTION] is a valid concern. But if you consider [REFRAME/BENEFIT], would that change how you look at this investment?",
        customizationNotes: "Acknowledge -> Reframe -> Check.",
        placeholders: ["[NAME]", "[OBJECTION]", "[REFRAME/BENEFIT]"]
      },
      {
        title: "Competitor Price Reframe",
        situation: "When compared to cheaper alternatives.",
        whenToUse: "When customer mentions cheaper options.",
        scriptText: "They offer a good basic option! The main difference is we handle [UNIQUE DIFFERENTIATOR], so you don't have to deal with [FRICTION]. Is that hands-on support important to you?",
        customizationNotes: "Emphasize your core unique advantage.",
        placeholders: ["[UNIQUE DIFFERENTIATOR]", "[FRICTION]"]
      }
    ],
    practiceScenario: {
      customerMessage: "I've been scammed online before, so I'm hesitant to pay upfront.",
      customerContext: "A cautious Nigerian buyer on WhatsApp.",
      suggestedAnswers: {
        weak: "I am not a scammer! Just pay or don't pay!",
        strong: "I completely understand your fear! The internet is full of bad actors. To give you peace of mind, here is our registered business name, student video testimonials, and we can do a 5-minute video call right now before you send a dime."
      },
      keyKeywordsToInclude: ["completely understand", "peace of mind", "registered business", "video call"]
    },
    cheatSheet: {
      threeToRemember: [
        "Objections are buying signals wrapped in fear.",
        "Never argue with a prospect—side with them first using ARC.",
        "Isolate the real concern beneath surface pushback."
      ],
      threeMistakesToAvoid: [
        "Getting defensive or attacking competitors.",
        "Slashing your price immediately without reframing value.",
        "Giving up the moment someone raises resistance."
      ],
      threeScriptsToSave: [
        { title: "ARC Universal Reframe", script: "I completely hear you! But if this guaranteed [RESULT], would [COST] still be the blocker?" },
        { title: "Partner Permission Script", script: "Totally respect that! What key questions will your partner ask so I can prepare a summary for you?" },
        { title: "Past Burn Healing Script", script: "I don't blame you for being cautious. Let me show you our verified proof before you decide." }
      ]
    },
    actionChallenge: {
      title: "The ARC Objection Drill",
      task: "Take your #1 most common objection and write a 3-step ARC script (Acknowledge, Reframe, Check) to handle it smoothly.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Use the ARC model: Acknowledge, Reframe, Check.",
      "Objections show active interest, not rejection.",
      "Side with the prospect to lower defensive shields.",
      "Reframe price against cost of inaction or ROI.",
      "Offer structural flexibility (split payments) when cash is tight."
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
    story: {
      title: "The Needy Check-In Annoyance",
      character: "David",
      niche: "B2B Freelance Copywriter",
      problem: "Whenever a prospect stopped replying for 24 hours, David sent: 'Hello??? Did you see my message?' 'Are you still interested?' 'Why are you ignoring me?'",
      tension: "Prospects found him needy and pushy, blocking his number.",
      mistake: "He assumed ghosting meant rejection, demanding attention like a desperate needy seller.",
      realization: "People ghost because life happens—notifications drop down the inbox, children cry, meetings start.",
      solution: "David stopped needy check-ins. Instead, he sent value drops: 'Hey Sarah! Just saw this industry update on email conversion and thought of your launch. Want me to send the 1-page summary?'",
      result: "His follow-up close rate skyrocketed, closing 12 ghosted leads in 3 weeks."
    },
    salesPsychology: {
      headline: "The Value-Drop Follow-Up System",
      points: [
        { concept: "Distraction vs Disinterest", explanation: "90% of ghosting is caused by daily life distraction, not active refusal." },
        { concept: "Value-Drop Asset", explanation: "Reopening a chat with a gift or relevant tip removes guilt and builds goodwill." },
        { concept: "Low-Friction Re-engagement", explanation: "Ask simple, easy questions that require minimal mental effort to answer." },
        { concept: "The Rule of 7 Touchpoints", explanation: "Consistent, respectful follow-ups build top-of-mind recall when the timing becomes right." }
      ]
    },
    realDmConversations: [
      {
        title: "Reopening a Ghosted Thread with Value",
        messages: [
          { sender: "CUSTOMER", message: "Looks good! Let me check my schedule and get back to you." },
          { sender: "NOTE", message: "(3 Days of silence pass)" },
          { sender: "SELLER", message: "Hey Sarah! No rush on the schedule at all. I just recorded a 60-second video breakdown showing how [CLIENT] solved that exact landing page drop-off issue you mentioned. Thought you'd love it—want me to drop the video here?" },
          { sender: "CUSTOMER", message: "Omg thank you so much David! I got bogged down in meetings this week. Yes please send it over, and let's book our call for Friday!" }
        ],
        keyInsight: "Reopened the conversation smoothly by offering value instead of demanding a buying decision."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Follow-Up Messaging Style",
        customerPrompt: "Ghosted for 48 hours after seeing price.",
        badReply: "Hello? Why aren't you replying me? Are you buying or not?",
        badExplanation: "Needy, aggressive, and guilt-inducing.",
        betterReply: "Hey [NAME]! Just checking in. I know messenger notifications get buried fast! Were you still looking to get [GOAL] setup this month?",
        betterExplanation: "Polite, empathetic, gives them an easy way back into the dialogue."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Following Up After Link Sent",
        before: "Did you click the link?",
        after: "Hey [NAME]! When you look over the page, check out section #2—it shows the exact framework we'll use for your campaign. Let me know if any questions pop up!",
        strategicDifference: "Guides their attention to a high-value section instead of nagging."
      }
    ],
    scripts: [
      {
        title: "24-Hour Gentle Recheck",
        situation: "Following up 1 day after conversation stales.",
        whenToUse: "24 hours after last message.",
        scriptText: "Hey [NAME]! Hope your week is off to a great start. I know notifications get buried super fast here—did you have a chance to look over the strategy we mapped out yesterday?",
        customizationNotes: "Polite and pressure-free.",
        placeholders: ["[NAME]"]
      },
      {
        title: "Value-Drop Follow-Up Script",
        situation: "Following up 3-4 days after silence.",
        whenToUse: "Day 3 or Day 4 of ghosting.",
        scriptText: "Hey [NAME]! I just put together a quick breakdown on [RELEVANT TOPIC]. Remembering that you mentioned struggling with [PAIN], I thought you'd find this super useful. Want me to send it over?",
        customizationNotes: "Provides value instead of asking for money.",
        placeholders: ["[NAME]", "[RELEVANT TOPIC]", "[PAIN]"]
      }
    ],
    practiceScenario: {
      customerMessage: "No response for 4 days after asking for payment account details.",
      customerContext: "A lead who was ready to pay but went silent.",
      suggestedAnswers: {
        weak: "Hello?? Did you send the money yet? I'm waiting.",
        strong: "Hey [NAME]! Just making sure my account details went through properly and didn't get lost in chat. Let me know if you need any help with the transfer!"
      },
      keyKeywordsToInclude: ["making sure", "went through properly", "lost in chat", "help with transfer"]
    },
    cheatSheet: {
      threeToRemember: [
        "80% of sales require 5 to 12 follow-up touchpoints.",
        "Ghosting is distraction, not personal rejection.",
        "Lead with value drops instead of needy check-ins."
      ],
      threeMistakesToAvoid: [
        "Sending needy or guilt-inducing messages ('Why are you ignoring me?').",
        "Giving up after only 1 unanswered message.",
        "Failing to set a follow-up reminder schedule."
      ],
      threeScriptsToSave: [
        { title: "24h Soft Recheck", script: "Hey [NAME]! Notifications get buried fast—did you see our last note?" },
        { title: "Value Drop Gift", script: "Hey [NAME]! Saw this tip on [TOPIC] and thought of your business." },
        { title: "Goal Re-anchor", script: "Hey [NAME]! Are you still looking to achieve [GOAL] this month?" }
      ]
    },
    actionChallenge: {
      title: "The 3-Lead Value Drop Challenge",
      task: "Identify 3 prospects who ghosted you in the last 7 days. Send each of them a high-value drop script without asking for money.",
      estimatedTime: "15 minutes"
    },
    keyTakeaways: [
      "Follow up consistently—most sales happen after multiple touchpoints.",
      "Replace needy check-ins with helpful value drops.",
      "Give prospects an easy, guilt-free exit or re-entry.",
      "Keep messaging low friction and empathetic.",
      "Maintain a structured daily follow-up routine."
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
    story: {
      title: "The Freeze at the Finish Line",
      character: "Grace",
      niche: "Online IELTS & Exam Prep Tutor",
      problem: "Grace spent 20 minutes helping leads in chat, answering every question perfectly. But when it was time to close, she got nervous and said: 'So yeah... just let me know whenever you want to pay I guess...'",
      tension: "Leads said 'Okay thanks' and left without paying.",
      mistake: "She suffered from 'Closing Freeze', handing full control away at the finish line out of fear of looking pushy.",
      realization: "When a buyer is ready, they WANT clear, confident direction on how to pay and get started.",
      solution: "Grace switched to Binary Choice Closing: 'We have 2 kickoff slots open for new students: Tuesday at 10 AM or Thursday at 3 PM. Which time fits your schedule better?'",
      result: "Her student enrollment rate doubled immediately."
    },
    salesPsychology: {
      headline: "The Psychology of Confident Binary Closing",
      points: [
        { concept: "Binary Choice Closing", explanation: "Asking 'Option A or Option B?' focuses the brain on selecting a start time rather than whether to buy." },
        { concept: "Instructional Clarity", explanation: "Explaining step 1, step 2, step 3 removes final administrative anxiety before payment." },
        { concept: "Assumptive Posture", explanation: "Framing the next step as a natural, helpful progression signals deep confidence in your service." },
        { concept: "Scarcity & Schedule Anchoring", explanation: "Offering specific onboarding windows creates natural operational urgency." }
      ]
    },
    realDmConversations: [
      {
        title: "Executing a Clean Binary Close",
        messages: [
          { sender: "CUSTOMER", message: "This sounds exactly like what I need to fix my lead flow." },
          { sender: "SELLER", message: "Awesome! We're excited to get this launched for you. We can set up your strategy kickoff call for either tomorrow at 2 PM or Thursday at 11 AM. Which of those works best for your schedule?" },
          { sender: "CUSTOMER", message: "Tomorrow at 2 PM works great!" },
          { sender: "SELLER", message: "Perfect! I've reserved tomorrow at 2 PM for you. Here is the secure enrollment link: [LINK]. Once completed, send a quick screenshot here and I'll drop your calendar invite!" }
        ],
        keyInsight: "Used binary choice to secure time commitment, then provided clear, simple steps to finalize payment."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Closing Transition",
        customerPrompt: "Looks good to me.",
        badReply: "Great! Let me know when you are ready to send money.",
        badExplanation: "Passive, uncertain, leaves the buyer dangling without direction.",
        betterReply: "Awesome! Should we set up your onboarding access for today or tomorrow morning?",
        betterExplanation: "Direct, confident binary choice close."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Sending Payment Links",
        before: "Pay here: [LINK]",
        after: "Here is the secure checkout link: [LINK]. Once you fill in your details, you'll receive instant portal login credentials in your email. Let me know as soon as you submit so I can confirm your access!",
        strategicDifference: "Provides clear expectations, eliminating purchase anxiety."
      }
    ],
    scripts: [
      {
        title: "Binary Choice Closing Script",
        situation: "Securing final commitment.",
        whenToUse: "Phase 5 Commit.",
        scriptText: "Awesome [NAME]! We can set up your onboarding kickoff for either [TIME A] or [TIME B]. Which of those works better for your schedule?",
        customizationNotes: "Offer two concrete times.",
        placeholders: ["[NAME]", "[TIME A]", "[TIME B]"]
      },
      {
        title: "Step-by-Step Payment Instruction Script",
        situation: "Sending payment details.",
        whenToUse: "When customer agrees to proceed.",
        scriptText: "Here is the secure enrollment link: [LINK]. Step 1: Click the link and enter your details. Step 2: Once completed, pop back here and let me know so I can verify your account immediately!",
        customizationNotes: "Keeps instructions crystal clear.",
        placeholders: ["[LINK]"]
      }
    ],
    practiceScenario: {
      customerMessage: "Okay, I think I'm ready to move forward with this.",
      customerContext: "A lead ready to buy.",
      suggestedAnswers: {
        weak: "Okay cool, whenever you are ready just let me know!",
        strong: "Fantastic! I'm thrilled to work with you. Would you prefer to pay via bank transfer or card payment so I can send the right checkout link?"
      },
      keyKeywordsToInclude: ["Fantastic", "thrilled to work", "prefer bank transfer or card", "right checkout link"]
    },
    cheatSheet: {
      threeToRemember: [
        "Provide clear binary choices (Option A or Option B).",
        "Guide payment steps clearly to eliminate final friction.",
        "Confident closing reflects confidence in your product."
      ],
      threeMistakesToAvoid: [
        "Asking passive questions ('Let me know when you want to buy').",
        "Dumping payment links with zero instructions.",
        "Freezing at the finish line out of fear of looking pushy."
      ],
      threeScriptsToSave: [
        { title: "Binary Close", script: "Would [TIME A] or [TIME B] work better for your kickoff?" },
        { title: "Payment Steps", script: "Here is the link: [LINK]. Let me know once done so I can confirm your portal access!" },
        { title: "Method Choice", script: "Would you prefer paying via card or direct bank transfer today?" }
      ]
    },
    actionChallenge: {
      title: "The Binary Close Practice",
      task: "Rewrite your closing message using a binary choice structure (Time A vs Time B, or Payment Method A vs B).",
      estimatedTime: "5 minutes"
    },
    keyTakeaways: [
      "Closing is the logical conclusion of diagnostic selling.",
      "Use Binary Choice closes to simplify decisions.",
      "Provide step-by-step payment instructions.",
      "Stay confident—buyers want expert guidance.",
      "Confirm receipt immediately to start onboarding smoothly."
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
    story: {
      title: "The ₦4.2 Million Inbox Goldmine",
      character: "Ibrahim",
      niche: "Solar Panel & Inverter Installer in Abuja",
      problem: "Ibrahim had over 200 dead WhatsApp chats from leads who inquired 3-6 months ago but never bought.",
      tension: "He was running low on cash and thought he needed to spend ₦200,000 on new Facebook Ads.",
      mistake: "He assumed old ghosted leads were permanently dead and useless.",
      realization: "People's cash flow, power situation, and priorities change over 90 days. A 'No' 3 months ago is not a 'No' today.",
      solution: "Ibrahim sent a 9-Word DM to all 200 old contacts: 'Hey [Name], are you still looking to install solar for your home before rainy season grid collapses?'",
      result: "42 people replied 'Yes', and he closed 7 solar installations worth ₦4.2 Million in one weekend without spending a single Naira on ads!"
    },
    salesPsychology: {
      headline: "The 9-Word DM Re-activation Mechanics",
      points: [
        { concept: "Zero-Guilt Reopening", explanation: "Avoid asking 'Why didn't you buy?'—ask if the core goal is still active." },
        { concept: "Low Friction Yes/No", explanation: "Short 9-word questions require 2 seconds to read and reply on mobile." },
        { concept: "Circumstance Shift", explanation: "30-90 days pass; budgets refresh, urgency increases, competitors fail." },
        { concept: "Re-activating Warm Intent", explanation: "Re-engaging warm dead leads is 10x cheaper and faster than acquiring cold traffic." }
      ]
    },
    realDmConversations: [
      {
        title: "Reopening a 60-Day-Old Dead Thread",
        messages: [
          { sender: "SELLER", message: "Hey Mark! Are you still looking to scale your DM conversion rate this quarter?" },
          { sender: "CUSTOMER", message: "Hey Ibrahim! Wow, good timing. Yes actually, we just hired 2 new chat reps and really need a training system." },
          { sender: "SELLER", message: "That's awesome timing! Let's jump on a quick 10-minute catch-up to see if our system fits your new reps." }
        ],
        keyInsight: "A simple 9-word question instantly re-activated a high-ticket business lead without sales pressure."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Reopening Old Leads",
        customerPrompt: "Ghosted 60 days ago.",
        badReply: "Long 400-word message apologizing for not messaging, giving discounts, and begging them to check your new website.",
        badExplanation: "Overwhelming, awkward, and smells like desperation.",
        betterReply: "Hey [NAME]! Are you still looking to solve [PROBLEM] this month?",
        betterExplanation: "Short, direct, zero friction."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Re-engaging Old E-commerce Leads",
        before: "Hello dear, we have new stock, please buy!",
        after: "Hey [NAME]! Are you still looking for a genuine leather luxury bag for your events?",
        strategicDifference: "Re-anchors to their specific personal desire."
      }
    ],
    scripts: [
      {
        title: "The 9-Word DM Re-engagement Script",
        situation: "Reopening leads ghosted for 30+ days.",
        whenToUse: "Dead lead reactivation campaigns.",
        scriptText: "Hey [NAME]! Are you still looking to [SOLVE PAIN / REACH GOAL] this quarter?",
        customizationNotes: "Must be under 12 words total.",
        placeholders: ["[NAME]", "[SOLVE PAIN / REACH GOAL]"]
      },
      {
        title: "New Update Re-activation Script",
        situation: "Re-engaging past leads with a new feature or asset.",
        whenToUse: "When launching a new offer tier or case study.",
        scriptText: "Hey [NAME]! We just updated our [OFFER] with [NEW FEATURE/RESULT]. Remembering you mentioned [PAIN], thought you'd want to see this. Want me to send the 1-page breakdown?",
        customizationNotes: "Leverages news/updates to reopen conversation.",
        placeholders: ["[NAME]", "[OFFER]", "[NEW FEATURE/RESULT]", "[PAIN]"]
      }
    ],
    practiceScenario: {
      customerMessage: "A prospect ghosted you 45 days ago after asking about your website design service.",
      customerContext: "Dead lead reactivation.",
      suggestedAnswers: {
        weak: "Hi, remember me? You didn't buy my website design package last month. Are you ready now?",
        strong: "Hey [NAME]! Are you still looking to revamp your business website this quarter?"
      },
      keyKeywordsToInclude: ["Are you still looking", "revamp your business website", "this quarter"]
    },
    cheatSheet: {
      threeToRemember: [
        "Dead leads are a goldmine of pre-educated prospects.",
        "Circumstances change over 30-90 days.",
        "Keep re-activation messages under 12 words."
      ],
      threeMistakesToAvoid: [
        "Writing long apologetic essays to old leads.",
        "Assuming a past 'No' is a permanent rejection.",
        "Guilt-tripping leads for past ghosting."
      ],
      threeScriptsToSave: [
        { title: "9-Word DM", script: "Hey [NAME]! Are you still looking to [GOAL]?" },
        { title: "New Result Drop", script: "Hey [NAME]! Just helped a client solve [PAIN]—thought of you!" },
        { title: "Quarterly Check", script: "Hey [NAME]! Did you end up launching [PROJECT]?" }
      ]
    },
    actionChallenge: {
      title: "The 9-Word Lead Revival Sprint",
      task: "Send the 9-Word DM script to 5 dead leads from your inbox who stopped replying over 30 days ago.",
      estimatedTime: "10 minutes"
    },
    keyTakeaways: [
      "Reactivate dead leads before spending on new ads.",
      "Use short 9-word questions for maximum response.",
      "Focus on active goals, not past ghosting reasons.",
      "Treat old leads with fresh peer-to-peer enthusiasm.",
      "Re-engagement yields fast, zero-cost sales."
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
    story: {
      title: "The Metrics Breakthrough",
      character: "Anita",
      niche: "E-commerce & Brand Consultant",
      problem: "Anita was working 12 hours a day handling 500 DMs a month, but closing only 10 sales (2% conversion rate). She was exhausted and burning out.",
      tension: "She thought she needed more traffic and leads, but couldn't handle more volume.",
      mistake: "She wasn't tracking where leads were dropping off in her chat flow.",
      realization: "When she audited her transcripts, she discovered 80% of leads dropped off at Phase 4 (Offer Presentation) because she was link-dumping instead of custom-framing.",
      solution: "Anita fixed her Phase 4 offer presentation using 'So You Can' and added structured follow-ups. Her close rate jumped from 2% to 22%.",
      result: "With the SAME lead volume, her revenue jumped 10x while cutting her chat hours in half!"
    },
    salesPsychology: {
      headline: "The Pipeline Conversion Math",
      points: [
        { concept: "Funnel Bottleneck Isolation", explanation: "Fixing a single drop-off point in your conversation flow yields exponential revenue gains." },
        { concept: "Transcript Auditing", explanation: "Weekly review of winning vs losing chats builds elite conversion mastery." },
        { concept: "Swipe File Systemization", explanation: "Saving high-converting response frameworks ensures consistent execution every day." },
        { concept: "Qualification Rigor", explanation: "Filtering out unqualified leads early saves hours for high-intent prospects." }
      ]
    },
    realDmConversations: [
      {
        title: "Auditing a Stalled Chat Flow",
        messages: [
          { sender: "NOTE", message: "Audit Insight: Lead dropped off after price quote." },
          { sender: "SELLER", message: "(Original Message) The price is ₦100k. Link is here." },
          { sender: "NOTE", message: "(Correction Applied) Reframed price using ROI + Split Payment option." },
          { sender: "SELLER", message: "(Corrected Message) It's ₦100k, which includes 1-on-1 implementation so you recover that investment on your next deal. Would a 2-part split payment make cash flow smoother today?" },
          { sender: "CUSTOMER", message: "Yes! 2-part split payment works great for me." }
        ],
        keyInsight: "By auditing drop-off points, the seller turned a losing script into a high-converting template."
      }
    ],
    badVsBetterExamples: [
      {
        title: "Conversation Audit Practice",
        customerPrompt: "Analyzing low close rates.",
        badReply: "Blaming lead quality: 'All my leads are broke and nobody wants to buy!'",
        badExplanation: "Fails to take ownership of conversation control and framing.",
        betterReply: "Auditing metrics: 'My opener response rate is 60%, but my pitch-to-close rate is 10%. I need to improve my objection reframing.'",
        betterExplanation: "Data-driven, actionable optimization."
      }
    ],
    beforeVsAfter: [
      {
        scenario: "Chat Management System",
        before: "Wing it every chat with random replies.",
        after: "Use a proven Swipe File + weekly conversion metric tracking.",
        strategicDifference: "Transitions from amateur guessing to predictable business scaling."
      }
    ],
    scripts: [
      {
        title: "Conversation Audit System Script",
        situation: "Weekly review of chat performance.",
        whenToUse: "Every Sunday metric review.",
        scriptText: "Metric Check: 1. Total Chats Started: [X] | 2. Responses: [Y]% | 3. Pitches Made: [Z] | 4. Closed Sales: [C]% | Primary Drop-off Stage: [STAGE]",
        customizationNotes: "Track weekly to spot exact areas for improvement.",
        placeholders: ["[X]", "[Y]", "[Z]", "[C]", "[STAGE]"]
      },
      {
        title: "Swipe File Systemization Script",
        situation: "Saving a high-converting response.",
        whenToUse: "Whenever a message secures a sale or overcomes a tough objection.",
        scriptText: "SWIPE TEMPLATE - [OBJECTION/SITUATION]: Save exact wording used: '[EXACT RESPONSE]'. Re-use for future similar leads.",
        customizationNotes: "Build your personal closing playbook.",
        placeholders: ["[OBJECTION/SITUATION]", "[EXACT RESPONSE]"]
      }
    ],
    practiceScenario: {
      customerMessage: "You notice 70% of your leads stop replying when you send your checkout link.",
      customerContext: "Conversion bottleneck analysis.",
      suggestedAnswers: {
        weak: "I need to run more ads to get more leads!",
        strong: "The bottleneck is at Phase 4 Presentation/Close. I need to explain the checkout steps clearly, confirm alignment first, and add a binary choice close before sending the link."
      },
      keyKeywordsToInclude: ["bottleneck", "explain checkout steps", "confirm alignment", "binary choice close"]
    },
    cheatSheet: {
      threeToRemember: [
        "Track metrics at every stage of your DM conversation pipeline.",
        "Fixing conversion bottlenecks doubles revenue without needing more traffic.",
        "Build a personal Swipe File of your highest-converting messages."
      ],
      threeMistakesToAvoid: [
        "Blaming 'broke leads' instead of auditing your conversation framing.",
        "Winging every chat without saved frameworks.",
        "Ignoring weekly chat drop-off data."
      ],
      threeScriptsToSave: [
        { title: "Weekly Metric Log", script: "Track Opener %, Pitch %, Close % weekly." },
        { title: "Swipe File Vault", script: "Save exact winning responses to common objections." },
        { title: "Bottleneck Fix", script: "Identify the stage where leads stall and apply targeted framework." }
      ]
    },
    actionChallenge: {
      title: "The Weekly Transcript Audit",
      task: "Audit your last 10 closed or lost DMs. Calculate your Close Rate % and identify the #1 stage where most leads drop off.",
      estimatedTime: "15 minutes"
    },
    keyTakeaways: [
      "Measure Opener, Response, Pitch, and Close rates.",
      "Isolate and fix specific conversion bottlenecks.",
      "Maintain a personal Swipe File of winning responses.",
      "Qualify leads early to save time for high-intent buyers.",
      "Consistent tracking creates predictable sales scaling."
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
