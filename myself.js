function sendEmail(){

    const templateParams = {
        name:document.getElementById("name").value,
        email:document.getElementById("email").value,
        //subject:document.querySelector("#subject").value,
        message:document.getElementById("message").value
    };
   
    emailjs
    .send("service_qq4iuxr", "template_ccgojts", templateParams)
    .then(() => alert("Email sent!!").catch(() => alert("Email not sent!!")))
}