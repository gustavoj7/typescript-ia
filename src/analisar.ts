import * as fs from "fs";

const raw = fs.readFileSync(
  "dados_climaticos.json",
  "utf-8"
);

const data = JSON.parse(raw);

function media(arr: number[]) {
  return (
    arr.reduce((a, b) => a + b, 0) /
    arr.length
  );
}

function soma(arr: number[]) {
  return arr.reduce(
    (a, b) => a + b,
    0
  );
}

console.log("\n===== ANÁLISE CLIMÁTICA =====\n");

console.log(
  "Temperatura máxima média:",
  media(data.temperature_max).toFixed(2),
  "°C"
);

console.log(
  "Temperatura mínima média:",
  media(data.temperature_min).toFixed(2),
  "°C"
);

console.log(
  "Total de precipitação:",
  soma(data.precipitation).toFixed(2),
  "mm"
);

console.log(
  "Total de chuva:",
  soma(data.rain).toFixed(2),
  "mm"
);

console.log(
  "Evapotranspiração média:",
  media(data.evapotranspiration).toFixed(2)
);

console.log("\n=============================");