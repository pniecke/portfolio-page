import { fetchJson, createTagList } from "./utils.js";

const projectList = document.querySelector(".project-list");

const categoryLabels = {
    study: "Studium",
    private: "Privat"
};

function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const category = document.createElement("p");
    category.classList.add("project-category");
    category.textContent = categoryLabels[project.category];

    const title = document.createElement("h3");
    title.classList.add("project-title");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    card.append(category, title, description);

    if (project.tech) {
        card.append(createTagList(project.tech));
    }

    return card;
}

export async function loadProjects() {
    try {
        const projects = await fetchJson("data/projects.json");

        for (const project of projects) {
            projectList.append(createProjectCard(project));
        }
    } catch {
        projectList.textContent = "Die Projekte konnten nicht geladen werden.";
    }
}
