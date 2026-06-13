function validarNumero(valor, nome) {
    if (valor === null || valor === undefined || typeof valor !== 'number' || isNaN(valor)) {
        throw new Error(`O valor ${nome} deve ser um número válido`)
    }
}

class Service {
    Somar(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')
        return num1 + num2;
    }

    Subtrair(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')
        return num1 - num2;
    }

    Multiplicar(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')
        return num1 * num2;
    }

    Dividir(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')

        if (num2 === 0) {
            throw new Error('Não é possível dividir por zero')
        }

        return num1 / num2;
    }

    Potencia(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')
        return Math.pow(num1, num2);
    }

    Raiz(num1, num2) {
        validarNumero(num1, 'num1')
        validarNumero(num2, 'num2')

        if (num1 < 0) {
            throw new Error('Não é possível calcular raiz de número negativo')
        }

        return Math.pow(num1, 1 / num2);
    }
}

export default new Service()