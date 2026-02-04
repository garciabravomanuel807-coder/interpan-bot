const express = require('express');
const app = express();
app.use(express.urlencoded({ extended: false }));

app.post('/webhook', (req, res) => {
  console.log('Mensaje recibido:', req.body);

  res.send(`
    <Response>
      <Message>🍕 Bienvenido a Interpan
¿Qué quieres ordenar?
1️⃣ Boneless
2️⃣ Pizzas</Message>
    </Response>
  `);
});

app.listen(3000, () => console.log('Servidor corriendo'));