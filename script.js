function scrollToSection() {
    document.getElementById("features").scrollIntoView({
        behavior: "smooth"
    });
}

const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML="☀";
    }else{
        themeBtn.innerHTML="🌙";
    }

}

function sendMessage(){

const input=document.getElementById("userInput");

const messages=document.getElementById("messages");

let text=input.value.trim();

if(text==="") return;

messages.innerHTML+=`
<div class="user">${text}</div>
`;

let reply="";

text=text.toLowerCase();

if(text.includes("math")){

reply="Practice one problem every day to improve your math skills.";

}
else if(text.includes("science")){

reply="Science becomes easier with diagrams and experiments.";

}
else if(text.includes("programming")){

reply="Start with HTML, CSS, JavaScript, then learn Python.";

}
else if(text.includes("exam")){

reply="Revise regularly and solve previous year question papers.";

}
else{

reply="That's a great question! An AI assistant could provide a detailed explanation here.";

}

setTimeout(()=>{

messages.innerHTML+=`
<div class="bot">${reply}</div>
`;

messages.scrollTop=messages.scrollHeight;

},500);

input.value="";

}