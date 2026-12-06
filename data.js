"use strict";

/* =========================================================
   Admas University - Bishoftu Campus
   Data file: messages, levels, departments, news, slides
   and history. To change the website's content, edit this
   file only. It must be loaded BEFORE script.js.
   ========================================================= */

const MSG_COURSES_MISSING = "Course details are not yet published. Please contact the Bishoftu Campus for more information.";
const MSG_ADMISSION_MISSING = "Admission requirements are not yet published. Please contact the Bishoftu Campus for more information.";

const levels = [
    { id: "undergraduate", label: "Undergraduate", note: "Bachelor's degree programs" },
    { id: "postgraduate", label: "Postgraduate", note: "Advanced degree programs" },
    {
        id: "tvet", label: "TVET", note: "Technical and vocational programs",
        // shown once under the cards, and inside each TVET pop-up
        admission: {
            title: "Admission requirements (all TVET programs)",
            items: [
                "A certificate of 12th-grade completion, meeting the minimum result set by the Ministry of Labor and Skills for the relevant level.",
                "Two passport-size photographs.",
                "Academic transcripts (grades 9 to 12).",
                "A completed registration application form."
            ]
        }
    },
    {
        id: "distance", label: "Distance Learning", note: "Learn without attending every class",
        admission: { title: "Admission requirements", unpublished: true }
    }
];

/*
  Each department can have:
    title         optional longer name used in the pop-up
    courses       array of { heading, items }, or null when not published
    requirements  array of text    -> shown in the pop-up
                  []               -> section is hidden on purpose
                  null             -> "not yet published" message
                  (leave it out)   -> uses the level's shared requirements, if any
  When you get new information, paste it in here and the
  "not yet published" message goes away by itself.
*/
const departments = [
    // ----- Undergraduate -----
    {
        name: "Accounting and Finance", level: "undergraduate",
        description: "Record keeping, financial reporting and managing money.",
        courses: [{ heading: "Core courses", items: [
            "Financial Accounting", "Management Accounting", "Corporate Finance", "Business Law and Ethics",
            "Taxation", "Auditing", "Public Sector Accounting", "Investment and Portfolio Management"
        ] }],
        requirements: [
            "Successful completion of the Ethiopian Higher Education Entrance Certificate (Grade 12 national exam).",
            "Transfer students from other recognized universities or colleges may also be accepted.",
            "TVET graduates (Level IV) with COC certification may join through a bridging program."
        ]
    },
    {
        name: "Business Management", level: "undergraduate",
        description: "Running organisations, people and operations.",
        courses: [{ heading: "Core courses", items: [
            "Principles of Management", "Organizational Behavior", "Marketing Management", "Business Communication",
            "Operations and Project Management", "Strategic Management", "Human Resource Management", "Business Research Methods"
        ] }],
        requirements: [
            "Completion of the Ethiopian Higher Education Entrance Certificate (Grade 12 national exam).",
            "TVET Level IV graduates with a COC certificate are eligible via bridging programs.",
            "Transfer applicants from accredited higher institutions may be considered."
        ]
    },
    {
        name: "Marketing Management", level: "undergraduate",
        description: "Understanding customers and promoting products and services.",
        courses: [{ heading: "Core courses", items: [
            "Principles of Marketing", "Consumer Behavior", "Digital Marketing Strategies", "Sales and Promotion Management",
            "Marketing Research", "Brand Management", "International Marketing", "Strategic Marketing Planning"
        ] }],
        requirements: [
            "Completion of the Ethiopian Higher Education Entrance Certificate (Grade 12 national exam).",
            "TVET Level IV graduates with COC certificate may enter via bridging program.",
            "Transfer from other accredited institutions is allowed under university policy."
        ]
    },
    {
        name: "Computer Science", level: "undergraduate",
        description: "Programming, networks and databases.",
        courses: [{ heading: "Core courses", items: [
            "Introduction to Programming (Python, Java)", "Data Structures and Algorithms", "Database Management Systems",
            "Operating Systems", "Computer Networks", "Software Engineering", "Web Development", "Cybersecurity",
            "Artificial Intelligence and Machine Learning", "Mobile Application Development"
        ] }],
        requirements: [
            "Completion of Ethiopian Higher Education Entrance Certificate (Grade 12 national exam).",
            "TVET Level IV graduates with a COC certificate may apply through a bridging program.",
            "Transfer students from accredited institutions are eligible per university policy."
        ]
    },
    {
        name: "Educational Planning and Management (EDPM)", level: "undergraduate",
        description: "Leading and managing schools, and planning and evaluating education policy.",
        courses: [{ heading: "Key courses", items: [
            "Introduction to Educational Planning", "School Leadership and Supervision", "Education Policy and Reform",
            "Educational Psychology", "Principles of Management in Education", "Monitoring and Evaluation in Education",
            "Curriculum Studies", "Research Methods in Education", "Educational Statistics", "Senior Research Project"
        ] }],
        requirements: [
            "Completion of preparatory education (Grade 12) and passing the Ethiopian university entrance exam.",
            "Diploma graduates with relevant qualifications may join through the advanced standing program."
        ]
    },
    {
        name: "Economics", level: "undergraduate",
        description: "How economies, markets and people's choices work.",
        courses: [{ heading: "Key courses", items: [
            "Microeconomics", "Macroeconomics", "Mathematics for Economists", "Public Finance", "Development Economics",
            "International Economics", "Econometrics", "Environmental Economics", "Project Planning and Analysis",
            "Research Methods and Senior Thesis"
        ] }],
        requirements: [
            "Successful completion of Grade 12 with a passing score on the Ethiopian university entrance exam.",
            "Diploma holders in related fields may enter through an advanced standing scheme."
        ]
    },
    {
        name: "Agricultural Economics", level: "undergraduate",
        description: "Economics applied to farming, food and rural markets.",
        courses: [{ heading: "Key courses", items: [
            "Principles of Agricultural Economics", "Farm Management", "Natural Resource Economics", "Agribusiness Management",
            "Rural Development", "Quantitative Methods in Economics", "Development Economics", "Project Planning and Evaluation",
            "Food Policy and Trade", "Senior Research Project"
        ] }],
        requirements: [
            "Completion of secondary education with a passing grade on the Ethiopian university entrance exam.",
            "TVET diploma holders in related areas may qualify through a bridging or advanced standing program."
        ]
    },
    {
        name: "Rural Development and Agricultural Extension", level: "undergraduate",
        title: "Bachelor of Arts in Rural Development and Agricultural Extension",
        description: "Supporting rural communities and sharing farming knowledge.",
        courses: [{ heading: "Key courses", items: [
            "Introduction to Rural Development", "Principles of Agricultural Extension", "Community Mobilization and Participation",
            "Communication for Development", "Gender and Development", "Project Planning and Management",
            "Natural Resource Management", "Monitoring and Evaluation", "Development Policy and Strategy", "Senior Research Project"
        ] }],
        requirements: [
            "Successful completion of preparatory education with a qualifying university entrance score.",
            "Relevant TVET diploma (10+3 or Level 4) holders may be eligible through bridging programs."
        ]
    },

    // ----- Postgraduate -----
    {
        name: "Accounting and Finance", level: "postgraduate",
        title: "MSc in Accounting and Finance",
        description: "Advanced accounting, auditing and financial management.",
        courses: [
            { heading: "Year 1, semester I", items: [
                "Advanced Financial Accounting (IFRS and Local GAAP)", "Managerial Economics with Ethiopian Case Studies",
                "Quantitative Techniques for Finance", "Corporate Financial Management"
            ] },
            { heading: "Year 1, semester II", items: [
                "Cost and Management Accounting", "Public Financial Management (PFM) in Ethiopia",
                "Financial Markets and Institutions in Ethiopia", "Research Methods in Accounting and Finance"
            ] },
            { heading: "Year 2, semester I", items: [
                "International Accounting Standards (IFRS and IPSAS)", "Investment and Portfolio Management",
                "Taxation and Fiscal Policy in Ethiopia", "Business Ethics and Corporate Governance"
            ] },
            { heading: "Year 2, semester II", items: [
                "Elective course (choose one): Forensic Accounting and Fraud Prevention; Finance for NGOs and Development Projects; Islamic Finance and Alternative Financing",
                "Thesis or graduate research project, focused on a relevant Ethiopian financial, public, or private sector issue"
            ] }
        ],
        requirements: [] // not provided, so the section is left out
    },
    {
        name: "Computer Science", level: "postgraduate",
        title: "MSc in Computer Science",
        description: "Advanced computing, research and software systems.",
        courses: [{ heading: "Core courses", items: [
            "Advanced Algorithms and Data Structures", "Artificial Intelligence and Machine Learning", "Advanced Database Systems",
            "Research Methodology in Computer Science", "Software Engineering and Design Patterns",
            "Computer Networks and Cybersecurity", "Cloud Computing and Distributed Systems", "Big Data Analytics"
        ] }],
        requirements: [
            "Bachelor's degree in Computer Science, Software Engineering, Information Systems, or a related field.",
            "Minimum GPA as required by the Ministry of Education or the university's graduate admissions committee.",
            "Passing score on the university's entrance exam for postgraduate study."
        ]
    },
    {
        name: "Master of Business Administration (MBA)", level: "postgraduate",
        description: "Advanced business, leadership and strategy.",
        courses: [{ heading: "Core courses", items: [
            "Managerial Economics", "Financial Management", "Marketing Strategy", "Organizational Behavior and Leadership",
            "Strategic Management", "Research Methods for Business", "Operations and Supply Chain Management",
            "Entrepreneurship and Innovation"
        ] }],
        requirements: [
            "Bachelor's degree in any discipline from an accredited institution.",
            "Minimum GPA as required by the Ministry of Education or university policy.",
            "Professional work experience is an added advantage.",
            "Pass the Admas University postgraduate entrance exam."
        ]
    },
    {
        name: "Project Management", level: "postgraduate",
        title: "Master of Science in Project Management",
        description: "Planning, running and delivering projects.",
        courses: [{ heading: "Core courses", items: [
            "Project Planning and Scheduling", "Project Cost and Financial Management", "Risk Management and Quality Assurance",
            "Contract and Procurement Management", "Organizational Behavior and Team Leadership",
            "Project Monitoring and Evaluation", "Research Methods in Project Management", "Strategic Project Management"
        ] }],
        requirements: [
            "Bachelor's degree from an accredited institution (any relevant field).",
            "Minimum GPA as per the Ministry of Education or university policy.",
            "Relevant work experience is preferred but not mandatory.",
            "Pass the entrance examination administered by Admas University."
        ]
    },

    // ----- TVET (courses not published; admission is shared, see levels) -----
    { name: "Accounting and Finance", level: "tvet", description: "Practical bookkeeping and finance skills.", courses: null },
    { name: "Marketing and Sales Management", level: "tvet", description: "Practical skills in selling and marketing.", courses: null },
    { name: "Hardware and Networking Servicing", level: "tvet", description: "Repairing computers and setting up networks.", courses: null },
    { name: "Hotel Management", level: "tvet", description: "Running hotel and hospitality services.", courses: null },

    // ----- Distance learning (nothing published yet) -----
    { name: "Business Management", level: "distance", description: "Running organisations, people and operations.", courses: null },
    { name: "Educational Planning and Management (EDPM)", level: "distance", description: "Leading and managing schools, and planning and evaluating education policy.", courses: null },
    { name: "Marketing Management", level: "distance", description: "Understanding customers and promoting products and services.", courses: null },
    { name: "Economics", level: "distance", description: "How economies, markets and people's choices work.", courses: null },
    { name: "Accounting and Finance", level: "distance", description: "Record keeping, financial reporting and managing money.", courses: null }
];

// Real announcements. To add one, copy an item and change the words.
//   tag, title, text   -> shown on the card
//   date               -> short date on the card (optional)
//   image, imageAlt    -> picture saved in the "images" folder (optional)
//   details            -> if present, "Read more" opens a pop-up with these lines
//   link, linkText     -> used instead when there are no details
const newsItems = [
    {
        tag: "Registration",
        title: "Registration is open for the new semester",
        text: "New students can sign up with the registration form on this page. Choose your program level and department to get started.",
        link: "#register", linkText: "Register now"
    },
    {
        tag: "Computer Science",
        title: "Semester dates for Computer Science students",
        date: "4 Dec 2026",
        dateEC: "25/03/2019 E.C.",
        text: "First-semester classes for 2nd-year and above Computer Science students end on Tahsas 19, and final exams begin on Tahsas 21, 2019 E.C.",
        image: "images/semester-schedule-cs.jpg",
        imageAlt: "Announcement from Admas University Bishoftu Campus to Computer Science students, written in Amharic",
        detailsTitle: "English translation",
        details: [
            "To all 2nd-year and above Day and Evening Computer Science Department students.",
            "First-semester classes for 2019 E.C. began on Meskerem 04, 2019 E.C.",
            "First-semester classes will end on Tahsas 19, 2019 E.C.",
            "Semester final exams will begin on Tahsas 21, 2019 E.C. Please make the necessary preparations in advance."
        ],
        note: "Admas University, Bishoftu Campus"
    },
    {
        tag: "Events",
        title: "Students' question and answer competition",
        date: "8 Dec 2026",
        dateEC: "Hidar 29, 2019 E.C.",
        text: "A question and answer competition between students, held for the 21st Nations, Nationalities and Peoples' Day celebration.",
        image: "images/culture-day-competition.jpg",
        imageAlt: "Poster for the students' question and answer competition at Admas University Bishoftu Campus",
        detailsTitle: "Event details",
        details: [
            "Event: Students' Question and Answer Competition",
            "Celebration: 21st Nations, Nationalities and Peoples' Day",
            "Date: Hidar 29, 2019 E.C.",
            "Organized by Admas University, Bishoftu Campus"
        ]
    },
    {
        tag: "Exams",
        title: "Online model exit exam schedule",
        date: "28 Nov 2026",
        dateEC: "Hidar 19, 2019 E.C.",
        text: "Schedule for the online model exit exam for Business Management at the Bishoftu exam center.",
        image: "images/exit-exam-schedule.jpg",
        imageAlt: "Degree students online model exit exam I schedule",
        detailsTitle: "Schedule",
        details: [
            "Exam: Online Model Exam for Business Management",
            "Date: Saturday, Hidar 19, 2019 E.C.",
            "Morning session: 02:30 to 04:00 (local time)",
            "Afternoon session: 10:00 to 12:00 (local time)",
            "Group-1, Lab-01",
            "Exam center: Bishoftu"
        ]
    },
    {
        tag: "Registrar",
        title: "Notice to all Bishoftu Campus students",
        date: "20 Nov 2026",
        dateEC: "11/03/2019 E.C.",
        text: "Instructions about submitting original documents, collecting remedial results and sending official records from other institutions.",
        image: "images/registrar-notice.jpg",
        imageAlt: "Notice from the Bishoftu Campus Registrar Office, written in Amharic",
        detailsTitle: "English translation",
        details: [
            "Students who have not completed their educational documents and photograph, and students who registered using Grade 12 and remedial results downloaded from the internet, must bring the originals and submit them together with a copy.",
            "Students who took remedial at Admas University Bishoftu Campus and continued to a degree are urged to come to the Registrar's Office in person to check and collect their remedial results.",
            "Degree, remedial and TVET students who came from another institution are urged to have their official records sent."
        ],
        note: "Registrar, Admas University Bishoftu Campus. P.Box-1545"
    }
];

// Put your photos in an "images" folder. A missing photo shows the logo instead.
const slides = [
    { image: "images/slide1.jpg", caption: "Welcome to Admas University" },
    { image: "images/slide2.jpg", caption: "Learning together" },
    { image: "images/slide3.jpg", caption: "Our campus" }
];

const timelineSteps = [
    { label: "October 1998", title: "Training centre", text: "The university began as the Admas Business Training Centre. It started by delivering specialized, six-month short-term programs, catering to the evolving training needs of the community." },
    { label: "Growth", title: "College", text: "In April 1999, the Training Centre underwent a significant upgrade and became a College. This marked the beginning of a period of steady growth and development, as the institution continued to expand its offerings and strengthen its resources, both human and material. By March 2007, the College reached a new milestone and was accredited as a University College. This elevated status allowed Admas to broaden its academic scope and solidify its position as a leading provider of higher education." },
    { label: "Today", title: "University", text: "Admas later earned full university status and now offers undergraduate, postgraduate and TVET programs. As it continues to grow and evolve, its commitment to excellence and its dedication to serving the educational needs of its students remain at the core of its mission. The university's journey is a testament to its resilience and to the profound impact it has had on countless individuals and communities. Today, Admas University stands as a premier institution, dedicated to providing quality education, fostering innovation, and empowering students for professional success." }
];
