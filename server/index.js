import express from 'express'
import router from './routes/note.routes.js';
import connectDB from './config/db.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express()
const PORT = 5000;

app.use(express.json())

connectDB()


app.use("/notes", router)

app.get('/', (req, res)=>{
    res.send("Server is running")

})

app.listen(PORT, ()=> console.log(`Server is running on port ${PORT}`))