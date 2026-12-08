import jwt from "jsonwebtoken";
import Veterinario from "../models/Veterinario.js";

const crearTokenJWT = (id, rol) => {
    return jwt.sign({id, rol}, process.env.JWT_SECRET, {expiresIn: "1d"})

}

const verificarTokenJWT = async (req, res, next) => {
    try{
        const {authorization} = req.headers

        if(!authorization) return res.status(401).json({msg:"Acceso Denegado: token no proporcionado"})
            const token = authorization.split(" ")[1]
            const {id, rol} = jwt.verify(token, process.env.JWT_SECRET)
            if(rol === "veterinario"){
                const veterinarioBDD = await Veterinario.findById(id).select("-password").lean()
                if(!veterinarioBDD) return res.status(401).json({msg:"Usuario no encontrado"})
                    req.veterinarioHeader = veterinarioBDD
                next()
                }
            }catch(error){
        res.status(500).json({ msg: `❌ Error en el servidor - ${error}` })
    }
}

export {crearTokenJWT, verificarTokenJWT}

