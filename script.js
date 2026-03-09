function login(){

let user=document.getElementById("username").value;
let pass=document.getElementById("password").value;

if(user==="admin" && pass==="1234"){

document.getElementById("loginPage").style.display="none";
document.getElementById("homePage").style.display="flex";

}
else{
document.getElementById("msg").innerText="Wrong username or password";
}

}