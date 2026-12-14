import { fetchJson } from "./utils.js";

const skillsChart = document.querySelector("#skills-chart");

function getCssColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function createSkillsChart(skillRatings) {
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

export async function loadSkills() {
    try {
        const skillRatings = await fetchJson("data/skills.json");
        createSkillsChart(skillRatings);
    } catch {
        skillsChart.parentElement.textContent = "Die Skills konnten nicht geladen werden.";
    }
}
