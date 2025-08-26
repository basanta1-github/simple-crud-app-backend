const express = require("express");
const mongoose = require("mongoose");
const productRoutes = require("./routes/product");

const app = express();

// getting data in form format // middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

//routes
app.use("/api/product", productRoutes);
app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.send("hello from node api server");
});

mongoose
  .connect(
    "mongodb+srv://pokhrelb246:Basanta%23011@backenddb.lvnhvl1.mongodb.net/Node-API?retryWrites=true&w=majority&appName=backendDB"
  )
  // my password is Basanta#011 but special characters must be url encoded so # is %23
  .then(() => {
    console.log("database connected");
    app.listen(5000, () => {
      console.log(`Server running on port 5000...`);
    });
  })
  .catch(() => {
    console.log("connection failed!!!...");
  });
