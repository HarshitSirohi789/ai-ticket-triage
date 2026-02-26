const express = require("express");
const cors = require("cors");
const ticketRoutes = require("./routes/ticketRoutes");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/tickets", ticketRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});