const fs = require("fs");
const path = require("path");

const FILE_PATH = path.join(__dirname, "../../data/problemStatements.json");

let cache = null;

const loadProblems = () => {
  if (!cache) {
    const raw = fs.readFileSync(FILE_PATH, "utf-8");
    cache = JSON.parse(raw);
  }
  return cache;
};

const saveProblems = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
  cache = data;
};

module.exports = { loadProblems, saveProblems };
