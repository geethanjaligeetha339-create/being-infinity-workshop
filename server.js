const express = require("express");
const app = express();
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.use(express.json());

const users=[
    {
    "id":1,
    "name":"John Doe",
    "image":"john.png",
    "gender":"Male"
    },
    {
    "id":2,
    "name":"Jane Doe",
    "image":"jane.png",
    "gender":"Female"
    }
];
var newId=3;
app.get("/api/users",function(req,res){
    if(users.length==0){
    res.status(200).json(users)({
     "message":"0 users found"   
    })
}
res.status(200).json(users);
   

});
app.get("/api/users/randomUser",function(req,res){
    const randomIndex=Math.floor(Math.random()*users.length);
     return res.status(200).json(users[randomIndex]);

});

app.get("/api/users/:id",function(req,res){
    var id = Number(req.params.id);
    var index = findIndex(id);
    if(index == -1){
      return  res.status(400).json({"message":"user are not found"});

    }
     return res.status(200).json(users[index]);

});
function findIndex(id)
{
    for(var i=0;i<users.length;i++){
        if(users[i].id==id){
            return i;
        }
    }
    return -1;
}


app.post("/api/users",function(req,res){
    // console.log(req.body);
    // return res.json( {});
    if(!req.body.name){
       return res.status(400).json({"message":"name is required"})
    }
    if(!req.body.gender){
       return res.status(400).json({"message":"gender"})
    }
    if(!req.body.image){
      return  res.status(400).json({"message":"image"})
    }




const newUser={
    "id":newId++,
    "name":req.body.name,
    "gender":req.body.gender,
    "image":req.body.image
}
users.push(newUser);
return res.status(201).json({
    "message":"User Created Successfully",
    newUser
})
});
app.patch("/api/users/:id",function(req,res){
    var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({
            "message":"user Not Found"

        });
    }
    if(req.body.name){
        users[index].name=req.body.name;
    }
    if(req.body.gender){
        users[index].gender=req.body.gender;
    }
    if(req.body.image){
        users[index].image=req.body.image;
    }
    return res.status(200).json({
        "message":"user updated successfully",
        "updated":users[index]
    })
});
app.delete("/api/users/:id",function(req,res){
     var id=Number(req.params.id);
    var index=findIndex(id);
    if(index==-1){
        return res.status(404).json({
            "message":"user Not Found"

        });
    }
    users.splice(index,1);
    return res.status(200).json({
        "message":"User Deleted Successfully",
        deleteUser
    })
    
});




app.listen(port,function(){
    console.log("server running on port:http://localhost:",port);
});