import { fetchJson, createTagList } from "./utils.js";

const githubStatus = document.querySelector(".github-status");
const githubGrid = document.querySelector(".github-grid");

const githubUser = "pniecke";
const githubCacheKey = "githubRepos";
const cacheDuration = 60 * 60 * 1000;

async function fetchGithubRepos() {
    const repos = await fetchJson("https://api.github.com/users/" + githubUser + "/repos?sort=pushed");
    const result = [];

    for (const repo of repos) {
        const languages = await fetchJson(repo.languages_url);

        result.push({
            name: repo.name,
            description: repo.description,
            url: repo.html_url,
            pushedAt: repo.pushed_at,
            languages: Object.keys(languages)
        });
    }

    return result;
}

function readGithubCache() {
    const cached = localStorage.getItem(githubCacheKey);

    if (!cached) {
        return null;
    }

    try {
        const cache = JSON.parse(cached);

        if (Date.now() - cache.timestamp > cacheDuration) {
            return null;
        }

        return cache.repos;
    } catch {
        // A broken entry is treated like no cache, so the API is called again
        return null;
    }
}

function saveGithubCache(repos) {
    const cache = {
        timestamp: Date.now(),
        repos: repos
    };

    localStorage.setItem(githubCacheKey, JSON.stringify(cache));
}

function formatDate(isoDate) {
    return new Date(isoDate).toLocaleDateString("de-CH", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    });
}

function createRepoCard(repo) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const title = document.createElement("h4");
    title.classList.add("project-title");
    title.textContent = repo.name;
    card.append(title);

    if (repo.description) {
        const description = document.createElement("p");
        description.textContent = repo.description;
        card.append(description);
    }

    if (repo.languages.length > 0) {
        card.append(createTagList(repo.languages));
    }

    const meta = document.createElement("p");
    meta.classList.add("repo-meta");

    const updated = document.createElement("span");
    updated.textContent = "Zuletzt aktualisiert: " + formatDate(repo.pushedAt);

    const link = document.createElement("a");
    link.href = repo.url;
    link.textContent = "Auf GitHub ansehen";

    meta.append(updated, link);
    card.append(meta);

    return card;
}

function showGithubFallback() {
    const link = document.createElement("a");
    link.href = "https://github.com/" + githubUser;
    link.textContent = "direkt auf GitHub";

    githubStatus.textContent = "GitHub ist gerade nicht erreichbar, vielleicht wurde das Abfragelimit erreicht. Meine Repositories findest du ";
    githubStatus.append(link, ".");
}

export async function loadGithubRepos() {
    githubStatus.textContent = "GitHub-Projekte werden geladen …";

    try {
        let repos = readGithubCache();

        if (!repos) {
            repos = await fetchGithubRepos();
            saveGithubCache(repos);
        }

        for (const repo of repos) {
            githubGrid.append(createRepoCard(repo));
        }

        githubStatus.hidden = true;
    } catch {
        showGithubFallback();
    }
}
