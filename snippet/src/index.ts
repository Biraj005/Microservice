import express, { urlencoded } from 'express'
import Router from './routes/snippet.route.js';
import cors from 'cors'

const app = express();

const PORT = 8000;

app.use(express.json())
app.use(urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173"
}))

app.post("/events",(req,res)=>{
    console.log(req.body.data)
    return res.status(200).json({});
})

app.use("/api/v1/snippet",Router);

app.listen(PORT,()=>{
    console.log(`the server listen at port ${PORT}`)
})