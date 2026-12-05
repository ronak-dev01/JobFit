/*
  JobFit - script.js

  The file has two big parts:
    PART 1 - matching code (dictionary, text cleaning, skill matching, score, suggestions)
    PART 2 - LocalStorage code
    PART 3 - screen code (buttons, forms, showing results)

  The matching code never touches the page, so it is easy to test on its own.
*/


/* =====================================================================
   PART 1: MATCHING CODE
   ===================================================================== */

// The categories, in the order we show them on screen
const CATEGORIES = [
  "Programming Languages",
  "Frontend",
  "Backend",
  "Databases",
  "Data Science and AI",
  "Cloud and DevOps",
  "Tools",
  "Core Computer Science",
  "Soft Skills"
];

// The skill dictionary. To add a new skill, just add one more line here.
// name = the name we show, aliases = other ways people write it.
// caseSensitive is only for names that look like normal English words (like "Go").
const SKILLS = [
  // Programming languages
  { name: "Java", category: "Programming Languages", aliases: [] },
  { name: "Python", category: "Programming Languages", aliases: ["Python3"] },
  { name: "C", category: "Programming Languages", aliases: [], caseSensitive: true },
  { name: "C++", category: "Programming Languages", aliases: ["CPP"] },
  { name: "JavaScript", category: "Programming Languages", aliases: ["JS", "ECMAScript"] },
  { name: "TypeScript", category: "Programming Languages", aliases: [] },
  { name: "PHP", category: "Programming Languages", aliases: [] },
  { name: "Ruby", category: "Programming Languages", aliases: [] },
  { name: "Go", category: "Programming Languages", aliases: ["Golang"], caseSensitive: true },
  { name: "Rust", category: "Programming Languages", aliases: [] },
  { name: "Kotlin", category: "Programming Languages", aliases: [] },
  { name: "Swift", category: "Programming Languages", aliases: [] },
  { name: "C#", category: "Programming Languages", aliases: ["CSharp", "C Sharp"] },

  // Frontend
  { name: "HTML", category: "Frontend", aliases: ["HTML5"] },
  { name: "CSS", category: "Frontend", aliases: ["CSS3"] },
  { name: "React", category: "Frontend", aliases: ["ReactJS", "React.js"] },
  { name: "React Native", category: "Frontend", aliases: [] },
  { name: "Angular", category: "Frontend", aliases: ["AngularJS"] },
  { name: "Vue.js", category: "Frontend", aliases: ["Vue", "VueJS"] },
  { name: "Next.js", category: "Frontend", aliases: ["NextJS"] },
  { name: "Tailwind CSS", category: "Frontend", aliases: ["Tailwind", "TailwindCSS"] },
  { name: "Bootstrap", category: "Frontend", aliases: [] },
  { name: "Redux", category: "Frontend", aliases: [] },

  // Backend
  { name: "Node.js", category: "Backend", aliases: ["NodeJS", "Node JS"] },
  { name: "Express.js", category: "Backend", aliases: ["ExpressJS", "Express JS"] },
  { name: "Spring Boot", category: "Backend", aliases: ["SpringBoot", "Spring-Boot"] },
  { name: "Django", category: "Backend", aliases: [] },
  { name: "Flask", category: "Backend", aliases: [] },
  { name: "FastAPI", category: "Backend", aliases: ["Fast API"] },
  { name: "ASP.NET", category: "Backend", aliases: ["ASP.NET Core"] },
  { name: "REST API", category: "Backend", aliases: ["REST APIs", "RESTful API", "RESTful APIs", "RESTful Web Services"] },
  { name: "GraphQL", category: "Backend", aliases: [] },

  // Databases
  { name: "MySQL", category: "Databases", aliases: [] },
  { name: "PostgreSQL", category: "Databases", aliases: ["Postgres"] },
  { name: "MongoDB", category: "Databases", aliases: ["Mongo"] },
  { name: "SQLite", category: "Databases", aliases: [] },
  { name: "Oracle", category: "Databases", aliases: ["Oracle DB"] },
  { name: "Redis", category: "Databases", aliases: [] },
  { name: "Firebase", category: "Databases", aliases: [] },
  { name: "SQL", category: "Databases", aliases: ["Structured Query Language"] },

  // Data science and AI
  { name: "Machine Learning", category: "Data Science and AI", aliases: ["ML"] },
  { name: "Deep Learning", category: "Data Science and AI", aliases: [] },
  { name: "Natural Language Processing", category: "Data Science and AI", aliases: ["NLP"] },
  { name: "TensorFlow", category: "Data Science and AI", aliases: [] },
  { name: "PyTorch", category: "Data Science and AI", aliases: [] },
  { name: "Pandas", category: "Data Science and AI", aliases: [] },
  { name: "NumPy", category: "Data Science and AI", aliases: [] },
  { name: "Scikit-learn", category: "Data Science and AI", aliases: ["Scikit learn", "sklearn"] },
  { name: "Data Analysis", category: "Data Science and AI", aliases: ["Data Analytics"] },
  { name: "Data Visualization", category: "Data Science and AI", aliases: ["Data Visualisation"] },

  // Cloud and DevOps
  { name: "AWS", category: "Cloud and DevOps", aliases: ["Amazon Web Services"] },
  { name: "Microsoft Azure", category: "Cloud and DevOps", aliases: ["Azure"] },
  { name: "Google Cloud", category: "Cloud and DevOps", aliases: ["GCP", "Google Cloud Platform"] },
  { name: "Docker", category: "Cloud and DevOps", aliases: [] },
  { name: "Kubernetes", category: "Cloud and DevOps", aliases: ["K8s"] },
  { name: "Jenkins", category: "Cloud and DevOps", aliases: [] },
  { name: "GitHub Actions", category: "Cloud and DevOps", aliases: [] },
  { name: "CI/CD", category: "Cloud and DevOps", aliases: ["CICD", "CI CD"] },

  // Tools
  { name: "Git", category: "Tools", aliases: [] },
  { name: "GitHub", category: "Tools", aliases: [] },
  { name: "Linux", category: "Tools", aliases: [] },
  { name: "VS Code", category: "Tools", aliases: ["VSCode", "Visual Studio Code"] },
  { name: "IntelliJ IDEA", category: "Tools", aliases: ["IntelliJ"] },
  { name: "Postman", category: "Tools", aliases: [] },
  { name: "JIRA", category: "Tools", aliases: [] },

  // Core computer science
  { name: "Data Structures", category: "Core Computer Science", aliases: ["Data Structure"] },
  { name: "Algorithms", category: "Core Computer Science", aliases: ["Algorithm"] },
  { name: "Object-Oriented Programming", category: "Core Computer Science", aliases: ["OOP", "OOPs", "Object Oriented Programming"] },
  { name: "DBMS", category: "Core Computer Science", aliases: ["Database Management System", "Database Management Systems"] },
  { name: "Operating Systems", category: "Core Computer Science", aliases: ["Operating System"] },
  { name: "Computer Networks", category: "Core Computer Science", aliases: ["Computer Network", "Computer Networking"] },
  { name: "Software Engineering", category: "Core Computer Science", aliases: [] },

  // Soft skills
  { name: "Communication", category: "Soft Skills", aliases: [] },
  { name: "Leadership", category: "Soft Skills", aliases: [] },
  { name: "Teamwork", category: "Soft Skills", aliases: ["Team Work", "Team Player"] },
  { name: "Problem Solving", category: "Soft Skills", aliases: ["Problem-Solving"] },
  { name: "Critical Thinking", category: "Soft Skills", aliases: [] },
  { name: "Time Management", category: "Soft Skills", aliases: [] },
  { name: "Adaptability", category: "Soft Skills", aliases: ["Adaptable"] }
];

// Weights used for the score
const WEIGHT_REQUIRED = 3;
const WEIGHT_DEFAULT = 2;
const WEIGHT_PREFERRED = 1;

// Phrases that tell us a skill is required or only nice to have
const REQUIRED_PHRASES = ["required", "requirements", "must have", "must-have", "mandatory", "essential", "strong knowledge", "strong understanding", "proficiency in", "proficient in"];
const PREFERRED_PHRASES = ["good to have", "good-to-have", "preferred", "bonus", "nice to have", "nice-to-have", "familiarity with", "a plus", "added advantage"];

// Headings that mean "we are leaving the requirements part now"
const RESET_HEADINGS = ["responsibilities", "about", "benefits", "what you will do", "what you'll do", "perks"];

// Short common words we ignore when looking for other keywords
const STOP_WORDS = ("the and for with you your our are will have has can that this from they their who what when where which about into over such also able " +
  "any all more most other some than then them these those its not but out use used using work working role roles job team teams company experience " +
  "experienced skills skill knowledge strong good great excellent ability abilities years year including include includes etc must should would could " +
  "may might well new need needs looking join help helping across within through both each per while based related relevant required preferred " +
  "requirements responsibilities qualifications candidate candidates position opportunity opportunities environment ensure ensuring understanding " +
  "understand develop developing development building build support provide providing perform performing day time one two three plus least minimum " +
  "degree bachelor bachelors master field applicants apply application benefits salary location full part remote hybrid office hiring responsible " +
  "responsibility proven demonstrated familiarity solid hands-on high quality like new see make making take get ideal looking").split(" ");


// Turn every name and alias into one search term.
// Longer terms go first so "react native" is found before "react".
function buildSearchTerms() {
  const terms = [];
  SKILLS.forEach(function (skill) {
    const allNames = [skill.name].concat(skill.aliases || []);
    allNames.forEach(function (text) {
      terms.push({
        text: text,
        skill: skill,
        caseSensitive: Boolean(skill.caseSensitive) && text === skill.name
      });
    });
  });
  terms.sort(function (a, b) { return b.text.length - a.text.length; });
  return terms;
}

const SEARCH_TERMS = buildSearchTerms();


// Clean the text: lowercase (optional), remove odd punctuation, fix spaces.
// We keep the symbols that are part of tech names: + # . / -
function normalizeText(text, keepCase) {
  let result = String(text || "");
  if (!keepCase) {
    result = result.toLowerCase();
  }
  result = result.replace(/[^a-zA-Z0-9+#./\- ]/g, " "); // line breaks and other symbols become spaces
  result = result.replace(/\s+/g, " ");                  // many spaces become one
  return result.trim();
}

// Put a backslash before characters that mean something special in a regular expression
function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// Look through the text for every skill in the dictionary.
// It returns the skills found, plus the text left over after removing them
// (we use the left over text to find "other keywords").
function scanText(text) {
  let workingText = normalizeText(text, true);
  const foundSkills = [];

  SEARCH_TERMS.forEach(function (term) {
    // The skill must be a whole word or phrase. The character before it and
    // the character after it must not be a letter, number, + or #.
    // This stops "java" matching inside "javascript", and "c" inside "c++" or "css".
    const pattern = "(^|[^a-zA-Z0-9+#.])" + escapeRegExp(term.text) + "(?![a-zA-Z0-9+#])";
    const flags = term.caseSensitive ? "g" : "gi";
    const regex = new RegExp(pattern, flags);

    let foundHere = false;
    workingText = workingText.replace(regex, function (match, before) {
      foundHere = true;
      // Blank out the match so a shorter skill cannot match inside it again
      return before + " ".repeat(match.length - before.length);
    });

    if (foundHere && !foundSkills.includes(term.skill)) {
      foundSkills.push(term.skill);
    }
  });

  return { skills: foundSkills, leftoverText: workingText.toLowerCase() };
}

// Returns the list of dictionary skills found in some text (no duplicates)
function extractSkills(text) {
  return scanText(text).skills;
}

// Skills found in the resume
function extractResumeSkills(resumeText) {
  return extractSkills(resumeText);
}

// Check a line for "required" or "preferred" type phrases.
// Returns 3, 1, or null when there is no phrase.
function getPhraseWeight(lowerLine) {
  if (PREFERRED_PHRASES.some(function (phrase) { return lowerLine.includes(phrase); })) {
    return WEIGHT_PREFERRED;
  }
  if (REQUIRED_PHRASES.some(function (phrase) { return lowerLine.includes(phrase); })) {
    return WEIGHT_REQUIRED;
  }
  return null;
}

// Skills found in the job description, each with a weight (3, 2 or 1)
function extractJobSkills(jobDescription) {
  const weights = {};      // skill name -> weight
  const skillsByName = {}; // skill name -> skill
  let sectionWeight = WEIGHT_DEFAULT;

  function saveWeight(skill, weight) {
    skillsByName[skill.name] = skill;
    // if a skill is mentioned twice, keep the higher weight
    if (!weights[skill.name] || weight > weights[skill.name]) {
      weights[skill.name] = weight;
    }
  }

  // Go line by line. A heading such as "Good to have:" sets the weight
  // for the skills listed under it.
  const lines = String(jobDescription).split(/\n|•|;|\. /);
  lines.forEach(function (rawLine) {
    const line = rawLine.trim();
    if (line === "") return;

    const lowerLine = line.toLowerCase();
    const phraseWeight = getPhraseWeight(lowerLine);
    const skillsInLine = extractSkills(line);
    const wordCount = line.split(/\s+/).length;

    const isHeading = skillsInLine.length === 0 && wordCount <= 8 &&
      (line.endsWith(":") || phraseWeight !== null ||
       RESET_HEADINGS.some(function (word) { return lowerLine.startsWith(word); }));

    if (isHeading) {
      sectionWeight = phraseWeight || WEIGHT_DEFAULT;
      return;
    }

    const lineWeight = phraseWeight || sectionWeight;
    skillsInLine.forEach(function (skill) { saveWeight(skill, lineWeight); });
  });

  // Safety net: catch skills that were split across two lines
  extractSkills(jobDescription).forEach(function (skill) {
    if (!weights[skill.name]) {
      saveWeight(skill, WEIGHT_DEFAULT);
    }
  });

  return Object.keys(weights).map(function (name) {
    const skill = skillsByName[name];
    return { name: skill.name, category: skill.category, weight: weights[name] };
  });
}

// Split the job requirements into matched, missing and additional resume skills
function compareSkills(jobRequirements, resumeSkills) {
  const resumeNames = resumeSkills.map(function (skill) { return skill.name; });
  const jobNames = jobRequirements.map(function (req) { return req.name; });

  const matched = jobRequirements.filter(function (req) { return resumeNames.includes(req.name); });
  const missing = jobRequirements.filter(function (req) { return !resumeNames.includes(req.name); });
  const additional = resumeSkills
    .filter(function (skill) { return !jobNames.includes(skill.name); })
    .map(function (skill) { return { name: skill.name, category: skill.category }; });

  return { matched: matched, missing: missing, additional: additional };
}

// Score = matched weight / total weight x 100. Returns null if nothing to compare.
function calculateMatchScore(matched, missing) {
  function addWeights(list) {
    return list.reduce(function (sum, req) { return sum + req.weight; }, 0);
  }
  const matchedWeight = addWeights(matched);
  const totalWeight = matchedWeight + addWeights(missing);

  if (totalWeight === 0) return null;
  return Math.round((matchedWeight / totalWeight) * 100);
}

// 80+ strong, 60+ good, 40+ moderate, otherwise low
function getMatchLabel(score) {
  if (score >= 80) return { text: "Strong Match", key: "strong" };
  if (score >= 60) return { text: "Good Match", key: "good" };
  if (score >= 40) return { text: "Moderate Match", key: "moderate" };
  return { text: "Low Match", key: "low" };
}

// Find words and two-word phrases that repeat in the job description
// but are not in our dictionary. They are only "potential" keywords.
function findOtherKeywords(jobDescription) {
  const leftover = scanText(jobDescription).leftoverText;
  const words = leftover.split(" ").map(function (word) {
    return word.replace(/^[.\-+#/]+|[.\-+#/]+$/g, ""); // trim symbols at the ends
  });

  function isUsable(word) {
    return word.length >= 3 && /^[a-z][a-z0-9.+#\-]*$/.test(word) && !STOP_WORDS.includes(word);
  }

  const wordCounts = {};
  const phraseCounts = {};
  words.forEach(function (word, index) {
    if (!isUsable(word)) return;
    wordCounts[word] = (wordCounts[word] || 0) + 1;
    if (index + 1 < words.length && isUsable(words[index + 1])) {
      const phrase = word + " " + words[index + 1];
      phraseCounts[phrase] = (phraseCounts[phrase] || 0) + 1;
    }
  });

  function topRepeated(counts, limit) {
    return Object.keys(counts)
      .filter(function (key) { return counts[key] >= 2; })
      .sort(function (a, b) { return counts[b] - counts[a]; })
      .slice(0, limit);
  }

  return topRepeated(phraseCounts, 5).concat(topRepeated(wordCounts, 8));
}

// Short learning tips for some skills
const SKILL_TIPS = {
  "Java": "Consider developing your Java programming fundamentals if relevant to your target role.",
  "Python": "Practise Python basics such as functions, lists, dictionaries and file handling.",
  "JavaScript": "Practise JavaScript fundamentals: functions, arrays, objects and working with the DOM.",
  "SQL": "Review SQL fundamentals, including joins, queries and database operations.",
  "MySQL": "Practise creating tables and writing queries in MySQL.",
  "Spring Boot": "Consider learning Spring Boot fundamentals and building a small REST API project.",
  "REST API": "Learn how REST APIs work (GET, POST, PUT, DELETE) and build or call a small one.",
  "React": "Learn React basics such as components, props and state by building a small app.",
  "Data Structures": "Strengthen your understanding of arrays, linked lists, sorting and searching.",
  "Algorithms": "Practise basic algorithms such as sorting, searching and recursion.",
  "Git": "Learn the basic Git commands: commit, branch, merge and push.",
  "Docker": "Learn what containers are and try running a simple app with Docker.",
  "AWS": "Explore the free tier of AWS and learn what services like EC2 and S3 do."
};

// Build the suggestions. They only talk about learning, never about adding skills you don't have.
function generateSuggestions(missing) {
  const sorted = missing.slice().sort(function (a, b) { return b.weight - a.weight; });
  const skillTips = sorted.slice(0, 8).map(function (req) {
    return SKILL_TIPS[req.name] ||
      "Learn the basics of " + req.name + " and try a small practice project if it fits your target role.";
  });

  if (skillTips.length === 0) {
    skillTips.push("Your resume mentions every skill we found in this job description. Make sure your projects and experience show how you used them.");
  }

  const generalTips = [
    "Highlight the projects that are most relevant to this role.",
    "Include practical experience such as internships, projects or open-source work.",
    "Use relevant keywords from the job description naturally in your summary and project descriptions.",
    "Only list skills you actually know. Never add a technology just to match a job description.",
    "Tailor your resume to each role instead of sending the same one everywhere."
  ];

  return { skillTips: skillTips, generalTips: generalTips };
}

// END OF MATCHING CODE (everything below uses the page)


/* =====================================================================
   PART 2: LOCALSTORAGE CODE
   ===================================================================== */

const STORAGE_KEY = "jobfit_history";

// Returns the saved analyses (newest first). Returns an empty list if anything goes wrong.
function getAnalysisHistory() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const list = JSON.parse(saved);
    return Array.isArray(list) ? list : [];
  } catch (error) {
    return [];
  }
}

// Writes the whole list to LocalStorage. Returns true if it worked.
function writeHistory(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    return true;
  } catch (error) {
    return false; // storage blocked or full
  }
}

function saveAnalysis(analysis) {
  const list = getAnalysisHistory();
  list.unshift(analysis);
  return writeHistory(list);
}

function deleteAnalysis(id) {
  const list = getAnalysisHistory().filter(function (item) { return item.id !== id; });
  return writeHistory(list);
}

function clearHistory() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    return false;
  }
}


/* =====================================================================
   PART 3: PAGE CODE
   ===================================================================== */

// Only run the page code when we are in a browser page
if (typeof document !== "undefined") {

  const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB
  const MIN_RESUME_WORDS = 20;
  const MIN_JOB_WORDS = 20;
  const RING_LENGTH = 2 * Math.PI * 52;  // length of the circle in the score ring

  // Things we remember while the page is open
  let resumeMode = "pdf";   // "pdf" or "paste"
  let pdfText = "";         // text taken from the uploaded PDF
  let pdfFileName = "";
  let isReadingPdf = false;
  let isAnalyzing = false;

  // ----- Grab the elements we need -----
  function byId(id) { return document.getElementById(id); }

  const sidebar = byId("sidebar");
  const menuBtn = byId("menu-btn");
  const dropzone = byId("dropzone");
  const fileInput = byId("file-input");
  const pdfMessage = byId("pdf-message");
  const resumeTextArea = byId("resume-text");
  const jdTextArea = byId("jd-text");
  const jobRoleInput = byId("job-role");
  const analyzeBtn = byId("analyze-btn");
  const analyzeMessage = byId("analyze-message");
  const loadingBox = byId("loading");

  // ----- Small helpers -----
  function makeEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text; // textContent is safe: it never runs HTML
    return el;
  }

  function countWords(text) {
    const trimmed = text.trim();
    return trimmed === "" ? 0 : trimmed.split(/\s+/).length;
  }

  function formatFileSize(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function formatDate(isoString) {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function formatDateTime(isoString) {
    const date = new Date(isoString);
    return formatDate(isoString) + ", " + date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  }

  function showMessage(box, text, type) {
    box.textContent = text;
    box.className = "message " + type;
  }

  function hideMessage(box) {
    box.textContent = "";
    box.className = "message hidden";
  }

  // ----- Navigation -----
  function showPage(name) {
    document.querySelectorAll(".page").forEach(function (page) {
      page.classList.add("hidden");
    });
    byId("page-" + name).classList.remove("hidden");

    // The results page belongs to the "Analyze Resume" menu item
    const activeNav = name === "results" ? "analyze" : name;
    document.querySelectorAll(".nav-link").forEach(function (link) {
      link.classList.toggle("active", link.dataset.goto === activeNav);
    });

    if (name === "dashboard") updateDashboard();
    if (name === "history") renderHistory();

    sidebar.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  // Any element with data-goto="pagename" opens that page
  document.addEventListener("click", function (event) {
    const target = event.target.closest("[data-goto]");
    if (target) showPage(target.dataset.goto);
  });

  menuBtn.addEventListener("click", function () {
    const isOpen = sidebar.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // ----- Dashboard -----
  function makeScorePill(score) {
    return makeEl("span", "score-pill pill-" + getMatchLabel(score).key, score + "%");
  }

  function updateDashboard() {
    const history = getAnalysisHistory();

    byId("stat-total").textContent = history.length;

    if (history.length === 0) {
      byId("stat-average").textContent = "-";
      byId("stat-best").textContent = "-";
      byId("stat-last").textContent = "-";
    } else {
      const scores = history.map(function (item) { return item.score; });
      const total = scores.reduce(function (sum, score) { return sum + score; }, 0);
      byId("stat-average").textContent = Math.round(total / scores.length) + "%";
      byId("stat-best").textContent = Math.max.apply(null, scores) + "%";
      byId("stat-last").textContent = formatDate(history[0].date); // newest is first
    }

    // Last three analyses
    const recentList = byId("recent-list");
    recentList.textContent = "";
    history.slice(0, 3).forEach(function (item) {
      const row = makeEl("div", "recent-item");
      const info = makeEl("div", "recent-info");
      info.appendChild(makeEl("strong", "", item.role));
      info.appendChild(makeEl("span", "small muted", formatDate(item.date)));
      row.appendChild(info);
      row.appendChild(makeScorePill(item.score));
      row.appendChild(makeViewButton(item.id));
      recentList.appendChild(row);
    });

    byId("recent-empty").classList.toggle("hidden", history.length > 0);
  }

  function makeViewButton(id) {
    const button = makeEl("button", "btn small-btn", "View Details");
    button.type = "button";
    button.addEventListener("click", function () { viewAnalysis(id); });
    return button;
  }

  function viewAnalysis(id) {
    const found = getAnalysisHistory().find(function (item) { return item.id === id; });
    if (found) showResults(found, true);
  }

  // ----- Resume input: PDF or pasted text -----
  function setResumeMode(mode) {
    resumeMode = mode;
    byId("mode-pdf").classList.toggle("hidden", mode !== "pdf");
    byId("mode-paste").classList.toggle("hidden", mode !== "paste");
    byId("tab-pdf").classList.toggle("active", mode === "pdf");
    byId("tab-paste").classList.toggle("active", mode === "paste");
    byId("tab-pdf").setAttribute("aria-selected", String(mode === "pdf"));
    byId("tab-paste").setAttribute("aria-selected", String(mode === "paste"));
  }

  byId("tab-pdf").addEventListener("click", function () { setResumeMode("pdf"); });
  byId("tab-paste").addEventListener("click", function () { setResumeMode("paste"); });

  resumeTextArea.addEventListener("input", function () {
    byId("resume-count").textContent = countWords(resumeTextArea.value) + " words";
  });

  // Uses PDF.js to read the text of every page
  async function extractTextFromPdf(file) {
    pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

    const data = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: data }).promise;

    let fullText = "";
    for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {
      const page = await pdf.getPage(pageNumber);
      const content = await page.getTextContent();
      content.items.forEach(function (item) {
        fullText += item.str + (item.hasEOL ? "\n" : " ");
      });
      fullText += "\n";
    }
    return fullText;
  }

  function resetPdf() {
    pdfText = "";
    pdfFileName = "";
    byId("file-info").classList.add("hidden");
    byId("pdf-preview").classList.add("hidden");
    hideMessage(pdfMessage);
  }

  async function handleFile(file) {
    if (!file) return;
    resetPdf();

    const looksLikePdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!looksLikePdf) {
      showMessage(pdfMessage, "That file is not a PDF. Please choose a .pdf file, or paste your resume text instead.", "error");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      showMessage(pdfMessage, "That file is " + formatFileSize(file.size) + ". The limit is 5 MB. Try a smaller PDF or paste your resume text.", "error");
      return;
    }
    if (typeof pdfjsLib === "undefined") {
      showMessage(pdfMessage, "The PDF reader could not load (check your internet connection). You can paste your resume text instead.", "error");
      return;
    }

    byId("file-name").textContent = file.name;
    byId("file-size").textContent = formatFileSize(file.size);
    byId("file-info").classList.remove("hidden");
    showMessage(pdfMessage, "Reading your PDF...", "info");

    isReadingPdf = true;
    analyzeBtn.disabled = true;

    try {
      const text = await extractTextFromPdf(file);
      const words = countWords(text);

      if (words < MIN_RESUME_WORDS) {
        showMessage(pdfMessage, "We could not find readable text in this PDF. It may be a scanned image. Text extraction is not available for it, so please use the Paste Resume Text tab.", "error");
      } else {
        pdfText = text;
        pdfFileName = file.name;
        showMessage(pdfMessage, "PDF uploaded. Readable text found.", "success");
        byId("pdf-stats").textContent = words + " words extracted";
        byId("preview-text").textContent = text.trim().slice(0, 700) + (text.length > 700 ? "..." : "");
        byId("pdf-preview").classList.remove("hidden");
      }
    } catch (error) {
      showMessage(pdfMessage, "Something went wrong while reading this PDF. It may be damaged or password protected. Try another file or paste your resume text.", "error");
    } finally {
      isReadingPdf = false;
      analyzeBtn.disabled = isAnalyzing;
    }
  }

  byId("browse-btn").addEventListener("click", function () { fileInput.click(); });
  byId("replace-btn").addEventListener("click", function () { fileInput.click(); });
  byId("remove-btn").addEventListener("click", resetPdf);

  fileInput.addEventListener("change", function () {
    handleFile(fileInput.files[0]);
    fileInput.value = ""; // so the same file can be chosen again
  });

  dropzone.addEventListener("dragover", function (event) {
    event.preventDefault();
    dropzone.classList.add("dragging");
  });
  dropzone.addEventListener("dragleave", function () {
    dropzone.classList.remove("dragging");
  });
  dropzone.addEventListener("drop", function (event) {
    event.preventDefault();
    dropzone.classList.remove("dragging");
    handleFile(event.dataTransfer.files[0]);
  });

  // ----- Job description input -----
  jdTextArea.addEventListener("input", function () {
    const text = jdTextArea.value;
    byId("jd-count").textContent = text.length + " characters, " + countWords(text) + " words";
  });

  byId("clear-jd").addEventListener("click", function () {
    jdTextArea.value = "";
    byId("jd-count").textContent = "0 characters, 0 words";
    jdTextArea.focus();
  });

  // ----- Analyze -----
  function getResumeText() {
    return resumeMode === "pdf" ? pdfText : resumeTextArea.value;
  }

  // Returns an error message, or "" if everything is fine
  function validateInputs(resumeText, jobText) {
    if (resumeText.trim() === "") {
      return resumeMode === "pdf"
        ? "Please upload your resume as a PDF, or switch to Paste Resume Text."
        : "Please paste your resume text.";
    }
    if (countWords(resumeText) < MIN_RESUME_WORDS) {
      return "Your resume text is too short to analyze. Please add more of your resume.";
    }
    if (jobText === "") {
      return "Please paste the job description.";
    }
    if (countWords(jobText) < MIN_JOB_WORDS) {
      return "The job description is very short. Paste the full description so the result is reliable.";
    }
    return "";
  }

  function handleAnalyze() {
    if (isAnalyzing || isReadingPdf) return; // stops double clicks
    hideMessage(analyzeMessage);

    const resumeText = getResumeText();
    const jobText = jdTextArea.value.trim();

    const problem = validateInputs(resumeText, jobText);
    if (problem) {
      showMessage(analyzeMessage, problem, "error");
      return;
    }

    isAnalyzing = true;
    analyzeBtn.disabled = true;
    loadingBox.classList.remove("hidden");

    // A tiny delay so the loading message is visible
    setTimeout(function () {
      try {
        runAnalysis(resumeText, jobText);
      } catch (error) {
        showMessage(analyzeMessage, "Something went wrong during the analysis. Please try again.", "error");
      } finally {
        isAnalyzing = false;
        analyzeBtn.disabled = isReadingPdf;
        loadingBox.classList.add("hidden");
      }
    }, 300);
  }

  function runAnalysis(resumeText, jobText) {
    const resumeSkills = extractResumeSkills(resumeText);
    const jobRequirements = extractJobSkills(jobText);

    if (jobRequirements.length === 0) {
      showMessage(analyzeMessage, "Not enough recognizable job requirements to calculate a reliable match score.", "warning");
      return;
    }

    const result = compareSkills(jobRequirements, resumeSkills);
    const score = calculateMatchScore(result.matched, result.missing);

    const analysis = {
      id: Date.now() + "-" + Math.floor(Math.random() * 1000),
      role: jobRoleInput.value.trim() || "Untitled role",
      date: new Date().toISOString(),
      score: score,
      matched: result.matched,
      missing: result.missing,
      additional: result.additional,
      otherKeywords: findOtherKeywords(jobText),
      jobDescription: jobText,
      resumeFileName: resumeMode === "pdf" ? pdfFileName : "Pasted text",
      resumeWordCount: countWords(resumeText),
      resumeSkills: resumeSkills.map(function (skill) { return skill.name; })
      // We do not save the resume itself, only the skills we found in it
    };

    const saved = saveAnalysis(analysis); // saved automatically
    showResults(analysis, saved);
  }

  analyzeBtn.addEventListener("click", handleAnalyze);

  // ----- Results page -----
  // Fills a container with skills grouped by category.
  // makeBadge(skill) returns the badge element for one skill.
  function renderGroups(container, skills, makeBadge) {
    container.textContent = "";
    if (skills.length === 0) {
      container.appendChild(makeEl("p", "small muted", "None"));
      return;
    }
    CATEGORIES.forEach(function (category) {
      const inCategory = skills.filter(function (skill) { return skill.category === category; });
      if (inCategory.length === 0) return;
      container.appendChild(makeEl("p", "group-title", category));
      const badgeRow = makeEl("div", "badges");
      inCategory.forEach(function (skill) { badgeRow.appendChild(makeBadge(skill)); });
      container.appendChild(badgeRow);
    });
  }

  function importanceText(weight) {
    if (weight === WEIGHT_REQUIRED) return "Required";
    if (weight === WEIGHT_PREFERRED) return "Nice to have";
    return "Importance not stated";
  }

  function showResults(analysis, wasSaved) {
    showPage("results");

    const label = getMatchLabel(analysis.score);

    byId("result-meta").textContent = analysis.role + ", analyzed on " + formatDateTime(analysis.date);

    const saveNotice = byId("save-notice");
    if (wasSaved) {
      hideMessage(saveNotice);
    } else {
      showMessage(saveNotice, "This analysis could not be saved because browser storage is unavailable or full.", "warning");
    }

    // A: score ring (starts empty, then fills after a moment so it animates)
    const ring = byId("ring-fill");
    ring.style.strokeDasharray = RING_LENGTH;
    ring.style.strokeDashoffset = RING_LENGTH;
    setTimeout(function () {
      ring.style.strokeDashoffset = RING_LENGTH * (1 - analysis.score / 100);
    }, 60);

    byId("score-card").className = "card score-card " + label.key;
    byId("score-number").textContent = analysis.score + "%";
    byId("score-label").textContent = label.text;
    byId("score-text").textContent = "Your resume matches " + analysis.score + "% of the weighted requirements identified in this job description.";

    // B: counts
    byId("sum-matched").textContent = analysis.matched.length;
    byId("sum-missing").textContent = analysis.missing.length;
    byId("sum-extra").textContent = analysis.additional.length;

    // C: breakdown
    renderGroups(byId("breakdown-matched"), analysis.matched, function (skill) {
      return makeEl("span", "badge matched", "✓ " + skill.name);
    });
    renderGroups(byId("breakdown-missing"), analysis.missing, function (skill) {
      return makeEl("span", "badge missing", "✕ " + skill.name);
    });
    renderGroups(byId("breakdown-extra"), analysis.additional, function (skill) {
      return makeEl("span", "badge extra", skill.name);
    });

    // D: every technology found in the job description, matched or not
    const allJobSkills = analysis.matched.map(function (skill) {
      return { name: skill.name, category: skill.category, weight: skill.weight, inResume: true };
    }).concat(analysis.missing.map(function (skill) {
      return { name: skill.name, category: skill.category, weight: skill.weight, inResume: false };
    }));

    renderGroups(byId("jd-skills"), allJobSkills, function (skill) {
      const badge = makeEl("span", "badge " + (skill.inResume ? "matched" : "missing"),
        (skill.inResume ? "✓ " : "✕ ") + skill.name);
      badge.title = importanceText(skill.weight) + (skill.inResume ? ", found in your resume" : ", not found in your resume");
      return badge;
    });

    const keywordBox = byId("other-keywords");
    keywordBox.textContent = "";
    if (analysis.otherKeywords.length === 0) {
      keywordBox.appendChild(makeEl("span", "small muted", "No repeated extra keywords found."));
    } else {
      analysis.otherKeywords.forEach(function (word) {
        keywordBox.appendChild(makeEl("span", "badge keyword", word));
      });
    }

    // E: suggestions
    const suggestions = generateSuggestions(analysis.missing);
    fillList(byId("skill-tips"), suggestions.skillTips);
    fillList(byId("general-tips"), suggestions.generalTips);
  }

  function fillList(listEl, items) {
    listEl.textContent = "";
    items.forEach(function (text) {
      listEl.appendChild(makeEl("li", "", text));
    });
  }

  byId("print-btn").addEventListener("click", function () { window.print(); });

  // ----- History page -----
  function renderHistory() {
    const history = getAnalysisHistory();
    const body = byId("history-body");
    body.textContent = "";

    byId("history-empty").classList.toggle("hidden", history.length > 0);
    byId("history-wrap").classList.toggle("hidden", history.length === 0);
    byId("clear-history").classList.toggle("hidden", history.length === 0);

    history.forEach(function (item) {
      const row = document.createElement("tr");

      row.appendChild(makeEl("td", "", item.role));

      const scoreCell = document.createElement("td");
      scoreCell.appendChild(makeScorePill(item.score));
      row.appendChild(scoreCell);

      row.appendChild(makeEl("td", "", formatDate(item.date)));

      let matchedText = "None";
      if (item.matched.length > 0) {
        const names = item.matched.map(function (skill) { return skill.name; });
        matchedText = names.slice(0, 4).join(", ");
        if (names.length > 4) matchedText += " +" + (names.length - 4) + " more";
      }
      row.appendChild(makeEl("td", "", matchedText));

      const actionCell = makeEl("td", "row-buttons");
      actionCell.appendChild(makeViewButton(item.id));
      const deleteBtn = makeEl("button", "btn small-btn danger", "Delete");
      deleteBtn.type = "button";
      deleteBtn.addEventListener("click", function () {
        deleteAnalysis(item.id);
        renderHistory();
        updateDashboard();
      });
      actionCell.appendChild(deleteBtn);
      row.appendChild(actionCell);

      body.appendChild(row);
    });
  }

  byId("clear-history").addEventListener("click", function () {
    if (window.confirm("Delete all saved analyses? This cannot be undone.")) {
      clearHistory();
      renderHistory();
      updateDashboard();
    }
  });

  // ----- Start -----
  updateDashboard();

  // Everything started fine, so remove the startup warning
  byId("load-warning").remove();
}
