import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import router from "./route.js";


const app = express();
app.use(cors());
app.use(express.json());


app.use('/chatbot',router)

app.listen(5000, () => {
    console.log("Server running on port 5000");
});