// node --test tests/cards.test.js
const test = require("node:test");
const assert = require("node:assert");
const { mergeCards } = require("../tools/build-cards.js");
const card = o => ({ id: 1, section: 1, topic: "t", q: "What is X?", options: ["a", "b"], answer: [0], trigger: ["x"], key: "k", why: "w", trap: "t", code: null, priority: 1, repeat: 1, check: null, ...o });
const merge = (a, b) => mergeCards([{ name: "1", cards: a }, { name: "2", cards: b }]);

test("same id with different questions stays two cards", () => {
  assert.equal(merge([card()], [card({ q: "What is Y?" })]).cards.length, 2);
});
test("duplicate question merges, even with reordered options", () => {
  const r = merge([card()], [card({ q: "what is x", options: ["b", "a"], answer: [1], priority: 3 })]);
  assert.equal(r.cards.length, 1);
  assert.equal(r.cards[0].repeat, 2);
  assert.equal(r.cards[0].priority, 3);
  assert.equal(r.cards[0].check, null);
});
test("conflicting answers are flagged", () => {
  const r = merge([card()], [card({ answer: [1] })]);
  assert.equal(r.warnings.length, 1);
  assert.match(r.cards[0].check, /farklı cevap/);
});
test("invalid cards are reported", () => {
  assert.equal(merge([card({ answer: [5] })], [card({ section: 9 })]).errs.length, 2);
});
