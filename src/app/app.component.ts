import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import {CommonModule} from '@angular/common';
import {SpacexListComponent} from "./spacex-list/spacex-list.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, CommonModule, SpacexListComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'about-us-app';
  mission = 'We build useful tools and share knowledge.';
  photoUrl = 'https://www.simplilearn.com/ice9/free_resources_article_thumb/java_backenddeveloperskills.jpg';
  name = '';
  email = '';
  extraVisible = false;
  subscribedMessage = '';
  likes = 0;

  addLike(): void {
    this.likes = this.likes + 1;
  }

  isButtonDisabled(): boolean{
    return !this.email || !this.email.trim();
  }

  toggleExtra(): void {
    this.extraVisible = !this.extraVisible;
  }

  subscribe(): void {
    const e = this.email ? this.email.trim() : '';
    if (e) {
      this.subscribedMessage = `Thanks, ${e}, we’ll be in touch!`;
    } else {
      this.subscribedMessage = 'Please enter a valid email';
    }
  }
}
