import express,{urlencoded} from 'express'
import Router from './routes/comment.route.js';
import cors from 'cors';

const app = express();

app.use(express.json())
app.use(urlencoded({extended:true}))
app.use(cors({
    origin:"http://localhost:5173"
}))

app.post("/events",(req,res)=>{
    console.log(req.body)
    return res.status(200).json({});
})
app.use("/api/v1/snippet",Router);


const PORT = 8001;

app.listen(PORT,()=>{
    console.log(`the server listen at port ${PORT}`)
})