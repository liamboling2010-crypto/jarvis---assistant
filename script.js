
const startButton = document.getElementById("start");
const sendButton = document.getElementById("send");
const message = document.getElementById("message");
const commandInput = document.getElementById("command");

function speak(text) {
  const voice = new SpeechSynthesisUtterance(text);
  voice.lang = "en-GB";
  voice.rate = 0.95;
  speechSynthesis.cancel();
  speechSynthesis.speak(voice);
}

function respond(command) {
  const text = command.toLowerCase();
  let answer;

  if (text.includes("hello") || text.includes("hey")) {
    answer = "Good evening, sir. How may I assist you?";
  } else if (text.includes("your name")) {
    answer = "I am JARVIS, your personal assistant.";
  } else if (text.includes("time")) {
    answer = "The current time is " +
      new Date().toLocaleTimeString();
  } else if (text.includes("date")) {
    answer = "Today is " +
      new Date().toLocaleDateString();
  } else if (text.includes("who are you")) {
    answer = "I am your personal artificial intelligence assistant.";
  } else {
    answer = "I heard you say " + command +
      ". My advanced intelligence system is still being developed.";
  }

  message.textContent = answer;
  speak(answer);
}

sendButton.addEventListener("click", () => {
  if (commandInput.value.trim()) {
    respond(commandInput.value);
    commandInput.value = "";
  }
});

startButton.addEventListener("click", () => {
  const Recognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

  if (!Recognition) {
    message.textContent =
      "Voice recognition is unavailable in this browser.";
    return;
  }

  const recognition = new Recognition();
  recognition.lang = "en-US";

  message.textContent = "Listening, sir...";

  recognition.onresult = (event) => {
    respond(event.results[0][0].transcript);
  };

  recognition.onerror = () => {
    message.textContent = "I couldn't hear you. Please try again.";
  };

  recognition.start();
});
