//login page
let formLogin = document.getElementById("myForm2")
let usernameLogin = document.getElementById("usernameLogin")
let emailLogin = document.getElementById("emailLogin")
let passwordLogin = document.getElementById("passwordLogin")
formLogin.addEventListener("submit",function(event){
let usernameLoginValue = usernameLogin.value.trim()
let emailLoginValue = emailLogin.value.trim()
let passwordLogiinValue = passwordLogin.value.trim()
let errorsLoginUsername = []
if(usernameLoginValue != localStorage.getItem("username")){
  errorsLoginUsername = errorsLoginUsername.concat("dontmatch")
  usernameLogin.classList.add("error")
}
else{
  errorsLoginUsername = []
  usernameLogin.classList.remove("error")
}
let errorsLoginEmail = []
if(emailLoginValue != localStorage.getItem("email")){
  errorsLoginEmail = errorsLoginEmail.concat("dontmatch")
  emailLogin.classList.add("error")
}
else{
  errorsLoginEmail = []
   emailLogin.classList.remove("error")
}
let errorsLoginPassword = []
if(passwordLogiinValue != localStorage.getItem("password")){
  errorsLoginPassword = errorsLoginPassword.concat("dontmatch")
  passwordLogin.classList.add("error")

}
else{
  errorsLoginPassword = []
  passwordLogin.classList.remove("error")
}
let errorsLogin = []
errorsLogin = errorsLogin.concat(errorsLoginEmail,errorsLoginUsername,errorsLoginPassword)

if (errorsLogin.length > 0){
  event.preventDefault()
  console.log("hhhhhh")
}
else {
window.location.href = "minipr3.html"
console.log("yyyyyy")
}
})
