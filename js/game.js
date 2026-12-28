
/* =========================================
   EDEN-KEYS｜六階段關卡系統
   第 1～3 關：鍵位練習
   第 4～6 關：文字輸入練習
========================================= */

/* ===== 取得 HTML 元素 ===== */

const targetElement = document.getElementById("target");
const progressElement = document.getElementById("progress");
const hintElement = document.getElementById("hint");
const statsElement = document.getElementById("stats");
const startButton = document.getElementById("start-button");
const restartButton = document.getElementById("restart-button");
const keyboard = document.getElementById("keyboard");
const fingerGuide = document.getElementById("finger-guide");
const feedback = document.getElementById("practice-feedback");

/* 文字練習區 */
const textPanel = document.getElementById("text-practice-panel");
const textModeLabel = document.getElementById("text-mode-label");
const textModeTitle = document.getElementById("text-mode-title");
const textModeDescription = document.getElementById("text-mode-description");
const textPrompt = document.getElementById("text-prompt");
const textInput = document.getElementById("text-input");
const textProgress = document.getElementById("text-progress");
const textProgressFill = document.getElementById("text-progress-fill");

/* 收藏獎勵視窗 */
const rewardOverlay = document.getElementById("reward-overlay");
const rewardImage = document.getElementById("reward-art");
const rewardName = document.getElementById("reward-name");
const rewardLevel = document.getElementById("reward-level");
const rewardDescription = document.getElementById("reward-description");
const rewardCloseButton = document.getElementById("reward-close");
const rewardClaimButton = document.getElementById("reward-claim");

/* ===== 檢查必要元素 ===== */

const requiredElements = {
  targetElement,
  progressElement,
  hintElement,
  statsElement,
  startButton,
  restartButton,
  keyboard,
  fingerGuide,
  feedback,
  textPanel,
  textModeLabel,
  textModeTitle,
  textModeDescription,
  textPrompt,
  textInput,
  textProgress,
  textProgressFill
};

const missingElements = Object.entries(requiredElements)
  .filter(([, element]) => !element)
  .map(([name]) => name);

if (missingElements.length > 0) {
  throw new Error(
    `Eden-Keys 找不到必要的 HTML 元素：${missingElements.join(", ")}`
  );
}

/* ===== 收藏道具資料 ===== */

const rewardDetails = {
  1: {
    image: "images/forest-jade.png",
    name: "森林翡翠",
    level: "第一關｜森林初探",
    description: "蘊含森林能量的古老翡翠，據說是森林守護者的祝福。"
  },

  2: {
    image: "images/ancient-mark.png",
    name: "古木印記",
    level: "第二關｜林間探索",
    description: "刻有古老符文的木質印記，封存著森林深處流傳的記憶。"
  },

  3: {
    image: "images/eden-core.png",
    name: "桃源核心",
    level: "第三關｜遺跡試煉",
    description: "蘊含桃源之力的古代核心，是通往桃源祕境的重要收藏。"
  },

  4: {
    image: "images/ancient-compass.png",
    name: "古語羅盤",
    level: "第四關｜古語尋徑",
    description: "指向森林深處的古老羅盤，能引領旅人尋找失落的道路。"
  },

  5: {
    image: "images/moonlight-feather.png",
    name: "月光羽章",
    level: "第五關｜秘境敘事",
    description: "承載月光與古老故事的羽章，記錄著秘境中的每一段旅程。"
  },

  6: {
    image: "images/eden-chronicle.png",
    name: "桃源秘典",
    level: "第六關｜桃源篇章",
    description: "記載桃源祕境歷史的古老典籍，是完成全部試煉後的重要紀念。"
  }
};

/* 顯示收藏獎勵 */
function showReward(reward) {
  if (!rewardOverlay || !reward) return;

  rewardImage.src = reward.image;
  rewardImage.alt = `${reward.name}收藏道具`;
  rewardName.textContent = reward.name;
  rewardLevel.textContent = reward.level;
  rewardDescription.textContent = reward.description;

  rewardOverlay.hidden = false;
}

/* 關閉收藏獎勵 */
function closeReward() {
  if (!rewardOverlay) return;
  rewardOverlay.hidden = true;
}

if (rewardCloseButton) {
  rewardCloseButton.addEventListener("click", closeReward);
}

if (rewardClaimButton) {
  rewardClaimButton.addEventListener("click", closeReward);
}

/* 暫時測試按鈕 */
const testRewardButton = document.getElementById("test-reward-button");

if (testRewardButton) {
  testRewardButton.addEventListener("click", () => {
    const choice = prompt(
  "想預覽哪個收藏道具？\n" +
  "輸入 1：森林翡翠\n" +
  "輸入 2：古木印記\n" +
  "輸入 3：桃源核心\n" +
  "輸入 4：古語羅盤\n" +
  "輸入 5：月光羽章\n" +
  "輸入 6：桃源秘典"
);

    if (choice === null) return;

    const selectedReward = rewardDetails[Number(choice)];

    if (!selectedReward) {
      alert("請輸入 1～6，再試一次！");
      return;
    }

    showReward(selectedReward);
  });
}

/* ===== 關卡設定 ===== */

const PASS_ACCURACY = 80;
const TOTAL_LEVELS = 6;

/* 六個關卡 */

const levels = [
  {
    name: "森林初探",
    mode: "keyboard",
    description: "熟悉 F、J 定位鍵與基本主列按鍵。",
    questions: ["F", "J", "D", "K", "S", "L", "A", "G", "H", "F"]
  },

  {
    name: "林間探索",
    mode: "keyboard",
    description: "擴展練習範圍，熟悉更多主列字母。",
    questions: ["F", "E", "J", "R", "D", "U", "K", "T", "I", "O"]
  },

  {
    name: "遺跡試煉",
    mode: "keyboard",
    description: "混合不同字母，挑戰鍵位辨識能力。",
    questions: ["A", "P", "G", "E", "L", "R", "H", "U", "S", "O"]
  },

  {
    name: "古語尋徑",
    mode: "word",
    description: "從森林與冒險相關的英文單字開始，熟悉完整單字的拼寫。",
    questions: [
      "ANCIENT",
      "MYSTERY",
      "JOURNEY",
      "TREASURE",
      "FOREST",
      "SHADOW",
      "CRYSTAL",
      "WHISPER",
      "KINGDOM",
      "DISCOVER"
    ]
  },

  {
    name: "秘境敘事",
    mode: "sentence",
    description: "閱讀完整句子，練習英文大小寫、空格與標點符號。",
    questions: [
      "The ancient forest hides a forgotten secret.",
      "A quiet path leads to the hidden valley.",
      "The moonlight shines through the trees.",
      "Every journey begins with a single step.",
      "A mysterious sound echoes through the forest."
    ]
  },

  {
    name: "桃源篇章",
    mode: "article",
    description: "完成一段森林冒險短文，整合單字與句子的輸入能力。",
    questions: [
      "Beyond the ancient forest, there was a hidden valley. "
      + "A narrow path led to a quiet lake surrounded by tall trees. "
      + "Under the moonlight, a mysterious crystal began to shine. "
      + "The traveler followed its light and discovered an old stone gate. "
      + "Behind the gate was a forgotten kingdom, waiting to be found."
    ]
  }
];

/* ===== 手指提示 ===== */

const fingerTips = {
  A: "左手小指｜請用左手小指按下 A 鍵。",
  S: "左手無名指｜請用左手無名指按下 S 鍵。",
  D: "左手中指｜請用左手中指按下 D 鍵。",
  F: "左手食指｜請用左手食指按下 F 鍵，並留意定位凸點。",
  G: "左手食指｜左手食指從 F 鍵稍微向右移到 G 鍵。",
  H: "右手食指｜右手食指從 J 鍵稍微向左移到 H 鍵。",
  J: "右手食指｜請用右手食指按下 J 鍵，並留意定位凸點。",
  K: "右手中指｜請用右手中指按下 K 鍵。",
  L: "右手無名指｜請用右手無名指按下 L 鍵。",
  E: "左手中指｜請用左手中指按下 E 鍵。",
  R: "左手食指｜請用左手食指按下 R 鍵。",
  T: "左手食指｜請用左手食指按下 T 鍵。",
  U: "右手食指｜請用右手食指按下 U 鍵。",
  I: "右手中指｜請用右手中指按下 I 鍵。",
  O: "右手無名指｜請用右手無名指按下 O 鍵。",
  P: "右手小指｜請用右手小指按下 P 鍵。"
};

/* ===== 關卡解鎖紀錄 ===== */

const UNLOCK_KEY = "edenKeysUnlockedLevel";

function loadUnlockedLevel() {
  try {
    const saved = Number(localStorage.getItem(UNLOCK_KEY));

    if (
      Number.isInteger(saved) &&
      saved >= 1 &&
      saved <= TOTAL_LEVELS
    ) {
      return saved;
    }
  } catch (error) {
    console.warn("無法讀取關卡紀錄，將使用第一關。", error);
  }

  return 1;
}

function saveUnlockedLevel() {
  try {
    localStorage.setItem(UNLOCK_KEY, String(unlockedLevel));
  } catch (error) {
    console.warn("無法儲存關卡解鎖紀錄。", error);
  }
}

/* ===== 遊戲狀態 ===== */

let unlockedLevel = loadUnlockedLevel();
let selectedLevel = 1;

let currentQuestion = 0;
let correctCount = 0;
let wrongCount = 0;

let isPlaying = false;
let isTransitioning = false;

let targetKey = "F";
let currentQuestions = levels[0].questions;
let currentMode = "keyboard";

let startedAt = 0;

/* 文字模式統計 */
let currentTaskErrors = new Set();
let totalCorrectCharacters = 0;

/* ===== 建立關卡選單 ===== */

const levelSelect = document.createElement("select");
levelSelect.id = "level-select";
levelSelect.className = "level-select";
levelSelect.setAttribute("aria-label", "選擇練習關卡");

const levelPanel = document.createElement("div");
levelPanel.className = "level-panel";
levelPanel.style.margin = "16px 0";
levelPanel.style.textAlign = "center";

const levelLabel = document.createElement("label");
levelLabel.htmlFor = "level-select";
levelLabel.textContent = "選擇關卡：";
levelLabel.style.marginRight = "8px";

const levelDescription = document.createElement("p");
levelDescription.id = "level-description";
levelDescription.style.margin = "10px 0";
levelDescription.style.lineHeight = "1.7";

levelPanel.append(levelLabel, levelSelect, levelDescription);

startButton.parentNode.insertBefore(levelPanel, startButton);

/* 更新關卡選單 */
function renderLevelOptions() {
  levelSelect.innerHTML = "";

  levels.forEach((level, index) => {
    const levelNumber = index + 1;
    const option = document.createElement("option");

    option.value = String(levelNumber);

    const locked = levelNumber > unlockedLevel;

    option.textContent = locked
      ? `第 ${levelNumber} 關｜${level.name}（尚未解鎖）`
      : `第 ${levelNumber} 關｜${level.name}`;

    option.disabled = locked;
    levelSelect.appendChild(option);
  });

  levelSelect.value = String(selectedLevel);

  levelDescription.textContent =
    levels[selectedLevel - 1].description;
}

/* ===== 切換練習模式畫面 ===== */

function configureModeDisplay(mode) {
  const isKeyboardMode = mode === "keyboard";

  textPanel.hidden = isKeyboardMode;

  targetElement.hidden = !isKeyboardMode;
  keyboard.hidden = !isKeyboardMode;
  fingerGuide.hidden = !isKeyboardMode;

  textInput.disabled = true;

  if (isKeyboardMode) {
    textInput.value = "";
    targetElement.textContent = "—";
  } else {
    const level = levels[selectedLevel - 1];

    textModeLabel.textContent =
      mode === "word"
        ? "WORD PRACTICE"
        : mode === "sentence"
          ? "SENTENCE PRACTICE"
          : "ARTICLE PRACTICE";

    textModeTitle.textContent = level.name;
    textModeDescription.textContent = level.description;

    textPrompt.textContent = level.questions[0];
    textInput.value = "";

    textProgress.textContent = "目前進度：0%";
    textProgressFill.style.width = "0%";
  }
}

/* ===== 選擇關卡 ===== */

levelSelect.addEventListener("change", () => {
  if (isPlaying) return;

  selectedLevel = Number(levelSelect.value);

  const level = levels[selectedLevel - 1];

  currentMode = level.mode;
  currentQuestions = level.questions;

  levelDescription.textContent = level.description;

  feedback.textContent = "";
  hintElement.textContent = "準備好後，按下開始練習。";

  progressElement.textContent =
    `第 ${selectedLevel} 關｜共 ${level.questions.length} 題`;

  fingerGuide.textContent = "請依照提示使用正確的手指。";
  statsElement.textContent = "選好關卡後，開始你的練習。";

  configureModeDisplay(currentMode);
  renderKeyboard();
});

/* ===== 動畫 ===== */

function playAnimation(element, animationClass) {
  if (!element) return;

  element.classList.remove(animationClass);

  void element.offsetWidth;

  element.classList.add(animationClass);
}

/* ===== 更新虛擬鍵盤 ===== */

function renderKeyboard() {
  keyboard.querySelectorAll("[data-key]").forEach((keyButton) => {
    const key = keyButton.dataset.key;

    keyButton.classList.toggle(
      "target",
      isPlaying &&
      currentMode === "keyboard" &&
      key === targetKey
    );

    keyButton.classList.remove("pressed", "wrong");
  });
}

/* ===== 顯示鍵位題目 ===== */

function showTarget() {
  if (currentQuestion >= currentQuestions.length) {
    finishGame();
    return;
  }

  targetKey = currentQuestions[currentQuestion];

  targetElement.textContent = targetKey;

  playAnimation(targetElement, "target-enter");

  progressElement.textContent =
    `第 ${selectedLevel} 關｜題目 ${currentQuestion + 1} / ${currentQuestions.length}`;

  hintElement.textContent = `請按下 ${targetKey} 鍵。`;

  fingerGuide.textContent =
    `手指提示：${fingerTips[targetKey] || "請依照鍵盤位置練習"}`;

  renderKeyboard();
}

/* ===== 顯示文字題目 ===== */

function showTextTask() {
  if (currentQuestion >= currentQuestions.length) {
    finishGame();
    return;
  }

  const task = currentQuestions[currentQuestion];

  textPrompt.textContent = task;
  textInput.value = "";
  textInput.disabled = false;

  currentTaskErrors = new Set();

  textProgress.textContent = "目前進度：0%";
  textProgressFill.style.width = "0%";

  progressElement.textContent =
    `第 ${selectedLevel} 關｜題目 ${currentQuestion + 1} / ${currentQuestions.length}`;

  hintElement.textContent =
    currentMode === "word"
      ? "請輸入上方英文單字。"
      : currentMode === "sentence"
        ? "請完整輸入句子，包含大小寫與標點符號。"
        : "請完整輸入上方文章，留意空格與標點符號。";

  feedback.textContent = "";
  textInput.focus();
}

/* ===== 開始遊戲 ===== */

function startGame() {
  if (selectedLevel > unlockedLevel) {
    feedback.textContent = "請先完成前面的關卡！";
    return;
  }

  const level = levels[selectedLevel - 1];

  currentMode = level.mode;
  currentQuestions = level.questions;

  currentQuestion = 0;
  correctCount = 0;
  wrongCount = 0;
  totalCorrectCharacters = 0;

  currentTaskErrors = new Set();

  isPlaying = true;
  isTransitioning = false;

  startedAt = Date.now();

  startButton.hidden = true;
  restartButton.hidden = true;

  levelSelect.disabled = true;

  configureModeDisplay(currentMode);

  statsElement.textContent = "專心練習，不必急著追求速度！";
  feedback.textContent = "";

  if (currentMode === "keyboard") {
    showTarget();
  } else {
    showTextTask();
  }
}

/* ===== 正確率計算 ===== */

function calculateAccuracy() {
  if (currentMode === "keyboard") {
    const totalAttempts = correctCount + wrongCount;

    return totalAttempts > 0
      ? Math.round((correctCount / totalAttempts) * 100)
      : 0;
  }

  const totalCharacters =
    totalCorrectCharacters + wrongCount;

  return totalCharacters > 0
    ? Math.round(
        (totalCorrectCharacters / totalCharacters) * 100
      )
    : 0;
}

/* ===== 完成時間 ===== */

function formatElapsedTime() {
  const elapsedSeconds = Math.max(
    0,
    Math.floor((Date.now() - startedAt) / 1000)
  );

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;

  return `${minutes} 分 ${seconds} 秒`;
}

/* ===== 文字輸入進度 ===== */

function updateTextProgress() {
  const target = currentQuestions[currentQuestion];
  const typed = textInput.value;

  let correctCharacters = 0;

  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === target[i]) {
      correctCharacters++;
    } else {
      currentTaskErrors.add(i);
    }
  }

  const percentage = Math.min(
    100,
    Math.round((correctCharacters / target.length) * 100)
  );

  textProgress.textContent =
    `目前進度：${percentage}%（${correctCharacters} / ${target.length} 個正確字元）`;

  textProgressFill.style.width = `${percentage}%`;

  if (typed.length > target.length) {
    feedback.textContent = "輸入內容超出範圍，請檢查並修正。";
  } else if (currentTaskErrors.size > 0) {
    feedback.textContent = "有些字元不正確，可以使用 Backspace 修正。";
  } else {
    feedback.textContent = "輸入正確，請繼續。";
  }
}

/* ===== 完成一題文字輸入 ===== */

function completeTextTask() {
  if (isTransitioning || !isPlaying) return;

  isTransitioning = true;

  const completedTask = currentQuestions[currentQuestion];

  totalCorrectCharacters += completedTask.length;
  wrongCount += currentTaskErrors.size;

  textInput.disabled = true;

  textProgress.textContent = "目前進度：100%";
  textProgressFill.style.width = "100%";

  feedback.textContent = "完成！準備下一題。";

  currentQuestion++;

  setTimeout(() => {
    if (!isPlaying) return;

    if (currentQuestion >= currentQuestions.length) {
      finishGame();
    } else {
      isTransitioning = false;
      showTextTask();
    }
  }, 450);
}

/* ===== 監聽文字輸入 ===== */

textInput.addEventListener("input", () => {
  if (!isPlaying || isTransitioning) return;
  if (currentMode === "keyboard") return;

  updateTextProgress();

  const target = currentQuestions[currentQuestion];

  if (textInput.value === target) {
    completeTextTask();
  }
});

/* ===== 完成本關 ===== */

function finishGame() {
  isPlaying = false;
  isTransitioning = false;

  levelSelect.disabled = false;
  textInput.disabled = true;

  const accuracy = calculateAccuracy();
  const passed = accuracy >= PASS_ACCURACY;
  const elapsedTime = formatElapsedTime();

  if (currentMode === "keyboard") {
    targetElement.textContent = passed ? "✓" : "↻";
  }

  progressElement.textContent =
    passed ? "關卡完成！" : "再挑戰一次！";

  hintElement.textContent = passed
    ? `恭喜完成第 ${selectedLevel} 關！`
    : `本關正確率未達 ${PASS_ACCURACY}%，再練習一次就有機會過關。`;

  fingerGuide.textContent = passed
    ? "準備好後，可以挑戰下一關。"
    : "別著急，熟悉內容後再試一次。";

  statsElement.textContent =
    `完成題數 ${currentQuestion} 題｜錯誤 ${wrongCount} 次｜正確率 ${accuracy}%｜完成時間 ${elapsedTime}`;

  if (passed) {
    const completedLevel = selectedLevel;

    let rewardMessage = "";

    /* 領取收藏碎片 */
    if (window.EdenCollection) {
      const reward =
        window.EdenCollection.collectForLevel(completedLevel);

      if (reward && reward.success) {
        rewardMessage = reward.alreadyCollected
          ? `🌿 已收集過「${reward.fragment.name}」！`
          : `✨ 獲得收藏碎片：「${reward.fragment.name}」！`;

        if (
          !reward.alreadyCollected &&
          rewardDetails[completedLevel]
        ) {
          showReward(rewardDetails[completedLevel]);
        }
      }
    }

    /* 解鎖下一關 */
    let passMessage = "";

    if (completedLevel < TOTAL_LEVELS) {
      unlockedLevel = Math.max(
        unlockedLevel,
        completedLevel + 1
      );

      saveUnlockedLevel();

      passMessage =
        `🌿 成功通過第 ${completedLevel} 關！已解鎖第 ${completedLevel + 1} 關。`;
    } else {
      passMessage =
        "🌸 恭喜完成全部六個階段的桃源試煉！";
    }

    feedback.textContent = rewardMessage
      ? `${passMessage}\n${rewardMessage}`
      : passMessage;

  } else {
    feedback.textContent =
      `本關正確率為 ${accuracy}%，需要達到 ${PASS_ACCURACY}% 才能解鎖下一關。`;
  }

  renderLevelOptions();

  restartButton.textContent =
    passed ? "再練習一次" : "重新挑戰本關";

  restartButton.hidden = false;

  if (passed && selectedLevel < TOTAL_LEVELS) {
    selectedLevel++;

    renderLevelOptions();

    const nextLevel = levels[selectedLevel - 1];

    currentMode = nextLevel.mode;
    currentQuestions = nextLevel.questions;

    configureModeDisplay(currentMode);

    restartButton.textContent =
      `開始第 ${selectedLevel} 關`;
  }
}

/* ===== 處理單一字母輸入 ===== */

function handleKey(key) {
  if (!isPlaying || isTransitioning) return;
  if (currentMode !== "keyboard") return;

  const pressed = key.toUpperCase();

  if (!/^[A-Z;]$/.test(pressed)) return;

  const keyButton = Array.from(
    keyboard.querySelectorAll("[data-key]")
  ).find((button) => button.dataset.key === pressed);

  if (pressed === targetKey) {
    correctCount++;
    currentQuestion++;

    isTransitioning = true;

    if (keyButton) {
      keyButton.classList.add("pressed");
      keyButton.classList.add("key-correct");

      setTimeout(() => {
        keyButton.classList.remove("key-correct");
      }, 400);
    }

    playAnimation(targetElement, "target-correct");

    feedback.textContent = "答對了！";

    setTimeout(() => {
      if (!isPlaying) return;

      if (currentQuestion >= currentQuestions.length) {
        finishGame();
      } else {
        isTransitioning = false;
        showTarget();
      }
    }, 250);

  } else {
    wrongCount++;

    if (keyButton) {
      keyButton.classList.add("wrong");

      setTimeout(() => {
        keyButton.classList.remove("wrong");
      }, 250);
    }

    playAnimation(targetElement, "target-shake");

    feedback.textContent =
      `再試一次！這題要按 ${targetKey}。`;

    hintElement.textContent =
      `請找出 ${targetKey} 鍵，再試一次。`;
  }
}

/* ===== 實體鍵盤輸入 ===== */

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;
  if (event.ctrlKey || event.altKey || event.metaKey) return;

  /* 文字練習時，不攔截輸入框的按鍵 */
  if (currentMode !== "keyboard") return;

  /* 避免在輸入欄位時觸發鍵位練習 */
  if (
    event.target instanceof HTMLInputElement ||
    event.target instanceof HTMLTextAreaElement
  ) {
    return;
  }

  handleKey(event.key);
});

/* ===== 畫面上的虛擬鍵盤 ===== */

keyboard.addEventListener("click", (event) => {
  const keyButton = event.target.closest("[data-key]");

  if (keyButton) {
    handleKey(keyButton.dataset.key);
  }
});

/* ===== 開始與重新挑戰 ===== */

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);

/* ===== 初始化 ===== */

renderLevelOptions();

currentMode = levels[selectedLevel - 1].mode;
currentQuestions = levels[selectedLevel - 1].questions;

configureModeDisplay(currentMode);

targetElement.textContent = "—";

progressElement.textContent = "選擇關卡並開始練習";

hintElement.textContent =
  "準備好後，開始你的森林冒險。";

fingerGuide.textContent =
  "請依照提示使用正確的手指。";

statsElement.textContent =
  `目前已開放第 ${unlockedLevel} 關。`;

renderKeyboard();
