import { fetchWeatherApi } from "openmeteo";
import * as fs from "fs";

async function main() {
    const params = {
        latitude: -23.55,
        longitude: -46.63,

        start_date: "2014-01-01",
        end_date: "2024-12-31",

        daily: [
            "temperature_2m_max",
            "temperature_2m_min",
            "precipitation_sum",
            "rain_sum",
            "et0_fao_evapotranspiration",
        ],

        timezone: "America/Sao_Paulo",
    };

    const url =
        "https://archive-api.open-meteo.com/v1/archive";

    const responses = await fetchWeatherApi(
        url,
        params
    );

    const response = responses[0]!;
    const daily = response.daily()!;

    const weatherData = {
        temperature_max: Array.from(
            daily.variables(0)!.valuesArray()!
        ),

        temperature_min: Array.from(
            daily.variables(1)!.valuesArray()!
        ),

        precipitation: Array.from(
            daily.variables(2)!.valuesArray()!
        ),

        rain: Array.from(
            daily.variables(3)!.valuesArray()!
        ),

        evapotranspiration: Array.from(
            daily.variables(4)!.valuesArray()!
        ),
    };

    fs.writeFileSync(
        "dados_climaticos.json",
        JSON.stringify(weatherData, null, 2)
    );

    console.log("Dados salvos!");
}

main();