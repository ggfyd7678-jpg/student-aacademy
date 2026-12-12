const questionBank = [
    // أساسيات HTML
    {q:"ما المقصود باختصار HTML؟",a:["HyperText Markup Language","HighText Machine Language","Home Tool Markup Language","Hyper Transfer Main Link"],c:0},
    {q:"هل HTML لغة برمجة؟",a:["نعم","لا، لغة ترميز","لغة قواعد بيانات","لغة تصميم فقط"],c:1},
    {q:"ما العنصر الأساسي الذي يحتوي صفحة HTML؟",a:["body","head","html","title"],c:2},
    {q:"ما وظيفة DOCTYPE html؟",a:["إضافة صورة","إنشاء رابط","تغيير اللون","تعريف المستند كـ HTML5"],c:3},
    {q:"ما العنصر الذي يحتوي معلومات الصفحة؟",a:["head","body","main","footer"],c:0},
    {q:"ما العنصر الذي يحتوي المحتوى الظاهر؟",a:["head","body","title","meta"],c:1},
    {q:"ما العنصر المستخدم لعنوان تبويب المتصفح؟",a:["h1","header","title","name"],c:2},
    {q:"ما وظيفة meta charset UTF-8؟",a:["إنشاء جدول","إضافة صورة","تغيير الخلفية","تحديد ترميز الأحرف"],c:3},
    {q:"ما الخاصية التي تحدد لغة الصفحة؟",a:["lang","dir","class","id"],c:0},
    {q:"ما الخاصية التي تحدد اتجاه الصفحة؟",a:["lang","dir","href","src"],c:1},

    // النصوص والعناوين
    {q:"ما العنصر المستخدم لكتابة فقرة؟",a:["h1","br","p","img"],c:2},
    {q:"ما أكبر مستوى للعناوين؟",a:["h6","h3","h2","h1"],c:3},
    {q:"ما أصغر مستوى للعناوين؟",a:["h6","h1","h2","h3"],c:0},
    {q:"ما وظيفة br؟",a:["إنشاء جدول","الانتقال لسطر جديد","إضافة صورة","إنشاء رابط"],c:1},
    {q:"ما العنصر المستخدم لإنشاء خط فاصل؟",a:["line","break","hr","border"],c:2},
    {q:"ما العنصر المستخدم للنص المهم دلالياً؟",a:["b","i","small","strong"],c:3},
    {q:"ما العنصر المستخدم للنص المائل دلالياً؟",a:["em","strong","mark","del"],c:0},
    {q:"ما العنصر المستخدم لتمييز النص؟",a:["small","mark","sub","sup"],c:1},
    {q:"ما العنصر المستخدم لعرض نص صغير؟",a:["big","large","small","mini"],c:2},
    {q:"ما العنصر المستخدم لعرض نص محذوف؟",a:["ins","mark","strong","del"],c:3},

    // الروابط والصور
    {q:"ما العنصر المستخدم لإنشاء رابط؟",a:["a","linktext","href","url"],c:0},
    {q:"ما الخاصية التي تحدد وجهة الرابط؟",a:["src","href","alt","title"],c:1},
    {q:"ما الخاصية التي تحدد مسار الصورة؟",a:["href","alt","src","width"],c:2},
    {q:"ما العنصر المستخدم لإضافة صورة؟",a:["picture-text","image","photo","img"],c:3},
    {q:"ما فائدة alt؟",a:["وصف بديل للصورة","تغيير لون الصورة","إنشاء رابط","حذف الصورة"],c:0},
    {q:"ما الخاصية التي تفتح الرابط في تبويب جديد؟",a:["href","target","src","rel"],c:1},
    {q:"ما القيمة المستخدمة لفتح الرابط في تبويب جديد؟",a:["_self","_parent","_blank","_top"],c:2},
    {q:"كيف تنشئ رابط بريد إلكتروني؟",a:["email:","send:","webmail:","mailto:"],c:3},
    {q:"كيف تنشئ رابط اتصال؟",a:["tel:","call:","phone:","contact:"],c:0},
    {q:"ما الخاصية التي تحدد عرض الصورة؟",a:["height","width","src","alt"],c:1},

    // القوائم
    {q:"ما العنصر المستخدم لإنشاء قائمة غير مرتبة؟",a:["ol","li","ul","list"],c:2},
    {q:"ما العنصر المستخدم لإنشاء قائمة مرتبة؟",a:["ul","li","list","ol"],c:3},
    {q:"ما العنصر المستخدم لعنصر داخل القائمة؟",a:["li","ul","ol","item"],c:0},
    {q:"ما العنصر المستخدم لإنشاء قائمة وصفية؟",a:["ul","dl","ol","li"],c:1},
    {q:"ما العنصر المستخدم لمصطلح داخل قائمة وصفية؟",a:["dd","li","dt","dl"],c:2},
    {q:"ما العنصر المستخدم لوصف المصطلح؟",a:["dt","dl","li","dd"],c:3},
    {q:"ما الخاصية التي تحدد بداية الترقيم في ol؟",a:["start","begin","number","value"],c:0},
    {q:"ما نوع القائمة التي تعرض نقاطاً افتراضياً؟",a:["ol","ul","dl","table"],c:1},
    {q:"ما نوع القائمة التي تعرض أرقاماً افتراضياً؟",a:["ul","dl","ol","menu"],c:2},
    {q:"أين نضع عناصر القائمة؟",a:["داخل head","داخل body فقط","داخل html مباشرة","داخل ul أو ol"],c:3},

    // الجداول
    {q:"ما العنصر المستخدم لإنشاء جدول؟",a:["table","tr","td","tab"],c:0},
    {q:"ما وظيفة tr؟",a:["خلية","صف في الجدول","عنوان الصفحة","رابط"],c:1},
    {q:"ما العنصر المستخدم لخلية عنوان؟",a:["td","tr","th","theadtext"],c:2},
    {q:"ما العنصر المستخدم لخلية بيانات؟",a:["th","tr","table","td"],c:3},
    {q:"ما وظيفة caption؟",a:["عنوان الجدول","إنشاء صف","دمج الخلايا","تلوين الجدول"],c:0},
    {q:"ما وظيفة thead؟",a:["نهاية الجدول","رأس الجدول","محتوى الجدول","تذييل الصفحة"],c:1},
    {q:"ما وظيفة tbody؟",a:["رأس الجدول","تذييل الجدول","جسم الجدول","عنوان الجدول"],c:2},
    {q:"ما وظيفة tfoot؟",a:["رأس الجدول","صف جديد","خلية عنوان","تذييل الجدول"],c:3},
    {q:"ما الخاصية التي تدمج أعمدة؟",a:["colspan","rowspan","merge","columns"],c:0},
    {q:"ما الخاصية التي تدمج صفوفاً؟",a:["colspan","rowspan","merge","rows"],c:1},

    // النماذج
    {q:"ما العنصر المستخدم لإنشاء نموذج؟",a:["input","label","form","button"],c:2},
    {q:"ما العنصر المستخدم لإنشاء حقل إدخال؟",a:["textarea","select","option","input"],c:3},
    {q:"ما نوع input المخصص للبريد؟",a:["email","text","number","date"],c:0},
    {q:"ما نوع input المخصص لكلمة المرور؟",a:["text","password","email","hidden"],c:1},
    {q:"ما وظيفة placeholder؟",a:["إرسال البيانات","حفظ البيانات","عرض نص إرشادي","تعطيل الحقل"],c:2},
    {q:"ما الخاصية التي تجعل الحقل مطلوباً؟",a:["value","name","checked","required"],c:3},
    {q:"ما العنصر المستخدم لربط وصف بحقل؟",a:["label","caption","description","name"],c:0},
    {q:"ما العنصر المستخدم لإنشاء زر؟",a:["input فقط","button","click","submitpage"],c:1},
    {q:"ما العنصر المستخدم لإنشاء قائمة منسدلة؟",a:["option","input","select","textarea"],c:2},
    {q:"ما العنصر المستخدم لخيارات القائمة المنسدلة؟",a:["select","list","menu","option"],c:3},
    {q:"ما العنصر المستخدم لنص متعدد الأسطر؟",a:["textarea","input","label","button"],c:0},
    {q:"ما نوع input المستخدم لاختيار تاريخ؟",a:["time","date","month فقط","text فقط"],c:1},
    {q:"ما نوع input المستخدم لاختيار لون؟",a:["text","colorname","color","paint"],c:2},
    {q:"ما نوع input المستخدم لرفع ملف؟",a:["upload","document","folder","file"],c:3},
    {q:"ما الخاصية التي تعطل حقل الإدخال؟",a:["disabled","required","checked","value"],c:0},

    // خصائص HTML
    {q:"ما وظيفة id؟",a:["تغيير لون النص","تحديد معرف فريد للعنصر","إضافة صورة","إنشاء جدول"],c:1},
    {q:"ما وظيفة class؟",a:["تحديد رابط","تحديد صورة","تجميع عناصر للتنسيق","تغيير لغة الصفحة"],c:2},
    {q:"ما الخاصية المستخدمة لإضافة تنسيق مباشر؟",a:["class","id","href","style"],c:3},
    {q:"ما وظيفة title؟",a:["تقديم معلومات إضافية","إضافة فيديو","إنشاء جدول","حذف العنصر"],c:0},
    {q:"ما وظيفة hidden؟",a:["إظهار العنصر","إخفاء العنصر","تغيير حجمه","تغيير لونه"],c:1},
    {q:"ما وظيفة disabled؟",a:["إظهار العنصر","تحديد لونه","تعطيل العنصر","تكبير العنصر"],c:2},
    {q:"ما وظيفة readonly؟",a:["حذف القيمة","إخفاء الحقل","تعطيل الصفحة","منع تعديل القيمة"],c:3},
    {q:"هل يمكن استخدام class لأكثر من عنصر؟",a:["نعم","لا","مرة واحدة فقط","في الصور فقط"],c:0},
    {q:"هل يجب أن يكون id فريداً داخل الصفحة؟",a:["لا","نعم","يمكن تكراره دائماً","ليس له أهمية"],c:1},
    {q:"ما وظيفة name في حقول النموذج؟",a:["تغيير اللون","تحديد حجم الحقل","تسمية البيانات المرسلة","إضافة صورة"],c:2},

    // الوسائط
    {q:"ما العنصر المستخدم لإضافة فيديو؟",a:["movie","media","film","video"],c:3},
    {q:"ما العنصر المستخدم لإضافة صوت؟",a:["audio","sound","music","mp3"],c:0},
    {q:"ما وظيفة controls؟",a:["إخفاء الفيديو","إظهار أدوات التشغيل","حذف الصوت","تكرار الصفحة"],c:1},
    {q:"ما وظيفة autoplay؟",a:["إيقاف التشغيل","حذف الفيديو","محاولة التشغيل تلقائياً","تغيير الحجم"],c:2},
    {q:"ما وظيفة loop؟",a:["كتم الصوت","إيقاف الفيديو","إخفاء أدوات التشغيل","إعادة التشغيل"],c:3},
    {q:"ما وظيفة muted؟",a:["كتم الصوت","رفع الصوت","تكرار الفيديو","حذف الفيديو"],c:0},
    {q:"ما العنصر المستخدم لتحديد ملف الوسائط؟",a:["track","source","file","media"],c:1},
    {q:"ما العنصر المستخدم لإضافة ترجمة للفيديو؟",a:["caption","text","track","subtitle فقط"],c:2},
    {q:"ما العنصر المستخدم لعرض صفحة خارجية؟",a:["frame","window","page","iframe"],c:3},
    {q:"ما الخاصية التي تحدد صورة الفيديو قبل التشغيل؟",a:["poster","cover","image","thumbnail"],c:0},

    // العناصر الدلالية والمتقدمة
    {q:"ما وظيفة header؟",a:["تذييل الصفحة","رأس الصفحة أو القسم","إضافة جدول","إنشاء صورة"],c:1},
    {q:"ما وظيفة nav؟",a:["عرض فيديو","كتابة مقال","روابط التنقل","إنشاء نموذج"],c:2},
    {q:"ما العنصر الذي يحتوي المحتوى الرئيسي؟",a:["aside","footer","header","main"],c:3},
    {q:"ما وظيفة footer؟",a:["تذييل الصفحة","رأس الصفحة","قائمة التنقل","عنوان المقال"],c:0},
    {q:"ما العنصر المستخدم لقسم مستقل؟",a:["div فقط","section","img","br"],c:1},
    {q:"ما العنصر المستخدم لمقال مستقل؟",a:["aside","main","article","nav"],c:2},
    {q:"ما وظيفة aside؟",a:["إنشاء جدول","إنشاء صورة","إنشاء رابط","محتوى جانبي"],c:3},
    {q:"ما العنصر المستخدم لوصف صورة أو شكل؟",a:["figure","picture فقط","image","photo"],c:0},
    {q:"ما العنصر المستخدم لوصف figure؟",a:["caption","figcaption","description","alt"],c:1},
    {q:"ما العنصر المستخدم لإنشاء محتوى قابل للفتح؟",a:["summary فقط","open","details","toggle"],c:2}
];

// عناصر الصفحة
const quizForm = document.getElementById("quizForm");
const questionsBox = document.getElementById("questions");
const resultBox = document.getElementById("result");
const retryBtn = document.getElementById("retryBtn");
const progressText = document.getElementById("quizProgress");
const questionCount = document.getElementById("questionCount");

let currentQuestions = [];
let submitted = false;

function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

function startQuiz() {
    if (!quizForm || !questionsBox || !resultBox) return;

    currentQuestions = shuffle(questionBank).slice(0, 10);
    submitted = false;

    questionsBox.innerHTML = "";
    resultBox.innerHTML = "";

    retryBtn.style.display = "none";
    progressText.textContent = "أجب عن الأسئلة العشرة";
    questionCount.textContent = "10 أسئلة من أصل 100";

    currentQuestions.forEach((item, index) => {
        const question = document.createElement("div");
        question.className = "question";

        const title = document.createElement("h3");
        title.textContent = `${index + 1}. ${item.q}`;
        question.appendChild(title);

        item.a.forEach((answer, optionIndex) => {
            const label = document.createElement("label");
            label.className = "option";

            const input = document.createElement("input");
            input.type = "radio";
            input.name = `question${index}`;
            input.value = optionIndex;

            label.appendChild(input);
            label.appendChild(document.createTextNode(" " + answer));
            question.appendChild(label);
        });

        questionsBox.appendChild(question);
    });

    const submitButton = quizForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = false;
}

quizForm.addEventListener("submit", function(event) {
    event.preventDefault();

    if (submitted) return;

    let score = 0;
    let answered = 0;
    let reviewHTML = "";

    currentQuestions.forEach((item, index) => {
        const selected = quizForm.querySelector(
            `input[name="question${index}"]:checked`
        );

        const chosen = selected ? Number(selected.value) : -1;
        const isCorrect = chosen === item.c;

        if (selected) answered++;
        if (isCorrect) score++;

        const yourAnswer = chosen === -1
            ? "لم تجب"
            : item.a[chosen];

        reviewHTML += `
            <div class="review ${isCorrect ? "correct" : "wrong"}">
                <p>${index + 1}. ${item.q}</p>
                <p>إجابتك: ${yourAnswer}</p>
                <p>الإجابة الصحيحة: ${item.a[item.c]}</p>
                <strong>${isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✗"}</strong>
            </div>
        `;
    });

    submitted = true;

    const percentage = score * 10;

    let message = "راجع الدروس وحاول مرة أخرى.";

    if (score >= 9) {
        message = "ممتاز! مستواك رائع في HTML.";
    } else if (score >= 7) {
        message = "جيد جداً! أنت تتقدم بشكل ممتاز.";
    } else if (score >= 5) {
        message = "نتيجة جيدة، تحتاج إلى مراجعة بعض الدروس.";
    }

    resultBox.innerHTML = `
        <h2>نتيجة الاختبار</h2>
        <h3>${score} من 10</h3>
        <p>النسبة: ${percentage}%</p>
        <p>عدد الأسئلة المجاب عنها: ${answered} من 10</p>
        <p>${message}</p>
        <h3>مراجعة الإجابات</h3>
        ${reviewHTML}
    `;
    // حفظ آخر نتيجة لاختبار HTML
let savedResults = {};

try {
    savedResults = JSON.parse(
        localStorage.getItem("academyQuizResults")
    ) || {};
} catch (error) {
    savedResults = {};
}

savedResults.html = {
    score: score,
    total: 10,
    percentage: percentage,
    date: new Date().toLocaleDateString("ar-EG")
};

localStorage.setItem(
    "academyQuizResults",
    JSON.stringify(savedResults)
);

    progressText.textContent = "انتهى الاختبار";

    retryBtn.style.display = "inline-block";

    questionsBox.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    const submitButton = quizForm.querySelector('button[type="submit"]');
    if (submitButton) submitButton.disabled = true;
});

retryBtn.addEventListener("click", startQuiz);

startQuiz();