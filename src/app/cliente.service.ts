import { Injectable } from '@angular/core';
import { Cliente } from './cadastro/cliente';


@Injectable({
  providedIn: 'root'
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES";

  constructor() { }

  salvar(cliente: Cliente) {
    const storage = this.obterLocalStorageDoBrowser();
    storage.push(cliente);

    localStorage.setItem(ClienteService.REPO_CLIENTES, 
      JSON.stringify(storage));
  }

  listarClientes(nome_filtro: string) : Cliente[] {
    const clientes = this.obterLocalStorageDoBrowser();

    if (!nome_filtro) {
      return clientes;
    }

    return clientes.filter(cliente => cliente.nome?.indexOf(nome_filtro) !== -1);
  }

  buscarClientePorId(id: string) : Cliente | undefined {
    const listaDeClientes = this.obterLocalStorageDoBrowser();
    return listaDeClientes.find(Cliente => Cliente.id === id);
  }

  atualizar(cliente: Cliente) {
    const storage = this.obterLocalStorageDoBrowser();
    storage.forEach(c => {
      if (c.id === cliente.id) {
        Object.assign(c, cliente);
        localStorage.setItem(ClienteService.REPO_CLIENTES,
        JSON.stringify(storage));
      }
    })
  }

  deletar(cliente: Cliente) {
    const storage = this.obterLocalStorageDoBrowser();

    const listaAtualizada = storage.filter(c => c.id !== cliente.id);

    localStorage.setItem(ClienteService.REPO_CLIENTES,
        JSON.stringify(listaAtualizada));
  }

  private obterLocalStorageDoBrowser() : Cliente[] {
    const repositorio_de_clientes = localStorage.getItem(
      ClienteService.REPO_CLIENTES);

      if (repositorio_de_clientes) {
        const clientes: Cliente[] = JSON.parse(repositorio_de_clientes);
        return clientes;
      }

      const clientes: Cliente[] = [];
      localStorage.setItem(ClienteService.REPO_CLIENTES,
        JSON.stringify(clientes));
      return clientes;
  }
}
