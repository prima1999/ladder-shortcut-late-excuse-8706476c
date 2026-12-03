import * as fs from "node:fs";
const arrival = "Sorry I'm late — the bus driver recognized me from his dream,";
const detour = "pulled over at a red light, and made forty passengers vote by raised hands";
const verdict = "on whether I was the villain who stole the moon.";
const sentence = [arrival, detour, verdict].join(" ");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", sentence + "\n", "utf8");
