const express=require("express");
const app=express();
const port=process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());

const users=[
    {
        "id":1,
        "name" : "John Doe",
        "image" : "john.png",
        "gender" : "Male" 
    },
    {
        "id":2,
        "name" : "Jane Doe",
        "image" : "jane.png",
        "gender" : "Female" 
    }
]

app.get("/api/users",function(req,res){
    if(users.length==0){
        res.status(200).json({
            "Message":"No users found"
        })
    }
    res.status(200).json(users);
});

app.post("/api/users",function(req,res){
    if(!req.body.name){
        res.status(400).json({
            "Message":"Name is required"
        });
        return;
    }
    if(!req.body.image){
        res.status(400).json({
            "Message":"Image is required"
        });
        return;
    }
    if(!req.body.gender){
        res.status(400).json({
            "Message":"Gender is required"
        });
        return;
    }
    const newUser={
        "id": users.length+1,
        "name": req.body.name,
        "image": req.body.image,
        "gender": req.body.gender
    };
    users.push(newUser);
    res.status(201).json({
        "Message":"User added successfully",
        "User":newUser
    });

});

app.listen(port, function(){
    console.log(`Server is running on port: http://localhost:${port}`);
});