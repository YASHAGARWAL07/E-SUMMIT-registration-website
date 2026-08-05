export type ScheduleItem = {
  time: string;
  title: string;
  zone: string;
  details: string;
};

export const festMeta = {
  title: "ENAC 3-Day Innovation & Entrepreneurship Fest",
  organizer: "ENAC - Engineers Network at CURAJ",
  dates: "13-15 September 2026",
  duration: "3 Days",
  venue: "Seminar Hall / Auditorium, Classrooms, Labs, Open Area and Activity Zones inside the campus",
  nature: "Technical, Entrepreneurship, Innovation, Startup, Hackathon, Fun Engagement and Skill Development Fest",
};

export const introduction = [
  "ENAC presents a 3-Day Innovation & Entrepreneurship Fest created to ignite innovation, technical learning, startup culture, creativity, problem-solving, teamwork and leadership among students.",
  "The fest will include a combination of technical events, entrepreneurship-based activities, idea pitching, incubation-level interaction, a hackathon, guest sessions, founder meet, panel discussion and continuous fun engagement activities, spread comfortably across three days to give students more time to build, refine and present their ideas.",
  "This event will help students explore real-world problem solving and will also provide a platform for selected ideas to be presented before incubation representatives, mentors and startup experts.",
];

export const objectives = [
  "Encourage students to solve real-world problems through innovation.",
  "Promote entrepreneurship and startup culture among students.",
  "Provide students a platform to present their ideas and projects.",
  "Organise an extended hackathon for in-depth prototype development.",
  "Conduct a Pitch-e-thon where students can present innovative ideas.",
  "Shortlist strong ideas for the Shark Tank / Incubation Pitch Round.",
  "Connect shortlisted ideas with incubation cells, mentors and founders.",
  "Provide learning through guest sessions, founder meet and panel discussion.",
  "Engage students through fun games, business competitions and technical activities across all three days.",
  "Create a collaborative environment where students from different departments can participate.",
];

export const eventZones = [
  {
    name: "Main Stage Zone",
    sigil: "M",
    tone: "crimson",
    purpose: "Formal and major events",
    events: ["Opening Ceremony", "Guest Sessions", "Alumni Meet", "Founder Meet", "Panel Discussion", "Final Hackathon Presentation", "Shark Tank / Incubation Pitch Round", "Closing Ceremony"],
  },
  {
    name: "Hackathon Zone",
    sigil: "H",
    tone: "verdant",
    purpose: "Extended build from Day 1 evening through Day 2 night",
    events: ["Team allotment", "Problem statement discussion", "Prototype development", "Two mentor reviews", "Progress checkpoints", "Final submission", "Project presentation"],
  },
  {
    name: "Startup & Ideation Zone",
    sigil: "I",
    tone: "azure",
    purpose: "Entrepreneurship and idea development",
    events: ["Ideathon", "Market Research Round", "Pitch-e-thon", "Shortlisting of ideas", "Preparation for the Shark Tank / Incubation Pitch Round"],
  },
  {
    name: "Fun & Engagement Zone",
    sigil: "F",
    tone: "golden",
    purpose: "Active from Day 1 through Day 3",
    events: ["Fun games", "Technical games", "Business games", "Picture stand", "Startup wall", "Presentation corner", "Crowd engagement activities"],
  },
];

export const majorEvents = [
  { title: "Opening Ceremony", day: "Day 1", zone: "Main Stage", detail: "Welcome address, introduction of ENAC, objectives of the fest and official inauguration." },
  { title: "Alumni Meet / Guest Interaction", day: "Day 1", zone: "Main Stage", detail: "Interaction with alumni or an invited guest." },
  { title: "Guest Sessions", day: "Day 1 & Day 2", zone: "Main Stage", detail: "Innovation, entrepreneurship, startups, technology, careers, incubation, product building and industry expectations." },
  { title: "Extended Hackathon", day: "Day 1 - Day 2", zone: "Hackathon Zone", detail: "Approximately 30 hours of real-world problem solving, prototype development, mentor reviews and final submission." },
  { title: "Ideathon", day: "Programme event", zone: "Startup & Ideation Zone", detail: "A focused entrepreneurship and idea-development challenge for emerging founders." },
  { title: "Market Research Round", day: "Day 1", zone: "Startup Zone", detail: "Teams validate ideas through user need, feasibility and competitor study." },
  { title: "Pitch-e-thon", day: "Day 1", zone: "Startup Zone", detail: "Two rounds of short, refined idea pitches leading to shortlisting." },
  { title: "Department-Wise Innovation Sessions", day: "Day 2", zone: "Department Rooms", detail: "Sessions or activities for CSE, ECE, BME and other branches." },
  { title: "Founder Meet", day: "Day 2", zone: "Main Stage", detail: "Interaction with a founder or startup person about the startup journey and challenges." },
  { title: "Shark Tank / Incubation Pitch Round", day: "Day 3", zone: "Main Stage", detail: "Shortlisted Pitch-e-thon teams pitch before incubation cells and mentors." },
  { title: "Panel Discussion", day: "Day 3", zone: "Main Stage", detail: "Discussion with faculty, alumni, founders, incubation representatives and mentors." },
  { title: "Final Hackathon Presentations", day: "Day 3", zone: "Main Stage", detail: "Hackathon teams present their projects before judges." },
  { title: "Closing Ceremony & Prize Distribution", day: "Day 3", zone: "Main Stage", detail: "Results, prizes, certificates, vote of thanks and group photo." },
];

export const schedules: Array<{ day: string; date: string; theme: string; events: ScheduleItem[] }> = [
  {
    day: "I",
    date: "13 September",
    theme: "Think, Learn, Build and Innovate",
    events: [
      { time: "9:00 AM - 10:00 AM", title: "Registration & Welcome Desk", zone: "Entry Area", details: "Participant registration, team confirmation, badge distribution and event guidance." },
      { time: "10:00 AM - 10:30 AM", title: "Opening Ceremony", zone: "Main Stage", details: "Welcome address, introduction of ENAC, objective of the fest and official inauguration." },
      { time: "10:30 AM - 11:15 AM", title: "Alumni Meet / Guest Interaction", zone: "Main Stage", details: "Interaction with alumni or invited guest." },
      { time: "11:15 AM - 11:30 AM", title: "Fest Briefing", zone: "Main Stage", details: "Explanation of rules, event flow, venues and volunteer support." },
      { time: "11:30 AM - 12:30 PM", title: "Guest Session 1", zone: "Main Stage", details: "Innovation, entrepreneurship, startups, technology or career guidance." },
      { time: "12:30 PM - 1:30 PM", title: "Pitch-e-thon Round 1", zone: "Startup Zone", details: "Teams give a short refined pitch of their idea." },
      { time: "1:30 PM - 2:30 PM", title: "Lunch Break", zone: "Common Area", details: "Lunch and networking." },
      { time: "2:30 PM - 3:00 PM", title: "Hackathon Orientation", zone: "Hackathon Zone", details: "Rules, problem statements, judging criteria and submission format." },
      { time: "3:00 PM", title: "Hackathon Begins", zone: "Hackathon Zone", details: "Official start of the extended hackathon; runs through Day 2 night." },
      { time: "3:00 PM - 4:00 PM", title: "Market Research Round", zone: "Startup Zone", details: "Teams validate ideas through user need, feasibility and competitor study." },
      { time: "3:00 PM onwards", title: "Fun & Engagement Zone Opens", zone: "Fun Zone", details: "Parallel fun activities begin and continue throughout the fest." },
      { time: "4:00 PM - 5:00 PM", title: "Pitch-e-thon Round 2", zone: "Startup Zone", details: "Teams give a short refined pitch of their idea." },
      { time: "5:00 PM - 6:00 PM", title: "Mentor Review 1", zone: "Hackathon / Startup Zone", details: "Mentors guide hackathon and Pitch-e-thon teams." },
      { time: "6:00 PM - 7:00 PM", title: "Tea Break + Networking", zone: "Common Area", details: "Refreshment and informal interaction." },
      { time: "7:00 PM - 8:00 PM", title: "Dinner Break", zone: "Common Area", details: "Dinner for participants, volunteers and faculty coordinators." },
      { time: "8:00 PM - 11:00 PM", title: "Hackathon Work Phase 1", zone: "Hackathon Zone", details: "Prototype, model, app, website, circuit, PPT or business solution development." },
      { time: "11:00 PM - 11:30 PM", title: "Progress Checkpoint", zone: "Hackathon Zone", details: "Teams update mentors about progress." },
      { time: "11:30 PM onwards", title: "Overnight Hackathon - Night 1", zone: "Hackathon Zone", details: "Teams continue working under faculty and volunteer supervision." },
    ],
  },
  {
    day: "II",
    date: "14 September",
    theme: "Build, Collaborate and Grow",
    events: [
      { time: "6:00 AM - 7:00 AM", title: "Refreshment & Rest Break", zone: "Hackathon Zone", details: "Freshen-up break for overnight hackathon teams." },
      { time: "7:00 AM - 9:00 AM", title: "Continued Hackathon Work + Breakfast", zone: "Hackathon Zone", details: "Teams resume prototype work; breakfast served in shifts." },
      { time: "9:00 AM - 10:00 AM", title: "Team Progress Check", zone: "Hackathon Zone", details: "Attendance and progress review by mentors and coordinators." },
      { time: "10:00 AM - 11:00 AM", title: "Guest Session 2", zone: "Main Stage", details: "Session on startups, incubation, product building or industry expectations." },
      { time: "10:00 AM onwards", title: "Fun Activities Continue", zone: "Fun Zone", details: "Picture stand, games, business activities and presentation corner continue." },
      { time: "11:00 AM - 12:00 PM", title: "Department-Wise Innovation Sessions", zone: "Classrooms / Department Rooms", details: "Sessions or activities for CSE, ECE, BME and other branches." },
      { time: "12:00 PM - 1:00 PM", title: "Founder Meet", zone: "Main Stage", details: "Interaction with a founder or startup person about startup journey and challenges." },
      { time: "1:00 PM - 2:00 PM", title: "Lunch Break", zone: "Common Area", details: "Lunch for participants, guests, faculty and volunteers." },
      { time: "2:00 PM - 3:00 PM", title: "Mentor Review 2", zone: "Hackathon / Startup Zone", details: "Second round of mentor guidance for hackathon and Pitch-e-thon teams." },
      { time: "3:00 PM - 4:00 PM", title: "Business Quiz", zone: "Fun Zone", details: "Quiz on startups, founders, brands and business terms." },
      { time: "4:00 PM - 5:00 PM", title: "Salesmanship / Startup Promotion", zone: "Fun Zone", details: "Participants sell a random product or promote a given startup idea." },
      { time: "5:00 PM - 6:00 PM", title: "Debate / Open Discussion", zone: "Fun Zone", details: "Discussion on startups, AI, technology and innovation topics." },
      { time: "6:00 PM - 7:00 PM", title: "Treasure Hunt", zone: "Campus Area", details: "Team-based clue-solving across selected campus locations." },
      { time: "7:00 PM - 8:00 PM", title: "Dinner Break", zone: "Common Area", details: "Dinner for participants, volunteers and faculty coordinators." },
      { time: "8:00 PM - 9:00 PM", title: "Final Hackathon Work Phase", zone: "Hackathon Zone", details: "Last working stretch before the hackathon closes." },
      { time: "9:00 PM", title: "Hackathon Ends", zone: "Hackathon Zone", details: "Official end of the extended hackathon." },
      { time: "9:00 PM - 9:30 PM", title: "Final Submission", zone: "Hackathon Zone", details: "Teams submit PPT, prototype or demo, report and required files." },
      { time: "9:30 PM onwards", title: "Rest & Preparation for Day 3", zone: "Common Area / Rest Area", details: "Teams rest and prepare for final presentations." },
    ],
  },
  {
    day: "III",
    date: "15 September",
    theme: "Execute, Pitch, Present and Celebrate",
    events: [
      { time: "9:00 AM - 10:00 AM", title: "Morning Assembly & Team Check", zone: "Hackathon / Main Stage", details: "Attendance, final checks and briefing for presentation day." },
      { time: "10:00 AM - 11:00 AM", title: "Final Hackathon Presentations", zone: "Main Stage", details: "Hackathon teams present their projects before judges." },
      { time: "11:00 AM - 12:00 PM", title: "Shark Tank / Incubation Pitch Round", zone: "Main Stage", details: "Shortlisted Pitch-e-thon teams pitch before incubation cells and mentors." },
      { time: "12:00 PM - 1:00 PM", title: "Panel Discussion", zone: "Main Stage", details: "Discussion with faculty, alumni, founders, incubation representatives and mentors." },
      { time: "1:00 PM - 2:00 PM", title: "Lunch Break", zone: "Common Area", details: "Lunch for participants, guests, faculty and volunteers." },
      { time: "2:00 PM - 3:00 PM", title: "Parallel Event Finals", zone: "Fun Zone", details: "Finals of K-Map / Logic Gate Challenge and Minute Pitch." },
      { time: "3:00 PM - 4:00 PM", title: "Guess the Business - Finals", zone: "Fun Zone", details: "Final round of the business awareness game." },
      { time: "4:00 PM - 5:00 PM", title: "Presentation Corner Showcase Judging", zone: "Startup Zone", details: "Judging of posters, models, prototypes and projects on display." },
      { time: "5:00 PM - 6:15 PM", title: "Closing Ceremony & Prize Distribution", zone: "Main Stage", details: "Result declaration, prize distribution, certificates, vote of thanks and group photo." },
      { time: "6:15 PM onwards", title: "Group Photo & Networking", zone: "Main Stage / Common Area", details: "Informal networking and closing photographs." },
    ],
  },
];

export const hackathon = {
  objective: "Encourage students to solve real-world problems by developing working prototypes, apps, websites, hardware models, circuits, simulations or business-oriented solutions.",
  duration: "Approximately 30 hours - 3:00 PM on Day 1 to 9:00 PM on Day 2",
  teamSize: "2 to 4 members per team",
  themes: ["Rural innovation", "Health-tech", "AI/ML solutions", "Smart campus", "Women safety", "Sustainability", "Low-cost engineering solutions", "Student productivity", "Assistive technology", "IoT-based solutions", "Entrepreneurship-based solutions"],
  submissions: [
    ["PPT", "Problem, solution, features, technology used, market scope and future plan"],
    ["Prototype", "App, website, hardware model, circuit, simulation or working demo"],
    ["Report", "Short explanation of idea and implementation"],
    ["Pitch", "3-5 minute final presentation on Day 3"],
    ["Demo", "Live demo or video demo"],
  ],
  criteria: [["Innovation", 20], ["Real-world usefulness", 20], ["Technical implementation", 20], ["Feasibility", 15], ["Presentation and pitching", 15], ["Teamwork", 10]] as Array<[string, number]>,
  overnight: [
    ["8:00 PM - 11:00 PM (Day 1)", "Prototype development and idea execution"],
    ["11:00 PM - 11:30 PM (Day 1)", "Progress checkpoint"],
    ["11:30 PM - 1:00 AM (Night 1)", "Mentor guidance and doubt clearing"],
    ["1:00 AM - 6:00 AM (Night 1)", "Overnight work phase"],
    ["6:00 AM - 7:00 AM (Day 2)", "Refreshment and rest break"],
    ["7:00 AM - 9:00 AM (Day 2)", "Breakfast and resumption of work"],
    ["2:00 PM - 8:00 PM (Day 2)", "Refinement, testing and demo setup between mentor review and dinner"],
    ["8:00 PM - 9:00 PM (Day 2)", "Final development and submission preparation"],
    ["9:00 PM (Day 2)", "Hackathon ends"],
  ],
};

export const pitchTrack = {
  flow: [
    ["Day 1", "Pitch-e-thon", "Teams present a short refined pitch."],
    ["Day 2", "Shortlisting", "Judges shortlist the strongest and most promising ideas during Mentor Review 2."],
    ["Day 3", "Shark Tank / Incubation Pitch Round", "Shortlisted teams pitch before incubation representatives, startup mentors, faculty experts and invited judges."],
    ["Possible support", "Next steps", "Mentorship, incubation support, prototype guidance, networking, resources or possible funding according to interest and evaluation."],
  ],
  eligibility: "Only shortlisted teams from Pitch-e-thon qualify for the Shark Tank / Incubation Pitch Round.",
  panel: ["Incubation representatives from different colleges", "Startup founders", "Faculty members", "Alumni entrepreneurs", "Industry mentors", "ENAC judging panel"],
  format: [["Idea Pitch", "5 minutes"], ["Question and Answer", "3-5 minutes"], ["Panel Feedback", "2 minutes"]],
  mustInclude: ["Problem statement", "Proposed solution", "Target users", "Market need or social impact", "Competitor analysis", "Innovation factor", "Revenue or implementation model", "Prototype or demo, if available", "Support required from incubation cell", "Future scope"],
  criteria: [["Problem Identification", 20], ["Innovation and Creativity", 20], ["Feasibility", 15], ["Market / Social Impact", 15], ["Business or Implementation Model", 15], ["Presentation and Clarity", 15]] as Array<[string, number]>,
  outcomes: ["Mentorship", "Incubation support", "Prototype development help", "Networking opportunities", "Startup guidance", "Recommendation for further competitions", "Possible funding depending on interest and evaluation"],
  disclaimer: "Funding is not guaranteed. It depends on the quality, feasibility, scalability and potential of the idea.",
};

export const engagementEvents = [
  { title: "Picture Stand", cadence: "All three days", detail: "An ENAC-branded photo booth with fest banner, props and social media hashtags.", items: ["Future Founder", "Hackathon Survivor", "Built at ENAC", "I Pitched My Idea", "Engineer in Progress", "Startup Mode ON"] },
  { title: "Presentation Corner", cadence: "Open all three days", detail: "A dedicated display for ideas, posters, models, prototypes and projects.", items: ["Mini projects", "Working models", "Research posters", "Startup ideas", "Circuit models", "App or website demos", "AI/ML ideas", "IoT solutions", "Healthcare or rural innovation"] },
  { title: "Startup Wall / Idea Wall", cadence: "All three days", detail: "A shared wall that encourages students to think creatively.", items: ["Startup ideas", "Problems to solve", "Innovation thoughts", "Business ideas", "Social problem statements", "Tech quotes"] },
  { title: "K-Map / Logic Gate Challenge", cadence: "Heats Day 2, final Day 3", detail: "A technical game for ECE, CSE and electronics-interested students, decided by accuracy and time.", items: ["Logic gate identification", "Truth tables", "Boolean expressions", "K-Map simplification", "Circuit output prediction"] },
  { title: "Guess the Business", cadence: "Day 2 & Day 3", detail: "A business and startup awareness game.", items: ["Logo", "Tagline", "Founder", "Product", "Business model", "Rapid-fire clues"] },
  { title: "Startup Promotion Challenge", cadence: "Day 2", detail: "Teams prepare and present a short promotion strategy for a random product, idea or service.", items: ["Product name", "Target customers", "Problem solved", "Catchy tagline", "Marketing strategy", "Why people should use it"] },
  { title: "Salesmanship Competition", cadence: "Day 2", detail: "Participants creatively sell a random daily-use product before judges or an audience.", items: ["Confidence", "Creativity", "Communication", "Convincing power", "Entertainment value"] },
  { title: "Business Quiz", cadence: "Day 2", detail: "Knowledge of startups, companies, founders, business terms, products and entrepreneurship.", items: ["Indian startups", "Famous founders", "Company logos", "Business terms", "Product identification", "Funding and valuation", "Rapid fire"] },
  { title: "Treasure Hunt", cadence: "Day 2 evening", detail: "A team-based clue-solving activity around selected campus areas with volunteer support.", items: ["ENAC", "Engineering", "Technology", "College locations", "Startups", "Famous inventors", "Logic puzzles"] },
  { title: "Debate / Open Discussion", cadence: "Day 2", detail: "Discussion on startups, AI, technology and innovation.", items: ["AI and jobs", "Startups vs placements", "Rural innovation", "Technology dependence", "Real-world college projects"] },
  { title: "Minute Pitch", cadence: "Heats Day 1/2, final Day 3", detail: "Participants get one minute to pitch an idea, product or solution.", items: ["Problem", "Solution", "Target users", "Usefulness", "Strong closing line"] },
  { title: "Fun Team Games", cadence: "Day 1 through Day 3", detail: "Parallel team activities listed for continuous engagement throughout the fest.", items: [] },
];

export const schoolProgram = {
  audience: "Classes IX to XII",
  purpose: "Encourage innovation, creativity and scientific thinking among young learners.",
  note: "These events are conducted separately from university events and are intended only for school participants.",
  events: ["Science Model Competition", "Poster Making Competition", "Quiz Competition", "Coding and Logical Thinking Challenges", "Creative Problem-Solving Competition", "Treasure Hunt", "Fun Team Games", "Picture Stand", "Other educational and recreational activities for Classes IX to XII"],
};

export const volunteerTeams = [
  ["Registration Team", "Registration, attendance, badges and certificates"],
  ["Stage Team", "Anchoring, stage flow, speeches and announcements"],
  ["Technical Team", "Projector, mic, Wi-Fi, laptop setup and presentation support"],
  ["Hackathon Team", "Team allotment, rules, submissions and mentor coordination"],
  ["Pitch-e-thon Team", "Idea registration, judge coordination and shortlisting"],
  ["Shark Tank Team", "Incubation panel coordination and pitch flow"],
  ["Fun Events Team", "Games, quizzes and engagement activities"],
  ["Presentation Corner Team", "Posters, models and project displays"],
  ["Hospitality Team", "Guests, faculty, alumni, founders and incubation representatives"],
  ["Discipline Team", "Crowd management and smooth movement"],
  ["Food Team", "Lunch, dinner, tea and breakfast coordination"],
  ["Social Media Team", "Photos, videos, reels, posts and announcements"],
  ["Decoration Team", "Posters, banners, stage setup, photo booth and startup wall"],
  ["Sponsorship Team", "Sponsorship, funding support and external collaboration"],
  ["Security Coordination Team", "Night movement, entry-exit monitoring and safety support"],
];

export const safetyMeasures = [
  "Faculty advisors and coordinators supervise the event across all three days.",
  "Volunteers are assigned to each zone.",
  "Separate rest areas are arranged for boys and girls during overnight sessions.",
  "Security support is requested for night hours.",
  "A first-aid kit is available at all times.",
  "Late-hour movement is restricted to permitted areas.",
  "Attendance and team records are maintained daily.",
  "Volunteers guide treasure hunt and movement-based activities.",
  "Electrical equipment is used under supervision.",
  "Venue cleanliness is maintained throughout the fest.",
];

export const prizeCategories = [
  { title: "Hackathon", items: ["Best Hackathon Project", "Most Innovative Technical Solution", "Best Real-World Problem Solution", "Best Beginner Team", "Best Prototype", "Best Presentation"] },
  { title: "Pitch-e-thon & Shark Tank / Incubation Pitch", items: ["Best Startup Idea", "Best Social Impact Idea", "Best Business Model", "Best Incubation-Ready Idea", "Best Pitch", "Most Scalable Idea"] },
  { title: "Parallel Events", items: ["Salesmanship Competition", "Guess the Business", "Startup Promotion Challenge", "Business Quiz", "Treasure Hunt", "Debate", "K-Map / Logic Gate Challenge", "Best Presentation Corner Project"] },
];

export const expectedOutcomes = [
  "Practical exposure to innovation and entrepreneurship.",
  "Experience in building prototypes through an in-depth extended hackathon.",
  "Confidence in pitching ideas before judges and mentors.",
  "Knowledge about startups, incubation and business models.",
  "Interaction with founders, alumni and industry mentors.",
  "Opportunity to present ideas before incubation representatives.",
  "Possible mentorship, incubation support or funding for selected ideas.",
  "Improved teamwork, communication and leadership skills.",
  "Increased participation in technical and entrepreneurship activities across three full days.",
  "Stronger innovation culture within the campus.",
];

export const conclusion = [
  "The ENAC 3-Day Innovation & Entrepreneurship Fest combines learning, innovation, entrepreneurship, technical development, pitching, fun engagement and networking across three well-paced days.",
  "The extended two-night hackathon gives students time to build real solutions in depth, while the Pitch-e-thon and Shark Tank / Incubation Pitch Round connect promising ideas with mentors and incubation opportunities.",
  "Continuous fun and engagement activities keep the wider student community involved throughout all three days.",
];

export const programmeContributors = [
  ["Alumni / Invited Guest", "Day 1 interaction"],
  ["Guest Session Contributors", "Day 1 and Day 2"],
  ["Founder / Startup Person", "Founder Meet on Day 2"],
  ["Incubation Representatives & Mentors", "Pitch review and Day 3 panel"],
  ["Faculty & Department Teams", "Innovation sessions and supervision"],
];

export const faqs = [
  ["How long is the fest?", "ENAC E-Summit is a three-day Innovation & Entrepreneurship Fest."],
  ["Where will activities take place?", "Across the CURAJ campus in the seminar hall or auditorium, classrooms, labs, open areas and dedicated activity zones."],
  ["How large can a hackathon team be?", "Hackathon teams can include 2 to 4 members."],
  ["Who reaches the Shark Tank / Incubation Pitch Round?", "Only teams shortlisted from Pitch-e-thon qualify for the Day 3 Shark Tank / Incubation Pitch Round."],
  ["Is possible funding guaranteed?", "No. Support depends on the quality, feasibility, scalability and potential of each idea."],
  ["Are there activities for school students?", "Yes. A separate programme is proposed for Classes IX to XII."],
  ["Where can I register?", "Use the Registration portal to create your festival profile and select your primary activity zone."],
];
