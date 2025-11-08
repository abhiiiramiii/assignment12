const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  name: String,
  role: String,
  contact: {
    phone: String,
    email: String,
    address: String
  },
  profile: String,
  experience: [
    {
      position: String,
      company: String,
      location: String,
      duration: String,
      responsibilities: [String],
      technologies: [String]
    }
  ],
  education: [
    {
      institution: String,
      years: String,
      qualification: String,
      cgpa: Number,
      stream: String,
      percentage: Number
    }
  ],
  projects: [
    {
      title: String,
      description: String,
      technologies: [String]
    }
  ],
  skills: {
    programming: [String],
    web: [String],
    data_tools: [String],
    design_tools: [String],
    soft_skills: [String]
  },
  languages: [String],
  certifications: [String]
});

module.exports = mongoose.model("Resume", ResumeSchema, "resume");
