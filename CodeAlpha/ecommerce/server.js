const express = require("express");
const app = express();

app.use(express.json());

const products = require("./products.json");

let users = [];
let orders = [];

app.get("/products",(req,res)=>{
res.json(products);
});

app.post("/register",(req,res)=>{
users.push(req.body);
res.send("Registered Successfully");
});

app.post("/login",(req,res)=>{

const user = users.find(
u =>
u.email===req.body.email &&
u.password===req.body.password
);

if(user)
res.send("Login Success");

else
res.status(401).send("Invalid User");

});

app.post("/order",(req,res)=>{

orders.push(req.body);

res.send("Order Placed");

});

app.listen(3000,()=>{
console.log("Server running on port 3000");
});