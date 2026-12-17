let currentSlide = 0;

function showSlide(index) {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  if (slides.length === 0) {
    console.error("No slides found!");
    return;
  }

  currentSlide = (index + slides.length) % slides.length;
  console.log("Showing slide:", currentSlide + 1);

  slides.forEach(slide => {
    slide.classList.remove("active");
  });

  dots.forEach(dot => {
    dot.classList.remove("active");
  });

  slides[currentSlide].classList.add("active");

  if (dots[currentSlide]) {
    dots[currentSlide].classList.add("active");
  }
}

function changeSlide(direction) {
  showSlide(currentSlide + direction);
}

// Automatically change every 5 seconds
document.addEventListener("DOMContentLoaded", () => {
  showSlide(0);

  setInterval(() => {
    changeSlide(1);
  }, 5000);
});

// ===================================
// AI IMAGE QUIZ
// ===================================


const questions = [
  {
    image: "images/AI1.jpg",
    answer: "ai",
    explanation: "This image is AI-generated."
  },
  {
    image: "images/AI2.jpg",
    answer: "real",
    explanation: "This image is real."
  },
  {
    image: "images/AI3.jpg",
    answer: "real",
    explanation: "This image is real."
  },
  {
    image: "images/AI4.jpg",
    answer: "ai",
    explanation: "This image is AI-generated."
  },
  {
    image: "images/AI5.jpg",
    answer: "real",
    explanation: "This image is real."
  },
  {
    image: "images/AI6.jpg",
    answer: "ai",
    explanation: "This image is AI-generated."
  },
  {
    image: "images/AI7.jpg",
    answer: "real",
    explanation: "This image is real."
  }
];


let currentQuestion = 0;
let score = 0;


// Check the selected answer
function checkAnswer(choice) {

  const correct = questions[currentQuestion].answer;

  document.querySelectorAll("#answers button").forEach(button => {
    button.disabled = true;
  });

  if (choice === correct) {
    score++;

    document.getElementById("feedback").textContent =
      "Correct! " + questions[currentQuestion].explanation;

  } else {

    document.getElementById("feedback").textContent =
      "Not quite! " + questions[currentQuestion].explanation;
  }

  document.getElementById("next-button").hidden = false;
}


// Move to the next question
function nextQuestion() {

  currentQuestion++;

  if (currentQuestion >= questions.length) {

    document.getElementById("quiz-container").hidden = true;

    document.getElementById("final-score").hidden = false;

    document.getElementById("final-score").textContent =
      "You scored " + score + " out of " + questions.length + "!";

    return;
  }

  document.getElementById("question-number").textContent =
    "Question " + (currentQuestion + 1) + " of " + questions.length;

  document.getElementById("quiz-image").src =
    questions[currentQuestion].image;

  document.getElementById("feedback").textContent = "";

  document.getElementById("next-button").hidden = true;

  document.querySelectorAll("#answers button").forEach(button => {
    button.disabled = false;
  });

}
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
document.querySelector(this.getAttribute('href')).scrollIntoView({
behavior: 'smooth'
});
});
});

const backToTop = document.createElement('button');
backToTop.innerText = '↑ Top';
backToTop.style.position = 'fixed';
backToTop.style.bottom = '20px';
backToTop.style.right = '20px';
backToTop.style.display = 'none';
backToTop.style.padding = '10px';
backToTop.style.cursor = 'pointer';
document.body.appendChild(backToTop);
window.addEventListener('scroll', () => {
backToTop.style.display = window.scrollY > 200 ? 'block' : 'none';
});
backToTop.addEventListener('click', () => {
window.scrollTo({ top: 0, behavior: 'smooth' });
});
