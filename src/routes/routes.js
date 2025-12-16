const { Router } = require("express");
const { getAllLibros, getLibroByIdOrTitulo } = require("../controllers/getLibros")
const { postLibro } = require("../controllers/postLibros")
const { updateLibro, updateExistenciasLibro, putEstadoLibro } = require("../controllers/putLibros")
const { deleteLibro } = require("../controllers/deleteLibro")


const router = Router();

// Traer todos los libros
router.get("/libros", getAllLibros);

// Traer libro por ID
router.get("/libro/:id", getLibroByIdOrTitulo);

// Traer libro por título → /libros?titulo=xxx
router.get("/libro", getLibroByIdOrTitulo);

// Ruta para crear un libro
router.post("/libro", postLibro);

// Ruta para modificar un libro
router.put("/libro/:id", updateLibro);

// Ruta para modificar las existencais
router.put("/libro/existencias/:id", updateExistenciasLibro);

// Ruta para modificar el estado de un libro
router.put("/libro/estado/:id", putEstadoLibro);

// Ruta para eliminar un libro
router.delete("/libro/:id", deleteLibro);

module.exports = router;