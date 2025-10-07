# 🚀 Sistema de Microservicios

## 📋 Descripción General

Sistema completo de gestión implementado tanto en arquitectura monolítica como en microservicios. Desarrollado por **Juan Pablo Velez Mesa** como proyecto de demostración de diferentes patrones arquitectónicos.

## 🏗️ Arquitectura del Sistema

### 📦 Monolito
- **sistema-gestion-monolitico**: Aplicación monolítica completa para gestión de usuarios y productos

### 🔧 Microservicios
- **microservicio-inventario-articulos**: Gestión completa de inventario y catálogo
- **microservicio-gestion-usuarios**: Administración de usuarios y consulta de historial
- **microservicio-transacciones-ventas**: Procesamiento de transacciones comerciales

## 🛠️ Tecnologías Utilizadas

- **Backend**: Node.js, Express.js
- **Base de Datos**: 
  - MongoDB (Usuarios y Productos)
  - MySQL (Transacciones)
- **ODM/ORM**: Mongoose, Sequelize
- **HTTP Client**: Axios
- **Configuración**: dotenv

## 🚦 Instalación y Configuración

### Prerrequisitos
```bash
# Node.js (v14 o superior)
# MongoDB (puerto 27017)
# MySQL (puerto 3307)
```

### Instalación de Dependencias
```bash
# Instalar dependencias del monolito
cd monolito-app
npm install

# Instalar dependencias de microservicios
cd ../microservices/products-service && npm install
cd ../users-service && npm install
cd ../ventas-service && npm install
```

### Configuración de Variables de Entorno
Cada microservicio incluye archivos `.env` preconfigurados con las siguientes bases de datos:
- **MongoDB**: `inventario_db`
- **MySQL**: `transacciones_db`

## 🚀 Ejecución de Servicios

### Monolito
```bash
cd monolito-app
npm start  # Ejecuta en puerto 3000
```

### Microservicios
```bash
# Servicio de Inventario (Puerto 3002)
cd microservices/products-service
npm start

# Servicio de Usuarios (Puerto 3001)  
cd microservices/users-service
npm start

# Servicio de Transacciones (Puerto 3003)
cd microservices/ventas-service  
npm start
```

## 📡 Endpoints Principales

### Inventario de Artículos (`localhost:3002`)
- `GET /productos` - Listar todos los artículos
- `GET /productos/:id` - Obtener artículo específico
- `POST /productos` - Crear nuevo artículo
- `PUT /productos/:id` - Actualizar artículo
- `DELETE /productos/:id` - Eliminar artículo

### Gestión de Usuarios (`localhost:3001`)
- `GET /usuarios` - Listar usuarios
- `GET /usuarios/:id` - Obtener usuario específico
- `GET /:id/ventas` - Historial de transacciones del usuario

### Transacciones (`localhost:3003`)
- `GET /ventas` - Listar todas las transacciones
- `GET /ventasforCliente` - Transacciones por cliente
- `POST /ventas` - Crear nueva transacción

## 🔗 Comunicación entre Microservicios

El sistema utiliza comunicación HTTP/REST entre servicios:
- **Users Service** ↔ **Ventas Service**: Consulta de historial de transacciones
- **Products Service**: Servicio independiente de inventario

## 👨‍💻 Autor

**Juan Pablo Velez Mesa**
- Email: velezmesa6555@gmail.com
- Proyecto: Sistema de Microservicios

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

---

💡 **Nota**: Este proyecto demuestra la implementación de patrones arquitectónicos modernos incluyendo microservicios, APIs RESTful y comunicación entre servicios.