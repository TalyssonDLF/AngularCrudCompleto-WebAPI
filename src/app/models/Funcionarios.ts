export interface Funcionario{
  id?: number,
  nome: string,
  sobrenome: string,
  departamento: number,
  ativo: boolean,
  turno: number,
  dataDeCriacao?:string,
  dataDeAlteracao?: string,
}
