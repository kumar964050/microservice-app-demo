require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

app.get("/demo", (req, res) => res.send("Demo from Service 4"));

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Service 4 running on PORT :${PORT}`);
});
