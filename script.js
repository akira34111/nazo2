const puzzles = [
  {
    category: "もじぬき",
    title: "たぬきの文字ぬき",
    avatar: "🦝",
    character: "たぬきのポン",
    line: "この言葉から、ぼくが隠した文字をぬいてみて！",
    prompt: "「た」をぬくと、残る言葉はなあに？",
    content: '<div class="word-puzzle" lang="ja">たからばこ</div>',
    answers: ["からばこ", "空箱", "空の箱"],
    hints: [
      "書かれている言葉から、同じ文字を探してみよう。",
      "最初の「た」をぬいてね。"
    ],
    success: "正解！空っぽの箱になったね！"
  },
  {
    category: "もじならべ",
    title: "リスの文字ならべ",
    avatar: "🐿️",
    character: "リスのリリ",
    line: "この2つの文字をならべかえて、わたしのお友だちの名前にしてね！",
    prompt: "文字をならべかえて、小さな動物の名前を作ろう。",
    content: '<div class="letter-puzzle" aria-label="す と り"><span class="letter-tile">す</span><span class="letter-arrow" aria-hidden="true">↔</span><span class="letter-tile">り</span></div>',
    answers: ["りす", "リス"],
    hints: [
      "木の実を集める、小さな動物だよ。",
      "「り」から始まるよ。"
    ],
    success: "ぴんぽーん！わたしのお友だちだよ！"
  },
  {
    category: "めいろ",
    title: "うさぎの迷路",
    avatar: "🐰",
    character: "うさぎのミミ",
    line: "STARTからGOALまで進んで、通った文字を順番に読んでね。",
    prompt: "上下左右に進もう。■のマスは通れないよ！",
    content: '<div class="maze" role="img" aria-label="2行3列の迷路。上の段はSTART、か、壁。下の段は壁、ぎ、GOAL。STARTからか、ぎを通る"><span class="maze-cell">S</span><span class="maze-cell path">か</span><span class="maze-cell wall" aria-hidden="true">■</span><span class="maze-cell wall" aria-hidden="true">■</span><span class="maze-cell path">ぎ</span><span class="maze-cell goal">G</span></div>',
    answers: ["かぎ", "鍵"],
    hints: [
      "STARTから、壁を通らない道を探そう。",
      "「右、下、右」の順に進むよ。"
    ],
    success: "正解！宝箱の鍵が見つかったよ！"
  },
  {
    category: "すうじ",
    title: "くまの数列",
    avatar: "🐻",
    character: "くまのクマタ",
    line: "次に入る数字はなんだろう？よーく見てね。",
    prompt: "□に入る数字を入力してね。",
    content: '<div class="sequence" aria-label="2、4、6、8、空欄">2、4、6、8、□</div>',
    answers: ["10"],
    hints: [
      "となり合う数字の差を見てみよう。",
      "数字は毎回2ずつ増えているよ。"
    ],
    success: "大正解！はちみつを数えるより簡単だったね！"
  },
  {
    category: "ひらめき計算",
    title: "クマタのはちみつ計算",
    avatar: "🐻",
    character: "くまのクマタ",
    line: "絵を数字におきかえて、最後の□を考えてみよう！",
    prompt: "同じ絵は、いつも同じ数を表しているよ。",
    content: '<div class="equation" aria-label="はちみつ足すはちみつは10。くま足すはちみつは8。くま足すくまはいくつ？"><div>🍯 ＋ 🍯 ＝ 10</div><div>🐻 ＋ 🍯 ＝ 8</div><div>🐻 ＋ 🐻 ＝ □</div></div>',
    answers: ["6"],
    hints: [
      "まず、🍯ひとつ分の数を考えよう。",
      "🍯は5。2行目から🐻は3だね。"
    ],
    success: "正解！これで宝箱が開けられるよ！"
  }
];

const startScreen = document.getElementById("startScreen");
const puzzleScreen = document.getElementById("puzzleScreen");
const clearScreen = document.getElementById("clearScreen");
const startButton = document.getElementById("startButton");
const againButton = document.getElementById("againButton");
const quitButton = document.getElementById("quitButton");
const answerForm = document.getElementById("answerForm");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");
const hintButton = document.getElementById("hintButton");
const hintBox = document.getElementById("hintBox");
const hintText = document.getElementById("hintText");
const nextButton = document.getElementById("nextButton");
const progressLabel = document.getElementById("progressLabel");
const progressFill = document.getElementById("progressFill");
const progressTrack = document.querySelector(".progress-track");

let currentPuzzle = 0;
let hintsShown = 0;
let solved = false;

function showScreen(screen) {
  for (const item of [startScreen, puzzleScreen, clearScreen]) {
    item.hidden = item !== screen;
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function normalizeAnswer(value) {
  return value
    .normalize("NFKC")
    .trim()
    .replace(/\s+/g, "")
    .replace(/[ァ-ヶ]/g, (character) =>
      String.fromCharCode(character.charCodeAt(0) - 0x60)
    );
}

function renderPuzzle() {
  const puzzle = puzzles[currentPuzzle];
  hintsShown = 0;
  solved = false;

  document.getElementById("progressLabel").textContent =
    `もんだい ${currentPuzzle + 1} / ${puzzles.length}`;
  document.getElementById("progressEmoji").textContent =
    ["🌱", "🌿", "🍀", "🌼", "🌟"][currentPuzzle];
  progressFill.style.width = `${(currentPuzzle / puzzles.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentPuzzle));

  document.getElementById("characterAvatar").textContent = puzzle.avatar;
  document.getElementById("characterName").textContent = puzzle.character;
  document.getElementById("characterLine").textContent = puzzle.line;
  document.getElementById("puzzleCategory").textContent = puzzle.category;
  document.getElementById("puzzleTitle").textContent = puzzle.title;
  document.getElementById("puzzlePrompt").textContent = puzzle.prompt;
  document.getElementById("puzzleContent").innerHTML = puzzle.content;

  answerInput.value = "";
  answerInput.disabled = false;
  answerInput.setAttribute("aria-label", `${puzzle.title}の答え`);
  feedback.textContent = "";
  feedback.className = "feedback";
  hintText.textContent = "";
  hintBox.hidden = true;
  hintButton.disabled = false;
  hintButton.textContent = "💡 ヒントを見る (0/2)";
  nextButton.hidden = true;
  answerForm.hidden = false;
}

function startGame() {
  currentPuzzle = 0;
  renderPuzzle();
  showScreen(puzzleScreen);
  answerInput.focus({ preventScroll: true });
}

startButton.addEventListener("click", startGame);
againButton.addEventListener("click", startGame);

quitButton.addEventListener("click", () => {
  showScreen(startScreen);
});

hintButton.addEventListener("click", () => {
  if (hintsShown >= puzzles[currentPuzzle].hints.length || solved) return;

  hintText.textContent = puzzles[currentPuzzle].hints[hintsShown];
  hintsShown += 1;
  hintBox.hidden = false;
  hintButton.textContent =
    hintsShown === puzzles[currentPuzzle].hints.length
      ? "💡 ヒントを見たよ (2/2)"
      : `💡 もうひとつヒントを見る (${hintsShown}/2)`;
  hintButton.disabled = hintsShown === puzzles[currentPuzzle].hints.length;
});

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (solved) return;

  const answer = normalizeAnswer(answerInput.value);
  if (!answer) {
    feedback.textContent = "こたえを入力してね。";
    return;
  }

  const correctAnswers = puzzles[currentPuzzle].answers.map(normalizeAnswer);
  if (correctAnswers.includes(answer)) {
    solved = true;
    feedback.textContent = puzzles[currentPuzzle].success;
    feedback.className = "feedback success";
    answerInput.disabled = true;
    hintButton.disabled = true;
    nextButton.textContent =
      currentPuzzle === puzzles.length - 1 ? "宝箱をあける！ →" : "つぎへ進む →";
    nextButton.hidden = false;
    nextButton.focus();
    return;
  }

  feedback.textContent = "おしい！もう一度考えてみよう。ヒントも見られるよ。";
  feedback.className = "feedback";
  answerInput.select();
});

nextButton.addEventListener("click", () => {
  if (!solved) return;

  currentPuzzle += 1;
  if (currentPuzzle === puzzles.length) {
    progressFill.style.width = "100%";
    progressTrack.setAttribute("aria-valuenow", String(puzzles.length));
    showScreen(clearScreen);
    return;
  }

  renderPuzzle();
  answerInput.focus({ preventScroll: true });
});
