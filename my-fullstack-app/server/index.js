const express = require('express');
const app = express();
const PORT = 8080;

app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from ExpressJS!' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
