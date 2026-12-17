
"use strict";

/* =========================================
   كورس React.js - أكاديمية الطالب
   8 مستويات - 32 درسًا - اختبارات وامتحان نهائي
========================================= */

// عناصر الصفحة
const levelsContainer = document.getElementById("levelsContainer");
const welcomeMessage = document.getElementById("welcomeMessage");
const lessonSection = document.getElementById("lessonSection");
const lessonLevel = document.getElementById("lessonLevel");
const lessonTitle = document.getElementById("lessonTitle");
const lessonBody = document.getElementById("lessonBody");
const completeLessonBtn = document.getElementById("completeLessonBtn");
const nextLessonBtn = document.getElementById("nextLessonBtn");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const completedText = document.getElementById("completedText");
const quizSection = document.getElementById("quizSection");
const quizButtons = document.getElementById("quizButtons");
const quizContainer = document.getElementById("quizContainer");

// مفتاح حفظ التقدم
const REACT_PROGRESS_KEY = "studentAcademyReactProgress";
const REACT_RESULTS_KEY = "studentAcademyReactQuizResults";

// =========================================
// بيانات الدروس
// كل مستوى يحتوي على 4 دروس
// =========================================

const reactLevels = [

{
    title: "المستوى الأول: مقدمة React وتجهيز بيئة العمل",
    lessons: [

        {
            title: "ما هي React.js؟",
            content: `
                <h3>ما هي React؟</h3>
                <p>
                    React هي مكتبة JavaScript مفتوحة المصدر تُستخدم
                    لبناء واجهات المستخدم في مواقع وتطبيقات الويب.
                    طورتها شركة Meta، وتساعدنا على تقسيم الموقع إلى
                    أجزاء صغيرة يمكن إعادة استخدامها.
                </p>

                <h3>لماذا نستخدم React؟</h3>
                <ul>
                    <li>إنشاء واجهات تفاعلية.</li>
                    <li>إعادة استخدام أجزاء الموقع.</li>
                    <li>تنظيم الكود في Components.</li>
                    <li>تحديث أجزاء الصفحة عند تغير البيانات.</li>
                    <li>بناء تطبيقات كبيرة بطريقة منظمة.</li>
                </ul>

                <h3>مثال على استخدام React</h3>
                <pre><code>function Welcome() {
    return &lt;h1&gt;أهلاً بك في أكاديمية الطالب&lt;/h1&gt;;
}</code></pre>

                <p>
                    هذا المثال ينشئ مكونًا اسمه Welcome يعرض عنوانًا
                    على الشاشة.
                </p>

                <div class="note">
                    <strong>معلومة:</strong>
                    React مكتبة لبناء واجهات المستخدم، وليست لغة
                    برمجة مستقلة. اللغة الأساسية التي نستخدمها معها
                    هي JavaScript.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    اذكر ثلاثة أنواع من المواقع التي يمكن بناؤها
                    باستخدام React، مثل المتاجر والمنصات التعليمية.
                </div>
            `
        },

        {
            title: "المتطلبات قبل تعلم React",
            content: `
                <h3>ماذا يجب أن تعرف قبل React؟</h3>
                <p>
                    React تعتمد على JavaScript، لذلك من المهم أن تكون
                    لديك معرفة جيدة بأساسيات تطوير الويب.
                </p>

                <h3>المهارات المطلوبة</h3>
                <ul>
                    <li><strong>HTML:</strong> لبناء عناصر الصفحة.</li>
                    <li><strong>CSS:</strong> لتنسيق وتصميم العناصر.</li>
                    <li><strong>JavaScript:</strong> لإضافة المنطق والتفاعل.</li>
                    <li><strong>ES6:</strong> مثل const وlet وarrow functions.</li>
                    <li><strong>Arrays:</strong> مثل map وfilter.</li>
                    <li><strong>Objects:</strong> للتعامل مع البيانات.</li>
                </ul>

                <h3>مثال JavaScript مهم</h3>
                <pre><code>const students = ["أحمد", "محمد", "علي"];

students.map(function(student) {
    return student;
});</code></pre>

                <p>
                    سنستخدم map كثيرًا في React لعرض قوائم العناصر.
                </p>

                <h3>مثال على Arrow Function</h3>
                <pre><code>const sayHello = () => {
    return "Hello React";
};

console.log(sayHello());</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    راجع HTML وCSS وJavaScript، واكتب مصفوفة تحتوي
                    على أسماء خمسة طلاب.
                </div>
            `
        },

        {
            title: "تثبيت Node.js وبيئة العمل",
            content: `
                <h3>ما هو Node.js؟</h3>
                <p>
                    Node.js بيئة تشغيل تسمح بتشغيل JavaScript خارج
                    المتصفح. نستخدمها في تطوير مشاريع React وتشغيل
                    أدوات البناء وإدارة الحزم.
                </p>

                <h3>الأدوات المطلوبة</h3>
                <ul>
                    <li>Visual Studio Code لكتابة الكود.</li>
                    <li>Node.js لتشغيل أدوات المشروع.</li>
                    <li>متصفح حديث لمشاهدة التطبيق.</li>
                    <li>Terminal لتنفيذ الأوامر.</li>
                </ul>

                <h3>التأكد من تثبيت Node.js</h3>
                <p>افتح Terminal واكتب:</p>
                <pre><code>node -v
npm -v</code></pre>

                <p>
                    الأمر الأول يعرض إصدار Node.js، والثاني يعرض
                    إصدار npm.
                </p>

                <h3>ما هو npm؟</h3>
                <p>
                    npm هو مدير حزم يساعدنا على تثبيت المكتبات
                    والأدوات التي يحتاجها المشروع.
                </p>

                <div class="note">
                    نزّل Node.js من الموقع الرسمي، واستخدم إصدارًا
                    مدعومًا ومستقرًا.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    افتح Terminal في VS Code ونفذ الأمرين السابقين.
                    تأكد من ظهور أرقام الإصدارات.
                </div>
            `
        },

        {
            title: "إنشاء أول مشروع React باستخدام Vite",
            content: `
                <h3>ما هو Vite؟</h3>
                <p>
                    Vite أداة حديثة لإنشاء وتشغيل مشاريع الويب،
                    وتوفر خادم تطوير سريعًا أثناء كتابة الكود.
                </p>

                <h3>إنشاء المشروع</h3>
                <p>افتح Terminal واكتب:</p>
                <pre><code>npm create vite@latest my-react-app -- --template react</code></pre>

                <p>انتقل إلى مجلد المشروع:</p>
                <pre><code>cd my-react-app</code></pre>

                <p>ثبّت المكتبات:</p>
                <pre><code>npm install</code></pre>

                <p>شغّل المشروع:</p>
                <pre><code>npm run dev</code></pre>

                <p>
                    سيظهر رابط محلي في Terminal. افتحه في المتصفح
                    لمشاهدة التطبيق.
                </p>

                <h3>أهم ملفات المشروع</h3>
                <ul>
                    <li><strong>src:</strong> ملفات التطبيق.</li>
                    <li><strong>src/App.jsx:</strong> المكون الرئيسي.</li>
                    <li><strong>src/main.jsx:</strong> نقطة تشغيل React.</li>
                    <li><strong>package.json:</strong> إعدادات المشروع والحزم.</li>
                    <li><strong>index.html:</strong> صفحة HTML الأساسية.</li>
                </ul>

                <div class="practice">
                    <strong>مشروع عملي:</strong>
                    أنشئ مشروعًا باسم my-react-app وشغله في المتصفح.
                </div>
            `
        }
    ]
},

{
    title: "المستوى الثاني: Components و JSX",
    lessons: [

        {
            title: "ما هي Components؟",
            content: `
                <h3>فكرة المكونات</h3>
                <p>
                    Component هو جزء مستقل من واجهة المستخدم.
                    يمكن أن يمثل زرًا أو قائمة أو بطاقة منتج أو رأس الموقع.
                </p>

                <h3>إنشاء أول Component</h3>
                <pre><code>function Welcome() {
    return &lt;h1&gt;مرحبًا بك&lt;/h1&gt;;
}

export default Welcome;</code></pre>

                <p>
                    أنشأنا دالة اسمها Welcome تُرجع عنصرًا يظهر
                    للمستخدم.
                </p>

                <h3>استخدام المكون</h3>
                <pre><code>import Welcome from "./Welcome";

function App() {
    return (
        &lt;div&gt;
            &lt;Welcome /&gt;
        &lt;/div&gt;
    );
}

export default App;</code></pre>

                <p>
                    نستخدم المكون مثل عنصر HTML، مع كتابة اسمه
                    بحرف كبير في البداية.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ Component باسم Header يعرض عنوان الموقع.
                </div>
            `
        },

        {
            title: "فهم JSX",
            content: `
                <h3>ما هو JSX؟</h3>
                <p>
                    JSX طريقة كتابة تسمح لنا بوضع شكل يشبه HTML
                    داخل JavaScript. يستخدم React هذه الصيغة لوصف
                    العناصر التي نريد عرضها.
                </p>

                <h3>مثال</h3>
                <pre><code>function App() {
    const name = "أحمد";

    return (
        &lt;div&gt;
            &lt;h1&gt;أهلاً {name}&lt;/h1&gt;
            &lt;p&gt;مرحبًا بك في React&lt;/p&gt;
        &lt;/div&gt;
    );
}</code></pre>

                <h3>قواعد JSX المهمة</h3>
                <ul>
                    <li>يجب إرجاع عنصر رئيسي واحد أو Fragment.</li>
                    <li>نستخدم className بدلًا من class.</li>
                    <li>نغلق العناصر مثل img وinput.</li>
                    <li>نكتب تعبيرات JavaScript بين الأقواس المعقوفة.</li>
                    <li>أسماء المكونات تبدأ بحرف كبير.</li>
                </ul>

                <h3>استخدام Fragment</h3>
                <pre><code>function App() {
    return (
        &lt;&gt;
            &lt;h1&gt;العنوان&lt;/h1&gt;
            &lt;p&gt;الوصف&lt;/p&gt;
        &lt;/&gt;
    );
}</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ صفحة فيها عنوان وفقرة وزر باستخدام JSX.
                </div>
            `
        },

        {
            title: "إضافة JavaScript داخل JSX",
            content: `
                <h3>عرض المتغيرات</h3>
                <p>
                    يمكننا وضع تعبير JavaScript داخل JSX باستخدام
                    الأقواس المعقوفة.
                </p>

                <pre><code>function App() {
    const student = "محمد";
    const age = 20;

    return (
        &lt;div&gt;
            &lt;h2&gt;اسم الطالب: {student}&lt;/h2&gt;
            &lt;p&gt;العمر: {age}&lt;/p&gt;
        &lt;/div&gt;
    );
}</code></pre>

                <h3>استخدام العمليات الحسابية</h3>
                <pre><code>function App() {
    const price = 100;
    const quantity = 3;

    return &lt;p&gt;الإجمالي: {price * quantity}&lt;/p&gt;;
}</code></pre>

                <h3>استدعاء الدوال</h3>
                <pre><code>function getMessage() {
    return "مرحبًا بالطلاب";
}

function App() {
    return &lt;h2&gt;{getMessage()}&lt;/h2&gt;;
}</code></pre>

                <div class="note">
                    لا نكتب جمل التحكم مثل if مباشرة داخل JSX،
                    لكن يمكن استخدامها قبل return أو استخدام
                    التعبيرات الشرطية.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    اعرض اسم طالب ودرجته والنسبة المئوية باستخدام
                    متغيرات JavaScript.
                </div>
            `
        },

        {
            title: "تنظيم المكونات والملفات",
            content: `
                <h3>لماذا ننظم المشروع؟</h3>
                <p>
                    تقسيم التطبيق إلى ملفات ومكونات يجعل الكود
                    أسهل في القراءة والتعديل وإعادة الاستخدام.
                </p>

                <h3>مثال لتنظيم الملفات</h3>
                <pre><code>src/
  components/
    Header.jsx
    Footer.jsx
    StudentCard.jsx
  pages/
    Home.jsx
    About.jsx
  App.jsx
  main.jsx</code></pre>

                <h3>تصدير واستيراد المكونات</h3>
                <p>في ملف Header.jsx:</p>
                <pre><code>function Header() {
    return &lt;header&gt;أكاديمية الطالب&lt;/header&gt;;
}

export default Header;</code></pre>

                <p>في ملف App.jsx:</p>
                <pre><code>import Header from "./components/Header";

function App() {
    return (
        &lt;&gt;
            &lt;Header /&gt;
            &lt;h1&gt;الصفحة الرئيسية&lt;/h1&gt;
        &lt;/&gt;
    );
}

export default App;</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ مجلد components وضع بداخله مكون Header
                    ومكون Footer واستدعِهما داخل App.
                </div>
            `
        }
    ]
},

{
    title: "المستوى الثالث: Props و State والتفاعل",
    lessons: [

        {
            title: "تمرير البيانات باستخدام Props",
            content: `
                <h3>ما هي Props؟</h3>
                <p>
                    Props هي بيانات يرسلها المكون الأب إلى المكون
                    الابن، حتى نستخدم نفس المكون مع بيانات مختلفة.
                </p>

                <h3>مثال</h3>
                <pre><code>function StudentCard(props) {
    return (
        &lt;div&gt;
            &lt;h2&gt;{props.name}&lt;/h2&gt;
            &lt;p&gt;الصف: {props.grade}&lt;/p&gt;
        &lt;/div&gt;
    );
}

function App() {
    return (
        &lt;&gt;
            &lt;StudentCard name="أحمد" grade="الأول" /&gt;
            &lt;StudentCard name="محمد" grade="الثاني" /&gt;
        &lt;/&gt;
    );
}</code></pre>

                <h3>تفكيك Props</h3>
                <pre><code>function StudentCard({ name, grade }) {
    return &lt;h2&gt;{name} - {grade}&lt;/h2&gt;;
}</code></pre>

                <div class="note">
                    Props للقراءة داخل المكون، ولا يجب تعديلها مباشرة.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ مكون ProductCard يستقبل اسم المنتج وسعره
                    وصورته من المكون الأب.
                </div>
            `
        },

        {
            title: "استخدام useState",
            content: `
                <h3>ما هو State؟</h3>
                <p>
                    State هي بيانات يحتفظ بها المكون وتتغير أثناء
                    تشغيل التطبيق. عند تحديثها، يعيد React عرض
                    الجزء الذي يعتمد عليها.
                </p>

                <h3>استيراد useState</h3>
                <pre><code>import { useState } from "react";</code></pre>

                <h3>مثال عداد</h3>
                <pre><code>import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        &lt;div&gt;
            &lt;h2&gt;العدد: {count}&lt;/h2&gt;

            &lt;button onClick={() => setCount(count + 1)}&gt;
                زيادة
            &lt;/button&gt;
        &lt;/div&gt;
    );
}

export default Counter;</code></pre>

                <p>
                    count هي القيمة الحالية، وsetCount هي الدالة
                    التي نستخدمها لتحديثها، و0 هي القيمة الابتدائية.
                </p>

                <h3>تحديث القيمة بناءً على قيمتها السابقة</h3>
                <pre><code>setCount(previousCount => previousCount + 1);</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ عدادًا يحتوي على أزرار زيادة وتقليل وإعادة
                    القيمة إلى صفر.
                </div>
            `
        },

        {
            title: "التعامل مع الأحداث Events",
            content: `
                <h3>ما هي الأحداث؟</h3>
                <p>
                    الأحداث هي تفاعلات المستخدم مع الصفحة، مثل
                    الضغط على زر أو الكتابة داخل حقل أو إرسال نموذج.
                </p>

                <h3>حدث الضغط onClick</h3>
                <pre><code>function App() {
    function showMessage() {
        alert("أهلاً بك!");
    }

    return (
        &lt;button onClick={showMessage}&gt;
            اضغط هنا
        &lt;/button&gt;
    );
}</code></pre>

                <h3>تمرير قيمة إلى الدالة</h3>
                <pre><code>function App() {
    function sayHello(name) {
        alert("مرحبًا " + name);
    }

    return (
        &lt;button onClick={() => sayHello("أحمد")}&gt;
            ترحيب
        &lt;/button&gt;
    );
}</code></pre>

                <h3>أحداث أخرى</h3>
                <ul>
                    <li>onChange عند تغيير قيمة حقل.</li>
                    <li>onSubmit عند إرسال نموذج.</li>
                    <li>onMouseEnter عند مرور المؤشر.</li>
                    <li>onKeyDown عند الضغط على مفتاح.</li>
                </ul>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ زرًا يعرض رسالة ترحيب باسم الطالب عند الضغط عليه.
                </div>
            `
        },

        {
            title: "Conditional Rendering",
            content: `
                <h3>ما معنى العرض الشرطي؟</h3>
                <p>
                    هو عرض عناصر مختلفة حسب قيمة أو شرط معين.
                    مثل إظهار رسالة ترحيب للمستخدم المسجل وإظهار
                    رسالة دخول للزائر.
                </p>

                <h3>استخدام if</h3>
                <pre><code>function Welcome({ isLoggedIn }) {
    if (isLoggedIn) {
        return &lt;h2&gt;مرحبًا بك في حسابك&lt;/h2&gt;;
    }

    return &lt;h2&gt;من فضلك سجل الدخول&lt;/h2&gt;;
}</code></pre>

                <h3>استخدام Ternary Operator</h3>
                <pre><code>function App() {
    const isLoggedIn = true;

    return (
        &lt;div&gt;
            {isLoggedIn
                ? &lt;p&gt;أهلاً بك&lt;/p&gt;
                : &lt;p&gt;سجل الدخول أولاً&lt;/p&gt;
            }
        &lt;/div&gt;
    );
}</code></pre>

                <h3>استخدام &&</h3>
                <pre><code>function App() {
    const hasMessage = true;

    return (
        &lt;div&gt;
            {hasMessage && &lt;p&gt;لديك رسالة جديدة&lt;/p&gt;}
        &lt;/div&gt;
    );
}</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ رسالة تظهر فقط إذا كانت قيمة isAdmin تساوي true.
                </div>
            `
        }
    ]
},

{
    title: "المستوى الرابع: القوائم والنماذج و CSS",
    lessons: [

        {
            title: "عرض القوائم باستخدام map",
            content: `
                <h3>عرض مجموعة بيانات</h3>
                <p>
                    نستخدم map لتحويل عناصر المصفوفة إلى عناصر
                    واجهة مستخدم.
                </p>

                <pre><code>function App() {
    const students = ["أحمد", "محمد", "علي"];

    return (
        &lt;ul&gt;
            {students.map((student) => (
                &lt;li key={student}&gt;{student}&lt;/li&gt;
            ))}
        &lt;/ul&gt;
    );
}</code></pre>

                <h3>ما أهمية key؟</h3>
                <p>
                    key قيمة فريدة تساعد React على معرفة العناصر
                    التي تغيرت عند تحديث القائمة.
                </p>

                <h3>عرض بيانات Objects</h3>
                <pre><code>const products = [
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 }
];

function App() {
    return (
        &lt;div&gt;
            {products.map(product => (
                &lt;div key={product.id}&gt;
                    &lt;h3&gt;{product.name}&lt;/h3&gt;
                    &lt;p&gt;{product.price} جنيه&lt;/p&gt;
                &lt;/div&gt;
            ))}
        &lt;/div&gt;
    );
}</code></pre>

                <div class="note">
                    استخدم معرفًا فريدًا من البيانات كلما أمكن،
                    وتجنب استخدام index كمفتاح إذا كانت القائمة
                    قابلة للإضافة أو الحذف أو إعادة الترتيب.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    اعرض قائمة من خمسة كورسات، مع اسم كل كورس وسعره.
                </div>
            `
        },

        {
            title: "التعامل مع Forms وحقول الإدخال",
            content: `
                <h3>النماذج في React</h3>
                <p>
                    نستخدم Forms لجمع بيانات المستخدم مثل الاسم
                    والبريد الإلكتروني وكلمة المرور.
                </p>

                <h3>نموذج باستخدام State</h3>
                <pre><code>import { useState } from "react";

function StudentForm() {
    const [name, setName] = useState("");

    function handleSubmit(event) {
        event.preventDefault();
        alert("اسم الطالب: " + name);
    }

    return (
        &lt;form onSubmit={handleSubmit}&gt;
            &lt;input
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="اكتب اسمك"
            /&gt;

            &lt;button type="submit"&gt;إرسال&lt;/button&gt;
        &lt;/form&gt;
    );
}</code></pre>

                <h3>ما هو Controlled Input؟</h3>
                <p>
                    هو حقل إدخال تكون قيمته مرتبطة بـ State داخل
                    React، ويتم تحديثها من خلال onChange.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ نموذج تسجيل طالب يحتوي على الاسم والبريد
                    الإلكتروني والمرحلة الدراسية.
                </div>
            `
        },

        {
            title: "إضافة CSS إلى React",
            content: `
                <h3>تنسيق مكونات React</h3>
                <p>
                    يمكننا استخدام ملفات CSS عادية مع مكونات React.
                    نضع ملف التنسيق بجانب المكون أو في مجلد styles.
                </p>

                <h3>استيراد ملف CSS</h3>
                <pre><code>import "./App.css";

function App() {
    return (
        &lt;div className="card"&gt;
            &lt;h2&gt;أكاديمية الطالب&lt;/h2&gt;
            &lt;p&gt;تعلم البرمجة&lt;/p&gt;
        &lt;/div&gt;
    );
}</code></pre>

                <h3>مثال على App.css</h3>
                <pre><code>.card {
    background: white;
    padding: 20px;
    border-radius: 12px;
    box-shadow: 0 4px 12px #ddd;
}

.card h2 {
    color: #713d55;
}</code></pre>

                <h3>Inline Styles</h3>
                <pre><code>function App() {
    const headingStyle = {
        color: "#713d55",
        fontSize: "28px"
    };

    return &lt;h1 style={headingStyle}&gt;مرحبًا&lt;/h1&gt;;
}</code></pre>

                <div class="note">
                    في JSX نكتب أسماء خصائص CSS المركبة بصيغة
                    camelCase مثل backgroundColor وfontSize.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    صمم بطاقة طالب تحتوي على صورة واسمه ووصف قصير.
                </div>
            `
        },

        {
            title: "التعامل مع الصور والملفات الثابتة",
            content: `
                <h3>استخدام الصور داخل React</h3>
                <p>
                    يمكن وضع الصور داخل مجلد public واستخدام مسارها،
                    أو استيراد الصورة من داخل مجلد src.
                </p>

                <h3>الصورة داخل public</h3>
                <pre><code>&lt;img src="/images/student.jpg" alt="طالب" /&gt;</code></pre>

                <h3>استيراد الصورة من src</h3>
                <pre><code>import studentImage from "./assets/student.jpg";

function App() {
    return (
        &lt;img src={studentImage} alt="طالب" /&gt;
    );
}</code></pre>

                <h3>استخدام صورة داخل بطاقة</h3>
                <pre><code>function StudentCard() {
    return (
        &lt;div className="card"&gt;
            &lt;img src="/images/student.jpg" alt="طالب" /&gt;
            &lt;h2&gt;أحمد&lt;/h2&gt;
        &lt;/div&gt;
    );
}</code></pre>

                <p>
                    استخدم alt لوصف الصورة لتحسين إمكانية الوصول
                    ولعرض وصف بديل عند عدم تحميلها.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ مجلد images وأضف صورة طالب واستخدمها داخل
                    مكون StudentCard.
                </div>
            `
        }
    ]
},

{
    title: "المستوى الخامس: Hooks المتقدمة",
    lessons: [

        {
            title: "مقدمة عن React Hooks",
            content: `
                <h3>ما هي Hooks؟</h3>
                <p>
                    Hooks هي دوال توفرها React حتى نستخدم ميزات
                    مثل State والتأثيرات الجانبية داخل Function Components.
                </p>

                <h3>أشهر Hooks</h3>
                <ul>
                    <li>useState لإدارة الحالة.</li>
                    <li>useEffect للتأثيرات الجانبية.</li>
                    <li>useContext لمشاركة البيانات.</li>
                    <li>useRef للاحتفاظ بقيمة أو الوصول إلى عنصر.</li>
                    <li>useMemo لحفظ نتيجة عملية حسابية.</li>
                    <li>useCallback لحفظ مرجع دالة.</li>
                </ul>

                <h3>قواعد Hooks</h3>
                <ul>
                    <li>استخدم Hooks في أعلى مستوى من المكون.</li>
                    <li>لا تستدعِ Hooks داخل if أو loops.</li>
                    <li>استخدمها داخل Function Components أو Custom Hooks.</li>
                </ul>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    ابحث عن الفرق بين useState وuseEffect، واكتب
                    مثالًا بسيطًا لكل منهما.
                </div>
            `
        },

        {
            title: "شرح useEffect",
            content: `
                <h3>ما وظيفة useEffect؟</h3>
                <p>
                    نستخدم useEffect لتنفيذ تأثير جانبي، مثل جلب
                    بيانات من API أو الاشتراك في حدث أو التعامل
                    مع عنوان الصفحة.
                </p>

                <h3>استيراد Hook</h3>
                <pre><code>import { useEffect } from "react";</code></pre>

                <h3>التنفيذ بعد كل Render</h3>
                <pre><code>useEffect(() => {
    console.log("تم عرض المكون");
});</code></pre>

                <h3>التنفيذ عند أول ظهور للمكون</h3>
                <pre><code>useEffect(() => {
    console.log("ظهر المكون لأول مرة");
}, []);</code></pre>

                <h3>التنفيذ عند تغير قيمة معينة</h3>
                <pre><code>useEffect(() => {
    console.log("تغير العدد");
}, [count]);</code></pre>

                <h3>دالة التنظيف Cleanup</h3>
                <pre><code>useEffect(() => {
    const timer = setInterval(() => {
        console.log("تشغيل");
    }, 1000);

    return () => {
        clearInterval(timer);
    };
}, []);</code></pre>

                <div class="note">
                    دالة التنظيف تمنع استمرار المؤقت أو الاشتراك
                    بعد انتهاء الحاجة إليه.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    غيّر عنوان الصفحة باستخدام document.title
                    عند تغير قيمة العداد.
                </div>
            `
        },

        {
            title: "شرح useRef",
            content: `
                <h3>ما هو useRef؟</h3>
                <p>
                    useRef يسمح لنا بالاحتفاظ بقيمة بين عمليات
                    إعادة العرض دون أن يؤدي تغييرها إلى إعادة
                    عرض المكون.
                </p>

                <h3>الوصول إلى عنصر HTML</h3>
                <pre><code>import { useRef } from "react";

function App() {
    const inputRef = useRef(null);

    function focusInput() {
        inputRef.current.focus();
    }

    return (
        &lt;div&gt;
            &lt;input ref={inputRef} /&gt;
            &lt;button onClick={focusInput}&gt;
                التركيز على الحقل
            &lt;/button&gt;
        &lt;/div&gt;
    );
}</code></pre>

                <h3>الاحتفاظ بقيمة</h3>
                <pre><code>const renderCount = useRef(0);

renderCount.current += 1;</code></pre>

                <p>
                    تغيير current لا يؤدي وحده إلى إعادة عرض المكون.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ حقل إدخال وزرًا يجعل المؤشر ينتقل تلقائيًا
                    إلى الحقل عند الضغط.
                </div>
            `
        },

        {
            title: "شرح useContext",
            content: `
                <h3>ما المشكلة التي يحلها useContext؟</h3>
                <p>
                    أحيانًا نحتاج إلى مشاركة بيانات مثل اسم المستخدم
                    أو اللغة بين مكونات كثيرة. بدل تمرير Props عبر
                    مستويات متعددة، يمكننا استخدام Context.
                </p>

                <h3>إنشاء Context</h3>
                <pre><code>import { createContext, useContext } from "react";

const UserContext = createContext(null);

function Profile() {
    const user = useContext(UserContext);

    return &lt;h2&gt;مرحبًا {user.name}&lt;/h2&gt;;
}

function App() {
    const user = { name: "أحمد" };

    return (
        &lt;UserContext.Provider value={user}&gt;
            &lt;Profile /&gt;
        &lt;/UserContext.Provider&gt;
    );
}</code></pre>

                <p>
                    Provider يوفر القيمة للمكونات الموجودة داخله،
                    وuseContext يقرأ هذه القيمة.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ ThemeContext لمشاركة وضع العرض الفاتح
                    أو الداكن بين مكونات التطبيق.
                </div>
            `
        }
    ]
},

{
    title: "المستوى السادس: APIs وجلب البيانات",
    lessons: [

        {
            title: "ما هي API؟",
            content: `
                <h3>تعريف API</h3>
                <p>
                    API هي واجهة تسمح لتطبيقك بالتواصل مع خدمة
                    أو خادم آخر للحصول على بيانات أو إرسالها.
                </p>

                <h3>مثال عملي</h3>
                <p>
                    عندما تفتح تطبيق الطقس، قد يطلب التطبيق بيانات
                    درجة الحرارة من خادم خارجي من خلال API.
                </p>

                <h3>ما هو JSON؟</h3>
                <pre><code>{
    "name": "أحمد",
    "age": 20,
    "course": "React"
}</code></pre>

                <p>
                    JSON صيغة شائعة لتبادل البيانات بين التطبيقات
                    والخوادم.
                </p>

                <h3>طرق HTTP الأساسية</h3>
                <ul>
                    <li>GET لجلب البيانات.</li>
                    <li>POST لإرسال بيانات جديدة.</li>
                    <li>PUT أو PATCH لتعديل البيانات.</li>
                    <li>DELETE لحذف البيانات.</li>
                </ul>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    ابحث عن API عامة تعرض بيانات المستخدمين أو المنتجات
                    وتعرّف على شكل JSON الذي تعيده.
                </div>
            `
        },

        {
            title: "جلب البيانات باستخدام fetch",
            content: `
                <h3>ما وظيفة fetch؟</h3>
                <p>
                    fetch دالة في JavaScript لإرسال طلبات HTTP
                    إلى الخوادم واستقبال الردود.
                </p>

                <h3>مثال داخل React</h3>
                <pre><code>import { useEffect, useState } from "react";

function Users() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getUsers() {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("فشل تحميل البيانات");
                }

                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        getUsers();
    }, []);

    if (loading) return &lt;p&gt;جاري التحميل...&lt;/p&gt;;
    if (error) return &lt;p&gt;{error}&lt;/p&gt;;

    return (
        &lt;ul&gt;
            {users.map(user => (
                &lt;li key={user.id}&gt;{user.name}&lt;/li&gt;
            ))}
        &lt;/ul&gt;
    );
}</code></pre>

                <h3>مراحل الطلب</h3>
                <ol>
                    <li>إرسال الطلب إلى الخادم.</li>
                    <li>انتظار الرد.</li>
                    <li>تحويل الرد إلى JSON.</li>
                    <li>تخزين البيانات في State.</li>
                    <li>عرض البيانات للمستخدم.</li>
                </ol>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    اعرض أسماء المستخدمين وبريدهم الإلكتروني
                    باستخدام API المثال.
                </div>
            `
        },

        {
            title: "إرسال البيانات باستخدام POST",
            content: `
                <h3>متى نستخدم POST؟</h3>
                <p>
                    نستخدم POST عندما نريد إرسال بيانات جديدة إلى
                    الخادم، مثل إنشاء حساب أو إضافة منتج.
                </p>

                <h3>مثال</h3>
                <pre><code>async function addPost() {
    const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                title: "تعلم React",
                body: "أول تجربة لإرسال البيانات",
                userId: 1
            })
        }
    );

    const result = await response.json();
    console.log(result);
}</code></pre>

                <h3>شرح الأجزاء</h3>
                <ul>
                    <li>method تحدد نوع الطلب.</li>
                    <li>headers تحدد نوع البيانات المرسلة.</li>
                    <li>JSON.stringify تحول الكائن إلى نص JSON.</li>
                    <li>body تحتوي على البيانات المرسلة.</li>
                </ul>

                <div class="note">
                    واجهة JSONPlaceholder تجريبية؛ لا تعتمد عليها
                    لتخزين بيانات حقيقية أو حسابات مستخدمين.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ نموذجًا لإضافة منشور وأرسل بياناته
                    باستخدام POST.
                </div>
            `
        },

        {
            title: "إدارة Loading و Error",
            content: `
                <h3>لماذا نحتاج حالات التحميل والخطأ؟</h3>
                <p>
                    طلبات الإنترنت قد تستغرق وقتًا أو تفشل.
                    لذلك يجب أن نوضح للمستخدم حالة العملية.
                </p>

                <h3>إنشاء حالات التطبيق</h3>
                <pre><code>const [data, setData] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);</code></pre>

                <h3>عرض الحالات</h3>
                <pre><code>if (loading) {
    return &lt;p&gt;جاري تحميل البيانات...&lt;/p&gt;;
}

if (error) {
    return &lt;p&gt;حدث خطأ: {error}&lt;/p&gt;;
}

return &lt;div&gt;تم تحميل البيانات&lt;/div&gt;;</code></pre>

                <h3>نصائح مهمة</h3>
                <ul>
                    <li>لا تترك المستخدم أمام صفحة فارغة.</li>
                    <li>اعرض رسالة واضحة عند فشل الطلب.</li>
                    <li>استخدم زر إعادة المحاولة عند الحاجة.</li>
                    <li>تحقق من response.ok قبل استخدام البيانات.</li>
                </ul>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أضف رسالة تحميل ورسالة خطأ إلى تطبيق عرض المستخدمين.
                </div>
            `
        }
    ]
},

{
    title: "المستوى السابع: Routing وإدارة الحالة",
    lessons: [

        {
            title: "مفهوم React Router",
            content: `
                <h3>ما هو Routing؟</h3>
                <p>
                    Routing هو تنظيم التنقل بين صفحات التطبيق.
                    في تطبيق React يمكن عرض مكونات مختلفة حسب
                    عنوان الصفحة دون إعادة تحميل الموقع بالكامل.
                </p>

                <h3>تثبيت React Router</h3>
                <pre><code>npm install react-router-dom</code></pre>

                <h3>إعداد المسارات</h3>
                <pre><code>import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

function Home() {
    return &lt;h1&gt;الرئيسية&lt;/h1&gt;;
}

function About() {
    return &lt;h1&gt;من نحن&lt;/h1&gt;;
}

function App() {
    return (
        &lt;BrowserRouter&gt;
            &lt;Routes&gt;
                &lt;Route path="/" element={&lt;Home /&gt;} /&gt;
                &lt;Route path="/about" element={&lt;About /&gt;} /&gt;
            &lt;/Routes&gt;
        &lt;/BrowserRouter&gt;
    );
}</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ صفحات Home وAbout وContact واربطها بمسارات مختلفة.
                </div>
            `
        },

        {
            title: "التنقل باستخدام Link",
            content: `
                <h3>لماذا نستخدم Link؟</h3>
                <p>
                    يوفر React Router مكون Link للتنقل بين المسارات
                    دون استخدام إعادة تحميل الصفحة التقليدية.
                </p>

                <h3>مثال</h3>
                <pre><code>import { Link } from "react-router-dom";

function Navbar() {
    return (
        &lt;nav&gt;
            &lt;Link to="/"&gt;الرئيسية&lt;/Link&gt;
            &lt;Link to="/about"&gt;من نحن&lt;/Link&gt;
            &lt;Link to="/contact"&gt;اتصل بنا&lt;/Link&gt;
        &lt;/nav&gt;
    );
}</code></pre>

                <h3>المسارات الديناميكية</h3>
                <pre><code>&lt;Route
    path="/products/:id"
    element={&lt;ProductDetails /&gt;}
/&gt;</code></pre>

                <p>
                    يمكن قراءة المعرف داخل المكون باستخدام useParams.
                </p>

                <pre><code>import { useParams } from "react-router-dom";

function ProductDetails() {
    const { id } = useParams();

    return &lt;h2&gt;رقم المنتج: {id}&lt;/h2&gt;;
}</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ قائمة منتجات، واجعل لكل منتج صفحة تفاصيل
                    باستخدام رقم المنتج.
                </div>
            `
        },

        {
            title: "إدارة الحالة المشتركة",
            content: `
                <h3>ما المقصود بالحالة المشتركة؟</h3>
                <p>
                    أحيانًا تحتاج عدة مكونات إلى نفس البيانات،
                    مثل سلة التسوق أو بيانات المستخدم.
                </p>

                <h3>الخيارات المتاحة</h3>
                <ul>
                    <li>رفع State إلى مكون أب مشترك.</li>
                    <li>استخدام Context API.</li>
                    <li>استخدام مكتبات إدارة الحالة عند الحاجة.</li>
                </ul>

                <h3>مثال على رفع State</h3>
                <pre><code>import { useState } from "react";

function CounterDisplay({ count }) {
    return &lt;h2&gt;العدد: {count}&lt;/h2&gt;;
}

function CounterButton({ onIncrease }) {
    return &lt;button onClick={onIncrease}&gt;زيادة&lt;/button&gt;;
}

function App() {
    const [count, setCount] = useState(0);

    return (
        &lt;&gt;
            &lt;CounterDisplay count={count} /&gt;
            &lt;CounterButton
                onIncrease={() => setCount(c => c + 1)}
            /&gt;
        &lt;/&gt;
    );
}</code></pre>

                <p>
                    وضعنا State في المكون الأب، ثم مررنا القيمة
                    والدالة إلى المكونات الأبناء.
                </p>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ سلة تسوق بسيطة، واجعل عدد المنتجات ظاهرًا
                    في مكون Header.
                </div>
            `
        },

        {
            title: "إنشاء Custom Hooks",
            content: `
                <h3>ما هي Custom Hooks؟</h3>
                <p>
                    هي دوال خاصة بنا تبدأ أسماؤها بكلمة use،
                    وتسمح بإعادة استخدام منطق React بين المكونات.
                </p>

                <h3>مثال Hook لإدارة العداد</h3>
                <pre><code>import { useState } from "react";

function useCounter(initialValue = 0) {
    const [count, setCount] = useState(initialValue);

    function increase() {
        setCount(value => value + 1);
    }

    function decrease() {
        setCount(value => value - 1);
    }

    return {
        count,
        increase,
        decrease
    };
}

export default useCounter;</code></pre>

                <h3>استخدام Hook</h3>
                <pre><code>import useCounter from "./useCounter";

function App() {
    const { count, increase, decrease } = useCounter(5);

    return (
        &lt;&gt;
            &lt;h2&gt;{count}&lt;/h2&gt;
            &lt;button onClick={increase}&gt;زيادة&lt;/button&gt;
            &lt;button onClick={decrease}&gt;تقليل&lt;/button&gt;
        &lt;/&gt;
    );
}</code></pre>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ Custom Hook لإدارة حالة إظهار وإخفاء كلمة المرور.
                </div>
            `
        }
    ]
},

{
    title: "المستوى الثامن: الاحتراف والمشاريع والنشر",
    lessons: [

        {
            title: "تحسين أداء تطبيق React",
            content: `
                <h3>لماذا نهتم بالأداء؟</h3>
                <p>
                    التطبيقات الكبيرة قد تحتوي على مكونات وبيانات كثيرة.
                    تحسين الأداء يساعد على تقليل العمليات غير الضرورية
                    وتحسين تجربة المستخدم.
                </p>

                <h3>React.memo</h3>
                <pre><code>import { memo } from "react";

const StudentCard = memo(function StudentCard({ name }) {
    return &lt;h2&gt;{name}&lt;/h2&gt;;
});

export default StudentCard;</code></pre>

                <p>
                    memo قد يمنع إعادة عرض المكون إذا لم تتغير
                    Props الخاصة به وفق المقارنة الافتراضية.
                </p>

                <h3>useMemo</h3>
                <pre><code>import { useMemo } from "react";

const total = useMemo(() => {
    return prices.reduce((sum, price) => sum + price, 0);
}, [prices]);</code></pre>

                <h3>useCallback</h3>
                <pre><code>import { useCallback } from "react";

const handleClick = useCallback(() => {
    console.log("تم الضغط");
}, []);</code></pre>

                <div class="note">
                    لا تستخدم أدوات تحسين الأداء في كل مكان.
                    ابدأ بقياس المشكلة ثم حسّن الأجزاء التي تحتاج ذلك.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ قائمة كبيرة من العناصر، وراقب عمليات إعادة
                    العرض قبل استخدام memo وبعده.
                </div>
            `
        },

        {
            title: "الأمان في تطبيقات React",
            content: `
                <h3>حماية التطبيق</h3>
                <p>
                    بناء واجهة React لا يعني أن التطبيق أصبح آمنًا
                    تلقائيًا. يجب الانتباه إلى البيانات التي تدخل
                    إلى التطبيق وإلى الخادم الذي يتعامل معه.
                </p>

                <h3>قواعد أساسية</h3>
                <ul>
                    <li>لا تضع كلمات المرور أو المفاتيح السرية داخل كود الواجهة.</li>
                    <li>تحقق من بيانات المستخدم في الخادم أيضًا.</li>
                    <li>استخدم HTTPS عند الاتصال بالخدمات.</li>
                    <li>لا تعرض بيانات خاصة لمستخدم غير مصرح له.</li>
                    <li>حدّث المكتبات وتابع الثغرات الأمنية.</li>
                    <li>تجنب عرض HTML غير موثوق باستخدام dangerouslySetInnerHTML.</li>
                </ul>

                <h3>التحقق من الإدخال</h3>
                <pre><code>function validateEmail(email) {
    return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
}</code></pre>

                <div class="note">
                    التحقق داخل React مفيد لتجربة المستخدم، لكنه
                    لا يغني عن التحقق من البيانات والصلاحيات في الخادم.
                </div>

                <div class="practice">
                    <strong>تطبيق:</strong>
                    أنشئ نموذج تسجيل يتحقق من البريد الإلكتروني
                    ويعرض رسالة مناسبة عند إدخال قيمة غير صحيحة.
                </div>
            `
        },

        {
            title: "بناء مشروع متجر إلكتروني",
            content: `
                <h3>فكرة المشروع</h3>
                <p>
                    سنبني متجرًا إلكترونيًا بسيطًا باستخدام React.
                    الهدف هو تطبيق معظم المهارات التي تعلمناها.
                </p>

                <h3>مكونات المشروع</h3>
                <ul>
                    <li>Header يحتوي على اسم المتجر وعدد المنتجات.</li>
                    <li>ProductList لعرض المنتجات.</li>
                    <li>ProductCard لعرض كل منتج.</li>
                    <li>Cart لعرض سلة التسوق.</li>
                    <li>CartItem لعرض المنتج داخل السلة.</li>
                </ul>

                <h3>بيانات المنتجات</h3>
                <pre><code>const products = [
    { id: 1, name: "Laptop", price: 15000 },
    { id: 2, name: "Phone", price: 8000 },
    { id: 3, name: "Headphones", price: 1200 }
];</code></pre>

                <h3>المهارات المستخدمة</h3>
                <ul>
                    <li>Components وProps.</li>
                    <li>useState لإدارة السلة.</li>
                    <li>map لعرض المنتجات.</li>
                    <li>Events لإضافة وحذف المنتجات.</li>
                    <li>CSS لتنسيق واجهة المتجر.</li>
                </ul>

                <div class="practice">
                    <strong>المشروع العملي:</strong>
                    أنشئ متجرًا يسمح بإضافة المنتجات إلى السلة وحذفها
                    وحساب السعر الإجمالي.
                </div>
            `
        },

        {
            title: "بناء ونشر تطبيق React",
            content: `
                <h3>الفرق بين التطوير والإنتاج</h3>
                <p>
                    أثناء التطوير نشغل المشروع على جهازنا المحلي.
                    قبل نشره نجهز نسخة إنتاجية محسنة.
                </p>

                <h3>إنشاء نسخة الإنتاج</h3>
                <pre><code>npm run build</code></pre>

                <p>
                    في مشروع Vite، يتم إنشاء مجلد dist يحتوي على
                    ملفات التطبيق الجاهزة للنشر.
                </p>

                <h3>معاينة نسخة الإنتاج محليًا</h3>
                <pre><code>npm run preview</code></pre>

                <h3>أماكن نشر التطبيق</h3>
                <ul>
                    <li>GitHub Pages للمشاريع المناسبة له.</li>
                    <li>Netlify.</li>
                    <li>Vercel.</li>
                </ul>

                <h3>قبل النشر</h3>
                <ul>
                    <li>اختبر جميع الصفحات والأزرار.</li>
                    <li>تأكد من عدم وجود أخطاء في Console.</li>
                    <li>تأكد من صحة مسارات الصور والملفات.</li>
                    <li>اختبر الموقع على الهاتف والكمبيوتر.</li>
                    <li>لا تضع أسرار الخادم داخل ملفات الواجهة.</li>
                </ul>

                <div class="practice">
                    <strong>المهمة النهائية:</strong>
                    أنشئ تطبيق React كاملًا، ثم جهز نسخة الإنتاج
                    وانشرها على الإنترنت.
                </div>

                <div class="note">
                    إذا استخدمت React Router مع استضافة ثابتة،
                    تأكد من إعداد الاستضافة لإعادة توجيه المسارات
                    إلى صفحة التطبيق الرئيسية.
                </div>
            `
        }
    ]
}

];

// =========================================
// تجهيز الدروس
// =========================================

let allReactLessons = [];

reactLevels.forEach((level, levelIndex) => {
    level.lessons.forEach((lesson, lessonIndex) => {
        allReactLessons.push({
            title: lesson.title,
            content: lesson.content,
            levelTitle: level.title,
            levelIndex: levelIndex,
            lessonIndex: lessonIndex
        });
    });
});

let currentLessonIndex = 0;

// =========================================
// تحميل التقدم المحفوظ
// =========================================

let completedReactLessons = [];

try {
    const savedProgress = JSON.parse(
        localStorage.getItem(REACT_PROGRESS_KEY)
    );

    if (Array.isArray(savedProgress)) {
        completedReactLessons = savedProgress.filter(index =>
            Number.isInteger(index) &&
            index >= 0 &&
            index < allReactLessons.length
        );
    }
} catch (error) {
    completedReactLessons = [];
}

// =========================================
// حفظ التقدم
// =========================================

function saveReactProgress() {
    localStorage.setItem(
        REACT_PROGRESS_KEY,
        JSON.stringify(completedReactLessons)
    );
}

// =========================================
// تحديث شريط التقدم
// =========================================

function updateReactProgress() {
    const total = allReactLessons.length;
    const completed = completedReactLessons.length;

    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    progressBar.style.width = percentage + "%";
    progressText.textContent = percentage + "%";
    completedText.textContent =
        `أكملت ${completed} من ${total} درس`;
}

// =========================================
// إنشاء قائمة المستويات والدروس
// =========================================

function buildReactLevels() {
    levelsContainer.innerHTML = "";

    reactLevels.forEach((level, levelIndex) => {
        const group = document.createElement("div");
        group.className = "level-group";

        const titleButton = document.createElement("button");
        titleButton.className = "level-title";
        titleButton.type = "button";
        titleButton.textContent = level.title;

        const lessonList = document.createElement("div");
        lessonList.className = "lesson-list";

        level.lessons.forEach((lesson, lessonIndex) => {
            const globalIndex =
                reactLevels
                    .slice(0, levelIndex)
                    .reduce((sum, item) => sum + item.lessons.length, 0)
                + lessonIndex;

            const lessonButton = document.createElement("button");
            lessonButton.type = "button";
            lessonButton.className = "lesson-item";
            lessonButton.dataset.index = globalIndex;

            const isCompleted =
                completedReactLessons.includes(globalIndex);

            lessonButton.textContent =
                (isCompleted ? "✓ " : "📘 ") + lesson.title;

            if (isCompleted) {
                lessonButton.classList.add("completed");
            }

            lessonButton.addEventListener("click", () => {
                showReactLesson(globalIndex);
            });

            lessonList.appendChild(lessonButton);
        });

        titleButton.addEventListener("click", () => {
            lessonList.hidden = !lessonList.hidden;
        });

        group.appendChild(titleButton);
        group.appendChild(lessonList);
        levelsContainer.appendChild(group);
    });
}

// =========================================
// عرض الدرس
// =========================================

function showReactLesson(index) {
    if (index < 0 || index >= allReactLessons.length) {
        return;
    }

    currentLessonIndex = index;

    const lesson = allReactLessons[index];

    welcomeMessage.hidden = true;
    lessonSection.hidden = false;
    quizSection.hidden = false;

    lessonLevel.textContent = lesson.levelTitle;
    lessonTitle.textContent = lesson.title;
    lessonBody.innerHTML = lesson.content;

    const isCompleted =
        completedReactLessons.includes(index);

    completeLessonBtn.textContent = isCompleted
        ? "✓ تم إكمال الدرس"
        : "✓ إكمال الدرس";

    completeLessonBtn.disabled = isCompleted;

    completeLessonBtn.style.opacity = isCompleted ? "0.7" : "1";

    nextLessonBtn.disabled =
        index === allReactLessons.length - 1;

    nextLessonBtn.style.opacity =
        nextLessonBtn.disabled ? "0.5" : "1";

    document.querySelectorAll(".lesson-item").forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.index) === index
        );
    });

    buildReactLevels();
    highlightCurrentReactLesson(index);
    updateReactProgress();

    lessonSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// =========================================
// تمييز الدرس الحالي
// =========================================

function highlightCurrentReactLesson(index) {
    document.querySelectorAll(".lesson-item").forEach(button => {
        button.classList.toggle(
            "active",
            Number(button.dataset.index) === index
        );
    });
}

// =========================================
// إكمال الدرس
// =========================================

function completeReactLesson() {
    if (completedReactLessons.includes(currentLessonIndex)) {
        return;
    }

    completedReactLessons.push(currentLessonIndex);

    saveReactProgress();
    buildReactLevels();
    updateReactProgress();
    highlightCurrentReactLesson(currentLessonIndex);

    completeLessonBtn.textContent = "✓ تم إكمال الدرس";
    completeLessonBtn.disabled = true;
    completeLessonBtn.style.opacity = "0.7";

    alert("أحسنت! تم تسجيل إكمال الدرس بنجاح 🎉");

    if (completedReactLessons.length === allReactLessons.length) {
        alert("مبروك! لقد أكملت جميع دروس كورس React.js 🏆");
    }
}

// =========================================
// الدرس التالي
// =========================================

function nextReactLesson() {
    if (currentLessonIndex < allReactLessons.length - 1) {
        showReactLesson(currentLessonIndex + 1);
    }
}

// =========================================
// بنك أسئلة الاختبارات
// 3 أسئلة لكل مستوى
// =========================================

const reactQuizBank = [

    // المستوى الأول
    [
        {
            question: "ما هي React؟",
            options: [
                "لغة برمجة مستقلة",
                "مكتبة JavaScript لبناء واجهات المستخدم",
                "قاعدة بيانات",
                "لغة لتنسيق الصفحات"
            ],
            answer: 1,
            explanation: "React مكتبة JavaScript لبناء واجهات المستخدم."
        },
        {
            question: "ما وظيفة Node.js في بيئة React؟",
            options: [
                "تصميم الصور",
                "تشغيل JavaScript خارج المتصفح وأدوات المشروع",
                "كتابة CSS فقط",
                "تخزين قواعد البيانات"
            ],
            answer: 1,
            explanation: "Node.js بيئة تشغيل نستخدمها لتشغيل أدوات تطوير المشروع."
        },
        {
            question: "ما الأمر الذي يشغل مشروع Vite أثناء التطوير؟",
            options: [
                "npm run dev",
                "npm delete",
                "node remove",
                "npm close"
            ],
            answer: 0,
            explanation: "الأمر npm run dev يشغل خادم التطوير."
        }
    ],

    // المستوى الثاني
    [
        {
            question: "ما المقصود بـ Component؟",
            options: [
                "قاعدة بيانات",
                "جزء مستقل من واجهة المستخدم",
                "ملف صورة",
                "أمر في Terminal"
            ],
            answer: 1,
            explanation: "Component هو جزء قابل لإعادة الاستخدام من واجهة التطبيق."
        },
        {
            question: "ما هي JSX؟",
            options: [
                "صيغة لكتابة واجهات تشبه HTML داخل JavaScript",
                "لغة قواعد بيانات",
                "برنامج لتعديل الصور",
                "متصفح إنترنت"
            ],
            answer: 0,
            explanation: "JSX تسمح بكتابة عناصر الواجهة داخل JavaScript."
        },
        {
            question: "ما الخاصية التي نستخدمها بدل class في JSX؟",
            options: [
                "cssClass",
                "className",
                "styleName",
                "htmlClass"
            ],
            answer: 1,
            explanation: "نستخدم className في JSX لتحديد اسم الفئة."
        }
    ],

    // المستوى الثالث
    [
        {
            question: "ما وظيفة Props؟",
            options: [
                "تمرير البيانات بين المكونات",
                "حذف المشروع",
                "تنسيق الخط",
                "تشغيل الخادم"
            ],
            answer: 0,
            explanation: "Props تستخدم لتمرير البيانات من المكون الأب إلى الابن."
        },
        {
            question: "ما وظيفة useState؟",
            options: [
                "إنشاء ملفات CSS",
                "إدارة الحالة داخل المكون",
                "إنشاء قاعدة بيانات",
                "تغيير عنوان الموقع فقط"
            ],
            answer: 1,
            explanation: "useState تسمح بإنشاء حالة وتحديثها داخل المكون."
        },
        {
            question: "أي حدث يستخدم عند الضغط على زر في React؟",
            options: [
                "onPressHTML",
                "onClick",
                "onButton",
                "clickEvent"
            ],
            answer: 1,
            explanation: "onClick هو الحدث المستخدم للتعامل مع الضغط."
        }
    ],

    // المستوى الرابع
    [
        {
            question: "ما وظيفة map في React؟",
            options: [
                "تحويل عناصر المصفوفة إلى عناصر واجهة",
                "إغلاق المتصفح",
                "حذف ملفات المشروع",
                "إنشاء قاعدة بيانات"
            ],
            answer: 0,
            explanation: "map تستخدم غالبًا لعرض عناصر المصفوفات."
        },
        {
            question: "لماذا نستخدم key في القوائم؟",
            options: [
                "لتغيير لون العنصر",
                "لتمييز العناصر بشكل فريد",
                "لإخفاء القائمة",
                "لتغيير الخط"
            ],
            answer: 1,
            explanation: "key تساعد React على تتبع العناصر عند تحديث القوائم."
        },
        {
            question: "ما وظيفة event.preventDefault()؟",
            options: [
                "منع السلوك الافتراضي للحدث",
                "حذف النموذج",
                "تحديث الصفحة دائمًا",
                "إغلاق التطبيق"
            ],
            answer: 0,
            explanation: "تمنع تنفيذ السلوك الافتراضي، مثل إعادة تحميل الصفحة عند إرسال نموذج."
        }
    ],

    // المستوى الخامس
    [
        {
            question: "ما وظيفة useEffect؟",
            options: [
                "تنفيذ التأثيرات الجانبية",
                "إنشاء CSS",
                "إنشاء الصور",
                "حذف المكونات"
            ],
            answer: 0,
            explanation: "useEffect تستخدم للتأثيرات مثل جلب البيانات والاشتراكات."
        },
        {
            question: "ما الذي يحدث عادة عند استخدام useEffect مع مصفوفة اعتماد فارغة؟",
            options: [
                "تنفذ بعد كل تغيير في State",
                "تنفذ عند ظهور المكون لأول مرة",
                "لا تنفذ مطلقًا",
                "تحذف المكون"
            ],
            answer: 1,
            explanation: "مصفوفة الاعتماد الفارغة تجعل التأثير يعمل عند ظهور المكون، مع مراعاة سلوك Strict Mode في التطوير."
        },
        {
            question: "ما وظيفة useRef؟",
            options: [
                "الاحتفاظ بمرجع أو قيمة بين عمليات العرض",
                "إنشاء مسار جديد",
                "إرسال بريد إلكتروني",
                "تنسيق العناصر"
            ],
            answer: 0,
            explanation: "useRef تحفظ قيمة بين عمليات العرض ويمكن استخدامها للوصول إلى عناصر DOM."
        }
    ],

    // المستوى السادس
    [
        {
            question: "ما وظيفة fetch؟",
            options: [
                "إرسال طلبات HTTP",
                "تصميم الأزرار",
                "إنشاء Components تلقائيًا",
                "إغلاق الصفحة"
            ],
            answer: 0,
            explanation: "fetch تستخدم للتواصل مع الخوادم وجلب أو إرسال البيانات."
        },
        {
            question: "ما وظيفة response.json()؟",
            options: [
                "حذف الرد",
                "قراءة جسم الرد وتحويل JSON إلى قيمة JavaScript",
                "تغيير عنوان الموقع",
                "إعادة تشغيل الخادم"
            ],
            answer: 1,
            explanation: "response.json تحول جسم الرد إلى قيمة JavaScript بشكل غير متزامن."
        },
        {
            question: "أي طريقة HTTP تستخدم عادة لإنشاء بيانات جديدة؟",
            options: [
                "GET",
                "POST",
                "READ",
                "OPEN"
            ],
            answer: 1,
            explanation: "POST تستخدم عادة لإرسال بيانات جديدة إلى الخادم."
        }
    ],

    // المستوى السابع
    [
        {
            question: "ما وظيفة React Router؟",
            options: [
                "إدارة التنقل بين صفحات التطبيق",
                "تغيير ألوان الصفحة",
                "إنشاء الصور",
                "إدارة ملفات الكمبيوتر"
            ],
            answer: 0,
            explanation: "React Router ينظم التنقل بين المسارات داخل التطبيق."
        },
        {
            question: "ما المكون المستخدم للتنقل بين المسارات؟",
            options: [
                "Link",
                "Image",
                "Style",
                "Database"
            ],
            answer: 0,
            explanation: "Link يوفر وسيلة للتنقل بين مسارات التطبيق."
        },
        {
            question: "ما وظيفة useContext؟",
            options: [
                "قراءة قيمة Context",
                "حذف State",
                "إنشاء ملف HTML",
                "تشغيل API"
            ],
            answer: 0,
            explanation: "useContext تقرأ القيمة التي يوفرها Context."
        }
    ],

    // المستوى الثامن
    [
        {
            question: "ما وظيفة React.memo؟",
            options: [
                "المساعدة في تجنب إعادة عرض مكون عند عدم تغير Props",
                "إنشاء قاعدة بيانات",
                "إرسال طلب POST",
                "إنشاء صفحة HTML"
            ],
            answer: 0,
            explanation: "memo قد تمنع إعادة عرض المكون إذا لم تتغير Props."
        },
        {
            question: "ما الأمر المستخدم لإنشاء نسخة إنتاجية في Vite؟",
            options: [
                "npm run build",
                "npm run delete",
                "npm stop",
                "npm remove"
            ],
            answer: 0,
            explanation: "npm run build ينشئ نسخة الإنتاج داخل مجلد dist."
        },
        {
            question: "هل يكفي التحقق من البيانات داخل React لحماية الخادم؟",
            options: [
                "نعم دائمًا",
                "لا، يجب التحقق من البيانات والصلاحيات في الخادم أيضًا",
                "نعم إذا استخدمنا CSS",
                "لا نحتاج إلى تحقق"
            ],
            answer: 1,
            explanation: "التحقق داخل الواجهة لا يغني عن التحقق في الخادم."
        }
    ]
];

// =========================================
// حفظ نتائج الاختبارات
// =========================================

let reactQuizResults = {};

try {
    const savedResults = JSON.parse(
        localStorage.getItem(REACT_RESULTS_KEY)
    );

    if (
        savedResults &&
        typeof savedResults === "object" &&
        !Array.isArray(savedResults)
    ) {
        reactQuizResults = savedResults;
    }
} catch (error) {
    reactQuizResults = {};
}

function saveReactQuizResults() {
    localStorage.setItem(
        REACT_RESULTS_KEY,
        JSON.stringify(reactQuizResults)
    );
}

// =========================================
// إنشاء أزرار الاختبارات
// =========================================

function buildReactQuizButtons() {
    quizButtons.innerHTML = "";

    reactLevels.forEach((level, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = `اختبار المستوى ${index + 1}`;

        button.addEventListener("click", () => {
            startReactQuiz(index);
        });

        quizButtons.appendChild(button);
    });

    const finalButton = document.createElement("button");
    finalButton.type = "button";
    finalButton.textContent = "🏆 الامتحان النهائي";

    finalButton.addEventListener("click", startReactFinalExam);

    quizButtons.appendChild(finalButton);
}

// =========================================
// تشغيل اختبار مستوى
// =========================================

function startReactQuiz(levelIndex) {
    const questions = reactQuizBank[levelIndex];

    renderReactQuiz(
        questions,
        `اختبار المستوى ${levelIndex + 1}`,
        `level-${levelIndex + 1}`
    );
}

// =========================================
// الامتحان النهائي
// =========================================

function startReactFinalExam() {
    const finalQuestions = reactQuizBank.flat();

    renderReactQuiz(
        finalQuestions,
        "الامتحان النهائي لكورس React.js",
        "final"
    );
}

// =========================================
// عرض الاختبار
// =========================================

function renderReactQuiz(questions, title, resultKey) {
    quizContainer.innerHTML = "";

    const heading = document.createElement("h3");
    heading.textContent = title;
    quizContainer.appendChild(heading);

    const form = document.createElement("form");
    form.id = "reactQuizForm";

    questions.forEach((question, questionIndex) => {
        const questionBox = document.createElement("div");
        questionBox.className = "quiz-question";

        const questionTitle = document.createElement("h3");
        questionTitle.textContent =
            `${questionIndex + 1}. ${question.question}`;

        questionBox.appendChild(questionTitle);

        question.options.forEach((option, optionIndex) => {
            const label = document.createElement("label");
            label.className = "quiz-option";

            const radio = document.createElement("input");
            radio.type = "radio";
            radio.name = `question-${questionIndex}`;
            radio.value = optionIndex;
            radio.required = true;

            label.appendChild(radio);
            label.appendChild(
                document.createTextNode(" " + option)
            );

            questionBox.appendChild(label);
        });

        form.appendChild(questionBox);
    });

    const submitButton = document.createElement("button");
    submitButton.type = "submit";
    submitButton.className = "quiz-submit";
    submitButton.textContent = "تصحيح الاختبار";

    form.appendChild(submitButton);

    const resultBox = document.createElement("div");
    resultBox.className = "quiz-result";
    resultBox.hidden = true;

    form.addEventListener("submit", function(event) {
        event.preventDefault();

        let score = 0;
        let reviewHTML = "";

        questions.forEach((question, questionIndex) => {
            const selected = form.querySelector(
                `input[name="question-${questionIndex}"]:checked`
            );

            const selectedAnswer = Number(selected.value);
            const isCorrect = selectedAnswer === question.answer;

            if (isCorrect) {
                score++;
            }

            reviewHTML += `
                <div class="quiz-question">
                    <h3>${questionIndex + 1}. ${question.question}</h3>
                    <p>
                        إجابتك:
                        ${question.options[selectedAnswer]}
                    </p>
                    <p>
                        الإجابة الصحيحة:
                        ${question.options[question.answer]}
                    </p>
                    <p>
                        ${isCorrect ? "✓ إجابة صحيحة" : "✗ إجابة غير صحيحة"}
                    </p>
                    <p>${question.explanation}</p>
                </div>
            `;
        });

        const percentage = Math.round(
            (score / questions.length) * 100
        );

        const passed = percentage >= 60;

        reactQuizResults[resultKey] = {
            score: score,
            total: questions.length,
            percentage: percentage,
            passed: passed,
            date: new Date().toISOString()
        };

        saveReactQuizResults();

        resultBox.hidden = false;

        resultBox.innerHTML = `
            <h3>${passed ? "🎉 أحسنت! نجحت في الاختبار" : "حاول مرة أخرى"}</h3>
            <p>درجتك: ${score} من ${questions.length}</p>
            <p>النسبة: ${percentage}%</p>
            <p>${passed ? "مبروك، اجتزت الاختبار." : "تحتاج إلى 60% على الأقل للنجاح."}</p>
            <hr>
            <h3>مراجعة الإجابات</h3>
            ${reviewHTML}
        `;

        submitButton.disabled = true;
        submitButton.textContent = "تم تصحيح الاختبار";

        resultBox.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });

    quizContainer.appendChild(form);
    quizContainer.appendChild(resultBox);

    quizContainer.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// =========================================
// ربط الأزرار
// =========================================

completeLessonBtn.addEventListener(
    "click",
    completeReactLesson
);

nextLessonBtn.addEventListener(
    "click",
    nextReactLesson
);

// =========================================
// تشغيل الكورس
// =========================================

buildReactLevels();
buildReactQuizButtons();
updateReactProgress();

// فتح أول درس تلقائيًا
if (allReactLessons.length > 0) {
    showReactLesson(0);
}
