import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CarrinhoService, ItemCarrinho } from '../../services/carrinho.service';

@Component({
  selector: 'app-carrinho',
  templateUrl: './carrinho.component.html',
  styleUrls: ['./carrinho.component.css']
})
export class CarrinhoComponent implements OnInit, OnDestroy {

  itens: ItemCarrinho[] = [];
  private sub = new Subscription();

  constructor(private carrinhoService: CarrinhoService) { }

  ngOnInit(): void {
    const subItens = this.carrinhoService.itens$.subscribe(itens => this.itens = itens);
    this.sub.add(subItens);
  }

  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  remover(produtoId: number): void {
    this.carrinhoService.remover(produtoId);
  }

  alterarQuantidade(produtoId: number, valor: string): void {
    const quantidade = Number(valor);
    if (!Number.isFinite(quantidade)) return;
    this.carrinhoService.alterarQuantidade(produtoId, quantidade);
  }

  limpar(): void {
    this.carrinhoService.limpar();
  }

  subtotal(): number {
    return this.carrinhoService.subtotal();
  }

  precoEmReal(valor: number): string {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
  }

  totalItens(): number {
    return this.carrinhoService.quantidadeTotal();
  }
}
