const express = require("express");

const app = express();

//request handler
app.use("/test",(req,res)=>{
    res.send("Hello from the server");
})


app.use("/hello",(req,res)=>{
    res.send("Hello its all about hello");
})



app.listen(3000, ()=>{
console.log("server is running on port 3000");
}
)