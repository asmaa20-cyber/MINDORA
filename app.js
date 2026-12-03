
const languageBtn = document.getElementById("languageBtn");
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.querySelector(".sidebar");
const quizBtn = document.getElementById("quizBtn");
const helpBtn = document.getElementById("helpBtn");

let currentLanguage = "ar";

// القائمة الجانبية
menuToggle.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

// إغلاق القائمة بعد اختيار صفحة
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach(item => {
      item.classList.remove("active");
    });

    link.classList.add("active");
    sidebar.classList.remove("open");
  });
});

// تغيير اللغة
const translations = {
  en: {
    welcome: "Welcome back 👋",
    subtitle: "Get ready to achieve a new goal today",
    menu: "MAIN MENU",
    home: "Home",
    courses: "Courses",
    tasks: "Tasks",
    progress: "My Progress",
    quizzes: "Quizzes",
    help: "Need Help?",
    helpText: "We are here to help you on your learning journey.",
    contact: "Contact Us",
    eyebrow: "YOUR LEARNING JOURNEY",
    heroTitle: "Learn Smarter,<br><span>Achieve Your Dreams.</span>",
    heroText: "Every step you learn today brings you closer to your future.",
    discover: "Explore Courses ←",
    stat1: "Enrolled Courses",
    stat2: "Learning Hours",
    stat3: "Overall Progress",
    stat4: "Your current courses",
    stat5: "Total learning hours",
    stat6: "You are doing great",
    keep: "KEEP LEARNING",
    courseTitle: "Your Courses",
    all: "View All ←",
    tech: "Technology",
    techTitle: "Digital Technology Basics",
    techText: "Discover the foundations of the digital world.",
    skills: "Skills",
    skillsTitle: "Effective Learning Skills",
    skillsText: "Improve your skills and manage your time.",
    programming: "Programming",
    programmingTitle: "Introduction to Programming",
    programmingText: "Start your journey into programming.",
    daily: "YOUR DAILY PLAN",
    dailyTitle: "Your Daily Tasks",
    task1: "Review the first lecture",
    task2: "Complete the practice quiz",
    task3: "Read the second unit",
    test: "TEST YOUR KNOWLEDGE",
    challenge: "Ready for a Challenge?",
    challengeText: "Test your knowledge and discover your progress.",
    start: "Start Quiz Now ←",
    footer: "© 2026 MINDORA — Learn. Explore. Master."
  },

  ar: {}
};

// تحويل عناصر الصفحة
function changeLanguage(lang) {
  const t = translations[lang];

  document.body.classList.toggle("english", lang === "en");
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "en" ? "ltr" : "rtl";

  languageBtn.textContent = lang === "en" ? "AR" : "EN";

  const text = (selector, value) => {
    const el = document.querySelector(selector);
    if (el) el.textContent = value;
  };

  text(".welcome span", t.welcome);
  text(".welcome small", t.subtitle);
  text(".menu-label", t.menu);

  const navLinks = document.querySelectorAll(".nav-link");
  [t.home, t.courses, t.tasks, t.progress, t.quizzes].forEach((value, i) => {
    navLinks[i].querySelector("span").textContent = value;
  });

  text(".help-card h3", t.help);
  text(".help-card p", t.helpText);
  text("#helpBtn", t.contact);

  text(".hero .eyebrow", t.eyebrow);
  document.querySelector(".hero h1").innerHTML = t.heroTitle;
  text(".hero p", t.heroText);
  text(".primary-btn", t.discover);

  const stats = document.querySelectorAll(".stat-card span");
  const statNotes = document.querySelectorAll(".stat-card small");

  [t.stat1, t.stat2, t.stat3].forEach((value, i) => {
    stats[i].textContent = value;
  });

  [t.stat4, t.stat5, t.stat6].forEach((value, i) => {
    statNotes[i].textContent = value;
  });

  text(".section-heading .eyebrow", t.keep);
  text(".section-heading h2", t.courseTitle);
  text(".section-heading a", t.all);

  const categories = document.querySelectorAll(".course-category");
  [t.tech, t.skills, t.programming].forEach((value, i) => {
    categories[i].textContent = value;
  });

  const courseTitles = document.querySelectorAll(".course-card h3");
  [t.techTitle, t.skillsTitle, t.programmingTitle].forEach((value, i) => {
    courseTitles[i].textContent = value;
  });

  const courseTexts = document.querySelectorAll(".course-card p");
  [t.techText, t.skillsText, t.programmingText].forEach((value, i) => {
    courseTexts[i].textContent = value;
  });

  const headings = document.querySelectorAll(".section-heading h2");
  headings[1].textContent = t.dailyTitle;

  const tasks = document.querySelectorAll(".task-item span");
  [t.task1, t.task2, t.task3].forEach((value, i) => {
    tasks[i].textContent = value;
  });

  text(".quiz-banner .eyebrow", t.test);
  text(".quiz-banner h2", t.challenge);
  text(".quiz-banner p", t.challengeText);
  text("#quizBtn", t.start);
  text("footer", t.footer);
}

languageBtn.addEventListener("click", () => {
  currentLanguage = currentLanguage === "ar" ? "en" : "ar";

  if (currentLanguage === "en") {
    changeLanguage("en");
  } else {
    location.reload();
  }
});

// الاختبار التدريبي
quizBtn.addEventListener("click", () => {
  const answer = prompt(
    currentLanguage === "ar"
      ? "اختبار سريع: ما اللغة المستخدمة لتنسيق صفحات الويب؟\n1- HTML\n2- CSS\n3- JavaScript"
      : "Quick quiz: Which language is used to style web pages?\n1- HTML\n2- CSS\n3- JavaScript"
  );

  if (answer === null) return;

  const correct = answer.trim() === "2";

  alert(
    correct
      ? (currentLanguage === "ar" ? "إجابة صحيحة! أحسنت 🎉" : "Correct answer! Well done 🎉")
      : (currentLanguage === "ar" ? "حاول مرة أخرى! الإجابة الصحيحة هي CSS." : "Try again! The correct answer is CSS.")
  );
});

// المساعدة
helpBtn.addEventListener("click", () => {
  alert(
    currentLanguage === "ar"
      ? "أهلاً بك في MINDORA! نحن سعداء بمساعدتك."
      : "Welcome to MINDORA! We are happy to help you."
  );
});
const courseContent = {
  programming: {
    title: "أساسيات البرمجة",
    description: "ابدئي رحلتك في عالم البرمجة.",
    lessons: [
      "مقدمة في البرمجة",
      "لغات البرمجة",
      "المتغيرات وأنواع البيانات",
      "الشروط",
      "الحلقات التكرارية"
    ]
  },
  web: {
    title: "تصميم مواقع الويب",
    description: "تعلمي بناء صفحات الويب.",
    lessons: [
      "مقدمة في HTML",
      "العناصر والعناوين",
      "تنسيق الصفحات باستخدام CSS",
      "مقدمة في JavaScript",
      "إنشاء أول موقع"
    ]
  },
  ai: {
    title: "الذكاء الاصطناعي",
    description: "تعرفي على الذكاء الاصطناعي وتطبيقاته.",
    lessons: [
      "ما هو الذكاء الاصطناعي؟",
      "أنواع الذكاء الاصطناعي",
      "التعلم الآلي",
      "أدوات الذكاء الاصطناعي",
      "الذكاء الاصطناعي في التعليم"
    ]
  },
  security: {
    title: "الأمن السيبراني",
    description: "تعلمي حماية المعلومات والبيانات.",
    lessons: [
      "مفهوم الأمن السيبراني",
      "كلمات المرور الآمنة",
      "التصيد الإلكتروني",
      "حماية البيانات",
      "الأمان أثناء التصفح"
    ]
  },
  design: {
    title: "التصميم الجرافيكي",
    description: "اكتشفي أساسيات التصميم الرقمي.",
    lessons: [
      "مبادئ التصميم",
      "الألوان والتناسق",
      "الخطوط",
      "التصميم باستخدام Canva",
      "إنشاء تصميم احترافي"
    ]
  },
  education: {
    title: "تكنولوجيا التعليم",
    description: "اكتشفي توظيف التكنولوجيا في التعليم.",
    lessons: [
      "مفهوم تكنولوجيا التعليم",
      "الوسائل التعليمية الرقمية",
      "التعلم الإلكتروني",
      "الفصول الافتراضية",
      "تصميم المحتوى التعليمي"
    ]
  }
};

function openCourse(courseId) {
  const course = courseContent[courseId];

  if (!course) return;

  const lessonsList = course.lessons
    .map((lesson, index) =>
      `<li>
        <button class="lesson-button"
          onclick="openLesson('${lesson}')">
          <span>${index + 1}.</span> ${lesson} ←
        </button>
      </li>`
    )
    .join("");

  const oldPage = document.getElementById("course-details");
  if (oldPage) oldPage.remove();

  const page = document.createElement("section");
  page.id = "course-details";
  page.className = "course-details";
  page.innerHTML = `
    <button class="back-button" onclick="document.getElementById('course-details').remove()">
      ← العودة للمقررات
    </button>
    <h2>${course.title}</h2>
    <p>${course.description}</p>
    <h3>محتويات المقرر</h3>
<ul>${lessonsList}</ul>

<button class="back-button" onclick="openMindoraQuiz()">
  📝 ابدأ الاختبار
</button>
  `;

  document.body.appendChild(page);
  page.scrollIntoView({ behavior: "smooth" });
}
const lessonExplanations = {
  "مقدمة في البرمجة": {
    title: "مقدمة في البرمجة",
    content: `
      <h3>ما هي البرمجة؟</h3>
      <p>البرمجة هي عملية كتابة تعليمات وأوامر للحاسوب حتى ينفذ مهام محددة.</p>

      <h3>لماذا نتعلم البرمجة؟</h3>
      <ul>
        <li>إنشاء المواقع والتطبيقات.</li>
        <li>حل المشكلات بطريقة منطقية.</li>
        <li>تطوير الألعاب والبرامج.</li>
        <li>فهم التكنولوجيا الحديثة.</li>
      </ul>

      <h3>مثال بسيط</h3>
      <p>عندما نطلب من الحاسوب جمع رقمين، نكتب له تعليمات توضح الرقمين والعملية المطلوبة.</p>

      <h3>اختبر فهمك</h3>
      <p>ما الهدف الأساسي من البرمجة؟</p>
      <button onclick="checkLessonAnswer('correct')">إعطاء الحاسوب تعليمات</button>
      <button onclick="checkLessonAnswer('wrong')">تغيير شكل الشاشة فقط</button>
      <p id="lesson-feedback"></p>
    `
  }
};

function openLesson(lessonName) {
  const lesson = lessonExplanations[lessonName];

  if (!lesson) {
    alert("شرح هذا الدرس سيتم إضافته قريبًا.");
    return;
  }

  let oldLesson = document.getElementById("lesson-page");
  if (oldLesson) oldLesson.remove();

  const lessonPage = document.createElement("section");
  lessonPage.id = "lesson-page";
  lessonPage.className = "course-details";

  lessonPage.innerHTML = `
    <button class="back-button" onclick="document.getElementById('lesson-page').remove()">
      ← العودة للدروس
    </button>
    <h2>${lesson.title}</h2>
    ${lesson.content}
  `;

  document.body.appendChild(lessonPage);
  lessonPage.scrollIntoView({ behavior: "smooth" });
}

function checkLessonAnswer(answer) {
  const feedback = document.getElementById("lesson-feedback");

  if (answer === "correct") {
    feedback.textContent = "إجابة صحيحة! أحسنتِ 🎉";
    feedback.style.color = "#10b981";
  } else {
    feedback.textContent = "حاولي مرة أخرى 💚";
    feedback.style.color = "#f87171";
  }
}
const mindoraQuiz = [
  {
    question: "ما المقصود بالبرمجة؟",
    answers: [
      "كتابة تعليمات للحاسوب",
      "تصميم الصور فقط",
      "تصفح الإنترنت"
    ],
    correct: 0
  },
  {
    question: "أي لغة تُستخدم لبناء هيكل صفحات الويب؟",
    answers: ["Python", "HTML", "Java"],
    correct: 1
  },
  {
    question: "ما المقصود بالذكاء الاصطناعي؟",
    answers: [
      "قدرة الأنظمة على تنفيذ مهام تتطلب ذكاءً",
      "نوع من أنواع الشاشات",
      "برنامج للرسم فقط"
    ],
    correct: 0
  }
];

function openMindoraQuiz() {
  let oldQuiz = document.getElementById("mindora-quiz");
  if (oldQuiz) oldQuiz.remove();

  let quiz = document.createElement("section");
  quiz.id = "mindora-quiz";
  quiz.className = "course-details";

  quiz.innerHTML = `
    <button class="back-button"
      onclick="document.getElementById('mindora-quiz').remove()">
      ← إغلاق الاختبار
    </button>
    <h2>اختبار MINDORA</h2>
    <div id="quiz-content"></div>
    <button class="back-button" onclick="finishMindoraQuiz()">
      إنهاء الاختبار
    </button>
    <p id="quiz-result"></p>
  `;

  document.body.appendChild(quiz);

  window.quizAnswers = {};

  document.getElementById("quiz-content").innerHTML =
    mindoraQuiz.map((q, i) => `
      <div class="quiz-question">
        <h3>${i + 1}. ${q.question}</h3>
        ${q.answers.map((answer, j) => `
          <label style="display:block; margin:12px 0; color:white;">
            <input type="radio" name="q${i}" value="${j}">
            ${answer}
          </label>
        `).join("")}
      </div>
    `).join("");

  quiz.scrollIntoView({ behavior: "smooth" });
}

function finishMindoraQuiz() {
  let score = 0;
  let unanswered = false;

  mindoraQuiz.forEach((q, i) => {
    let selected = document.querySelector(
      `input[name="q${i}"]:checked`
    );

    if (!selected) {
      unanswered = true;
    } else if (Number(selected.value) === q.correct) {
      score++;
    }
  });

  let result = document.getElementById("quiz-result");

  if (unanswered) {
    result.textContent = "أجيبي عن جميع الأسئلة أولًا 💚";
    return;
  }

  saveQuizProgress(score, mindoraQuiz.length);
  updateMindoraProgress();

result.textContent =
  `نتيجتك: ${score} من ${mindoraQuiz.length} 🎉`;
}
function saveQuizProgress(score, total) {
  let progress = JSON.parse(
    localStorage.getItem("mindoraProgress") || "[]"
  );

  progress.push({
    score: score,
    total: total,
    date: new Date().toLocaleDateString("ar-EG")
  });

  localStorage.setItem(
    "mindoraProgress",
    JSON.stringify(progress)
  );
}
function updateMindoraProgress() {
  const progress = JSON.parse(
    localStorage.getItem("mindoraProgress") || "[]"
  );

  const completed = document.getElementById("completed-quizzes");
  const latest = document.getElementById("latest-score");
  const average = document.getElementById("average-score");

  if (!completed || !latest || !average) return;

  completed.textContent = progress.length;

  if (progress.length === 0) {
    latest.textContent = "لا توجد نتائج بعد";
    average.textContent = "0%";
    return;
  }

  const last = progress[progress.length - 1];

  latest.textContent = `${last.score} من ${last.total}`;

  const totalPercentage = progress.reduce(
    (sum, item) => sum + (item.score / item.total) * 100,
    0
  );

  average.textContent =
    Math.round(totalPercentage / progress.length) + "%";
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", updateMindoraProgress);
} else {
  updateMindoraProgress();
}
function setupMindoraTasks() {
  const tasks = document.querySelectorAll(
    "#task-list input[type='checkbox']"
  );

  const savedTasks = JSON.parse(
    localStorage.getItem("mindoraTasks") || "[]"
  );

  tasks.forEach((task, index) => {
    task.checked = savedTasks[index] === true;

    task.addEventListener("change", () => {
      const currentTasks = [...tasks].map(item => item.checked);

      localStorage.setItem(
        "mindoraTasks",
        JSON.stringify(currentTasks)
      );

      updateTaskProgress();
    });
  });

  updateTaskProgress();
}

function updateTaskProgress() {
  const tasks = document.querySelectorAll(
    "#task-list input[type='checkbox']"
  );

  const completed = [...tasks].filter(task => task.checked).length;

  const progress = document.getElementById("task-progress");

  if (progress) {
    progress.textContent =
      `أنجزتِ ${completed} من ${tasks.length} مهام 🎯`;
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", setupMindoraTasks);
} else {
  setupMindoraTasks();
}
function saveStudentProfile() {
  const name = document.getElementById("profile-name").value.trim();
  const major = document.getElementById("profile-major").value.trim();

  if (!name || !major) {
    alert("من فضلك اكتبي الاسم والتخصص أولًا");
    return;
  }

  const profile = { name, major };

  localStorage.setItem("mindoraProfile", JSON.stringify(profile));

  displayStudentProfile();

  alert("تم حفظ بياناتك بنجاح 💚");
}

function displayStudentProfile() {
  const profile = JSON.parse(
    localStorage.getItem("mindoraProfile") || "null"
  );

  if (!profile) return;

  document.getElementById("student-name").textContent = profile.name;
  document.getElementById("student-major").textContent = profile.major;

  document.getElementById("profile-name").value = profile.name;
  document.getElementById("profile-major").value = profile.major;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", displayStudentProfile);
} else {
  displayStudentProfile();
}
const mindoraCourses = [
  {
    id: 1,
    title: "أساسيات البرمجة",
    icon: "💻",
    description: "تعلمي مبادئ البرمجة وكتابة الأكواد.",
    lessons: ["مقدمة في البرمجة", "المتغيرات", "الشروط والحلقات"]
  },
  {
    id: 2,
    title: "تصميم مواقع الويب",
    icon: "🌐",
    description: "تعلمي إنشاء وتصميم مواقع الويب.",
    lessons: ["HTML", "CSS", "JavaScript"]
  },
  {
    id: 3,
    title: "الذكاء الاصطناعي في التعليم",
    icon: "🤖",
    description: "اكتشفي استخدامات الذكاء الاصطناعي التعليمية.",
    lessons: ["مفهوم الذكاء الاصطناعي", "أدوات AI", "التطبيقات التعليمية"]
  },
  {
    id: 4,
    title: "الوسائط المتعددة والتصميم",
    icon: "🎨",
    description: "تعلمي إنتاج المحتوى الرقمي والتصميم.",
    lessons: ["التصميم الرقمي", "تحرير الفيديو", "إنتاج الوسائط"]
  }
];
function displayMindoraCourses() {
  const container = document.getElementById("courses-container");

  if (!container) return;

  container.innerHTML = mindoraCourses.map(course => `
    <div class="course-card">
      <div style="font-size:35px;">${course.icon}</div>
      <h3>${course.title}</h3>
      <p>${course.description}</p>

      <button onclick="openMindoraCourse(${course.id})">
        استكشاف المقرر
      </button>
    </div>
  `).join("");
}
function openMindoraCourse(courseId) {
const course = mindoraCourses.find(
item => item.id === courseId
);

if (!course) return;

let oldDetails = document.getElementById("mindora-course-details");
if (oldDetails) oldDetails.remove();

const details = document.createElement("section");
details.id = "mindora-course-details";
details.className = "course-details";

details.innerHTML = `
<button class="back-button"  
onclick="document.getElementById('mindora-course-details').remove()">
← رجوع
</button>

<h2>${course.icon} ${course.title}</h2>  
<p>${course.description}</p>  

<h3>محتويات المقرر</h3>  

${course.lessons.map((lesson, index) => `

  <div class="quiz-question">  
    <h3>${index + 1}. ${lesson}</h3>  <button class="primary-btn"  
  onclick="openMindoraLesson('${course.id}', ${index})">  
  ابدأ الدرس ←  
</button>

  </div>  
`).join("")}  
  `;  document.body.appendChild(details);
details.scrollIntoView({ behavior: "smooth" });
}
function openMindoraLesson(courseId, lessonIndex) {
const course = mindoraCourses.find(
item => item.id === courseId
);

if (!course) return;

const lesson = course.lessons[lessonIndex];

alert("تم فتح الدرس بنجاح: " + lesson);
}