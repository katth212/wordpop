const express = require("express");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const db = require("./database");

const app = express();

app.use(express.json());
const PORT = process.env.PORT || 3000;
// Chỉ dùng secret mặc định khi chạy thử trên máy cá nhân. Khi triển khai thật, hãy đặt JWT_SECRET riêng.
const JWT_SECRET = process.env.JWT_SECRET || "wordpop-local-development-secret-change-before-deploy";

const VALID_TOPICS = new Set(["animals", "food", "school", "nature"]);

// Live Server trong settings.json đang dùng cổng 5501.
const allowedOrigins = new Set([
  "http://127.0.0.1:5500",
  "http://localhost:5500",
  "http://127.0.0.1:5501",
  "http://localhost:5501"
]);

app.use(cors({
  origin(origin, callback) {
    // Cho phép công cụ gọi API không có Origin (ví dụ curl) khi dev trên máy cá nhân.
    if (!origin || allowedOrigins.has(origin)) return callback(null, true);
    return callback(new Error("Origin không được phép truy cập WordPop API."));
  }
}));
app.use(express.json({ limit: "300kb" }));

function createToken(user) {
  return jwt.sign(
    { userId: user.id, username: user.username },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";

  if (!token) {
    return res.status(401).json({ message: "Bạn cần đăng nhập để sử dụng chức năng này." });
  }

  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = { id: payload.userId, username: payload.username };
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Phiên đăng nhập không hợp lệ hoặc đã hết hạn." });
  }
}

function validUsername(username) {
  return typeof username === "string" && /^[a-zA-Z0-9_]{3,20}$/.test(username);
}

function validNonNegativeInteger(value, max = 1000000) {
  return Number.isSafeInteger(value) && value >= 0 && value <= max;
}

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "WordPop backend is running." });
});

// Đăng ký tài khoản mới. Mật khẩu chỉ được lưu dưới dạng mã băm.
app.post("/api/auth/register", async (req, res) => {
  const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
  const password = req.body.password;

  if (!validUsername(username)) {
    return res.status(400).json({
      message: "Tên đăng nhập phải dài 3–20 ký tự và chỉ gồm chữ cái, số hoặc dấu gạch dưới."
    });
  }
  if (typeof password !== "string" || password.length < 6 || password.length > 72) {
    return res.status(400).json({ message: "Mật khẩu phải có từ 6 đến 72 ký tự." });
  }

  try {
    const passwordHash = await bcrypt.hash(password, 10);
    const insert = db.prepare("INSERT INTO users (username, password_hash) VALUES (?, ?)");
    const result = insert.run(username, passwordHash);
    const user = { id: Number(result.lastInsertRowid), username };
    return res.status(201).json({ token: createToken(user), user });
  } catch (error) {
    if (String(error.code).includes("SQLITE_CONSTRAINT_UNIQUE")) {
      return res.status(409).json({ message: "Tên đăng nhập này đã được sử dụng." });
    }
    console.error("Register error:", error);
    return res.status(500).json({ message: "Không thể tạo tài khoản lúc này." });
  }
});

// Đăng nhập.
app.post("/api/auth/login", async (req, res) => {
  const username = typeof req.body.username === "string" ? req.body.username.trim() : "";
  const password = req.body.password;

  if (!username || typeof password !== "string") {
    return res.status(400).json({ message: "Vui lòng nhập tên đăng nhập và mật khẩu." });
  }

  try {
    const userRow = db.prepare(
      "SELECT id, username, password_hash FROM users WHERE username = ? COLLATE NOCASE"
    ).get(username);

    if (!userRow || !(await bcrypt.compare(password, userRow.password_hash))) {
      return res.status(401).json({ message: "Tên đăng nhập hoặc mật khẩu chưa đúng." });
    }

    const user = { id: userRow.id, username: userRow.username };
    return res.json({ token: createToken(user), user });
  } catch (error) {
    console.error("Login error:", error);
    return res.status(500).json({ message: "Không thể đăng nhập lúc này." });
  }
});

// Kiểm tra token và lấy thông tin tài khoản hiện tại.
app.get("/api/auth/me", requireAuth, (req, res) => {
  const user = db.prepare(
    "SELECT id, username, created_at AS createdAt FROM users WHERE id = ?"
  ).get(req.user.id);

  if (!user) return res.status(404).json({ message: "Không tìm thấy tài khoản." });
  return res.json({ user });
});

// Lưu kết quả một ván đã hoàn thành.
app.post("/api/games", requireAuth, (req, res) => {
  const { topic, score, moves, duration, matchedPairs, completed } = req.body;

  if (!VALID_TOPICS.has(topic)) {
    return res.status(400).json({ message: "Chủ đề không hợp lệ." });
  }
  if (
    !validNonNegativeInteger(score) ||
    !validNonNegativeInteger(moves) ||
    !validNonNegativeInteger(duration, 86400) ||
    !validNonNegativeInteger(matchedPairs, 6) ||
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({ message: "Dữ liệu kết quả ván chơi không hợp lệ." });
  }

  const result = db.prepare(`
    INSERT INTO game_sessions
      (user_id, topic, score, moves, duration, matched_pairs, completed)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    req.user.id,
    topic,
    score,
    moves,
    duration,
    matchedPairs,
    completed ? 1 : 0
  );

  return res.status(201).json({ gameId: Number(result.lastInsertRowid), message: "Đã lưu kết quả ván chơi." });
});

// Lấy tổng quan tiến độ + thống kê theo chủ đề + 10 ván gần nhất.
app.get("/api/progress", requireAuth, (req, res) => {
  const summary = db.prepare(`
    SELECT
      COUNT(*) AS totalGames,
      COALESCE(SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END), 0) AS completedGames,
      COALESCE(MAX(CASE WHEN completed = 1 THEN score ELSE 0 END), 0) AS bestScore
    FROM game_sessions
    WHERE user_id = ?
  `).get(req.user.id);

  const byTopic = db.prepare(`
    SELECT
      topic,
      COUNT(*) AS totalGames,
      COALESCE(SUM(CASE WHEN completed = 1 THEN 1 ELSE 0 END), 0) AS completedGames,
      COALESCE(MAX(CASE WHEN completed = 1 THEN score ELSE 0 END), 0) AS bestScore
    FROM game_sessions
    WHERE user_id = ?
    GROUP BY topic
    ORDER BY completedGames DESC, bestScore DESC
  `).all(req.user.id);

  const recentGames = db.prepare(`
    SELECT topic, score, moves, duration, matched_pairs AS matchedPairs,
           completed, played_at AS playedAt
    FROM game_sessions
    WHERE user_id = ?
    ORDER BY id DESC
    LIMIT 10
  `).all(req.user.id).map(game => ({ ...game, completed: Boolean(game.completed) }));

  return res.json({ progress: { ...summary, byTopic, recentGames } });
});

// Lưu hoặc cập nhật ván đang chơi. Mỗi tài khoản có tối đa một ván đang lưu.
app.put("/api/game-state", requireAuth, (req, res) => {
  const gameState = req.body.gameState;
  if (!gameState || typeof gameState !== "object" || !VALID_TOPICS.has(gameState.topicKey)) {
    return res.status(400).json({ message: "Dữ liệu ván đang chơi không hợp lệ." });
  }
  if (!Array.isArray(gameState.roundWords) || !Array.isArray(gameState.roundDeck) || !Array.isArray(gameState.matchedPairIds)) {
    return res.status(400).json({ message: "Thiếu dữ liệu cần thiết để lưu ván chơi." });
  }

  const stateJson = JSON.stringify(gameState);
  if (stateJson.length > 250000) {
    return res.status(413).json({ message: "Dữ liệu ván chơi vượt quá giới hạn cho phép." });
  }

  db.prepare(`
    INSERT INTO active_games (user_id, state_json, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(user_id) DO UPDATE SET
      state_json = excluded.state_json,
      updated_at = CURRENT_TIMESTAMP
  `).run(req.user.id, stateJson);

  return res.json({ message: "Đã lưu tiến độ ván chơi." });
});

// Khôi phục ván đang chơi (nếu có).
app.get("/api/game-state", requireAuth, (req, res) => {
  const row = db.prepare(
    "SELECT state_json, updated_at AS updatedAt FROM active_games WHERE user_id = ?"
  ).get(req.user.id);

  if (!row) return res.json({ gameState: null });
  try {
    return res.json({ gameState: JSON.parse(row.state_json), updatedAt: row.updatedAt });
  } catch (error) {
    db.prepare("DELETE FROM active_games WHERE user_id = ?").run(req.user.id);
    return res.json({ gameState: null });
  }
});

// Xóa bản lưu ván đang chơi khi người dùng bỏ ván hoặc hoàn thành ván.
app.delete("/api/game-state", requireAuth, (req, res) => {
  db.prepare("DELETE FROM active_games WHERE user_id = ?").run(req.user.id);
  return res.json({ message: "Đã xóa bản lưu ván đang chơi." });
});

app.use((error, req, res, next) => {
  console.error("API error:", error.message);
  if (res.headersSent) return next(error);
  return res.status(500).json({ message: "Có lỗi xảy ra ở backend." });
});

app.listen(PORT, () => {
  console.log(`WordPop backend đang chạy tại http://localhost:${PORT}`);
  console.log(`Kiểm tra API: http://localhost:${PORT}/api/health`);
});
