const projectGrid = document.querySelector(".project-grid");
const currentYear = document.querySelector(".current-year");
const contactForm = document.querySelector(".contact-form");
const formFields = contactForm.querySelectorAll("input, textarea");
const formConfirmation = document.querySelector(".form-confirmation");

const skillsChart = document.querySelector("#skills-chart");

const contactEmail = "paulniecke@gmail.com";

const skillRatings = [
    { name: "Java", level: 4 },
    { name: "Spring Boot", level: 4 },
    { name: "SQL (MySQL, PostgreSQL)", level: 4 },
    { name: "Kotlin", level: 3 },
    { name: "Python", level: 3 },
    { name: "JavaScript", level: 3 },
    { name: "HTML/CSS", level: 3 },
    { name: "GDScript / Godot", level: 3 },
    { name: "TypeScript", level: 2 },
    { name: "React", level: 2 },
    { name: "C#", level: 2 }
];

const categoryLabels = {
    study: "Studium",
    private: "Privat"
};

function createTechList(techs) {
    const list = document.createElement("ul");
    list.classList.add("tag-list");

    for (const tech of techs) {
        const item = document.createElement("li");
        item.textContent = tech;
        list.append(item);
    }

    return list;
}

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
        card.append(createTechList(project.tech));
    }

    return card;
}

async function loadProjects() {
    try {
        const response = await fetch("data/projects.json");
        const projects = await response.json();

        for (const project of projects) {
            projectGrid.append(createProjectCard(project));
        }
    } catch (error) {
        projectGrid.textContent = "Die Projekte konnten nicht geladen werden.";
    }
}

function showCurrentYear() {
    currentYear.textContent = new Date().getFullYear();
}

function getCssColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function createSkillsChart() {
    Chart.defaults.font.family = getComputedStyle(document.body).fontFamily;
    Chart.defaults.color = getCssColor("--color-text-muted");

    new Chart(skillsChart, {
        type: "bar",
        data: {
            labels: skillRatings.map((skill) => skill.name),
            datasets: [{
                label: "Level",
                data: skillRatings.map((skill) => skill.level),
                backgroundColor: getCssColor("--color-accent"),
                borderRadius: 4
            }]
        },
        options: {
            indexAxis: "y",
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    min: 0,
                    max: 5,
                    ticks: { stepSize: 1 },
                    grid: { color: getCssColor("--color-border") }
                },
                y: {
                    ticks: { color: getCssColor("--color-text") },
                    grid: { display: false }
                }
            }
        }
    });
}

function validateField(field) {
    // Reset first, otherwise the field stays invalid even after it is fixed
    field.setCustomValidity("");

    if (field.validity.valueMissing) {
        field.setCustomValidity("Bitte fülle dieses Feld aus.");
    } else if (field.validity.typeMismatch) {
        field.setCustomValidity("Bitte gib eine gültige E-Mail-Adresse ein.");
    } else if (field.validity.tooShort) {
        field.setCustomValidity("Bitte schreib mindestens " + field.minLength + " Zeichen (aktuell " + field.value.length + ").");
    }
}

function handleFieldInput(event) {
    validateField(event.target);
}

function handleFormSubmit(event) {
    event.preventDefault();

    const name = contactForm.elements.name.value;
    const email = contactForm.elements.email.value;
    const message = contactForm.elements.message.value;

    const subject = "Kontaktanfrage von " + name;
    const body = message + "\n\n" + name + "\n" + email;

    window.location.href = "mailto:" + contactEmail
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

    formConfirmation.textContent = "Danke! Dein E-Mail-Programm wurde geöffnet. Schick die Nachricht dort ab.";
}

for (const field of formFields) {
    validateField(field);
    field.addEventListener("input", handleFieldInput);
}

contactForm.addEventListener("submit", handleFormSubmit);

loadProjects();
showCurrentYear();
createSkillsChart();
