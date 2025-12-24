import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Produto } from '../../models/produto.model';

@Component({
  selector: 'app-cartao-produto',
  templateUrl: './cartao-produto.component.html',
  styleUrls: ['./cartao-produto.component.css']
})
export class CartaoProdutoComponent {

  @Input() produto: Produto | null = null;
  @Input() favorito = false;

  @Output() adicionar = new EventEmitter<Produto>();
  @Output() alternarFavorito = new EventEmitter<number>();

  precoEmReal(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  percentualDesconto(): number {
    if (!this.produto) return 0;
    if (this.produto.precoOriginal <= 0) return 0;
    const desconto = 1 - (this.produto.preco / this.produto.precoOriginal);
    return Math.max(0, Math.round(desconto * 100));
  }

  clicarAdicionar(): void {
    if (!this.produto) return;
    this.adicionar.emit(this.produto);
  }

  clicarFavorito(): void {
    if (!this.produto) return;
    this.alternarFavorito.emit(this.produto.id);
  }
}
