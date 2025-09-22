import { v4 as uuid } from 'uuid'

export class Cliente {
    id?: string;
    nome?: string;
    cpf?: string;
    email?: string;
    data_de_nascimento?: string;
    estaDeletando?: boolean = false;

    static newCliente() {
        const cliente = new Cliente();
        // gera o id automaticamente como se tivesse em uma bd
        cliente.id = uuid(); 
        return cliente;
    }
}