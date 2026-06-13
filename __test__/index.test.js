import { describe, it, expect } from "@jest/globals";
import Service from "../src/services/exercicios.js";

describe("Testes para Função Somar", () => {
  it("Deve somar 5 e 3, retornar 8", () => {
    expect(Service.Somar(5, 3)).toBe(8);
  });

  it("Deve somar 0 e 0, retornar 0", () => {
    expect(Service.Somar(0, 0)).toBe(0);
  });

  it("Deve somar -5 e 3, retornar -2", () => {
    expect(Service.Somar(-5, 3)).toBe(-2);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Somar("abc", 3)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Somar(5, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Somar(undefined, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Somar(5, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Somar(null, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Somar(5, null)).toThrow();
  });
});

describe("Testes para função Subtrair", () => {
  it("Deve subtrair 10 e 4, retornar 6", () => {
    expect(Service.Subtrair(10, 4)).toBe(6);
  });

  it("Deve subtrair 5 e 5, retornar 0", () => {
    expect(Service.Subtrair(5, 5)).toBe(0);
  });

  it("Deve subtrair 3 e 10, retornar -7", () => {
    expect(Service.Subtrair(3, 10)).toBe(-7);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Subtrair("abc", 4)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Subtrair(10, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Subtrair(undefined, 4)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Subtrair(10, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Subtrair(null, 4)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Subtrair(10, null)).toThrow();
  });
});

describe("Testes para a função Multiplicar", () => {
  it("Deve multiplicar 4 e 3, retornar 12", () => {
    expect(Service.Multiplicar(4, 3)).toBe(12);
  });

  it("Deve multiplicar 0 e 5, retornar 0", () => {
    expect(Service.Multiplicar(0, 5)).toBe(0);
  });

  it("Deve multiplicar -2 e 3, retornar -6", () => {
    expect(Service.Multiplicar(-2, 3)).toBe(-6);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Multiplicar("abc", 3)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Multiplicar(4, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Multiplicar(undefined, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Multiplicar(4, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Multiplicar(null, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Multiplicar(4, null)).toThrow();
  });
});

describe("Testes para a função Dividir", () => {
  it("Deve dividir 10 e 2, retornar 5", () => {
    expect(Service.Dividir(10, 2)).toBe(5);
  });

  it("Deve dividir 9 e 3, retornar 3", () => {
    expect(Service.Dividir(9, 3)).toBe(3);
  });

  it("Deve dividir -10 e 2, retornar -5", () => {
    expect(Service.Dividir(-10, 2)).toBe(-5);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Dividir("abc", 2)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Dividir(10, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Dividir(undefined, 2)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Dividir(10, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Dividir(null, 2)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Dividir(10, null)).toThrow();
  });

  it("Deve lançar erro ao dividir por zero", () => {
    expect(() => Service.Dividir(10, 0)).toThrow();
  });
});

describe("Testes para a função Potência", () => {
  it("Deve calcular 2 elevado a 3, retornar 8", () => {
    expect(Service.Potencia(2, 3)).toBe(8);
  });

  it("Deve calcular 5 elevado a 0, retornar 1", () => {
    expect(Service.Potencia(5, 0)).toBe(1);
  });

  it("Deve calcular 2 elevado a -1, retornar 0.5", () => {
    expect(Service.Potencia(2, -1)).toBe(0.5);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Potencia("abc", 3)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Potencia(2, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Potencia(undefined, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Potencia(2, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Potencia(null, 3)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Potencia(2, null)).toThrow();
  });
});

describe("Testes para a função Raiz", () => {
  it("Deve calcular raiz cúbica de 8, retornar 2", () => {
    expect(Service.Raiz(8, 3)).toBe(2);
  });

  it("Deve calcular raiz quadrada de 9, retornar 3", () => {
    expect(Service.Raiz(9, 2)).toBe(3);
  });

  it("Deve calcular raiz quarta de 16, retornar 2", () => {
    expect(Service.Raiz(16, 4)).toBe(2);
  });

  it("Deve lançar erro se num1 não for um número (string)", () => {
    expect(() => Service.Raiz("abc", 2)).toThrow();
  });

  it("Deve lançar erro se num2 não for um número (string)", () => {
    expect(() => Service.Raiz(9, "abc")).toThrow();
  });

  it("Deve lançar erro se num1 for undefined", () => {
    expect(() => Service.Raiz(undefined, 2)).toThrow();
  });

  it("Deve lançar erro se num2 for undefined", () => {
    expect(() => Service.Raiz(9, undefined)).toThrow();
  });

  it("Deve lançar erro se num1 for null", () => {
    expect(() => Service.Raiz(null, 2)).toThrow();
  });

  it("Deve lançar erro se num2 for null", () => {
    expect(() => Service.Raiz(9, null)).toThrow();
  });

  it("Deve lançar erro ao calcular raiz de número negativo", () => {
    expect(() => Service.Raiz(-9, 2)).toThrow();
  });
});