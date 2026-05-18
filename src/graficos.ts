import * as fs from "fs";
import { ChartJSNodeCanvas } from "chartjs-node-canvas";

const raw = fs.readFileSync("dados_climaticos.json", "utf-8");
const data = JSON.parse(raw);

const width = 900;
const height = 500;
const canvas = new ChartJSNodeCanvas({ width, height });

// Gera labels de anos (2014 a 2024)
const totalDias = data.temperature_max.length;
const anos: string[] = [];
for (let i = 0; i < totalDias; i++) {
  const date = new Date("2014-01-01");
  date.setDate(date.getDate() + i);
  if (date.getMonth() === 0 && date.getDate() === 1) {
    anos.push(date.getFullYear().toString());
  }
}

// Média por ano
function mediaPorAno(arr: number[]): { labels: string[]; valores: number[] } {
  const somaAno: Record<string, number> = {};
  const countAno: Record<string, number> = {};

  for (let i = 0; i < arr.length; i++) {
    const date = new Date("2014-01-01");
    date.setDate(date.getDate() + i);
    const ano = date.getFullYear().toString();
    somaAno[ano] = (somaAno[ano] ?? 0) + arr[i]!;
    countAno[ano] = (countAno[ano] ?? 0) + 1;
  }

  const labels = Object.keys(somaAno).sort();
  const valores = labels.map((a) => somaAno[a]! / countAno[a]!);
  return { labels, valores };
}

function somaPorAno(arr: number[]): { labels: string[]; valores: number[] } {
  const somaAno: Record<string, number> = {};

  for (let i = 0; i < arr.length; i++) {
    const date = new Date("2014-01-01");
    date.setDate(date.getDate() + i);
    const ano = date.getFullYear().toString();
    somaAno[ano] = (somaAno[ano] ?? 0) + arr[i]!;
  }

  const labels = Object.keys(somaAno).sort();
  const valores = labels.map((a) => somaAno[a]!);
  return { labels, valores };
}

async function gerarGrafico(
  titulo: string,
  labels: string[],
  valores: number[],
  cor: string,
  arquivo: string,
  unidade: string
) {
  const config: any = {
    type: "line",
    data: {
      labels,
      datasets: [
        {
          label: titulo,
          data: valores,
          borderColor: cor,
          backgroundColor: cor + "33",
          fill: true,
          tension: 0.3,
          pointRadius: 5,
        },
      ],
    },
    options: {
      plugins: {
        title: {
          display: true,
          text: titulo,
          font: { size: 18 },
        },
      },
      scales: {
        y: {
          title: {
            display: true,
            text: unidade,
          },
        },
      },
    },
  };

  const buffer = await canvas.renderToBuffer(config);
  fs.writeFileSync(arquivo, buffer);
  console.log(`Gráfico salvo: ${arquivo}`);
}

async function main() {
  const tempMax = mediaPorAno(data.temperature_max);
  await gerarGrafico(
    "Temperatura Máxima Média por Ano (°C)",
    tempMax.labels,
    tempMax.valores,
    "#e74c3c",
    "grafico_temperatura.png",
    "°C"
  );

  const chuva = somaPorAno(data.precipitation);
  await gerarGrafico(
    "Volume de Chuva por Ano (mm)",
    chuva.labels,
    chuva.valores,
    "#2980b9",
    "grafico_chuva.png",
    "mm"
  );

  const evapo = mediaPorAno(data.evapotranspiration);
  await gerarGrafico(
    "Evapotranspiração Média por Ano (mm/dia)",
    evapo.labels,
    evapo.valores,
    "#27ae60",
    "grafico_evapotranspiracao.png",
    "mm/dia"
  );
}

main();