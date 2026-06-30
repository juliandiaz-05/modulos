let pqrsList = [];
let nextId = 1;

class PQRS {
  constructor({ tipo, descripcion, solicitante }) {
    this.id = nextId++;
    this.tipo = tipo;
    this.descripcion = descripcion;
    this.solicitante = solicitante;
    this.fecha = new Date().toISOString();
    this.estado = 'pendiente';
  }
}

const findAll = () => pqrsList;

const findById = (id) => pqrsList.find((item) => item.id === id);

const create = (data) => {
  const nueva = new PQRS(data);
  pqrsList.push(nueva);
  return nueva;
};

const update = (id, data) => {
  const index = pqrsList.findIndex((item) => item.id === id);
  if (index === -1) return null;
  pqrsList[index] = { ...pqrsList[index], ...data };
  return pqrsList[index];
};

const remove = (id) => {
  const index = pqrsList.findIndex((item) => item.id === id);
  if (index === -1) return false;
  pqrsList.splice(index, 1);
  return true;
};

module.exports = { findAll, findById, create, update, remove };
