/* ================= 1. DỮ LIỆU TỪ VỰNG LEVEL A1–A2 THEO CHỦ ĐỀ ================= */
const VOCAB_TOPICS = {
  animals: {
    name: "Animals (Động vật)",
    icon: "🦁",
    themeClass: "theme-animals",
    decorations: ["🦁", "🐯", "🐘", "🐼", "🦊", "🐸", "🦋", "🌿"],
    words: [
      {
        id: "ani_1",
        word: "Tiger",
        phonetic: "/ˈtaɪ.ɡər/",
        pos: "Danh từ (n)",
        meaning: "Con hổ",
        emoji: "🐯",
        exampleEn: "The tiger runs very fast in the forest.",
        exampleVi: "Con hổ chạy rất nhanh trong rừng."
      },
      {
        id: "ani_2",
        word: "Elephant",
        phonetic: "/ˈel.ɪ.fənt/",
        pos: "Danh từ (n)",
        meaning: "Con voi",
        emoji: "🐘",
        exampleEn: "An elephant has a very long nose.",
        exampleVi: "Một con voi có chiếc mũi rất dài."
      },
      {
        id: "ani_3",
        word: "Rabbit",
        phonetic: "/ˈræb.ɪt/",
        pos: "Danh từ (n)",
        meaning: "Con thỏ",
        emoji: "🐰",
        exampleEn: "The white rabbit likes eating carrots.",
        exampleVi: "Chú thỏ trắng thích ăn cà rốt."
      },
      {
        id: "ani_4",
        word: "Monkey",
        phonetic: "/ˈmʌŋ.ki/",
        pos: "Danh từ (n)",
        meaning: "Con khỉ",
        emoji: "🐵",
        exampleEn: "The monkey is climbing up a tall tree.",
        exampleVi: "Chú khỉ đang trèo lên một cái cây cao."
      },
      {
        id: "ani_5",
        word: "Dolphin",
        phonetic: "/ˈdɒl.fɪn/",
        pos: "Danh từ (n)",
        meaning: "Cá heo",
        emoji: "🐬",
        exampleEn: "Dolphins are smart and friendly sea animals.",
        exampleVi: "Cá heo là loài động vật biển thông minh và thân thiện."
      },
      {
        id: "ani_6",
        word: "Penguin",
        phonetic: "/ˈpeŋ.ɡwɪn/",
        pos: "Danh từ (n)",
        meaning: "Chim cánh cụt",
        emoji: "🐧",
        exampleEn: "A penguin cannot fly, but it swims well.",
        exampleVi: "Chim cánh cụt không thể bay nhưng bơi rất giỏi."
      },
      {
        id: "ani_7",
        word: "Giraffe",
        phonetic: "/dʒɪˈrɑːf/",
        pos: "Danh từ (n)",
        meaning: "Hươu cao cổ",
        emoji: "🦒",
        exampleEn: "The giraffe eats green leaves from high trees.",
        exampleVi: "Hươu cao cổ ăn lá xanh trên những ngọn cây cao."
      },
      {
        id: "ani_8",
        word: "Turtle",
        phonetic: "/ˈtɜː.təl/",
        pos: "Danh từ (n)",
        meaning: "Con rùa",
        emoji: "🐢",
        exampleEn: "The little turtle walks slowly on the sand.",
        exampleVi: "Chú rùa nhỏ bước đi chậm rãi trên bãi cát."
      }
    ]
  },

  food: {
    name: "Food & Drinks (Ẩm thực)",
    icon: "🍔",
    themeClass: "theme-food",
    decorations: ["🍎", "🍕", "🍦", "🍩", "🍓", "🍉", "🧁", "🧃"],
    words: [
      {
        id: "food_1",
        word: "Apple",
        phonetic: "/ˈæp.əl/",
        pos: "Danh từ (n)",
        meaning: "Quả táo",
        emoji: "🍎",
        exampleEn: "I eat a red apple after lunch every day.",
        exampleVi: "Mình ăn một quả táo đỏ sau bữa trưa mỗi ngày."
      },
      {
        id: "food_2",
        word: "Bread",
        phonetic: "/bred/",
        pos: "Danh từ (n)",
        meaning: "Bánh mì",
        emoji: "🍞",
        exampleEn: "We have fresh bread and milk for breakfast.",
        exampleVi: "Chúng mình ăn bánh mì tươi và uống sữa vào bữa sáng."
      },
      {
        id: "food_3",
        word: "Watermelon",
        phonetic: "/ˈwɔː.təˌmel.ən/",
        pos: "Danh từ (n)",
        meaning: "Quả dưa hấu",
        emoji: "🍉",
        exampleEn: "Sweet watermelon is great on a hot summer day.",
        exampleVi: "Dưa hấu ngọt rất tuyệt vào ngày hè nóng bức."
      },
      {
        id: "food_4",
        word: "Cheese",
        phonetic: "/tʃiːz/",
        pos: "Danh từ (n)",
        meaning: "Phô mai",
        emoji: "🧀",
        exampleEn: "The little mouse loves yellow cheese.",
        exampleVi: "Chú chuột nhỏ rất thích phô mai vàng."
      },
      {
        id: "food_5",
        word: "Ice cream",
        phonetic: "/ˈaɪs ˌkriːm/",
        pos: "Danh từ (n)",
        meaning: "Kem",
        emoji: "🍦",
        exampleEn: "My sister likes chocolate ice cream very much.",
        exampleVi: "Em gái mình rất thích kem sô-cô-la."
      },
      {
        id: "food_6",
        word: "Carrot",
        phonetic: "/ˈkær.ət/",
        pos: "Danh từ (n)",
        meaning: "Củ cà rốt",
        emoji: "🥕",
        exampleEn: "Carrots are orange vegetables that help your eyes.",
        exampleVi: "Cà rốt là loại củ màu cam rất tốt cho đôi mắt."
      },
      {
        id: "food_7",
        word: "Strawberry",
        phonetic: "/ˈstrɔː.bər.i/",
        pos: "Danh từ (n)",
        meaning: "Quả dâu tây",
        emoji: "🍓",
        exampleEn: "There are five sweet strawberries on the plate.",
        exampleVi: "Có năm quả dâu tây ngọt ngào ở trên đĩa."
      },
      {
        id: "food_8",
        word: "Milk",
        phonetic: "/mɪlk/",
        pos: "Danh từ (n)",
        meaning: "Sữa tươi",
        emoji: "🥛",
        exampleEn: "Drinking warm milk helps me sleep well.",
        exampleVi: "Uống sữa ấm giúp mình ngủ ngon hơn."
      }
    ]
  },

  school: {
    name: "School (Trường học)",
    icon: "🎒",
    themeClass: "theme-school",
    decorations: ["✏️", "📚", "🎒", "📐", "🎨", "✂️", "🖍️", "🏫"],
    words: [
      {
        id: "sch_1",
        word: "Backpack",
        phonetic: "/ˈbæk.pæk/",
        pos: "Danh từ (n)",
        meaning: "Cặp sách, ba lô",
        emoji: "🎒",
        exampleEn: "I put my books and pencil case in my backpack.",
        exampleVi: "Mình để sách vở và hộp bút vào trong ba lô."
      },
      {
        id: "sch_2",
        word: "Pencil",
        phonetic: "/ˈpen.səl/",
        pos: "Danh từ (n)",
        meaning: "Bút chì",
        emoji: "✏️",
        exampleEn: "Please draw a big star with your pencil.",
        exampleVi: "Hãy vẽ một ngôi sao lớn bằng bút chì của bạn nhé."
      },
      {
        id: "sch_3",
        word: "Book",
        phonetic: "/bʊk/",
        pos: "Danh từ (n)",
        meaning: "Quyển sách",
        emoji: "📘",
        exampleEn: "This English story book has colorful pictures.",
        exampleVi: "Quyển truyện tiếng Anh này có nhiều tranh đầy màu sắc."
      },
      {
        id: "sch_4",
        word: "Ruler",
        phonetic: "/ˈruː.lər/",
        pos: "Danh từ (n)",
        meaning: "Thước kẻ",
        emoji: "📏",
        exampleEn: "Use a ruler to draw a straight line.",
        exampleVi: "Hãy dùng thước kẻ để vẽ một đường thẳng."
      },
      {
        id: "sch_5",
        word: "Scissors",
        phonetic: "/ˈsɪz.əz/",
        pos: "Danh từ (n)",
        meaning: "Cái kéo",
        emoji: "✂️",
        exampleEn: "Be careful when you cut paper with scissors.",
        exampleVi: "Hãy cẩn thận khi bạn cắt giấy bằng kéo."
      },
      {
        id: "sch_6",
        word: "Globe",
        phonetic: "/ɡləʊb/",
        pos: "Danh từ (n)",
        meaning: "Quả địa cầu",
        emoji: "🌍",
        exampleEn: "We can find Vietnam on the classroom globe.",
        exampleVi: "Chúng ta có thể tìm thấy Việt Nam trên quả địa cầu của lớp."
      },
      {
        id: "sch_7",
        word: "Paintbrush",
        phonetic: "/ˈpeɪnt.brʌʃ/",
        pos: "Danh từ (n)",
        meaning: "Cọ vẽ",
        emoji: "🖌️",
        exampleEn: "She uses a paintbrush in her art class.",
        exampleVi: "Bạn ấy dùng cọ vẽ trong giờ học mỹ thuật."
      },
      {
        id: "sch_8",
        word: "Calculator",
        phonetic: "/ˈkæl.kjə.leɪ.tər/",
        pos: "Danh từ (n)",
        meaning: "Máy tính bỏ túi",
        emoji: "🧮",
        exampleEn: "Students use a calculator to check math answers.",
        exampleVi: "Học sinh dùng máy tính để kiểm tra đáp án toán."
      }
    ]
  },

  nature: {
    name: "Weather & Nature (Thiên nhiên)",
    icon: "🌈",
    themeClass: "theme-nature",
    decorations: ["☀️", "🌈", "☁️", "❄️", "🌻", "🌊", "⭐", "🍃"],
    words: [
      {
        id: "nat_1",
        word: "Rainbow",
        phonetic: "/ˈreɪn.bəʊ/",
        pos: "Danh từ (n)",
        meaning: "Cầu vồng",
        emoji: "🌈",
        exampleEn: "Look! A bright rainbow appears after the rain.",
        exampleVi: "Nhìn kìa! Một chiếc cầu vồng rực rỡ xuất hiện sau cơn mưa."
      },
      {
        id: "nat_2",
        word: "Sunny",
        phonetic: "/ˈsʌn.i/",
        pos: "Tính từ (adj)",
        meaning: "Có nắng, nắng đẹp",
        emoji: "☀️",
        exampleEn: "It is warm and sunny today, let's play outside!",
        exampleVi: "Hôm nay trời ấm áp và nắng đẹp, ra ngoài chơi thôi!"
      },
      {
        id: "nat_3",
        word: "Cloud",
        phonetic: "/klaʊd/",
        pos: "Danh từ (n)",
        meaning: "Đám mây",
        emoji: "☁️",
        exampleEn: "That white cloud looks like a fluffy sheep.",
        exampleVi: "Đám mây trắng kia trông giống như một chú cừu bông."
      },
      {
        id: "nat_4",
        word: "Snowflake",
        phonetic: "/ˈsnəʊ.fleɪk/",
        pos: "Danh từ (n)",
        meaning: "Bông tuyết",
        emoji: "❄️",
        exampleEn: "Every winter snowflake has a pretty shape.",
        exampleVi: "Mỗi bông tuyết mùa đông đều có hình dáng rất xinh đẹp."
      },
      {
        id: "nat_5",
        word: "Mountain",
        phonetic: "/ˈmaʊn.tɪn/",
        pos: "Danh từ (n)",
        meaning: "Ngọn núi",
        emoji: "⛰️",
        exampleEn: "There is white snow on top of the high mountain.",
        exampleVi: "Có tuyết trắng phủ trên đỉnh ngọn núi cao."
      },
      {
        id: "nat_6",
        word: "Sunflower",
        phonetic: "/ˈsʌnˌflaʊ.ər/",
        pos: "Danh từ (n)",
        meaning: "Hoa hướng dương",
        emoji: "🌻",
        exampleEn: "The yellow sunflower turns toward the sun.",
        exampleVi: "Bông hoa hướng dương vàng luôn hướng về phía mặt trời."
      },
      {
        id: "nat_7",
        word: "Ocean",
        phonetic: "/ˈəʊ.ʃən/",
        pos: "Danh từ (n)",
        meaning: "Đại dương",
        emoji: "🌊",
        exampleEn: "Whales and colorful fish live in the deep ocean.",
        exampleVi: "Cá voi và nhiều loài cá sặc sỡ sống dưới đại dương sâu."
      },
      {
        id: "nat_8",
        word: "Lightning",
        phonetic: "/ˈlaɪt.nɪŋ/",
        pos: "Danh từ (n)",
        meaning: "Tia chớp",
        emoji: "⚡",
        exampleEn: "We saw bright lightning during the big storm.",
        exampleVi: "Chúng mình đã thấy tia chớp sáng lóa trong cơn giông lớn."
      }
    ]
  }
};

/* ================= 2. TRẠNG THÁI GAME (GAME STATE) ================= */
const PAIRS_PER_ROUND = 6; // Mỗi ván gồm 6 cặp = 12 thẻ

let state = {
  currentTopicKey: "animals",
  roundWords: [],       // Danh sách 6 từ được chọn trong ván hiện tại
  roundDeck: [],        // Thứ tự 12 thẻ, dùng để khôi phục ván đang chơi
  matchedPairIds: [],   // Các cặp đã ghép đúng, dùng để khôi phục ván
  flippedCards: [],     // Tối đa 2 thẻ đang lật
  lockBoard: false,     // Khóa click khi đang kiểm tra 2 thẻ
  matchedPairs: 0,
  moves: 0,
  score: 0,
  combo: 0,
  secondsElapsed: 0,
  timerInterval: null,
  soundEnabled: true,
  reviewIndex: 0,
  gameSaved: false
};

/* ================= 2B. KẾT NỐI BACKEND & LƯU TIẾN ĐỘ ================= */
const API_BASE_URL = "http://localhost:3000/api";
let authToken = localStorage.getItem("wordpop_token");
let currentUser = null;
let activeSavePromise = null;
let activeSaveAgain = false;

async function apiRequest(endpoint, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body) headers["Content-Type"] = "application/json";
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, { ...options, headers });
  } catch (error) {
    throw new Error("Không kết nối được backend. Hãy kiểm tra server Node.js đang chạy ở cổng 3000.");
  }

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.message || "Đã xảy ra lỗi. Vui lòng thử lại.");
  }
  return result;
}

function showAuthMessage(message) {
  const messageEl = document.getElementById("auth-message");
  if (messageEl) messageEl.textContent = message;
}

function updateAccountView() {
  const isLoggedIn = Boolean(currentUser && authToken);
  document.getElementById("auth-section").classList.toggle("hidden", isLoggedIn);
  document.getElementById("account-dashboard").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("btn-logout").classList.toggle("hidden", !isLoggedIn);

  const headerUsername = document.getElementById("header-username");
  headerUsername.classList.toggle("hidden", !isLoggedIn);
  headerUsername.textContent = isLoggedIn ? `👋 ${currentUser.username}` : "";

  if (isLoggedIn) {
    document.getElementById("dashboard-username").textContent = currentUser.username;
  }
}

function addListMessage(listElement, message) {
  const item = document.createElement("li");
  item.textContent = message;
  listElement.appendChild(item);
}

function renderProgress(progress) {
  document.getElementById("progress-total-games").textContent = progress.totalGames || 0;
  document.getElementById("progress-completed-games").textContent = progress.completedGames || 0;
  document.getElementById("progress-best-score").textContent = progress.bestScore || 0;

  const topicNames = {
    animals: "Động vật",
    food: "Đồ ăn & thức uống",
    school: "Trường học",
    nature: "Thời tiết & thiên nhiên"
  };

  const topicList = document.getElementById("progress-by-topic");
  topicList.innerHTML = "";
  if (!progress.byTopic || progress.byTopic.length === 0) {
    addListMessage(topicList, "Chưa có chủ đề nào được chơi.");
  } else {
    progress.byTopic.forEach(item => {
      const li = document.createElement("li");
      const name = topicNames[item.topic] || item.topic;
      li.textContent = `${name}: ${item.completedGames || 0} ván hoàn thành · điểm cao ${item.bestScore || 0}`;
      topicList.appendChild(li);
    });
  }

  const recentList = document.getElementById("progress-recent");
  recentList.innerHTML = "";
  if (!progress.recentGames || progress.recentGames.length === 0) {
    addListMessage(recentList, "Chưa có lịch sử chơi.");
  } else {
    progress.recentGames.forEach(game => {
      const li = document.createElement("li");
      const name = topicNames[game.topic] || game.topic;
      const status = game.completed ? "Hoàn thành" : "Chưa hoàn thành";
      li.textContent = `${name} · ${game.score} điểm · ${game.moves} lượt · ${status}`;
      recentList.appendChild(li);
    });
  }
}

async function refreshProgress() {
  const result = await apiRequest("/progress");
  renderProgress(result.progress);
}

function getActiveGameSnapshot() {
  return {
    topicKey: state.currentTopicKey,
    roundWords: state.roundWords,
    roundDeck: state.roundDeck,
    matchedPairIds: state.matchedPairIds,
    matchedPairs: state.matchedPairs,
    moves: state.moves,
    score: state.score,
    combo: state.combo,
    secondsElapsed: state.secondsElapsed
  };
}

async function saveActiveGame() {
  if (!authToken || !state.roundDeck.length || state.matchedPairs >= PAIRS_PER_ROUND) return;

  // Nếu một yêu cầu lưu đang chạy, đánh dấu cần lưu lại snapshot mới nhất và chờ yêu cầu đó.
  if (activeSavePromise) {
    activeSaveAgain = true;
    return activeSavePromise;
  }

  activeSavePromise = (async () => {
    do {
      activeSaveAgain = false;
      try {
        await apiRequest("/game-state", {
          method: "PUT",
          body: JSON.stringify({ gameState: getActiveGameSnapshot() })
        });
      } catch (error) {
        console.warn("Không thể lưu ván đang chơi:", error.message);
      }
    } while (activeSaveAgain && authToken);
  })();

  try {
    await activeSavePromise;
  } finally {
    activeSavePromise = null;
  }
}

async function restoreActiveGame(snapshot) {
  if (!snapshot || !VOCAB_TOPICS[snapshot.topicKey] || !Array.isArray(snapshot.roundDeck)) return;

  state.currentTopicKey = snapshot.topicKey;
  state.roundWords = Array.isArray(snapshot.roundWords) ? snapshot.roundWords : [];
  state.roundDeck = snapshot.roundDeck;
  state.matchedPairIds = Array.isArray(snapshot.matchedPairIds) ? snapshot.matchedPairIds : [];
  state.matchedPairs = Number(snapshot.matchedPairs) || state.matchedPairIds.length;
  state.moves = Number(snapshot.moves) || 0;
  state.score = Number(snapshot.score) || 0;
  state.combo = Number(snapshot.combo) || 0;
  state.secondsElapsed = Number(snapshot.secondsElapsed) || 0;
  state.flippedCards = [];
  state.lockBoard = false;
  state.gameSaved = false;

  const topic = VOCAB_TOPICS[state.currentTopicKey];
  applyTopicTheme(state.currentTopicKey);
  document.getElementById("hud-topic-icon").textContent = topic.icon;
  document.getElementById("hud-topic-name").textContent = topic.name;
  document.getElementById("stat-score").textContent = state.score;
  document.getElementById("stat-moves").textContent = state.moves;
  document.getElementById("stat-pairs").textContent = `${state.matchedPairs}/${PAIRS_PER_ROUND}`;
  document.getElementById("stat-timer").textContent = formatTime(state.secondsElapsed);
  document.getElementById("last-match-banner").textContent = "💾 Đã khôi phục ván chơi trước đó. Tiếp tục cố gắng nhé!";
  document.getElementById("combo-badge").classList.toggle("hidden", state.combo < 2);
  if (state.combo >= 2) {
    document.getElementById("combo-badge").textContent = `🔥 Combo x${state.combo}!`;
  }

  renderBoard(state.roundDeck, state.matchedPairIds);
  switchScreen("game");
  startTimer(false);
}

async function checkForSavedGame() {
  try {
    const result = await apiRequest("/game-state");
    if (!result.gameState) return;

    const shouldRestore = window.confirm("Bạn có một ván WordPop! chưa hoàn thành. Bạn muốn chơi tiếp từ tiến độ đã lưu không?");
    if (shouldRestore) {
      await restoreActiveGame(result.gameState);
    } else {
      await apiRequest("/game-state", { method: "DELETE" });
    }
  } catch (error) {
    console.warn("Không thể kiểm tra ván đang lưu:", error.message);
  }
}

async function completeAuthentication(data) {
  authToken = data.token;
  currentUser = data.user;
  localStorage.setItem("wordpop_token", authToken);
  updateAccountView();
  await refreshProgress();
  await checkForSavedGame();
}

async function initializeAccount() {
  if (!authToken) return;
  try {
    const result = await apiRequest("/auth/me");
    currentUser = result.user;
    updateAccountView();
    await refreshProgress();
    await checkForSavedGame();
  } catch (error) {
    authToken = null;
    currentUser = null;
    localStorage.removeItem("wordpop_token");
    updateAccountView();
    showAuthMessage("Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại nhé.");
  }
}

async function saveCompletedGame() {
  if (!authToken || state.gameSaved) return;
  state.gameSaved = true;

  try {
    await apiRequest("/games", {
      method: "POST",
      body: JSON.stringify({
        topic: state.currentTopicKey,
        score: state.score,
        moves: state.moves,
        duration: state.secondsElapsed,
        matchedPairs: state.matchedPairs,
        completed: true
      })
    });
    await apiRequest("/game-state", { method: "DELETE" });
    await refreshProgress();
    document.getElementById("account-message").textContent = "✅ Kết quả ván chơi đã được lưu vào tài khoản.";
  } catch (error) {
    state.gameSaved = false;
    document.getElementById("account-message").textContent = `Chưa lưu được kết quả: ${error.message}`;
    console.error(error);
  }
}

async function logoutAccount() {
  await saveActiveGame();
  authToken = null;
  currentUser = null;
  localStorage.removeItem("wordpop_token");
  stopTimer();
  updateAccountView();
  switchScreen("topics");
  showAuthMessage("Bạn đã đăng xuất. Đăng nhập lại để xem tiến độ đã lưu.");
}

/* ================= 3. HỆ THỐNG ÂM THANH & GIỌNG ĐỌC TRẺ EM ================= */
let audioCtx = null;
let preferredKidVoice = null;

function initAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
}

// Chọn giọng đọc tiếng Anh nữ tự nhiên, tươi sáng phù hợp trẻ em
function loadKidFriendlyVoice() {
  if (!("speechSynthesis" in window)) return;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return;

  const preferredNames = [
    "Google US English",
    "Microsoft Aria",
    "Microsoft Jenny",
    "Samantha",
    "Zira",
    "Victoria"
  ];

  for (const name of preferredNames) {
    const found = voices.find(v => v.name.includes(name) && v.lang.startsWith("en"));
    if (found) {
      preferredKidVoice = found;
      return;
    }
  }
  preferredKidVoice = voices.find(v => v.lang === "en-US") || voices.find(v => v.lang.startsWith("en")) || null;
}

if ("speechSynthesis" in window) {
  loadKidFriendlyVoice();
  window.speechSynthesis.onvoiceschanged = loadKidFriendlyVoice;
}

// Phát âm từ vựng hoặc câu ví dụ với cao độ vui vẻ
function speakEnglish(text, isSentence = false) {
  if (!state.soundEnabled || !("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  if (preferredKidVoice) {
    utterance.voice = preferredKidVoice;
  }
  // Giọng tươi sáng, tốc độ vừa phải cho trẻ em nghe rõ từng âm tiết
  utterance.pitch = 1.18;
  utterance.rate = isSentence ? 0.92 : 0.86;

  window.speechSynthesis.speak(utterance);
}

// Tiếng "zè" vui nhộn khi bấm sai cặp thẻ (Web Audio API)
function playBuzzerWrong() {
  if (!state.soundEnabled) return;
  initAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const filter = audioCtx.createBiquadFilter();
  const gain = audioCtx.createGain();

  osc.type = "sawtooth";
  osc.frequency.setValueAtTime(215, now);
  osc.frequency.linearRampToValueAtTime(135, now + 0.28);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(650, now);

  gain.gain.setValueAtTime(0.16, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start(now);
  osc.stop(now + 0.3);
}

// Tiếng chuông "ting-ting" khi ghép đúng cặp
function playPopSuccess() {
  if (!state.soundEnabled) return;
  initAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const notes = [523.25, 659.25, 783.99]; // Đồ - Mi - Sol
  notes.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + idx * 0.06);

    gain.gain.setValueAtTime(0.14, now + idx * 0.06);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.06 + 0.22);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + idx * 0.06);
    osc.stop(now + idx * 0.06 + 0.24);
  });
}

// Nhạc chúc mừng hoàn thành màn chơi
function playVictoryFanfare() {
  if (!state.soundEnabled) return;
  initAudioContext();
  if (!audioCtx) return;

  const now = audioCtx.currentTime;
  const melody = [523.25, 659.25, 783.99, 1046.5];
  melody.forEach((freq, i) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.11);

    gain.gain.setValueAtTime(0.16, now + i * 0.11);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.11 + 0.35);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now + i * 0.11);
    osc.stop(now + i * 0.11 + 0.38);
  });
}

/* ================= 4. ĐIỀU HƯỚNG MÀN HÌNH & GIAO DIỆN CHỦ ĐỀ ================= */
const screens = {
  topics: document.getElementById("screen-topics"),
  game: document.getElementById("screen-game"),
  result: document.getElementById("screen-result")
};

function switchScreen(screenName) {
  Object.values(screens).forEach(sec => sec.classList.remove("active"));
  screens[screenName].classList.add("active");

  const btnChangeTopic = document.getElementById("btn-change-topic");
  if (screenName === "topics") {
    btnChangeTopic.classList.add("hidden");
    saveActiveGame();
    stopTimer();
  } else {
    btnChangeTopic.classList.remove("hidden");
  }
}

function applyTopicTheme(topicKey) {
  const topic = VOCAB_TOPICS[topicKey];
  document.body.className = topic.themeClass;

  // Render họa tiết bay nhẹ ở nền theo đúng chủ đề
  const bgContainer = document.getElementById("bg-decorations");
  bgContainer.innerHTML = "";
  const positions = [
    { top: "8%", left: "5%" },
    { top: "16%", right: "7%" },
    { top: "45%", left: "3%" },
    { top: "52%", right: "4%" },
    { bottom: "12%", left: "8%" },
    { bottom: "10%", right: "9%" },
    { top: "28%", left: "14%" },
    { bottom: "26%", right: "14%" }
  ];

  topic.decorations.forEach((icon, index) => {
    const span = document.createElement("span");
    span.className = "bg-float-item";
    span.textContent = icon;
    span.style.animationDelay = `${index * 0.6}s`;
    Object.assign(span.style, positions[index % positions.length]);
    bgContainer.appendChild(span);
  });
}

/* ================= 5. LUẬT CHƠI WORDPOP (GHÉP HÌNH ẢNH ↔ TỪ TIẾNG ANH) ================= */
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function formatTime(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function startTimer(resetToZero = true) {
  stopTimer();
  if (resetToZero) state.secondsElapsed = 0;
  document.getElementById("stat-timer").textContent = formatTime(state.secondsElapsed);
  state.timerInterval = setInterval(() => {
    state.secondsElapsed++;
    document.getElementById("stat-timer").textContent = formatTime(state.secondsElapsed);
    // Lưu cả thời gian chơi định kỳ, kể cả khi người chơi chưa ghép thêm cặp mới.
    if (state.secondsElapsed % 10 === 0) saveActiveGame();
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function startNewGame(topicKey) {
  initAudioContext();
  state.currentTopicKey = topicKey;
  const topic = VOCAB_TOPICS[topicKey];

  applyTopicTheme(topicKey);

  // Reset thông số ván chơi
  state.flippedCards = [];
  state.lockBoard = false;
  state.matchedPairs = 0;
  state.matchedPairIds = [];
  state.roundDeck = [];
  state.moves = 0;
  state.score = 0;
  state.combo = 0;
  state.gameSaved = false;

  // Chọn ngẫu nhiên 6 từ từ bộ từ vựng của chủ đề
  state.roundWords = shuffleArray(topic.words).slice(0, PAIRS_PER_ROUND);

  // Tạo 12 thẻ bài bất đối xứng: 6 thẻ Hình ảnh + 6 thẻ Từ tiếng Anh
  const deck = [];
  state.roundWords.forEach(item => {
    deck.push({
      pairId: item.id,
      cardType: "image",
      vocab: item
    });
    deck.push({
      pairId: item.id,
      cardType: "word",
      vocab: item
    });
  });

  const shuffledDeck = shuffleArray(deck);
  state.roundDeck = shuffledDeck;

  // Cập nhật giao diện HUD
  document.getElementById("hud-topic-icon").textContent = topic.icon;
  document.getElementById("hud-topic-name").textContent = topic.name;
  document.getElementById("stat-score").textContent = "0";
  document.getElementById("stat-moves").textContent = "0";
  document.getElementById("stat-pairs").textContent = `0/${PAIRS_PER_ROUND}`;
  document.getElementById("last-match-banner").innerHTML =
    "💡 Lật <strong>1 thẻ Hình ảnh</strong> và <strong>1 thẻ Từ tiếng Anh</strong> tương ứng!";
  document.getElementById("combo-badge").classList.add("hidden");

  renderBoard(shuffledDeck);
  switchScreen("game");
  startTimer();
  saveActiveGame();
}

function renderBoard(deck, matchedPairIds = []) {
  const grid = document.getElementById("card-grid");
  grid.innerHTML = "";

  deck.forEach((cardData, index) => {
    const cardEl = document.createElement("div");
    cardEl.className = "memory-card";
    if (matchedPairIds.includes(cardData.pairId)) cardEl.classList.add("matched");
    cardEl.dataset.pairId = cardData.pairId;
    cardEl.dataset.cardType = cardData.cardType;

    const backContent =
      cardData.cardType === "image"
        ? `
          <span class="card-type-pill">🖼️ Hình ảnh</span>
          <div class="card-emoji">${cardData.vocab.emoji}</div>
        `
        : `
          <span class="card-type-pill">🔤 Từ vựng</span>
          <div class="card-word-text">${cardData.vocab.word}</div>
          <div class="card-phonetic-text">${cardData.vocab.phonetic}</div>
        `;

    cardEl.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-front">
          <div class="card-front-icon">🎈</div>
          <div class="card-front-num">#${index + 1}</div>
        </div>
        <div class="card-face card-back type-${cardData.cardType}">
          ${backContent}
        </div>
      </div>
    `;

    cardEl.addEventListener("click", () => handleCardClick(cardEl, cardData));
    grid.appendChild(cardEl);
  });
}

function handleCardClick(cardEl, cardData) {
  if (state.lockBoard) return;
  if (cardEl.classList.contains("flipped") || cardEl.classList.contains("matched")) return;

  initAudioContext();
  cardEl.classList.add("flipped");
  state.flippedCards.push({ element: cardEl, data: cardData });

  // Nếu lật thẻ từ tiếng Anh, đọc ngay từ đó để bé nghe làm quen
  if (cardData.cardType === "word") {
    speakEnglish(cardData.vocab.word);
  }

  if (state.flippedCards.length === 2) {
    state.moves++;
    document.getElementById("stat-moves").textContent = state.moves;
    checkForMatch();
  }
}

function checkForMatch() {
  const [first, second] = state.flippedCards;
  // Điều kiện đúng: cùng pairId (cùng 1 từ) và khác loại thẻ (1 Hình + 1 Từ)
  const isMatch =
    first.data.pairId === second.data.pairId &&
    first.data.cardType !== second.data.cardType;

  if (isMatch) {
    handleMatchSuccess(first, second);
  } else {
    handleMatchWrong(first, second);
  }
}

function handleMatchSuccess(first, second) {
  state.lockBoard = true;
  const vocab = first.data.vocab;

  first.element.classList.add("matched");
  second.element.classList.add("matched");

  if (!state.matchedPairIds.includes(vocab.id)) state.matchedPairIds.push(vocab.id);
  state.matchedPairs++;
  state.combo++;
  const bonus = state.combo > 1 ? (state.combo - 1) * 20 : 0;
  state.score += 100 + bonus;

  // Cập nhật HUD
  document.getElementById("stat-score").textContent = state.score;
  document.getElementById("stat-pairs").textContent = `${state.matchedPairs}/${PAIRS_PER_ROUND}`;
  document.getElementById("last-match-banner").innerHTML =
    `🎉 Chính xác! <strong>${vocab.word}</strong> (${vocab.phonetic}) = <strong>${vocab.meaning}</strong>`;

  const comboBadge = document.getElementById("combo-badge");
  if (state.combo >= 2) {
    comboBadge.textContent = `🔥 Combo x${state.combo}! (+${bonus})`;
    comboBadge.classList.remove("hidden");
  } else {
    comboBadge.classList.add("hidden");
  }

  // Phát âm thanh Pop và đọc lại từ vựng vừa ghép đúng
  playPopSuccess();
  setTimeout(() => speakEnglish(vocab.word), 260);

  state.flippedCards = [];
  state.lockBoard = false;
  saveActiveGame();

  // Kiểm tra hoàn thành toàn bộ cặp thẻ
  if (state.matchedPairs === PAIRS_PER_ROUND) {
    stopTimer();
    setTimeout(showRoundComplete, 900);
  }
}

function handleMatchWrong(first, second) {
  state.lockBoard = true;
  state.combo = 0;
  document.getElementById("combo-badge").classList.add("hidden");

  first.element.classList.add("wrong");
  second.element.classList.add("wrong");

  // Phát tiếng "zè" 1 phát khi chọn sai
  playBuzzerWrong();

  setTimeout(() => {
    first.element.classList.remove("flipped", "wrong");
    second.element.classList.remove("flipped", "wrong");
    state.flippedCards = [];
    state.lockBoard = false;
    saveActiveGame();
  }, 850);
}

/* ================= 6. MÀN HÌNH KẾT QUẢ & SỔ TAY FLASHCARD TỪNG TỪ ================= */
function showRoundComplete() {
  playVictoryFanfare();

  const topic = VOCAB_TOPICS[state.currentTopicKey];
  document.getElementById("result-topic-name").textContent = topic.name;
  document.getElementById("final-score").textContent = state.score;
  document.getElementById("final-moves").textContent = state.moves;
  document.getElementById("final-time").textContent = formatTime(state.secondsElapsed);

  // Tính số sao theo hiệu suất số lượt lật
  const starsEl = document.getElementById("result-stars");
  const titleEl = document.getElementById("result-title");
  if (state.moves <= 8) {
    starsEl.textContent = "⭐⭐⭐";
    titleEl.textContent = "Siêu trí nhớ! Xuất sắc quá bé ơi!";
  } else if (state.moves <= 12) {
    starsEl.textContent = "⭐⭐";
    titleEl.textContent = "Giỏi lắm! Bé hoàn thành rất tốt!";
  } else {
    starsEl.textContent = "⭐";
    titleEl.textContent = "Hoàn thành rồi! Cùng ôn lại từ vựng nhé!";
  }

  // Hiện bảng tổng kết, ẩn khung Flashcard
  document.getElementById("result-summary-card").classList.remove("hidden");
  document.getElementById("flashcard-review-box").classList.add("hidden");

  switchScreen("result");
  saveCompletedGame();
}

function openFlashcardReview() {
  state.reviewIndex = 0;
  document.getElementById("result-summary-card").classList.add("hidden");
  document.getElementById("flashcard-review-box").classList.remove("hidden");
  renderCurrentFlashcard();
}

function renderCurrentFlashcard() {
  const total = state.roundWords.length;
  const item = state.roundWords[state.reviewIndex];

  document.getElementById("fc-progress").textContent = `Từ ${state.reviewIndex + 1} / ${total}`;
  document.getElementById("fc-emoji").textContent = item.emoji;
  document.getElementById("fc-word").textContent = item.word;
  document.getElementById("fc-pos").textContent = item.pos;
  document.getElementById("fc-phonetic").textContent = item.phonetic;
  document.getElementById("fc-meaning").textContent = item.meaning;
  document.getElementById("fc-example-en").textContent = item.exampleEn;
  document.getElementById("fc-example-vi").textContent = item.exampleVi;

  // Cập nhật trạng thái nút điều hướng Trước / Tiếp theo
  document.getElementById("btn-fc-prev").disabled = state.reviewIndex === 0;
  const btnNext = document.getElementById("btn-fc-next");
  if (state.reviewIndex === total - 1) {
    btnNext.textContent = "✅ Hoàn tất ôn tập";
  } else {
    btnNext.textContent = "Từ tiếp theo ➡️";
  }

  // Tự động đọc từ vựng khi chuyển sang thẻ mới
  speakEnglish(item.word);
}

/* ================= 7. GẮN SỰ KIỆN NÚT BẤM (EVENT LISTENERS) ================= */
document.addEventListener("DOMContentLoaded", () => {
  applyTopicTheme("animals");
  state.soundEnabled = localStorage.getItem("wordpop_sound") !== "false";
  document.getElementById("btn-sound").textContent = state.soundEnabled ? "🔊" : "🔇";
  updateAccountView();
  initializeAccount();

  // Chuyển qua lại giữa form đăng nhập và đăng ký
  document.getElementById("show-login-form").addEventListener("click", () => {
    document.getElementById("login-form").classList.remove("hidden");
    document.getElementById("register-form").classList.add("hidden");
    document.getElementById("show-login-form").classList.add("active");
    document.getElementById("show-register-form").classList.remove("active");
    showAuthMessage("");
  });

  document.getElementById("show-register-form").addEventListener("click", () => {
    document.getElementById("register-form").classList.remove("hidden");
    document.getElementById("login-form").classList.add("hidden");
    document.getElementById("show-register-form").classList.add("active");
    document.getElementById("show-login-form").classList.remove("active");
    showAuthMessage("Tên đăng nhập gồm 3–20 chữ cái, số hoặc dấu gạch dưới.");
  });

  document.getElementById("login-form").addEventListener("submit", async event => {
    event.preventDefault();
    const username = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value;
    try {
      const result = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });
      await completeAuthentication(result);
      showAuthMessage("");
    } catch (error) {
      showAuthMessage(error.message);
    }
  });

  document.getElementById("register-form").addEventListener("submit", async event => {
    event.preventDefault();
    const username = document.getElementById("register-username").value.trim();
    const password = document.getElementById("register-password").value;
    try {
      const result = await apiRequest("/auth/register", {
        method: "POST",
        body: JSON.stringify({ username, password })
      });
      await completeAuthentication(result);
      showAuthMessage("");
    } catch (error) {
      showAuthMessage(error.message);
    }
  });

  document.getElementById("btn-logout").addEventListener("click", logoutAccount);

  // Chọn chủ đề
  document.querySelectorAll(".topic-card").forEach(btn => {
    btn.addEventListener("mouseenter", () => {
      const topicKey = btn.dataset.topic;
      if (topicKey && VOCAB_TOPICS[topicKey]) applyTopicTheme(topicKey);
    });

    btn.addEventListener("click", () => {
      const topicKey = btn.dataset.topic;
      if (!currentUser || !authToken) {
        showAuthMessage("Đăng nhập hoặc tạo tài khoản trước để lưu điểm và tiến độ nhé!");
        document.getElementById("account-panel").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      startNewGame(topicKey);
    });
  });

  // Nút Logo & Nút Đổi chủ đề
  document.getElementById("btn-home").addEventListener("click", () => switchScreen("topics"));
  document.getElementById("btn-change-topic").addEventListener("click", () => switchScreen("topics"));

  // Bật / Tắt âm thanh
  const btnSound = document.getElementById("btn-sound");
  btnSound.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    localStorage.setItem("wordpop_sound", String(state.soundEnabled));
    btnSound.textContent = state.soundEnabled ? "🔊" : "🔇";
    if (!state.soundEnabled && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  });

  // Chơi lại ván hiện tại
  document.getElementById("btn-restart").addEventListener("click", () => {
    startNewGame(state.currentTopicKey);
  });

  // Các nút ở Màn hình Kết quả
  document.getElementById("btn-start-review").addEventListener("click", openFlashcardReview);
  document.getElementById("btn-play-again-result").addEventListener("click", () => {
    startNewGame(state.currentTopicKey);
  });
  document.getElementById("btn-other-topic-result").addEventListener("click", () => {
    switchScreen("topics");
  });

  // Các nút trong Sổ tay Flashcard
  document.getElementById("fc-speak-word").addEventListener("click", () => {
    const item = state.roundWords[state.reviewIndex];
    speakEnglish(item.word, false);
  });

  document.getElementById("fc-speak-example").addEventListener("click", () => {
    const item = state.roundWords[state.reviewIndex];
    speakEnglish(item.exampleEn, true);
  });

  document.getElementById("btn-fc-prev").addEventListener("click", () => {
    if (state.reviewIndex > 0) {
      state.reviewIndex--;
      renderCurrentFlashcard();
    }
  });

  document.getElementById("btn-fc-next").addEventListener("click", () => {
    if (state.reviewIndex < state.roundWords.length - 1) {
      state.reviewIndex++;
      renderCurrentFlashcard();
    } else {
      // Đã xem hết từ cuối cùng -> quay về bảng tổng kết
      document.getElementById("flashcard-review-box").classList.add("hidden");
      document.getElementById("result-summary-card").classList.remove("hidden");
    }
  });

  document.getElementById("btn-fc-back-summary").addEventListener("click", () => {
    document.getElementById("flashcard-review-box").classList.add("hidden");
    document.getElementById("result-summary-card").classList.remove("hidden");
  });
});
