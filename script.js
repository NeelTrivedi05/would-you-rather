const categories = {
    'Deep': [
        'Have a perfect memory for your entire life',
        'Never have to worry about money again',
        'Be able to read any book you want instantly',
        'Have a special connection with nature',
        'Be able to communicate with animals',
        'Have a never-ending supply of clean water and food',
        'Be able to travel anywhere in the world for free',
        'Have a private island with a luxurious mansion',
        'Be able to control the weather',
        'Have a magical book that grants your wishes',
        'Be able to time travel to any point in history',
        'Have a secret identity as a superhero',
        'Be able to shapeshift into any animal',
        'Have a special gift that allows you to heal others',
        'Be able to see the future',
        'Have a never-ending supply of money',
        'Be able to live forever',
        'Be able to control technology with your mind',
        'Have a special talent that makes you famous',
        'Be able to write a bestselling novel',
        'Have a successful business that brings in millions of dollars',
        'Be able to speak any language fluently'
    ],
    'Tech': [
        'Have the latest smartphone every year',
        'Be able to automate any task with technology',
        'Have access to the latest gadgets and innovations',
        'Be able to use AI to make your life easier',
        'Have a personal robot that does everything for you',
        'Be able to control robots and drones with your mind',
        'Have a special app that grants your wishes',
        'Be able to hack into any computer system',
        'Have a virtual reality headset that transports you to other worlds',
        'Be able to create your own video games',
        'Have a 3D printer that can make anything you want',
        'Be able to use augmented reality to enhance your life',
        'Have a special device that can translate any language',
        'Be able to use cryptocurrency to buy anything you want',
        'Have a personal AI assistant that can do everything for you',
        'Be able to use blockchain technology to secure your data',
        'Be able to create your own social media platform',
        'Have a special app that can help you learn any skill',
        'Be able to use the internet of things (IoT) to control your life'
    ],
    'Situation': [
        'Live in a big city or a small town',
        'Travel anywhere in the world for free, but never stay for more than a week',
        'Be stranded on a deserted island with limited resources',
        'Have to live in a homeless shelter for a year',
        'Be forced to move to a different country without any money',
        'Have to work multiple jobs to make ends meet',
        'Be stuck in a traffic jam for hours',
        'Have to take a road trip across the country alone',
        'Be forced to go on a diet for a month',
        'Have to give up your favorite hobby or activity',
        'Be stuck in an elevator with no way out',
        'Have to attend a family reunion with relatives you don\'t get along with',
        'Be forced to move into a tiny apartment',
        'Have to work night shifts for a year',
        'Be stuck in a meeting that never ends',
        'Have to take a break from social media for a month',
        'Be forced to learn a new language for a project',
        'Have to give up your phone or computer for a week',
        'Be stuck on a plane with no way to escape'
    ],
    'Love': [
        'Fall deeply in love with someone who is perfect for you',
        'Be able to fall asleep instantly wherever you are, but never have any meaningful relationships',
        'Have to choose between two people you love equally',
        'Be stuck in a long-term relationship that isn\'t fulfilling',
        'Have to go on a blind date and try to make it work',
        'Be forced to live with a roommate who you don\'t get along with',
        'Have to take a break from dating for a year',
        'Be stuck in a friendship that turns into something more',
        'Have to choose between family loyalty and romantic love',
        'Be forced to go on a date with someone you barely know',
        'Have to end a relationship due to circumstances beyond your control',
        'Be stuck in a cycle of breakups and makeups',
        'Have to navigate online dating and find meaningful connections',
        'Be forced to move away from loved ones for work or school',
        'Have to deal with a toxic partner who doesn\'t love you back',
        'Be stuck in a situation where you have to pretend to be interested in someone',
        'Have to choose between personal growth and romance',
        'Be forced to attend a couples therapy session'
    ],
    'Miscellaneous': [
        'Have a million dollars, but never be able to use it',
        'Be able to eat your favorite food for breakfast every day',
        'Have a private movie theater in your home',
        'Be able to play any musical instrument without practice',
        'Have a special talent that makes you famous',
        'Be able to speak any language fluently',
        'Have access to the latest gadgets and innovations',
        'Be able to control technology with your mind',
        'Have a personal assistant who does everything for you',
        'Be able to travel anywhere in the world for free',
        'Be able to create your own video games',
        'Have a virtual reality headset that transports you to other worlds',
        'Be able to hack into any computer system',
        'Have a special app that grants your wishes',
        'Have a personal robot that does everything for you',
        'Be able to live forever',
        'Have a never-ending supply of clean water and food'
    ]
};

let currentCategory = 'Deep';
let currentQuestions = [];
let totalVotes = 0;
let userChoices = []; // Store user selected text

const categoryContainer = document.getElementById('category-selector');
const questionContainer = document.getElementById('question-area');
const optionA = document.getElementById('option-a');
const optionB = document.getElementById('option-b');
const optionAText = document.getElementById('option-a-text');
const optionBText = document.getElementById('option-b-text');
const votesCount = document.getElementById('votes-count');

const categoryLabel = document.getElementById('current-category-label');

function init() {
    setupCategories();
    loadNewRound();
}

function setupCategories() {
    Object.keys(categories).forEach(cat => {
        const btn = document.createElement('button');
        btn.className = `category-btn ${cat === currentCategory ? 'active' : ''}`;
        btn.textContent = cat;
        btn.onclick = () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = cat;
            categoryLabel.textContent = cat;
            loadNewRound();
        };
        categoryContainer.appendChild(btn);
    });
}

function getRandomQuestion() {
    const categoryQuestions = categories[currentCategory];
    return categoryQuestions[Math.floor(Math.random() * categoryQuestions.length)];
}

function loadNewRound() {
    let q1 = getRandomQuestion();
    let q2 = getRandomQuestion();

    // Ensure we don't get the same question twice
    while (q1 === q2) {
        q2 = getRandomQuestion();
    }

    // Smooth transition
    const gameCard = document.querySelector('.game-card');
    gameCard.style.opacity = '0';
    gameCard.style.transform = 'translateY(10px)';

    setTimeout(() => {
        optionAText.textContent = q1;
        optionBText.textContent = q2;
        gameCard.style.opacity = '1';
        gameCard.style.transform = 'translateY(0)';
    }, 300);
}

function handleVote(option) {
    const textId = option === 'a' ? 'option-a-text' : 'option-b-text';
    const textElement = document.getElementById(textId);
    userChoices.push(textElement.textContent);

    totalVotes++;
    votesCount.textContent = totalVotes;

    // Add some "chosen" feedback
    const btn = option === 'a' ? optionA : optionB;
    btn.style.transform = 'scale(0.95)';

    setTimeout(() => {
        btn.style.transform = 'scale(1)';
        loadNewRound();
    }, 200);
}

optionA.onclick = () => handleVote('a');
optionB.onclick = () => handleVote('b');

window.onload = init;

// --- Personality Analysis Logic ---

const analyzeBtn = document.getElementById('analyze-btn');
const resetBtn = document.getElementById('reset-btn');
const modal = document.getElementById('result-modal');
const closeModalBtn = document.querySelector('.close-modal');

// Keywords per trait
const traits = {
    'Ambition': ['money', 'rich', 'famous', 'business', 'success', 'power', 'leader', ' CEO', 'billionaire', 'won', 'perfect'],
    'Adventure': ['travel', 'explore', 'nature', 'island', 'space', 'fly', 'wild', 'risk', 'journey', 'mountains'],
    'Empathy': ['love', 'family', 'heal', 'animals', 'peace', 'help', 'friend', 'heart', 'kind'],
    'Intellect': ['read', 'book', 'smart', 'genius', 'learn', 'knowledge', 'science', 'tech', 'mind', 'memory'],
    'Chaos': ['hack', 'invisible', 'shapeshift', 'prank', 'crime', 'steal', 'fight', 'chaos', 'storm']
};

// Character Profiles
const characters = [
    {
        name: "Tony Stark",
        trait: "Intellect",
        desc: "You are a genius, billionaire, playboy, philanthropist. You value innovation and wit above all else."
    },
    {
        name: "Indiana Jones",
        trait: "Adventure",
        desc: "You belong in a museum! ...or exploring ancient ruins. You crave excitement and the unknown."
    },
    {
        name: "Forrest Gump",
        trait: "Empathy",
        desc: "You have a heart of gold. You may not know everything, but you know what love is."
    },
    {
        name: "The Great Gatsby",
        trait: "Ambition",
        desc: "You dream big and won't stop until you reach the green light across the bay."
    },
    {
        name: "The Joker",
        trait: "Chaos",
        desc: "Why so serious? You like to shake things up and watch the world burn... strictly metaphorically, we hope."
    }
];

function analyzePersonality() {
    if (userChoices.length < 3) {
        alert("Please answer a few more questions first!");
        return;
    }

    let scores = {
        'Ambition': 0,
        'Adventure': 0,
        'Empathy': 0,
        'Intellect': 0,
        'Chaos': 0
    };

    // Simple keyword matching
    userChoices.forEach(choice => {
        const lowerChoice = choice.toLowerCase();
        for (const [trait, keywords] of Object.entries(traits)) {
            keywords.forEach(keyword => {
                if (lowerChoice.includes(keyword)) {
                    scores[trait]++;
                }
            });
        }
    });

    // Find max trait
    let maxTrait = 'Ambition';
    let maxScore = -1;

    for (const [trait, score] of Object.entries(scores)) {
        if (score > maxScore) {
            maxScore = score;
            maxTrait = trait;
        }
    }

    // Normalize scores for display (out of 10)
    // Assume roughly 1 match per question, so max score might be userChoices.length
    // We'll map 0-max to 0-10 roughly
    const scaleFactor = 10 / (Math.max(1, userChoices.length / 2));

    // Find matching character (or random one with that trait)
    const candidates = characters.filter(c => c.trait === maxTrait);
    const match = candidates[Math.floor(Math.random() * candidates.length)] || characters[0];

    showResults(scores, match, scaleFactor);
}

function showResults(scores, match, scaleFactor) {
    document.getElementById('character-name').textContent = match.name;
    document.getElementById('character-desc').textContent = match.desc;

    const traitsContainer = document.getElementById('traits-container');
    traitsContainer.innerHTML = '';

    for (const [trait, score] of Object.entries(scores)) {
        const barVal = Math.min(100, Math.round(score * scaleFactor * 10)); // Percentage

        const row = document.createElement('div');
        row.className = 'trait-row';
        row.innerHTML = `
            <div class="trait-name">${trait}</div>
            <div class="trait-bar-container">
                <div class="trait-bar-fill" style="width: 0%"></div>
            </div>
            <div style="font-size: 0.8rem; font-weight: bold;">${(score * scaleFactor).toFixed(1)}/10</div>
        `;
        traitsContainer.appendChild(row);

        // Animate bar
        setTimeout(() => {
            row.querySelector('.trait-bar-fill').style.width = `${barVal}%`;
        }, 100);
    }

    modal.classList.add('show');
}

function resetGame() {
    if (!confirm("Are you sure you want to start over? This will clear your choices and votes.")) {
        return;
    }

    // Reset Data
    userChoices = [];
    totalVotes = 0;
    votesCount.textContent = totalVotes;

    // Smooth reload effect
    document.querySelector('.container').style.opacity = '0';
    setTimeout(() => {
        loadNewRound();
        document.querySelector('.container').style.opacity = '1';
    }, 400);
}

analyzeBtn.onclick = analyzePersonality;
resetBtn.onclick = resetGame;

closeModalBtn.onclick = () => {
    modal.classList.remove('show');
};

window.onclick = (event) => {
    if (event.target == modal) {
        modal.classList.remove('show');
    }
};