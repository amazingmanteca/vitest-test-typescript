import {Persona} from "./Persona";
export class Profesor extends Persona 
{
  constructor(
    nombre: string,
    legajo: string,
  ) {
    super(nombre, legajo, "Profesor"); 
    this.tipo = "Profesor"
  }
  
}
