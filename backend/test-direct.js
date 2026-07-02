const mongoose = require("mongoose");

const uri = "mongodb+srv://khushiishrma2007:Khushi1203@cluster0.2yiii0e.mongodb.net/authDB?appName=Cluster0"

mongoose
  .connect(uri)
  .then(() => {
    console.log("✅ Connected Successfully");
    process.exit(0);
  })
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });