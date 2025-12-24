import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CarrinhoService } from '../../services/carrinho.service';
import { FavoritosService } from '../../services/favoritos.service';
import { TemaService, Tema } from '../../services/tema.service';

@Component({
  selector: 'app-menu-bar',
  templateUrl: './menu-bar.component.html',
  styleUrls: ['./menu-bar.component.css']
})
export class MenuBarComponent implements OnInit, OnDestroy {

  quantidadeCarrinho = 0;
  quantidadeFavoritos = 0;
  tema: Tema = 'claro';

  private sub = new Subscription();

  constructor(
    private carrinhoService: CarrinhoService,
    private favoritosService: FavoritosService,
    private temaService: TemaService
  ) { }

  ngOnInit(): void {
    this.temaService.aplicarTemaAtual();

    const subCarrinho = this.carrinhoService.itens$.subscribe(() => {
      this.quantidadeCarrinho = this.carrinhoService.quantidadeTotal();
    });

    const subFavoritos = this.favoritosService.favoritos$.subscribe(() => {
      this.quantidadeFavoritos = this.favoritosService.quantidade();
    });

    const subTema = this.temaService.tema$.subscribe(tema => this.tema = tema);

    this.sub.add(subCarrinho);
    this.sub.add(subFavoritos);
    this.sub.add(subTema);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  alternarTema(): void {
    this.temaService.alternar();
  }
}
