// ======================================
// أكاديمية الطالب - كورس JavaScript
// ======================================

// عناصر تطبيق الترحيب
const userName = document.getElementById("userName");
const welcomeBtn = document.getElementById("welcomeBtn");
const welcomeResult = document.getElementById("welcomeResult");

// تطبيق الترحيب
if (welcomeBtn && userName && welcomeResult) {
    welcomeBtn.addEventListener("click", function () {
        const name = userName.value.trim();

        if (!name) {
            welcomeResult.textContent = "من فضلك اكتب اسمك أولاً.";
            return;
        }

        welcomeResult.textContent = `أهلاً بك يا ${name} في أكاديمية الطالب!`;
    });
}

// ======================================
// تطبيق الآلة الحاسبة
// ======================================

const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const calcResult = document.getElementById("calcResult");
const calcButtons = document.querySelectorAll(".calc-btn");

calcButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        if (!num1 || !num2 || !calcResult) return;

        const first = num1.value.trim();
        const second = num2.value.trim();
        const operation = button.dataset.operation;

        if (first === "" || second === "") {
            calcResult.textContent = "اكتب الرقمين أولاً.";
            return;
        }

        const a = Number(first);
        const b = Number(second);

        if (!Number.isFinite(a) || !Number.isFinite(b)) {
            calcResult.textContent = "من فضلك أدخل أرقاماً صحيحة.";
            return;
        }

        let answer;

        switch (operation) {
            case "add":
                answer = a + b;
                break;

            case "subtract":
                answer = a - b;
                break;

            case "multiply":
                answer = a * b;
                break;

            case "divide":
                if (b === 0) {
                    calcResult.textContent = "لا يمكن القسمة على صفر.";
                    return;
                }
                answer = a / b;
                break;

            default:
                calcResult.textContent = "عملية غير معروفة.";
                return;
        }

        calcResult.textContent = `النتيجة: ${answer}`;
    });
});

// ======================================
// تطبيق العداد
// ======================================

const counterValue = document.getElementById("counterValue");
const increaseBtn = document.getElementById("increaseBtn");
const decreaseBtn = document.getElementById("decreaseBtn");
const resetBtn = document.getElementById("resetBtn");

let counter = 0;

function updateCounter() {
    if (counterValue) {
        counterValue.textContent = counter;
    }
}

if (increaseBtn) {
    increaseBtn.addEventListener("click", function () {
        counter++;
        updateCounter();
    });
}

if (decreaseBtn) {
    decreaseBtn.addEventListener("click", function () {
        counter--;
        updateCounter();
    });
}

if (resetBtn) {
    resetBtn.addEventListener("click", function () {
        counter = 0;
        updateCounter();
    });
}

// ======================================
// بنك أسئلة JavaScript - 100 سؤال
// ======================================

const questionsBank = [

    // المستوى الأول: الأساسيات

    { q: "ما وظيفة JavaScript؟", a: ["تنسيق الصفحات", "إضافة التفاعل للمواقع", "إنشاء الصور", "تصميم قواعد البيانات"], c: 1 },
    { q: "أي وسم يستخدم لربط ملف JavaScript خارجي؟", a: ["style", "link", "script", "js"], c: 2 },
    { q: "أي كلمة تستخدم لتعريف متغير قابل للتغيير؟", a: ["let", "const", "class", "return"], c: 0 },
    { q: "أي كلمة تستخدم لتعريف ثابت؟", a: ["var", "const", "if", "for"], c: 1 },
    { q: "ما ناتج typeof 'Hello'؟", a: ["number", "boolean", "string", "object"], c: 2 },
    { q: "أي نوع بيانات يمثل القيمة الصحيحة أو الخطأ؟", a: ["string", "boolean", "number", "array"], c: 1 },
    { q: "ما الرمز المستخدم للجمع؟", a: ["+", "-", "*", "/"], c: 0 },
    { q: "ما الرمز المستخدم للمقارنة بين قيمتين مع النوع؟", a: ["=", "==", "===", "!="], c: 2 },
    { q: "ما وظيفة console.log()؟", a: ["طباعة رسالة في Console", "حذف الصفحة", "إنشاء متغير", "إيقاف المتصفح"], c: 0 },
    { q: "ما ناتج 10 % 3؟", a: ["0", "1", "2", "3"], c: 1 },

    { q: "ما وظيفة alert()؟", a: ["عرض نافذة تنبيه", "إنشاء جدول", "تغيير الخط", "حذف متغير"], c: 0 },
    { q: "ما وظيفة prompt()؟", a: ["عرض صورة", "استقبال إدخال من المستخدم", "إنشاء رابط", "إيقاف JavaScript"], c: 1 },
    { q: "أي قيمة تعني عدم وجود قيمة محددة؟", a: ["true", "null", "10", "NaN"], c: 1 },
    { q: "ما نوع القيمة 25؟", a: ["string", "number", "boolean", "undefined"], c: 1 },
    { q: "كيف تكتب تعليقاً من سطر واحد؟", a: ["<!-- -->", "//", "/* */", "**"], c: 1 },
    { q: "ما ناتج 5 + '5'؟", a: ["10", "55", "25", "خطأ"], c: 1 },
    { q: "ما وظيفة Number()؟", a: ["تحويل قيمة إلى رقم", "تحويلها إلى صورة", "حذف القيمة", "عرض رسالة"], c: 0 },
    { q: "ما وظيفة String()؟", a: ["تحويل قيمة إلى نص", "تحويلها إلى رقم", "إنشاء مصفوفة", "إيقاف البرنامج"], c: 0 },
    { q: "ما وظيفة Boolean()؟", a: ["تحويل القيمة إلى منطقية", "حساب الأرقام", "إضافة عنصر", "تغيير اللون"], c: 0 },
    { q: "ما ناتج 4 === '4'؟", a: ["true", "false", "4", "undefined"], c: 1 },

    // المستوى الثاني: الشروط والحلقات والدوال

    { q: "أي جملة تستخدم لتنفيذ شرط؟", a: ["if", "for", "function", "let"], c: 0 },
    { q: "ماذا تستخدم عند وجود أكثر من شرط؟", a: ["else if", "console", "alert", "push"], c: 0 },
    { q: "ما وظيفة else؟", a: ["تنفيذ بديل عند عدم تحقق الشروط السابقة", "تعريف ثابت", "إنشاء مصفوفة", "طباعة نص"], c: 0 },
    { q: "أي حلقة تستخدم للتكرار؟", a: ["if", "for", "const", "return"], c: 1 },
    { q: "ما وظيفة while؟", a: ["التكرار طالما الشرط صحيح", "تعريف دالة", "إنشاء عنصر HTML", "تغيير نوع البيانات"], c: 0 },
    { q: "ما وظيفة break؟", a: ["إنهاء الحلقة أو switch", "بدء الحلقة", "إضافة قيمة", "تعريف متغير"], c: 0 },
    { q: "ما وظيفة continue؟", a: ["تخطي التكرار الحالي", "إنهاء البرنامج بالكامل", "حذف المتغير", "إنشاء دالة"], c: 0 },
    { q: "كيف تعرف دالة؟", a: ["function", "loop", "style", "html"], c: 0 },
    { q: "ما وظيفة return؟", a: ["إرجاع قيمة من الدالة", "إضافة صورة", "تكرار الحلقة", "حذف الصفحة"], c: 0 },
    { q: "ما المقصود بالـ Parameter؟", a: ["قيمة تستقبلها الدالة", "لون الصفحة", "اسم ملف CSS", "وسم HTML"], c: 0 },

    { q: "ما وظيفة Math.random()؟", a: ["إنشاء رقم عشوائي بين 0 و1", "تقريب الرقم", "حذف رقم", "جمع الأرقام"], c: 0 },
    { q: "ما وظيفة Math.floor(4.8)؟", a: ["5", "4", "4.8", "0"], c: 1 },
    { q: "ما وظيفة Math.round(4.6)؟", a: ["4", "5", "6", "0"], c: 1 },
    { q: "أي رمز يعني AND المنطقية؟", a: ["||", "&&", "!", "=="], c: 1 },
    { q: "أي رمز يعني OR المنطقية؟", a: ["&&", "||", "===", "%"], c: 1 },
    { q: "ما وظيفة switch؟", a: ["اختيار حالة من عدة حالات", "إنشاء صورة", "تعريف متغير", "إضافة CSS"], c: 0 },
    { q: "ما وظيفة default داخل switch؟", a: ["الحالة الافتراضية", "إيقاف المتصفح", "إنشاء متغير", "إضافة حلقة"], c: 0 },
    { q: "ما ناتج 3 > 2؟", a: ["false", "true", "3", "2"], c: 1 },
    { q: "ما وظيفة typeof؟", a: ["معرفة نوع البيانات", "حساب الطول", "حذف عنصر", "عرض نافذة"], c: 0 },
    { q: "أي دالة تحول النص إلى عدد صحيح؟", a: ["parseInt()", "alert()", "push()", "join()"], c: 0 },

    // المستوى الثالث: المصفوفات والكائنات وDOM

    { q: "كيف تنشئ مصفوفة؟", a: ["[]", "{}", "()", "<>"], c: 0 },
    { q: "ما وظيفة push()؟", a: ["إضافة عنصر لنهاية المصفوفة", "حذف أول عنصر", "ترتيب النص", "إيقاف الحلقة"], c: 0 },
    { q: "ما وظيفة pop()؟", a: ["حذف آخر عنصر", "إضافة أول عنصر", "نسخ المصفوفة", "تغيير اللون"], c: 0 },
    { q: "ما وظيفة unshift()؟", a: ["إضافة عنصر في البداية", "حذف آخر عنصر", "حساب المتوسط", "إنشاء دالة"], c: 0 },
    { q: "ما وظيفة shift()؟", a: ["حذف أول عنصر", "إضافة آخر عنصر", "ترتيب الأرقام", "إضافة كائن"], c: 0 },
    { q: "كيف تحصل على أول عنصر في مصفوفة؟", a: ["arr[0]", "arr[1]", "arr.first", "arr(-1)"], c: 0 },
    { q: "ما وظيفة length؟", a: ["معرفة عدد العناصر أو طول النص", "حذف المصفوفة", "إضافة عنصر", "إنشاء متغير"], c: 0 },
    { q: "ما وظيفة includes()؟", a: ["التحقق من وجود قيمة", "حذف قيمة", "إضافة قيمة", "تغيير نوع القيمة"], c: 0 },
    { q: "ما وظيفة map()؟", a: ["إنشاء مصفوفة جديدة من نتائج تطبيق دالة", "حذف كل العناصر", "إيقاف الصفحة", "إضافة CSS"], c: 0 },
    { q: "ما وظيفة filter()؟", a: ["إنشاء مصفوفة بالعناصر المطابقة لشرط", "ترتيب الصفحة", "إضافة عنصر HTML", "عرض رسالة"], c: 0 },

    { q: "كيف تنشئ كائناً Object؟", a: ["{}", "[]", "()", "//"], c: 0 },
    { q: "كيف تصل إلى خاصية name في object؟", a: ["obj.name", "obj[name()]", "obj->name", "obj/name"], c: 0 },
    { q: "ما وظيفة JSON.stringify()؟", a: ["تحويل كائن إلى نص JSON", "تحويل النص إلى كائن", "حذف الكائن", "عرض صورة"], c: 0 },
    { q: "ما وظيفة JSON.parse()؟", a: ["تحويل نص JSON إلى قيمة JavaScript", "حذف النص", "إنشاء مصفوفة دائماً", "طباعة رسالة"], c: 0 },
    { q: "ما وظيفة document؟", a: ["يمثل صفحة HTML", "يمثل ملف CSS فقط", "يمثل قاعدة البيانات", "يمثل نظام التشغيل"], c: 0 },
    { q: "ما وظيفة getElementById()؟", a: ["اختيار عنصر بواسطة id", "إنشاء ملف", "حذف الموقع", "إضافة متغير"], c: 0 },
    { q: "ما وظيفة querySelector()؟", a: ["اختيار أول عنصر يطابق CSS selector", "اختيار كل الصور دائماً", "إنشاء صفحة", "إيقاف الأحداث"], c: 0 },
    { q: "ما وظيفة querySelectorAll()؟", a: ["اختيار جميع العناصر المطابقة", "اختيار أول عنصر فقط", "حذف جميع العناصر", "إنشاء مصفوفة عشوائية"], c: 0 },
    { q: "ما وظيفة textContent؟", a: ["قراءة أو تغيير النص داخل العنصر", "تغيير عنوان الصفحة فقط", "إضافة ملف CSS", "تشغيل صوت"], c: 0 },
    { q: "ما وظيفة innerHTML؟", a: ["قراءة أو تغيير محتوى HTML الداخلي", "حساب الأرقام", "إيقاف الأحداث", "تغيير رابط الموقع"], c: 0 },

    { q: "ما وظيفة addEventListener()؟", a: ["الاستماع لحدث على عنصر", "حذف العنصر", "إنشاء ملف", "حساب طول النص"], c: 0 },
    { q: "ما الحدث الذي يعمل عند الضغط على زر؟", a: ["click", "hover فقط", "load فقط", "change فقط"], c: 0 },
    { q: "ما وظيفة preventDefault()؟", a: ["منع السلوك الافتراضي للحدث", "إضافة عنصر", "إنشاء متغير", "إغلاق المتصفح"], c: 0 },
    { q: "ما وظيفة classList.add()؟", a: ["إضافة class للعنصر", "حذف العنصر", "تغيير النص", "إيقاف JavaScript"], c: 0 },
    { q: "ما وظيفة createElement()؟", a: ["إنشاء عنصر HTML", "حذف عنصر", "تغيير لون الشاشة", "إنشاء ملف CSS"], c: 0 },
    { q: "ما وظيفة appendChild()؟", a: ["إضافة عنصر كابن لعنصر آخر", "حذف الصفحة", "تغيير عنوان الموقع", "إيقاف حدث"], c: 0 },
    { q: "ما وظيفة remove()؟", a: ["إزالة العنصر", "إنشاء عنصر", "إضافة نص", "تغيير نوع البيانات"], c: 0 },
    { q: "ما وظيفة setAttribute()؟", a: ["تعيين خاصية للعنصر", "حذف ملف", "إضافة دالة", "حساب رقم"], c: 0 },
    { q: "ما وظيفة value في حقل الإدخال؟", a: ["قراءة أو تغيير قيمة الحقل", "تغيير لون الخلفية", "حذف النموذج", "إنشاء زر"], c: 0 },
    { q: "ما الحدث الذي يحدث عند تغيير قيمة حقل؟", a: ["change", "submit فقط", "load فقط", "scroll فقط"], c: 0 },

    // المستوى الرابع: التخزين والبرمجة المتقدمة

    { q: "ما وظيفة localStorage؟", a: ["تخزين بيانات في المتصفح", "إنشاء قاعدة بيانات على الإنترنت", "تغيير CSS", "تشغيل فيديو"], c: 0 },
    { q: "ما وظيفة localStorage.setItem()؟", a: ["حفظ قيمة", "قراءة قيمة", "حذف الصفحة", "إنشاء عنصر"], c: 0 },
    { q: "ما وظيفة localStorage.getItem()؟", a: ["قراءة قيمة محفوظة", "حفظ قيمة", "حذف قيمة", "تغيير لون"], c: 0 },
    { q: "ما وظيفة localStorage.removeItem()؟", a: ["حذف عنصر محفوظ بمفتاح", "حفظ قيمة", "قراءة كل البيانات", "إضافة صفحة"], c: 0 },
    { q: "ما وظيفة sessionStorage؟", a: ["تخزين بيانات لجلسة التصفح", "تخزين دائم في الخادم", "إنشاء صور", "إضافة CSS"], c: 0 },
    { q: "ما المقصود بـ Promise؟", a: ["تمثيل نتيجة عملية غير متزامنة", "نوع من الصور", "وسم HTML", "ملف CSS"], c: 0 },
    { q: "ما وظيفة async؟", a: ["تعريف دالة غير متزامنة", "إيقاف الدالة", "حذف متغير", "إنشاء مصفوفة"], c: 0 },
    { q: "ما وظيفة await؟", a: ["انتظار نتيجة Promise داخل async", "إنشاء حلقة", "إضافة عنصر", "حذف كائن"], c: 0 },
    { q: "ما وظيفة fetch()؟", a: ["إرسال طلب للحصول على بيانات", "تغيير الخط", "إنشاء زر", "حذف متغير"], c: 0 },
    { q: "ما وظيفة try؟", a: ["بدء كتلة لمعالجة الأخطاء", "إنشاء مصفوفة", "تعريف ثابت", "تغيير اللون"], c: 0 },

    { q: "ما وظيفة catch؟", a: ["التعامل مع الخطأ", "إضافة عنصر", "إنشاء حلقة", "حذف ملف"], c: 0 },
    { q: "ما وظيفة finally؟", a: ["تنفيذ كود في النهاية سواء حدث خطأ أم لا", "إيقاف المتصفح", "حذف الخطأ", "إنشاء دالة"], c: 0 },
    { q: "ما المقصود بـ Arrow Function؟", a: ["طريقة مختصرة لكتابة الدوال", "نوع من الصور", "وسم HTML", "خاصية CSS"], c: 0 },
    { q: "ما الرمز المستخدم في Arrow Function؟", a: ["=>", "==", "++", "&&"], c: 0 },
    { q: "ما وظيفة spread operator؟", a: ["توسيع عناصر مصفوفة أو كائن", "حذف جميع العناصر", "إيقاف البرنامج", "إنشاء صفحة"], c: 0 },
    { q: "ما الرمز المستخدم لـ spread؟", a: ["...", "&&", "??", "==="], c: 0 },
    { q: "ما وظيفة destructuring؟", a: ["استخراج قيم من مصفوفة أو كائن", "حذف المتغيرات", "إيقاف الأحداث", "إنشاء CSS"], c: 0 },
    { q: "ما وظيفة class في JavaScript؟", a: ["تعريف قالب لإنشاء الكائنات", "إنشاء لون", "اختيار عنصر HTML", "إضافة صورة"], c: 0 },
    { q: "ما وظيفة constructor؟", a: ["تهيئة الكائن عند إنشائه", "حذف الكائن", "إيقاف البرنامج", "إضافة رابط"], c: 0 },
    { q: "ما وظيفة extends؟", a: ["إنشاء وراثة من class أخرى", "حذف class", "تغيير النص", "إيقاف الدالة"], c: 0 },

    { q: "ما وظيفة import؟", a: ["استيراد كود من ملف آخر", "حذف ملف", "إنشاء صورة", "تغيير لون"], c: 0 },
    { q: "ما وظيفة export؟", a: ["إتاحة كود من ملف لاستخدامه في ملف آخر", "حذف المتغير", "إيقاف JavaScript", "إنشاء قاعدة بيانات"], c: 0 },
    { q: "ما وظيفة Date؟", a: ["التعامل مع التاريخ والوقت", "التعامل مع الصور", "إنشاء صفحات", "تغيير الألوان"], c: 0 },
    { q: "ما وظيفة setTimeout()؟", a: ["تنفيذ كود بعد مدة محددة", "تنفيذ كود بلا توقف", "حذف متغير", "إنشاء عنصر"], c: 0 },
    { q: "ما وظيفة setInterval()؟", a: ["تكرار تنفيذ كود بفاصل زمني", "تنفيذ الكود مرة واحدة فقط", "حذف الصفحة", "إنشاء كائن"], c: 0 },
    { q: "ما وظيفة clearInterval()؟", a: ["إيقاف التكرار الزمني", "بدء التكرار", "حذف المصفوفة", "إضافة عنصر"], c: 0 },
    { q: "ما وظيفة RegExp؟", a: ["التعامل مع الأنماط النصية", "إنشاء صور", "حساب الوقت", "تغيير الصفحة"], c: 0 },
    { q: "ما وظيفة test() مع RegExp؟", a: ["اختبار مطابقة النص للنمط", "حذف النص", "إضافة عنصر", "حساب عدد الصفحات"], c: 0 },
    { q: "ما المقصود بـ API؟", a: ["واجهة تسمح للبرامج بالتواصل", "نوع من CSS", "وسم HTML", "نوع من الصور"], c: 0 },
    { q: "ما المقصود بـ DOM؟", a: ["تمثيل صفحة HTML على شكل شجرة من العناصر", "قاعدة بيانات فقط", "لغة تصميم", "نظام تشغيل"], c: 0 }
];


// ======================================
// نظام اختبارات JavaScript
// ======================================

const quizArea = document.getElementById("quizArea");
const startQuiz = document.getElementById("startQuiz");
const result = document.getElementById("result");

let currentQuestions = [];
let quizFinished = false;
let currentQuizName = "";

// تقسيم بنك الأسئلة إلى أربعة مستويات
// المستوى الأول: أول 20 سؤالاً
// المستوى الثاني: من السؤال 21 إلى 40
// المستوى الثالث: من السؤال 41 إلى 80
// المستوى الرابع: من السؤال 81 إلى 100

const quizLevels = [
    {
        name: "المستوى الأول: أساسيات JavaScript",
        questions: questionsBank.slice(0, 20)
    },
    {
        name: "المستوى الثاني: الشروط والحلقات والدوال",
        questions: questionsBank.slice(20, 40)
    },
    {
        name: "المستوى الثالث: المصفوفات والكائنات وDOM",
        questions: questionsBank.slice(40, 80)
    },
    {
        name: "المستوى الرابع: التخزين والبرمجة المتقدمة",
        questions: questionsBank.slice(80, 100)
    }
];

// خلط العناصر عشوائياً
function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];
    }

    return shuffled;
}

// إنشاء أزرار اختبارات المستويات
if (startQuiz && startQuiz.parentElement) {

    quizLevels.forEach(function (level, index) {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = `اختبار المستوى ${index + 1}`;
        button.className = "level-quiz-btn";

        button.addEventListener("click", function () {
            startNewQuiz(level.questions, level.name, 10);
        });

        startQuiz.parentElement.insertBefore(button, startQuiz);
    });

    startQuiz.textContent = "🏆 ابدأ الامتحان النهائي";

    startQuiz.addEventListener("click", function () {
        startNewQuiz(
            questionsBank,
            "الامتحان النهائي",
            20
        );
    });
}

// بدء اختبار جديد
function startNewQuiz(questionSource, quizName, questionCount) {

    if (!quizArea || !result) return;

    currentQuizName = quizName;
    quizFinished = false;

    // اختيار الأسئلة عشوائياً
    const selectedQuestions = shuffleArray(questionSource)
        .slice(0, questionCount);

    // خلط الاختيارات مع الاحتفاظ بالإجابة الصحيحة
    currentQuestions = selectedQuestions.map(function (question) {

        const answers = question.a.map(function (answer, index) {
            return {
                text: answer,
                correct: index === question.c
            };
        });

        const shuffledAnswers = shuffleArray(answers);

        return {
            q: question.q,
            a: shuffledAnswers.map(item => item.text),
            c: shuffledAnswers.findIndex(item => item.correct)
        };
    });

    result.innerHTML = "";
    quizArea.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = `${quizName} - ${questionCount} سؤال`;

    quizArea.appendChild(heading);

    currentQuestions.forEach(function (question, index) {

        const questionBox = document.createElement("div");
        questionBox.className = "question-box";

        const title = document.createElement("h3");
        title.textContent = `${index + 1}. ${question.q}`;

        questionBox.appendChild(title);

        question.a.forEach(function (answer, answerIndex) {

            const label = document.createElement("label");
            label.className = "answer-option";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = `question-${index}`;
            radio.value = answerIndex;
            radio.required = true;

            label.appendChild(radio);
            label.appendChild(
                document.createTextNode(` ${answer}`)
            );

            questionBox.appendChild(label);
        });

        quizArea.appendChild(questionBox);
    });

    const submitButton = document.createElement("button");

    submitButton.type = "button";
    submitButton.textContent = "تصحيح الاختبار";
    submitButton.className = "main-btn";
    submitButton.id = "submitQuiz";

    submitButton.addEventListener("click", checkQuiz);

    quizArea.appendChild(submitButton);

    // الانتقال إلى الاختبار
    quizArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// تصحيح الاختبار
function checkQuiz() {

    if (quizFinished || !quizArea || !result) return;

    const answers = [];

    // التأكد من الإجابة عن جميع الأسئلة
    for (let i = 0; i < currentQuestions.length; i++) {

        const selected = quizArea.querySelector(
            `input[name="question-${i}"]:checked`
        );

        if (!selected) {

            result.textContent =
                "⚠️ من فضلك أجب عن جميع الأسئلة أولاً.";

            result.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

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

    const total = currentQuestions.length;
    const percentage = Math.round((score / total) * 100);

    // حفظ النتيجة
    try {

        let savedResults = JSON.parse(
            localStorage.getItem("academyQuizResults")
        ) || {};

        savedResults.javascript = {
            quizName: currentQuizName,
            score: score,
            total: total,
            percentage: percentage,
            date: new Date().toLocaleDateString("ar-EG")
        };

        localStorage.setItem(
            "academyQuizResults",
            JSON.stringify(savedResults)
        );

    } catch (error) {

        console.warn("تعذر حفظ نتيجة الاختبار:", error);
    }

    // تعطيل الاختيارات بعد التصحيح
    const allInputs = quizArea.querySelectorAll("input");

    allInputs.forEach(function (input) {
        input.disabled = true;
    });

    // تعطيل زر التصحيح
    const submitButton = document.getElementById("submitQuiz");

    if (submitButton) {
        submitButton.disabled = true;
    }

    // عرض النتيجة
    result.innerHTML = "";

    const resultTitle = document.createElement("h2");
    resultTitle.textContent = "🎯 نتيجة الاختبار";

    const quizTitle = document.createElement("h3");
    quizTitle.textContent = currentQuizName;

    const scoreText = document.createElement("p");
    scoreText.textContent = `درجتك: ${score} من ${total}`;

    const percentageText = document.createElement("p");
    percentageText.textContent = `النسبة: ${percentage}%`;

    const message = document.createElement("h3");

    if (percentage >= 90) {
        message.textContent = "🏆 ممتاز جداً! أنت مبرمج متميز.";
    } else if (percentage >= 70) {
        message.textContent = "👏 أحسنت! مستواك جيد جداً.";
    } else if (percentage >= 50) {
        message.textContent = "👍 نتيجة جيدة، لكن تحتاج إلى مزيد من التدريب.";
    } else {
        message.textContent = "📚 راجع الدروس وحاول مرة أخرى.";
    }

    result.appendChild(resultTitle);
    result.appendChild(quizTitle);
    result.appendChild(scoreText);
    result.appendChild(percentageText);
    result.appendChild(message);

    // مراجعة الإجابات
    const reviewTitle = document.createElement("h3");
    reviewTitle.textContent = "📖 مراجعة إجاباتك";

    result.appendChild(reviewTitle);

    currentQuestions.forEach(function (question, index) {

        const item = document.createElement("div");
        item.className = "question-box";

        const questionText = document.createElement("p");
        questionText.textContent =
            `${index + 1}. ${question.q}`;

        const userAnswer = document.createElement("p");

        const isCorrect = answers[index] === question.c;

        userAnswer.className = isCorrect ? "correct" : "wrong";

        userAnswer.textContent =
            `إجابتك: ${question.a[answers[index]]}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.className = "correct";

        correctAnswer.textContent =
            `الإجابة الصحيحة: ${question.a[question.c]}`;

        item.appendChild(questionText);
        item.appendChild(userAnswer);

        if (!isCorrect) {
            item.appendChild(correctAnswer);
        }

        result.appendChild(item);
    });

    // زر إعادة الاختبار
    const retryButton = document.createElement("button");

    retryButton.type = "button";
    retryButton.textContent = "🔄 إعادة الاختبار";

    retryButton.addEventListener("click", function () {

        const isFinal = currentQuizName === "الامتحان النهائي";

        if (isFinal) {

            startNewQuiz(
                questionsBank,
                "الامتحان النهائي",
                20
            );

        } else {

            const selectedLevel = quizLevels.find(function (level) {
                return level.name === currentQuizName;
            });

            if (selectedLevel) {
                startNewQuiz(
                    selectedLevel.questions,
                    selectedLevel.name,
                    10
                );
            }
        }
    });

    result.appendChild(retryButton);

    result.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}
