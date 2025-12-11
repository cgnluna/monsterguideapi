const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Productos con rutas completas de imagen
let products = [
  { id: 1, name: "Mango Loco", price: 36, category: "Juice", image: "images/imagesml.webp", size: "473 ml", intensity: "Media" },
  { id: 2, name: "Monster Verde", price: 34, category: "Classic", image: "images/imagesmug.webp", size: "473 ml", intensity: "Media-Alta" },
  { id: 3, name: "Ultra White", price: 38, category: "Ultra", image: "images/imagesmub.webp", size: "473 ml", intensity: "Media" }
];

// Endpoints
app.get("/api/products", (req, res) => res.json(products));

app.get("/api/products/:id", (req, res) => {
  const p = products.find(x => x.id == req.params.id);
  if(!p) return res.status(404).json({error:"No encontrado"});
  res.json(p);
});

app.post("/api/cart", (req, res) => {
  res.json({status:"ok", orderId: Math.floor(Math.random()*999999)});
});

app.listen(3000, () => console.log("API corriendo en http://localhost:3000"));