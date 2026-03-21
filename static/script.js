// Chat
let messages = [
    { text: "Hi Nidhi 😊", side: "left" },
    { text: "I wanted to tell you something...", side: "right" },
    { text: "You are very special 💖", side: "right" },
    { text: "Happy Birthday 🎂✨", side: "left" }
];

let i = 0;

function typeMessage(element, text, speed = 40) {
    let j = 0;
    function typing() {
        if (j < text.length) {
            element.innerHTML += text[j];
            j++;
            setTimeout(typing, speed);
        }
    }
    typing();
}

function showChat() {
    if (i >= messages.length) return;

    let chatBox = document.getElementById("chatBox");

    // typing indicator
    let typing = document.createElement("div");
    typing.className = "typing";
    typing.innerText = "typing...";
    chatBox.appendChild(typing);

    setTimeout(() => {
        typing.remove();

        let msg = document.createElement("div");
        msg.className = "message " + messages[i].side;
        chatBox.appendChild(msg);

        // typing effect inside bubble
        typeMessage(msg, messages[i].text);

        i++;
        setTimeout(showChat, 1500);

    }, 1000);
}

showChat();

// Cake
function cutCake() {
    let video = document.getElementById("cakeVideo");

    // Stop loop for new video
    video.loop = false;

    // Change to cut cake video
    video.src = "static/cut_cake.mp4";

    // Reload + play
    video.load();
    video.play();

    // Play sound
    document.getElementById("cutSound").play();

    // Show envelope
    document.getElementById("envelope").style.display = "flex";

    // Balloons 🎈
    launchBalloons();
}

function launchBalloons() {
    let container = document.getElementById("balloonContainer");

    for (let i = 0; i < 20; i++) {
        let b = document.createElement("div");
        b.className = "balloon";

        // random position
        b.style.left = Math.random() * 100 + "%";

        // random speed
        b.style.animationDuration = (4 + Math.random() * 3) + "s";

        container.appendChild(b);

        // remove after animation
        setTimeout(() => {
            b.remove();
        }, 7000);
    }
}

// Letter
function openLetter() {
    document.getElementById("letter").style.display = "block";

    let music = document.getElementById("bgMusic");
    music.volume = 0.5;
    music.play();

    let text = "Dear Nidhi,\nYou are my favorite person 💖\nHappy Birthday 🎂✨";

    let target = document.getElementById("typedText");
    target.innerHTML = "";

    let i = 0;

    function typeLetter() {
        if (i < text.length) {
            target.innerHTML += (text[i] === "\n" ? "<br>" : text[i]);
            i++;
            setTimeout(typeLetter, 40);
        }
    }

    typeLetter();
}

// Final Surprise
function finalSurprise() {
    document.getElementById("finalMsg").innerText =
        "💖 Our beautiful memories 💖";

    document.getElementById("photoSection").style.display = "block";

    startSlideshow();
}

// Slideshow
let images = [
    "static/images/img1.jpg",
    "static/images/img2.jpg",
    "static/images/img3.jpg"
];

let index = 0;

function startSlideshow() {
    setInterval(() => {
        index = (index + 1) % images.length;
        document.getElementById("slide").src = images[index];
    }, 2000);
}