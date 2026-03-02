// const express = require("express")
// const app = express()

// app.get('/', function(req , res){
//     res.send("Hello world")
// })


// app.listen(3000) // which port to listen






//Try to code a file system based Todo app 


const express = require('express');
const fs = require('fs');
const app = express()
app.use(express.json())



app.get("/todos", (req, res) => {

    const data = fs.readFileSync("todos.json", "utf-8");
    res.send(JSON.parse(data));
});

app.post( "/todos" , (req , res) =>{

    const data = fs.readFileSync("todos.json", "utf-8");
    const todos = JSON.parse(data);

    const newTodo ={
        id: Date.now(),
        title: req.body.title,
        completed: false
    };

    todos.push(newTodo);
    fs.writeFileSync("todos.json", JSON.stringify(todos));

    res.json(newTodo);
});


app.delete("/todos/:id", (req, res)=> {
    
    const id = Number(req.params.id);
    const data = fs.readFileSync("todos.json", "utf-8");
    const todos = JSON.parse(data);
    
    const deleteTodo = todos.filter(todo => todo.id !== id );

    fs.writeFileSync("todos.json", JSON.stringify(deleteTodo));

    res.json( { message: "ToDo deleted"});


    });


    get.put("/todos/:id" (req, res) => {

        const id = Number(req.params.id)
        const data = fs.readFileSync("todos.json" , "utf-8")
        const todos = JSON.parse(data)
        const todo = todos.find(t => t.id === id)
        if (!todo){
            return res.status(404).json( { meassage : " todo not found"});
        }
        todo.completed = true;

        fs.writeFileSync("todos.json", JSON.stringify(todois));
    
        res.json( { message: "Wrote Back" })
    });