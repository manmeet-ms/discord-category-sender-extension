import cookieParser from "cookie-parser";
import cors from "cors";
import "dotenv/config";
import express from "express";
const app= express()

app.use(
    cors({
      origin:true,
      credentials:true
    } )
);  
const port = process.env.SERVER_PORT || 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
 
app.listen(port, () => console.log(`Server running on ${port}`));
