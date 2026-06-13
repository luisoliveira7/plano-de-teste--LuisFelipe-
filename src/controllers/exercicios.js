import Service from "../services/exercicios.js"

class Controller {
    Somar(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Somar(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }

    Subtrair(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Subtrair(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }

    Multiplicar(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Multiplicar(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }

    Dividir(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Dividir(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }

    Potencia(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Potencia(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }

    Raiz(req, res) {
        try {
            const { num1, num2 } = req.body
            const resultado = Service.Raiz(num1, num2)
            res.status(200).send({ resultado })
        } catch (erro) {
            res.status(400).send({ erro: erro.message })
        }
    }
}

export default new Controller()