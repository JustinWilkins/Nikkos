import { Component } from '@angular/core';
import { NgFor } from '@angular/common';

// Define Tarot card interface
interface TarotCard {
  name: string;
  image: string;
  arcana: 'Major' | 'Minor';
  suit?: 'Wands' | 'Cups' | 'Swords' | 'Pentacles';
}

@Component({
  selector: 'tarot-reader',
  standalone: true,
  imports: [NgFor], // needed for *ngFor
  templateUrl: './tarot-reader.component.html',
  styleUrls: ['./tarot-reader.component.css']
})

export class TarotReaderComponent {
  cards: TarotCard[] = [
    { name: 'The Fool', image: '/tarot/the-fool.png', arcana: 'Major' },
    { name: 'The Magician', image: '/tarot/the-magician.png', arcana: 'Major' },
    { name: 'The High Priestess', image: '/tarot/the-high-priestess.png', arcana: 'Major' },
    { name: 'The Empress', image: '/tarot/the-empress.png', arcana: 'Major' },
    { name: 'The Emperor', image: '/tarot/the-emperor.png', arcana: 'Major' },
    { name: 'The Hierophant', image: '/tarot/the-hierophant.png', arcana: 'Major' },
    { name: 'The Lovers', image: '/tarot/the-lovers.png', arcana: 'Major' },
    { name: 'The Chariot', image: '/tarot/the-chariot.png', arcana: 'Major' },

    { name: 'Strength', image: '/tarot/strength.png', arcana: 'Major' },
    { name: 'The Hermit', image: '/tarot/the-hermit.png', arcana: 'Major' },
    { name: 'Wheel of Fortune', image: '/tarot/wheel-of-fortune.png', arcana: 'Major' },
    { name: 'Justice', image: '/tarot/justice.png', arcana: 'Major' },
    { name: 'The Hanged Man', image: '/tarot/the-hanged-man.png', arcana: 'Major' },
    { name: 'Death', image: '/tarot/death.png', arcana: 'Major' },
    { name: 'Temperance', image: '/tarot/temperance.png', arcana: 'Major' },
    { name: 'The Devil', image: '/tarot/the-devil.png', arcana: 'Major' },
    { name: 'The Tower', image: '/tarot/the-tower.png', arcana: 'Major' },
    { name: 'The Star', image: '/tarot/the-star.png', arcana: 'Major' },
    { name: 'The Moon', image: '/tarot/the-moon.png', arcana: 'Major' },
    { name: 'The Sun', image: '/tarot/the-sun.png', arcana: 'Major' },
    { name: 'Judgement', image: '/tarot/judgement.png', arcana: 'Major' },
    { name: 'The World', image: '/tarot/the-world.png', arcana: 'Major' },

    // Minor Arcana
    // Wands
    { name: 'Ace of Wands', image: '/tarot/ace-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Two of Wands', image: '/tarot/two-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Three of Wands', image: '/tarot/three-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Four of Wands', image: '/tarot/four-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Five of Wands', image: '/tarot/five-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Six of Wands', image: '/tarot/six-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Seven of Wands', image: '/tarot/seven-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Eight of Wands', image: '/tarot/eight-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Nine of Wands', image: '/tarot/nine-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Ten of Wands', image: '/tarot/ten-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Page of Wands', image: '/tarot/page-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Knight of Wands', image: '/tarot/knight-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'Queen of Wands', image: '/tarot/queen-of-wands.png', arcana: 'Minor', suit: 'Wands' },
    { name: 'King of Wands', image: '/tarot/king-of-wands.png', arcana: 'Minor', suit: 'Wands' },

    // Cups
    { name: 'Ace of Cups', image: '/tarot/ace-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Two of Cups', image: '/tarot/two-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Three of Cups', image: '/tarot/three-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Four of Cups', image: '/tarot/four-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Five of Cups', image: '/tarot/five-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Six of Cups', image: '/tarot/six-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Seven of Cups', image: '/tarot/seven-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Eight of Cups', image: '/tarot/eight-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Nine of Cups', image: '/tarot/nine-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Ten of Cups', image: '/tarot/ten-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Page of Cups', image: '/tarot/page-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Knight of Cups', image: '/tarot/knight-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'Queen of Cups', image: '/tarot/queen-of-cups.png', arcana: 'Minor', suit: 'Cups' },
    { name: 'King of Cups', image: '/tarot/king-of-cups.png', arcana: 'Minor', suit: 'Cups' },

    // Swords
    { name: 'Ace of Swords', image: '/tarot/ace-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Two of Swords', image: '/tarot/two-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Three of Swords', image: '/tarot/three-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Four of Swords', image: '/tarot/four-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Five of Swords', image: '/tarot/five-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Six of Swords', image: '/tarot/six-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Seven of Swords', image: '/tarot/seven-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Eight of Swords', image: '/tarot/eight-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Nine of Swords', image: '/tarot/nine-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Ten of Swords', image: '/tarot/ten-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Page of Swords', image: '/tarot/page-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Knight of Swords', image: '/tarot/knight-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'Queen of Swords', image: '/tarot/queen-of-swords.png', arcana: 'Minor', suit: 'Swords' },
    { name: 'King of Swords', image: '/tarot/king-of-swords.png', arcana: 'Minor', suit: 'Swords' },

    // Pentacles
    { name: 'Ace of Pentacles', image: '/tarot/ace-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Two of Pentacles', image: '/tarot/two-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Three of Pentacles', image: '/tarot/three-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Four of Pentacles', image: '/tarot/four-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Five of Pentacles', image: '/tarot/five-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Six of Pentacles', image: '/tarot/six-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Seven of Pentacles', image: '/tarot/seven-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Eight of Pentacles', image: '/tarot/eight-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Nine of Pentacles', image: '/tarot/nine-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Ten of Pentacles', image: '/tarot/ten-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Page of Pentacles', image: '/tarot/page-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Knight of Pentacles', image: '/tarot/knight-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'Queen of Pentacles', image: '/tarot/queen-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
    { name: 'King of Pentacles', image: '/tarot/king-of-pentacles.png', arcana: 'Minor', suit: 'Pentacles' },
  ];

  drawnCards: TarotCard[] = []; // start empty so nothing shows initially

  constructor() {
    this.drawCards();
  }

  drawCards(): void {
    this.drawnCards = [];
    const available = [...this.cards];
    for (let i = 0; i < 3; i++) {
      const index = Math.floor(Math.random() * available.length);
      this.drawnCards.push(available.splice(index, 1)[0]);
    }
  }
}