import { loadMatches } from "./matches";

const matches = loadMatches("data/season-2526.csv");

console.log("Matches loaded:", matches.length);
console.log("First match:", matches[0]);