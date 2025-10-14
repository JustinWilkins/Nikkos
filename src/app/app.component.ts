import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherComponent } from './weather/weather.component';
import { TarotReaderComponent } from './tarot-reader/tarot-reader.component';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [CommonModule, WeatherComponent, TarotReaderComponent],
    templateUrl: './app.html',
    styleUrls: ['./app.css']
})
export class App {
    currentApp: 'weather' | 'todo' | 'tarot' = 'weather';
}