// API Card
// API Name:         Open Library Search API
// Base URL:         https://openlibrary.org
// Endpoint used:    /search.json?q={query}&limit=12
// HTTP method:      GET
// Status code seen: 200
// CORS:             Access-Control-Allow-Origin: *
// Fields used:      docs[].key, title, author_name, first_publish_year

interface OpenLibraryBook {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
}

interface OpenLibrarySearchResponse {
    docs: OpenLibraryBook[];
}

const searchForm = document.getElementById("searchForm") as HTMLFormElement;
const queryInput = document.getElementById("queryInput") as HTMLInputElement;
const searchButton = document.getElementById("searchBtn") as HTMLButtonElement;
const statusElement = document.getElementById("status") as HTMLParagraphElement;
const resultsElement = document.getElementById("results") as HTMLDivElement;

const API_BASE_URL = "https://openlibrary.org/search.json";
const LAST_QUERY_KEY = "lastBooksQuery";

function setStatus(message: string): void {
    statusElement.textContent = message;
}

async function getJSON<T>(url: string): Promise<T> {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 5000);

    try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        return await response.json() as T;
    } finally {
        window.clearTimeout(timeout);
    }
}

function buildURL(query: string): string {
    return `${API_BASE_URL}?q=${encodeURIComponent(query)}&limit=12`;
}

function createCard(book: OpenLibraryBook): HTMLElement {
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
    } else {
        title.textContent = book.title || "Untitled";
    }

    const author = document.createElement("p");
    author.className = "book-detail";
    author.textContent = `Author: ${book.author_name?.join(", ") || "Unknown"}`;

    const year = document.createElement("p");
    year.className = "book-year";
    year.textContent = book.first_publish_year
        ? `First published: ${book.first_publish_year}`
        : "First publication year unavailable";

    card.append(title, author, year);
    return card;
}

function render(books: OpenLibraryBook[]): void {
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

async function searchBooks(): Promise<void> {
    const query = queryInput.value.trim();

    if (!query) {
        setStatus("Please enter a search term.");
        return;
    }

    searchButton.disabled = true;
    resultsElement.replaceChildren();
    setStatus("Loading...");

    try {
        const data = await getJSON<OpenLibrarySearchResponse>(buildURL(query));

        if (!Array.isArray(data.docs)) {
            throw new Error("Unexpected response format.");
        }

        render(data.docs);
        localStorage.setItem(LAST_QUERY_KEY, query);
    } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "Unknown error";
        setStatus(`Load failed: ${message}`);
    } finally {
        searchButton.disabled = false;
    }
}

searchForm.addEventListener("submit", (event: SubmitEvent) => {
    event.preventDefault();
    void searchBooks();
});

window.addEventListener("DOMContentLoaded", () => {
    const lastQuery = localStorage.getItem(LAST_QUERY_KEY);
    if (lastQuery) {
        queryInput.value = lastQuery;
    }
});
