const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });
const app = require("./app.js");
const port = process.env.PORT;
const connectDB = require("./db/connect.database.js");

connectDB()
  .then((res) => {
    app.listen(port, () => {
      console.log(`Server is listening on ${port}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
