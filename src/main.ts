import { bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app'; // path must point to your App class

bootstrapApplication(App)
  .catch(err => console.error(err));