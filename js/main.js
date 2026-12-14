import { loadProjects } from "./projects.js";
import { loadGithubRepos } from "./github.js";
import { createSkillsChart } from "./skills.js";
import { initContactForm } from "./contact.js";
import { showCurrentYear } from "./footer.js";

initContactForm();
loadProjects();
loadGithubRepos();
showCurrentYear();
createSkillsChart();
