const { Libro } = require("../db");

const updateLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      titulo,
      autor,
      anioPublicacion,
      editorial,
      comentarios,
      existencias,
      estado,
    } = req.body;

    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        message: "Libro no encontrado",
      });
    }

    await libro.update({
      titulo,
      autor,
      anioPublicacion,
      editorial,
      comentarios,
      existencias,
      estado,
    });

    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateExistenciasLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { existencias } = req.body;

    if (existencias === undefined || existencias < 0) {
      return res.status(400).json({
        message: "Las existencias deben ser un número válido",
      });
    }

    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        message: "Libro no encontrado",
      });
    }

    const nuevoEstado = existencias > 0;

    await libro.update({
      existencias,
      estado: nuevoEstado,
    });

    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const putEstadoLibro = async (req, res) => {
  try {
    const { id } = req.params;

    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        message: "Libro no encontrado",
      });
    }

    // Invertir el estado actual
    await libro.update({
      estado: !libro.estado,
    });

    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  updateLibro,
  updateExistenciasLibro,
  putEstadoLibro
};
