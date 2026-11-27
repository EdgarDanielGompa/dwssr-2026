//importando modulos de exoress
import express from 'express';

//Importando la accion que quiero enrutar
import renderHome from './home.controller.js';

//Creando un enrutador de express
const homeRouter = express.Router();

//enrutando Action Methods del controlador Home

// responde un get a la raiz
homeRouter.get('/', renderHome);

export default homeRouter;