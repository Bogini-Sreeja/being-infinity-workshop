var users=[
    {
        "name":"John Doe",
        "Gender":"Male",
        "image":"john.png"
    },
    {
        "name":"Jane Doe",
        "Gender":"Female",
        "image":"jane.png"
    }
]
var currId=0;
function toggleUser(){
    currId=(currId+1)%users.length;
    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-Gender");
    var userImage=document.getElementById("user-image");
    userImage.src=users[currId].image;
    userName.innerHTML=users[currId].name;
    userGender.innerHTML=users[currId].Gender;
}
function randomUser(){
    fetch("https://randomuser.me/api")
        .then(function(res){
            return res.json()
        }
    )
    .then(function(data){
        var userName=document.getElementById("user-name");
        var userGender=document.getElementById("user-Gender");
        var userImage=document.getElementById("user-image");
        userImage.src=data.results[0].picture.large;
        userGender.innerHTML=data.results[0].name.first+" "+data.results[0].name.last;
        userName.innerHTML=data.results[0].gender;

    })
    .catch(function(err)
{
    console.log(err);
})
}
function myRandomUser(){
    fetch("/api/users/randomuser")
        .then(function(res){
            return res.json()}
        )
    .then(function(data){
        var userName=document.getElementById("user-name");
        var userGender=document.getElementById("user-Gender");
        var userImage=document.getElementById("user-image");
         userImage.src=data.image;
        userGender.innerHTML=data.name;
        userName.innerHTML=data.gender;
    })
    .catch(function(err)
{
    console.log(err);
})
}