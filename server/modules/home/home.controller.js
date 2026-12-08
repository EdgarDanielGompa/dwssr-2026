import getHomeViewModel from './home.service.js';

// Action method About
export const about = (req, res) => {
  res.send('Acerca de ProjNotes 🚧 under construction 🚧');
};

export const renderHome = (req, res) => {
  const viewModel = getHomeViewModel();
  res.render('index', viewModel);
};