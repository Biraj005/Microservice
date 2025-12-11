import axios from "axios";
import express from "express";
import "dotenv/config";

const app = express();
const PORT = 8005;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.post("/events", async (req, res) => {
  console.log("EVENT BUS RECEIVED:", req.body);

 
  const services = process.env.SERVICES
    ? process.env.SERVICES.split(",")
    : ["http://localhost:posts:8000", "http://localhost:comments:8001", "http://localhost:query:8002"];


  await Promise.allSettled(
    services.map((url) =>
      axios.post(`${url}/events`, req.body).catch((err) => {
        console.log("Error sending to:", url, err.message);
      })
    )
  );

  res.send({});
});

app.listen(PORT, () => {
  console.log(`Event Bus running at ${PORT}`);
});
