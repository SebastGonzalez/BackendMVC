import ServicioNumeros from '../servicio/numeros.js'

class ControladorNumeros {

    constructor(){
        this.servicioNumeros = new ServicioNumeros()
    }

    obtenerNumeros = async (req, res) => {
        try{
            const numeros = await this.servicioNumeros.obtenerNumeros()
            res.json({numeros})
        }catch(error){
            console.log('Error al obtenerNumeros', error)
        }
    }

    obtenerPromedio = async (req,res) => {
        try{
            const promedio = await this.servicioNumeros.obtenerPromedio()
            res.json({promedio})
        }catch(error){
            console.log('Error al obtenerPromedio', error)
        }
    }

    obtenerMinMax = async (req,res) => {
        try{
            const minMax = await this.servicioNumeros.obtenerMinMax()
            res.json(minMax)
        }catch(error){
            console.log('Error al obtenerMinMax', error)
        }
    }

    obtenerCantidad = async (req, res) => {
        try{
            const cantidad = await this.servicioNumeros.obtenerCantidad()
            res.json({cantidad})
        }catch(error){
            console.log('Error al obtenerCantidad', error)
        }
    }

    guardarNumero = async (req,res) => {
        try{
            let numero = req.body
            let numeroGuardado = await this.servicioNumeros.guardarNumero(numero)
            res.json(numeroGuardado)
        }catch(error){
            console.log('Error al guardarNumero', error)
        }
    }

}

export default ControladorNumeros