
const path = require('path');

module.exports = {
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'bundle.js',
    publicPath: 'auto',
    clean: true
  },
  module: {
    rules: [
      { test: /\.css$/, use: ['style-loader', 'css-loader'] },
      { test: /\.(woff2?|ttf|eot)$/, type: 'asset/resource' }
    ]
  },
  devServer: {
    static: { directory: path.join(__dirname, 'public') },
    port: 3000,
    hot: true,
    historyApiFallback: true
  }
};
