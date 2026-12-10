import express from "express";
import bodyParser from "body-parser";
import mongoose from "mongoose"
import jwt from "jsonwebtoken"; 
import dotenv from "dotenv";
import cors from "cors"
import userRouter from "./Router/UserRouter.js";


dotenv.config();

const app=express();
app.use(cors()); //enable cors origin resource sharing
app.use(bodyParser.json({ limit: '20mb' }));

/* app.use((req,res,next)=>{
    
    let token=req.header  //midleware webtoken reading
    ("Authorization")
    
     if (token!=null){
        token=token.replace("Bearer ","") //"Bearer" Skip this word  
        jwt.verify(token,process.env.jwt_SECRET,
            (err,decoded)=>{                //get error or decoded value
                if(!err){
                    req.user=decoded;      //assign reqest user to decoded value  
                }
            }
        )
     }
     next() 
 
}) */  
app.use((req, res, next) => {

    let token = req.header("Authorization");

    if (token) {

        token = token.replace("Bearer ", "");

        jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {

            if (err) {
                return res.status(401).json({
                    message: "Invalid or expired token"
                });
            }

            req.user = decoded;
            next();
        });

    } else {
        next();
    }

});
  
const mongoURL = process.env.Mongo_URL;

mongoose.connect(mongoURL)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });


app.use("/api/user",userRouter);
/*
app.use("/api/product",productRouter);
app.use("/api/rent",rentProductRouter);
app.use("/api/order",OrderRouter);
 */


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
