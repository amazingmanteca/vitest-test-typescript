import { Persona } from "./Persona";
export class Alumno extends Persona {
  constructor(
    nombre: string,
    public edad: number
    legajo: string,
    
    
  ) {super(nombre, legajo)}
  

   
  esMayorDeEdad(): boolean {
    return this.edad >= 18;
  
  }
}
