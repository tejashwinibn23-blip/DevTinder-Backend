const express = require('express')
const app = express()
const port = 3000

app.use('/tree', (req, res) => {
  res.send('Hello Worldgjhg!')
})
app.use('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
// async function demo()
// {
// const response= await fetch("https://fakestoreapi.com/products");
// const data=await response.json();
// console.log(data)
// }
// demo()