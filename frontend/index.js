// alert("Hello!");
const users=[
    {
        "user" : "John Doe",
        "img" : "john.png",
        "gender" : "Male" 
    },
    {
        "user" : "Jane Doe",
        "img" : "jane.png",
        "gender" : "Female" 
    }

]
var curId=1;
function toggleUser(){
    curId=(curId+1)%users.length;
    const userName=document.getElementById("user_name");
    userName.innerHTML=users[curId].user;
    const userImg=document.getElementById("user_img");
    userImg.src=users[curId].img;
    const userGender=document.getElementById("user_gender");
    userGender.innerHTML=users[curId].gender;
}

function randomUser(){
    
}