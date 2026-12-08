import { v4 as uuidv4 } from "uuid";

// The template every new CV starts from (and what "Reset" goes back to).
// Everything is built by functions so each CV gets its own fresh ids.

function bullets(texts) {
  return texts.map((bulletPoint) => ({ id: uuidv4(), bulletPoint }));
}

function entry(name, date, information, place, bulletTexts = []) {
  return {
    id: uuidv4(),
    name,
    date,
    information,
    place,
    bulletPoints: bullets(bulletTexts),
  };
}

function skill(skill, skillText) {
  return { id: uuidv4(), skill, skillText };
}

export const exampleHeader = {
  name: "Jake Ryan",
  tlfNumber: "123 456 789",
  email: "jake@su.edu",
  linkedin: "linkedin.com/in/jake",
  github: "github.com/jake",
};

// One function per kind of section, indexed by the componentName used in
// the pages list.
export const exampleSections = {
  Education: () => ({
    title: "EDUCATION",
    items: [
      entry(
        "Southwestern University",
        "Aug. 2018 - May 2021",
        "Bachelor of Arts in Computer Science, Minor in Business",
        "Georgetown, TX",
      ),
      entry(
        "Blinn College",
        "Aug. 2014 - May 2018",
        "Associate's in Liberal Arts",
        "Bryan, TX",
      ),
    ],
  }),
  Experience: () => ({
    title: "EXPERIENCE",
    items: [
      entry(
        "Undergraduate Research Assistant",
        "June 2020 - Present",
        "Texas A&M University",
        "College Station, TX",
        [
          "Developed a REST API using FastAPI and PostgreSQL to store data from learning management systems",
          "Developed a full-stack web application using Flask, React, PostgreSQL and Docker to analyze GitHub data",
          "Explored ways to visualize GitHub collaboration in a classroom setting",
        ],
      ),
      entry(
        "Information Technology Support Specialist",
        "Sep. 2018 - Present",
        "Southwestern University",
        "Georgetown, TX",
        [
          "Communicate with managers to set up campus computers used on campus",
          "Assess and troubleshoot computer problems brought by students, faculty and staff",
          "Maintain upkeep of computers, classroom equipment, and 200 printers across campus",
        ],
      ),
    ],
  }),
  Projects: () => ({
    title: "PROJECTS",
    items: [
      entry(
        "Giglytics",
        "June 2020 - Present",
        "Python, Flask, React, PostgreSQL, Docker",
        "",
        [
          "Developed a full-stack web application using Flask serving a REST API with React as the frontend",
          "Implemented GitHub OAuth to get data from user's repositories",
          "Visualized GitHub data to show collaboration",
          "Used Celery and Redis for asynchronous tasks",
        ],
      ),
      entry(
        "Simple Paintball",
        "May 2018 - May 2020",
        "Spigot API, Java, Maven, TravisCI, Git",
        "",
        [
          "Developed a Minecraft server plugin to entertain kids during free time for a previous job",
          "Published plugin to websites gaining 2K+ downloads and an average 4.5/5-star review",
          "Implemented continuous delivery using TravisCI to build the plugin upon a new release",
          "Collaborated with Minecraft server administrators to suggest features and get feedback about the plugin",
        ],
      ),
    ],
  }),
  Skills: () => ({
    title: "SKILLS",
    items: [
      skill(
        "Languages:",
        "Java, Python, C/C++, SQL(Postgres), JavaScript, HTML/CSS, R",
      ),
      skill(
        "Frameworks:",
        "React, Node.js, Flask, JUnit, WordPress, Material-UI, FastAPI",
      ),
      skill(
        "Developer Tools:",
        "Git, Docker, TravisCI, Google Cloud Platform, VS Code, Visual Studio, PyCharm, IntelliJ, Eclipse",
      ),
      skill("Libraries:", "pandas, NumPy, Matplotlib"),
    ],
  }),
  NewSection: (title = "TITLE") => ({
    title,
    items: [
      entry("Name", "Date", "Information", "Place", [
        "bullet point",
        "bullet point",
      ]),
    ],
  }),
};

export function createExampleCv() {
  const pages = [[]];
  const sections = {};

  pages[0].push({ id: uuidv4(), componentName: "Information" });
  ["Education", "Experience", "Projects", "Skills"].forEach((componentName) => {
    const id = uuidv4();
    pages[0].push({ id, componentName });
    sections[id] = exampleSections[componentName]();
  });

  return { header: { ...exampleHeader }, pages, sections };
}
