// EchoMind Shared — 统一导出

const styles = require("./styles");
const mbti = require("./mbti");
const states = require("./states");
const info = require("./info");

module.exports = {
  ...styles,
  ...mbti,
  ...states,
  ...info,
};
