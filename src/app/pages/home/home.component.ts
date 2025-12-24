import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription, combineLatest } from 'rxjs';
import { Produto } from '../../models/produto.model';
import { CarrinhoService } from '../../services/carrinho.service';
import { FavoritosService } from '../../services/favoritos.service';
import { ProdutoService } from '../../services/produto.service';

type Ordenacao = 'relevancia' | 'menorPreco' | 'maiorPreco' | 'alfabetica';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit, OnDestroy {

  produtos: Produto[] = [];
  produtosVisiveis: Produto[] = [];
  idsFavoritos = new Set<number>();

  termoBusca = '';
  categoriaSelecionada = 'todas';
  ordenacao: Ordenacao = 'relevancia';
  apenasDestaques = false;

  categorias: string[] = [];

  private sub = new Subscription();

  constructor(
    private produtoService: ProdutoService,
    private carrinhoService: CarrinhoService,
    private favoritosService: FavoritosService
  ) { }

  ngOnInit(): void {
    const subDados = combineLatest([this.produtoService.listar(), this.favoritosService.favoritos$])
      .subscribe(([produtos, favoritos]) => {
        this.produtos = produtos;
        this.idsFavoritos = new Set(favoritos);
        this.categorias = this.obterCategorias(produtos);
        this.recalcular();
      });

    this.sub.add(subDados);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  alterarBusca(valor: string): void {
    this.termoBusca = valor;
    this.recalcular();
  }

  alterarCategoria(valor: string): void {
    this.categoriaSelecionada = valor;
    this.recalcular();
  }

  alterarOrdenacao(valor: Ordenacao): void {
    this.ordenacao = valor;
    this.recalcular();
  }

  alternarDestaques(): void {
    this.apenasDestaques = !this.apenasDestaques;
    this.recalcular();
  }

  adicionarAoCarrinho(produto: Produto): void {
    this.carrinhoService.adicionar(produto);
  }

  alternarFavorito(id: number): void {
    this.favoritosService.alternar(id);
  }

  eFavorito(id: number): boolean {
    return this.idsFavoritos.has(id);
  }

  limparFiltros(): void {
    this.termoBusca = '';
    this.categoriaSelecionada = 'todas';
    this.ordenacao = 'relevancia';
    this.apenasDestaques = false;
    this.recalcular();
  }

  private recalcular(): void {
    const termo = this.termoBusca.trim().toLowerCase();

    let lista = [...this.produtos];

    if (this.apenasDestaques) {
      lista = lista.filter(p => p.destaque);
    }

    if (this.categoriaSelecionada !== 'todas') {
      lista = lista.filter(p => p.categoria === this.categoriaSelecionada);
    }

    if (termo) {
      lista = lista.filter(p =>
        p.titulo.toLowerCase().includes(termo) ||
        p.descricao.toLowerCase().includes(termo) ||
        p.plataforma.toLowerCase().includes(termo) ||
        p.categoria.toLowerCase().includes(termo)
      );
    }

    lista = this.ordenar(lista);

    this.produtosVisiveis = lista;
  }

  private ordenar(lista: Produto[]): Produto[] {
    if (this.ordenacao === 'menorPreco') {
      return lista.sort((a, b) => a.preco - b.preco);
    }

    if (this.ordenacao === 'maiorPreco') {
      return lista.sort((a, b) => b.preco - a.preco);
    }

    if (this.ordenacao === 'alfabetica') {
      return lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'pt-BR'));
    }

    return lista.sort((a, b) => Number(b.destaque) - Number(a.destaque));
  }

  private obterCategorias(produtos: Produto[]): string[] {
    const categorias = Array.from(new Set(produtos.map(p => p.categoria)));
    return categorias.sort((a, b) => a.localeCompare(b, 'pt-BR'));
  }
}
