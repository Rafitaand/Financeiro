import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Movimentacao {
  _id?: string; 
  tipo: 'receita' | 'despesa'; 
  valor: number; 
  categoria: string; 
  data: string; 
  descricao?: string; 
}

@Injectable({ providedIn: 'root' })
export class MovimentacoesService {
  private base = 'http://localhost:3000/movimentacoes';

  constructor(private http: HttpClient) {}

  listar(): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>(this.base);
  }

  criar(item: Movimentacao): Observable<Movimentacao> {
    return this.http.post<Movimentacao>(this.base, item);
  }

  atualizar(id: string, item: Movimentacao): Observable<Movimentacao> {
    return this.http.put<Movimentacao>(`${this.base}/${id}`, item);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}