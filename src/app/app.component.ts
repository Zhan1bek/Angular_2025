import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'about-us-app';
  mission = 'We build useful tools and share knowledge.';
  photoUrl = 'https://www.simplilearn.com/ice9/free_resources_article_thumb/java_backenddeveloperskills.jpg';
  likes = 0;

  addLike(): void {
    this.likes = this.likes + 1;
  }
}
