import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable,forkJoin } from 'rxjs';
import { mergeMap,map } from 'rxjs/operators';
import { Pokemon } from './pokemon';

@Injectable({
  providedIn: 'root',
})
export class PokeService {
  apiUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  getPokemons(offset: number = 0, limit: number = 17): Observable<Pokemon[]> {
    return this.http.get<any>(`${this.apiUrl}?offset=${offset}&limit=${limit}`).pipe(

      map(res => res.results),

      mergeMap((list: any[]) => {
        const detailRequests = list.map(p => this.http.get<Pokemon>(p.url));
        return forkJoin(detailRequests);
      }),

      map(pokemons => pokemons.sort((a, b) => a.id - b.id))
    );
  }


}
