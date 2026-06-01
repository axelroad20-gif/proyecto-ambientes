const express = require('express');
const { Pool } = require('pg');

const app = express();
const PORT = process.env.PORT || 3000;
const AMBIENTE = process.env.AMBIENTE || 'desconocido';

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'admin',
  password: process.env.DB_PASSWORD || 'admin123',
  database: process.env.DB_NAME || 'appdb',
});

app.get('/', (req, res) => {
  res.json({
    mensaje: 'API funcionando correctamente',
    ambiente: AMBIENTE,
    puerto: PORT
  });
});

app.get('/db', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW() as tiempo');
    res.json({
      mensaje: 'Conexion con la base de datos exitosa',
      ambiente: AMBIENTE,
      base_de_datos: process.env.DB_NAME,
      tiempo: result.rows[0].tiempo
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT} - Ambiente: ${AMBIENTE}`);
});