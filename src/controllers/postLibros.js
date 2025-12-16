const { Libro } = require("../db");

const postLibro = async (req, res) => {
  try {
    const {
      titulo,
      autor,
      anioPublicacion,
      editorial,
      comentarios,
      existencias,
      estado,
    } = req.body;

    // Validación básica
    if (!titulo || !autor || !anioPublicacion || !editorial) {
      return res.status(400).json({
        message: "Faltan datos obligatorios",
      });
    }

    const nuevoLibro = await Libro.create({
      titulo,
      autor,
      anioPublicacion,
      editorial,
      comentarios,
      existencias,
      estado,
    });

    res.status(201).json(nuevoLibro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  postLibro
};