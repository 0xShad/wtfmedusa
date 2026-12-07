# AFTER THE BREACH --- Product Requirements Document (PRD)

**Project:** Digital Advocacy Mini-Website\
**Case study:** 2023 PhilHealth Medusa ransomware incident\
**Course/Group:** BSIT 4-1 --- Group 2: Cybersecurity, Cybercrime, and
Data Privacy\
**Presentation:** December 15, 4:00 PM\
**Platform:** Responsive web application\
**Proposed stack:** Next.js, TypeScript, Tailwind CSS, GSAP, Framer
Motion

------------------------------------------------------------------------

## 1. Product Overview

### 1.1 Product name

**AFTER THE BREACH: THE MEDUSA INCIDENT**

### 1.2 Product concept

AFTER THE BREACH is a cinematic, interactive documentary-style website
that uses the 2023 PhilHealth Medusa ransomware incident as a real-world
case study to educate Filipino audiences about cybersecurity, data
privacy, institutional responsibility, and safer digital behavior.

The experience combines factual case analysis with practical public
advocacy. Visitors first understand what happened, then explore why
personal data matters, what risks can follow a breach, who has
responsibilities, and what actions individuals and organizations can
take.

The website is not intended to be a general cybersecurity encyclopedia
or a recreation of the attack. The PhilHealth incident is the central
narrative; the lessons and recommendations extend to broader data
privacy practices.

### 1.3 Core message

> Your personal information deserves protection. Cybersecurity is
> everyone's responsibility.

### 1.4 Advocacy tagline

**One breach can affect more than a database. It can affect people's
lives.**

### 1.5 Product format

A responsive, chapter-based mini-website designed as an interactive
digital documentary. It should feel like a professionally art-directed
investigative feature rather than a conventional school project website.

------------------------------------------------------------------------

## 2. Problem Statement

People regularly share personal information with public and private
institutions, often without understanding how that information is
stored, protected, or potentially misused. When an organization
experiences a cybersecurity incident, the consequences may extend beyond
service disruption to privacy risks, potential fraud, loss of trust, and
questions about institutional accountability.

The PhilHealth Medusa incident provides a relevant Philippine case
through which the public can understand these concerns. However,
technical explanations and official updates can be difficult for general
audiences to follow.

This project addresses that gap by presenting the case in an accessible,
engaging format and translating its lessons into practical actions.

------------------------------------------------------------------------

## 3. Goals and Objectives

### 3.1 Primary goals

1.  Explain the PhilHealth Medusa incident using credible, traceable
    sources.
2.  Help visitors understand why health-related and identity-linked
    information requires strong protection.
3.  Explain ransomware and data privacy risks in language accessible to
    non-specialists.
4.  Show the responsibilities of organizations, government institutions,
    IT professionals, and individuals.
5.  Encourage responsible technology use through specific, realistic
    actions.

### 3.2 Learning outcomes

After visiting the website, users should be able to:

-   Describe the basic context of the PhilHealth incident.
-   Explain what ransomware is at a high level.
-   Identify why exposed personal and sensitive personal information can
    create risks.
-   Recognize that cybersecurity is both an organizational and an
    individual responsibility.
-   Apply basic digital safety practices.
-   Identify appropriate official sources for privacy and cybersecurity
    information.

### 3.3 Success criteria

The project is successful if:

-   All key factual claims have traceable sources.
-   Verified facts are clearly distinguished from reports, uncertainty,
    and hypothetical examples.
-   Visitors can navigate the documentary without confusion.
-   The interactive elements work on desktop and mobile.
-   The final call to action gives visitors clear steps they can take.
-   The website is accessible, responsive, and performant.

------------------------------------------------------------------------

## 4. Target Audience

### Primary audience

Filipino students and young adults, approximately 16--30 years old, who
use digital services and social platforms but may not be familiar with
cybersecurity or data privacy concepts.

### Secondary audience

-   PhilHealth members and the general public
-   Educators and students studying IT, cybersecurity, or digital
    citizenship
-   Everyday internet users interested in protecting personal
    information

### Audience needs

-   Clear explanations without excessive technical jargon
-   A concise and understandable account of the incident
-   Visual storytelling that sustains interest
-   Practical recommendations that can be applied immediately
-   Links to credible Philippine government and privacy resources

------------------------------------------------------------------------

## 5. Scope

### 5.1 In scope

-   A cinematic homepage and documentary chapter experience
-   Background and context of PhilHealth
-   A sourced timeline of relevant incident developments
-   A high-level explanation of ransomware
-   An explanation of personal and sensitive personal information
-   A privacy-risk exploration interaction
-   Discussion of possible human and societal consequences
-   Institutional, legal, and professional responsibilities
-   Practical cybersecurity recommendations
-   A short digital safety knowledge challenge
-   A references and sources page
-   Responsive design and accessibility support

### 5.2 Out of scope

-   Reconstructing the exact technical steps used in the PhilHealth
    incident without verified evidence
-   Displaying, storing, or distributing leaked files or personal
    information
-   Collecting visitors' PhilHealth PINs, health information, passwords,
    or other sensitive data
-   Building a real data-breach lookup tool
-   Providing legal advice
-   Presenting hypothetical victim stories as real testimonials
-   Building user accounts, a database, an admin dashboard, or a backend
    API
-   Claiming that the website is an official PhilHealth, DICT, or NPC
    platform

------------------------------------------------------------------------

## 6. Content Principles and Research Standards

Accuracy is a core product requirement. The website must not sacrifice
factual reliability for dramatic storytelling.

### 6.1 Source hierarchy

Prioritize sources in this order:

1.  National Privacy Commission (NPC)
2.  PhilHealth official announcements and advisories
3.  Department of Information and Communications Technology (DICT)
4.  Relevant Philippine laws, regulations, and official government
    publications
5.  Reputable Philippine news organizations
6.  Reputable cybersecurity research for general technical explanations

### 6.2 Evidence labels

Use consistent labels when presenting information:

-   **CONFIRMED:** Supported by an official primary source or multiple
    reliable sources.
-   **REPORTED:** Published by a credible news organization or
    attributed source, but not independently established as a confirmed
    fact in the cited material.
-   **UNVERIFIED:** Not sufficiently supported. Do not present this as
    fact; preferably exclude it.
-   **GENERAL EXPLANATION:** A general description of a cybersecurity
    concept, not a claim about the exact PhilHealth attack.
-   **HYPOTHETICAL RISK:** An example of what could happen in a data
    breach, not proof that it happened to a particular person.

### 6.3 Required accuracy safeguards

-   Attach a source to every important date, statistic, quotation, and
    incident-specific claim.
-   Include the source title, publisher, publication date, and direct
    link.
-   Do not invent quotes, interviews, victims, attack details, or
    statistics.
-   Do not describe a general ransomware lifecycle as the confirmed
    sequence of the PhilHealth incident.
-   Explain differences between early public statements and later
    privacy-related findings with their dates and scope. Do not create a
    false contradiction.
-   If discussing figures from an NPC data-checking portal, explain
    exactly what the figure represents. Do not automatically describe
    identified PINs as unique individuals or confirmed victims.
-   Explain that a negative result from an official checker does not
    necessarily prove that a person was never exposed.
-   Do not show real leaked records, PhilHealth PINs, patient details,
    or screenshots containing personal information.

### 6.4 Legal and policy context

The content may explain relevant Philippine frameworks, including:

-   Republic Act No. 10173 --- Data Privacy Act of 2012
-   Its Implementing Rules and Regulations
-   NPC issuances and guidance relevant to personal data breaches
-   Republic Act No. 10175 --- Cybercrime Prevention Act of 2012, where
    relevant
-   Applicable government cybersecurity policies and professional
    standards

Explain these in accessible language and verify the current official
text before publication. Avoid making unsupported conclusions about
legal liability or declaring that a party violated a law unless an
authoritative finding supports that statement.

------------------------------------------------------------------------

## 7. Information Architecture

### Main navigation

-   Home
-   The Investigation
-   Chapters
-   Sources
-   About

### Proposed routes

  Route              Purpose
  ------------------ ----------------------------------------------------
  `/`                Cinematic documentary landing page
  `/investigation`   Main chapter-based documentary
  `/sources`         References, evidence notes, and source archive
  `/about`           Project purpose, creators, and academic disclaimer

The documentary may be implemented as one long-scrolling page with
anchored chapters, rather than separate routes for every chapter.

------------------------------------------------------------------------

## 8. Documentary Experience and Page Requirements

### Chapter 0 --- Opening: After the Breach

**Purpose:** Establish the subject, mood, and central question.

**Content:** - Main title: AFTER THE BREACH - Subtitle: THE MEDUSA
INCIDENT - Tagline: "When public trust meets digital vulnerability." - A
short introduction explaining that the documentary examines the 2023
PhilHealth ransomware incident.

**Visual direction:** - Full-screen cinematic hero - Dark, atmospheric
institutional or server-room imagery - Large condensed title
typography - Subtle film grain and restrained motion - Minimal
navigation and scroll progress

**Primary action:** `BEGIN INVESTIGATION`

### Chapter 1 --- The Institution

**Purpose:** Explain why PhilHealth holds information that deserves
protection.

**Content:** - Brief background about PhilHealth and its public role -
Explain why institutions handling health-related services may process
personal and sensitive personal information - Explain why
confidentiality, integrity, and availability matter

**Visual direction:** - Editorial typography - Institutional imagery -
Highlighted key terms and concise explanatory panels

### Chapter 2 --- The Timeline

**Purpose:** Present the sequence of publicly documented developments.

**Content:** - A chronological timeline of verified incident-related
events - Each entry includes a date, short description, evidence label,
and source link - Include relevant official statements, advisories, and
later updates

**Interaction:** - Expandable timeline entries - Click or tap to reveal
the supporting source and additional context - Evidence labels visible
without opening the entry

**Requirement:** Do not invent missing dates or imply that publication
dates are necessarily the dates an event occurred.

### Chapter 3 --- Understanding Medusa and Ransomware

**Purpose:** Explain ransomware in an understandable, responsible way.

**Content:** - What ransomware is - How ransomware can disrupt systems
and make information inaccessible - Explain that some ransomware
operations also involve data theft or threats to disclose stolen data -
Clarify what is known and not known about the specific PhilHealth
incident

**Interaction:** - A simple, high-level ransomware lifecycle
illustration - Steps must be labeled as a general explanation, not a
verified reconstruction of the PhilHealth attack

**Safety requirement:** Do not provide operational instructions, exploit
details, or an actionable attack guide.

### Chapter 4 --- The Data and the Risk

**Purpose:** Help visitors understand why exposed information matters.

**Content:** - Explain personal information and sensitive personal
information - Describe the potential sensitivity of health-related
information - Explain possible misuse scenarios, such as targeted
phishing, impersonation, fraud, or privacy violations - Clearly label
these scenarios as potential risks, not confirmed outcomes for every
affected person

**Interaction:** - Privacy Risk Explorer - Visitors select a category of
information and see a plain-language explanation of why it should be
protected - Use fictional examples only; do not use real personal
records

### Chapter 5 --- Beyond the Screen: Human Impact

**Purpose:** Connect the technical issue to its possible human
consequences.

**Content:** - Loss of privacy - Anxiety and uncertainty - Potential
exposure to scams or impersonation - Loss of trust in digital services -
Operational disruption and costs for institutions

**Visual direction:** - Human-centered documentary photography -
Restrained storytelling - No fabricated victim profiles, fake
interviews, or sensationalized claims

**Requirement:** Distinguish documented consequences from potential
consequences.

### Chapter 6 --- Responsibility and Accountability

**Purpose:** Explain that cybersecurity requires action at multiple
levels.

**Content:**

**Organizations and data controllers** - Apply appropriate
organizational, physical, and technical security measures - Limit access
to personal information - Maintain backups and incident-response
procedures - Train personnel and review security controls - Follow
applicable breach-management and notification requirements

**Government and regulators** - Establish and enforce relevant privacy
and cybersecurity requirements - Investigate incidents within their
authority - Provide public guidance and appropriate channels for
complaints or concerns

**IT and cybersecurity professionals** - Follow professional ethics and
security best practices - Protect confidentiality - Report
vulnerabilities responsibly - Avoid unauthorized access and misuse of
data

**Individuals** - Use strong, unique passwords - Enable multi-factor
authentication where available - Verify suspicious messages and links -
Avoid sharing leaked information - Report suspicious activity through
appropriate official channels

### Chapter 7 --- What We Can Do Now

**Purpose:** Convert awareness into practical action.

**Content:** - A concise digital safety checklist - Guidance for
recognizing suspicious messages - Advice to use independently accessed
official websites and contact channels - Links to official privacy and
cybersecurity resources

**Interaction:** - Interactive checklist that visitors can mark as
completed - Three-question digital safety challenge - Explanations after
each answer

**Primary call to action:** `TAKE THE 3-MINUTE DIGITAL SAFETY CHALLENGE`

**Secondary call to action:** `EXPLORE OFFICIAL PRIVACY RESOURCES`

### Final Chapter --- After the Breach

**Purpose:** End with a memorable advocacy message.

**Closing message:**

"Technology should make life better, not put our privacy at risk.
Protecting personal information is a shared responsibility."

Include a concise summary of the visitor's practical next steps and a
link to the sources page.

------------------------------------------------------------------------

## 9. Functional Requirements

  -----------------------------------------------------------------------
  ID                      Requirement             Priority
  ----------------------- ----------------------- -----------------------
  FR-01                   Display a cinematic     Must
                          homepage with project   
                          title and entry CTA     

  FR-02                   Provide clear           Must
                          navigation between      
                          documentary chapters    

  FR-03                   Display a scroll        Should
                          progress indicator      

  FR-04                   Present a sourced,      Must
                          chronological incident  
                          timeline                

  FR-05                   Expand timeline entries Should
                          to show details and     
                          sources                 

  FR-06                   Explain ransomware      Must
                          using a general,        
                          non-operational visual  

  FR-07                   Provide an interactive  Should
                          privacy-risk explorer   

  FR-08                   Provide a short digital Must
                          safety quiz with        
                          explanations            

  FR-09                   Display a practical     Must
                          cybersecurity checklist 

  FR-10                   Provide a references    Must
                          page with direct source 
                          links                   

  FR-11                   Support mobile, tablet, Must
                          and desktop layouts     

  FR-12                   Respect reduced-motion  Must
                          preferences             

  FR-13                   Provide clear labels    Must
                          for confirmed,          
                          reported, and           
                          hypothetical content    

  FR-14                   Avoid collecting        Must
                          personal or sensitive   
                          visitor information     
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 10. Non-Functional Requirements

### Performance

-   Optimize images and use modern formats where possible.
-   Avoid unnecessary client-side JavaScript.
-   Lazy-load non-critical imagery.
-   Keep animations smooth without compromising usability.
-   Prefer static rendering for informational content.

### Accessibility

-   Use semantic HTML and logical heading structure.
-   Ensure readable color contrast.
-   Provide keyboard-accessible navigation and interactions.
-   Add meaningful alternative text to informative images.
-   Do not communicate meaning through color alone.
-   Respect `prefers-reduced-motion`.
-   Ensure interactive controls have visible focus states and accessible
    labels.

### Responsiveness

-   Design mobile-first.
-   Ensure timelines and interactive components work with touch.
-   Avoid text that becomes too small on narrow screens.
-   Test common desktop, tablet, and mobile viewport sizes.

### Privacy and security

-   Do not collect personal information.
-   Do not embed leaked datasets or sensitive screenshots.
-   Do not request passwords, PhilHealth PINs, or health information.
-   Use HTTPS in deployment.
-   Keep dependencies updated and avoid unnecessary third-party scripts.

### Reliability

-   All navigation and interactions must work.
-   External source links must be checked before submission.
-   Provide graceful fallbacks if animation or JavaScript is
    unavailable.

------------------------------------------------------------------------

## 11. Visual Design System

### 11.1 Art direction

**Reference direction:** Netflix true-crime documentary, premium
editorial journalism, and cinematic investigative storytelling.

The site should feel serious, immersive, and carefully composed. It
should not resemble a generic cybersecurity dashboard or a typical
school presentation template.

### 11.2 Color palette

  Token                  Hex         Usage
  ---------------------- ----------- ----------------------------------------
  Primary background     `#080808`   Main page background
  Secondary background   `#121212`   Alternate sections and panels
  Elevated surface       `#1A1A1A`   Cards and interactive surfaces
  Primary text           `#EDEBE6`   Headlines and body text
  Secondary text         `#A5A5A5`   Supporting copy
  Accent red             `#B3262D`   Important emphasis and calls to action
  Evidence gold          `#D5A34A`   Evidence and source labels

Use red sparingly. Avoid excessive neon, glowing borders, and
unnecessary gradients.

### 11.3 Typography

-   **Headlines:** Bebas Neue or Oswald
-   **Body:** Inter
-   **Editorial emphasis:** Playfair Display, used selectively
-   **Technical labels:** IBM Plex Mono

Use strong typographic hierarchy, generous spacing, short paragraphs,
and readable line lengths.

### 11.4 Imagery

Preferred imagery: - Cinematic server rooms and data-center
environments - Institutional architecture - Anonymous human
silhouettes - Close-up documentary details - Abstract representations of
information and privacy

Avoid: - Generic hooded hacker stock imagery - Matrix-style code rain -
Fake screenshots of leaked records - Fabricated evidence - Unrelated
cyberattack imagery presented as the actual PhilHealth incident

All imagery should be properly licensed, generated, or otherwise
approved for use.

------------------------------------------------------------------------

## 12. Motion and Interaction Direction

Use motion to support the documentary narrative, not to decorate every
element.

### Recommended effects

-   Slow hero image scale or subtle background movement
-   Text reveals as chapters enter the viewport
-   Restrained parallax on selected imagery
-   Timeline progress animation
-   Smooth transitions between chapter states
-   Subtle hover and focus feedback
-   Short transitions for quiz feedback and expandable panels

### Suggested libraries

-   **GSAP + ScrollTrigger:** Complex scroll-driven storytelling
-   **Framer Motion:** Component transitions and small interface
    interactions
-   **Lenis:** Optional smooth scrolling; only use if it does not harm
    accessibility or native scrolling behavior

### Motion rules

-   Keep animations short and purposeful.
-   Avoid excessive scroll hijacking.
-   Do not hide important content behind animation.
-   Respect reduced-motion preferences.
-   Ensure the website remains usable if animations fail.

------------------------------------------------------------------------

## 13. Technology and Architecture

### 13.1 Proposed stack

  Layer        Technology             Purpose
  ------------ ---------------------- -------------------------------
  Framework    Next.js App Router     Website framework and routing
  Language     TypeScript             Type safety
  Styling      Tailwind CSS           Responsive styling
  Animation    GSAP + ScrollTrigger   Scrollytelling
  UI motion    Framer Motion          Interface transitions
  Icons        Lucide React           Interface icons
  Deployment   Vercel                 Hosting

### 13.2 Architecture approach

Use a mostly static, content-driven architecture. The project does not
require a backend, database, authentication, or user accounts.

-   Use Server Components by default.
-   Use Client Components only for interactive features.
-   Keep documentary content in typed local data files.
-   Separate reusable UI, chapter sections, and interactive components.
-   Store sources alongside the claims they support where practical.

### 13.3 Suggested project structure

``` text
src/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── investigation/
│   │   └── page.tsx
│   ├── sources/
│   │   └── page.tsx
│   └── about/
│       └── page.tsx
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx
│   │   └── ScrollProgress.tsx
│   ├── documentary/
│   │   ├── Hero.tsx
│   │   ├── ChapterSection.tsx
│   │   ├── ChapterNavigation.tsx
│   │   └── ClosingStatement.tsx
│   ├── interactive/
│   │   ├── IncidentTimeline.tsx
│   │   ├── RansomwareExplainer.tsx
│   │   ├── PrivacyRiskExplorer.tsx
│   │   ├── SafetyQuiz.tsx
│   │   └── SafetyChecklist.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── EvidenceLabel.tsx
│       └── SourceLink.tsx
│
├── content/
│   ├── chapters.ts
│   ├── timeline.ts
│   ├── sources.ts
│   ├── facts.ts
│   └── recommendations.ts
│
├── lib/
│   ├── utils.ts
│   └── source-validation.ts
│
└── types/
    └── content.ts
```

------------------------------------------------------------------------

## 14. Content Data Model

Use typed data to keep content organized and make source attribution
consistent.

### Source

``` ts
type Source = {
  id: string;
  title: string;
  publisher: string;
  publishedAt?: string;
  url: string;
  sourceType: "official" | "government" | "news" | "research" | "law";
};
```

### Timeline entry

``` ts
type TimelineEntry = {
  id: string;
  date: string;
  title: string;
  summary: string;
  evidence: "confirmed" | "reported";
  sourceIds: string[];
};
```

### Documentary claim

``` ts
type DocumentaryClaim = {
  id: string;
  text: string;
  classification:
    | "confirmed"
    | "reported"
    | "general-explanation"
    | "hypothetical-risk";
  sourceIds: string[];
};
```

Do not create a claim with an empty source list if it makes an
incident-specific factual assertion.

------------------------------------------------------------------------

## 15. Suggested Advocacy Content

### Key message

A data breach is not just a technical problem. It can create privacy
risks, disrupt services, and weaken public trust.

### Individual actions

1.  Use a different, strong password for every important account.
2.  Enable multi-factor authentication where available.
3.  Verify unexpected messages using official contact details or
    websites accessed independently.
4.  Avoid opening suspicious links or attachments.
5.  Never download, save, or share leaked personal information.
6.  Keep devices, browsers, and applications updated.
7.  Report suspicious activity through appropriate official channels.

### Organizational actions

1.  Apply appropriate technical, physical, and organizational
    safeguards.
2.  Restrict access to personal data based on job responsibilities.
3.  Maintain tested backups and incident-response plans.
4.  Train employees to recognize phishing and social engineering.
5.  Monitor systems and address vulnerabilities.
6.  Follow applicable privacy and breach-notification requirements.
7.  Communicate transparently and responsibly during incidents.

### Call to action

**TAKE THE 3-MINUTE DIGITAL SAFETY CHALLENGE**

Supporting message:

"Learn the risks. Protect your information. Help others stay safe."

------------------------------------------------------------------------

## 16. Sources and Reference Management

Create a dedicated `/sources` page that lists the material used in the
documentary.

Each source entry should include: - Document or article title - Issuing
organization or publisher - Publication date, if available - Direct
URL - Brief explanation of what claim or section it supports

Recommended starting points: - National Privacy Commission (NPC):
official statements, advisories, and relevant updates about the
PhilHealth incident - PhilHealth: official public notices and
advisories - DICT: official cybersecurity advisories and public
guidance - Official Gazette and relevant government repositories:
Philippine laws and regulations - Reputable Philippine news
organizations: independently reported context

Use APA 7th Edition in the group's formal written report. The website
may use concise source cards and inline citations, but should preserve
enough information for readers to trace every important claim.

------------------------------------------------------------------------

## 17. Development Plan

### Phase 1 --- Research and content verification

-   Gather official statements and reliable reporting.
-   Build the incident timeline.
-   Verify dates, figures, and quotations.
-   Label claims by evidence type.
-   Draft the chapter content.

**Deliverable:** Approved research and content dataset.

### Phase 2 --- Project foundation

-   Create the Next.js TypeScript project.
-   Configure Tailwind CSS and fonts.
-   Set up the design tokens and global layout.
-   Create navigation and page routes.

**Deliverable:** Working project shell.

### Phase 3 --- Visual documentary experience

-   Build the hero section.
-   Build chapter layouts and typography.
-   Add imagery and editorial compositions.
-   Implement chapter navigation and scroll progress.

**Deliverable:** Complete static documentary flow.

### Phase 4 --- Interactive features

-   Implement the incident timeline.
-   Implement the general ransomware explainer.
-   Implement the privacy-risk explorer.
-   Implement the safety quiz and checklist.

**Deliverable:** Functional interactive experience.

### Phase 5 --- Motion and polish

-   Add selected GSAP and Framer Motion effects.
-   Add responsive behavior.
-   Optimize images and performance.
-   Add reduced-motion support and accessibility improvements.

**Deliverable:** Polished responsive website.

### Phase 6 --- Quality assurance and deployment

-   Verify all source links.
-   Review every factual claim.
-   Test interactions and navigation.
-   Test desktop, tablet, and mobile.
-   Check accessibility and performance.
-   Deploy to Vercel and prepare the presentation.

**Deliverable:** Published website ready for demonstration.

------------------------------------------------------------------------

## 18. Testing and Acceptance Criteria

Before submission, verify the following:

### Content accuracy

-   [ ] The PhilHealth incident is the central case.
-   [ ] Incident-specific claims have credible sources.
-   [ ] Confirmed facts and reported information are distinguished.
-   [ ] Hypothetical risks are not presented as actual victim outcomes.
-   [ ] No unsupported attack sequence or technical attribution is
    included.
-   [ ] No leaked personal information is displayed.
-   [ ] Legal explanations are checked against official sources.

### Functionality

-   [ ] Homepage CTA navigates to the investigation.
-   [ ] Main navigation works.
-   [ ] Chapter navigation works.
-   [ ] Timeline entries expand and collapse correctly.
-   [ ] Privacy Risk Explorer works on touch and desktop.
-   [ ] Quiz feedback is correct and understandable.
-   [ ] Checklist controls work.
-   [ ] Source links open the intended pages.

### Design and accessibility

-   [ ] Layout works on desktop, tablet, and mobile.
-   [ ] Text is readable and contrast is sufficient.
-   [ ] Keyboard navigation works.
-   [ ] Interactive elements have visible focus states.
-   [ ] Reduced-motion preferences are respected.
-   [ ] No animation blocks access to content.

### Deployment

-   [ ] Production build completes successfully.
-   [ ] No critical console errors remain.
-   [ ] Images are optimized.
-   [ ] Website is accessible through the final deployment URL.
-   [ ] Final URL is included in the group presentation and
    documentation.

------------------------------------------------------------------------

## 19. Risks and Mitigations

  -----------------------------------------------------------------------
  Risk                                Mitigation
  ----------------------------------- -----------------------------------
  Inaccurate or outdated incident     Prioritize official sources and
  details                             verify publication dates

  Confusion between general           Label general explanations clearly
  ransomware behavior and the actual  
  attack                              

  Sensationalized or misleading       Use restrained language and
  storytelling                        evidence labels

  Exposing sensitive information      Never use leaked records or real
                                      personal identifiers

  Heavy animations reduce performance Limit motion and optimize assets

  Poor mobile experience              Design mobile-first and test touch
                                      interactions

  Insufficient development time       Prioritize the core documentary,
                                      timeline, sources, and CTA before
                                      optional effects
  -----------------------------------------------------------------------

------------------------------------------------------------------------

## 20. Final Product Definition

AFTER THE BREACH is a public-facing digital advocacy experience built
around the PhilHealth Medusa ransomware incident. It combines a sourced
case narrative with accessible cybersecurity education and practical
recommendations.

The website must do more than retell what happened. It must help
visitors understand why data privacy matters, recognize the
responsibilities of institutions and technology professionals, and take
meaningful steps to protect personal information.

**Final advocacy statement:**

> The breach may be an event in the past, but the responsibility to
> protect personal information continues. Learn from the incident.
> Protect your data. Respect the privacy of others.
