const express = require('express');
const app = express();

app.use(express.json());

app.use('/users', require('./routes/users'));

app.listen(3000, () => {
  console.log(`Servidor rodando na porta 3000`);
});