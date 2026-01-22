console.log("App loaded");

// ---------------- AUTH ----------------
function signup() {
  const u = document.getElementById("su-username").value;
  const p = document.getElementById("su-password").value;

  if (!u || !p) return alert("Fill all fields");

  localStorage.setItem("user_" + u, JSON.stringify({ username: u, password: p }));
  alert("Account created!");
  window.location.href = "login.html";
}

function login() {
  const u = document.getElementById("li-username").value;
  const p = document.getElementById("li-password").value;

  const data = localStorage.getItem("user_" + u);
  if (!data) return alert("User not found");

  const user = JSON.parse(data);
  if (user.password !== p) return alert("Wrong password");

  localStorage.setItem("currentUser", u);
  window.location.href = "dashboard.html";
}

// ---------------- FLASHCARDS ----------------
const flashcards = {
  science: [
    ["What is Photosynthesis?", "Plants make food using sunlight"],
    ["Gravity?", "Force that pulls objects to Earth"],
    ["Atom?", "Smallest unit of matter"],
    ["Water chemical formula?", "H2O"],
    ["Force formula?", "Mass × Acceleration"],
    ["Speed formula?", "Distance ÷ Time"],
    ["Newton's 2nd Law?", "F = ma"],
    ["Light speed?", "3×10^8 m/s"],
    ["Periodic table?", "Table of elements"],
    ["Mitosis?", "Cell division"],
    ["Plant pigment for photosynthesis?", "Chlorophyll"],
    ["H2O state at 100°C?", "Gas (steam)"],
    ["Human blood type?", "A, B, AB, O"],
    ["Electric current unit?", "Ampere"],
    ["Sound travels fastest in?", "Solids"],
    ["Force unit?", "Newton"],
    ["Pressure formula?", "Force ÷ Area"],
    ["Energy formula?", "Mass × Speed of light^2"],
    ["Density formula?", "Mass ÷ Volume"],
    ["pH scale?", "0-14"]
  ],
  math: [
    ["2 + 2?", "4"],
    ["5 × 6?", "30"],
    ["Area of square?", "Side × Side"],
    ["π value?", "3.14"],
    ["Square root of 81?", "9"],
    ["Factorial of 5?", "120"],
    ["Derivative of x^2?", "2x"],
    ["Integral of 2x?", "x^2 + C"],
    ["Prime number example?", "7"],
    ["Even number example?", "4"],
    ["Odd number example?", "5"],
    ["Pythagoras theorem?", "a^2 + b^2 = c^2"],
    ["Slope formula?", "(y2-y1)/(x2-x1)"],
    ["Area of circle?", "πr^2"],
    ["Volume of cube?", "side^3"],
    ["Simple interest?", "P×R×T/100"],
    ["Percentage formula?", "(part/total)×100"],
    ["Probability formula?", "Favorable ÷ Total"],
    ["Quadratic formula?", "(-b±√(b²-4ac))/2a"],
    ["Distance formula?", "√((x2-x1)^2 + (y2-y1)^2)"]
  ],
  english: [
    ["Noun?", "Name of person/place/thing"],
    ["Verb?", "Action word"],
    ["Adjective?", "Describes noun"],
    ["Adverb?", "Describes verb/adjective"],
    ["Pronoun?", "Replaces noun"],
    ["Synonym of happy?", "Joyful"],
    ["Antonym of cold?", "Hot"],
    ["Plural of mouse?", "Mice"],
    ["Past tense of go?", "Went"],
    ["Future tense of run?", "Will run"],
    ["Comparative of good?", "Better"],
    ["Superlative of fast?", "Fastest"],
    ["Homophone of sea?", "See"],
    ["Homograph of lead?", "Lead (metal) / lead (verb)"],
    ["Subject of a sentence?", "Who/what performs action"],
    ["Object of a sentence?", "Receives action"],
    ["Direct speech?", "Exact words spoken"],
    ["Indirect speech?", "Reported speech"],
    ["Countable noun?", "Can be counted"],
    ["Uncountable noun?", "Cannot be counted"]
  ],
  computer: [
    ["CPU?", "Brain of computer"],
    ["RAM?", "Memory for running programs"],
    ["ROM?", "Read-only memory"],
    ["HTML?", "Structure of web"],
    ["CSS?", "Style of web"],
    ["JavaScript?", "Interactive behavior"],
    ["Binary system?", "0s and 1s"],
    ["IP Address?", "Internet Protocol address"],
    ["Algorithm?", "Step-by-step solution"],
    ["Loop in programming?", "Repeating instructions"],
    ["Function?", "Reusable block of code"],
    ["Database?", "Organized data storage"],
    ["Firewall?", "Network security system"],
    ["Operating System?", "Software managing hardware"],
    ["Compiler?", "Translates code to machine language"],
    ["Variable?", "Storage for data"],
    ["Array?", "Collection of items"],
    ["Boolean?", "True or false"],
    ["Syntax?", "Code rules"],
    ["Binary search?", "Divide and conquer search"]
  ],
  history: [
    ["Who was Napoleon?", "French leader"],
    ["WWII started?", "1939"],
    ["Independence of USA?", "1776"],
    ["Industrial revolution?", "18th-19th century"],
    ["French revolution?", "1789"],
    ["Gandhi?", "Leader of Indian independence"],
    ["Cold War?", "USA vs USSR tension"],
    ["First man on moon?", "Neil Armstrong"],
    ["Magna Carta?", "1215 document limiting king"],
    ["Roman Empire?", "Ancient empire in Europe"],
    ["Egypt pyramids?", "Tombs for pharaohs"],
    ["Renaissance?", "Cultural revival in Europe"],
    ["Printing press?", "Invented by Gutenberg"],
    ["Great Depression?", "1929 economic crisis"],
    ["World War I?", "1914-1918"],
    ["Berlin Wall?", "1961-1989 divide Germany"],
    ["Alexander the Great?", "Macedonian conqueror"],
    ["Cold War symbol?", "Iron Curtain"],
    ["Socrates?", "Greek philosopher"],
    ["Marco Polo?", "Explorer to China"]
  ]
};

// Flashcard navigation
let currentSubject = "science";
let cardIndex = 0;
let flipped = false;

function loadFlashcards() {
  currentSubject = document.getElementById("subject").value;
  cardIndex = 0;
  flipped = false;
  document.getElementById("card").innerText =
    flashcards[currentSubject][0][0];
}

function flip() {
  const card = document.getElementById("card");
  if (!card) return;

  card.innerText = flipped
    ? flashcards[currentSubject][cardIndex][0]
    : flashcards[currentSubject][cardIndex][1];
  flipped = !flipped;
}

function nextCard() {
  cardIndex = (cardIndex + 1) % flashcards[currentSubject].length;
  flipped = false;
  document.getElementById("card").innerText =
    flashcards[currentSubject][cardIndex][0];
}

// ---------------- QUIZZES ----------------
const quizzes = {
  science: [
    { q: "Which planet is known as the Red Planet?", options: ["Earth","Mars","Jupiter","Venus"], answer: "Mars" },
    { q: "What is H2O?", options: ["Water","Oxygen","Hydrogen","Helium"], answer: "Water" },
    { q: "Newton's First Law?", options: ["Inertia","Gravity","Force","Speed"], answer: "Inertia" },
    { q: "Unit of force?", options: ["Newton","Joule","Ampere","Watt"], answer: "Newton" },
    { q: "Light travels fastest in?", options: ["Air","Water","Vacuum","Steel"], answer: "Vacuum" },
    { q: "Atomic number of hydrogen?", options: ["1","2","8","6"], answer: "1" },
    { q: "pH of water?", options: ["7","1","14","10"], answer: "7" },
    { q: "Mitosis produces?", options: ["2 identical cells","4 cells","1 cell","3 cells"], answer: "2 identical cells" },
    { q: "Chlorophyll found in?", options: ["Leaves","Roots","Stem","Flowers"], answer: "Leaves" },
    { q: "Human heart chambers?", options: ["4","2","3","1"], answer: "4" }
  ],
  math: [
    { q: "2+2?", options:["3","4","5","6"], answer:"4" },
    { q: "Square root of 64?", options:["6","8","10","4"], answer:"8" },
    { q: "5×7?", options:["35","30","25","40"], answer:"35" },
    { q: "Area of circle?", options:["πr²","2πr","πd","r²"], answer:"πr²" }
  ],
  english: [
    { q:"Past tense of go?", options:["Went","Go","Gone","Going"], answer:"Went" },
    { q:"Synonym of happy?", options:["Sad","Joyful","Angry","Tired"], answer:"Joyful" }
  ],
  computer: [
    { q:"CPU stands for?", options:["Central Processing Unit","Computer Personal Unit","Central Power Unit","Computer Processing Unit"], answer:"Central Processing Unit" }

  ],
  history: [
    { q:"WWII started?", options:["1914","1939","1945","1929"], answer:"1939" }
  ]
};

// Load quiz
function loadQuiz() {
  const subject = document.getElementById("quizSubject").value;
  const quizList = quizzes[subject];
  const randomIndex = Math.floor(Math.random() * quizList.length);
  const quiz = quizList[randomIndex];

  document.getElementById("question").innerText = quiz.q;
  const answers = document.getElementById("answers");
  answers.innerHTML = "";

  quiz.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.innerText = opt;
    btn.onclick = () =>
      alert(opt === quiz.answer ? "Correct" : "Wrong");
    answers.appendChild(btn);
  });
}

// ---------------- TIMER ----------------
let seconds = 0;
let timerInterval = null;

// Start the timer
function startTimer() {
  if (timerInterval) return; // Prevent multiple intervals
  const timeDisplay = document.getElementById("time");
  if (!timeDisplay) return;

  timerInterval = setInterval(() => {
    seconds++;
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    timeDisplay.innerText = `${minutes}m ${secs}s`;
  }, 1000);
}

// Stop the timer
function stopTimer() {
  if (!timerInterval) return;
  clearInterval(timerInterval);
  timerInterval = null;

  // Save study time in minutes to localStorage
  let total = Number(localStorage.getItem("study") || 0);
  total += Math.floor(seconds / 60);
  localStorage.setItem("study", total);

  seconds = 0; // reset seconds
  document.getElementById("time").innerText = "0m 0s";
  alert(`Study time saved! Total: ${total} minutes`);
}
