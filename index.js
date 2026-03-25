const express = require('express')
const app = express()
const port = 3000

const bodyParser = require("body-parser")
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

const route = require("./api/v1/routes/index.route")

route(app)

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});