import { Persona } from "./Persona";
export class Alumno extends Persona {
  constructor(
    nombre: string,
    legajo: string,
    public edad: number,
    ) 
    
    {super(nombre, legajo, "Alumno");
      
      this.tipo = "Alumno"}
  
  esMayorDeEdad(): boolean {
    return this.edad >= 18;
  
  }
}
