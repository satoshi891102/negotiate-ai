export interface Choice {
  text: string;
  scores: {
    assertiveness: number;
    research: number;
    patience: number;
    creativity: number;
    emotionalIntelligence: number;
  };
  savings: number; // dollar amount saved by this choice
  nextNodeId: string;
}

export interface DialogNode {
  id: string;
  opponentMessage: string;
  choices: Choice[];
  isEnd?: boolean;
  endMessage?: string;
}

export interface Scenario {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
  difficulty: 1 | 2 | 3;
  estimatedMinutes: number;
  context: string;
  opponentName: string;
  opponentRole: string;
  yourRole: string;
  startingAsk: string;
  targetOutcome: string;
  averageSavings: number;
  maxSavings: number;
  nodes: DialogNode[];
  haggleLink?: boolean;
}

const salaryScenario: Scenario = {
  id: "salary",
  title: "Salary Negotiation",
  subtitle: "Job offer at $85K. Market rate is $95K.",
  icon: "💼",
  difficulty: 2,
  estimatedMinutes: 5,
  context: "You just received a job offer for a Senior Developer role at $85,000. Your research shows the market rate is $92-98K. You have another soft offer at $90K.",
  opponentName: "Sarah Chen",
  opponentRole: "Hiring Manager",
  yourRole: "Job Candidate",
  startingAsk: "$85,000",
  targetOutcome: "$95,000+",
  averageSavings: 5000,
  maxSavings: 13000,
  nodes: [
    {
      id: "start",
      opponentMessage: "We're excited to offer you the Senior Developer position at $85,000 per year with standard benefits. We think it's a very competitive package. When can you start?",
      choices: [
        {
          text: "Thank you so much! I'm really excited about this role. I'd like to discuss the compensation — my research shows similar roles in this market pay $92-98K. Could we explore a salary closer to $95,000?",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "research-counter"
        },
        {
          text: "I appreciate the offer, but I need $100,000 to make this work. That's my bottom line.",
          scores: { assertiveness: 3, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "aggressive-counter"
        },
        {
          text: "Thanks for the offer! I do have another opportunity at $90K. I'd love to join your team — could you match or beat that?",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "competing-offer"
        },
        {
          text: "That sounds great! I accept!",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "accept-low"
        }
      ]
    },
    {
      id: "research-counter",
      opponentMessage: "I appreciate you doing your homework. You're right that the market has shifted. We do have some flexibility — I could potentially go up to $89,000. That's a meaningful bump from our initial offer.",
      choices: [
        {
          text: "I appreciate the movement. Given my 6 years of experience with your exact tech stack and the market data showing $92-98K, I think $93,000 would be fair for both sides. I'm also happy to discuss performance reviews at 6 months.",
          scores: { assertiveness: 2, research: 3, patience: 3, creativity: 2, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "negotiate-93"
        },
        {
          text: "I was hoping for something closer to $95K. The data really supports it.",
          scores: { assertiveness: 2, research: 2, patience: 1, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "push-95"
        },
        {
          text: "$89K works. But could we talk about additional PTO or a signing bonus to bridge the gap?",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "creative-package"
        }
      ]
    },
    {
      id: "aggressive-counter",
      opponentMessage: "Wow, that's quite a jump from our offer. I understand wanting to maximize, but $100K is really outside our approved range for this level. I'd hate to see this fall apart. Can you help me understand what's driving that number?",
      choices: [
        {
          text: "You're right, let me recalibrate. Market data shows $92-98K for this role. Given my experience, $95K feels like the right number. I'm flexible on start date or other terms.",
          scores: { assertiveness: 2, research: 2, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "recover-95"
        },
        {
          text: "The market rate is $100K minimum. Take it or leave it.",
          scores: { assertiveness: 3, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "end-walkaway"
        },
        {
          text: "I understand your constraints. What IS the maximum you can offer? Let's work from there.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "ask-max"
        }
      ]
    },
    {
      id: "competing-offer",
      opponentMessage: "Thanks for being transparent. We definitely don't want to lose you. I can likely get approval for $91,000 — that beats the other offer and reflects how much we want you on the team.",
      choices: [
        {
          text: "That's a strong move and I appreciate it. If we can get to $93K, I'll sign today and cancel the other conversation entirely. You'll have my full commitment.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 2, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "close-93"
        },
        {
          text: "$91K is better. Let me think about it and compare both offers carefully.",
          scores: { assertiveness: 1, research: 0, patience: 3, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "delay-decision"
        }
      ]
    },
    {
      id: "accept-low",
      opponentMessage: "Wonderful! We'll send over the paperwork. Welcome to the team!",
      choices: [],
      isEnd: true,
      endMessage: "You accepted $85,000 without negotiating. Most hiring managers expect candidates to negotiate — you left money on the table."
    },
    {
      id: "negotiate-93",
      opponentMessage: "You make a compelling case. Let me be honest — I need to get approval above $90K. I think I can get $91,500 approved today. With a performance review at 6 months and potential bump to $95K+, that's a strong total package.",
      choices: [
        {
          text: "I really appreciate you working with me on this. $91,500 base with a documented 6-month review for a bump to $95K — if you can put that review commitment in writing, we have a deal.",
          scores: { assertiveness: 2, research: 1, patience: 3, creativity: 3, emotionalIntelligence: 3 },
          savings: 6500,
          nextNodeId: "end-great"
        },
        {
          text: "Let's split the difference — $93,000 flat, no conditions. Clean and simple.",
          scores: { assertiveness: 3, research: 1, patience: 1, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-split"
        }
      ]
    },
    {
      id: "push-95",
      opponentMessage: "I hear you, but $95K would need VP approval and honestly that's a tough sell for someone new. I can do $90,000 and that's firm. It's still a 6% bump from our initial offer.",
      choices: [
        {
          text: "I understand the constraints. $90K base works if we can add a $3,000 signing bonus and revisit salary at the 6-month mark.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 5000,
          nextNodeId: "end-good-creative"
        },
        {
          text: "$90K it is. I'm excited to join the team.",
          scores: { assertiveness: 0, research: 0, patience: 1, creativity: 0, emotionalIntelligence: 2 },
          savings: 5000,
          nextNodeId: "end-ok"
        }
      ]
    },
    {
      id: "creative-package",
      opponentMessage: "Now that's creative thinking! I can definitely work with that. $89K base, and I can offer either 5 extra PTO days or a $4,000 signing bonus. Which would you prefer?",
      choices: [
        {
          text: "The $4,000 signing bonus plus $89K base — that's essentially $93K first year. And let's document a salary review at 6 months. Deal.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 4000,
          nextNodeId: "end-creative-win"
        },
        {
          text: "5 extra PTO days is amazing. With $89K and that PTO, I'm in.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 2, emotionalIntelligence: 2 },
          savings: 4000,
          nextNodeId: "end-pto-win"
        }
      ]
    },
    {
      id: "recover-95",
      opponentMessage: "Thank you for being reasonable. I can see you've done your research. I think we can meet at $92,000 — that's within market range and reflects your experience. Can we shake on that?",
      choices: [
        {
          text: "Split the difference at $93,500 and you've got yourself a new team member today.",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 1, emotionalIntelligence: 2 },
          savings: 8500,
          nextNodeId: "end-strong-recovery"
        },
        {
          text: "$92,000 with a 6-month review — done. I'm excited to start.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 7000,
          nextNodeId: "end-good-recovery"
        }
      ]
    },
    {
      id: "ask-max",
      opponentMessage: "I appreciate the direct approach. The absolute max I can approve without going to the VP is $90,000. Anything above that is a different conversation and takes time.",
      choices: [
        {
          text: "$90K works for the base. Can we add a signing bonus or extra PTO to sweeten things? And I'd love a documented performance review at 6 months.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 5000,
          nextNodeId: "end-good-creative"
        },
        {
          text: "$90K is fair. Let's do it.",
          scores: { assertiveness: 1, research: 0, patience: 1, creativity: 0, emotionalIntelligence: 2 },
          savings: 5000,
          nextNodeId: "end-ok"
        }
      ]
    },
    {
      id: "close-93",
      opponentMessage: "You drive a hard bargain, but I like your energy. $93,000 it is — I'll push it through. Welcome aboard. We're lucky to have you.",
      choices: [],
      isEnd: true,
      endMessage: "Excellent! You negotiated from $85K to $93K — an $8,000 increase. Your combination of competing offers and urgency to close worked perfectly."
    },
    {
      id: "delay-decision",
      opponentMessage: "Of course, take your time. Just know that budget approvals can shift, so I'd love an answer by end of week.",
      choices: [
        {
          text: "Actually, I've thought about it — $91K is solid and I love the team. Let's do this.",
          scores: { assertiveness: 0, research: 0, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 6000,
          nextNodeId: "end-decent"
        }
      ]
    },
    {
      id: "end-walkaway",
      opponentMessage: "I'm sorry to hear that. I wish you the best in your search. If things change, don't hesitate to reach out.",
      choices: [],
      isEnd: true,
      endMessage: "The negotiation ended without a deal. Being too aggressive without data to back it up can kill opportunities. Assertiveness needs to be paired with research and emotional intelligence."
    },
    {
      id: "end-great",
      opponentMessage: "Deal! I'll have HR draft the offer letter with the $91,500 base and documented 6-month review. This is going to be great. Welcome to the team!",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding negotiation! You secured $91,500 (+$6,500) with a written path to $95K+. Your patience and creative problem-solving turned a $85K offer into a $95K+ trajectory."
    },
    {
      id: "end-split",
      opponentMessage: "Let me make a call... OK, $92,000 is the best I can do. Final offer. We really want you here.",
      choices: [],
      isEnd: true,
      endMessage: "Strong result! You negotiated from $85K to $92K — a $7,000 increase. Splitting the difference is a classic tactic that works when you've built goodwill."
    },
    {
      id: "end-good-creative",
      opponentMessage: "Done! $90K base with a $3,000 signing bonus and a documented 6-month review. I'll have the paperwork ready tomorrow.",
      choices: [],
      isEnd: true,
      endMessage: "Great negotiation! $90K + $3K bonus = $93K first year value. Creative packaging helped you exceed the stated 'max' budget. Well played."
    },
    {
      id: "end-ok",
      opponentMessage: "Excellent! Welcome to the team. I'll send the updated offer letter today.",
      choices: [],
      isEnd: true,
      endMessage: "You improved the offer by $5,000 to $90K. Good start, but there was likely more room — exploring creative solutions like signing bonuses or documented reviews could have yielded another $3-5K."
    },
    {
      id: "end-creative-win",
      opponentMessage: "Perfect! I'll draft the offer: $89K base, $4,000 signing bonus, and a 6-month salary review. Looking forward to working together!",
      choices: [],
      isEnd: true,
      endMessage: "Smart negotiation! $89K + $4K bonus = $93K first-year value, plus a pathway to more. Thinking beyond base salary is a master-level move."
    },
    {
      id: "end-pto-win",
      opponentMessage: "Wonderful! I'll update the offer letter. 5 extra PTO days at your salary is worth about $1,700 — plus the quality of life is priceless. Welcome aboard!",
      choices: [],
      isEnd: true,
      endMessage: "Nice work! You got $89K (+$4K) plus 5 extra PTO days (~$1,700 value). Sometimes the best negotiations expand the pie rather than fight over the same slice."
    },
    {
      id: "end-strong-recovery",
      opponentMessage: "Ha! You're good at this. $93,000 — done. I'll get the paperwork moving. Welcome to the team!",
      choices: [],
      isEnd: true,
      endMessage: "Impressive recovery! After an aggressive opener, you recalibrated with data and landed at $93K (+$8,500). Knowing when to adjust your approach is a key skill."
    },
    {
      id: "end-good-recovery",
      opponentMessage: "Great! $92K with a 6-month review on the books. I'm confident you'll earn a bump quickly. Welcome aboard!",
      choices: [],
      isEnd: true,
      endMessage: "Solid recovery! $92K (+$7K) after a rocky start. You showed emotional intelligence by adjusting your approach, and patience by securing a review timeline."
    },
    {
      id: "end-decent",
      opponentMessage: "Fantastic! We're thrilled. The offer letter will be in your inbox by end of day.",
      choices: [],
      isEnd: true,
      endMessage: "You secured $91K (+$6K). Taking time to think was smart, but you could have pushed for a small sweetener when accepting. Still a solid outcome."
    }
  ]
};

const rentScenario: Scenario = {
  id: "rent",
  title: "Rent Reduction",
  subtitle: "Lease is up. Landlord wants 10% increase.",
  icon: "🏠",
  difficulty: 2,
  estimatedMinutes: 5,
  context: "Your lease is up for renewal. You currently pay $1,800/mo. Your landlord wants to increase it to $1,980/mo (10%). Comparable units nearby are $1,750-1,850.",
  opponentName: "David Morrison",
  opponentRole: "Landlord",
  yourRole: "Tenant",
  startingAsk: "$1,980/mo",
  targetOutcome: "$1,800/mo or less",
  averageSavings: 1200,
  maxSavings: 2400,
  nodes: [
    {
      id: "start",
      opponentMessage: "Hi there. As you know, your lease is up next month. With property taxes going up and maintenance costs, I need to raise the rent to $1,980 per month. That's pretty standard for the area.",
      choices: [
        {
          text: "David, I've really enjoyed living here and want to stay. I've looked at comparable units and they're renting for $1,750-$1,850. A 10% increase seems above market. Could we keep it at $1,800?",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "research-approach"
        },
        {
          text: "That's way too high. I'm not paying $1,980. I'll move out before I pay that.",
          scores: { assertiveness: 3, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "threaten-leave"
        },
        {
          text: "I understand costs go up. What if we do a longer lease — say 18 months — in exchange for keeping the rate at $1,800? You get guaranteed income, I get stability.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "creative-lease"
        },
        {
          text: "OK, I understand. $1,980 it is.",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "accept-high"
        }
      ]
    },
    {
      id: "research-approach",
      opponentMessage: "I appreciate you doing research. But those units might not be as nice as this one — we just updated the kitchen last year. I could meet you partway at $1,900. That's only a 5.5% increase.",
      choices: [
        {
          text: "The kitchen upgrade is nice, I agree. How about $1,850? That's fair for both of us, and I'll sign a 12-month lease today. No vacancy risk for you.",
          scores: { assertiveness: 2, research: 2, patience: 2, creativity: 2, emotionalIntelligence: 3 },
          savings: 1560,
          nextNodeId: "end-1850"
        },
        {
          text: "I understand, but an empty unit costs you $3,600+ to turn over — first month's lost rent, cleaning, listing. $1,800 flat renewal saves you money compared to finding a new tenant.",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "turnover-argument"
        },
        {
          text: "$1,900 works for me. Let's sign the renewal.",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 2 },
          savings: 960,
          nextNodeId: "end-1900"
        }
      ]
    },
    {
      id: "threaten-leave",
      opponentMessage: "I'd hate to see you go. Finding a new tenant is always a hassle. But $1,980 is fair for the area. Look — I'll do $1,950 as a courtesy. That's my best.",
      choices: [
        {
          text: "Let me reconsider. I've looked at comparable units at $1,750-$1,850. How about $1,850 and I'll sign for 12 months? That's fair for both of us.",
          scores: { assertiveness: 1, research: 2, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "recover-1850"
        },
        {
          text: "Fine, I'll start looking at those other places then. Let me know if you change your mind.",
          scores: { assertiveness: 3, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "end-walkaway-rent"
        }
      ]
    },
    {
      id: "creative-lease",
      opponentMessage: "Now that's interesting. 18 months of guaranteed rent is worth something to me. I couldn't keep it flat at $1,800, but I could do $1,830 for an 18-month term. That's barely a 1.7% increase.",
      choices: [
        {
          text: "$1,830 for 18 months — that's a fair compromise. I'll sign today if we also agree you'll fix that bathroom faucet that's been dripping.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 2700,
          nextNodeId: "end-creative-great"
        },
        {
          text: "How about $1,800 flat for 18 months? The guaranteed income for a year and a half has to be worth $30/month to you.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 2, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "push-flat"
        }
      ]
    },
    {
      id: "accept-high",
      opponentMessage: "Great, I'll send over the new lease. Thanks for understanding.",
      choices: [],
      isEnd: true,
      endMessage: "You accepted a $180/month increase ($2,160/year) without negotiating. Landlords almost always expect some pushback — even a simple counter often yields results."
    },
    {
      id: "turnover-argument",
      opponentMessage: "You make a fair point about turnover costs. You've been a good tenant. How about $1,830? You keep costs down, I keep a reliable tenant.",
      choices: [
        {
          text: "$1,830 works, but I'd like that in writing with a 12-month lock. No increases for a full year. Deal?",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 1800,
          nextNodeId: "end-1830-lock"
        },
        {
          text: "I appreciate the movement. If you fix the bathroom faucet and touch up the paint, I'll happily sign at $1,830.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 1800,
          nextNodeId: "end-1830-repairs"
        }
      ]
    },
    {
      id: "recover-1850",
      opponentMessage: "I can work with $1,850. You've been a good tenant and I'd rather keep you than go through the hassle of finding someone new. $1,850 for 12 months?",
      choices: [
        {
          text: "Deal. $1,850 for 12 months. I appreciate you working with me on this, David.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 0, emotionalIntelligence: 3 },
          savings: 1560,
          nextNodeId: "end-1850-recovery"
        }
      ]
    },
    {
      id: "push-flat",
      opponentMessage: "I hear you, but I can't go flat with my costs going up. $1,820 for 18 months — final offer. That's barely a 1% increase.",
      choices: [
        {
          text: "$1,820 for 18 months is a great deal for both of us. Done.",
          scores: { assertiveness: 1, research: 0, patience: 3, creativity: 2, emotionalIntelligence: 2 },
          savings: 2880,
          nextNodeId: "end-1820"
        }
      ]
    },
    {
      id: "end-1850",
      opponentMessage: "Deal! $1,850 for 12 months. I'll draft the new lease this week. Happy to keep a great tenant.",
      choices: [],
      isEnd: true,
      endMessage: "Good negotiation! You saved $130/month vs the proposed increase ($1,560/year). Combining research with a clear ask and goodwill was effective."
    },
    {
      id: "end-1900",
      opponentMessage: "Perfect, I'll have the lease ready by Friday. Thanks for being reasonable.",
      choices: [],
      isEnd: true,
      endMessage: "You saved $80/month ($960/year) by getting the increase cut nearly in half. Decent, but there was likely more room — using turnover costs or creative lease terms could have saved more."
    },
    {
      id: "end-walkaway-rent",
      opponentMessage: "I'm sorry to hear that. I wish you the best. Let me know if you reconsider.",
      choices: [],
      isEnd: true,
      endMessage: "The negotiation failed. Threats without alternatives often backfire. A better approach: pair the threat with data and a specific counter-offer."
    },
    {
      id: "end-creative-great",
      opponentMessage: "Ha, you throw in the faucet at the end — smart. OK, deal. $1,830 for 18 months, and I'll have the faucet fixed this week. I'll send the lease over.",
      choices: [],
      isEnd: true,
      endMessage: "Excellent negotiation! $1,830 for 18 months saves you $2,700 vs the proposed increase over the lease term, PLUS you got a repair thrown in. Creative lease structuring is a powerful tactic."
    },
    {
      id: "end-1830-lock",
      opponentMessage: "12-month lock at $1,830 — you have a deal. I'll have the lease updated by end of week.",
      choices: [],
      isEnd: true,
      endMessage: "Strong result! $1,830 with a 12-month lock saves you $1,800/year vs the proposed increase. Using turnover cost data gave you real leverage."
    },
    {
      id: "end-1830-repairs",
      opponentMessage: "Fair enough! I'll get the faucet fixed and have the painter come by next week. $1,830 for 12 months. Deal.",
      choices: [],
      isEnd: true,
      endMessage: "Great outcome! $1,830 saves $1,800/year plus you got repairs included. Bundling maintenance requests with rent negotiations is a smart tactic most tenants miss."
    },
    {
      id: "end-1850-recovery",
      opponentMessage: "Done! I'll send the lease over. Glad we could work this out.",
      choices: [],
      isEnd: true,
      endMessage: "You recovered well from a rocky start and landed at $1,850 ($1,560/year savings). Switching from threats to data-backed negotiation was the key pivot."
    },
    {
      id: "end-1820",
      opponentMessage: "You're a good negotiator. $1,820 for 18 months — I'll have the lease ready this week. Cheers.",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding! $1,820 for 18 months saves $2,880 vs the proposed increase over the full term. The longer lease creative approach was a master stroke — you gave the landlord certainty in exchange for a better rate."
    }
  ]
};

const cableScenario: Scenario = {
  id: "cable",
  title: "Cable Bill Negotiation",
  subtitle: "Comcast wants $180/mo. Target: $100/mo.",
  icon: "📺",
  difficulty: 1,
  estimatedMinutes: 4,
  context: "Your Comcast bill jumped from $120 to $180/mo after the promotional rate expired. You want to get it down to $100/mo or switch providers.",
  opponentName: "Mike",
  opponentRole: "Comcast Retention Specialist",
  yourRole: "Customer",
  startingAsk: "$180/mo",
  targetOutcome: "$100/mo",
  averageSavings: 600,
  maxSavings: 960,
  haggleLink: true,
  nodes: [
    {
      id: "start",
      opponentMessage: "Thank you for calling Comcast. I see you're calling about your bill. Yes, your promotional rate ended, so your new rate is $180 per month for the Triple Play package. How can I help?",
      choices: [
        {
          text: "Hi Mike. I've been a loyal customer for 3 years. $180 is way more than I want to pay. AT&T is offering me a comparable package for $89/mo. I'd like to stay with Comcast, but I need a rate closer to $100.",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "competitor-play"
        },
        {
          text: "I'd like to cancel my service, please.",
          scores: { assertiveness: 3, research: 0, patience: 0, creativity: 1, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "cancel-threat"
        },
        {
          text: "I really can't afford $180 a month. Is there anything you can do to help lower my bill?",
          scores: { assertiveness: 0, research: 0, patience: 1, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "sympathy-play"
        }
      ]
    },
    {
      id: "competitor-play",
      opponentMessage: "I definitely don't want to lose you as a customer. Let me see what I can do... I can offer you our Loyalty Rate of $139/mo for the same Triple Play package. That saves you $41 a month.",
      choices: [
        {
          text: "I appreciate that, but $139 is still significantly more than AT&T's $89 offer. I need to be closer to $100 to justify staying. Can you check if there are any other promotions?",
          scores: { assertiveness: 2, research: 2, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "push-lower"
        },
        {
          text: "What if I drop the phone line? I only use internet and TV anyway. What would that bring it down to?",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 3, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "downgrade-creative"
        },
        {
          text: "$139 works. Lock that in please.",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 1 },
          savings: 492,
          nextNodeId: "end-139"
        }
      ]
    },
    {
      id: "cancel-threat",
      opponentMessage: "I'm sorry to hear that. Before I process the cancellation, let me transfer you to our retention department... Hi, this is the retention team. We'd hate to lose you. I can offer $149/mo to keep you.",
      choices: [
        {
          text: "Look, I've done my research. YouTube TV is $73/mo and my internet alone would be $50. That's $123 total for a better experience. I need Comcast to beat that — $100/mo or I'm switching today.",
          scores: { assertiveness: 3, research: 3, patience: 1, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "hardball"
        },
        {
          text: "$149 is a start. Can you do $120? That's what I was paying before and I was happy at that price.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "anchor-120"
        }
      ]
    },
    {
      id: "sympathy-play",
      opponentMessage: "I understand budget concerns. Let me look at your account... I can apply a courtesy discount bringing you to $159/mo. That's a $21 monthly savings.",
      choices: [
        {
          text: "That helps, but I've seen AT&T offering $89/mo for similar service. Is there a loyalty rate you can apply? I've been with Comcast for 3 years.",
          scores: { assertiveness: 1, research: 2, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "push-lower"
        },
        {
          text: "$159 is still really high. Honestly, I'd like to cancel and switch to streaming only. Can you process that?",
          scores: { assertiveness: 2, research: 0, patience: 0, creativity: 1, emotionalIntelligence: 0 },
          savings: 0,
          nextNodeId: "cancel-threat"
        }
      ]
    },
    {
      id: "push-lower",
      opponentMessage: "Let me check with my supervisor... OK, I can do a 12-month promotional rate of $119/mo. That's our best loyalty offer. It'll reset after 12 months, but you can call back then.",
      choices: [
        {
          text: "Now we're talking! $119 for 12 months is much better. Can you lock that for 24 months instead? Saves me calling back next year.",
          scores: { assertiveness: 2, research: 0, patience: 2, creativity: 2, emotionalIntelligence: 2 },
          savings: 732,
          nextNodeId: "end-119"
        },
        {
          text: "I need to be at $100. What if I drop the phone line and you give me the loyalty rate on internet + TV only?",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 3, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "downgrade-creative"
        }
      ]
    },
    {
      id: "downgrade-creative",
      opponentMessage: "Smart thinking! If we remove the phone line and put you on the Double Play loyalty rate... that comes to $99/mo for internet + TV. Same speeds, same channels, just no landline.",
      choices: [
        {
          text: "Perfect! $99/mo with the same internet and TV — that's exactly what I wanted. Lock it in for 12 months please.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 972,
          nextNodeId: "end-99"
        },
        {
          text: "$99 is great. Any chance you can throw in a free speed upgrade? I noticed the 400mbps tier is only $10 more normally.",
          scores: { assertiveness: 2, research: 2, patience: 1, creativity: 3, emotionalIntelligence: 1 },
          savings: 972,
          nextNodeId: "end-99-upgrade"
        }
      ]
    },
    {
      id: "hardball",
      opponentMessage: "You've clearly done your homework. Let me see what I'm authorized to offer... OK. $109/mo for Triple Play, 12-month lock. That's the absolute floor for this package.",
      choices: [
        {
          text: "Drop the phone line I never use and make it $99 for internet + TV. That's a win-win — I save money, you keep a customer.",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 3, emotionalIntelligence: 2 },
          savings: 972,
          nextNodeId: "end-99-hardball"
        },
        {
          text: "$109 for everything? That works. Lock it in.",
          scores: { assertiveness: 1, research: 1, patience: 1, creativity: 0, emotionalIntelligence: 2 },
          savings: 852,
          nextNodeId: "end-109"
        }
      ]
    },
    {
      id: "anchor-120",
      opponentMessage: "I can get you back to $120/mo — same package, 12-month promotional rate. Would you like me to apply that now?",
      choices: [
        {
          text: "That matches what I was paying before. Yes, lock that in for 12 months. And can you add any freebies — Peacock Premium or a speed bump?",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 2, emotionalIntelligence: 2 },
          savings: 720,
          nextNodeId: "end-120-extras"
        },
        {
          text: "Can you do $110? I'd sign up for autopay today.",
          scores: { assertiveness: 2, research: 0, patience: 1, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-115"
        }
      ]
    },
    {
      id: "end-139",
      opponentMessage: "Done! Your new rate is $139/mo locked in for 12 months. Is there anything else I can help with?",
      choices: [],
      isEnd: true,
      endMessage: "You saved $41/month ($492/year) but left money on the table. Most retention reps have authorization to go much lower — persistence and competitor research pays off."
    },
    {
      id: "end-119",
      opponentMessage: "I can do 12 months — 24 months would need manager approval. But $119 for 12 months is locked in. You're all set!",
      choices: [],
      isEnd: true,
      endMessage: "Nice work! $119/mo saves you $61/month ($732/year). Using competitor pricing as leverage forced them to bring out the real loyalty offers."
    },
    {
      id: "end-99",
      opponentMessage: "You're all set! $99/mo for Internet + TV, 12-month lock. You're saving $81 a month. Great call today!",
      choices: [],
      isEnd: true,
      endMessage: "Excellent! $99/mo saves $81/month ($972/year). Dropping the unused phone line was a creative solution that got you under $100. Master-level cable negotiation!"
    },
    {
      id: "end-99-upgrade",
      opponentMessage: "You know what, since you're locking in for 12 months, I can add the speed upgrade at no charge. $99/mo, 400mbps, same channels. Done!",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding! $99/mo with a free speed upgrade — you saved $81/month ($972/year) PLUS got better internet. Asking for extras after agreeing on price is a pro move."
    },
    {
      id: "end-99-hardball",
      opponentMessage: "Fine — $99 for Double Play, 12 months. You drive a hard bargain. Anything else?",
      choices: [],
      isEnd: true,
      endMessage: "Brilliant! From $180 to $99 — you saved $81/month ($972/year). Your combination of research, specific alternatives, and willingness to walk away gave you maximum leverage."
    },
    {
      id: "end-109",
      opponentMessage: "$109 for Triple Play, locked in for 12 months. You're saving $71 a month. Nice negotiating!",
      choices: [],
      isEnd: true,
      endMessage: "Strong result! $109 saves $71/month ($852/year). The cancel threat worked well — retention departments have much more flexibility than regular customer service."
    },
    {
      id: "end-120-extras",
      opponentMessage: "I can add Peacock Premium free for 6 months. $120/mo, same package, 12-month lock, plus Peacock. How's that sound?",
      choices: [],
      isEnd: true,
      endMessage: "Good negotiation! $120/mo saves $60/month ($720/year) plus free Peacock. Anchoring to your previous rate was effective. There might have been room to go lower with competitor data."
    },
    {
      id: "end-115",
      opponentMessage: "I can meet you at $115 with autopay. Deal?",
      choices: [],
      isEnd: true,
      endMessage: "Well done! $115/mo saves $65/month ($780/year). Offering autopay as a trade sweetened the deal for both sides."
    }
  ]
};

const carScenario: Scenario = {
  id: "car",
  title: "Car Purchase",
  subtitle: "Dealer asking $32K. Car is worth $28K.",
  icon: "🚗",
  difficulty: 3,
  estimatedMinutes: 6,
  context: "You're buying a 2024 Toyota Camry XSE. Sticker price is $32,000. KBB fair purchase price is $28,200. The dealer has had this car on the lot for 45 days.",
  opponentName: "Tony Russo",
  opponentRole: "Sales Manager",
  yourRole: "Car Buyer",
  startingAsk: "$32,000",
  targetOutcome: "$28,000",
  averageSavings: 2000,
  maxSavings: 4500,
  nodes: [
    {
      id: "start",
      opponentMessage: "Great choice with the Camry XSE! This one's loaded — leather, sunroof, the works. We've got it priced very competitively at $32,000. With your trade-in, we can make this very affordable. Shall I run the numbers?",
      choices: [
        {
          text: "Thanks Tony. I like the car. Before we talk financing, let's agree on the out-the-door price. KBB shows fair purchase at $28,200, and I see the same model at two other dealers for $28,500-$29,000. I'd like to be at $27,500.",
          scores: { assertiveness: 3, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "strong-research"
        },
        {
          text: "Let's talk about the price first. $32K seems high. What's your best price?",
          scores: { assertiveness: 1, research: 0, patience: 1, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "weak-open"
        },
        {
          text: "I notice this car has been on your lot for 45 days. I'm sure your floor plan costs are adding up. I'm a cash buyer ready to close today at $28,000. That clears your inventory.",
          scores: { assertiveness: 3, research: 3, patience: 1, creativity: 2, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "lot-time-leverage"
        },
        {
          text: "Sure, let's run the numbers! I'm excited about this car.",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-no-negotiate"
        }
      ]
    },
    {
      id: "strong-research",
      opponentMessage: "I can tell you've done your homework! Look, $27,500 is below our invoice cost. I'd be losing money. But I want to earn your business — let me talk to my manager... Best I can do is $29,200. That's a $2,800 discount.",
      choices: [
        {
          text: "I appreciate you going to your manager. $29,200 is closer, but I have a printout from Dealer B at $28,500 out the door. Can you beat $28,500? If so, I'll sign today.",
          scores: { assertiveness: 3, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "competing-dealer"
        },
        {
          text: "$29,200 — I'll meet you closer to the middle. $28,500, and throw in the all-weather floor mats and first oil change free.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "middle-extras"
        }
      ]
    },
    {
      id: "weak-open",
      opponentMessage: "I can always work with a motivated buyer! Let me see... I can knock $1,000 off — $31,000. And with our financing special, your monthly payment would be very manageable.",
      choices: [
        {
          text: "Let's focus on the total price, not the monthly payment. I've researched this car — KBB fair price is $28,200. I'd like to be closer to that. Can we talk about $28,500?",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "recover-with-data"
        },
        {
          text: "How about $29,500? That's a fair deal for both of us.",
          scores: { assertiveness: 1, research: 0, patience: 1, creativity: 0, emotionalIntelligence: 1 },
          savings: 2500,
          nextNodeId: "end-29500"
        }
      ]
    },
    {
      id: "lot-time-leverage",
      opponentMessage: "Ha! You've been doing your research. I won't confirm or deny the 45 days, but you're right that a quick sale has value. I can't do $28,000 though — that's at invoice. Let me offer $29,000, and we can close today.",
      choices: [
        {
          text: "I understand you need some profit. $28,500 cash, today, no trade-in hassle. Clean deal. Your floor plan cost alone on 45 days makes this worthwhile.",
          scores: { assertiveness: 3, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-28500-lot"
        },
        {
          text: "$29,000 with floor mats, tint, and first three services included. That works for me.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 3000,
          nextNodeId: "end-29000-extras"
        }
      ]
    },
    {
      id: "end-no-negotiate",
      opponentMessage: "Let me get the paperwork started! With tax, title, and fees, your out-the-door price is $34,800. Want to add the extended warranty for just $49 more per month?",
      choices: [],
      isEnd: true,
      endMessage: "You paid sticker price ($32,000 + $2,800 in fees = $34,800). Never let a dealer 'run the numbers' before agreeing on price. You likely overpaid by $4,000-5,000."
    },
    {
      id: "competing-dealer",
      opponentMessage: "If Dealer B is at $28,500... Look, I'll match it. $28,500 out the door — but only because you're buying today. I can't hold this price.",
      choices: [
        {
          text: "$28,500 out the door — meaning price PLUS tax, title, and fees are all included in that $28,500? Let's be crystal clear.",
          scores: { assertiveness: 3, research: 2, patience: 2, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-28500-otd"
        },
        {
          text: "$28,500 for the car, and keep the doc fee under $200. Deal.",
          scores: { assertiveness: 2, research: 2, patience: 1, creativity: 0, emotionalIntelligence: 2 },
          savings: 3500,
          nextNodeId: "end-28500-clean"
        }
      ]
    },
    {
      id: "middle-extras",
      opponentMessage: "You know what, $28,800 and I'll throw in the all-weather mats, cargo net, and your first oil change. That's a fair deal and I keep my job. Deal?",
      choices: [
        {
          text: "$28,800 with those extras — that's essentially $28,200 in value. Done. Let's write it up.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 2, emotionalIntelligence: 3 },
          savings: 3200,
          nextNodeId: "end-28800-extras"
        }
      ]
    },
    {
      id: "recover-with-data",
      opponentMessage: "Well when you put it that way... I can see the KBB data. Let me talk to my manager again... We can do $29,000. That's a $3,000 discount and a fair price.",
      choices: [
        {
          text: "$28,700 and I sign today. No back and forth with the manager. I've got an appointment at another dealer in an hour.",
          scores: { assertiveness: 3, research: 2, patience: 1, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-28700"
        },
        {
          text: "$29,000 works if you waive the doc fee and throw in all-weather floor mats. Fair?",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 3000,
          nextNodeId: "end-29000-extras-v2"
        }
      ]
    },
    {
      id: "end-29500",
      opponentMessage: "$29,500 — you got it! Let me get the paperwork ready.",
      choices: [],
      isEnd: true,
      endMessage: "You saved $2,500 off sticker. Not bad, but with stronger research and competitor quotes, you likely could have saved another $1,000-1,500."
    },
    {
      id: "end-28500-lot",
      opponentMessage: "You're killing me... but a bird in hand beats two in the bush. $28,500 cash, today. Let's do this.",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding! $28,500 cash deal saves $3,500 off sticker. Using lot time as leverage is a sophisticated tactic that most buyers miss. Well played."
    },
    {
      id: "end-29000-extras",
      opponentMessage: "Tint, mats, and three services on a $29K deal? You drive a hard bargain. OK — those extras are worth about $800. You've got a deal.",
      choices: [],
      isEnd: true,
      endMessage: "Great deal! $29,000 + $800 in extras = effectively $28,200 — right at KBB fair price. Creative bundling of extras got you more total value."
    },
    {
      id: "end-28500-otd",
      opponentMessage: "Ah... out the door including everything? That's tough. Best I can do is $28,500 plus tax and a $150 doc fee. That's about $30,300 out the door depending on your tax rate.",
      choices: [],
      isEnd: true,
      endMessage: "Smart move clarifying 'out the door'! The final price of ~$28,650 before tax saves you $3,500. Always clarify what's included in the price — dealers love to add fees later."
    },
    {
      id: "end-28500-clean",
      opponentMessage: "Doc fee at $150, car at $28,500. Deal. Let me print the buyer's order.",
      choices: [],
      isEnd: true,
      endMessage: "Excellent negotiation! $28,500 with minimal fees — you saved $3,500. Using a competing dealer quote gave you powerful leverage."
    },
    {
      id: "end-28800-extras",
      opponentMessage: "Done deal! I'll have finance draw up the paperwork. Great negotiating — enjoy your new Camry!",
      choices: [],
      isEnd: true,
      endMessage: "Strong result! $28,800 + extras ($600 value) = $28,200 effective price, saving $3,200 off sticker. Negotiating extras when the price gets firm is a classic winning move."
    },
    {
      id: "end-28700",
      opponentMessage: "One hour, huh? OK, $28,700. Let's get this done. You're a tough negotiator.",
      choices: [],
      isEnd: true,
      endMessage: "Impressive! $28,700 saves $3,300. The time pressure and competing appointment created urgency. Good recovery from a weak opening."
    },
    {
      id: "end-29000-extras-v2",
      opponentMessage: "Waived doc fee and floor mats on a $29K deal... OK, fair enough. Total extras are about $400. Deal!",
      choices: [],
      isEnd: true,
      endMessage: "Solid deal! $29,000 with waived fees and mats = ~$28,600 effective price, saving $3,400. Asking for extras after agreeing on price is always worth trying."
    }
  ]
};

const freelanceScenario: Scenario = {
  id: "freelance",
  title: "Freelance Rate Negotiation",
  subtitle: "Client offering $50/hr. Your rate is $85/hr.",
  icon: "💻",
  difficulty: 2,
  estimatedMinutes: 5,
  context: "A potential client loves your portfolio and wants to hire you for a 3-month web development project. They offered $50/hr. Your standard rate is $85/hr. The project is interesting and could lead to more work.",
  opponentName: "Jessica Park",
  opponentRole: "Startup Founder",
  yourRole: "Freelance Developer",
  startingAsk: "$50/hr",
  targetOutcome: "$75-85/hr",
  averageSavings: 8000,
  maxSavings: 14000,
  nodes: [
    {
      id: "start",
      opponentMessage: "We love your portfolio! The project is a customer dashboard — React frontend, Node backend, about 3 months of work. We were thinking $50/hour. Does that work for you?",
      choices: [
        {
          text: "Thanks Jessica, I'm excited about this project! My standard rate for this type of work is $85/hr, which reflects my experience shipping similar dashboards. I understand budget constraints — could we explore $80/hr? I can guarantee faster delivery with fewer revisions.",
          scores: { assertiveness: 2, research: 2, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "professional-counter"
        },
        {
          text: "I appreciate the offer, but $50/hr is well below market rate for senior React/Node developers. I typically charge $85/hr. What's your total budget for this project?",
          scores: { assertiveness: 3, research: 2, patience: 1, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "direct-counter"
        },
        {
          text: "$50/hr is lower than my rate, but I love the project. What if we structure this differently — a fixed project fee of $32,000 instead of hourly? That protects your budget and lets me work efficiently.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "project-fee"
        },
        {
          text: "$50/hr works for me. When do we start?",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-accept-low"
        }
      ]
    },
    {
      id: "professional-counter",
      opponentMessage: "I appreciate you being upfront about your rate. $80 is more than we budgeted for. We're a startup so every dollar counts. Could we do $65/hr? That's a meaningful jump from $50, and the project could lead to ongoing work.",
      choices: [
        {
          text: "I hear you on the startup budget. Here's what I can do: $75/hr for this project, with a clause that if we continue working together, you lock in that rate for 12 months. New clients will be at $90+ by then.",
          scores: { assertiveness: 2, research: 1, patience: 3, creativity: 3, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "end-75-lock"
        },
        {
          text: "$70/hr is my floor for a 3-month commitment. Below that, I'd need to take on other clients simultaneously, which would slow your project down.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-70"
        }
      ]
    },
    {
      id: "direct-counter",
      opponentMessage: "Fair point about market rates. Our total budget for development is about $30,000. At $85/hr that's only about 350 hours — not enough for the full scope. What can we do?",
      choices: [
        {
          text: "Let's work with that budget creatively. $30K at $75/hr gives you 400 hours — enough for the core features. I'll prioritize ruthlessly and we can phase the nice-to-haves for a later engagement.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "end-75-scoped"
        },
        {
          text: "$30K total budget. I'll do it for a flat $30K — that's roughly $75/hr for 400 hours. Fixed fee protects you from overruns, and I'm motivated to be efficient.",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 3, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-30k-fixed"
        }
      ]
    },
    {
      id: "project-fee",
      opponentMessage: "A fixed fee is interesting — it does remove the risk for us. But $32,000 is a lot for a startup. Could we do $25,000 fixed?",
      choices: [
        {
          text: "$28,000 fixed, and I'll include a week of post-launch support and bug fixes. That gives you peace of mind and keeps me invested in quality. If you need changes after that, we go hourly at $75/hr.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "end-28k-support"
        },
        {
          text: "Let's do $27,000 fixed for the core dashboard. Any additional features beyond the original scope are billed at $75/hr. Clean and fair for both sides.",
          scores: { assertiveness: 2, research: 1, patience: 2, creativity: 3, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-27k-scope"
        }
      ]
    },
    {
      id: "end-accept-low",
      opponentMessage: "Awesome! Let's get the contract started. I'll send over the project brief this week.",
      choices: [],
      isEnd: true,
      endMessage: "You accepted $50/hr — that's $35/hr below your rate. Over 3 months (~480 hrs), that's $16,800 in lost income. 'Future work' promises rarely justify deep discounts."
    },
    {
      id: "end-75-lock",
      opponentMessage: "A locked rate for 12 months? That's actually really smart for us. $75/hr with a 12-month rate lock — deal. I'll have the contract drawn up.",
      choices: [],
      isEnd: true,
      endMessage: "Excellent! $75/hr is $25 more than offered — over 480 hours that's $12,000 more income. The rate lock gave the client perceived value while securing your rate. Masterful."
    },
    {
      id: "end-70",
      opponentMessage: "I understand. $70/hr for dedicated attention — that's fair. Let's do it.",
      choices: [],
      isEnd: true,
      endMessage: "Good result. $70/hr saves you $20/hr × 480 hours = $9,600 more than the original offer. Setting a clear floor with a business reason (split attention) was effective."
    },
    {
      id: "end-75-scoped",
      opponentMessage: "I love the phased approach. $75/hr for core features, nice-to-haves in Phase 2 — that keeps us in budget and gives us a roadmap. Let's do it.",
      choices: [],
      isEnd: true,
      endMessage: "Smart negotiation! $75/hr within their budget, plus you've set up Phase 2 work. Total project value could exceed $40K. Scoping creatively is a freelancer superpower."
    },
    {
      id: "end-30k-fixed",
      opponentMessage: "$30K fixed with efficiency incentives? I like it. No surprises on our end. Deal.",
      choices: [],
      isEnd: true,
      endMessage: "Strong move! $30K fixed at roughly $75/hr equivalent — and if you're efficient, your effective rate could be $85+. Fixed pricing rewards expertise and speed."
    },
    {
      id: "end-28k-support",
      opponentMessage: "Post-launch support included? That's huge for us. $28,000 fixed with a week of support — deal. This is going to be a great partnership.",
      choices: [],
      isEnd: true,
      endMessage: "Great deal! $28K fixed is roughly $70/hr equivalent, plus you locked in $75/hr for future work. The support week costs you maybe 20 hours but locks in the relationship."
    },
    {
      id: "end-27k-scope",
      opponentMessage: "Clear scope, fair price, and hourly for additions — I can sell this to my co-founder. $27,000 for core scope. Let's go!",
      choices: [],
      isEnd: true,
      endMessage: "Solid result! $27K for core scope (~$67/hr) but with $75/hr for additions, your blended rate will likely be $72+. Scope control is key to profitable freelancing."
    }
  ]
};

const medicalScenario: Scenario = {
  id: "medical",
  title: "Medical Bill Negotiation",
  subtitle: "Hospital bill for $4,200. Negotiate it down.",
  icon: "🏥",
  difficulty: 1,
  estimatedMinutes: 4,
  context: "You received a $4,200 hospital bill for an ER visit. Your insurance covered some, but you owe $4,200 out of pocket. You've researched that the fair price for these services is about $2,400.",
  opponentName: "Linda",
  opponentRole: "Hospital Billing Department",
  yourRole: "Patient",
  startingAsk: "$4,200",
  targetOutcome: "$2,000-2,500",
  averageSavings: 1200,
  maxSavings: 2700,
  nodes: [
    {
      id: "start",
      opponentMessage: "Hello, I'm Linda from billing. I see you're calling about your outstanding balance of $4,200. Would you like to set up a payment plan? We offer 12-month interest-free payments of $350 per month.",
      choices: [
        {
          text: "Thank you Linda. Before we discuss payments, I'd like to discuss the amount. I've looked up the fair price for these services on Healthcare Bluebook and the fair price is around $2,400. Can we review the charges and discuss an adjustment?",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "fair-price"
        },
        {
          text: "I honestly can't afford this bill. Is there any financial hardship assistance or charity care program available?",
          scores: { assertiveness: 0, research: 0, patience: 2, creativity: 1, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "hardship"
        },
        {
          text: "What if I pay the full amount today in cash? Is there a prompt-pay discount?",
          scores: { assertiveness: 1, research: 1, patience: 1, creativity: 2, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "cash-discount"
        },
        {
          text: "OK, $350 a month it is. Can we start next month?",
          scores: { assertiveness: 0, research: 0, patience: 0, creativity: 0, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-full-price"
        }
      ]
    },
    {
      id: "fair-price",
      opponentMessage: "I understand your concern. Hospital pricing can seem high. I can see if there are any adjustments... Looking at your account, I could apply a 15% self-pay adjustment, bringing it to $3,570.",
      choices: [
        {
          text: "I appreciate the adjustment, but $3,570 is still well above the fair market rate of $2,400. I've also seen that your hospital's financial assistance policy covers adjustments up to 60% for patients in my income bracket. Can we explore that?",
          scores: { assertiveness: 2, research: 3, patience: 2, creativity: 1, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "push-assistance"
        },
        {
          text: "What if I pay $2,500 in full today? That's guaranteed money in your pocket versus chasing a $4,200 bill for months. Studies show hospitals collect less than 50% of patient balances.",
          scores: { assertiveness: 2, research: 2, patience: 1, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "lump-sum"
        }
      ]
    },
    {
      id: "hardship",
      opponentMessage: "I'm sorry to hear you're experiencing financial difficulty. We do have a financial assistance program. Can you tell me about your household income and family size? If you qualify, it could reduce your bill significantly.",
      choices: [
        {
          text: "My household income is around $55,000 with a family of three. I also have other medical bills from this visit. What kind of reduction is possible?",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 0, emotionalIntelligence: 3 },
          savings: 0,
          nextNodeId: "hardship-qualify"
        },
        {
          text: "I'd rather not go through a formal application. Can we just agree on a reduced amount? I can pay $2,000 today if we can settle this.",
          scores: { assertiveness: 2, research: 0, patience: 0, creativity: 2, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "lump-sum-2000"
        }
      ]
    },
    {
      id: "cash-discount",
      opponentMessage: "We do offer a prompt-pay discount! If you can pay within 30 days, we can reduce the bill by 20% — that would be $3,360.",
      choices: [
        {
          text: "20% is a nice start. But I've researched the fair price for these services and it's closer to $2,400. If I pay $2,500 cash today — right now — can we call it settled? That's better than sending this to collections where you'd get maybe $1,000.",
          scores: { assertiveness: 2, research: 3, patience: 1, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "lump-sum"
        },
        {
          text: "$3,360 is better. Can you also check if I qualify for any additional financial assistance? Every bit helps.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "push-assistance"
        }
      ]
    },
    {
      id: "end-full-price",
      opponentMessage: "Perfect, I'll set that up for you. First payment of $350 due next month. Is there anything else I can help with?",
      choices: [],
      isEnd: true,
      endMessage: "You agreed to pay the full $4,200 without negotiating. Medical bills are among the most negotiable bills — most hospitals expect patients to ask for reductions. You likely could have saved $1,200-2,700."
    },
    {
      id: "push-assistance",
      opponentMessage: "Let me check our financial assistance guidelines... Based on what you've shared, we can apply a 40% hardship adjustment on top of the self-pay discount. That brings your balance to $2,142.",
      choices: [
        {
          text: "That's much more reasonable. $2,142 — can I set up a 6-month payment plan for that amount at $357/month? No interest?",
          scores: { assertiveness: 1, research: 1, patience: 3, creativity: 1, emotionalIntelligence: 3 },
          savings: 2058,
          nextNodeId: "end-2142"
        },
        {
          text: "I appreciate that. If I pay the $2,142 in full today, can you round it down to $2,000 even? Clean number, immediate payment.",
          scores: { assertiveness: 2, research: 1, patience: 1, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-2000"
        }
      ]
    },
    {
      id: "lump-sum",
      opponentMessage: "You make a fair point about collections recovery rates. Let me see what I can authorize... I can accept $2,800 as payment in full if you pay today. That's a 33% discount.",
      choices: [
        {
          text: "$2,500 and you have my credit card right now. That's $2,500 guaranteed versus uncertainty. Final offer.",
          scores: { assertiveness: 3, research: 1, patience: 1, creativity: 1, emotionalIntelligence: 1 },
          savings: 0,
          nextNodeId: "end-2500"
        },
        {
          text: "$2,800 paid today works for me. Let's do it and put this behind us.",
          scores: { assertiveness: 1, research: 1, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 1400,
          nextNodeId: "end-2800"
        }
      ]
    },
    {
      id: "hardship-qualify",
      opponentMessage: "Based on your income and family size, you qualify for our Level 2 financial assistance — that's a 50% reduction. Your new balance would be $2,100. We can also set up a 12-month interest-free payment plan.",
      choices: [
        {
          text: "$2,100 with a payment plan is very manageable. Thank you, Linda. Let's set up the 12-month plan at $175/month.",
          scores: { assertiveness: 0, research: 0, patience: 3, creativity: 0, emotionalIntelligence: 3 },
          savings: 2100,
          nextNodeId: "end-2100"
        },
        {
          text: "The 50% reduction helps a lot. If I pay the $2,100 in full this week, can we get an additional prompt-pay discount? Even 10% would help.",
          scores: { assertiveness: 2, research: 0, patience: 1, creativity: 2, emotionalIntelligence: 2 },
          savings: 0,
          nextNodeId: "end-1890"
        }
      ]
    },
    {
      id: "lump-sum-2000",
      opponentMessage: "$2,000 today without the application? That's a big ask... Let me check with my supervisor... We can do $2,400 as a settlement. That's a 43% discount, paid in full today.",
      choices: [
        {
          text: "Split the difference — $2,200 and we're done. I'll pay right now on this call.",
          scores: { assertiveness: 2, research: 0, patience: 1, creativity: 1, emotionalIntelligence: 2 },
          savings: 2000,
          nextNodeId: "end-2200"
        },
        {
          text: "$2,400 today — OK, deal. Please send me written confirmation that this settles the balance in full.",
          scores: { assertiveness: 1, research: 0, patience: 2, creativity: 0, emotionalIntelligence: 2 },
          savings: 1800,
          nextNodeId: "end-2400"
        }
      ]
    },
    {
      id: "end-2142",
      opponentMessage: "Absolutely — $357/month for 6 months, no interest. I'll mail you the adjusted bill and payment plan agreement. Thank you for working with us on this.",
      choices: [],
      isEnd: true,
      endMessage: "Great result! You reduced a $4,200 bill to $2,142 — saving $2,058. Knowing about financial assistance programs and asking directly is one of the most effective medical bill strategies."
    },
    {
      id: "end-2000",
      opponentMessage: "For an immediate payment... OK, $2,000 even. Let me process that now. Can I get your payment information?",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding! From $4,200 to $2,000 — you saved $2,200 (52% reduction). Stacking discounts (self-pay + hardship + prompt-pay) is the ultimate medical bill negotiation strategy."
    },
    {
      id: "end-2500",
      opponentMessage: "$2,500 today... let me authorize that... OK, $2,500 settles the account in full. I'll email you a zero-balance confirmation after payment.",
      choices: [],
      isEnd: true,
      endMessage: "Excellent! You saved $1,700 (40% off). Using collections data as leverage and being ready to pay immediately gave you strong negotiating power."
    },
    {
      id: "end-2800",
      opponentMessage: "Processing $2,800 as payment in full. You'll receive a confirmation email within 24 hours. Account settled!",
      choices: [],
      isEnd: true,
      endMessage: "Good result — saved $1,400 (33% off). The prompt-pay approach works well. You could have pushed harder with fair price data, but a guaranteed 33% discount is solid."
    },
    {
      id: "end-2100",
      opponentMessage: "$175 per month for 12 months, starting next month. I'll mail the payment plan agreement. Take care!",
      choices: [],
      isEnd: true,
      endMessage: "Great outcome! 50% reduction to $2,100 through financial assistance. Many patients don't know these programs exist. Always ask — hospitals are required to have them."
    },
    {
      id: "end-1890",
      opponentMessage: "For an immediate payment on top of the hardship discount... I can do an additional 10%. That's $1,890 paid in full today.",
      choices: [],
      isEnd: true,
      endMessage: "Outstanding! $4,200 down to $1,890 — a 55% reduction and $2,310 saved! Stacking the hardship reduction with a prompt-pay discount is the ultimate medical bill hack."
    },
    {
      id: "end-2200",
      opponentMessage: "Let me get authorization... $2,200 settlement, paid today. Approved. I'll process that now.",
      choices: [],
      isEnd: true,
      endMessage: "Well done! $2,200 settles a $4,200 bill — 48% off, saving $2,000. Splitting the difference is a simple but effective closing tactic."
    },
    {
      id: "end-2400",
      opponentMessage: "Payment processed. I'll mail written confirmation that your account balance is $0. Thank you.",
      choices: [],
      isEnd: true,
      endMessage: "Good negotiation! $1,800 saved (43% off). Smart move asking for written confirmation — always get medical bill settlements in writing."
    }
  ]
};

export const scenarios: Scenario[] = [
  salaryScenario,
  rentScenario,
  cableScenario,
  carScenario,
  freelanceScenario,
  medicalScenario
];

export function getScenario(id: string): Scenario | undefined {
  return scenarios.find(s => s.id === id);
}

export function getNode(scenario: Scenario, nodeId: string): DialogNode | undefined {
  return scenario.nodes.find(n => n.id === nodeId);
}

export function calculateScore(choices: Choice[]): {
  total: number;
  grade: string;
  categories: Record<string, number>;
  maxPossible: number;
} {
  const categories = {
    assertiveness: 0,
    research: 0,
    patience: 0,
    creativity: 0,
    emotionalIntelligence: 0,
  };

  let maxPoints = choices.length * 3 * 5; // max 3 per category per choice, 5 categories
  if (maxPoints === 0) maxPoints = 1;

  for (const c of choices) {
    categories.assertiveness += c.scores.assertiveness;
    categories.research += c.scores.research;
    categories.patience += c.scores.patience;
    categories.creativity += c.scores.creativity;
    categories.emotionalIntelligence += c.scores.emotionalIntelligence;
  }

  const totalRaw = Object.values(categories).reduce((a, b) => a + b, 0);
  const total = Math.round((totalRaw / maxPoints) * 100);
  
  let grade: string;
  if (total >= 95) grade = "A+";
  else if (total >= 90) grade = "A";
  else if (total >= 85) grade = "A-";
  else if (total >= 80) grade = "B+";
  else if (total >= 75) grade = "B";
  else if (total >= 70) grade = "B-";
  else if (total >= 65) grade = "C+";
  else if (total >= 60) grade = "C";
  else if (total >= 55) grade = "C-";
  else if (total >= 50) grade = "D+";
  else if (total >= 45) grade = "D";
  else if (total >= 40) grade = "D-";
  else grade = "F";

  return { total, grade, categories, maxPossible: maxPoints };
}
