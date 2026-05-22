const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const userSchema = require("../model/userModel");
const jwt_SECRET = process.env.JWT_SECRET;

module.exports.login = async (req, res) => {
  const { email, password } = req.body;

  //1- JE SIMULE LA RECHERCHE DE L'UTILISATEUR DANS LA BASE DE DONNEES
  try {
    const user = await userSchema.findOne({ email: req.body.email });
    if (!user) {
      return res.status(400).json({ message: "identifiant non trouve !" });
    }

    // 2 PAYLOAD CE SONT LES DONNES QUI SONT ENVOYEES DANS LE TOKEN POUR IDENTIFIER L'UTILISATEUR
    const payload = {
      id: user._id,
      email: user.email
    };
    //3 ONT COMPARE LE MOT DE PASSE ENVOYE AVEC CELUI DE LA BASE DE DONNEES
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Mot de passe incorrect !" });
    }
    //4 ON GENERE LE TOKEN AVEC LA FONCTION SIGN DE JWT EN LUI PASSANT LE PAYLOAD, LA CLE SECRETE ET LA
    const token = jwt.sign(payload, jwt_SECRET, { expiresIn: "1h" });
    return res.status(200).json({token:token});

  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la connexion" });
    console.log(`Erreur lors de la connexion : ${error.message}`);
  }
};
