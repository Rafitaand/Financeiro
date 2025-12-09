import { Component, inject, OnInit } from '@angular/core';
import { MovimentacoesService, Movimentacao } from '../movimentacoes';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-financa', 
  templateUrl: './financa.html', 
  styleUrls: ['./financa.css'], 
  imports: [FormsModule, CommonModule] 
})
export class Financa implements OnInit {
  private api = inject(MovimentacoesService);
  itens: Movimentacao[] = [];
  saldo = 0;
  idEdicao?: string; // ID da movimentação sendo editada

  novo: Movimentacao = {
    tipo: 'despesa', 
    valor: 0, 
    categoria: '', 
    data: new Date().toISOString().split('T')[0],
    descricao: '' 
  };

  ngOnInit() {
    this.carregar(); 
  }

  carregar() {
    this.api.listar().subscribe({
      next: (itens) => {
        this.itens = itens;
        // Calcula saldo: soma receitas (+), subtrai despesas (-)
        this.saldo = itens.reduce((acc, i) => acc + (i.tipo === 'receita' ? i.valor : -i.valor), 0);
      },
      error: (err) => {
        console.error('Erro ao carregar movimentações:', err);
        this.itens = [];
        this.saldo = 0;
      }
    });
  }

  salvar() {
    if (this.idEdicao) {
      // Atualizar movimentação existente
      this.api.atualizar(this.idEdicao, this.novo).subscribe({
        next: () => {
          this.limparFormulario();
          this.carregar();
        },
        error: (err) => {
          console.error('Erro ao atualizar movimentação:', err);
          alert('Erro ao atualizar movimentação. Verifique se o servidor está rodando.');
        }
      });
    } else {
      // Criar nova movimentação
      this.api.criar(this.novo).subscribe({
        next: () => {
          this.limparFormulario();
          this.carregar();
        },
        error: (err) => {
          console.error('Erro ao salvar movimentação:', err);
          alert('Erro ao salvar movimentação. Verifique se o servidor está rodando.');
        }
      });
    }
  }

  editar(item: Movimentacao) {
    // Preenche formulário com dados do item para edição
    this.idEdicao = item._id;
    this.novo = {
      tipo: item.tipo,
      valor: item.valor,
      categoria: item.categoria,
      data: item.data,
      descricao: item.descricao || ''
    };
  }

  excluir(id: string) {
    if (confirm('Deseja realmente excluir esta movimentação?')) {
      this.api.excluir(id).subscribe({
        next: () => this.carregar(),
        error: (err) => {
          console.error('Erro ao excluir movimentação:', err);
          alert('Erro ao excluir movimentação. Verifique se o servidor está rodando.');
        }
      });
    }
  }

  limparFormulario() {
    // Reseta formulário e modo de edição
    this.idEdicao = undefined;
    this.novo = {
      tipo: 'despesa',
      valor: 0,
      categoria: '',
      data: new Date().toISOString().split('T')[0],
      descricao: ''
    };
  }
}