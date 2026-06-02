const express = require('express');
const pool = require('./db');
const path = require('path');
const cors = require('cors')


const app = express();
const port = 2500;


app.use(cors({
    origin: 'http://127.0.0.1:5173' || 'http://localhost:5173'
}));
app.use(express.json());
app.use(express.static('public'));

//Read users
app.get('/users', async(req, res) => {
    const result = await pool.query(
        "SELECT * FROM users ORDER BY id"
    );
    res.json(result.rows);
});

app.get('/users/:id', async(req, res) => {
    const id = req.params.id;

    const result = await pool.query(
        "SELECT * FROM users WHERE id = $1", [id]
    );

    if(result.rows.length === 0){
        return res.status(404).json({message: "User not found"});
    };

    res.json(result.rows[0]);
});

//Create user
app.post('/users', async(req,res) => {
    const {name} = req.body;

    const result = await pool.query(
        "INSERT INTO users (name) VALUES ($1) RETURNING *",[name] 
    );

    res.status(201).json(result.rows[0]);
});

//Update user
app.put('/users/:id', async(req,res) => {
    const {name} = req.body;
    const id = req.params.id;

    const result = await pool.query(
        `UPDATE users
        SET name = $1
        WHERE id =$2
        RETURNING *`,[name,id]
    );

    if(result.rows.length === 0){
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json(result.rows[0]);
});

//Delete user
app.delete('/users/:id', async(req, res) => {
    const id = req.params.id;

    const result = await pool.query(
        "DELETE FROM users WHERE id = $1 RETURNING *",[id]
    );

    if(result.rows.length === 0){
        return res.status(404).json({
            message: "User not found"
        });
    }

    res.json({
        message: "Deleted"
    });
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});