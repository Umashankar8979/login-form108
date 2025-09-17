document.getElementById("login-system").addEventListener("submit",function(radhe){
    radhe.preventDefault();
    let msg  = document.getElementById("msg")
    msg.textContent = "Login successful";
    msg.style.color = "green";
    msg.style.fontWeight = "bold";
    msg.style.textAlign = "center";
})
setTimeout(() => {
    msg.textContent = "";
}, 2000);