const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcryptjs");

const Product = require("./models/Product");
const User = require("./models/User");

const app = express();
app.use(express.json());
app.use(cors());

// CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/farmtoplate")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// REGISTER
app.post("/register", async (req, res) => {
  console.log(req.body); // 👈 ADD THIS

  try {
    const hashed = await bcrypt.hash(req.body.password, 10);

    const user = new User({
      name: req.body.name,
      email: req.body.email,
      password: hashed
    });

    await user.save();
    res.send("Registered");
  } catch(err){
    console.log(err); // 👈 ADD THIS
    res.send("Error registering");
  }
});

// LOGIN
app.post("/login", async (req, res) => {
  const user = await User.findOne({ email: req.body.email });

  if (!user) return res.send("User not found");

  const valid = await bcrypt.compare(req.body.password, user.password);
  if (!valid) return res.send("Wrong password");

  res.send("Success");
});

// CREATE
app.post("/products", async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
});

// READ
app.get("/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// UPDATE
app.put("/products/:id", async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, req.body);
  res.send("Updated");
});

// DELETE
app.delete("/products/:id", async (req, res) => {
  await Product.findByIdAndDelete(req.params.id);
  res.send("Deleted");
});

// START
app.listen(5000, () => console.log("Server running on port 5000"));