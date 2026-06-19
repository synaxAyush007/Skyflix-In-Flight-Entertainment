const root = document.documentElement;
const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");
const page = document.body.dataset.page;

const items = [
  {
    title: "Night of the Living Dead",
    type: "movie",
    label: "Movie",
    meta: "Horror classic | Public-domain clip | English",
    description: "George A. Romero's influential zombie classic, shown with a normal website video player.",
    colors: ["#176d8c", "#e25241"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Night_of_the_Living_Dead_(1968)_theatrical_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/Night%20of%20the%20Living%20Dead%20(1968).webm",
    sourceType: "video/webm"
  },
  {
    title: "Nosferatu",
    type: "movie",
    label: "Movie",
    meta: "Silent horror | Public-domain clip | German intertitles",
    description: "F. W. Murnau's vampire film, one of cinema's most famous silent horror movies.",
    colors: ["#3a0ca3", "#4cc9f0"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Nosferatu_(1922)_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/Nosferatu%20(1922).webm",
    sourceType: "video/webm"
  },
  {
    title: "Sherlock Jr.",
    type: "movie",
    label: "Movie",
    meta: "Silent comedy | Public-domain clip | English intertitles",
    description: "Buster Keaton enters the movie screen in this famous silent comedy.",
    colors: ["#264653", "#e76f51"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sherlock_Jr._(1924)_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/Sherlock%20Jr.%20(1924).webm",
    sourceType: "video/webm"
  },
  {
    title: "The General",
    type: "movie",
    label: "Movie",
    meta: "Silent action comedy | Public-domain clip | English intertitles",
    description: "Buster Keaton's train-chase comedy adventure from the silent era.",
    colors: ["#073b4c", "#ffd166"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_General_(1926)_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20General%20(1926).webm",
    sourceType: "video/webm"
  },
  {
    title: "The Kid",
    type: "movie",
    label: "Movie",
    meta: "Silent comedy drama | Public-domain clip | English intertitles",
    description: "Charlie Chaplin's classic story about the Tramp and an abandoned child.",
    colors: ["#118ab2", "#ef476f"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Kid_(1921)_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Kid%20(1921).webm",
    sourceType: "video/webm"
  },
  {
    title: "A Trip to the Moon",
    type: "show",
    label: "Short",
    meta: "Fantasy short film | Public-domain clip | Silent",
    description: "Georges Melies' landmark 1902 fantasy short film.",
    colors: ["#780000", "#003049"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Le_Voyage_dans_la_lune.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/Le%20Voyage%20dans%20la%20lune.ogv",
    sourceType: "video/ogg"
  },
  {
    title: "The Great Train Robbery",
    type: "show",
    label: "Short",
    meta: "Western short film | Public-domain clip | Silent",
    description: "A pioneering early film famous for its action storytelling.",
    colors: ["#386641", "#bc6c25"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/The_Great_Train_Robbery_(1903)_poster.jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/The%20Great%20Train%20Robbery%20(1903).webm",
    sourceType: "video/webm"
  },
  {
    title: "The Haunted Castle",
    type: "show",
    label: "Short",
    meta: "Horror short film | Public-domain clip | Silent",
    description: "An early spooky short film by Georges Melies.",
    colors: ["#3d405b", "#81b29a"],
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Le_Manoir_du_diable_(1896).jpg",
    source: "https://commons.wikimedia.org/wiki/Special:FilePath/Le%20Manoir%20du%20diable%20(1896).webm",
    sourceType: "video/webm"
  },
  {
    title: "Cabin Chill Mix",
    type: "music",
    label: "Music",
    meta: "Relax playlist | Demo audio | Instrumental",
    description: "A calm audio track for night flights and quiet cabin time.",
    colors: ["#5e548e", "#2a9d8f"],
    source: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
  },
  {
    title: "Runway Tap",
    type: "game",
    label: "Game",
    meta: "Tap game | 15 seconds | Single player",
    description: "Tap the runway button as many times as possible before time ends.",
    colors: ["#f77f00", "#006d77"],
    game: "tap"
  },
  {
    title: "Cabin Quiz",
    type: "game",
    label: "Game",
    meta: "Quiz game | Flight facts | Single player",
    description: "Answer quick airline entertainment questions and check your score.",
    colors: ["#118ab2", "#ef476f"],
    game: "quiz"
  }
];

let activeFilter = "all";
const savedTitles = new Set(JSON.parse(localStorage.getItem("skyflix-saved") || "[]"));

function setTheme(mode) {
  root.classList.toggle("dark", mode === "dark");
  if (themeIcon) {
    themeIcon.classList.toggle("sun", mode === "dark");
    themeIcon.classList.toggle("moon", mode !== "dark");
  }
  localStorage.setItem("skyflix-theme", mode);
}

function saveWatchlist() {
  localStorage.setItem("skyflix-saved", JSON.stringify([...savedTitles]));
}

function initTheme() {
  setTheme(localStorage.getItem("skyflix-theme") || "light");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      setTheme(root.classList.contains("dark") ? "light" : "dark");
    });
  }
}

function initCatalogue() {
  const catalogueGrid = document.querySelector("#catalogueGrid");
  const searchInput = document.querySelector("#searchInput");
  const filterButtons = document.querySelectorAll(".chip");
  const watchlist = document.querySelector("#watchlist");

  function renderCatalogue() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = items.filter((item) => {
      const matchesFilter = activeFilter === "all" || item.type === activeFilter;
      const haystack = `${item.title} ${item.type} ${item.label || ""} ${item.meta} ${item.description}`.toLowerCase();
      return matchesFilter && haystack.includes(query);
    });

    catalogueGrid.innerHTML = filtered.length
      ? filtered.map(cardTemplate).join("")
      : `<p class="form-note">No entertainment found. Try another search.</p>`;

    document.querySelectorAll(".play-button").forEach((button) => {
      button.addEventListener("click", () => openPlayer(button.dataset.title));
    });

    document.querySelectorAll(".save-button").forEach((button) => {
      button.addEventListener("click", () => {
        const title = button.dataset.title;
        if (savedTitles.has(title)) {
          savedTitles.delete(title);
        } else {
          savedTitles.add(title);
        }
        saveWatchlist();
        renderCatalogue();
        renderWatchlist();
      });
    });
  }

  function cardTemplate(item) {
    const saved = savedTitles.has(item.title);
    const actionText = item.type === "movie" || item.type === "show" ? "Play clip" : item.type === "music" ? "Play music" : "Play game";
    const image = item.image || "";
    const posterStyle = image
      ? `--poster-image: url('${image}'); --poster-a: ${item.colors[0]}; --poster-b: ${item.colors[1]}`
      : `--poster-a: ${item.colors[0]}; --poster-b: ${item.colors[1]}`;
    return `
      <article class="content-card">
        <div class="poster" style="${posterStyle}">
          <span>${(item.label || item.type).toUpperCase()}</span>
        </div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="card-meta">${item.meta}</div>
          <div class="card-actions">
            <button class="play-button" type="button" data-title="${item.title}">${actionText}</button>
            <button class="save-button ${saved ? "saved" : ""}" type="button" data-title="${item.title}">
              ${saved ? "Saved" : "Save"}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderWatchlist() {
    if (!savedTitles.size) {
      watchlist.textContent = "No saved items yet.";
      return;
    }
    watchlist.innerHTML = [...savedTitles].map((title) => `<span class="watch-pill">${title}</span>`).join("");
  }

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      filterButtons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      activeFilter = button.dataset.filter;
      renderCatalogue();
    });
  });

  searchInput.addEventListener("input", renderCatalogue);
  renderCatalogue();
  renderWatchlist();
}

function openPlayer(title) {
  const item = items.find((entry) => entry.title === title);
  const playerTitle = document.querySelector("#playerTitle");
  const playerDescription = document.querySelector("#playerDescription");
  const mediaStage = document.querySelector("#mediaStage");

  playerTitle.textContent = item.title;
  playerDescription.textContent = `${item.description} ${item.meta}.`;

  if (item.type === "movie" || item.type === "show") {
    mediaStage.innerHTML = `
      <video controls autoplay poster="${item.image}">
        <source src="${item.source}" type="${item.sourceType || "video/mp4"}" />
        Your browser does not support video playback.
      </video>
    `;
  }

  if (item.type === "music") {
    mediaStage.innerHTML = `
      <div class="game-box">
        <h3>${item.title}</h3>
        <p class="card-meta">${item.meta}</p>
        <audio controls autoplay>
          <source src="${item.source}" type="audio/mpeg" />
          Your browser does not support audio playback.
        </audio>
      </div>
    `;
  }

  if (item.type === "game" && item.game === "tap") {
    startTapGame(mediaStage);
  }

  if (item.type === "game" && item.game === "quiz") {
    startQuizGame(mediaStage);
  }

  location.hash = "player";
}

function startTapGame(mediaStage) {
  mediaStage.innerHTML = `
    <div class="game-box">
      <div class="game-score">
        <span>Score: <strong id="tapScore">0</strong></span>
        <span>Time: <strong id="tapTime">15</strong>s</span>
      </div>
      <button class="game-target" id="tapTarget" type="button">Tap runway</button>
      <button class="button" id="restartTap" type="button">Restart game</button>
    </div>
  `;

  let score = 0;
  let time = 15;
  let timer = null;
  const scoreBox = document.querySelector("#tapScore");
  const timeBox = document.querySelector("#tapTime");
  const target = document.querySelector("#tapTarget");
  const restart = document.querySelector("#restartTap");

  function reset() {
    score = 0;
    time = 15;
    scoreBox.textContent = score;
    timeBox.textContent = time;
    target.disabled = false;
    target.textContent = "Tap runway";
    clearInterval(timer);
    timer = setInterval(() => {
      time -= 1;
      timeBox.textContent = time;
      if (time <= 0) {
        clearInterval(timer);
        target.disabled = true;
        target.textContent = `Final score: ${score}`;
      }
    }, 1000);
  }

  target.addEventListener("click", () => {
    score += 1;
    scoreBox.textContent = score;
  });

  restart.addEventListener("click", reset);
  reset();
}

function startQuizGame(mediaStage) {
  const questions = [
    {
      question: "Which feature helps passengers find content faster?",
      answers: ["Search and filters", "Luggage weight", "Boarding gate", "Meal tray"],
      correct: "Search and filters"
    },
    {
      question: "What can passengers save for later?",
      answers: ["Watchlist items", "Clouds", "Airport runway", "Seatbelt sign"],
      correct: "Watchlist items"
    },
    {
      question: "Which mode is better for night flights?",
      answers: ["Dark mode", "Print mode", "Camera mode", "Map only"],
      correct: "Dark mode"
    }
  ];

  let index = 0;
  let score = 0;

  function renderQuestion(message = "") {
    const current = questions[index];
    mediaStage.innerHTML = `
      <div class="game-box">
        <div class="game-score">
          <span>Question ${index + 1} of ${questions.length}</span>
          <span>Score: ${score}</span>
        </div>
        <h3>${current.question}</h3>
        <div class="answer-grid">
          ${current.answers.map((answer) => `<button class="answer-button" type="button" data-answer="${answer}">${answer}</button>`).join("")}
        </div>
        <p class="form-note">${message}</p>
      </div>
    `;

    document.querySelectorAll(".answer-button").forEach((button) => {
      button.addEventListener("click", () => {
        if (button.dataset.answer === current.correct) {
          score += 1;
        }
        index += 1;
        if (index >= questions.length) {
          mediaStage.innerHTML = `
            <div class="game-box">
              <h3>Quiz complete</h3>
              <p class="success-note">Your score is ${score} out of ${questions.length}.</p>
              <button class="button" id="restartQuiz" type="button">Play again</button>
            </div>
          `;
          document.querySelector("#restartQuiz").addEventListener("click", () => {
            index = 0;
            score = 0;
            renderQuestion();
          });
        } else {
          renderQuestion(button.dataset.answer === current.correct ? "Correct answer." : "Next question.");
        }
      });
    });
  }

  renderQuestion();
}

function initAuthForms() {
  const loginForm = document.querySelector("#loginForm");
  const signupForm = document.querySelector("#signupForm");
  initPasswordToggles();

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const email = document.querySelector("#loginEmail").value;
      localStorage.setItem("skyflix-user", email);
      document.querySelector("#loginNote").innerHTML = `<span class="success-note">Login successful. Opening homepage...</span>`;
      loginForm.reset();
      setTimeout(() => {
        window.location.href = "home.html";
      }, 700);
    });
  }

  if (signupForm) {
    signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.querySelector("#signupName").value;
      const seat = document.querySelector("#signupSeat").value;
      localStorage.setItem("skyflix-user", name);
      localStorage.setItem("skyflix-seat", seat);
      document.querySelector("#signupNote").innerHTML = `<span class="success-note">Account created for seat ${seat}. Opening homepage...</span>`;
      signupForm.reset();
      setTimeout(() => {
        window.location.href = "home.html";
      }, 700);
    });
  }
}

function initPasswordToggles() {
  document.querySelectorAll(".password-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const input = button.closest(".password-wrap").querySelector("input");
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      button.classList.toggle("visible", isHidden);
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
      button.setAttribute("title", isHidden ? "Hide password" : "Show password");
    });
  });
}

initTheme();

if (page === "catalogue") {
  initCatalogue();
}

if (page === "welcome" || page === "login" || page === "signup") {
  initAuthForms();
}
