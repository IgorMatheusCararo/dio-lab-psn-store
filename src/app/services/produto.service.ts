import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, shareReplay } from 'rxjs';
import { Produto } from '../models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {

  private produtos$: Observable<Produto>;

  constructor(private http: HttpClient) {
    this.produtos$ = this.http.get<Produto[]>('assets/produtos.json').pipe(shareReplay(1));
  }

  listar(): Observable<Produto[]> {
    return this.produtos$;
  }
}
