const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const ProductModel = require('./models/productsModels'); // Importar modelo de artículos

const servidor = express();
const PUERTO_SERVICIO = 3002; // Puerto específico para evitar colisiones con otros servicios

servidor.use(express.json());

// Establecer conexión con la base de datos MongoDB
const urlBaseDatos = process.env.DATABASE_URL;
mongoose.connect(urlBaseDatos)
    .then(() => console.log('Conexión establecida exitosamente con MongoDB'))
    .catch(error => console.error('Fallo en la conexión a MongoDB:', error));

servidor.get('/productos', async (solicitud, respuesta) => {
    try {
        const listaArticulos = await ProductModel.find(); // Recuperar todos los artículos de la base de datos
        respuesta.json(listaArticulos);
    } catch (excepcion){
        respuesta.status(500).json({ message: 'Fallo al recuperar los artículos', error: excepcion.message  });
    }
});

servidor.get('/productos/:id', async (solicitud, respuesta) => {
    try {
        const articuloEncontrado = await ProductModel.findById(solicitud.params.id); // Localizar el artículo por identificador
        if (!articuloEncontrado) {
            return respuesta.status(404).json({ message: 'Artículo no localizado' });
        } 
        respuesta.json(articuloEncontrado);
    } catch (excepcion) {
        // Gestionar error cuando el ID no sea válido para Mongoose
        if (excepcion.name === 'CastError') {
            return respuesta.status(400).json({ message: 'Identificador de artículo no válido' });
        }
        respuesta.status(500).json({ message: 'Fallo al recuperar el artículo', error: excepcion.message });    
    }
});

servidor.post('/productos', async (solicitud, respuesta)=>{
    try{
        const nuevoArticulo = new ProductModel(solicitud.body);
        const articuloGuardado = await nuevoArticulo.save();
        respuesta.status(201).json(articuloGuardado);
    } catch(excepcion){
        if(excepcion.name === 'ValidationError'){
            return respuesta.status(400).json({ message: 'Fallo en la validación de datos', error: excepcion.message });
        }
        respuesta.status(500).json({ message: 'Fallo al registrar el artículo', error: excepcion.message });
    }
})

servidor.put('/productos/:id', async (solicitud, respuesta) => {
    try {
        const { id } = solicitud.params;
        // Configuración { new: true } retorna el documento modificado
        const articuloActualizado = await ProductModel.findByIdAndUpdate(id, solicitud.body, { new: true, runValidators: true });
        
        if (!articuloActualizado) {
            return respuesta.status(404).json({ message: 'Artículo no localizado' });
        }
        
        respuesta.json(articuloActualizado);
    } catch (excepcion) {
        if (excepcion.name === 'CastError') {
            return respuesta.status(400).json({ message: 'Identificador de artículo no válido' });
        }
        if (excepcion.name === 'ValidationError') {
            return respuesta.status(400).json({ message: 'Fallo en la validación de datos', error: excepcion.message });
        }
        respuesta.status(500).json({ message: 'Fallo al actualizar el artículo', error: excepcion.message });
    }
});

servidor.delete('/productos/:id', async (solicitud, respuesta) => {
    try {
        const { id } = solicitud.params;
        const articuloEliminado = await ProductModel.findByIdAndDelete(id);

        if (!articuloEliminado) {
            return respuesta.status(404).json({ message: 'Artículo no localizado' });
        }
        
        // Respuesta sin contenido, únicamente código de confirmación
        respuesta.status(204).send();
    
    } catch (excepcion) {
        if (excepcion.name === 'CastError') {
            return respuesta.status(400).json({ message: 'Identificador de artículo no válido' });
        }
        respuesta.status(500).json({ message: 'Fallo al eliminar el artículo', error: excepcion.message });
    }
});


servidor.listen(PUERTO_SERVICIO, () => {
    console.log(`Servicio de gestión de artículos ejecutándose en http://localhost:${PUERTO_SERVICIO}`);
})