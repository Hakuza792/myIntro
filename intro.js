const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

app.get("/", (req, res) => {

    const name = req.query.name
    const nickname = req.query.nickname

    res.json({
        message: "Hello from server 1",
        name: name,
        nickname: nickname,
    })
})

app.listen(5000, () => {
    console.log("server is running at port 5000")
})