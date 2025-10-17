import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs/operators';
import { Observable } from 'rxjs';

export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  success: boolean | null;
}

@Injectable({ providedIn: 'root' })
export class SpacexService {
  private http = inject(HttpClient);
  private API = 'https://api.spacexdata.com/v4';

  getLatest(limit = 20): Observable<Launch[]> {
    return this.http.get<Launch[]>(`${this.API}/launches`).pipe(
      map(arr =>
        [...arr]
          .sort((a, b) => +new Date(b.date_utc) - +new Date(a.date_utc))
          .slice(0, limit)
      )
    );
  }

  searchLaunches(term: string, limit = 20): Observable<Launch[]> {
    const body = {
      query: term
        ? { name: { $regex: term, $options: 'i' } }
        : {},
      options: {
        limit,
        sort: { date_utc: 'desc' }
      }
    };
    return this.http.post<{ docs: Launch[] }>(`${this.API}/launches/query`, body)
      .pipe(map(res => res.docs));
  }

  getLaunches(): Observable<Launch[]> {
    return this.http.get<Launch[]>(`${this.API}/launches`);
  }
}
