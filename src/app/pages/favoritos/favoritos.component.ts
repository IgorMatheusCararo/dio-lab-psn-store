import { Component, OnDestroy, OnInit } from '@angular/core';
import { combineLatest, Subscription } from 'rxjs';
import { Produto } from '../../models/produto.model';
import { FavoritosService } from '../../services/favoritos.service';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-favoritos',
  templateUrl: './favoritos.component.html',
  styleUrls: ['./favoritos.component.css']
})
export class FavoritosComponent implements OnInit, OnDestroy {

  produtos: Produto[] = [];
  private sub = new Subscription();

  constructor(
    private produtoService: ProdutoService,
    private favoritosService: FavoritosService
  ) { }

  ngOnInit(): void {
    const subDados = combineLatest([this.produtoService.listar(), this.favoritosService.favoritos$])
      .subscribe(([produtos, favoritos]) => {
        const setIds = new Set(favoritos);
        this.produtos = produtos.filter(p => setIds.has(p.id));
      });

    this.sub.add(subDados);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  remover(produtoId: number): void {
    this.favoritosService.alternar(produtoId);
  }

  precoEmReal(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }
}
