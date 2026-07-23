require("dotenv").config()
const express = require("express")
const app = express();
app.use(express.json())
const DB_Connect = require("./config/db")
const multer  = require('multer')
const upload = multer({ storage:multer.memoryStorage() })
const uploadfile = require("./services/fileservice");
const post = require("./models/post");
const cors = require("cors")
app.use(cors())

async function InitializeConnection() {
    await Promise.all([DB_Connect()])


    app.listen(process.env.PORT_NO,()=>{
    console.log(`Server running at  ${process.env.PORT_NO}`);
})

}

InitializeConnection();


app.post("/create-post",upload.single('image'),async (req,res)=>{
  
    const result = await uploadfile(req.file.buffer)
  
     const newpost = await post.create({
        image:result.url,
        description:req.body.description
     })
     res.status(201).json({
          message : "Post saved successfully",
          newpost
        });
})

app.get("/post",async (req,res)=>{
    const posts = await post.find()
    res.json({
        message:"Post fetched successfully",
        posts
    })
})