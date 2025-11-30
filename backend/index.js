const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();
app.use(cors({
  origin: (origin, callback) => {
    // aceita tudo (para desenvolvimento) – ajuste conforme necessário
    callback(null, true);
  },
}));
app.use(express.json());

const userRoutes = require("./routes/users");
const mealRoutes = require("./routes/meals");

app.use("/users", userRoutes);
app.use("/meals", mealRoutes);

// ROTA TESTE
app.get("/", (req, res) => {
  res.json({ message: "API Node + Postgres funcionando!" });
});

app.listen(3001, '0.0.0.0', () => console.log("Servidor rodando na porta 3001 🚀"));