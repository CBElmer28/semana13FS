const jwt = require ("jsonwebtoken");
require("dotenv").config();

function signAcessToken(payLoad){
    return jwt.sign(payLoad, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES || "15m",
    });
}

function verifyToken(token) {
    return jwt.verify(token, process.env.JWT_SECRET);
}

module.export = {signAcessToken,verifyToken};