import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'
import { MatInputModule } from '@angular/material/input'
import { MatCardModule } from '@angular/material/card'
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatIconModule } from '@angular/material/icon'
import { FormsModule } from '@angular/forms'
import { MatTableModule } from '@angular/material/table'
import { MatButton } from "@angular/material/button";
import { MatButtonModule } from "@angular/material/button"
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar'

@Component({
  selector: 'app-consulta',
  imports: [
    MatInputModule,
    MatCardModule,
    FlexLayoutModule,
    MatIconModule,
    FormsModule,
    MatTableModule,
    MatButton,
    MatButtonModule,
    CommonModule
],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss'
})
export class ConsultaComponent {

    nomeParaFiltrar: string = '';
    listaClientes : Cliente[] = [];
    colunasTable : string[] = ["id", "nome", "cpf", "dataNascimento", "email", "acoes"];
    estaDeletando: boolean = false;
    snack: MatSnackBar = inject(MatSnackBar);

    constructor(private service: ClienteService,
      private router: Router
    ) {

    }

    /* SERVE PARA INICIALIZAR DIRETO NO MOMENTO DA REQUISIÇÃO
    AO ACESSAR A CONSULTA A TABELA JÁ PRECISA VIR POPULADA COM O SREGISTROS */
    ngOnInit() {
      console.log('passando pelo OnInit');
      this.listaClientes = this.service.listarClientes('');
    }

    filtrarPorNome() {
      this.listaClientes = this.service.listarClientes(this.nomeParaFiltrar);
    }

    prepararEdicao(id: string) {
      this.router.navigate(['/cadastro'], { queryParams: { "id": id } } )
    }

    prepararParaDeletar(cliente: Cliente) {
      cliente.estaDeletando = true;
    }

    deletar(cliente: Cliente) {
      this.service.deletar(cliente);
      this.listaClientes = this.service.listarClientes('');
      this.estaDeletando = false;
      this.snack.open('Item deletado com sucesso!', 'ok');
    }
}
