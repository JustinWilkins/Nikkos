import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
    selector: 'weather-component',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './weather.component.html',
    styleUrls: ['./weather.component.css']
})
export class WeatherComponent implements OnInit {
    city: string = 'Rochester'; // default city
    weather: any = null;
    weeklyForecast: any[] = [];
    loading: boolean = false;
    error: string = '';

    private apiKey: string = 'c35b014c68f24623b7620504251908'; // your WeatherAPI key

    ngOnInit() {
        this.fetchWeather(); // auto-fetch on load
    }

    async fetchWeather() {
        if (!this.city.trim()) {
            this.error = 'Please enter a city';
            return;
        }

        this.loading = true;
        this.error = '';
        this.weather = null;
        this.weeklyForecast = [];

        try {
            const res = await fetch(
                `https://api.weatherapi.com/v1/forecast.json?key=${this.apiKey}&q=${encodeURIComponent(this.city)}&days=7&aqi=no&alerts=no`
            );
            const data = await res.json();

            if (!data || !data.current || !data.forecast) {
                this.error = 'Weather data unavailable';
                this.loading = false;
                return;
            }

            // Current weather
            this.weather = {
                temperature: data.current.temp_f,
                feelslike: data.current.feelslike_f,
                windspeed: data.current.wind_mph,
                winddirection: data.current.wind_degree,
                humidity: data.current.humidity,
                condition: data.current.condition.text,
                icon: data.current.condition.icon,
                city: data.location.name,
                country: data.location.country,
                lastUpdated: data.current.last_updated
            };

            // Weekly forecast (next 7 days)
            this.weeklyForecast = data.forecast.forecastday.map((d: any) => ({
                date: d.date,
                maxtemp: d.day.maxtemp_f,
                mintemp: d.day.mintemp_f,
                avgtemp: d.day.avgtemp_f,
                condition: d.day.condition.text,
                icon: d.day.condition.icon,
                chanceOfRain: d.day.daily_chance_of_rain
            }));

            this.loading = false;
        } catch (err) {
            console.error(err);
            this.error = 'Failed to fetch weather';
            this.loading = false;
        }
    }
}