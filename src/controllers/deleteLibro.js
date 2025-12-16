const { Libro } = require("../db");

const deleteLibro = async (req, res) => {
  try {
    const { id } = req.params;

    const libro = await Libro.findByPk(id);

    if (!libro) {
      return res.status(404).json({
        message: "Libro no encontrado",
      });
    }

    await libro.destroy();

    res.status(200).json({
      message: "Libro eliminado correctamente",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  deleteLibro,
};