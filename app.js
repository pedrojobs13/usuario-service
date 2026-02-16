require("dotenv").config();
const express = require("express");

const app = express();

app.use(express.json());

app.use("/usuarios", require("./routes/usuarioRoutes"));

app.listen(3002, () => {
    console.log("Usuario service rodando");
});
