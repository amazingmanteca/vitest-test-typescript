import { describe, expect, test } from "vitest";
import { Materia } from "../src/Materia";

describe("Materia", () => {

    test("una materia debe tener un nombre y un legajo"), () => {
        const materia = new Materia("Algebra", 3, "Arquitectura");
        expect(materia.nombre).toBe("Algebra");
        expect(materia.anio).toBe(3);
        expect(materia.carrera).toBe("Arquitectura");
    }; 
});