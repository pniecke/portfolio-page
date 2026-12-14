export async function fetchJson(url) {
    const response = await fetch(url);

    // fetch only fails on network errors, so HTTP errors like the rate limit (403) are checked here
    if (!response.ok) {
        throw new Error("Request failed with status " + response.status);
    }

    return response.json();
}

export function createTagList(tags) {
    const list = document.createElement("ul");
    list.classList.add("tag-list");

    for (const tag of tags) {
        const item = document.createElement("li");
        item.textContent = tag;
        list.append(item);
    }

    return list;
}
