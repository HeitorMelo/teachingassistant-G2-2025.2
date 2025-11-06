import { Injectable }    from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Aluno } from './aluno';

interface SalvarResposta {
  success: boolean;
}

@Injectable()
export class AlunoService {

  private headers = new HttpHeaders({'Content-Type': 'application/json'});
  private taURL = 'http://localhost:3000';

  constructor(private http: HttpClient) { }

  criar(aluno: Aluno): Promise<Aluno> {
    return this.http.post<SalvarResposta>(this.taURL + "/aluno", aluno, {headers: this.headers})
      .toPromise()
      .then(res => {
        // ⬇️ CORREÇÃO AQUI ⬇️
        // Adicione "res &&" para garantir que 'res' não é nulo/indefinido
        if (res && res.success) {return aluno;} else {return null;}
      })
      .catch(this.tratarErro);
  }

  atualizar(aluno: Aluno): Promise<Aluno> {
    return this.http.put<SalvarResposta>(this.taURL + "/aluno", aluno, {headers: this.headers})
         .toPromise()
         .then(res => {
            // ⬇️ CORREÇÃO AQUI ⬇️
            // Adicione "res &&" para garantir que 'res' não é nulo/indefinido
            if (res && res.success) {return aluno;} else {return null;}
         })
         .catch(this.tratarErro);
  }

  getAlunos(): Promise<Aluno[]> {
    return this.http.get<Aluno[]>(this.taURL + "/alunos")
             .toPromise()
             .then(res => {
                return res;
             })
             .catch(this.tratarErro);
  }

  private tratarErro(erro: any): Promise<any>{
    console.error('Acesso mal sucedido ao serviço de alunos',erro);
    return Promise.reject(erro.message || erro);
  }
}