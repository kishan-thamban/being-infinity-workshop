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
    const url="https://randomuser.me/api/";
    fetch(url)
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userGender=document.getElementById("user_gender");
        userGender.innerHTML=data.results[0].gender.charAt(0).toUpperCase() + data.results[0].gender.slice(1);
        const userName=document.getElementById("user_name");
        userName.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
        const userImg=document.getElementById("user_img");
        userImg.src=data.results[0].picture.large;
    })
}