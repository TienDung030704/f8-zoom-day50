var express = require("express");
var cors = require("cors");
var app = express();

const allowedOrigins = ["http://localhost:5173"];

const corsOptions = {
  origin: function (origin, callback) {},
};

//  Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
