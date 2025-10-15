import express from 'express';
import notesRoutes from './routes/notesRoutes.js';
import {connectDB} from './config/db.js';
import dotenv from 'dotenv';
import rateLimiter from './middleware/rateLimiter.js';

dotenv.config();

const app=express();
const PORT=process.env.PORT || 8000;


app.use(express.json()); //middleware 
app.use(rateLimiter);
// our simple middleware to log the request method and path
// app.use((req,res,next)=>{
    //     console.log(`Req method is (${req.method}) on the path : ${req.path}`);
    //     next();
    // });
    
    app.use("/api/notes",notesRoutes);
    
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server started on PORT:", PORT);
  });
});