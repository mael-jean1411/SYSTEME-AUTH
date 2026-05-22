const z = require("zod");

//1 - ON DEFINIT UN SCHEMA DE VALIDATION AVEC ZOD POUR LES DONNEES D'ENTREE DE LA ROUTE DE REGISTRATION
// la methode object de zod permet de definir un schema d'objet avec les champs et les types de donnees attendus
const registerSchema= z.object({
    email:z.string().email({message:"L'email doit être une adresse email valide"}),
    password:z.string().min(6,{message:"Le mot de passe doit contenir au moins 6 caractères"})
    
})


module.exports={registerSchema};