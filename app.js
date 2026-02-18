require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

app.use("/usuarios", require("./routes/usuarioRoutes"));

module.exports = app;
