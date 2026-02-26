const router = require("express").Router();
const controller = require("../controllers/ticketController");

router.post("/analyze", controller.analyze);
router.get("/", controller.getTickets);

module.exports = router;