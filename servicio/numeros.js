import Numeros from '../model/numeros.js'

class ServicioNumeros {

    constructor(){
        this.numerosMemoria = new Numeros()
    }

    async obtenerNumeros(){
        let numeros = await this.numerosMemoria.obtenerNumeros()
        return numeros
    }

    obtenerPromedio = async() => {
        const numeros = await this.numerosMemoria.obtenerNumeros()
        const suma = numeros.map(n => n.numero).reduce((acc, numero) => acc + numero, 0)
        const promedio = suma / numeros.length
        return promedio
    }

    obtenerCantidad = async() => {
        const numeros = await this.numerosMemoria.obtenerNumeros()
        return numeros.length
    }

    async guardarNumero(numero){
        return await this.numerosMemoria.guardarNumero(numero)
    }

    obtenerMinMax = async () => {
        const numeros = await this.numerosMemoria.obtenerNumeros()
        if(numeros.length === 0){
            return {min: null, max: null}
        }else{
            const numerosOrdenados = [...numeros].sort((a,b) => a.numero - b.numero)
            const numeroMin = numerosOrdenados[0]
            const numeroMax = numerosOrdenados[numerosOrdenados.length - 1]

            return{numeroMin,numeroMax}
        }
    }
}

export default ServicioNumeros