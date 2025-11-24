const express = require("express");
const app = express();
const routes = require("./src/routes");

app.use(express.json());
app.use(express.static("public"));
app.use("/api", routes);

app.listen(3000, () => {
  console.log("Servidor rodando: http://localhost:3000");
});

module.exports = app;