
const Namefield = document.getElementById("name");
const NameError = document.getElementById("Nameerror");
Namefield . addEventListener('input',()=>{
    const NamePattern = /^[A-Za-z]+([ '-][A-Za-z]+)*$/;
    if(Namefield.value.length >70 || !NamePattern.test(Namefield.value)){
        NameError.textContent  = "Please Enter Your Name"
    }else{
        NameError.textContent="";
    }
})

//number_validation
const Numberfield = document.getElementById("number");
const Errorfield = document.getElementById("error");
Numberfield.addEventListener('input',()=>{
       const numberPattern = /^\d+$/;
if (Numberfield.value.length !==10 || !numberPattern.test(Numberfield.value)) {
Errorfield.textContent = "Mobile number only 10 digits.";
} else {
Errorfield.textContent = ""; 
}
});

// Email_validation

const Emailfield = document.getElementById("email");
const Emailerror = document.getElementById("emailError")
Emailfield.addEventListener('input',()=>{
    const Emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(Emailfield.value.length < 10 || !Emailpattern.test(Emailfield.value)){
        Emailerror.textContent = "send your email address ";
    }else{
        Emailerror.textContent = "";
    }
})

//message_validation
 const messageField = document.getElementById("message")
 const messageError = document.getElementById("messageerror");
  messageField .addEventListener('input',()=>{
         const messagePattern = /^[A-Za-z0-9\s.,!?'-]+$/;
         if(messageField.value.length >120 || !messagePattern.test(messageField.value)){
                messageError.textContent = "Message cannot exceed 120 characters."
         }else{
            messageError.textContent="";
         }
  } )

  //sumbit_validation
  const submitField = document.getElementById("submit");
  const submitError = document.getElementById("sumbitError");
  submitField .addEventListener('click', async(Event)=>{
    const name = document.getElementById('name').value;
    if (name.trim() === "") {
    submitError.textContent = "Please enter your name";
    return;
}
   
  })

let contactData = {
    name: name,
};

  const response = await fetch("http://localhost:5000/api/contacts", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(contactData)
});
  
