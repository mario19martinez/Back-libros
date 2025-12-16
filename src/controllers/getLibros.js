const { Libro } = require("../db");

const getAllLibros = async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.status(200).json(libros);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getLibroByIdOrTitulo = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo } = req.query;

    let libro = null;

    if (id) {
      libro = await Libro.findByPk(id);
    } else if (titulo) {
      libro = await Libro.findOne({
        where: { titulo },
      });
    }

    if (!libro) {
      return res.status(404).json({ message: "Libro no encontrado" });
    }

    res.status(200).json(libro);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  getAllLibros,
  getLibroByIdOrTitulo,
};