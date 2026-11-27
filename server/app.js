// Funcion para manejar errores en la aplicacion
import createError from 'http-errors';
// Importa el framework express
import express from 'express';
// Importa modulos para manejar rutas
import path, { dirname } from 'node:path';
// Importa modulos para manejar cookies
import cookieParser from 'cookie-parser';
//Importa modulos para manejar logs
import morgan from 'morgan';
// Imports para crear Dirname
import { fileURLToPath } from 'node:url';

//Importar las rutas de la aplicacion
import { homeRouter, diagRouter } from '#routes/index.js';
import usersRouter from '#routes/users.js';

//Importando la funcion de configuracion hbs
import configureHandlebars from './lib/handlebars.js'

//importando wiston
import logger from './lib/winston.js';

//Importando la configuracion de HBS

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Crea la aplicacion de express
logger.debug('🔨creando backend');
const app = express();

// Configura el motor de vistas
configureHandlebars(app);

// Configurar middlewares de la aplicacion
app.use(
  morgan('dev', { 
  stream: { 
    write: (msg) => logger.info(msg.trim()) 
  } 
})
);

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

//archivos estaticos para producion
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '..', 'dist')));
}

// Configuracion de archivos estaticos
logger.info('🔨Creando servidor de Archivo Estáticos')
app.use(express.static(path.join(__dirname, '..', 'public')));


// Registramos las rutas de la aplicacion
logger.info('📋Registranmos las rutas')
app.use('/', homeRouter);
//se enruta solo si estamos en modo dev
if (process.env.NODE_ENV !== 'production') {
  app.use('/users', diagRouter);
}
app.use('/users', usersRouter);

// Catch 404 and forward to error handler
app.use((req, res, next) => {
  next(createError(404));
});

// Error handler

app.use((err, req, res, _next) => {
  //set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ?   {
    status: err.status || 500,
    stack: err.stack, 
  } :{};
//render the error page
res.status(err.status || 500);
res.render('error');
});

export default app;