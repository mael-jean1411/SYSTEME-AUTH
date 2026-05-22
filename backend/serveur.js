const express = require ("express");
const app = express();
require("dotenv").config();
const routes=require("./routes/userRoute")
const ConnectDB = require("./config/DB");

//CONNECTION A LA BASE DE DONNEES
ConnectDB();

const PORT = process.env.PORT || 5001;




//MIDDLEWARES
app.use(express.json());
app.use(express.urlencoded({extended:false})); 




//Routes

app.use("/api" ,routes)




//LANCER LE SERVEUR 
app.listen(PORT,()=>{
    console.log(`LE SERVEUR ECOUTE AU PORT ${PORT}`);
    

})