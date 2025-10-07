const express = require('express');
const aplicacionMonolitica = express();
const PUERTO_PRINCIPAL = 3000;

aplicacionMonolitica.use(express.json());

// datos de usuarios almacenados en memoria
let registroUsuarios = [
    {id: 1, nombre: "Carlos"},
    {id: 2, nombre: "María"}
];

// endpoint para recuperar listado de usuarios
aplicacionMonolitica.get('/users', (solicitud, respuesta) => {
    respuesta.json(registroUsuarios);
});

// endpoint para registrar nuevos usuarios
aplicacionMonolitica.post('/users', (solicitud, respuesta) => {
    const usuarioNuevo = solicitud.body;
    usuarioNuevo.id = registroUsuarios.length + 1;
    registroUsuarios.push(usuarioNuevo);
    respuesta.status(201).json(usuarioNuevo);
});

// catálogo de artículos en memoria
let catalogoArticulos = [
    {id: 1, nombre: "Artículo Premium", precio: 150},
    {id: 2, nombre: "Artículo Estándar", precio: 250}
]

// ruta para manejar solicitudes GET de productos
app.get('/products', (req, res) => {
    res.json(products);
});

// ruta para manejar solicitudes POST de productos
app.post('/products', (req, res) => {
    const newProduct = req.body;
    newProduct.id = products.length + 1;
    products.push(newProduct);
    res.status(201).json(newProduct);
});

// iniciar el servidor
app.listen(PORT, () => {
    console.log(`Monolito corriendo en http://localhost:${PORT}`);
}); 

