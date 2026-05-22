const userSchema = require("../model/userModel");
const {registerSchema}=require("./validaor")



module.exports.register= async(req,res)=>{
  
    const {email,password}=req.body;
    if(!email || !password){
        return res.status(400).json({msg:"Veuillez remplir tous les champs"})
    }
    try{
          const validation = registerSchema.parse(req.body);
    if(!validation){
        return res.status(400).json({msg:"Données d'entrée invalides"})
    }
    
        const newPost = await userSchema.create({
            email:validation.email,
            password:validation.password
        })
         return res.status(201).json(newPost)

    }catch(error){
        return res.status(500).json({msg:"Erreur lors de la création de l'utilisateur"})
        console.log(`Erreur lors de la création de l'utilisateur : ${error.message}`)
    }

}
module.exports.getAll= async (req,res)=>{
    try{
        const user= await userSchema.find()
        return res.status(200).json(user)
    }catch(error){
        return res.status(500).json({msg:"Erreur lors de la récupération des utilisateurs"})
        console.log(`Erreur lors de la récupération des utilisateurs : ${error.message}`)
    }
}