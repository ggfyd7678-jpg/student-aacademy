// =====================================
// التطبيق العملي
// =====================================

const demo = document.getElementById("demo");
const textColor = document.getElementById("textColor");
const bgColor = document.getElementById("bgColor");
const applyStyle = document.getElementById("applyStyle");

if (applyStyle && demo && textColor && bgColor) {
    applyStyle.addEventListener("click", function () {
        demo.style.color = textColor.value;
        demo.style.backgroundColor = bgColor.value;
    });
}

// =====================================
// بنك أسئلة CSS - 100 سؤال
// =====================================

const questions = [
    // أساسيات CSS
    {q:"ما وظيفة CSS؟",a:["إنشاء قواعد البيانات","تنسيق صفحات الويب","تشغيل السيرفر","كتابة HTML"],c:1},
    {q:"ما امتداد ملف CSS؟",a:[".html",".js",".css",".php"],c:2},
    {q:"ما الخاصية المسؤولة عن لون النص؟",a:["background","color","font","text"],c:1},
    {q:"كيف نختار عنصرًا باستخدام class؟",a:["#",".","@","$"],c:1},
    {q:"كيف نختار عنصرًا باستخدام id؟",a:[".","#","*","&"],c:1},
    {q:"ما الخاصية المسؤولة عن لون الخلفية؟",a:["color","background-color","font-size","border"],c:1},
    {q:"ما وظيفة font-size؟",a:["لون الخط","حجم الخط","نوع الخط","مكان الخط"],c:1},
    {q:"ما وظيفة text-align؟",a:["محاذاة النص","لون النص","حجم النص","إخفاء النص"],c:0},
    {q:"ما وظيفة width؟",a:["الارتفاع","العرض","اللون","الحدود"],c:1},
    {q:"ما وظيفة height؟",a:["العرض","الارتفاع","المسافة","الخط"],c:1},

    // المسافات والحدود
    {q:"ما وظيفة margin؟",a:["مسافة خارج العنصر","مسافة داخل العنصر","لون الخلفية","حجم الخط"],c:0},
    {q:"ما وظيفة padding؟",a:["الحدود","مسافة داخل العنصر","لون النص","العرض"],c:1},
    {q:"ما وظيفة border؟",a:["الحدود","الخلفية","الخط","المحاذاة"],c:0},
    {q:"ما وظيفة border-radius؟",a:["تدوير الزوايا","تغيير اللون","تغيير العرض","تغيير الخط"],c:0},
    {q:"ما الخاصية التي تجعل الخط عريضًا؟",a:["font-size","font-weight","font-family","text-align"],c:1},
    {q:"ما وظيفة font-family؟",a:["نوع الخط","حجم الخط","لون الخط","مكان الخط"],c:0},
    {q:"ما وظيفة line-height؟",a:["ارتفاع السطر","عرض العنصر","لون الخط","سمك الحدود"],c:0},
    {q:"ما وظيفة text-decoration؟",a:["زخرفة النص","تغيير الخلفية","تغيير العرض","تدوير العنصر"],c:0},
    {q:"ما معنى margin: 0 auto؟",a:["إخفاء العنصر","توسيط عنصر ذي عرض مناسب أفقيًا","تغيير اللون","تكبير العنصر"],c:1},
    {q:"ما وظيفة box-sizing: border-box؟",a:["إدخال الحشو والحدود ضمن العرض المحدد","إخفاء الحدود","تغيير اللون","إضافة ظل"],c:0},

    // الخلفيات والعرض
    {q:"ما وظيفة background-image؟",a:["إضافة صورة خلفية","إضافة نص","تغيير حجم الخط","إخفاء الصورة"],c:0},
    {q:"ما وظيفة background-size: cover؟",a:["تكرار الصورة","جعل الصورة تغطي المساحة","حذف الصورة","تغيير لون الصورة"],c:1},
    {q:"ما وظيفة background-repeat: no-repeat؟",a:["تكرار الصورة","منع تكرار الصورة","تكبير النص","إخفاء العنصر"],c:1},
    {q:"ما وظيفة opacity؟",a:["الشفافية","العرض","الارتفاع","المحاذاة"],c:0},
    {q:"ما وظيفة display: none؟",a:["إظهار العنصر","إخفاء العنصر وإزالته من تدفق التخطيط","تغيير اللون","توسيط العنصر"],c:1},
    {q:"ما وظيفة display: block؟",a:["جعل العنصر كتليًا","إخفاء العنصر","جعل العنصر شفافًا","تحريك العنصر"],c:0},
    {q:"ما وظيفة display: inline؟",a:["عنصر يبدأ سطرًا جديدًا دائمًا","عنصر داخل السطر","إخفاء العنصر","إضافة ظل"],c:1},
    {q:"ما وظيفة inline-block؟",a:["عنصر داخل السطر مع إمكانية تحديد أبعاده","إخفاء العنصر","إلغاء الأبعاد","تغيير الخلفية"],c:0},
    {q:"ما وظيفة max-width؟",a:["تحديد أقصى عرض","تحديد أقل ارتفاع","تحديد لون النص","إخفاء العنصر"],c:0},
    {q:"ما وظيفة min-height؟",a:["تحديد أقل ارتفاع","تحديد أقصى عرض","تغيير الخط","إضافة حدود"],c:0},

    // Position
    {q:"ما القيم الأساسية لخاصية position؟",a:["red وblue","static وrelative وabsolute وfixed وsticky","block وinline فقط","top وright فقط"],c:1},
    {q:"ما القيمة الافتراضية لـ position؟",a:["absolute","fixed","static","relative"],c:2},
    {q:"ما وظيفة position: relative؟",a:["تحديد العنصر بالنسبة لمكانه الطبيعي","إخفاء العنصر","حذف العنصر","تغيير اللون"],c:0},
    {q:"ما وظيفة position: absolute؟",a:["تحديد العنصر بالنسبة لأقرب سلف متموضع","تثبيت الصفحة كلها","إخفاء العنصر","تغيير الخط"],c:0},
    {q:"ما وظيفة position: fixed؟",a:["تثبيت العنصر بالنسبة لنافذة العرض","إخفاء العنصر","تغيير حجمه","إضافة خلفية"],c:0},
    {q:"ما وظيفة position: sticky؟",a:["يجعل العنصر يلتصق عند الوصول إلى موضع معين أثناء التمرير","يحذف العنصر","يغير اللون","يخفي النص"],c:0},
    {q:"ما وظيفة z-index؟",a:["التحكم في ترتيب تراكب العناصر","تغيير العرض","تغيير اللون","تغيير الخط"],c:0},
    {q:"ما وظيفة overflow؟",a:["التحكم في المحتوى الزائد","تغيير لون النص","تغيير الخط","تغيير الحدود"],c:0},
    {q:"ما وظيفة overflow: hidden؟",a:["إظهار كل المحتوى","إخفاء الجزء الزائد","تكرار المحتوى","تكبير العنصر"],c:1},
    {q:"ما وظيفة cursor: pointer؟",a:["إخفاء المؤشر","إظهار مؤشر اليد","تغيير حجم الخط","تغيير الخلفية"],c:1},

    // Flexbox
    {q:"ما معنى display: flex؟",a:["إخفاء العنصر","استخدام Flexbox","تغيير اللون","تكبير النص"],c:1},
    {q:"ما وظيفة flex-direction؟",a:["تحديد اتجاه العناصر","تغيير اللون","إضافة حدود","إخفاء العناصر"],c:0},
    {q:"ما وظيفة justify-content؟",a:["توزيع العناصر على المحور الرئيسي","تغيير الخط","إضافة صورة","تغيير الخلفية"],c:0},
    {q:"ما وظيفة align-items؟",a:["محاذاة العناصر على المحور العرضي","تغيير اللون","إضافة حدود","تغيير حجم الصورة"],c:0},
    {q:"ما وظيفة gap؟",a:["المسافة بين العناصر","لون العنصر","ارتفاع العنصر","نوع الخط"],c:0},
    {q:"ما وظيفة flex-wrap: wrap؟",a:["السماح بانتقال العناصر لسطر جديد","إخفاء العناصر","تغيير اللون","تدوير العناصر"],c:0},
    {q:"ما وظيفة flex-grow؟",a:["السماح للعنصر بالنمو","تغيير اللون","إخفاء العنصر","إضافة ظل"],c:0},
    {q:"ما وظيفة flex-shrink؟",a:["التحكم في انكماش العنصر","تكبير الخط","تغيير الخلفية","تدوير الزوايا"],c:0},
    {q:"ما وظيفة flex-basis؟",a:["تحديد الحجم الأساسي للعنصر على المحور الرئيسي","تحديد لون النص","إضافة حدود","إخفاء العنصر"],c:0},
    {q:"ما وظيفة order في Flexbox؟",a:["تغيير ترتيب العنصر","تغيير لونه","إخفاء العنصر","تغيير الخط"],c:0},

    // Grid
    {q:"ما وظيفة display: grid؟",a:["إنشاء تخطيط شبكي","إخفاء الصفحة","تغيير الخط","إضافة صوت"],c:0},
    {q:"ما وظيفة grid-template-columns؟",a:["تحديد الأعمدة","تحديد لون النص","إضافة صورة","تغيير الخط"],c:0},
    {q:"ماذا تعني وحدة fr في Grid؟",a:["جزء من المساحة المتاحة","لون خاص","حجم الخط","نوع الحدود"],c:0},
    {q:"ما وظيفة grid-template-rows؟",a:["تحديد الصفوف","تحديد الألوان","إخفاء العناصر","تدوير الصور"],c:0},
    {q:"ما وظيفة grid-column؟",a:["تحديد امتداد العنصر عبر الأعمدة","تغيير لون العمود","إخفاء العنصر","تغيير الخط"],c:0},
    {q:"ما وظيفة repeat(3, 1fr)؟",a:["إنشاء ثلاثة أعمدة متساوية عند استخدامها في columns","إنشاء ثلاثة ألوان","إخفاء ثلاثة عناصر","إضافة ثلاث صور"],c:0},
    {q:"ما وظيفة minmax() في Grid؟",a:["تحديد حد أدنى وأقصى للحجم","تغيير لون الخلفية","إضافة ظل","إخفاء العنصر"],c:0},
    {q:"ما وظيفة auto-fit؟",a:["ملاءمة عدد الأعمدة مع المساحة المتاحة","إخفاء الأعمدة","تغيير الخط","إضافة صورة"],c:0},
    {q:"ما وظيفة place-items؟",a:["اختصار لمحاذاة العناصر على المحورين","تغيير الخلفية","تغيير حجم الخط","إخفاء العناصر"],c:0},
    {q:"متى يكون Grid مفيدًا؟",a:["عند بناء تخطيط صفوف وأعمدة","عند كتابة نص فقط","عند تشغيل JavaScript","عند إنشاء قاعدة بيانات"],c:0},

    // Responsive & units
    {q:"ما وظيفة @media؟",a:["تطبيق تنسيقات حسب خصائص الشاشة","إضافة فيديو","إنشاء جدول","كتابة JavaScript"],c:0},
    {q:"ما معنى وحدة px؟",a:["بكسل","نسبة مئوية","نسبة من عرض الشاشة","ثانية"],c:0},
    {q:"ما معنى وحدة rem؟",a:["وحدة مرتبطة بحجم خط العنصر الجذر","وحدة لون","وحدة زمن","وحدة صورة"],c:0},
    {q:"ما معنى وحدة vw؟",a:["نسبة من عرض نافذة العرض","نسبة من ارتفاع الصفحة","حجم ثابت","نوع خط"],c:0},
    {q:"ما معنى وحدة vh؟",a:["نسبة من ارتفاع نافذة العرض","نسبة من عرض الصفحة","حجم ثابت","نوع حدود"],c:0},
    {q:"ما وظيفة النسبة المئوية %؟",a:["تحديد قيمة نسبية إلى مرجعها","تحديد لون","تحديد نوع الخط","إخفاء العنصر"],c:0},
    {q:"ما المقصود بالتصميم المتجاوب؟",a:["تصميم يناسب أحجام الشاشات المختلفة","تصميم للكمبيوتر فقط","تصميم بلا ألوان","تصميم نصي فقط"],c:0},
    {q:"ما فائدة meta viewport في HTML؟",a:["ضبط عرض الصفحة ومقياسها على الأجهزة","تغيير لون الموقع","إضافة صورة","تشغيل CSS"],c:0},
    {q:"ما وظيفة object-fit: cover؟",a:["ملاءمة الصورة مع تغطية المساحة","حذف الصورة","تغيير لون الصورة","إخفاء الصورة"],c:0},
    {q:"ما وظيفة aspect-ratio؟",a:["تحديد نسبة العرض إلى الارتفاع","تحديد لون الصورة","تغيير الخط","إخفاء العنصر"],c:0},

    // Pseudo & effects
    {q:"ما وظيفة :hover؟",a:["عند مرور المؤشر على العنصر","عند إغلاق الصفحة","عند تحميل الصورة","عند كتابة النص"],c:0},
    {q:"ما وظيفة :focus؟",a:["عندما يحصل العنصر على التركيز","عند حذف العنصر","عند تغيير الخلفية","عند إخفاء النص"],c:0},
    {q:"ما وظيفة :first-child؟",a:["اختيار العنصر الأول بين إخوته","اختيار العنصر الأخير","اختيار كل العناصر","إخفاء العنصر"],c:0},
    {q:"ما وظيفة ::before؟",a:["إضافة محتوى قبل محتوى العنصر","حذف العنصر","تغيير حجمه","إضافة رابط"],c:0},
    {q:"ما وظيفة ::after؟",a:["إضافة محتوى بعد محتوى العنصر","إخفاء الصفحة","تغيير الخط","إضافة صورة HTML"],c:0},
    {q:"ما وظيفة ::first-letter؟",a:["تنسيق أول حرف","تنسيق آخر حرف","تغيير الخلفية","إخفاء النص"],c:0},
    {q:"ما وظيفة box-shadow؟",a:["إضافة ظل للصندوق","تغيير لون النص","تغيير العرض","إخفاء العنصر"],c:0},
    {q:"ما وظيفة text-shadow؟",a:["إضافة ظل للنص","إضافة ظل للصورة فقط","تغيير الخط","إخفاء النص"],c:0},
    {q:"ما وظيفة transition؟",a:["جعل تغير الخصائص أكثر سلاسة","إضافة جدول","تغيير اللغة","إخفاء العنصر"],c:0},
    {q:"ما وظيفة transform: scale(1.2)؟",a:["تكبير العنصر","إخفاء العنصر","تغيير النص","تغيير الخلفية"],c:0},

    // Advanced CSS
    {q:"ما وظيفة transform: rotate(45deg)؟",a:["تدوير العنصر","تغيير لونه","إخفاؤه","تغيير الخط"],c:0},
    {q:"ما وظيفة translateX()؟",a:["تحريك العنصر أفقيًا","تحريك النص رأسيًا فقط","تغيير اللون","إخفاء العنصر"],c:0},
    {q:"ما وظيفة @keyframes؟",a:["تعريف مراحل الحركة","تعريف جدول HTML","إنشاء متغير JavaScript","تغيير اللغة"],c:0},
    {q:"ما وظيفة animation-duration؟",a:["تحديد مدة الحركة","تحديد لون الحركة","تحديد عرض العنصر","إخفاء الحركة"],c:0},
    {q:"ما وظيفة animation-iteration-count؟",a:["تحديد عدد مرات تكرار الحركة","تحديد لون الخلفية","تغيير الخط","إخفاء العنصر"],c:0},
    {q:"كيف نعرّف متغير CSS؟",a:["باستخدام -- داخل محدد","باستخدام let","باستخدام var فقط","باستخدام function"],c:0},
    {q:"ما وظيفة var() في CSS؟",a:["استخدام قيمة متغير CSS","إنشاء عنصر HTML","تشغيل JavaScript","إضافة صورة"],c:0},
    {q:"ما وظيفة :root؟",a:["اختيار العنصر الجذر للوثيقة","اختيار أول صورة","إخفاء الصفحة","تغيير الخط"],c:0},
    {q:"ما المقصود بـ Specificity؟",a:["قوة المحدد عند تعارض القواعد","سرعة تحميل الصورة","حجم الشاشة","عدد الصفحات"],c:0},
    {q:"أي المحددات التالية أقوى عادة؟",a:["محدد العنصر","محدد class","محدد id","المحدد العام *"],c:2},

    // تنظيم واحتراف
    {q:"ما وظيفة !important؟",a:["رفع أولوية التصريح في التتالي","إخفاء العنصر","تغيير الخط","إضافة صورة"],c:0},
    {q:"ما وظيفة list-style: none؟",a:["إزالة علامات القائمة الافتراضية","إضافة علامات","تغيير لون النص","إخفاء الصفحة"],c:0},
    {q:"ما وظيفة text-transform: uppercase؟",a:["تحويل الأحرف إلى كبيرة","تحويل النص إلى رابط","إخفاء النص","تغيير الخلفية"],c:0},
    {q:"ما وظيفة white-space: nowrap؟",a:["منع التفاف النص إلى سطر جديد","إخفاء النص","تغيير لونه","توسيطه"],c:0},
    {q:"ما وظيفة word-break؟",a:["التحكم في كيفية كسر الكلمات","تغيير لون الكلمات","حذف الكلمات","تغيير الخط"],c:0},
    {q:"ما وظيفة filter: blur()؟",a:["تطبيق تأثير ضبابي","تغيير حجم العنصر","إضافة رابط","إخفاء الصفحة"],c:0},
    {q:"ما وظيفة pointer-events: none؟",a:["منع العنصر من استقبال أحداث المؤشر","إظهار مؤشر اليد","تكبير العنصر","تغيير اللون"],c:0},
    {q:"ما وظيفة user-select: none؟",a:["منع تحديد النص بالطريقة المعتادة","إخفاء النص","تغيير الخط","إضافة ظل"],c:0},
    {q:"ما وظيفة @import؟",a:["استيراد ملف CSS آخر","إضافة صورة","تشغيل JavaScript","إنشاء عنصر"],c:0},
    {q:"كيف نربط ملف CSS خارجي بصفحة HTML؟",a:["باستخدام script","باستخدام link","باستخدام img","باستخدام table"],c:1}
];

// =====================================
// إعداد الاختبار
// =====================================

const quizArea = document.getElementById("quizArea");
const result = document.getElementById("result");
const startButton = document.getElementById("startQuiz");

let selectedQuestions = [];
let userAnswers = [];
let quizFinished = false;

const QUESTIONS_PER_TEST = 10;

// خلط الأسئلة بطريقة صحيحة
function shuffle(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// =====================================
// بدء الاختبار
// =====================================

function startQuiz() {
    selectedQuestions = shuffle(questions).slice(0, QUESTIONS_PER_TEST);
    userAnswers = Array(QUESTIONS_PER_TEST).fill(null);
    quizFinished = false;

    result.innerHTML = "";
    showQuestions();
}

// =====================================
// عرض الأسئلة
// =====================================

function showQuestions() {
    quizArea.innerHTML = "";

    const progress = document.createElement("p");
    progress.textContent = `عدد الأسئلة: ${QUESTIONS_PER_TEST} | بنك الأسئلة: ${questions.length}`;
    quizArea.appendChild(progress);

    selectedQuestions.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "question";

        const heading = document.createElement("h3");
        heading.textContent = `${index + 1}. ${item.q}`;
        div.appendChild(heading);

        item.a.forEach((answer, i) => {
            const label = document.createElement("label");
            label.className = "option";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = `q${index}`;
            input.value = i;

            input.addEventListener("change", function () {
                userAnswers[index] = Number(input.value);
            });

            label.appendChild(input);
            label.appendChild(document.createTextNode(answer));
            div.appendChild(label);
        });

        quizArea.appendChild(div);
    });

    const submitButton = document.createElement("button");
    submitButton.textContent = "إنهاء الاختبار وتصحيح الإجابات";
    submitButton.addEventListener("click", checkAnswers);

    quizArea.appendChild(submitButton);
}

// =====================================
// تصحيح الإجابات
// =====================================

function checkAnswers() {
    if (quizFinished) return;

    if (userAnswers.includes(null)) {
        result.innerHTML = '<p class="wrong">من فضلك أجب عن جميع الأسئلة أولًا.</p>';
        return;
    }

    quizFinished = true;

    let score = 0;
    result.innerHTML = "";

    selectedQuestions.forEach((item, index) => {
        const isCorrect = userAnswers[index] === item.c;

        if (isCorrect) score++;

        const review = document.createElement("div");
        review.className = "question";

        const questionText = document.createElement("p");
        questionText.textContent = `${index + 1}. ${item.q}`;

        const status = document.createElement("p");
        status.className = isCorrect ? "correct" : "wrong";
        status.textContent = isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✗";

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `الإجابة الصحيحة: ${item.a[item.c]}`;

        review.append(questionText, status, correctAnswer);

        if (!isCorrect) {
            const yourAnswer = document.createElement("p");
            yourAnswer.textContent = `إجابتك: ${item.a[userAnswers[index]]}`;
            review.appendChild(yourAnswer);
        }

        result.appendChild(review);
    });

    const percentage = score * 10;
    // حفظ آخر نتيجة لاختبار CSS
let savedResults = {};

try {
    savedResults = JSON.parse(
        localStorage.getItem("academyQuizResults")
    ) || {};
} catch (error) {
    savedResults = {};
}

savedResults.css = {
    score: score,
    total: 10,
    percentage: percentage,
    date: new Date().toLocaleDateString("ar-EG")
};

localStorage.setItem(
    "academyQuizResults",
    JSON.stringify(savedResults)
);

    const summary = document.createElement("div");
    summary.className = "question";

    const title = document.createElement("h2");
    title.textContent = `نتيجتك: ${score} من ${QUESTIONS_PER_TEST}`;

    const percent = document.createElement("h3");
    percent.textContent = `النسبة: ${percentage}%`;

    const message = document.createElement("p");

    if (score === 10) {
        message.textContent = "ممتاز! إجاباتك كلها صحيحة 🎉";
    } else if (score >= 7) {
        message.textContent = "أحسنت! مستواك جيد جدًا 👏";
    } else if (score >= 5) {
        message.textContent = "نتيجة جيدة، واصل التعلم 💪";
    } else {
        message.textContent = "راجع الدروس وحاول مرة أخرى 📚";
    }

    summary.prepend(title, percent, message);
    result.prepend(summary);

    const retryButton = document.createElement("button");
    retryButton.textContent = "إعادة الاختبار بأسئلة جديدة";
    retryButton.addEventListener("click", startQuiz);

    result.appendChild(retryButton);
}

// =====================================
// تشغيل الاختبار
// =====================================

if (startButton) {
    startButton.addEventListener("click", startQuiz);
}