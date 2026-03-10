const express = require('express')
const mongoose = require('mongoose');
const { CLIENT_RENEG_LIMIT } = require('node:tls');
const app = express();
require('dotenv').config();
const port = 3000;

app.get('/', (req,res) => {
    res.sendFile("./views/home.html", {root: __dirname})
})






mongoose
  .connect(process.env.MONGO_URL)
  .then(() => {
    console.log("connected Database")
  })
  .catch((error) => {
      console.log(error);
  });

  app.listen(port, () => {
    console.log(`http://localhost:${port}/`);
})


