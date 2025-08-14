 //importar express
const express = require('express');

//crear la app
const app = express();

//definir el puerto
const PORT = 3000;

//middleware para parsear JSON
app.use(express.json());


//ruta principal
app.get('/', (req, res) => {
  res.send('¡Hola desde Express!');
});

// "base de datos" simulada
let productos = [
    { id: 1, nombre: 'Pizza', precio: 12000 },
    { id: 2, nombre: 'Hamburguesa', precio: 8000 },
    { id: 3, nombre: 'Ensalada', precio: 6000 },
  ];

// ruta GET - Lista de productos
app.get('/productos', (req, res) => {
  res.json(productos);
});

// GET - productos por ID
app.get('/productos/:id', (req, res) =>{
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);
  if (!producto){
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  res.json(producto);
});

// ruta POST - Agregar un nuevo producto
app.post('/productos', (req, res) => {
  const {nombre, precio} = req.body;
  if(!nombre || typeof nombre !== 'string'){
    return res.status(400).json({ error: 'Nombre es requerido y debe ser una cadena de texto' });
  }
  if(precio == null || typeof precio !== 'number' || precio < 0){
    return res.status(400).json({ error: 'Precio es requerido y debe ser un número positivo' });
  }
  const nuevoProducto = {
    id: productos.length + 1,
    nombre,
    precio
  };
  productos.push(nuevoProducto);
  res.status(201).json(nuevoProducto);
});

// PUT - actualizar productos por id

app.put('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const producto = productos.find(p => p.id === id);
  if(!producto){
    return res.status(404).json({ error: 'Producto no encontrado' });
  }

  const { nombre, precio } = req.body;
  if (nombre) producto.nombre = nombre;
  if (precio != null) producto.precio = precio;

  res.json(producto);
});

// DELETE - eliminar productos por id

app.delete('/productos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = productos.findIndex(p => p.id === id);
  if(index === -1){
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  const eliminado = productos.splice(index, 1);
  res.json({ message: 'Producto eliminado', producto: eliminado[0] });
});

// levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});