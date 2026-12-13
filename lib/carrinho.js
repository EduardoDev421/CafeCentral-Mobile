import { useSyncExternalStore } from 'react';
import { PRODUTOS } from '../constants/cardapio';

let itens = []; // [{ id, qtd }]
let aviso = null; // { chave, produto, qtd }
const ouvintes = new Set();

const emitir = () => ouvintes.forEach((l) => l());
const assinar = (l) => {
  ouvintes.add(l);
  return () => ouvintes.delete(l);
};

export const adicionar = (id) => {
  const existe = itens.find((i) => i.id === id);
  itens = existe
    ? itens.map((i) => (i.id === id ? { ...i, qtd: i.qtd + 1 } : i))
    : [...itens, { id, qtd: 1 }];

  const produto = PRODUTOS.find((p) => p.id === id);
  const qtd = itens.find((i) => i.id === id).qtd;
  if (produto) aviso = { chave: Date.now(), produto, qtd };
  emitir();
};

export const alterarQtd = (id, delta) => {
  itens = itens
    .map((i) => (i.id === id ? { ...i, qtd: i.qtd + delta } : i))
    .filter((i) => i.qtd > 0);
  emitir();
};

export const remover = (id) => {
  itens = itens.filter((i) => i.id !== id);
  emitir();
};

export const limpar = () => {
  itens = [];
  emitir();
};

export const fecharAviso = () => {
  aviso = null;
  emitir();
};

export function useAviso() {
  return useSyncExternalStore(assinar, () => aviso, () => aviso);
}

export function useCarrinho() {
  const lista = useSyncExternalStore(assinar, () => itens, () => itens);
  const linhas = lista
    .map((i) => ({ ...i, produto: PRODUTOS.find((p) => p.id === i.id) }))
    .filter((l) => l.produto);
  const total = linhas.reduce((soma, l) => soma + l.produto.preco * l.qtd, 0);
  const quantidade = linhas.reduce((soma, l) => soma + l.qtd, 0);
  return { linhas, total, quantidade };
}