const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

const PORT = 3000;

app.use(express.static("public"));

// Conexión de clientes
io.on("connection", socket => {
  console.log("Usuario conectado:", socket.id);

  // Mensajes de texto
  socket.on("mensaje", data => {
    socket.broadcast.emit("mensaje", data);
  });

  // Audio
  socket.on("nuevo-audio", data => {
    socket.broadcast.emit("nuevo-audio", data);
  });

  // Usuario grabando
  socket.on("usuario-grabando", data => {
    socket.broadcast.emit("usuario-grabando", data);
  });

  // Ubicación
  socket.on("ubicacion", data => {
    socket.broadcast.emit("ubicacion", data);
  });

  socket.on("disconnect", () => {
    console.log("Usuario desconectado:", socket.id);
  });
});

http.listen(PORT, () => {
  console.log("Servidor MatChat corriendo en http://localhost:${PORT}");
});