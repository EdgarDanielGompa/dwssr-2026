// Funcion para manejar errores en la aplicacion
import createError from 'http-errors';
// Importa el framework express
import express from 'express';
// Importa modulos para manejar rutas (path)
import { fileURLToPath } from 'node:url';
// eslint-disable-next-line
import path, { dirname } from 'node:path';

//importando el template engine handlebars
//import hbs from 'hbs';🔧

//importando el registrador del helper

// Para cookies
import cookieParser from 'cookie-parser';
// Registro para saber que pasa en el servidor (Morgan)
import morgan from 'morgan';
//importaando debug
//import createDebug from 'debug';🔧

// Se importan las rutas de la aplicacion
 
import homeRouter from '#routes/index.js'; 
import usersRouter from '#routes/users.js';

//Importando la funcion de configuracion hbs
import configureHandlebars from './lib/handlebars.js'
//importando wiston
import logger from './lib/winston.js';

// Recreación de __dirname para ES Modules

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Crea la aplicacion de express
logger.debug('🔨creando backend');
const app = express();

// Configura el motor de vistas
configureHandlebars(app);

// Configurar middlewares de la aplicacion
app.use(morgan('dev', { 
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




logger.debug('🔨Configuración de archivos estáticos')
app.use(express.static(path.join(__dirname, '..', 'public')));

// Registramos las rutas
//debug('📋 Registramos las rutas');
logger.debug('📋Registranmos las rutas')
app.use('/', homeRouter);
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
  res.status(err.status || 500);
  res.render('error');
});


//ejemplo de codigo inlcanzable
//(()=>{
//let age=10

//if (age< 10) {
//console.log("age is less than 10")
//}
//return age
//})()

//module.exports = app;
export default app;