const express = require("express")

const app = express()

const dotenv = require("dotenv")
const dataBaseCone = require("./config/db")


dotenv.config()

dataBaseCone()

app.get("/", (req, res) => {
    res.send("hello this is entry point of our server")
})

app.get("/login/admin", (req, res) => {
    res.send("please enter you infos")
})


app.get("/login", (req, res) => {
    res.send("login page")
})
app.get("/profile", (req, res) => {
    res.send("issam")
})


app.listen(3030, () => {
    console.log("server running at 3030");
})

