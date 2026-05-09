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

    // Change to cut cake video
    video.loop = false;
    video.src = "static/cut_cake.mp4";
    video.load();
    video.play();

    // Play cutting sound
    document.getElementById("cutSound").play();

    // Show envelope
    document.getElementById("envelope").style.display = "flex";

    // Balloons
    launchBalloons();

    // Sprinkles from top
    launchSprinkles();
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

function launchSprinkles() {
    const container = document.getElementById("sprinkleContainer");

    for (let i = 0; i < 50; i++) {
        let s = document.createElement("div");
        s.className = "sprinkle";

        // Random horizontal position
        s.style.left = Math.random() * 100 + "%";

        // Random animation duration
        let duration = 1.5 + Math.random() * 1.5; // 1.5s - 3s
        s.style.animationDuration = duration + "s";

        container.appendChild(s);

        // Remove sprinkle after animation
        setTimeout(() => {
            s.remove();
        }, duration * 1000);
    }
}

// Letter
function openLetter() {
    document.getElementById("letter").style.display = "block";

    let music = document.getElementById("bgMusic");
    music.volume = 0.5;
    music.play();

    let text = "Dear Nidhi...\nYou are one of the special person in my life 💖\ni really appreciate your friendship\nI may be far away from you today, but trust me, my wishes are right there beside you. 🌍💫\nMissing the fun today, but sending you the biggest virtual hug and lots of happiness. 🤗\ni hope you'll like it\nonce again Happy Birthday 🎂✨ \nWith lots of love and best wishes\n~vivek ";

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


let currentIndex = 1;
const totalPhotos = 8; // total number of photos

function showPhotos() {
    document.getElementById("photoSection").style.display = "block";
    const slide = document.getElementById("slide");

    setInterval(() => {
        currentIndex++;
        if (currentIndex > totalPhotos) currentIndex = 1;
        slide.src = slide.getAttribute("data-img" + currentIndex);
    }, 2000); // change photo every 2.5 seconds
}