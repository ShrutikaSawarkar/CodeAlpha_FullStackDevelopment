const socket = io();

function sendMessage(){

    let input = document.getElementById("msg");

    socket.emit("message", input.value);

    input.value = "";

}

socket.on("message", (msg)=>{

    let div = document.getElementById("messages");

    div.innerHTML += `<p>${msg}</p>`;

});