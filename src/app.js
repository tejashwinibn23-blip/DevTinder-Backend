const express = require("express");
const app = express();
const port = 3000;

app.get("/tree", (req, res) => {
  res.send("tree data for get request");
});

app.post("/tree", (req, res) => {
  res.send("tree data for post request");
});
app.patch("/tree", (req, res) => {
  res.send("tree data for patch request");
});

app.delete("/tree", (req, res) => {
  res.send("tree data for delete request");
});
app.use("/", (req, res) => {
  res.send("default data ");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
