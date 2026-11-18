//Importando modulos de express
import express from 'express';

import getUsers from './users.controller.js';

//creando un enrutador express
const usersRouter = express.Router();

//enrutando "/users"
usersRouter.get("/", getUsers)

export default usersRouter;