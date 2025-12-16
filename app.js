// app.js
const express = require('express');
const app = express();
const port = process.env.PORT || 3000; // Use environment variable or default port

app.get('/', (req, res) => {
  res.send('Hello World from Express!');
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});