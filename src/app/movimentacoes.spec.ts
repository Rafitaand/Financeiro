import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { MovimentacoesService, Movimentacao } from './movimentacoes';

describe('MovimentacoesService', () => {
  let service: MovimentacoesService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpTestingController],
      providers: [MovimentacoesService]
    });
    service = TestBed.inject(MovimentacoesService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('deve listar movimentações', () => {
    const mock: Movimentacao[] = [{ tipo: 'receita', valor: 100, categoria: 'Salário', data: '2025-12-08' }];

    service.listar().subscribe(res => expect(res).toEqual(mock));

    const req = http.expectOne('http://localhost:3000/Escola');
    expect(req.request.method).toBe('GET');
    req.flush(mock);
  });

  it('deve criar movimentação', () => {
    const nova: Movimentacao = { tipo: 'despesa', valor: 50, categoria: 'Mercado', data: '2025-12-08' };

    service.criar(nova).subscribe(res => expect(res).toEqual(nova));

    const req = http.expectOne('http://localhost:3000/Escola');
    expect(req.request.method).toBe('POST');
    req.flush(nova);
  });

  it('deve excluir movimentação', () => {
    service.excluir('123').subscribe(res => expect(res).toBeUndefined());

    const req = http.expectOne('http://localhost:3000/Escola');
    expect(req.request.method).toBe('DELETE');
    req.flush({});
  });
});