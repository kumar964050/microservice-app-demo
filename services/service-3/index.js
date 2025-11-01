require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

app.get("/demo", (req, res) => res.send("Demo from Service 3"));

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Service 3 running on PORT :${PORT}`);
});
