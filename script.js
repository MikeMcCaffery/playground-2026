const haikus = [
    {
        "title": "The Old Pond",
        "poem": "An old silent pond...\nA frog jumps into the pond—\nSplash! Silence again."
    },
    {
        "title": "Autumn Moon",
        "poem": "The autumn moonlight—\na worm digs silently\ninto the chestnut."
    },
    {
        "title": "First Winter Rain",
        "poem": "First winter rain—\nthe monkey also seems to want\na little straw raincoat."
    },
    {
        "title": "Spring Morning",
        "poem": "A spring morning—\nthe old man\nleaves the misty village."
    },
    {
        "title": "Cuckoo's Song",
        "poem": "Cuckoo's song—\nthrough the haze\nthe moon is dim."
    },
    {
        "title": "The Sea Darkens",
        "poem": "The sea darkens—\nthe voices of the wild ducks\nare faintly white."
    },
    {
        "title": "Summer Grasses",
        "poem": "Summer grasses—\nall that remains\nof soldiers' dreams."
    },
    {
        "title": "Morning Dew",
        "poem": "This road—\nno one goes down it,\nautumn evening."
    },
    {
        "title": "Morning Glory",
        "poem": "Morning glory!\nThe well bucket-entangled,\nI ask for water."
    },
    {
        "title": "First Snowfall",
        "poem": "First snowfall—\nfalling on the bridge,\na crow."
    },
    {
        "title": "Winter Garden",
        "poem": "Winter garden—\nthe moon thinned to a thread,\ninsects cry."
    },
    {
        "title": "Under the Trees",
        "poem": "Under the trees\na hundred blossoms open—\nno one to see."
    },
    {
        "title": "Passing Time",
        "poem": "The passing time—\nflowing water,\nsunset."
    },
    {
        "title": "Loneliness",
        "poem": "In this world,\nwe walk on the roof of hell,\ngazing at flowers."
    },
    {
        "title": "The Narrow Road",
        "poem": "Every day is a journey,\nand the journey itself\nis home."
    }
];

let currentSequence = [];
let currentIndex = -1;

// Fisher-Yates shuffle algorithm
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function initializeSequence() {
    currentSequence = [...Array(haikus.length).keys()];
    shuffleArray(currentSequence);
    currentIndex = -1;
}

function displayNextPoem() {
    currentIndex++;
    
    // If we've reached the end, reshuffle and start over
    if (currentIndex >= haikus.length) {
        initializeSequence();
        currentIndex = 0;
    }
    
    const poemIndex = currentSequence[currentIndex];
    const haiku = haikus[poemIndex];
    
    document.getElementById('poem-title').textContent = haiku.title;
    document.getElementById('poem-text').textContent = haiku.poem;
}

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    initializeSequence();
    displayNextPoem();
    
    document.getElementById('next-poem').addEventListener('click', displayNextPoem);
}); 