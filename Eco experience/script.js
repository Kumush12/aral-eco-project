"use strict";

/* ==========================================
   1. HELPER FUNCTIONS
========================================== */

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const random = (min, max) =>
    Math.random() * (max - min) + min;

const clamp = (value, min, max) =>
    Math.max(min, Math.min(max, value));


/* ==========================================
   2. MOBILE MENU
========================================== */

const menuToggle = $("#menuToggle");
const mainNav = $("#mainNav");

if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
        mainNav.classList.toggle("active");

        const open = mainNav.classList.contains("active");

        menuToggle.textContent = open ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", open);
    });

    mainNav.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            mainNav.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });
}


/* ==========================================
   3. BACK TO TOP
========================================== */

const backToTop = $("#backToTop");

if (backToTop) {
    window.addEventListener("scroll", () => {
        backToTop.classList.toggle("visible", window.scrollY > 400);
    });

    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* ==========================================
   4. FOOTER
========================================== */

const footerYear = $("#footerYear");

if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}


/* ==========================================
   5. SATELLITE TIMELINE
========================================== */

const satelliteImage = $("#satelliteImage");
const satelliteYear = $("#satelliteYear");
const satelliteTitle = $("#satelliteTitle");
const satelliteDescription = $("#satelliteDescription");

const satelliteData = {
    "1973": {
        title: "Orol dengizining avvalgi holati",
        description:
            "1973-yilda Orol dengizi katta suv havzasi edi.",
        image:
            "https://svs.gsfc.nasa.gov/vis/a000000/a002100/a002117/aral.date.1973.jpg"
    },

    "1987": {
        title: "Suv sathining pasayishi",
        description:
            "1987-yilga kelib dengiz maydoni sezilarli darajada qisqara boshlagan edi.",
        image:
            "https://svs.gsfc.nasa.gov/vis/a000000/a002100/a002117/aral.date.1987.jpg"
    },

    "2000": {
        title: "Orolning keskin qisqarishi",
        description:
            "2000-yilda Orol dengizining katta qismi qurib qolgan edi.",
        image:
            "https://svs.gsfc.nasa.gov/vis/a000000/a002100/a002117/aral.date.2000.jpg"
    },

    "2010": {
        title: "Orol dengizining yangi ko‘rinishi",
        description:
            "2011-yilgi NASA kuzatuvlari dengizning keskin o‘zgargan holatini ko‘rsatadi.",
        image:
            "https://svs.gsfc.nasa.gov/vis/a010000/a010800/a010862/aral_sea_30fps_2011_1024x576.jpg"
    }
};

function changeSatelliteYear(year) {
    const data = satelliteData[year];

    if (!data || !satelliteImage) return;

    satelliteYear.textContent = year;
    satelliteTitle.textContent = data.title;
    satelliteDescription.textContent = data.description;

    $$(".year-tab").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.year === year
        );
    });

    satelliteImage.style.backgroundImage = "none";
    satelliteImage.textContent = "Tasvir yuklanmoqda...";

    const image = new Image();

    image.onload = () => {
        satelliteImage.textContent = "";
        satelliteImage.style.backgroundImage =
            `url("${data.image}")`;
    };

    image.onerror = () => {
        satelliteImage.textContent =
            "Tasvir yuklanmadi. Internet aloqasini tekshiring.";
    };

    image.src = data.image;
}

$$(".year-tab").forEach(button => {
    button.addEventListener("click", () => {
        changeSatelliteYear(button.dataset.year);
    });
});

changeSatelliteYear("1973");


/* ==========================================
   6. ECO MISSIONS
========================================== */

const missions = [
    {
        icon: "🌳",
        title: "Qurigan yerga hayot qaytarish",
        description:
            "Orolbo‘yi hududida tuproq sho‘rlangan va iqlim quruq. Qaysi o‘simlikni ekish ma’qul?",
        options: [
            "Oddiy maysazor o'ti",
            "Saksovul",
            "Tropik palma"
        ],
        answer: 1,
        explanation:
            "To‘g‘ri! Saksovul qurg‘oqchil hududlarga moslashgan."
    },
    {
        icon: "💧",
        title: "Suvni tejash",
        description:
            "Qishloq xo‘jaligida suv sarfini kamaytirish uchun qaysi usul samaraliroq?",
        options: [
            "Suvni ochiq kanalda uzoq masofaga oqizish",
            "Tomchilatib sug‘orish",
            "Ekinlarni kun bo‘yi suvga bostirish"
        ],
        answer: 1,
        explanation:
            "Tomchilatib sug‘orish suvni bevosita o‘simlik ildiziga yetkazadi."
    },
    {
        icon: "🌬️",
        title: "Chang bo‘ronlariga qarshi",
        description:
            "Chang va tuz tarqalishini kamaytirish uchun nima qilish mumkin?",
        options: [
            "Saksovul va boshqa mos o‘simliklarni ekish",
            "Ko‘proq daraxtlarni kesish",
            "Tuproqni ochiq qoldirish"
        ],
        answer: 0,
        explanation:
            "O‘simlik qoplami tuproqni mustahkamlaydi."
    },
    {
        icon: "♻️",
        title: "Chiqindilarni boshqarish",
        description:
            "Plastik chiqindilarni kamaytirishning yaxshi usuli qaysi?",
        options: [
            "Bir martalik paketlarni ko‘paytirish",
            "Chiqindilarni tabiatga tashlash",
            "Qayta ishlatiladigan sumkadan foydalanish"
        ],
        answer: 2,
        explanation:
            "Qayta ishlatiladigan sumkalar plastik chiqindilarni kamaytiradi."
    },
    {
        icon: "🐟",
        title: "Tabiat muvozanati",
        description:
            "Suv havzalaridagi tirik organizmlarni himoya qilish uchun nima muhim?",
        options: [
            "Suvni ifloslantirmaslik",
            "Barcha baliqlarni ovlash",
            "Suvga chiqindi tashlash"
        ],
        answer: 0,
        explanation:
            "Toza suv ekotizim uchun zarur."
    }
];

let currentMission = 0;
let missionsCompleted = 0;
let missionPoints = 0;

const missionNumber = $("#missionNumber");
const missionIcon = $("#missionIcon");
const missionTitle = $("#missionTitle");
const missionDescription = $("#missionDescription");
const missionOptions = $("#missionOptions");
const missionFeedback = $("#missionFeedback");
const nextMission = $("#nextMission");

function showMission() {
    const mission = missions[currentMission];

    if (!mission) {
        finishMissions();
        return;
    }

    missionNumber.textContent =
        `MISSIYA ${String(currentMission + 1).padStart(2, "0")}`;

    missionIcon.textContent = mission.icon;
    missionTitle.textContent = mission.title;
    missionDescription.textContent = mission.description;

    missionOptions.innerHTML = "";
    missionFeedback.textContent = "";
    nextMission.hidden = true;

    mission.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "mission-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            answerMission(index);
        });

        missionOptions.appendChild(button);
    });
}

function answerMission(selectedIndex) {
    const mission = missions[currentMission];

    const buttons = missionOptions.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === mission.answer) {
            button.classList.add("correct");
        } else if (index === selectedIndex) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === mission.answer) {
        missionsCompleted++;
        missionPoints += 10;

        missionFeedback.textContent = "✓ " + mission.explanation;
    } else {
        missionFeedback.textContent = "✗ " + mission.explanation;
    }

    $("#missionsCompleted").textContent = missionsCompleted;
    $("#missionPoints").textContent = missionPoints;

    nextMission.hidden = false;
}

function finishMissions() {
    missionNumber.textContent = "MISSIYALAR TUGADI";
    missionIcon.textContent = "🌍";
    missionTitle.textContent = "Ajoyib natija!";

    missionDescription.textContent =
        `Siz ${missions.length} ta missiyadan ${missionsCompleted} tasini to‘g‘ri bajardingiz.`;

    missionOptions.innerHTML = "";
    missionFeedback.textContent = `Jami ball: ${missionPoints}`;

    nextMission.textContent = "Qayta boshlash";
    nextMission.hidden = false;
}

if (nextMission) {
    nextMission.addEventListener("click", () => {
        if (currentMission >= missions.length - 1) {
            currentMission = 0;
            missionsCompleted = 0;
            missionPoints = 0;

            $("#missionsCompleted").textContent = "0";
            $("#missionPoints").textContent = "0";

            nextMission.textContent = "Keyingi missiya →";
        } else {
            currentMission++;
        }

        showMission();
    });
}

if (missionOptions) showMission();


/* ==========================================
   7. QUIZ QUESTIONS
========================================== */

const quizQuestions = [
    {
        question: "Orol dengizi qaysi ikki davlat hududlari oralig‘ida joylashgan?",
        options: [
            "O‘zbekiston va Qozog‘iston",
            "O‘zbekiston va Tojikiston",
            "Qozog‘iston va Qirg‘iziston"
        ],
        answer: 0
    },
    {
        question: "Orol dengizining qisqarishiga asosiy sabab nima bo‘lgan?",
        options: [
            "Vulqon otilishi",
            "Daryolar suvining sug‘orishga burilishi",
            "Muzliklarning ko‘payishi"
        ],
        answer: 1
    },
    {
        question: "Orolbo‘yi hududida qaysi daraxt ekish muhim hisoblanadi?",
        options: [
            "Saksovul",
            "Banan daraxti",
            "Kakao daraxti"
        ],
        answer: 0
    },
    {
        question: "Tomchilatib sug‘orishning asosiy foydasi nima?",
        options: [
            "Suv sarfini oshiradi",
            "Tuproqni ifloslantiradi",
            "Suvni tejashga yordam beradi"
        ],
        answer: 2
    },
    {
        question: "Qurigan dengiz tubidan ko‘tariladigan chang tarkibida nima bo‘lishi mumkin?",
        options: [
            "Tuz va chang zarralari",
            "Faqat toza suv",
            "Faqat kislorod"
        ],
        answer: 0
    },
    {
        question: "Qayta ishlash belgisi nimani anglatadi?",
        options: [
            "Chiqindini yoqish kerakligini",
            "Materialni qayta ishlash mumkinligini",
            "Chiqindini ko‘mish kerakligini"
        ],
        answer: 1
    },
    {
        question: "Daraxtlar fotosintez jarayonida qaysi gazni yutadi?",
        options: [
            "Karbonat angidrid",
            "Geliy",
            "Vodorod"
        ],
        answer: 0
    },
    {
        question: "Biologik xilma-xillik nima?",
        options: [
            "Faqat daraxtlar soni",
            "Faqat suv miqdori",
            "Tirik organizmlarning xilma-xilligi"
        ],
        answer: 2
    },
    {
        question: "Suvni tejashning kundalik usuli qaysi?",
        options: [
            "Jo‘mrakni ochiq qoldirish",
            "Keraksiz paytda jo‘mrakni yopish",
            "Suvni bekorga oqizish"
        ],
        answer: 1
    },
    {
        question: "Orolbo‘yi hududini tiklashda nima muhim?",
        options: [
            "Ekologik loyihalar va barqaror yechimlar",
            "Tabiiy resurslardan cheksiz foydalanish",
            "O‘simliklarni kamaytirish"
        ],
        answer: 0
    }
];


/* ==========================================
   8. CONFETTI EFFECT
========================================== */

const confettiCanvas = $("#confettiCanvas");
const confettiCtx = confettiCanvas
    ? confettiCanvas.getContext("2d")
    : null;

let confettiPieces = [];
let confettiAnimation = null;

function resizeConfettiCanvas() {
    if (!confettiCanvas) return;

    const ratio = window.devicePixelRatio || 1;

    confettiCanvas.width = window.innerWidth * ratio;
    confettiCanvas.height = window.innerHeight * ratio;

    confettiCtx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

window.addEventListener("resize", resizeConfettiCanvas);
resizeConfettiCanvas();

function launchConfetti() {
    if (!confettiCanvas || !confettiCtx) return;

    confettiPieces = [];

    for (let i = 0; i < 130; i++) {
        confettiPieces.push({
            x: random(0, window.innerWidth),
            y: random(-window.innerHeight, 0),
            size: random(4, 9),
            speed: random(2, 6),
            rotation: random(0, 360),
            rotationSpeed: random(-5, 5),
            color: [
                "#35a66e",
                "#f2c66d",
                "#e87575",
                "#6da8df",
                "#a58be0"
            ][Math.floor(random(0, 5))]
        });
    }

    if (confettiAnimation) {
        cancelAnimationFrame(confettiAnimation);
    }

    const start = performance.now();

    function animate(now) {
        const elapsed = now - start;

        confettiCtx.clearRect(
            0,
            0,
            window.innerWidth,
            window.innerHeight
        );

        confettiPieces.forEach(piece => {
            piece.y += piece.speed;
            piece.x += Math.sin(piece.y * 0.02);
            piece.rotation += piece.rotationSpeed;

            confettiCtx.save();

            confettiCtx.translate(piece.x, piece.y);
            confettiCtx.rotate(piece.rotation * Math.PI / 180);

            confettiCtx.fillStyle = piece.color;
            confettiCtx.fillRect(
                -piece.size / 2,
                -piece.size / 2,
                piece.size,
                piece.size * 1.6
            );

            confettiCtx.restore();
        });

        if (elapsed < 3500) {
            confettiAnimation = requestAnimationFrame(animate);
        } else {
            confettiCtx.clearRect(
                0,
                0,
                window.innerWidth,
                window.innerHeight
            );

            confettiAnimation = null;
        }
    }

    confettiAnimation = requestAnimationFrame(animate);
}


/* ==========================================
   9. QUIZ LOGIC
========================================== */

let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;

const quizArea = $("#quizArea");
const quizNext = $("#quizNext");
const quizCount = $("#quizCount");
const quizScoreText = $("#quizScore");
const quizProgress = $("#quizProgress");
const quizResult = $("#quizResult");

function showQuizFeedback(message, type) {
    let feedback = $("#quizFeedback");

    if (!feedback) {
        feedback = document.createElement("div");
        feedback.id = "quizFeedback";
        feedback.className = "quiz-feedback";

        quizArea.appendChild(feedback);
    }

    feedback.className = `quiz-feedback ${type}`;
    feedback.textContent = message;
}

function showQuestion() {
    if (!quizArea) return;

    quizAnswered = false;

    const question = quizQuestions[quizIndex];

    quizCount.textContent =
        `SAVOL ${quizIndex + 1} / ${quizQuestions.length}`;

    quizScoreText.textContent =
        `TO‘G‘RI JAVOBLAR: ${quizScore}`;

    quizProgress.style.width =
        `${(quizIndex / quizQuestions.length) * 100}%`;

    quizArea.innerHTML = "";

    const heading = document.createElement("h3");
    heading.className = "quiz-question";
    heading.textContent = question.question;

    quizArea.appendChild(heading);

    question.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "quiz-option";
        button.textContent = option;

        button.addEventListener("click", () => {
            answerQuestion(index);
        });

        quizArea.appendChild(button);
    });

    quizNext.disabled = true;
    quizNext.hidden = false;

    quizNext.textContent =
        quizIndex === quizQuestions.length - 1
            ? "Natijani ko‘rish →"
            : "Keyingi savol →";

    quizResult.hidden = true;
}

function answerQuestion(selectedIndex) {
    if (quizAnswered) return;

    quizAnswered = true;

    const question = quizQuestions[quizIndex];
    const buttons = quizArea.querySelectorAll(".quiz-option");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== question.answer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === question.answer) {
        quizScore++;

        showQuizFeedback("CORRECT! Ajoyib javob! +1 ball", "success");
        launchConfetti();
    } else {
        showQuizFeedback("OOPS! Bu safar noto‘g‘ri. To‘g‘ri javob yashil rangda.", "error");
    }

    quizScoreText.textContent =
        `TO‘G‘RI JAVOBLAR: ${quizScore}`;

    quizNext.disabled = false;
}

function finishQuiz() {
    quizArea.innerHTML = "";

    quizProgress.style.width = "100%";

    quizCount.textContent = "VIKTORINA YAKUNLANDI";

    quizScoreText.textContent =
        `NATIJA: ${quizScore}/${quizQuestions.length}`;

    quizNext.hidden = true;
    quizResult.hidden = false;

    let message;

    if (quizScore >= 9) {
        message = "Ajoyib! Siz ekologiya bo‘yicha juda yaxshi bilimga egasiz.";
        launchConfetti();
    } else if (quizScore >= 6) {
        message = "Yaxshi natija! Yana biroz o‘rganish orqali bilimingizni oshiring.";
    } else {
        message = "Harakat yaxshi! Orol dengizi va ekologiya haqida yana ma’lumot o‘rganing.";
    }

    quizResult.innerHTML = `
        <h3>Natijangiz: ${quizScore}/${quizQuestions.length}</h3>
        <p>${message}</p>
        <button class="btn btn-primary" id="restartQuiz">
            Qayta boshlash
        </button>
    `;

    $("#restartQuiz").addEventListener("click", () => {
        quizIndex = 0;
        quizScore = 0;
        showQuestion();
    });
}

if (quizNext && quizArea) {
    showQuestion();

    quizNext.addEventListener("click", () => {
        if (!quizAnswered) return;

        if (quizIndex < quizQuestions.length - 1) {
            quizIndex++;
            showQuestion();
        } else {
            finishQuiz();
        }
    });
}

/* ==========================================
   10. ARAL RUNNER — NEW GAME ENGINE
========================================== */

const canvas = $("#gameCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;

const gameOverlay = $("#gameOverlay");
const startGameButton = $("#startGame");

const seedCountElement = $("#seedCount");
const treeCountElement = $("#treeCount");
const gameLevelElement = $("#gameLevel");
const waterCountElement = $("#waterCount");

const energyBar = $("#energyBar");
const waterBar = $("#waterBar");
const gameObjective = $("#gameObjective");
const gameMessage = $("#gameMessage");

const GAME_WIDTH = 900;
const GAME_HEIGHT = 450;
const GROUND_Y = 365;

const INITIAL_LIVES = 3;
const SEEDS_TO_PLANT = 3;
const WATER_COST = 15;

let gameRunning = false;
let animationFrame = null;
let lastFrameTime = 0;

let score = 0;
let highScore = Number(localStorage.getItem("aralRunnerBest")) || 0;

let seeds = 0;
let trees = 0;
let water = 100;
let lives = INITIAL_LIVES;

let speed = 6;
let distance = 0;
let level = 1;

let keys = {};

let obstacles = [];
let collectibles = [];
let particles = [];

let spawnTimer = 0;
let collectibleTimer = 0;

let stormTimer = 0;
let stormDuration = 0;
let stormActive = false;

let invulnerableTimer = 0;
let shieldTimer = 0;

let combo = 0;
let comboTimer = 0;


/* ==========================================
   11. PLAYER
========================================== */

const player = {
    x: 125,
    y: GROUND_Y - 55,

    width: 38,
    height: 55,

    velocityY: 0,
    jumping: false
};

const GRAVITY = 0.72;
const JUMP_POWER = -15;


/* ==========================================
   12. GAME INTERFACE
========================================== */

function updateGameStats() {
    if (seedCountElement) {
        seedCountElement.textContent = seeds;
    }

    if (treeCountElement) {
        treeCountElement.textContent = trees;
    }

    if (gameLevelElement) {
        gameLevelElement.textContent = level;
    }

    if (waterCountElement) {
        waterCountElement.textContent = `${water}%`;
    }

    if (energyBar) {
        energyBar.style.width =
            `${(lives / INITIAL_LIVES) * 100}%`;
    }

    if (waterBar) {
        waterBar.style.width = `${water}%`;
    }

    if (gameObjective) {
        gameObjective.textContent =
            `3 ta urug‘ yig‘ing va E tugmasi bilan saksovul eking. Rekord: ${highScore}`;
    }
}

function showGameMessage(message) {
    if (gameMessage) {
        gameMessage.textContent = message;
    }
}

function updateGameLevel() {
    const newLevel = Math.floor(distance / 1800) + 1;

    if (newLevel > level) {
        level = newLevel;

        showGameMessage(
            `YANGI HUDUD OCHILDI! BOSQICH ${level}`
        );

        createParticles(
            GAME_WIDTH / 2,
            150,
            "#f2c66d"
        );
    }

    speed = Math.min(6 + distance / 900, 15);
}


/* ==========================================
   13. RESET GAME
========================================== */

function resetGame() {
    score = 0;

    seeds = 0;
    trees = 0;
    water = 100;
    lives = INITIAL_LIVES;

    speed = 6;
    distance = 0;
    level = 1;

    obstacles = [];
    collectibles = [];
    particles = [];

    spawnTimer = 0;
    collectibleTimer = 0;

    stormTimer = 0;
    stormDuration = 0;
    stormActive = false;

    invulnerableTimer = 0;
    shieldTimer = 0;

    combo = 0;
    comboTimer = 0;

    player.y = GROUND_Y - player.height;
    player.velocityY = 0;
    player.jumping = false;

    updateGameStats();
}


/* ==========================================
   14. SPAWN OBSTACLES
========================================== */

function spawnObstacle() {
    const chance = Math.random();

    let type;

    if (chance < 0.35) {
        type = "rock";
    } else if (chance < 0.70) {
        type = "deadTree";
    } else {
        type = "salt";
    }

    const obstacle = {
        type,
        x: GAME_WIDTH + 30,
        y: GROUND_Y - 30,
        width: 35,
        height: 30
    };

    if (type === "deadTree") {
        obstacle.y = GROUND_Y - 55;
        obstacle.width = 38;
        obstacle.height = 55;
    }

    if (type === "salt") {
        obstacle.y = GROUND_Y - 25;
        obstacle.width = 45;
        obstacle.height = 25;
    }

    obstacles.push(obstacle);
}


/* ==========================================
   15. SPAWN COLLECTIBLES
========================================== */

function spawnCollectible() {
    const chance = Math.random();

    let type = "seed";

    if (chance > 0.94) {
        type = "shield";
    } else if (chance > 0.86) {
        type = "gold";
    } else if (chance > 0.74) {
        type = "water";
    }

    collectibles.push({
        type,

        x: GAME_WIDTH + 20,
        y: random(235, 315),

        radius: type === "gold" ? 13 : 10,

        collected: false,

        floatOffset: random(0, Math.PI * 2)
    });
}


/* ==========================================
   16. DRAW BACKGROUND
========================================== */

function drawBackground() {
    // Sky gradient
    const sky = ctx.createLinearGradient(
        0, 0, 0, GAME_HEIGHT
    );

    sky.addColorStop(0, "#9fc9c0");
    sky.addColorStop(1, "#f3dfb8");

    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);


    // Sun
    ctx.beginPath();

    ctx.arc(760, 75, 38, 0, Math.PI * 2);

    ctx.fillStyle = "#f4c96e";
    ctx.fill();


    // Distant mountains
    ctx.fillStyle = "#c2b18d";

    ctx.beginPath();

    ctx.moveTo(0, 300);
    ctx.lineTo(140, 225);
    ctx.lineTo(280, 300);

    ctx.lineTo(430, 225);
    ctx.lineTo(600, 300);

    ctx.lineTo(760, 230);
    ctx.lineTo(900, 300);

    ctx.lineTo(900, 450);
    ctx.lineTo(0, 450);

    ctx.fill();


    // Background bushes
    ctx.fillStyle = "#8d9d70";

    for (let i = 0; i < 12; i++) {
        const x =
            ((i * 110 - distance * 0.35) % GAME_WIDTH
                + GAME_WIDTH) % GAME_WIDTH;

        ctx.beginPath();

        ctx.arc(
            x,
            GROUND_Y - 5,
            18,
            Math.PI,
            0
        );

        ctx.fill();
    }


    // Ground
    ctx.fillStyle = "#b99b70";

    ctx.fillRect(
        0,
        GROUND_Y,
        GAME_WIDTH,
        GAME_HEIGHT - GROUND_Y
    );


    // Moving ground details
    ctx.fillStyle = "#806b4d";

    for (let i = 0; i < 35; i++) {
        const x =
            ((i * 65 - distance * 1.5) % GAME_WIDTH
                + GAME_WIDTH) % GAME_WIDTH;

        const y = GROUND_Y + 15 + (i * 13) % 55;

        ctx.fillRect(x, y, 5, 3);
    }
}


/* ==========================================
   17. DRAW PLAYER
========================================== */

function drawPlayer() {
    if (
        invulnerableTimer > 0 &&
        Math.floor(invulnerableTimer / 80) % 2 === 0
    ) {
        return;
    }

    // Shield effect
    if (shieldTimer > 0) {
        ctx.beginPath();

        ctx.arc(
            player.x + player.width / 2,
            player.y + player.height / 2,
            37,
            0,
            Math.PI * 2
        );

        ctx.strokeStyle = "#57c8ee";
        ctx.lineWidth = 4;
        ctx.stroke();
    }


    // Body
    ctx.fillStyle = "#315c46";

    ctx.fillRect(
        player.x,
        player.y + 15,
        player.width,
        player.height - 15
    );


    // Head
    ctx.beginPath();

    ctx.arc(
        player.x + player.width / 2,
        player.y + 10,
        12,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "#e9bd91";
    ctx.fill();


    // Eye
    ctx.fillStyle = "#222";

    ctx.fillRect(
        player.x + 24,
        player.y + 8,
        3,
        3
    );


    // Legs animation
    const legOffset = Math.sin(distance * 0.07) * 6;

    ctx.fillStyle = "#333";

    ctx.fillRect(
        player.x + 4,
        player.y + player.height - 5,
        10,
        5 + legOffset
    );

    ctx.fillRect(
        player.x + 23,
        player.y + player.height - 5,
        10,
        5 - legOffset
    );
}


/* ==========================================
   18. DRAW OBSTACLES
========================================== */

function drawObstacles() {
    obstacles.forEach(obstacle => {

        // ROCK
        if (obstacle.type === "rock") {
            ctx.fillStyle = "#71634f";

            ctx.beginPath();

            ctx.moveTo(obstacle.x, GROUND_Y);

            ctx.lineTo(
                obstacle.x + 8,
                obstacle.y + 5
            );

            ctx.lineTo(
                obstacle.x + 20,
                obstacle.y
            );

            ctx.lineTo(
                obstacle.x + obstacle.width,
                GROUND_Y
            );

            ctx.fill();
        }


        // DEAD TREE
        else if (obstacle.type === "deadTree") {
            ctx.fillStyle = "#775334";

            ctx.fillRect(
                obstacle.x + 13,
                obstacle.y + 15,
                8,
                obstacle.height - 15
            );

            ctx.strokeStyle = "#775334";
            ctx.lineWidth = 6;

            ctx.beginPath();

            ctx.moveTo(
                obstacle.x + 17,
                obstacle.y + 22
            );

            ctx.lineTo(
                obstacle.x + 2,
                obstacle.y
            );

            ctx.moveTo(
                obstacle.x + 17,
                obstacle.y + 20
            );

            ctx.lineTo(
                obstacle.x + 35,
                obstacle.y + 2
            );

            ctx.stroke();
        }


        // SALT CRYSTAL
        else if (obstacle.type === "salt") {
            ctx.fillStyle = "#e8e5d7";

            ctx.beginPath();

            ctx.moveTo(obstacle.x, GROUND_Y);

            ctx.lineTo(
                obstacle.x + 10,
                obstacle.y + 10
            );

            ctx.lineTo(
                obstacle.x + 22,
                obstacle.y
            );

            ctx.lineTo(
                obstacle.x + 35,
                obstacle.y + 8
            );

            ctx.lineTo(
                obstacle.x + obstacle.width,
                GROUND_Y
            );

            ctx.fill();

            ctx.strokeStyle = "#ffffff";
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    });
}


/* ==========================================
   19. DRAW COLLECTIBLES
========================================== */

function drawCollectibles() {
    collectibles.forEach(item => {
        if (item.collected) return;

        const floatY =
            Math.sin(distance * 0.04 + item.floatOffset) * 4;

        const y = item.y + floatY;

        ctx.beginPath();

        ctx.arc(
            item.x,
            y,
            item.radius,
            0,
            Math.PI * 2
        );

        if (item.type === "gold") {
            ctx.fillStyle = "#ffcf42";
        } else if (item.type === "water") {
            ctx.fillStyle = "#55b7e8";
        } else if (item.type === "shield") {
            ctx.fillStyle = "#66d9ed";
        } else {
            ctx.fillStyle = "#e5bd50";
        }

        ctx.fill();


        ctx.font = "14px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        ctx.fillStyle = "#ffffff";

        const symbols = {
            seed: "•",
            gold: "★",
            water: "💧",
            shield: "✦"
        };

        ctx.fillText(
            symbols[item.type],
            item.x,
            y
        );
    });

    ctx.textBaseline = "alphabetic";
}


/* ==========================================
   20. PARTICLES
========================================== */

function createParticles(x, y, color) {
    for (let i = 0; i < 14; i++) {
        particles.push({
            x,
            y,

            vx: random(-3, 3),
            vy: random(-4, 1),

            size: random(2, 5),
            alpha: 1,

            color
        });
    }
}

function updateParticles(delta) {
    particles.forEach(particle => {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        particle.alpha -= 0.02 * delta;
    });

    particles = particles.filter(
        particle => particle.alpha > 0
    );
}

function drawParticles() {
    particles.forEach(particle => {
        ctx.globalAlpha = particle.alpha;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();
    });

    ctx.globalAlpha = 1;
}


/* ==========================================
   21. GAME HUD
========================================== */

function drawLives() {
    ctx.font = "23px Arial";
    ctx.textAlign = "left";

    ctx.fillText(
        "❤️".repeat(lives),
        20,
        35
    );
}

function drawScore() {
    ctx.fillStyle = "#173b2c";

    ctx.font = "bold 20px Arial";
    ctx.textAlign = "right";

    ctx.fillText(
        `SCORE: ${Math.floor(score)}`,
        875,
        35
    );
}

function drawStorm() {
    if (!stormActive) return;

    ctx.fillStyle = "rgba(110, 94, 65, 0.35)";

    ctx.fillRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    ctx.fillStyle = "#ffffff";

    ctx.font = "bold 22px Arial";
    ctx.textAlign = "center";

    ctx.fillText(
        "DUST STORM!",
        GAME_WIDTH / 2,
        85
    );
}

function drawGame() {
    if (!ctx) return;

    ctx.clearRect(
        0,
        0,
        GAME_WIDTH,
        GAME_HEIGHT
    );

    drawBackground();
    drawCollectibles();
    drawObstacles();
    drawParticles();
    drawPlayer();
    drawLives();
    drawScore();
    drawStorm();
}


/* ==========================================
   22. COLLISION SYSTEM
========================================== */

function isColliding(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function getPlayerBox() {
    return {
        x: player.x + 5,
        y: player.y + 5,

        width: player.width - 10,
        height: player.height - 8
    };
}

function loseLife() {
    if (invulnerableTimer > 0) return;

    // Shield protects the player
    if (shieldTimer > 0) {
        shieldTimer = 0;
        invulnerableTimer = 1000;

        showGameMessage(
            "QALQON SIZNI HIMOYA QILDI!"
        );

        createParticles(
            player.x + 20,
            player.y + 25,
            "#55c9ec"
        );

        return;
    }

    lives--;

    invulnerableTimer = 1200;
    combo = 0;

    updateGameStats();

    showGameMessage(
        "To‘siqqa urildingiz! Jon kamaydi."
    );

    if (lives <= 0) {
        endGame("Barcha jonlaringiz tugadi.");
    }
}


/* ==========================================
   23. PLAYER MOVEMENT
========================================== */

function updatePlayer(delta) {
    player.velocityY += GRAVITY * delta;

    player.y += player.velocityY * delta;

    if (player.y + player.height >= GROUND_Y) {
        player.y = GROUND_Y - player.height;

        player.velocityY = 0;
        player.jumping = false;
    }
}

function jump() {
    if (!gameRunning || player.jumping) return;

    player.velocityY = JUMP_POWER;
    player.jumping = true;
}


/* ==========================================
   24. UPDATE OBSTACLES
========================================== */

function updateObstacles(delta) {
    obstacles.forEach(obstacle => {
        obstacle.x -= speed * delta;

        if (isColliding(getPlayerBox(), obstacle)) {
            obstacle.x = -100;

            loseLife();
        }
    });

    obstacles = obstacles.filter(
        obstacle => obstacle.x + obstacle.width > -10
    );
}


/* ==========================================
   25. UPDATE COLLECTIBLES
========================================== */

function updateCollectibles(delta) {
    collectibles.forEach(item => {
        item.x -= speed * delta;

        const itemBox = {
            x: item.x - item.radius,
            y: item.y - item.radius,

            width: item.radius * 2,
            height: item.radius * 2
        };

        if (
            !item.collected &&
            isColliding(getPlayerBox(), itemBox)
        ) {
            item.collected = true;

            combo++;
            comboTimer = 1500;


            if (item.type === "seed") {
                seeds++;
                score += 10;

                showGameMessage(
                    "URUG‘ YIG‘ILDI! +10"
                );
            }


            if (item.type === "gold") {
                seeds += 2;
                score += 50;

                showGameMessage(
                    "GOLDEN SEED! +50 BALL!"
                );

                createParticles(
                    item.x,
                    item.y,
                    "#ffcf42"
                );
            }


            if (item.type === "water") {
                water = Math.min(100, water + 25);

                showGameMessage(
                    "SUV BONUsI! +25%"
                );

                createParticles(
                    item.x,
                    item.y,
                    "#55b7e8"
                );
            }


            if (item.type === "shield") {
                shieldTimer = 7000;

                showGameMessage(
                    "HIMOYA QALQONI FAOLLASHDI!"
                );

                createParticles(
                    item.x,
                    item.y,
                    "#55c9ec"
                );
            }


            if (combo >= 5) {
                score += 25;

                showGameMessage(
                    "COMBO x5! +25 BONUS!"
                );

                combo = 0;

                launchConfetti();
            }

            updateGameStats();
        }
    });

    collectibles = collectibles.filter(
        item => item.x > -30 && !item.collected
    );
}


/* ==========================================
   26. DUST STORM
========================================== */

function updateStorm(delta) {
    const frameTime = delta * 16.67;

    if (!stormActive) {
        stormTimer += frameTime;
    } else {
        stormDuration += frameTime;
    }

    if (!stormActive && stormTimer >= 14000) {
        stormActive = true;
        stormDuration = 0;

        showGameMessage(
            "CHANG BO‘RONI! EHTIYOT BO‘LING!"
        );
    }

    if (stormActive && stormDuration >= 4000) {
        stormActive = false;

        stormTimer = 0;
        stormDuration = 0;

        showGameMessage(
            "Chang bo‘roni tugadi!"
        );
    }
}


/* ==========================================
   27. SPAWNING SYSTEM
========================================== */

function updateSpawning(delta) {
    // delta is measured in frames.
    // Convert it to milliseconds for timers.

    const frameTime = delta * 16.67;

    spawnTimer += frameTime;
    collectibleTimer += frameTime;

    const obstacleDelay = Math.max(
        950,
        1750 - speed * 35
    );

    if (spawnTimer >= obstacleDelay) {
        spawnObstacle();

        spawnTimer = 0;
    }

    if (collectibleTimer >= 1150) {
        spawnCollectible();

        collectibleTimer = 0;
    }
}


/* ==========================================
   28. PLANT SAXAUL
========================================== */

function plantTree() {
    if (!gameRunning) return;

    if (seeds < SEEDS_TO_PLANT) {
        showGameMessage(
            "Saksovul ekish uchun 3 ta urug‘ kerak!"
        );

        return;
    }

    if (water < WATER_COST) {
        showGameMessage(
            "Suv yetarli emas! Suv bonuslarini yig‘ing."
        );

        return;
    }

    seeds -= SEEDS_TO_PLANT;
    water -= WATER_COST;

    trees++;
    score += 100;

    createParticles(
        player.x + 20,
        GROUND_Y - 20,
        "#35a66e"
    );

    updateGameStats();

    showGameMessage(
        `SAKSOVUL EKILDI! +100 BALL. Jami: ${trees}`
    );

    if (trees % 5 === 0) {
        score += 200;

        showGameMessage(
            "SAKSOVUL O‘RMONI! +200 BONUS!"
        );

        launchConfetti();
    }
}


/* ==========================================
   29. GAME OVER
========================================== */

function endGame(message) {
    gameRunning = false;

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);

        animationFrame = null;
    }

    const finalScore = Math.floor(
        score + distance / 10
    );

    if (finalScore > highScore) {
        highScore = finalScore;

        localStorage.setItem(
            "aralRunnerBest",
            highScore
        );
    }

    updateGameStats();

    if (gameOverlay) {
        gameOverlay.style.display = "flex";

        const heading = gameOverlay.querySelector("h3");
        const paragraph = gameOverlay.querySelector("p");

        if (heading) {
            heading.textContent =
                lives > 0
                    ? "MISSION COMPLETE!"
                    : "GAME OVER";
        }

        if (paragraph) {
            paragraph.textContent =
                `${message} Natija: ${finalScore} ball. ` +
                `Saksovullar: ${trees}. Rekord: ${highScore}.`;
        }

        if (startGameButton) {
            startGameButton.textContent =
                "Qayta boshlash";
        }
    }

    showGameMessage(message);
}


/* ==========================================
   30. MAIN GAME LOOP
========================================== */

function gameLoop(timestamp) {
    if (!gameRunning) return;

    const delta = lastFrameTime
        ? Math.min(
            (timestamp - lastFrameTime) / 16.67,
            2
        )
        : 1;

    lastFrameTime = timestamp;

    distance += speed * delta;

    score += 0.05 * speed * delta;

    updateGameLevel();



    const frameTime = delta * 16.67;

    if (invulnerableTimer > 0) {
        invulnerableTimer -= frameTime;
    }

    if (shieldTimer > 0) {
        shieldTimer -= frameTime;
    }

    if (comboTimer > 0) {
        comboTimer -= frameTime;
    } else {
        combo = 0;
    }


    updatePlayer(delta);

    updateSpawning(delta);
    updateObstacles(delta);
    updateCollectibles(delta);

    updateParticles(delta);
    updateStorm(delta);

    updateGameStats();

    drawGame();

    if (gameRunning) {
        animationFrame =
            requestAnimationFrame(gameLoop);
    }
}



function startGame() {
    if (!canvas || !ctx) return;

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    resetGame();

    keys = {};
    lastFrameTime = 0;

    gameRunning = true;

    if (gameOverlay) {
        gameOverlay.style.display = "none";
    }

    showGameMessage(
        "O‘yinga xush kelibsiz! Urug‘ yig‘ing va saksovul eking!"
    );

    animationFrame =
        requestAnimationFrame(gameLoop);
}

if (canvas && ctx) {
    canvas.width = GAME_WIDTH;
    canvas.height = GAME_HEIGHT;

    resetGame();
    drawGame();
}

if (startGameButton) {
    startGameButton.addEventListener(
        "click",
        startGame
    );
}




window.addEventListener("keydown", event => {
    const key = event.key;

    if (
        ["ArrowUp", "ArrowDown", " "].includes(key) &&
        gameRunning
    ) {
        event.preventDefault();
    }

    keys[key] = true;

    if (
        key === " " ||
        key === "ArrowUp" ||
        key === "w" ||
        key === "W"
    ) {
        jump();
    }

    if (key === "e" || key === "E") {
        plantTree();
    }
});

window.addEventListener("keyup", event => {
    keys[event.key] = false;
});



const jumpButton = $("#jumpButton");
const plantButton = $("#plantButton");

if (jumpButton) {
    jumpButton.addEventListener(
        "pointerdown",
        event => {
            event.preventDefault();

            jump();
        }
    );
}

if (plantButton) {
    plantButton.addEventListener(
        "pointerdown",
        event => {
            event.preventDefault();

            plantTree();
        }
    );
}



const registerForm = $("#registerForm");
const registerMessage = $("#registerMessage");

if (registerForm) {
    registerForm.addEventListener("submit", event => {
        event.preventDefault();

        const password = $("#registerPassword").value;
        const confirmPassword = $("#confirmPassword").value;

        if (password.length < 8) {
            registerMessage.textContent =
                "Parol kamida 8 ta belgidan iborat bo‘lishi kerak.";
            return;
        }

        if (password !== confirmPassword) {
            registerMessage.textContent =
                "Parollar bir-biriga mos kelmayapti.";
            return;
        }
        let data = {
                name: $("#firstName").value,
                lastname: $("#lastName").value,
                birthdate: $("#birthDate").value,
                email: $("#registerEmail").value,
                password: password
            }

            console.log(data);
            
        // registerMessage.textContent =
        //     "Ma’lumotlar tekshirildi. Haqiqiy ro‘yxatdan o‘tish uchun server/API kerak.";
        fetch("/back.php", {
            method: "POST",
            headers: {  
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(response => response.text())
        .then(data => {
            console.log(data);
            
            if (data) {
                registerMessage.textContent = "Ro‘yxatdan o‘tish muvaffaqiyatli amalga oshirildi!";
            } else {
                registerMessage.textContent = data.message;
            }
        })
        .catch(error => {
            console.error("Error:", error);
            registerMessage.textContent = "Ro‘yxatdan o‘tishda xatolik yuz berdi.";
        });
    });
}

const loginForm = $("#loginForm");
const loginMessage = $("#loginMessage");

if (loginForm) {
    loginForm.addEventListener("submit", event => {
        event.preventDefault();

        loginMessage.textContent =
            "Login formasi ishlayapti, ammo akkauntga kirish uchun backend/API kerak.";
    });
}



console.log("ECO-EXPERIENCE: All systems loaded.");
