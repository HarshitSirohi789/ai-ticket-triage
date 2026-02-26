const db = require("../models/db");
const analyzeTicket = require("../services/analyzerService");

exports.analyze = (req, res) => {
  const { message } = req.body;

  if (!message)
    return res.status(400).json({ error: "Message required" });

  const result = analyzeTicket(message);

  db.run(
    `INSERT INTO tickets(message, category, priority, keywords, confidence)
     VALUES(?,?,?,?,?)`,
    [
      message,
      result.category,
      result.priority,
      result.keywords.join(","),
      result.confidence
    ]
  );

  res.json(result);
};

exports.getTickets = (req, res) => {
  db.all("SELECT * FROM tickets ORDER BY id DESC", [], (err, rows) => {
    res.json(rows);
  });
};