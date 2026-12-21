
export type Card = { kicker: string; title: string; text: string; image?: string; alt?: string; points?: string[] };

export const programs: Card[] = [
  { kicker: "Ages 6 to 12", title: "Children Program", text: "Confident English, four skills, projects and play.", image: "/images/home/home-children-program.webp", alt: "Children Program" },
  { kicker: "Age 14+", title: "General English", text: "Beginner to Advanced, full time or part time.", image: "/images/home/home-general-english.webp", alt: "General English Program" },
  { kicker: "Age 10+", title: "Computer Skills", text: "Typing, Office, coding and internet safety.", image: "/images/home/home-computer-skills.webp", alt: "Computer and Digital Skills" },
];

export const academicPrograms: Card[] = [
  { kicker: "Ages 6 to 12 · Class 16 to 20", title: "Children Program", text: "Four skill English, games, projects, confidence.", image: "/images/academics/academics-children.webp", alt: "Children Program" },
  { kicker: "Age 14+ · Class 16-22", title: "General English", text: "Beginner A1 to Advanced C1, full time or part time.", image: "/images/academics/academics-general-english.webp", alt: "General English" },
  { kicker: "Age 10+ · Class 12-16", title: "Computer Skills", text: "One PC per student. Typing, Office, Scratch, safety.", image: "/images/academics/academics-computer.webp", alt: "Computer Skills" },
];

export const classTimes: Card[] = [
  { kicker: "Mon - Fri", title: "Children", text: "", points: ["Morning 7:30 AM - 11:30 AM", "Afternoon 2:00 PM - 5:00 PM", "Weekend intensive Sat - Sun"] },
  { kicker: "Evening + Weekend", title: "General English", text: "", points: ["Weekday evenings 5:30 PM - 7:30 PM", "Saturday - Sunday mornings", "Full-time or part time tracks"] },
  { kicker: "Flexible", title: "Computer Lab", text: "", points: ["Mon / Wed / Fri or Tue / Thu", "Morning, afternoon, evening labs", "Weekend lab available"] },
];

export const englishLevels: Card[] = [
  { kicker: "A1 - A2", title: "Beginner", text: "Everyday words, basic grammar, clear pronunciation, daily conversation." },
  { kicker: "B1 - B2", title: "Intermediate", text: "Fluency, opinions, paragraph and essay writing, presentations." },
  { kicker: "C1", title: "Advanced", text: "Professional fluency, academic English, exam readiness." },
];

export const values: Card[] = [
  { kicker: "Mission", title: "Quality Education", text: "Provide quality education, develop strong English and digital skills, build discipline and confidence, support deserving students, and deliver learning programs that address the genuine needs of our community." },
  { kicker: "Vision", title: "Ready for the Future", text: "To become a high-quality educational institution that provides knowledge, skills, and opportunities to students, preparing them with confidence for further academic studies, professional careers, and future societal leadership." },
  { kicker: "Values", title: "Character First", text: "", points: ["Discipline and accountability", "Integrity and kindness", "Curiosity and innovation"] },
];

export const enrollSteps = [
  { title: "Inquire and Visit", text: "Send the application inquiry, book a tour, see campus and meet our team." },
  { title: "Free Placement Check", text: "Free level check. Your child joins the right class by ability, not only by age." },
  { title: "Choose Program", text: "Kindergarten, Primary Grades 1 to 6, Secondary Grades 7 to 12, English or Computer Skills." },
  { title: "Choose Schedule", text: "Morning, afternoon, evening or weekend. Choose the time that fits your family." },
  { title: "Application and Confirm", text: "Complete the application with our office. We confirm program, schedule and next step clearly." },
  { title: "Start Learning", text: "Receive uniform and textbooks for one year enrollment, meet teachers and join class with confidence." },
];

export const applicationChecklist = [
  "Parent name and phone number",
  "Child age and grade or program",
  "Preferred schedule: morning, afternoon, evening or weekend",
  "Questions about placement, tuition or scholarships",
];

export const intakeHighlights = [
  "Kindergarten", "Grades 1 to 6", "Grades 7 to 12", "English A1 to C1", "Computer Skills", "Free Placement Check",
];

export const tourSteps = [
  { title: "See Campus", text: "Classrooms, computer lab and safe learning spaces." },
  { title: "Meet Teachers", text: "Talk about your child, level and goals." },
  { title: "Make a Plan", text: "Schedule, tuition and next step, clear and honest." },
];

export const admissionsFacts: Card[] = [
  { kicker: "Placement", title: "By Ability", text: "Free placement test. Students join the right level, not only by age." },
  { kicker: "Tuition", title: "Ask Our Office", text: "Fees by program and level. Contact us for current fees. One-year enrollment includes free uniform and textbooks." },
  { kicker: "Scholarships", title: "Opportunity", text: "Academic Excellence 50-100% tuition reduction. Community Service Award 30% reduction." },
];

export const lifeCards: Card[] = [
  { kicker: "A Love of Learning", title: "A new page. A new discovery, every day.", text: "", image: "/images/student-life/student-life-sport.webp", alt: "Student life" },
  { kicker: "Real-Life Skills", title: "English, computing, communication and teamwork.", text: "", image: "/images/student-life/student-life-skills.webp", alt: "Skills for real world" },
  { kicker: "Every Effort Matters", title: "Celebrating progress together, with family.", text: "", image: "/images/student-life/student-life-awards.webp", alt: "Celebrating progress" },
];

export const outdoorCards: Card[] = [
  { kicker: "Playground", title: "Playground", text: "Safe play, friends, laughter. Children learn to share and lead.", image: "/images/student-life/playground-play.webp", alt: "SNP playground environment" },
  { kicker: "Garden", title: "Garden", text: "Trees, flowers and nature. Children care for living things.", image: "/images/student-life/playground-garden.webp", alt: "SNP school garden environment" },
  { kicker: "Sport", title: "Sport", text: "Football, running and team games. Healthy, confident, disciplined.", image: "/images/student-life/playground-sport.webp", alt: "SNP sport field environment" },
];

export const achievements = [
  { date: "Jun 12, 2026", title: "First Place, Provincial Junior Robotics Challenge", text: "Grade 5 Robotics Team, automated sorting machine, 96% accuracy." },
  { date: "Nov 20, 2025", title: "Siem Reap Bilingual Spelling Bee Champion", text: "Outstanding English and Khmer vocabulary across five rounds." },
  { date: "Mar 15, 2024", title: "Community Leadership Citation", text: "10+ years of accessible community education in Siem Reap." },
];

export const newsStories: Card[] = [
  { kicker: "Sep 1, 2026", title: "Inauguration of Academic Year 2026", text: "SNP officially opens academic year 2026 with a celebratory ceremony.", image: "/images/news/news-academic-year.webp", alt: "SNP academic year opening" },
  { kicker: "Aug 15, 2026", title: "New Computer and STEM Learning Lab", text: "A new 30 workstation computer lab for digital learning.", image: "/images/news/news-computer-lab.webp", alt: "SNP computer learning" },
  { kicker: "Jul 28, 2026", title: "Reading Outreach Reaches Over 300 Children", text: "Student volunteers distribute bilingual books across rural Siem Reap villages.", image: "/images/news/news-reading-outreach.webp", alt: "SNP reading outreach" },
];

export const events = [
  { date: "Oct 5, 2026", title: "Cambodia Cultural Day", text: "Khmer tradition, dance and art by SNP students and teachers." },
  { date: "Nov 15, 2026", title: "Annual Awards Ceremony", text: "Celebrate academic excellence at SNP Main Hall, Siem Reap." },
  { date: "Dec 6, 2026", title: "Open Day and School Tour", text: "Visit SNP, meet teachers, learn about enrollment 2027." },
];

export const libraryCards: Card[] = [
  { kicker: "Read", title: "Story Books", text: "Stories that build imagination and love of reading." },
  { kicker: "Learn", title: "English Books", text: "Reading for every level, simple to advanced." },
  { kicker: "Study", title: "Khmer Books", text: "Khmer language, culture and school learning." },
  { kicker: "Discover", title: "Science and World", text: "Animals, nature, space and our world." },
  { kicker: "Create", title: "Art and Music", text: "Drawing, colour, songs and creative ideas." },
  { kicker: "Grow", title: "Study Corner", text: "Quiet place for homework, research and focus." },
];

export const libraryQuiet: Card[] = [
  { kicker: "Quiet", title: "Quiet Reading", text: "Calm corner, soft light, one book, full focus. Reading time every day." },
  { kicker: "Research", title: "Research Corner", text: "Find answers for class projects. English, Khmer, science and the world." },
  { kicker: "Imagine", title: "Imagination", text: "Stories open new worlds. Children dream, draw and write their own." },
];

export const campusGallery = [
  { src: "/images/campus/campus-main.webp", alt: "SNP campus", caption: "Our Campus" },
  { src: "/images/campus/campus-classroom.webp", alt: "SNP classroom", caption: "Classrooms" },
  { src: "/images/campus/campus-student-life.webp", alt: "SNP student life", caption: "Student Life" },
  { src: "/images/campus/campus-welcome.webp", alt: "Welcome to SNP", caption: "Welcome to SNP" },
];

export type ProgramOption = { value: string; label: string; detail: string; group: string };

export const programOptions: ProgramOption[] = [
  { value: "Kindergarten", label: "Kindergarten", detail: "Play, language and confidence", group: "School Program" },
  { value: "Primary School (Grades 1 to 6)", label: "Primary School", detail: "Grades 1 to 6 · English and Khmer", group: "School Program" },
  { value: "Secondary School (Grades 7 to 12)", label: "Secondary School", detail: "Grades 7 to 12 · Future ready", group: "School Program" },
  { value: "Children Program (Ages 6 to 12)", label: "Children English", detail: "Ages 6 to 12 · Four skills", group: "English and Skills" },
  { value: "General English (Age 14+)", label: "General English", detail: "Age 14+ · Beginner A1 to Advanced C1", group: "English and Skills" },
  { value: "Computer Skills (Age 10+)", label: "Computer Skills", detail: "Age 10+ · Typing, Office, coding, safety", group: "English and Skills" },
];

export const scheduleOptions: ProgramOption[] = [
  { value: "Morning", label: "Morning", detail: "Start the day learning", group: "Preferred Schedule" },
  { value: "Afternoon", label: "Afternoon", detail: "After morning school", group: "Preferred Schedule" },
  { value: "Evening", label: "Evening", detail: "For older students and General English", group: "Preferred Schedule" },
  { value: "Weekend", label: "Weekend", detail: "Saturday and Sunday learning", group: "Preferred Schedule" },
  { value: "Not sure yet", label: "Not sure yet", detail: "Our office will help you choose", group: "Preferred Schedule" },
];

export const k12Pathways: Card[] = [
  { kicker: "Kindergarten", title: "Kindergarten", text: "Play, English and Khmer language, social confidence and a love of learning.", image: "/images/academics/academics-kindergarten.webp", alt: "SNP kindergarten children learning through play" },
  { kicker: "Grades 1 to 6", title: "Primary School", text: "Strong English and Khmer, reading, writing, mathematics, character and confidence.", image: "/images/academics/academics-primary.webp", alt: "SNP primary students reading together" },
  { kicker: "Grades 7 to 12", title: "Secondary School", text: "Knowledge, English, computer skills, teamwork and preparation for the future.", image: "/images/academics/academics-secondary.webp", alt: "SNP secondary students in computer and science learning" },
];

export const libraryActivities = [
  { id: "read", label: "Read", title: "Read every day", text: "Story time, quiet reading and books children love.", points: ["Story Books", "English Books", "Khmer Books", "Reading Corner"] },
  { id: "learn", label: "Learn", title: "Learn new words", text: "Language, vocabulary and knowledge step by step.", points: ["English Levels", "Khmer Language", "Dictionary Skills", "Homework Help"] },
  { id: "study", label: "Study", title: "Study with focus", text: "A calm place for homework, revision and projects.", points: ["Study Corner", "Research Corner", "Class Projects", "Exam Practice"] },
  { id: "discover", label: "Discover", title: "Discover the world", text: "Science, nature, art and imagination open new worlds.", points: ["Science and World", "Art and Music", "Animals and Nature", "Draw and Write"] },
] as const;
