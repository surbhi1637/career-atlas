const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

/* HOME ROUTE */

app.get("/", (req, res) => {
  res.json({
    message: "Career Atlas Backend Running",
  });
});

/* LOGIN ROUTE */

app.get("/login", (req, res) => {
  res.json({
    success: true,
    message: "Login Successful",
    user: {
      name: "Surbhi",
      role: "Student",
    },
  });
});

/* CAREER MATCHING ROUTE */

app.post("/match", (req, res) => {

  const { name, skills } = req.body;

  const userSkills = skills.map(skill =>
    skill.trim().toLowerCase()
  );

  const careers = [

    {
      name: "AI Engineer",

      description:
        "Builds machine learning and artificial intelligence systems.",

      skills: [
        "python",
        "ai",
        "machine learning",
        "deep learning",
        "data science"
      ]
    },

    {
      name: "Data Scientist",

      description:
        "Analyzes and interprets complex data for business insights.",

      skills: [
        "python",
        "sql",
        "statistics",
        "data analysis",
        "visualization"
      ]
    },

    {
      name: "Cybersecurity Analyst",

      description:
        "Protects systems and networks from cyber threats.",

      skills: [
        "networking",
        "security",
        "linux",
        "ethical hacking",
        "cryptography"
      ]
    },

    {
      name: "Frontend Developer",

      description:
        "Designs and develops user-facing web interfaces.",

      skills: [
        "html",
        "css",
        "javascript",
        "react",
        "ui ux"
      ]
    },

    {
      name: "Backend Developer",

      description:
        "Develops APIs, databases, and server-side systems.",

      skills: [
        "nodejs",
        "express",
        "mongodb",
        "api",
        "sql"
      ]
    }

  ];

  const matches = careers.map(career => {

    const matchedSkills = career.skills.filter(skill =>
      userSkills.includes(skill)
    );

    const score = Math.round(
      (matchedSkills.length / career.skills.length) * 100
    );

    return {
      name: career.name,
      description: career.description,
      match: `${score}%`,
      matchedSkills
    };

  });

  matches.sort((a, b) =>
    parseInt(b.match) - parseInt(a.match)
  );

  res.json({
    success: true,
    user: name,
    matches: matches.slice(0, 3)
  });

});

/* SERVER */

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});