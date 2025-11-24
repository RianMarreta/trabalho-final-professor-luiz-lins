const { Given, When, Then } = require("@cucumber/cucumber");
const request = require("supertest");
const app = require("../../../server");
const assert = require("assert");
let response;

Given("que o servidor está rodando", function () {});

When("eu faço GET /api/mensagem", async function () {
  response = await request(app).get("/api/mensagem");
});

Then('devo receber a mensagem {string}', function (texto) {
  assert.strictEqual(response.body.mensagem, texto);
});