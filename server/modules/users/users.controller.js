/*import listUsers from './user.service.js'

export default function getUsers(req, res){
  const users = listUsers();
  res.json({ users });
}
  */
  // Controladores de usuarios
import listUsers from './users.service.js';

// Action Methods for Users

// GET '/user/login' - Login de usuarios
export const login = (req, res) => {
  // Lógica de login de usuario
  res.send('Login de usuario 🚧 under construction 🚧');
};

// GET '/user/logout' - Logout de usuarios
export const logout = (req, res) => {
  // Lógica de logout de usuario
  res.send('Logout de usuario 🚧 under construction 🚧');
};

// GET '/user/register' - Registro de usuarios
export const register = (req, res) => {
  // Lógica de registro de usuarios
  res.send('Registro de usuario 🚧 under construction 🚧');
};

// GET '/user' - Obtener todos los usuarios
export const getUsers = (req, res) => {
  const users = listUsers();
  res.json({ data: users });
};