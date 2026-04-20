const express = require("express")
const mongoose = require("mongoose")
const path = require("path");

const dns = require("dns")
dns.setServers(["1.1.1.1","8.8.8.8"])
const app = express()

async function connectDB() {
    try {
        await mongoose.connect("mongodb+srv://abhialokpal2143_db_user:Abhishek405605@mycluster.a5wayfu.mongodb.net/")
        console.log("mongoDB connected")
    }
    catch(e) {
        console.log(e);  
    }
}
connectDB();
const noteSchema = new mongoose.Schema({
    title: String,
    description:String
})

const UserModel = mongoose.model("notes", noteSchema)


app.use(express.json());  


app.use(express.static(path.join(__dirname ,"public")));


app.post("/notes/api", async (req,res) => {
    const data = req.body;
    await UserModel.create(data)
    res.status(201).json({
        message: "Data added sucessfully",
        data:data
    })
})

app.get("/notes/api", async (req, res) => {
    const data =  await UserModel.find()
    res.status(200).json({
        message: "Data fetched sucessfully",
        data: data
    })
})


app.delete("/notes/api/:id", async (req, res) => {
    const id = req.params.id
    const data = await UserModel.findByIdAndDelete(id)
    res.status(200).json({
        message: "Data deleted sucessfully",
        data: data
    })
})


app.patch("/notes/api/:id", async (req, res) => {
    const id = req.params.id
    const data = await UserModel.findByIdAndUpdate(id, {
        title: req.body.title,
        description: req.body.description
    })
    res.status(200).json({
        message: "Data updated sucessfully",
        data: data
    })
})



app.listen(3000, () => {
    console.log("server is runnning on 3000")
})