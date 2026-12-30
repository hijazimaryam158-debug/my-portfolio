const React = require('react');
const { createRoot } = require('react-dom/client');

require('@fontsource/poppins/400.css');
require('@fontsource/poppins/500.css');
require('@fontsource/poppins/600.css');
require('@fontsource/poppins/700.css');
require('./App.css');

const App = require('./App');
const root = createRoot(document.getElementById('root'));
root.render(React.createElement(App));