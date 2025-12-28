// Array of quotes with text and author
const quotes: Array<{ text: string; author: string }> = [
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Innovation distinguishes between a leader and a follower.",
        author: "Steve Jobs"
    },
    {
        text: "Life is what happens to you while you're busy making other plans.",
        author: "John Lennon"
    },
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "It is during our darkest moments that we must focus to see the light.",
        author: "Aristotle"
    },
    {
        text: "The way to get started is to quit talking and begin doing.",
        author: "Walt Disney"
    },
    {
        text: "Don't let yesterday take up too much of today.",
        author: "Will Rogers"
    },
    {
        text: "You learn more from failure than from success. Don't let it stop you. Failure builds character.",
        author: "Unknown"
    },
    {
        text: "If you are working on something exciting that you really care about, you don't have to be pushed. The vision pulls you.",
        author: "Steve Jobs"
    },
    {
        text: "People who are crazy enough to think they can change the world, are the ones who do.",
        author: "Rob Siltanen"
    },
    {
        text: "Failure will never overtake me if my determination to succeed is strong enough.",
        author: "Og Mandino"
    },
    {
        text: "We may encounter many defeats but we must not be defeated.",
        author: "Maya Angelou"
    }
];

// Function to get a random quote from the array
function getRandomQuote(): { text: string; author: string } {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    return quotes[randomIndex]!;
}

// Function to display a quote in the DOM
function displayQuote(): void {
    // Get the quote elements from the DOM
    const quoteTextElement = document.getElementById('quoteText');
    const quoteAuthorElement = document.getElementById('quoteAuthor');

    // Validate that elements exist
    if (!quoteTextElement) {
        throw new Error('Element with id "quoteText" not found in the DOM');
    }
    if (!quoteAuthorElement) {
        throw new Error('Element with id "quoteAuthor" not found in the DOM');
    }

    // Get a random quote
    const quote = getRandomQuote();

    // Update the DOM with the quote text and author
    quoteTextElement.textContent = quote.text;
    quoteAuthorElement.textContent = `— ${quote.author}`;
}

// Wait for the DOM to be fully loaded before running the code
document.addEventListener('DOMContentLoaded', () => {
    // Display an initial quote when the page loads
    displayQuote();

    // Get the button element
    const newQuoteBtn = document.getElementById('newQuoteBtn');

    // Validate that the button exists
    if (!newQuoteBtn) {
        throw new Error('Element with id "newQuoteBtn" not found in the DOM');
    }

    // Add click event listener to the button
    newQuoteBtn.addEventListener('click', () => {
        displayQuote();
    });
});

