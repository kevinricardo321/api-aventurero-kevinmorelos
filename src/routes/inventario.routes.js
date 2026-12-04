const express = require('express');
const router = express.Router();

const TIPOS_VALIDOS = ['ARMA', 'ARMADURA', 'CONSUMIBLE'];

let inventario = [
  {
    id: 1,
    nombre: 'Poción de vida',
    tipo: 'CONSUMIBLE',
    cantidad: 5,
    valor: 50
  },
  {
    id: 2,
    nombre: 'Espada de hierro',
    tipo: 'ARMA',
    cantidad: 1,
    valor: 250
  },
  {
    id: 3,
    nombre: 'Escudo de madera',
    tipo: 'ARMADURA',
    cantidad: 1,
    valor: 100
  }
];

let siguienteId = 4;

// GET /inventario -> Devuelve todos los objetos disponibles
router.get('/', (req, res) => {
  res.json(inventario);
});

// POST /inventario -> Agrega un objeto con validaciones e ID automático
router.post('/', (req, res) => {
  const { nombre, tipo, cantidad, valor } = req.body;

  if (!nombre || typeof nombre !== 'string' || nombre.trim() === '') {
    return res.status(400).json({ error: 'El nombre del objeto es obligatorio' });
  }

  if (!TIPOS_VALIDOS.includes(tipo)) {
    return res.status(400).json({
      error: 'El tipo debe ser ARMA, ARMADURA o CONSUMIBLE'
    });
  }

  if (typeof cantidad !== 'number' || Number.isNaN(cantidad) || cantidad <= 0) {
    return res.status(400).json({ error: 'La cantidad debe ser mayor a cero' });
  }

  if (typeof valor !== 'number' || Number.isNaN(valor) || valor < 0) {
    return res.status(400).json({ error: 'El valor no puede ser negativo' });
  }

  const nuevoObjeto = {
    id: siguienteId++,
    nombre: nombre.trim(),
    tipo,
    cantidad,
    valor
  };

  inventario.push(nuevoObjeto);
  res.status(201).json(nuevoObjeto);
});

// POST /inventario/:id/usar -> Usa 1 unidad y elimina si llega a 0
router.post('/:id/usar', (req, res) => {
  const id = Number(req.params.id);
  const indice = inventario.findIndex((item) => item.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: 'Objeto no encontrado en el inventario' });
  }

  const objeto = inventario[indice];

  if (objeto.cantidad <= 0) {
    return res.status(400).json({ error: 'No se puede utilizar un objeto con cantidad igual a cero' });
  }

  objeto.cantidad -= 1;

  if (objeto.cantidad === 0) {
    inventario.splice(indice, 1);
    return res.json({
      mensaje: `Se utilizó "${objeto.nombre}" y se agotó, por lo que fue eliminado del inventario`,
      eliminado: true,
      objeto
    });
  }

  res.json({
    mensaje: `Se utilizó 1 unidad de "${objeto.nombre}"`,
    eliminado: false,
    objeto
  });
});

module.exports = router;