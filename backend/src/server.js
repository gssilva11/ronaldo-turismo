require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const packageRoutes = require('./routes/packages.routes');
const userRoutes = require('./routes/users.routes');

app.use('/packages', packageRoutes);
app.use('/users', userRoutes);

app.get('/', (req, res) => {
  res.send('API Ronaldo Turismo rodando 🚀');
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});