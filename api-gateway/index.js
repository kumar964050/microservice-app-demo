require("dotenv").config();
const express = require("express");
const proxy = require("express-http-proxy");
const morgan = require("morgan");

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.use("/api/service-1", proxy(process.env.SERVICE1_URL));
app.use("/api/service-2", proxy(process.env.SERVICE2_URL));
app.use("/api/service-3", proxy(process.env.SERVICE3_URL));
app.use("/api/service-4", proxy(process.env.SERVICE4_URL));
app.use("/api/service-5", proxy(process.env.SERVICE5_URL));

app.get("/health", (req, res) => res.send("ok"));
app.get("/ready", (req, res) => res.json({ ready: true }));

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`API-Gateway running on PORT :${PORT}`);
});
