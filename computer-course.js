// ======================================
// أكاديمية الطالب - أساسيات الكمبيوتر
// ======================================

// تطبيق تحويل MB إلى GB

const mbInput = document.getElementById("mbInput");
const convertBtn = document.getElementById("convertBtn");
const convertResult = document.getElementById("convertResult");

if (convertBtn && mbInput && convertResult) {
    convertBtn.addEventListener("click", function () {
        const value = mbInput.value.trim();

        if (value === "" || Number(value) < 0 || !Number.isFinite(Number(value))) {
            convertResult.textContent = "أدخل قيمة صحيحة أكبر من أو تساوي صفر.";
            return;
        }

        const gb = Number(value) / 1024;

        convertResult.textContent =
            `${value} MB = ${gb.toFixed(4)} GB`;
    });
}

// ======================================
// بنك الأسئلة - 100 سؤال
// ======================================

const questionsBank = [

    // مقدمة الكمبيوتر

    { q: "ما هو الكمبيوتر؟", a: ["جهاز إلكتروني لمعالجة البيانات", "جهاز للطباعة فقط", "جهاز للاتصال فقط", "جهاز صوت"], c: 0 },
    { q: "ما المقصود بالبيانات؟", a: ["حقائق خام", "نتائج نهائية دائماً", "برامج فقط", "أجهزة مادية"], c: 0 },
    { q: "ما المقصود بالمعلومات؟", a: ["بيانات تمت معالجتها", "أجزاء الكمبيوتر", "الكهرباء", "لوحة المفاتيح"], c: 0 },
    { q: "ما أول مرحلة في دورة معالجة البيانات؟", a: ["الإدخال", "الإخراج", "التخزين", "الطباعة"], c: 0 },
    { q: "ما المقصود بـ Input؟", a: ["إدخال البيانات", "إخراج النتائج", "تخزين الملفات", "معالجة البيانات"], c: 0 },
    { q: "ما المقصود بـ Output؟", a: ["إخراج النتائج", "إدخال البيانات", "تخزين الملفات", "حذف البيانات"], c: 0 },
    { q: "أي جهاز يعتبر كمبيوتر محمولاً؟", a: ["Laptop", "Printer", "Scanner", "Monitor"], c: 0 },
    { q: "ما اسم الكمبيوتر المستخدم لتقديم الخدمات للأجهزة الأخرى؟", a: ["Server", "Mouse", "Keyboard", "Speaker"], c: 0 },
    { q: "ما المقصود بـ Hardware؟", a: ["المكونات المادية", "البرامج", "المعلومات", "أنظمة التشغيل"], c: 0 },
    { q: "ما المقصود بـ Software؟", a: ["البرمجيات", "المكونات المادية", "الأسلاك", "الشاشة"], c: 0 },

    // مكونات الكمبيوتر

    { q: "ما وظيفة CPU؟", a: ["تنفيذ التعليمات ومعالجة البيانات", "عرض الصور فقط", "تخزين الملفات دائماً", "تشغيل الصوت"], c: 0 },
    { q: "ما الاسم الكامل لـ CPU؟", a: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], c: 0 },
    { q: "ما وظيفة Motherboard؟", a: ["ربط مكونات الكمبيوتر", "طباعة الأوراق", "عرض الصور", "تخزين الملفات وحدها"], c: 0 },
    { q: "ما وظيفة RAM؟", a: ["تخزين مؤقت للبيانات أثناء التشغيل", "تخزين دائم لكل الملفات", "عرض الصور", "إدخال النصوص"], c: 0 },
    { q: "هل تفقد RAM محتواها عادة عند انقطاع الطاقة؟", a: ["نعم", "لا", "فقط في أجهزة الهاتف", "لا يمكن تحديد ذلك"], c: 0 },
    { q: "ما وظيفة ROM؟", a: ["الاحتفاظ بتعليمات غير متطايرة", "تشغيل الألعاب فقط", "عرض الفيديو", "توصيل الإنترنت"], c: 0 },
    { q: "أي وحدة تخزين غالباً أسرع؟", a: ["SSD", "HDD", "DVD", "Floppy Disk"], c: 0 },
    { q: "ما وظيفة GPU؟", a: ["معالجة الرسوميات", "إدخال النصوص", "إدارة البريد", "تشغيل الطابعة"], c: 0 },
    { q: "أي جهاز يستخدم لإدخال النصوص؟", a: ["Keyboard", "Monitor", "Speaker", "Printer"], c: 0 },
    { q: "أي جهاز يستخدم لإخراج الصوت؟", a: ["Speakers", "Mouse", "Scanner", "Keyboard"], c: 0 },

    { q: "ما وظيفة Scanner؟", a: ["إدخال الصور والمستندات", "عرض الفيديو", "إخراج الصوت", "تخزين النظام"], c: 0 },
    { q: "ما وظيفة Printer؟", a: ["طباعة المستندات", "إدخال النصوص", "معالجة البيانات", "تشغيل البرامج"], c: 0 },
    { q: "أي مما يلي جهاز إدخال وإخراج معاً؟", a: ["Touchscreen", "Keyboard فقط", "Printer فقط", "Speaker فقط"], c: 0 },
    { q: "ما وظيفة Power Supply؟", a: ["تزويد مكونات الجهاز بالطاقة", "تخزين الصور", "معالجة الرسوم", "توصيل لوحة المفاتيح"], c: 0 },
    { q: "ما المقصود بـ Cache؟", a: ["ذاكرة سريعة لتسريع الوصول للبيانات", "قرص خارجي", "برنامج رسم", "نوع من الطابعات"], c: 0 },

    // أنظمة التشغيل

    { q: "ما هو نظام التشغيل؟", a: ["برنامج يدير موارد الكمبيوتر", "جهاز إدخال", "وحدة تخزين", "نوع شاشة"], c: 0 },
    { q: "أي شركة تطور Windows؟", a: ["Microsoft", "Apple", "Google", "Intel"], c: 0 },
    { q: "Linux معروف بأنه؟", a: ["عائلة أنظمة مفتوحة المصدر", "نوع معالج", "وحدة تخزين", "متصفح فقط"], c: 0 },
    { q: "ما نظام التشغيل المستخدم في أجهزة Mac؟", a: ["macOS", "Android", "Windows Phone", "DOS فقط"], c: 0 },
    { q: "ما نظام التشغيل الشائع في الهواتف؟", a: ["Android", "Windows 98", "MS-DOS", "Unix فقط"], c: 0 },
    { q: "ما المقصود بسطح المكتب؟", a: ["الواجهة الرئيسية بعد تسجيل الدخول", "وحدة المعالجة", "القرص الصلب", "لوحة المفاتيح"], c: 0 },
    { q: "ما وظيفة Taskbar في Windows؟", a: ["عرض التطبيقات المفتوحة وأدوات النظام", "حفظ الملفات فقط", "تشغيل المعالج", "تغيير الذاكرة"], c: 0 },
    { q: "ما وظيفة Start Menu؟", a: ["الوصول إلى التطبيقات والإعدادات", "تنظيف الشاشة", "زيادة RAM", "توصيل الإنترنت"], c: 0 },
    { q: "ما المقصود بالأيقونة Icon؟", a: ["رمز مرئي لبرنامج أو ملف أو وظيفة", "وحدة تخزين", "نوع معالج", "كابل شبكة"], c: 0 },
    { q: "ما وظيفة Recycle Bin؟", a: ["الاحتفاظ المؤقت بالملفات المحذوفة", "تشغيل البرامج", "إدارة الشبكة", "عرض الصور فقط"], c: 0 },

    // الملفات والمجلدات

    { q: "ما هو الملف؟", a: ["مجموعة بيانات محفوظة باسم", "جهاز مادي", "نوع شاشة", "برنامج حماية فقط"], c: 0 },
    { q: "ما هو المجلد Folder؟", a: ["مكان لتنظيم الملفات", "معالج", "ذاكرة RAM", "متصفح"], c: 0 },
    { q: "ما امتداد ملفات النصوص البسيطة؟", a: [".txt", ".jpg", ".mp3", ".mp4"], c: 0 },
    { q: "ما امتداد صفحات HTML؟", a: [".html", ".css", ".exe", ".png"], c: 0 },
    { q: "ما امتداد ملفات CSS؟", a: [".css", ".js", ".jpg", ".pdf"], c: 0 },
    { q: "ما امتداد ملفات JavaScript؟", a: [".js", ".html", ".docx", ".mp3"], c: 0 },
    { q: "ما امتداد الصور الشائع؟", a: [".jpg", ".mp3", ".exe", ".txt"], c: 0 },
    { q: "ما امتداد ملفات PDF؟", a: [".pdf", ".mp4", ".css", ".js"], c: 0 },
    { q: "ما وظيفة Ctrl + C؟", a: ["نسخ", "لصق", "قص", "حفظ"], c: 0 },
    { q: "ما وظيفة Ctrl + V؟", a: ["لصق", "نسخ", "تراجع", "طباعة"], c: 0 },

    { q: "ما وظيفة Ctrl + X؟", a: ["قص", "نسخ", "لصق", "حفظ"], c: 0 },
    { q: "ما وظيفة Ctrl + Z؟", a: ["تراجع", "طباعة", "نسخ", "حفظ"], c: 0 },
    { q: "ما وظيفة Ctrl + S؟", a: ["حفظ", "تحديد الكل", "قص", "لصق"], c: 0 },
    { q: "ما وظيفة Ctrl + A؟", a: ["تحديد الكل", "حفظ", "إغلاق", "طباعة"], c: 0 },
    { q: "ما وظيفة Alt + Tab؟", a: ["التنقل بين النوافذ", "حذف الملفات", "إيقاف الكمبيوتر", "فتح المتصفح فقط"], c: 0 },

    // البرامج والأداء

    { q: "ما وظيفة Task Manager؟", a: ["متابعة العمليات واستهلاك موارد الجهاز", "كتابة المستندات", "رسم الصور", "تصفح الإنترنت فقط"], c: 0 },
    { q: "ما المقصود بـ CPU Usage؟", a: ["نسبة استخدام المعالج", "مساحة القرص", "سرعة الإنترنت", "حجم الشاشة"], c: 0 },
    { q: "ما المقصود بـ Memory Usage؟", a: ["استهلاك الذاكرة", "سرعة الطباعة", "حجم الشاشة", "عدد الملفات"], c: 0 },
    { q: "ما فائدة تحديث البرامج؟", a: ["تحسين الأداء وإصلاح المشكلات والثغرات", "حذف كل الملفات", "إيقاف الجهاز", "تقليل مساحة الشاشة"], c: 0 },
    { q: "من أين يفضل تحميل البرامج؟", a: ["المواقع الرسمية والمتاجر الموثوقة", "روابط مجهولة", "إعلانات عشوائية", "ملفات غير معروفة"], c: 0 },

    // الإنترنت والشبكات

    { q: "ما هو الإنترنت؟", a: ["شبكة عالمية من الشبكات", "برنامج واحد", "نوع من المعالجات", "نظام تشغيل"], c: 0 },
    { q: "ما وظيفة متصفح الإنترنت؟", a: ["فتح واستعراض مواقع الويب", "إنتاج الكهرباء", "زيادة RAM", "طباعة الملفات فقط"], c: 0 },
    { q: "أي مما يلي متصفح؟", a: ["Google Chrome", "Microsoft Word", "Excel", "Paint"], c: 0 },
    { q: "ما وظيفة محرك البحث؟", a: ["البحث عن المعلومات على الويب", "إدارة المعالج", "حفظ ملفات النظام", "تشغيل لوحة المفاتيح"], c: 0 },
    { q: "ما المقصود بعنوان IP؟", a: ["عنوان يستخدم للتعرف على واجهة جهاز في الشبكة", "اسم المتصفح", "كلمة مرور", "نوع شاشة"], c: 0 },
    { q: "ما طول عنوان IPv4؟", a: ["32 بت", "64 بت", "128 بت", "16 بت"], c: 0 },
    { q: "ما طول عنوان IPv6؟", a: ["128 بت", "32 بت", "16 بت", "8 بت"], c: 0 },
    { q: "ما المقصود بشبكة LAN؟", a: ["شبكة محلية", "شبكة عالمية فقط", "شبكة شخصية فقط", "شبكة فضائية"], c: 0 },
    { q: "ما المقصود بشبكة WAN؟", a: ["شبكة واسعة النطاق", "شبكة داخل غرفة فقط", "شبكة شخصية", "شبكة طابعة فقط"], c: 0 },
    { q: "ما وظيفة Router؟", a: ["توجيه البيانات بين الشبكات", "طباعة المستندات", "إدخال النصوص", "عرض الصور"], c: 0 },

    { q: "ما وظيفة Switch؟", a: ["ربط أجهزة داخل شبكة محلية", "تشغيل الشاشة", "تخزين الملفات", "حماية لوحة المفاتيح"], c: 0 },
    { q: "ما وظيفة Access Point؟", a: ["توفير اتصال لاسلكي بالشبكة", "تخزين الصور", "معالجة النصوص", "تشغيل الطابعة"], c: 0 },
    { q: "ما استخدام Bluetooth؟", a: ["ربط الأجهزة لاسلكياً لمسافات قصيرة", "توصيل الإنترنت عبر الأقمار فقط", "تخزين الملفات", "زيادة سرعة المعالج"], c: 0 },
    { q: "ما استخدام Wi-Fi؟", a: ["الاتصال اللاسلكي بالشبكات", "طباعة الأوراق", "معالجة الصور", "تغيير نظام التشغيل"], c: 0 },
    { q: "ما وظيفة البريد الإلكتروني؟", a: ["إرسال واستقبال الرسائل الرقمية", "تشغيل الألعاب فقط", "إدارة الذاكرة", "تغيير الشاشة"], c: 0 },

    // أمن المعلومات

    { q: "ما الهدف الأساسي من أمن المعلومات؟", a: ["حماية البيانات والأنظمة", "زيادة حجم الشاشة", "تسريع الطباعة", "تغيير شكل الملفات"], c: 0 },
    { q: "ماذا تعني Confidentiality؟", a: ["السرية", "التوافر", "السرعة", "التخزين"], c: 0 },
    { q: "ماذا تعني Integrity؟", a: ["سلامة البيانات", "السرعة", "الطباعة", "الاتصال"], c: 0 },
    { q: "ماذا تعني Availability؟", a: ["التوافر", "السرية", "التشفير", "النسخ"], c: 0 },
    { q: "ما هو الفيروس الحاسوبي؟", a: ["برنامج ضار يمكنه إصابة الملفات أو الأنظمة", "برنامج كتابة", "نوع معالج", "وحدة تخزين"], c: 0 },
    { q: "ما هو Ransomware؟", a: ["برنامج ضار يهدف إلى ابتزاز الضحية عبر بياناتها", "برنامج رسم", "متصفح", "نظام تشغيل"], c: 0 },
    { q: "ما هو Spyware؟", a: ["برنامج تجسس", "برنامج كتابة", "برنامج تشغيل الصوت", "وحدة تخزين"], c: 0 },
    { q: "ما المقصود بالتصيد الإلكتروني؟", a: ["محاولة خداع المستخدم للحصول على معلوماته", "تحديث النظام", "نسخ الملفات", "تنظيف الجهاز"], c: 0 },
    { q: "ما مواصفات كلمة المرور الجيدة؟", a: ["طويلة وفريدة وغير سهلة التخمين", "اسم المستخدم", "123456", "تاريخ الميلاد"], c: 0 },
    { q: "ما فائدة المصادقة متعددة العوامل؟", a: ["إضافة طبقة تحقق أخرى للحساب", "حذف الحساب", "زيادة مساحة التخزين", "تغيير المعالج"], c: 0 },

    // النسخ الاحتياطي والصيانة

    { q: "ما المقصود بالنسخ الاحتياطي؟", a: ["إنشاء نسخة إضافية من البيانات", "حذف البيانات", "إغلاق الجهاز", "تغيير كلمة المرور"], c: 0 },
    { q: "أين يمكن حفظ نسخة احتياطية؟", a: ["وحدة خارجية أو خدمة سحابية موثوقة", "في سلة المحذوفات فقط", "في الشاشة", "في لوحة المفاتيح"], c: 0 },
    { q: "ما فائدة تحديث نظام التشغيل؟", a: ["تحسين النظام وإصلاح المشكلات الأمنية", "حذف كل البرامج", "إيقاف الإنترنت", "تقليل الذاكرة"], c: 0 },
    { q: "ما فائدة برامج الحماية؟", a: ["المساعدة في اكتشاف البرمجيات الضارة", "زيادة حجم الشاشة", "إنشاء مستندات", "رفع سرعة الطباعة"], c: 0 },
    { q: "ما أفضل تصرف عند وصول رابط مشبوه؟", a: ["عدم فتحه والتحقق من مصدره", "فتحه فوراً", "إرسال كلمة المرور", "تحميل كل المرفقات"], c: 0 },
    { q: "ما المقصود بالتخزين السحابي؟", a: ["حفظ البيانات على خدمات عبر الإنترنت", "حفظها في المعالج", "حفظها على الشاشة", "حفظها في لوحة المفاتيح"], c: 0 },
    { q: "ما وحدة قياس سعة التخزين؟", a: ["Byte", "Volt", "Watt", "Hertz فقط"], c: 0 },
    { q: "كم Bit في Byte واحد؟", a: ["8", "2", "16", "32"], c: 0 },
    { q: "كم KB في MB واحد وفق النظام الثنائي المستخدم في هذا الكورس؟", a: ["1024", "100", "8", "512"], c: 0 },
    { q: "ما الهدف من الصيانة الدورية؟", a: ["الحفاظ على كفاءة الجهاز وتقليل المشكلات", "إتلاف الملفات", "إلغاء نظام التشغيل", "تعطيل الشبكة"], c: 0 }
];

// ======================================
// نظام الاختبارات
// ======================================

const quizArea = document.getElementById("quizArea");
const startQuiz = document.getElementById("startQuiz");
const result = document.getElementById("result");

let currentQuestions = [];
let quizFinished = false;

function shuffleArray(array) {
    const copy = [...array];

    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
}

function startNewQuiz() {
    if (!quizArea || !result) return;

    currentQuestions = shuffleArray(questionsBank).slice(0, 20);
    quizFinished = false;

    result.textContent = "";
    quizArea.innerHTML = "";

    currentQuestions.forEach(function (question, index) {
        const box = document.createElement("div");
        box.className = "question-box";

        const title = document.createElement("h3");
        title.textContent = `${index + 1}. ${question.q}`;
        box.appendChild(title);

        question.a.forEach(function (answer, answerIndex) {
            const label = document.createElement("label");
            label.className = "answer-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question-${index}`;
            radio.value = answerIndex;

            label.appendChild(radio);
            label.appendChild(document.createTextNode(" " + answer));

            box.appendChild(label);
        });

        quizArea.appendChild(box);
    });

    const submit = document.createElement("button");
    submit.type = "button";
    submit.textContent = "تصحيح الاختبار";
    submit.id = "submitQuiz";
    submit.className = "main-btn";

    submit.addEventListener("click", checkQuiz);
    quizArea.appendChild(submit);
}

function checkQuiz() {
    if (quizFinished || !result) return;

    const answers = [];

    for (let i = 0; i < currentQuestions.length; i++) {
        const selected = document.querySelector(
            `input[name="question-${i}"]:checked`
        );

        if (!selected) {
            result.textContent = "يجب الإجابة عن جميع الأسئلة قبل التصحيح.";
            return;
        }

        answers.push(Number(selected.value));
    }

    let score = 0;

    currentQuestions.forEach(function (question, index) {
        if (answers[index] === question.c) {
            score++;
        }
    });

    quizFinished = true;

    const percentage = (score / currentQuestions.length) * 100;
    // حفظ نتيجة اختبار الكمبيوتر
let savedResults = {};

try {
    savedResults = JSON.parse(
        localStorage.getItem("academyQuizResults")
    ) || {};
} catch (error) {
    savedResults = {};
}

savedResults.computer = {
    score: score,
    total: currentQuestions.length,
    percentage: Math.round(percentage),
    date: new Date().toLocaleDateString("ar-EG")
};

localStorage.setItem(
    "academyQuizResults",
    JSON.stringify(savedResults)
);

    result.innerHTML = `
        <h2>نتيجة الاختبار</h2>
        <p>درجتك: ${score} من ${currentQuestions.length}</p>
        <p>النسبة المئوية: ${percentage.toFixed(0)}%</p>
        <h3>${percentage >= 70 ? "أحسنت! نتيجة جيدة." : "راجع الدروس وحاول مرة أخرى."}</h3>
        <div id="reviewAnswers"></div>
        <button id="retryQuiz" class="main-btn" type="button">
            إعادة الاختبار
        </button>
    `;

    const review = document.getElementById("reviewAnswers");

    currentQuestions.forEach(function (question, index) {
        const paragraph = document.createElement("p");
        const correct = answers[index] === question.c;

        paragraph.textContent =
            `${index + 1}. ${correct ? "✓ صحيح" : "✗ خطأ"} - ` +
            `الإجابة الصحيحة: ${question.a[question.c]}`;

        review.appendChild(paragraph);
    });

    const retry = document.getElementById("retryQuiz");

    if (retry) {
        retry.addEventListener("click", startNewQuiz);
    }

    const submit = document.getElementById("submitQuiz");

    if (submit) {
        submit.disabled = true;
    }
}

if (startQuiz) {
    startQuiz.addEventListener("click", startNewQuiz);
}