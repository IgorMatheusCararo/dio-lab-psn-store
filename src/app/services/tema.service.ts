import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type Tema = 'claro' | 'escuro';

@Injectable({
  providedIn: 'root'
})
export class TemaService {

  private chaveStorage = 'psn_clone_tema';
  private temaSubject = new BehaviorSubject<Tema>(this.lerStorage());
  tema$ = this.temaSubject.asObservable();

  obterTema(): Tema {
    return this.temaSubject.value;
  }

  alternar(): void {
    const novoTema: Tema = this.obterTema() === 'claro' ? 'escuro' : 'claro';
    this.definir(novoTema);
  }

  definir(tema: Tema): void {
    this.temaSubject.next(tema);
    localStorage.setItem(this.chaveStorage, tema);
    this.aplicarNoBody(tema);
  }

  aplicarTemaAtual(): void {
    this.aplicarNoBody(this.obterTema());
  }

  private aplicarNoBody(tema: Tema): void {
    document.body.dataset['tema'] = tema;
  }

  private lerStorage(): Tema {
    const tema = localStorage.getItem(this.chaveStorage) as Tema | null;
    if (tema === 'escuro' || tema === 'claro') return tema;
    return 'claro';
  }
}
