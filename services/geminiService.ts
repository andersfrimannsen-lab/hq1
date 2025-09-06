
import type { Quote } from '../types';

// Local quotes from quotes.json
let localQuotes: Quote[] = [];
let loadingPromise: Promise<void> | null = null;

// Fetches the quotes from the JSON file.
const fetchLocalQuotes = async (): Promise<void> => {
    try {
        const response = await fetch('/quotes.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        localQuotes = await response.json();
    } catch (error) {
        console.error("Could not load local quotes:", error);
        // A default quote if fetching JSON fails
        localQuotes = [{ quote: "The sun is a daily reminder that we too can rise again from the darkness, that we too can shine our own light.", author: "S. Ajna" }];
    }
};

// Ensures quotes are loaded, but only fetches them once.
async function loadLocalQuotes(): Promise<void> {
    if (localQuotes.length > 0) {
        return;
    }
    if (loadingPromise) {
        return loadingPromise;
    }
    loadingPromise = fetchLocalQuotes();
    await loadingPromise;
    loadingPromise = null;
}

// The main function to get a quote.
export async function generateHopefulQuote(): Promise<Quote> {
    // Ensure the local quotes are loaded.
    await loadLocalQuotes();

    // If for some reason loading fails and the array is empty, provide a hardcoded quote.
    if (!localQuotes || localQuotes.length === 0) {
        return { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" };
    }

    // Select and return a random quote.
    const randomIndex = Math.floor(Math.random() * localQuotes.length);
    return localQuotes[randomIndex];
}
