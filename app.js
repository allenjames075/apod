require("dotenv").config();
const express = require("express");
const https = require("https");

const port = 3000;
const app = express();
app.use(express.static(__dirname + "/public"));
app.set("view engine", "ejs");

app.get("/", (req, res) => {
  res.sendFile(__dirname + "/index.html");
});

app.get("/api", (req, res) => {
  const url = `https://api.nasa.gov/planetary/apod?api_key=${process.env.API_KEY}`;

  https.get(url, (response) => {
    let body = "";

    response.on("data", (chunk) => {
      body += chunk;
    });

    response.on("end", () => {
      const info = JSON.parse(body);

      console.log(info); 

      res.render("apod", { data: info });
    });
  });
});

app.listen(port, () => console.log(`Server is running at port ${port}`));
