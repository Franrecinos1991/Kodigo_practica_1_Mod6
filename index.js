require("dotenv").config();
const express = require("express");

const app = express();
const PORT = process.env.PORT ?? 3000;
app.use(express.json());

// Array con IDs generados automáticamente
let estudiantes = [
  { nombre: "Alejandro García", correo: "alejandro.garcia@email.com", nota: 8.5 },
  { nombre: "Beatriz López", correo: "b.lopez99@email.com", nota: 9.2 },
  { nombre: "Carlos Mendoza", correo: "mendoza.carlos@email.com", nota: 7.8 },
  { nombre: "Diana Martínez", correo: "diana.mtz@email.com", nota: 9.5 },
  { nombre: "Eduardo Torres", correo: "e.torres.edu@email.com", nota: 6.4 },
  { nombre: "Fernanda Ruiz", correo: "fer.ruiz.v@email.com", nota: 8.8 },
  { nombre: "Gabriel Soto", correo: "g.soto_prof@email.com", nota: 7.3 },
  { nombre: "Helena Castro", correo: "helena.castro@email.com", nota: 4.1 },
  { nombre: "Iván Delgado", correo: "delgado.ivan@email.com", nota: 8.2 },
  { nombre: "Julia Ortega", correo: "j.ortega.msn@email.com", nota: 9.7 },
  { nombre: "Kevin Blanca", correo: "k.blanca88@email.com", nota: 5 },
  { nombre: "Laura Méndez", correo: "laura.mendez@email.com", nota: 8.9 },
  { nombre: "Mario Silva", correo: "silva.mario@email.com", nota: 7.5 },
  { nombre: "Natalia Ríos", correo: "n.rios.academia@email.com", nota: 9.3 },
  { nombre: "Oscar Peña", correo: "oscar.pena@email.com", nota: 3.5 },
  { nombre: "Patricia Luna", correo: "p.luna.vance@email.com", nota: 8.6 },
  { nombre: "Quique Jara", correo: "quique.jara@email.com", nota: 7 },
  { nombre: "Rosa Valdés", correo: "r.valdes.g@email.com", nota: 9.4 },
  { nombre: "Sergio Pardo", correo: "sergio.pardo@email.com", nota: 6.8 },
  { nombre: "Teresa Vega", correo: "t.vega.solis@email.com", nota: 9 }
].map((est, index) => ({ id: index + 1, ...est }));

// ---------- ENDPOINTS ----------

// GET todos los estudiantes
app.get("/api/estudiantes", (req, res) => {
  res.json(estudiantes);
});

// GET estudiante por ID
app.get("/api/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const estudiante = estudiantes.find(e => e.id === id);
  if (!estudiante) {
    return res.status(404).json({ error: "Estudiante no encontrado" });
  }
  res.json(estudiante);
});

// POST crear nuevo estudiante
app.post("/api/estudiantes", (req, res) => {
  const { nombre, correo, nota } = req.body;
  if (!nombre || !correo || nota === undefined) {
    return res.status(400).json({ error: "Faltan campos: nombre, correo, nota" });
  }
  const nuevoId = estudiantes.length > 0 ? Math.max(...estudiantes.map(e => e.id)) + 1 : 1;
  const nuevoEstudiante = { id: nuevoId, nombre, correo, nota: Number(nota) };
  estudiantes.push(nuevoEstudiante);
  res.status(201).json(nuevoEstudiante);
});

// PUT actualizar estudiante completo
app.put("/api/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { nombre, correo, nota } = req.body;
  const index = estudiantes.findIndex(e => e.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Estudiante no encontrado" });
  }
  if (!nombre || !correo || nota === undefined) {
    return res.status(400).json({ error: "Faltan campos: nombre, correo, nota" });
  }
  estudiantes[index] = { id, nombre, correo, nota: Number(nota) };
  res.json(estudiantes[index]);
});

// DELETE eliminar estudiante
app.delete("/api/estudiantes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = estudiantes.findIndex(e => e.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Estudiante no encontrado" });
  }
  estudiantes.splice(index, 1);
  res.status(204).send();
});

// Iniciar servidor
app.listen(PORT, () => {
  console.info(`El servidor está corriendo en http://localhost:${PORT}`);
});