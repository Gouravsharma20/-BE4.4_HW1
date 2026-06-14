const {initializeDatabase} = require("./db/db.connection.js")

const express = require("express")

const app = express()

app.use(express.json())

const fs = require("fs")

const Hotel = require("./model/HotelModel.js")
const { error } = require("console")

const jsonData = fs.readFileSync("./data/hotelData.json","utf-8")

app.get("/",(req,res)=>{
    res.json("welcome to my hotel express app")
})
const hotelData = JSON.parse(jsonData)


const restrauntData = JSON.parse(jsonData)

async function deletedRestraunt(restroId) {
    try {
        const deleteRestro = await Hotel.findByIdAndDelete(restroId)
        return deleteRestro
    } catch(err){
        console.log("an error occured while deleting restraunt data")
    }
    
}

app.delete("/restaurants/:id",async(req,res)=>{
    try {
        const id = req.params.id
        const deletRestraunt = await deletedRestraunt(id)
        if (!deletedRestraunt) {
            return res.status(404).json({
                error: "Restaurant not found"
            });
        }
        return res.status(200).json({message:"restraunt data deleted successfully",restroData:deletRestraunt})
    } catch(err) {
        res.status(500).json({error:"an error occured while deleting restraunt data",details:err.message})
    }
})

const PORT = 7729

app.listen(PORT,()=>{
    console.log(`App is running on Port ${PORT}`)
})


