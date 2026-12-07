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

function findIndex(id){
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}

app.get("/api/users/randomuser",function(req,res){
    if(!users || users.length==0){
        res.status(404).json({
            "Message":"No users found"
        })
    }
    const index=Math.floor(Math.random()*users.length);
    res.status(200).json(users[index]);
})

app.get("/api/users/:id",function(req,res){
    const id=req.params.id;
    const index=findIndex(id);
    if(index==-1){
        res.status(404).json({
            "Message":"User not found"
        });
        return;
    }
    res.status(200).json(users[index]);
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

app.patch("/api/users/:id",function(req,res){
    const id=req.params.id;
    const index=findIndex(id);
    if(index==-1){
        res.status(404).json({
            "Message":"User not found"
        });
        return;
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    res.status(200).json({
        "Message":"User updated successfully",
        "User":users[index]
    });
});

app.delete("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        res.status(404).json({
            "Message":"User not found"
        })
    }
    users.splice(index,1);
    res.status(200).json({
        "Message":"User deleted successfully"
    })
});

app.listen(port, function(){
    console.log(`Server is running on port: http://localhost:${port}`);
});