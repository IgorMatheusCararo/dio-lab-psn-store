import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { CarrinhoService } from '../../services/carrinho.service';
import { FavoritosService } from '../../services/favoritos.service';
import { Produto } from '../../models/produto.model';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produto-detalhe',
  templateUrl: './produto-detalhe.component.html',
  styleUrls: ['./produto-detalhe.component.css']
})
export class ProdutoDetalheComponent implements OnInit, OnDestroy {

  produto: Produto | null = null;
  carregando = true;
  private sub = new Subscription();

  constructor(
    private rota: ActivatedRoute,
    private produtoService: ProdutoService,
    private carrinhoService: CarrinhoService,
    private favoritosService: FavoritosService
  ) { }

  ngOnInit(): void {
    const subRota = this.rota.paramMap.subscribe(params => {
      const idParam = params.get('id');
      const id = idParam ? Number(idParam) : NaN;

      this.carregando = true;
      const subProdutos = this.produtoService.listar().subscribe(produtos => {
        this.produto = produtos.find(p => p.id === id) ?? null;
        this.carregando = false;
      });

      this.sub.add(subProdutos);
    });

    this.sub.add(subRota);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  adicionarAoCarrinho(): void {
    if (!this.produto) return;
    this.carrinhoService.adicionar(this.produto);
  }

  alternarFavorito(): void {
    if (!this.produto) return;
    this.favoritosService.alternar(this.produto.id);
  }

  estaFavorito(): boolean {
    if (!this.produto) return false;
    return this.favoritosService.estaFavorito(this.produto.id);
  }

  precoEmReal(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  percentualDesconto(): number {
    if (!this.produto) return 0;
    if (this.produto.precoOriginal <= 0) return 0;
    const desconto = 1 - (this.produto.preco / this.produto.precoOriginal);
    return Math.max(0, Math.round(desconto * 100));
  }
}
