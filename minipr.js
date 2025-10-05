//signup page
document.addEventListener("DOMContentLoaded", function()  {
    let savedItems = []
  //Getting Elements
   let formSignup = document.getElementById("myForm1")
   let usernameSignup = document.getElementById("username")
   let emailSignup = document.getElementById("email")
   let passwordSignup = document.getElementById("password")
   let confirmPasswordSignup = document.getElementById("confirmPassword")
   //Regex
   let usernameRegex = /^[a-zA-Z0-9]{5,15}$/
   let emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/
   let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
   //form submitting
   formSignup.addEventListener("submit",  function(event) {
    event.preventDefault();
     //Values
   let usernameValue = usernameSignup.value.trim()
   let emailValue = emailSignup.value.trim()
   let passwordValue = passwordSignup.value.trim()
   let confirmPasswordValue = confirmPasswordSignup.value.trim()
    //username vali
     let errorsUsername = []
      if (usernameValue === ""){
        errorsUsername = errorsUsername.concat["username"]
        usernameSignup.classList.add("error")
      }
      else if(usernameRegex.test(usernameValue) === false){
        errorsUsername = errorsUsername.concat["usernamenotvalid"]
        usernameSignup.classList.add("notValid")
      }
      else{
        errorsUsername = []
      }
    //email vali
    let errorsEmail = []
      if (emailValue === ""){
        errorsEmail = errorsEmail.concat["email"]
        emailSignup.classList.add("error")
      }
      else if(emailRegex.test(emailValue) === false){
        errorsEmail = errorsEmail.concat["emailnotvalid"]
        emailSignup.classList.add("notValid")
      }
      else{
        errorsEmail = []
      }
    //password vali
      let errorsPassword = []
      if (passwordValue === ""){
        errorsPassword = errorsPassword.concat["password"]
        passwordSignup.classList.add("error")
      }
      else if(passwordRegex.test(passwordValue) === false){
        errorsPassword = errorsPassword.concat["passwordnotvalid"]
         passwordSignup.classList.add("notValid")
      }
      else{
        errorsPassword = []
      }
    //passwordconfirm vali
    let errorsConfirmPassword = []
      if (confirmPasswordValue === ""){
        errorsConfirmPassword = errorsConfirmPassword.concat["confirmpassword"]
        confirmPasswordSignup.classList.add("error")
      }
      else if(confirmPasswordValue != passwordValue){
        errorsConfirmPassword = errorsConfirmPassword.concat["passwordnotvalid"]
        confirmPasswordSignup.classList.add("notValid")
      }
      else{
        errorsConfirmPassword = []
      }
      let overallerrors = []
      overallerrors = overallerrors.concat(errorsConfirmPassword,errorsPassword,errorsEmail,errorsUsername)
      if (overallerrors.length > 0){
        event.preventDefault()
        console.log("hhhhh");
        
      }
      
      else{
        // Array of object .....     
         localStorage.setItem("username" , usernameValue)
         localStorage.setItem("email" , emailValue)
         localStorage.setItem("password" , passwordValue)
        // Go to Login
        window.location.href = "minipr2.html"
      }
   
      
    })
})

