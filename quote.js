console.log("java Script is Working");

let quotes = [
    "Love yourself first and everything else falls into line.",
    "Be yourself; everyone else is already taken.",
    "Embrace the glorious mess that you are.",
    "Attitude is the 'little' thing that makes a big difference.",
    "If I cannot do great things, I can do small things in a great way.",
    "Before anything else, preparation is the key to success.",
    "In the middle of every difficulty lies opportunity.",
    "Be the change that you wish to see in the world",
    "You get what you give.",
    "If what you have done yesterday still looks big to you, you haven't done much today",
    "Believe you can and you're halfway there.",
    "Never limit yourself because of others’ limited imagination; never limit others because of your own limited imagination",
    "Never allow a person to tell you no who doesn’t have the power to say yes.",
    "Go confidently in the direction of your dreams. Live the life you have imagined."

];

// SPLASH 
setTimeout (() => {
    document.getElementById("splash").style.display = "none";
    document.getElementById("app").style.display = "flex";
}, 2000);

// QUOTES 
function generateQuote () {
    let quoteElement = document.getElementById("quote");

    quoteElement.classList.add("fade-out");

    setTimeout (() => {
        let randomIndex = Math.floor(Math.random() * quotes.length);
        quoteElement.innerText = quotes[randomIndex];
        quoteElement.classList.remove("fade-out");
    }, 500);
}

// COPY 
function copyQuote () {
    let text = document.getElementById("quote").innerText;
    navigator.clipboard.writeText(text);
    alert("quote copied!");
}

// TIME 
function updateTime() {
    let now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes().toString().padStart(2,"0");
    document.getElementById("time").innerText = hours + ":" + minutes;
}

setInterval(updateTime, 1000);
updateTime();