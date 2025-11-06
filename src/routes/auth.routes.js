const express = require("express");
const bcrypt = require("bcrypt");
const pool = require("../utils/db");
const { signAccessToken } = require("../utils/tokens");
const router = express.Router();

// Registro
router.post("/register", async (req, res) => {
  const { nombre, email, password } = req.body; // Corregido la sintaxis para extraer correctamente los valores
  try {
    const hash = await bcrypt.hash(password, 10); // Corregido la declaración de 'hash'
    await pool.query(
      "INSERT INTO usuarios (nombre, email, password_hash) VALUES (?, ?, ?)", // Corregido la consulta SQL
      [nombre, email, hash] // Arreglo los valores para la consulta
    );
    res.json({ message: "Usuario registrado" }); // Corregido la respuesta JSON
  } catch (err) {
    res.status(500).json({ error: "Error al registrar usuario" }); // Corregido el formato de error
  }
});

// Login
router.post("/login", async (req, res) => { // Corregido 'sync' a 'async' y el signo de igual
  const { email, password } = req.body; // Corregido la sintaxis para extraer correctamente los valores
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios WHERE email = ?", [email]); // Corregido la consulta SQL
    if (rows.length === 0) {
      return res.status(400).json({ error: "Credenciales inválidas" }); // Corregido la condición y el formato de la respuesta
    }
    const user = rows[0]; // Corregido el acceso al primer registro
    const valid = await bcrypt.compare(password, user.password_hash); // Corregido la comparación de contraseñas
    if (!valid) {
      return res.status(400).json({ error: "Contraseña Incorrecta" }); // Corregido la lógica y el formato de la respuesta
    }
    const token = signAccessToken({ // Corregido la llamada a la función 'signAccessToken'
      id: user.id,
      email: user.email,
      role: user.role,
    });
    res.json({ token }); // Corregido la respuesta JSON con el token
  } catch (err) {
    res.status(500).json({ error: "Error al iniciar sesión" }); // Corregido el formato de error
  }
});

module.exports = router; // Corregido la exportación del router
