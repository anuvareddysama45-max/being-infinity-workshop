// alert("Hello, World!");

var users=[
    {
        "name": "john Doe",
        "gender": "male",
        "image": "john.png"
    },
    {  
        "name": "jane Doe",
        "gender":"female",
        "image":"jane.png"
    }
];

var currid=0; 

function toggleuser(){
    currid=1-currid;

    var userName=document.getElementById("user-name");
    var userGender=document.getElementById("user-gender");
    var userImage=document.getElementById ("user-image");

    userName.innerHTML=users[currid].name;
    userGender.innerHTML=users[currid].gender;
    userImage.src=users[currid].image;

}

function randomuser(){
    fetch("https'://randomiuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var username=document.getAnimationsByid("user-name");
        var userImage=document.getElementById ("user-image");
        var userImage=document.getElementById ("user-image");

        userName.innerHTML=data.results[0].name.first+" "+data.results[0].name;
        usergender.innerHTML=data.results[0].gender;
        userimage.src=data.results[0].picture.large;


    })

    .catch(function(err){
        console.error("Error fetching random user:"+ err);
    })
}