import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FavoritosService {

  private chaveStorage = 'psn_clone_favoritos';
  private favoritosSubject = new BehaviorSubject<number[]>(this.lerStorage());
  favoritos$ = this.favoritosSubject.asObservable();

  estaFavorito(produtoId: number): boolean {
    return this.favoritosSubject.value.includes(produtoId);
  }

  alternar(produtoId: number): void {
    const favoritos = [...this.favoritosSubject.value];
    const indice = favoritos.indexOf(produtoId);

    if (indice >= 0) {
      favoritos.splice(indice, 1);
    } else {
      favoritos.push(produtoId);
    }

    this.atualizar(favoritos);
  }

  quantidade(): number {
    return this.favoritosSubject.value.length;
  }

  private atualizar(favoritos: number[]): void {
    this.favoritosSubject.next(favoritos);
    localStorage.setItem(this.chaveStorage, JSON.stringify(favoritos));
  }

  private lerStorage(): number[] {
    try {
      const raw = localStorage.getItem(this.chaveStorage);
      if (!raw) return [];
      const ids = JSON.parse(raw) as number[];
      if (!Array.isArray(ids)) return [];
      return ids.filter(v => Number.isFinite(v)) as number[];
    } catch {
      return [];
    }
  }
}
