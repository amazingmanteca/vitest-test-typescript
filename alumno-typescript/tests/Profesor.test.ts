import { describe, expect, test } from "vitest";
import { Profesor } from "../src/Profesor";

describe("Profesor", () => {
    test("un profesor debe tener un nombre y un legajo"), () => {
        var profesor = new Profesor("Dr. Juan", "12345");
        expect(profesor.nombre).toBe("Dr. Juan");
        expect(profesor.legajo).toBe("12345")
    }; 
});