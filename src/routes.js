const express = require("express");
const router = express.Router();

router.get("/mensagem", (req, res) => {
  res.json({ mensagem: "Olá do backend!" });
});

module.exports = router;