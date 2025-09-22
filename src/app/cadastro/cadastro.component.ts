import { Component, OnInit, inject } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'
import { MatCardModule } from '@angular/material/card'
import { FormsModule } from '@angular/forms'
import { MatFormFieldModule } from '@angular/material/form-field'
import { MatInputModule } from '@angular/material/input'
import { MatIconModule } from '@angular/material/icon'
import { MatButtonModule } from '@angular/material/button'
import { Cliente } from './cliente';
import { ClienteService } from '../cliente.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask'
import { MatSnackBar } from '@angular/material/snack-bar'
import { BrasilapiService } from '../brasilapi.service'
import { Estado, Municipio } from '../brasilapi.models'
import { MatSelectChange, MatSelectModule } from '@angular/material/select'
import { CommonModule } from "@angular/common";

@Component({
  selector: 'app-cadastro',
  imports: [
    FlexLayoutModule,
    MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    NgxMaskDirective,
    MatSelectModule,
    CommonModule
], providers: [
  provideNgxMask()
],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent {
  cliente: Cliente = Cliente.newCliente();
  atualizando: boolean = false;
  snack: MatSnackBar = inject(MatSnackBar);

  estadosDoBrasil: Estado[] = [];
  municipiosDeCadaEstado: Municipio[] = [];


  constructor(private service: ClienteService,
    private brasilApiService: BrasilapiService,
    private route: ActivatedRoute,
    private routerUpdate: Router
  ) {

  }

  ngOnInit() {
    this.route.queryParamMap.subscribe( (query: any) => { 
      const params = query['params'];
      const id = params['id'];

      if (id) {
        let clienteEncontrado = this.service.buscarClientePorId(id);

        if (clienteEncontrado) {
          this.atualizando = true;
          this.cliente = this.service.buscarClientePorId(id) || Cliente.newCliente();
        }        
      }
    })

    this.carregarUFs();
  }

  carregarUFs() {

    this.brasilApiService.listarUFs().subscribe({
      next: listaDeEstados => this.estadosDoBrasil = listaDeEstados,
      error: erro => console.log('ocorreu um erro: ', erro)
    })
  }

  carregarMunicipios(event: MatSelectChange) {
    const ufSelecionada = event.value;

    this.brasilApiService.listarMunicipio(ufSelecionada).subscribe({
      next: listaDeMunicipiosPorUF => this.municipiosDeCadaEstado = listaDeMunicipiosPorUF,
      error: erro => console.log('ocorreu um erro ', erro)
    })
  }

  salvarCliente() {
    if (!this.atualizando) {
      this.service.salvar(this.cliente);
      this.cliente = Cliente.newCliente();
      this.exibirMensagemDeExclusaoSnackBar("Salvo com sucesso!");
    } else {
      this.service.atualizar(this.cliente);
      this.routerUpdate.navigate(['/consulta']);
      this.exibirMensagemDeExclusaoSnackBar("Atualizado com sucesso!");
    }
  }

  exibirMensagemDeExclusaoSnackBar(mensagem: string) {
    this.snack.open(mensagem, "OK");
  }
}
