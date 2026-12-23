/*
 * EDIT THIS FILE to personalise the whole site.
 * Replace everything in [square brackets] and every "your-..." link.
 * Leave a link as "" to hide its button.
 */
const PORTFOLIO = {
  name: "[Your Name]",
  title: "Web Developer & Student",
  intro: "I build clean, responsive websites that are easy to use. I enjoy turning ideas into working products and learning something new with every project.",
  photo: "assets/profile.svg",          // e.g. "assets/profile.jpg"
  cv: "assets/cv.pdf",                  // replace this file with your own CV

  email: "your.email@example.com",
  location: "[City, Country]",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username",
  otherSocials: [
    // { label: "Facebook", url: "https://facebook.com/your-username" },
  ],
  // Optional: paste a Formspree endpoint (https://formspree.io/f/xxxx) to receive
  // messages directly. When empty, the form opens the visitor's email app.
  formEndpoint: "",

  about: [
    "I am [Your Name], a [year] student of [subject] at [university]. I am interested in web development and in how good design makes software easier to use.",
    "My goal is to become a [target role] and to work on products that solve real problems for people."
  ],
  interests: ["Web development", "UI design", "AI tools", "Problem solving"],
  careerGoal: "Secure an internship or junior developer role and grow into a full-stack developer.",

  // level is 0-100. Keep it honest: you may be asked about it.
  skills: [
    { category: "Frontend", items: [{ name: "HTML5", level: 85 }, { name: "CSS3", level: 80 }, { name: "JavaScript", level: 70 }] },
    { category: "Programming", items: [{ name: "Python", level: 60 }, { name: "C / C++", level: 55 }] },
    { category: "Tools", items: [{ name: "Git & GitHub", level: 70 }, { name: "VS Code", level: 80 }, { name: "AI coding assistants", level: 75 }] }
  ],

  education: [
    { period: "[Year] – Present", title: "[Degree, e.g. BSc in CSE]", place: "[University]", detail: "[Relevant courses or CGPA]" },
    { period: "[Year]", title: "[Higher Secondary Certificate]", place: "[College]", detail: "[Group and result]" }
  ],
  experience: [
    { period: "[Month Year] – [Month Year]", title: "[Internship / role]", place: "[Organisation]", detail: "[What you did and what changed because of it. Delete this entry if you have none.]" }
  ],
  certifications: [
    { period: "[Year]", title: "[Course or certificate name]", place: "[Provider]", detail: "[What you learned]" }
  ],

  // type is used by the filter buttons: "web", "app", "academic" or your own word.
  projects: [
    {
      title: "Personal Portfolio Website",
      type: "web",
      description: "This website: a responsive portfolio with dark mode, project filtering and a contact form, built with the help of an AI coding assistant.",
      stack: ["HTML", "CSS", "JavaScript"],
      github: "https://github.com/your-username/portfolio",
      live: "#home"
    },
    {
      title: "[Project Two: e.g. To-Do App]",
      type: "app",
      description: "[What it does, who it is for and your part in building it.]",
      stack: ["JavaScript", "LocalStorage"],
      github: "https://github.com/your-username/project-two",
      live: ""
    },
    {
      title: "[Project Three: e.g. Library System]",
      type: "academic",
      description: "[The course it was for, the problem it solves and the main features.]",
      stack: ["Python", "SQLite"],
      github: "https://github.com/your-username/project-three",
      live: ""
    }
  ]
};
