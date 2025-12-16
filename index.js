const http = require("http");
const { server } = require("./src/app")
const { conn } = require("./src/db")

const port = process.env.PORT || 3001;

const httpServer = http.createServer(server);

conn.sync({ force: false }).then(() => {
    httpServer.listen(port, () => {
        console.log(`Servidor escuchando en el puerto ${port}`);
    })
})
.catch((error) => {
    console.error("Error al iniciar el servidor:", error);
})