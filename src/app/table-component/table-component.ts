import { Component, OnInit, signal } from '@angular/core';
import { Pokemon } from '../pokemon';
import { PokeService } from '../poke-service';

@Component({
  selector: 'app-table-component',
  standalone: false,
  templateUrl: './table-component.html',
  styleUrl: './table-component.css',
})
export class TableComponent implements OnInit {
  pokemons = signal<Pokemon[]>([]);
  currentPage = signal<number>(0)
  pageSize = 20
  totalPokemons = 251

    get totalPages(): number {
    return Math.ceil(this.totalPokemons / this.pageSize);
  }

  constructor(private service: PokeService) {}



  ngOnInit(): void {
   this.loadPage()
  }

  loadPage() {
    const offset = this.currentPage() * this.pageSize;
    this.service.getPokemons(offset, this.pageSize).subscribe(data => {
      this.pokemons.set(data);
    });
  }

  next() {
    if (this.currentPage() < this.totalPages - 1) {
      this.currentPage.update(p => p + 1);
      this.loadPage();
    }
  }

  previous() {
    if (this.currentPage() > 0) {
      this.currentPage.update(p => p - 1);
      this.loadPage();
    }
  }



}
