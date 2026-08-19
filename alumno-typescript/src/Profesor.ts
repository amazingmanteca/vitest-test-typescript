export class Profesor {
  constructor(
    public nombre: string,
    public legajo: number
  ) {}
  profesorDeCatedra(): Profesor {   
    return new Profesor(this.nombre, this.legajo);
  }
}