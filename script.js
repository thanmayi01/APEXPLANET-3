// Quiz Functionality
let score = 0;
let answered = 0;

function checkAnswer(button, isCorrect) {
  answered++;
  if (isCorrect) {
    score++;
    button.style.background = "green";
  } else {
    button.style.background = "red";
  }
  button.disabled = true;

  if (answered === 3) {
    document.getElementById("quizResult").textContent =
      `Quiz Completed ✅ | Score: ${score}/3`;
  }
}

// API Fetch - Joke
async function getJoke() {
  let display = document.getElementById("jokeDisplay");
  display.textContent = "Loading joke... 😂";

  try {
    let res = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await res.json();
    display.textContent = `${data.setup} — ${data.punchline}`;
  } catch (err) {
    display.textContent = "Failed to fetch joke. Try again!";
  }
}
