import { Alumno } from "./Alumno";
import { Profesor } from "./Profesor";
import { Persona } from "./Persona";


export class Formateador {
    public formatearAlumno(Alumno1: Alumno): string {
        return `Nombre: ${Alumno1.nombre}, Legajo: ${Alumno1.legajo}, Edad: ${Alumno1.edad}`;
    }

    public formatearProfesor(Profesor1: Profesor): string {
        return `Nombre: ${Profesor1.nombre}, Legajo: ${Profesor1.legajo}`;
    }

    public formatearPersona(Persona1: Persona): string {
        return `Nombre: ${Persona1.nombre}, Legajo: ${Persona1.legajo}, Tipo: ${Persona1.tipo}`;
    }
}