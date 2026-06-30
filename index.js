const express = require('express');
const pqrsRoutes = require('./routes/pqrs.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    mensaje: 'Bienvenido al sistema PQRS',
    endpoints: {
      listar: 'GET /pqrs',
      crear: 'POST /pqrs',
      obtener: 'GET /pqrs/:id',
      actualizar: 'PUT /pqrs/:id',
      eliminar: 'DELETE /pqrs/:id'
    }
  });
});

app.use('/pqrs', pqrsRoutes);

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://10.5.225.155:${PORT}`);
});
