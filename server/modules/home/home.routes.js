//importando modulos de exoress
import express from 'express';

//Importando la accion que quiero enrutar
import { renderHome, about} from './home.controller.js';

//Creando un enrutador de express
const homeRouter = express.Router();
// Enrutamos
// GET '/'
// GET '/home'
// GET '/index'
//reponde aun get de la raiz
homeRouter.get(['/', '/home', '/index'], renderHome);
// GET '/about' - Muestra la página de información
homeRouter.get('/about', about);

export default homeRouter;