export type ChallengeOption = {
  letter: "A" | "B" | "C";
  text: string;
  isSafe: boolean;
};

export type ChallengeQuestion = {
  id: string;
  indexLabel: string;
  headlineLines: [string, string];
  prompt: string;
  options: ChallengeOption[];
  feedbackRuleTitle: string;
  feedbackExplanation: string;
};

export const CHALLENGE_QUESTIONS: ChallengeQuestion[] = [
  {
    id: "q1",
    indexLabel: "01 OF 03",
    headlineLines: ["AN URGENT MESSAGE.", 'A LINK TO "VERIFY" YOUR ACCOUNT.'],
    prompt:
      "A text says your PhilHealth account will be suspended unless you verify it now. What is the safest first move?",
    options: [
      {
        letter: "A",
        text: "Open the official website independently to check.",
        isSafe: true,
      },
      {
        letter: "B",
        text: "Follow the link because the message sounds urgent.",
        isSafe: false,
      },
      {
        letter: "C",
        text: "Reply with your member details to confirm.",
        isSafe: false,
      },
    ],
    feedbackRuleTitle: "VERIFY THROUGH A SEPARATE CHANNEL.",
    feedbackExplanation:
      "Do not use the link or contact details in the message. Navigate to the institution's official website yourself, or contact a number you already trust. Urgency is a common pressure tactic.",
  },
  {
    id: "q2",
    indexLabel: "02 OF 03",
    headlineLines: ["ONE PASSWORD.", "EVERY ACCOUNT."],
    prompt:
      "Which change best limits the damage if one of your passwords is exposed?",
    options: [
      {
        letter: "A",
        text: "Add the same extra number to every password.",
        isSafe: false,
      },
      {
        letter: "B",
        text: "Use a unique password per account and enable MFA.",
        isSafe: true,
      },
      {
        letter: "C",
        text: "Keep the same password but stop writing it down.",
        isSafe: false,
      },
    ],
    feedbackRuleTitle: "MAKE EACH ACCOUNT A SEPARATE LOCK.",
    feedbackExplanation:
      "Unique passwords prevent a single exposed password from unlocking your other accounts. Multi-factor authentication adds a second barrier even if a password is stolen.",
  },
  {
    id: "q3",
    indexLabel: "03 OF 03",
    headlineLines: [
      "A CALLER KNOWS YOUR NAME.",
      "THEY ASK FOR YOUR ONE-TIME CODE.",
    ],
    prompt:
      "The caller claims to be fixing a breach-related problem. What should you do?",
    options: [
      {
        letter: "A",
        text: "Read out the code because they know your name.",
        isSafe: false,
      },
      {
        letter: "B",
        text: "Share only the first half of the code.",
        isSafe: false,
      },
      {
        letter: "C",
        text: "Refuse, end the call, and verify independently.",
        isSafe: true,
      },
    ],
    feedbackRuleTitle: "A NAME IS NOT PROOF OF IDENTITY.",
    feedbackExplanation:
      "Never share passwords or one-time codes with an unsolicited caller. Knowing basic personal details does not prove someone represents an official institution.",
  },
];
