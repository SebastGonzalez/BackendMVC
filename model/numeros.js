class Numeros{

    constructor(){
        this.numeros = [
            
        ]
    }

obtenerNumeros = async () => {
    try{
        return this.numeros
    }catch(error){
        console.log('error en obtenerNumeros', error)
        return []
    }
}

guardarNumero = async numero => {
    try{
        const numeroNuevo = { ...numero}
        this.numeros.push(numeroNuevo)
        return numeroNuevo

    }catch(error){
        console.log('Error al guardarNumero:' , error)
        let numero = {}
        return numero
    }

}

}

export default Numeros