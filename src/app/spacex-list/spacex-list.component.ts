import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpacexService } from '../spacex.service';

@Component({
  selector: 'app-spacex-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spacex-list.component.html',
  styleUrls: ['./spacex-list.component.css']
})
export class SpacexListComponent {
  launches: any[] = [];
  loaded = false;

  constructor(private spacexService: SpacexService) {}

  loadData(): void {
    this.spacexService.getLaunches().subscribe((data) => {
      this.launches = data.slice(0, 10);
      this.loaded = true;
    });
  }
}
