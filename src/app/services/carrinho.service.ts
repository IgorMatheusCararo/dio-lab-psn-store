import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Produto } from '../models/produto.model';

export interface ItemCarrinho {
  produto: Produto;
  quantidade: number;
}

@Injectable({
  providedIn: 'root'
})
export class CarrinhoService {

  private chaveStorage = 'psn_clone_carrinho';
  private itensSubject = new BehaviorSubject<ItemCarrinho[]>(this.lerStorage());
  itens$ = this.itensSubject.asObservable();

  obterItens(): ItemCarrinho[] {
    return this.itensSubject.value;
  }

  quantidadeTotal(): number {
    return this.obterItens().reduce((total, item) => total + item.quantidade, 0);
  }

  subtotal(): number {
    return this.obterItens().reduce((total, item) => total + item.quantidade * item.produto.preco, 0);
  }

  adicionar(produto: Produto): void {
    const itens = [...this.obterItens()];
    const indice = itens.findIndex(i => i.produto.id === produto.id);

    if (indice >= 0) {
      itens[indice] = { ...itens[indice], quantidade: itens[indice].quantidade + 1 };
    } else {
      itens.push({ produto, quantidade: 1 });
    }

    this.atualizar(itens);
  }

  remover(produtoId: number): void {
    const itens = this.obterItens().filter(i => i.produto.id !== produtoId);
    this.atualizar(itens);
  }

  alterarQuantidade(produtoId: number, quantidade: number): void {
    const itens = [...this.obterItens()];
    const indice = itens.findIndex(i => i.produto.id === produtoId);

    if (indice < 0) return;

    const quantidadeAjustada = Math.max(1, Math.floor(quantidade));
    itens[indice] = { ...itens[indice], quantidade: quantidadeAjustada };

    this.atualizar(itens);
  }

  limpar(): void {
    this.atualizar([]);
  }

  private atualizar(itens: ItemCarrinho[]): void {
    this.itensSubject.next(itens);
    localStorage.setItem(this.chaveStorage, JSON.stringify(itens));
  }

  private lerStorage(): ItemCarrinho[] {
    try {
      const raw = localStorage.getItem(this.chaveStorage);
      if (!raw) return [];
      const itens = JSON.parse(raw) as ItemCarrinho[];
      if (!Array.isArray(itens)) return [];
      return itens.filter(i => !!i?.produto?.id && !!i?.quantidade);
    } catch {
      return [];
    }
  }
}
