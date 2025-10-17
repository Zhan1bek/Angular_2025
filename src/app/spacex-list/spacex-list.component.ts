import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpacexService, Launch } from '../spacex.service';
import { Subject, Observable, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, map, startWith, catchError, tap } from 'rxjs/operators';

@Component({
  selector: 'app-spacex-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spacex-list.component.html',
  styleUrls: ['./spacex-list.component.css']
})
export class SpacexListComponent implements OnDestroy {
  private search$ = new Subject<string>();

  results$!: Observable<Launch[]>;

  loading = false;
  errorMsg = '';

  constructor(private spacex: SpacexService) {
    this.results$ = this.search$.pipe(
      startWith(''),
      map(q => q.trim()),
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => { this.loading = true; this.errorMsg = ''; }),
      switchMap(term =>
        (term ? this.spacex.searchLaunches(term, 20) : this.spacex.getLatest(20)).pipe(
          catchError(() => {
            this.errorMsg = 'Failed to load launches';
            return of<Launch[]>([]);
          })
        )
      ),
      tap(() => this.loading = false)
    );
  }

  onSearch(value: string) {
    this.search$.next(value);
  }

  trackById(_: number, item: Launch) { return item.id; }

  ngOnDestroy(): void {
    this.search$.complete();
  }
}
