const express = require("express");
const app = express();
const port = 3000;
const {adminAuth}=require("./auth");

app.get("/admin",adminAuth);

app.get("/admin/getAllData",adminAuth, (req,res,next) => {
res.send("sent all data ")
});


app.use("/default", (req, res) => {
  res.send("default data ");
});

app.use((req, res, next) => {
    res.status(404).send({ error: "Route not found" });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
