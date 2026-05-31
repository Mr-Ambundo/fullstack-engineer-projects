const express = require('express');
const app = express();
app.use(express.json());

app.get("/home", (req,res) => {
    res.send("Home route");
})

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next(); 
})

app.listen(3001, () => {
    console.log("Server is running at port 3001");
})