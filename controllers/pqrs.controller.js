const PQRS = require('../models/pqrs.model');

const getAll = (req, res) => {
  const pqrs = PQRS.findAll();
  res.json(pqrs);
};

const getById = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const pqrs = PQRS.findById(id);
  if (!pqrs) {
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  res.json(pqrs);
};

const create = (req, res) => {
  const { tipo, descripcion, solicitante } = req.body;
  if (!tipo || !descripcion || !solicitante) {
    return res.status(400).json({ error: 'Todos los campos son obligatorios: tipo, descripcion, solicitante' });
  }
  const nueva = PQRS.create({ tipo, descripcion, solicitante });
  res.status(201).json(nueva);
};

const update = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const actualizada = PQRS.update(id, req.body);
  if (!actualizada) {
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  res.json(actualizada);
};

const remove = (req, res) => {
  const id = parseInt(req.params.id, 10);
  const eliminada = PQRS.remove(id);
  if (!eliminada) {
    return res.status(404).json({ error: 'PQRS no encontrada' });
  }
  res.json({ mensaje: 'PQRS eliminada correctamente' });
};

module.exports = { getAll, getById, create, update, remove };
