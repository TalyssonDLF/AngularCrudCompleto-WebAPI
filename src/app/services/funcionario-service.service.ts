import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Funcionario } from '../models/Funcionarios';
import { Response } from '../models/Response';

@Injectable({
  providedIn: 'root'
})
export class FuncionarioService {

  private apiUrl = `${environment.apiUrl}Funcionario/`

  constructor(private http: HttpClient) { }


  GetFuncionarios() : Observable<Response<Funcionario[]>> {
      return this.http.get<Response<Funcionario[]>>(`${this.apiUrl}GetFuncionarios`);
  }

  GetFuncionario(id: number) : Observable<Response<Funcionario>> {
    return this.http.get<Response<Funcionario>>(`${this.apiUrl}GetFuncionarioBy/${id}`);
  }

  CreateFuncionario(funcionario: Funcionario) : Observable<Response<Funcionario[]>> {
    return this.http.post<Response<Funcionario[]>>(`${this.apiUrl}CreateFuncionario`, funcionario);
  }

  EditFuncionario(funcionario : Funcionario) : Observable<Response<Funcionario[]>> {
      return this.http.put<Response<Funcionario[]>>(`${this.apiUrl}`, funcionario);
  }

  InativaFuncionario(id: number) : Observable<Response<Funcionario[]>>{
      return this.http.put<Response<Funcionario[]>>(`${this.apiUrl}InativaFuncionario/${id}`, id);
  }

  ExcluirFuncionario(id: number) : Observable<Response<Funcionario[]>>{
    return this.http.delete<Response<Funcionario[]>>(`${this.apiUrl}?id=${id}`)
  }
}
