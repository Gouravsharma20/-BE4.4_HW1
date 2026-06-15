    const {initializeDatabase} = require("./db/db.connection.js")

    const express = require("express")

    const app = express()

    app.use(express.json())

    const fs = require("fs")

    const Hotel = require("./model/HotelModel.js")
    const { error } = require("console")

    const jsonData = fs.readFileSync("./data/hotelData.json","utf-8")

    app.get("/",(req,res)=>{
        res.json("welcome to my restraunt express app")
    })
    const hotelData = JSON.parse(jsonData)


    const restrauntData = JSON.parse(jsonData)

    async function findrestraunt(params) {
        const restraunts = await Hotel.find()
        console.log("restraunts list",restraunts)
    }

    // findrestraunt()

    async function updateRestraunt(restrauntId,dataToUpdate) {
        try {
            const updatedRestraunt = await Hotel.findByIdAndUpdate(restrauntId,dataToUpdate,{new:true})
            if (!updatedRestraunt) {
                console.log("unable to find update restraunt")
            } else return updatedRestraunt
        } catch(err) {
            console.log("an error occured while adding data")
        }
    }

    app.post("/restraunt/:id",async(req,res)=>{
        try{
            const id = req.params.id
            const dataToUpdate = await updateRestraunt(id,req.body)
            if (!dataToUpdate) {
                return res.status(404).json("data not found")
            } else {
                return res.status(200).json({message:"data updated successfully",updatedData:dataToUpdate})
            }

        } catch(err){
            return res.status(500).json({error:"an error occured while finding restraunts",errDetails:err.message})
        }
    })

  

    const PORT = 7734

    async function startServer() {
        await initializeDatabase()
        await findrestraunt()
        app.listen(PORT,()=>{
        console.log(`App is running on Port ${PORT}`)
    })
    }

    startServer()




