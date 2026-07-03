// 1. قاعدة البيانات (Questions Database Using JavaScript Arrays & Objects)
const quizDatabase = {
    "Science": [
        { question: "Which planet is known as the 'Red Planet'?", options: ["Venus", "Mars", "Jupiter", "Saturn"], correct: 1 },
        { question: "What is the chemical symbol for water?", options: ["O2", "H2", "H2O", "CO2"], correct: 2 },
        { question: "What is the powerhouse of the cell?", options: ["Nucleus", "Ribosome", "Mitochondria", "Chloroplast"], correct: 2 },
        { question: "How many bones are there in an adult human body?", options: ["206", "210", "180", "300"], correct: 0 },
        { question: "Which gas do plants absorb from the atmosphere?", options: ["Oxygen", "Nitrogen", "Hydrogen", "Carbon Dioxide"], correct: 3 }
    ],
    "History": [
        { question: "Who built the Great Pyramid of Giza?", options: ["Khufu", "Khafre", "Menkaure", "Ramesses II"], correct: 0 },
        { question: "In which year did World War I begin?", options: ["1912", "1914", "1918", "1939"], correct: 1 },
        { question: "Who was the first President of the United States?", options: ["Thomas Jefferson", "Abraham Lincoln", "George Washington", "John Adams"], correct: 2 },
        { question: "Which ancient civilization built the Colosseum?", options: ["Greeks", "Egyptians", "Romans", "Persians"], correct: 2 },
        { question: "The Titanic sank in which year?", options: ["1905", "1912", "1920", "1918"], correct: 1 }
    ],
    "Sports": [
        { question: "How many players are there on a soccer team on the field?", options: ["9", "10", "11", "12"], correct: 2 },
        { question: "Which country won the FIFA World Cup in 2022?", options: ["France", "Brazil", "Argentina", "Morocco"], correct: 2 },
        { question: "Every how many years are the Olympic Games held?", options: ["2 years", "3 years", "4 years", "5 years"], correct: 2 },
        { question: "In which sport would you use a racket?", options: ["Cricket", "Tennis", "Basketball", "Golf"], correct: 1 },
        { question: "What is the highest score possible in a single bowling game?", options: ["100", "200", "300", "400"], correct: 2 }
    ],
    "General Knowledge": [
        { question: "What is the capital city of France?", options: ["London", "Berlin", "Madrid", "Paris"], correct: 3 },
        { question: "Which is the largest ocean on Earth?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: 3 },
        { question: "Which is the tallest mountain in the world?", options: ["K2", "Mount Everest", "Kilimanjaro", "Denali"], correct: 1 },
        { question: "How many colors are there in a rainbow?", options: ["6", "7", "8", "9"], correct: 1 },
        { question: "What element does 'O' represent on the periodic table?", options: ["Osmium", "Oxygen", "Gold", "Organic"], correct: 1 }
    ]
};

// 2. حالة التطبيق (State Variables)
let selectedCategory = "";
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;

// 3. الإمساك بعناصر الصفحة (DOM Elements)
const homeScreen = document.getElementById("home-screen");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");

const categoryButtons = document.querySelectorAll(".btn-category[data-category]");
const startQuizBtn = document.getElementById("start-quiz-btn");

const questionNumberEl = document.getElementById("question-number");
const liveScoreEl = document.getElementById("live-score");
const quizProgressBar = document.getElementById("quiz-progress");
const currentCategoryNameEl = document.getElementById("current-category-name");
const questionTextEl = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const nextQuestionBtn = document.getElementById("next-question-btn");

// عناصر شاشة النتيجة
const finalScoreRatioEl = document.getElementById("final-score-ratio");
const resultStatusEl = document.getElementById("result-status");
const resultFeedbackEl = document.getElementById("result-feedback");
const statsCorrectEl = document.getElementById("stats-correct");
const statsIncorrectEl = document.getElementById("stats-incorrect");
const statsCategoryEl = document.getElementById("stats-category");

const playAgainBtn = document.getElementById("play-again-btn");
const changeCategoryBtn = document.getElementById("change-category-btn");

// 4. معالجة الأحداث (Event Listeners)

// اختيار الفئة
categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        categoryButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        selectedCategory = button.getAttribute("data-category");
        startQuizBtn.classList.remove("disabled");
    });
});

// بدء الاختبار
startQuizBtn.addEventListener("click", () => {
    if (!selectedCategory) return;
    currentQuestions = quizDatabase[selectedCategory];
    currentQuestionIndex = 0;
    score = 0;
    
    homeScreen.classList.add("d-none");
    questionScreen.classList.remove("d-none");
    
    showQuestion();
});

// عرض السؤال الحالي
function showQuestion() {
    nextQuestionBtn.classList.add("d-none");
    optionsContainer.innerHTML = "";
    
    const currentQuestion = currentQuestions[currentQuestionIndex];
    
    // تحديث النصوص والعدادات
    questionNumberEl.textContent =` Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;
    liveScoreEl.textContent = `Score: ${score * 10}`;
    currentCategoryNameEl.textContent = selectedCategory;
    questionTextEl.textContent = currentQuestion.question;
    
    // تحديث شريط التقدم (Progress Bar Calculation)
    const progressPercent = ((currentQuestionIndex) / currentQuestions.length) * 100;
    quizProgressBar.style.width = `${progressPercent}%`;
    
    // عرض الاختيارات الأربعة بصورة ديناميكية
    currentQuestion.options.forEach((option, index) => {
        const col = document.createElement("div");
        col.className = "col-md-6";
        
        const button = document.createElement("button");
        button.className = "option-btn";
        button.innerHTML = `<span class="fw-bold me-2">${String.fromCharCode(65 + index)}.</span> ${option}`;
        
        button.addEventListener("click", () => handleAnswerSelection(index, button));
        
        col.appendChild(button);
        optionsContainer.appendChild(col);
    });
}

// معالجة اختيار الإجابة والتحقق من صحتها
function handleAnswerSelection(selectedIndex, clickedButton) {
    const currentQuestion = currentQuestions[currentQuestionIndex];
    const allOptionButtons = optionsContainer.querySelectorAll(".option-btn");
    
    // قفل كل الزراير عشان الطالب ميعرفش يغير رأيه
    allOptionButtons.forEach(btn => btn.disabled = true);
    
    // التحقق الشرطي (Conditional Logic)
    if (selectedIndex === currentQuestion.correct) {
        clickedButton.classList.add("correct-choice");
        score++;
        liveScoreEl.textContent = `Score: ${score * 10}`;
    } else {
        clickedButton.classList.add("incorrect-choice");
        // إظهار الإجابة الصحيحة للطالب عشان يتعلم منها
        allOptionButtons[currentQuestion.correct].classList.add("correct-choice");
    }
    
    // إظهار زر التالي
    nextQuestionBtn.classList.remove("d-none");
}

// الانتقال للسؤال التالي أو إنهاء المسابقة
nextQuestionBtn.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        // شريط التقدم يكتمل بالكامل في النهاية
        quizProgressBar.style.width = "100%";
        setTimeout(showResults, 400); // تأخير بسيط جداً بشكل جمالي
    }
});

// شاشة عرض النتيجة النهائية
function showResults() {
    questionScreen.classList.add("d-none");
    resultScreen.classList.remove("d-none");
    
    finalScoreRatioEl.textContent = `${score}/${currentQuestions.length}`;
    statsCorrectEl.textContent = score;
    statsIncorrectEl.textContent = currentQuestions.length - score;
    statsCategoryEl.textContent = selectedCategory;
    
    // تخصيص الرسائل بناءً على الدرجة
    const successRate = score / currentQuestions.length;
    if (successRate >= 0.8) {
        resultStatusEl.textContent = "Great Job!";
        resultFeedbackEl.textContent = `Wow, you are a master at ${selectedCategory}!`;
    } else if (successRate >= 0.5) {
        resultStatusEl.textContent = "Good Effort!";
        resultFeedbackEl.textContent = "You have a solid foundation, keep practicing!";
    } else {
        resultStatusEl.textContent = "Keep Learning!";
        resultFeedbackEl.textContent = "Try again to improve your score and learn more.";
    }
}

// إعادة اللعب بنفس الفئة
playAgainBtn.addEventListener("click", () => {
    resultScreen.classList.add("d-none");
    questionScreen.classList.remove("d-none");
    currentQuestionIndex = 0;
    score = 0;
    showQuestion();
});

// الرجوع واختيار فئة أخرى
changeCategoryBtn.addEventListener("click", () => {
    resultScreen.classList.add("d-none");
    homeScreen.classList.remove("d-none");
    
    // إعادة تهيئة واجهة الاختيارات
    categoryButtons.forEach(btn => btn.classList.remove("active"));
    startQuizBtn.classList.add("disabled");
    selectedCategory = "";
});