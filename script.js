// Joke API endpoints
const JOKE_APIS = [
    {
        url: 'https://official-joke-api.appspot.com/random_joke',
        parse: (data) => `${data.setup} ${data.punchline}`
    },
    {
        url: 'https://v2.jokeapi.dev/joke/Any?type=single',
        parse: (data) => data.joke
    },
    {
        url: 'https://api.api-ninjas.com/v1/jokes',
        parse: (data) => data[0].joke,
        headers: { 'X-Api-Key': 'your-api-key-here' }
    }
];

let jokeCount = 0;
let currentJoke = '';

// DOM Elements
const generateBtn = document.getElementById('generate-btn');
const copyBtn = document.getElementById('copy-btn');
const jokeText = document.getElementById('joke-text');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const errorText = document.getElementById('error-text');
const countDisplay = document.getElementById('count');

// Event Listeners
generateBtn.addEventListener('click', generateJoke);
copyBtn.addEventListener('click', copyJoke);

// Function to fetch joke from API
async function generateJoke() {
    try {
        // Hide error and show loading
        errorDiv.classList.add('hidden');
        loadingDiv.classList.remove('hidden');
        jokeText.textContent = '';

        // Use the first API (most reliable)
        const apiConfig = JOKE_APIS[0];
        const response = await fetch(apiConfig.url);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        currentJoke = apiConfig.parse(data);

        // Display joke with animation
        loadingDiv.classList.add('hidden');
        jokeText.textContent = currentJoke;
        jokeCount++;
        countDisplay.textContent = jokeCount;

        // Add animation
        jokeText.parentElement.style.animation = 'none';
        setTimeout(() => {
            jokeText.parentElement.style.animation = 'slideIn 0.5s ease-out';
        }, 10);

    } catch (error) {
        console.error('Error fetching joke:', error);
        loadingDiv.classList.add('hidden');
        errorDiv.classList.remove('hidden');
        errorText.textContent = '⚠️ Failed to load joke. Please try again!';
    }
}

// Function to copy joke to clipboard
function copyJoke() {
    if (!currentJoke) {
        errorDiv.classList.remove('hidden');
        errorText.textContent = 'No joke to copy! Generate one first.';
        return;
    }

    navigator.clipboard.writeText(currentJoke).then(() => {
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    }).catch(() => {
        errorDiv.classList.remove('hidden');
        errorText.textContent = 'Failed to copy joke to clipboard.';
    });
}

// Auto-generate first joke on page load
window.addEventListener('load', () => {
    generateJoke();
});
