const skillsChart = document.querySelector("#skills-chart");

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

function getCssColor(name) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function createSkillsChart() {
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
