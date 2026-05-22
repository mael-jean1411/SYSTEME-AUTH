const express = require ("express"); 
const { register, getAll } = require("../controllers/auth.controllers");
const { login } = require("../controllers/login");
const router = express.Router(); 

router.post("/register",register)

router.post("/login",login)

router.get("/profile",getAll)














module.exports = router; 