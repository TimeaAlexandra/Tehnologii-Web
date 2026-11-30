"use strict";
// API Card
// API Name:         Open Library Search API
// Base URL:         https://openlibrary.org
// Endpoint used:    /search.json?q={query}&limit=12
// HTTP method:      GET
// Status code seen: 200
// CORS:             Access-Control-Allow-Origin: *
// Fields used:      docs[].key, title, author_name, first_publish_year
const searchForm = document.getElementById("searchForm");
const queryInput = document.getElementById("queryInput");
const searchButton = document.getElementById("searchBtn");
const statusElement = document.getElementById("status");
const resultsElement = document.getElementById("results");
const API_BASE_URL = "https://openlibrary.org/search.json";
const LAST_QUERY_KEY = "lastBooksQuery";
function setStatus(message) {
    statusElement.textContent = message;
}
async function getJSON(url) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        return await response.json();
    }
    finally {
        window.clearTimeout(timeout);
    }
}
function buildURL(query) {
    return `${API_BASE_URL}?q=${encodeURIComponent(query)}&limit=12`;
}
function createCard(book) {
    var _a;
    const card = document.createElement("article");
    card.className = "book-card";
    const title = document.createElement("h2");
    const safeKey = typeof book.key === "string" && /^\/(works|books)\//.test(book.key)
        ? book.key
        : "";
    if (safeKey) {
        const link = document.createElement("a");
        link.href = `https://openlibrary.org${safeKey}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = book.title || "Untitled";
        title.appendChild(link);
    }
    else {
        title.textContent = book.title || "Untitled";
    }
    const author = document.createElement("p");
    author.className = "book-detail";
    author.textContent = `Author: ${((_a = book.author_name) === null || _a === void 0 ? void 0 : _a.join(", ")) || "Unknown"}`;
    const year = document.createElement("p");
    year.className = "book-year";
    year.textContent = book.first_publish_year
        ? `First published: ${book.first_publish_year}`
        : "First publication year unavailable";
    card.append(title, author, year);
    return card;
}
function render(books) {
    resultsElement.replaceChildren();
    if (books.length === 0) {
        setStatus("No results found.");
        return;
    }
    const fragment = document.createDocumentFragment();
    books.forEach(book => fragment.appendChild(createCard(book)));
    resultsElement.appendChild(fragment);
    setStatus(`Loaded ${books.length} result(s).`);
}
async function searchBooks() {
    const query = queryInput.value.trim();
    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }
    searchButton.disabled = true;
    resultsElement.replaceChildren();
    setStatus("Loading...");
    try {
        const data = await getJSON(buildURL(query));
        if (!Array.isArray(data.docs)) {
            throw new Error("Unexpected response format.");
        }
        render(data.docs);
        localStorage.setItem(LAST_QUERY_KEY, query);
    }
    catch (error) {
        const message = error instanceof Error ? error.message : "Unknown error";
        setStatus(`Load failed: ${message}`);
    }
    finally {
        searchButton.disabled = false;
    }
}
searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    void searchBooks();
});
window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem(LAST_QUERY_KEY);
    if (lastQuery) {
        queryInput.value = lastQuery;
    }
});
