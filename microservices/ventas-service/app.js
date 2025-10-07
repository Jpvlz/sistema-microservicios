const express = require('express');
const { sequelize } = require('./config/db');
const ModeloVentas = require('./models/ventasModel');
require('dotenv').config();

const servidor = express();
const PUERTO_TRANSACCIONES = process.env.PORT || 3003;

servidor.use(express.json());

// recuperar transacciones por identificador de cliente (utilizado por el servicio de usuarios)
servidor.get('/ventasforCliente', async (solicitud, respuesta) => {
    const { clienteID } = solicitud.query;

    try {
        if (!clienteID) {
            return respuesta.status(400).json({ message: 'El identificador del cliente es obligatorio' });
        }

        const transacciones = await ModeloVentas.findAll({ 
            where: { clienteID: clienteID }
        });
        
        respuesta.json(transacciones);
    } catch (excepcion) {
        respuesta.status(500).json({ message: 'Fallo al recuperar las transacciones del cliente', error: excepcion.message });
        console.error('Fallo al recuperar las transacciones del cliente:', excepcion.message);
    }
});

// endpoint de verificación de estado del servicio
servidor.get('/', async (solicitud, respuesta) => {
    respuesta.json({ message: 'Servicio de Transacciones operativo exitosamente' });
});

// endpoint para consultar todas las transacciones registradas
servidor.get('/ventas', async (solicitud, respuesta) => {
    try {
        const listaTransacciones = await ModeloVentas.findAll();
        respuesta.json(listaTransacciones);
    } catch (excepcion) {
        if (excepcion.name === 'SequelizeDatabaseError') {
            return respuesta.status(500).json({ message: 'Fallo en la base de datos', error: excepcion.message });
        }

        if (excepcion.name === 'SequelizeConnectionError') {
            return respuesta.status(500).json({ message: 'Fallo en la conexión a la base de datos', error: excepcion.message });
        }

        respuesta.status(500).json({ message: 'Fallo al recuperar las transacciones', error: excepcion.message });
    }
});

// ruta para ver una venta por el ID
app.get('/ventas/:id', async (req, res) => {
    try {
        const Venta = await Ventas.findByPk(req.params.id);
        if (!Venta) {
            return res.status(404).json({ message: 'Venta no encontrada', error: error.message });
        }
        res.json(Venta);
    } catch (error) {
        if (error.name === 'SequelizeDatabaseError') {
            return res.status(500).json({ message: 'Error de base de datos', error: error.message });
        }
        if (error.name === 'SequelizeConnectionError') {
            return res.status(500).json({ message: 'Error de conexión a la base de datos', error: error.message });
        }
        res.status(500).json({ message: 'Error al obtener la venta', error: error.message });
    }
});

// ruta para crear una venta
app.post('/ventas', async (req, res) => {
    try {
        const newVenta = await Ventas.create(req.body);
        res.status(201).json(newVenta);
    } catch(error){
        if(!req.body.fechaVenta || !req.body.clienteID || !req.body.totalVenta){
            return res.status(400).json({ message: 'Faltan campos obligatorios', error: error.message });
        }
    }
});

// ruta para actualizar una venta
app.put('/ventas/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedVenta = await Ventas.findByPk(id);
        if(!updatedVenta){
            return res.status(404).json({ message: 'Venta no encontrada', error: error.message });
        }
        await updatedVenta.update(req.body);
        res.json(updatedVenta);
    } catch (error){
        if (error.name === 'SequelizeDatabaseError') {
            return res.status(500).json({ message: 'Error de base de datos', error: error.message });
        }
        if (error.name === 'SequelizeConnectionError') {
            return res.status(500).json({ message: 'Error de conexión a la base de datos', error: error.message });
        }
        res.status(500).json({ message: 'Error al actualizar la venta', error: error.message });
    }
});

// ruta para eliminar una venta
app.delete('/ventas/:id', async (req, res) => {
    try{
        const { id } = req.params;
        const deletedVenta = await Ventas.findByPk(id);
        if(!deletedVenta){
            return res.status(404).json({ message: 'Venta no encontrada', error: error.message });
        }
        await deletedVenta.destroy();
        res.json({ message: 'Venta eliminada correctamente' });
    } catch(error){
        if (error.name === 'SequelizeDatabaseError') {
            return res.status(500).json({ message: 'Error de base de datos', error: error.message });
        }
        if (error.name === 'SequelizeConnectionError') {
            return res.status(500).json({ message: 'Error de conexión a la base de datos', error: error.message });
        }
        res.status(500).json({ message: 'Error al eliminar la venta', error: error.message });
    }
});

servidor.listen(PUERTO_TRANSACCIONES, async() =>{
    console.log(`Servicio de Transacciones ejecutándose en http://localhost:${PUERTO_TRANSACCIONES}`);
    try{
        await sequelize.authenticate();
        console.log('Conexión establecida exitosamente con la base de datos.');
        await sequelize.sync({ alter: true }); // Sincronizar modelos con la base de datos
        console.log('Modelos sincronizados correctamente con la base de datos.');
    } catch(excepcion){
        console.error('No fue posible establecer conexión con la base de datos:', excepcion);
    }
} )

