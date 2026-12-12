const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = () => {
  navLinks.classList.toggle("show");
};

// البحث عن الكورسات
const search = document.getElementById("search");
const courses = document.querySelectorAll(
  "#courseList .card, #computerCourseList .card"
);

search.oninput = () => {
  const value = search.value.toLowerCase();

  courses.forEach(course => {
    course.style.display =
      course.innerText.toLowerCase().includes(value)
      ? "block" : "none";
  });
};

// نظام الاختبارات
const questions = [
  {
    q: "ما اللغة المستخدمة لبناء هيكل صفحات الويب؟",
    a: ["HTML", "CSS", "JavaScript", "Python"],
    correct: 0
  },
  {
    q: "ما اللغة المسؤولة عن تنسيق وتصميم صفحات الويب؟",
    a: ["HTML", "CSS", "SQL", "Python"],
    correct: 1
  },
  {
    q: "ما اللغة المستخدمة لإضافة التفاعل إلى الموقع؟",
    a: ["CSS", "HTML", "JavaScript", "PHP"],
    correct: 2
  }
];

let current = 0;
let score = 0;
let answered = false;

const question = document.getElementById("question");
const answers = document.getElementById("answers");
const result = document.getElementById("result");
const next = document.getElementById("nextQuestion");

function showQuestion() {
  answered = false;
  result.textContent = "";
  question.textContent = questions[current].q;
  answers.innerHTML = "";

  questions[current].a.forEach((answer, index) => {
    const btn = document.createElement("button");
    btn.className = "answer";
    btn.textContent = answer;

    btn.onclick = () => {
      if (answered) return;
      answered = true;

      if (index === questions[current].correct) {
        score++;
        result.textContent = "إجابة صحيحة! أحسنت 👏";
        result.style.color = "green";
      } else {
        result.textContent =
          "إجابة غير صحيحة. الإجابة: " +
          questions[current].a[questions[current].correct];
        result.style.color = "red";
      }

      [...answers.children].forEach(b => b.disabled = true);
    };

    answers.appendChild(btn);
  });
}

next.onclick = () => {
  if (!answered) {
    result.textContent = "جاوب على السؤال أولاً.";
    result.style.color = "#d97706";
    return;
  }

  current++;

  if (current === questions.length) {
    question.textContent = "انتهى الاختبار!";
    answers.innerHTML = "";
    result.textContent =
      `نتيجتك ${score} من ${questions.length}`;
    next.textContent = "إعادة الاختبار";
    current = -1;
    return;
  }

  showQuestion();
  next.textContent = "السؤال التالي";
};

showQuestion();