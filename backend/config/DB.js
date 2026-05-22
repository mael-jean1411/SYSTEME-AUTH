const mongoose = require ("mongoose");


const ConnectDB = async ()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Connexion a la base de donnees reussie");

}catch(error){
        console.log(`Erreur de connexion a la base de donnees :${error.message}`)
        process.exit(1);
    }
}


module.exports=ConnectDB