function scrollToSection(id){
    document.getElementById(id).scrollIntoView({
        behavior:"smooth"
    });
}

// Typing Effect
const text="Pursuing B.E. in Information Technology | Web Developer | AI Enthusiast";
let i=0;

function typing(){
    if(i<text.length){
        document.querySelector(".typing").innerHTML+=text.charAt(i);
        i++;
        setTimeout(typing,40);
    }
}

typing();