
"use strict";

const phpLevels = [
{
title: "المستوى الأول: مقدمة PHP وتجهيز بيئة العمل",
lessons: [
{
title: "ما هي لغة PHP؟",
body: `
<h3>ما هي PHP؟</h3>
<p>PHP لغة برمجة تعمل على الخادم (Server Side)، وتستخدم في إنشاء مواقع الويب الديناميكية والتطبيقات.</p>
<h3>ماذا يمكننا أن نفعل بها؟</h3>
<ul>
<li>إنشاء صفحات ويب ديناميكية.</li>
<li>إنشاء أنظمة تسجيل الدخول.</li>
<li>التعامل مع قواعد البيانات.</li>
<li>بناء المتاجر الإلكترونية.</li>
<li>إنشاء لوحات تحكم للمواقع.</li>
</ul>
<p>تُنفذ PHP على الخادم، ثم يرسل الخادم النتيجة إلى المتصفح.</p>
`
},
{
title: "كيف تعمل PHP داخل الموقع؟",
body: `
<h3>طريقة العمل</h3>
<p>عندما يطلب المستخدم صفحة PHP، يستقبل الخادم الطلب وينفذ كود PHP ثم يرسل HTML الناتج إلى المتصفح.</p>
<pre><code>&lt;?php
echo "Hello World";
?&gt;</code></pre>
<p>المتصفح لا ينفذ PHP مباشرة، بل يستقبل الناتج الذي أنشأه الخادم.</p>
`
},
{
title: "تثبيت PHP وبيئة العمل",
body: `
<h3>تجهيز بيئة PHP</h3>
<p>يمكن استخدام XAMPP لتشغيل PHP محليًا على جهازك.</p>
<ul>
<li>ثبّت XAMPP من موقعه الرسمي.</li>
<li>شغّل Apache من لوحة التحكم.</li>
<li>افتح مجلد htdocs.</li>
<li>أنشئ داخله مجلدًا لمشروعك.</li>
<li>ضع ملفات PHP بداخله.</li>
</ul>
<p>يمكن أيضًا استخدام PHP CLI بعد تثبيت PHP وإضافته إلى PATH.</p>
`
},
{
title: "كتابة أول برنامج PHP",
body: `
<h3>أول برنامج</h3>
<p>تبدأ تعليمات PHP بالعلامة &lt;?php وتنتهي بعلامة ?&gt;.</p>
<pre><code>&lt;?php
echo "مرحبًا بك في PHP";
?&gt;</code></pre>
<p>الأمر echo يعرض النصوص والقيم.</p>
`
},
{
title: "التعليقات في PHP",
body: `
<h3>التعليقات</h3>
<p>التعليقات هي ملاحظات داخل الكود لا ينفذها البرنامج.</p>
<pre><code>&lt;?php
// تعليق لسطر واحد

# تعليق لسطر واحد

/*
تعليق
متعدد الأسطر
*/

echo "PHP";
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى الثاني: المتغيرات وأنواع البيانات",
lessons: [
{
title: "المتغيرات Variables",
body: `
<h3>ما هو المتغير؟</h3>
<p>المتغير مساحة تحمل قيمة يمكن استخدامها وتغييرها. يبدأ اسم المتغير بعلامة الدولار $.</p>
<pre><code>&lt;?php
$name = "Ahmed";
$age = 20;

echo $name;
echo $age;
?&gt;</code></pre>
`
},
{
title: "أنواع البيانات Data Types",
body: `
<h3>أنواع البيانات</h3>
<ul>
<li>String: النصوص.</li>
<li>Integer: الأعداد الصحيحة.</li>
<li>Float: الأعداد العشرية.</li>
<li>Boolean: true أو false.</li>
<li>Array: المصفوفات.</li>
<li>NULL: قيمة فارغة.</li>
</ul>
<pre><code>&lt;?php
$name = "Ali";
$age = 22;
$price = 15.5;
$isStudent = true;
?&gt;</code></pre>
`
},
{
title: "الثوابت Constants",
body: `
<h3>الثوابت</h3>
<p>الثابت قيمة لا تتغير أثناء تنفيذ البرنامج.</p>
<pre><code>&lt;?php
define("SITE_NAME", "Student Academy");
const TAX = 0.14;

echo SITE_NAME;
echo TAX;
?&gt;</code></pre>
`
},
{
title: "التحويل بين أنواع البيانات",
body: `
<h3>Type Casting</h3>
<p>يمكن تحويل قيمة من نوع إلى آخر.</p>
<pre><code>&lt;?php
$number = "25";

$number = (int) $number;
$price = (float) "19.5";

var_dump($number);
var_dump($price);
?&gt;</code></pre>
`
},
{
title: "معرفة نوع البيانات",
body: `
<h3>الدالة gettype</h3>
<pre><code>&lt;?php
$value = 100;

echo gettype($value);
var_dump($value);
?&gt;</code></pre>
<p>تساعدنا var_dump في معرفة نوع القيمة ومحتواها.</p>
`
}
]
},

{
title: "المستوى الثالث: العمليات والشروط والحلقات",
lessons: [
{
title: "العمليات الحسابية",
body: `
<h3>Arithmetic Operators</h3>
<pre><code>&lt;?php
$a = 10;
$b = 3;

echo $a + $b;
echo $a - $b;
echo $a * $b;
echo $a / $b;
echo $a % $b;
?&gt;</code></pre>
`
},
{
title: "عمليات المقارنة",
body: `
<h3>Comparison Operators</h3>
<p>تستخدم لمقارنة القيم وإرجاع true أو false.</p>
<pre><code>&lt;?php
$a = 10;
$b = 20;

var_dump($a == $b);
var_dump($a === $b);
var_dump($a != $b);
var_dump($a > $b);
var_dump($a < $b);
?&gt;</code></pre>
<p>العلامة === تقارن القيمة والنوع معًا.</p>
`
},
{
title: "العمليات المنطقية",
body: `
<h3>Logical Operators</h3>
<pre><code>&lt;?php
$age = 20;
$hasCard = true;

if ($age >= 18 && $hasCard) {
    echo "مسموح بالدخول";
}
?&gt;</code></pre>
<p>من أشهر العمليات: && و || و !.</p>
`
},
{
title: "الشروط if و else",
body: `
<h3>الشروط</h3>
<pre><code>&lt;?php
$grade = 85;

if ($grade >= 90) {
    echo "ممتاز";
} elseif ($grade >= 75) {
    echo "جيد جدًا";
} else {
    echo "تحتاج إلى تحسين";
}
?&gt;</code></pre>
`
},
{
title: "Switch",
body: `
<h3>جملة switch</h3>
<pre><code>&lt;?php
$day = 2;

switch ($day) {
    case 1:
        echo "السبت";
        break;
    case 2:
        echo "الأحد";
        break;
    default:
        echo "يوم آخر";
}
?&gt;</code></pre>
`
},
{
title: "حلقة for",
body: `
<h3>حلقة for</h3>
<pre><code>&lt;?php
for ($i = 1; $i <= 5; $i++) {
    echo $i . "&lt;br&gt;";
}
?&gt;</code></pre>
`
},
{
title: "حلقة while و do while",
body: `
<h3>الحلقات التكرارية</h3>
<pre><code>&lt;?php
$i = 1;

while ($i <= 5) {
    echo $i;
    $i++;
}

$j = 1;

do {
    echo $j;
    $j++;
} while ($j <= 5);
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى الرابع: المصفوفات والنصوص",
lessons: [
{
title: "المصفوفات Indexed Arrays",
body: `
<h3>المصفوفات</h3>
<pre><code>&lt;?php
$colors = ["Red", "Green", "Blue"];

echo $colors[0];
echo $colors[1];
?&gt;</code></pre>
`
},
{
title: "المصفوفات Associative",
body: `
<h3>المصفوفات الترابطية</h3>
<pre><code>&lt;?php
$student = [
    "name" => "Ahmed",
    "age" => 20,
    "grade" => 90
];

echo $student["name"];
?&gt;</code></pre>
`
},
{
title: "المصفوفات متعددة الأبعاد",
body: `
<h3>Multidimensional Arrays</h3>
<pre><code>&lt;?php
$students = [
    ["Ahmed", 90],
    ["Mona", 95],
    ["Ali", 80]
];

echo $students[0][0];
echo $students[0][1];
?&gt;</code></pre>
`
},
{
title: "التعامل مع المصفوفات",
body: `
<h3>دوال المصفوفات</h3>
<pre><code>&lt;?php
$numbers = [5, 2, 9];

array_push($numbers, 10);
sort($numbers);

echo count($numbers);
print_r($numbers);
?&gt;</code></pre>
`
},
{
title: "التعامل مع النصوص",
body: `
<h3>String Functions</h3>
<pre><code>&lt;?php
$text = "Hello PHP";

echo strlen($text);
echo strtoupper($text);
echo strtolower($text);
echo str_replace("PHP", "World", $text);
?&gt;</code></pre>
`
},
{
title: "دمج النصوص",
body: `
<h3>Concatenation</h3>
<pre><code>&lt;?php
$first = "Student";
$second = "Academy";

echo $first . " " . $second;
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى الخامس: الدوال والبرمجة المنظمة",
lessons: [
{
title: "إنشاء الدوال",
body: `
<h3>Functions</h3>
<pre><code>&lt;?php
function sayHello() {
    echo "Hello Student";
}

sayHello();
?&gt;</code></pre>
`
},
{
title: "الدوال والمعاملات",
body: `
<h3>Parameters</h3>
<pre><code>&lt;?php
function welcome($name) {
    echo "Welcome " . $name;
}

welcome("Ahmed");
?&gt;</code></pre>
`
},
{
title: "إرجاع القيم Return",
body: `
<h3>Return</h3>
<pre><code>&lt;?php
function add($a, $b) {
    return $a + $b;
}

$result = add(5, 7);
echo $result;
?&gt;</code></pre>
`
},
{
title: "القيم الافتراضية",
body: `
<h3>Default Parameters</h3>
<pre><code>&lt;?php
function greet($name = "Student") {
    return "Hello " . $name;
}

echo greet();
echo greet("Ali");
?&gt;</code></pre>
`
},
{
title: "نطاق المتغيرات",
body: `
<h3>Variable Scope</h3>
<pre><code>&lt;?php
$site = "Academy";

function showSite() {
    global $site;
    echo $site;
}

showSite();
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى السادس: التعامل مع النماذج والملفات",
lessons: [
{
title: "نماذج HTML مع PHP",
body: `
<h3>HTML Forms</h3>
<p>يمكن إرسال بيانات المستخدم إلى ملف PHP باستخدام نموذج HTML.</p>
<pre><code>&lt;form action="process.php" method="POST"&gt;
    &lt;input name="username" required&gt;
    &lt;button type="submit"&gt;إرسال&lt;/button&gt;
&lt;/form&gt;</code></pre>
`
},
{
title: "استقبال البيانات باستخدام GET",
body: `
<h3>GET</h3>
<pre><code>&lt;?php
$name = $_GET["name"] ?? "";
echo htmlspecialchars($name);
?&gt;</code></pre>
<p>تظهر بيانات GET عادةً في عنوان الصفحة، لذلك لا تستخدمها للبيانات السرية.</p>
`
},
{
title: "استقبال البيانات باستخدام POST",
body: `
<h3>POST</h3>
<pre><code>&lt;?php
$name = $_POST["name"] ?? "";
echo htmlspecialchars($name, ENT_QUOTES, "UTF-8");
?&gt;</code></pre>
<p>استخدم التحقق من البيانات قبل حفظها أو التعامل معها.</p>
`
},
{
title: "التحقق من المدخلات",
body: `
<h3>Validation</h3>
<pre><code>&lt;?php
$email = $_POST["email"] ?? "";

if (filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo "البريد صحيح";
} else {
    echo "البريد غير صحيح";
}
?&gt;</code></pre>
`
},
{
title: "رفع الملفات",
body: `
<h3>File Upload</h3>
<p>يمكن استقبال الملفات باستخدام $_FILES، ولكن يجب التحقق من نوع الملف وحجمه واسمه، وتخزينه باسم عشوائي في مجلد غير قابل لتنفيذ السكربتات.</p>
<pre><code>&lt;form method="POST" enctype="multipart/form-data"&gt;
    &lt;input type="file" name="document"&gt;
    &lt;button&gt;رفع&lt;/button&gt;
&lt;/form&gt;</code></pre>
`
},
{
title: "قراءة وكتابة الملفات",
body: `
<h3>File Handling</h3>
<pre><code>&lt;?php
file_put_contents("notes.txt", "Hello PHP");

$content = file_get_contents("notes.txt");

echo htmlspecialchars($content);
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى السابع: قواعد البيانات و MySQL",
lessons: [
{
title: "مقدمة قواعد البيانات",
body: `
<h3>ما هي قاعدة البيانات؟</h3>
<p>قاعدة البيانات مكان منظم لحفظ المعلومات واسترجاعها. تستخدم PHP غالبًا مع MySQL أو MariaDB.</p>
<p>تحتاج إلى فهم الجداول والصفوف والأعمدة والمفاتيح الأساسية.</p>
`
},
{
title: "إنشاء قاعدة بيانات",
body: `
<h3>إنشاء قاعدة بيانات</h3>
<pre><code>CREATE DATABASE academy;

USE academy;

CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) NOT NULL
);</code></pre>
`
},
{
title: "الاتصال بقاعدة البيانات PDO",
body: `
<h3>الاتصال باستخدام PDO</h3>
<pre><code>&lt;?php
$pdo = new PDO(
    "mysql:host=localhost;dbname=academy;charset=utf8mb4",
    "root",
    ""
);

$pdo-&gt;setAttribute(
    PDO::ATTR_ERRMODE,
    PDO::ERRMODE_EXCEPTION
);
?&gt;</code></pre>
<p>استخدم إعدادات اتصال آمنة ولا تضع كلمات مرور قاعدة البيانات في ملفات عامة.</p>
`
},
{
title: "إضافة البيانات INSERT",
body: `
<h3>إضافة بيانات</h3>
<pre><code>&lt;?php
$sql = "INSERT INTO students (name, email)
        VALUES (:name, :email)";

$stmt = $pdo-&gt;prepare($sql);

$stmt-&gt;execute([
    "name" => "Ahmed",
    "email" => "ahmed@example.com"
]);
?&gt;</code></pre>
`
},
{
title: "قراءة البيانات SELECT",
body: `
<h3>قراءة البيانات</h3>
<pre><code>&lt;?php
$stmt = $pdo-&gt;query("SELECT * FROM students");

$students = $stmt-&gt;fetchAll(PDO::FETCH_ASSOC);

foreach ($students as $student) {
    echo htmlspecialchars($student["name"]);
}
?&gt;</code></pre>
`
},
{
title: "تعديل وحذف البيانات",
body: `
<h3>UPDATE و DELETE</h3>
<pre><code>&lt;?php
$stmt = $pdo-&gt;prepare(
    "UPDATE students SET name = ? WHERE id = ?"
);

$stmt-&gt;execute(["Ali", 1]);

$stmt = $pdo-&gt;prepare(
    "DELETE FROM students WHERE id = ?"
);

$stmt-&gt;execute([2]);
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى الثامن: تسجيل الدخول والجلسات",
lessons: [
{
title: "مقدمة Sessions",
body: `
<h3>الجلسات</h3>
<p>تساعد الجلسات في حفظ حالة المستخدم بين صفحات الموقع.</p>
<pre><code>&lt;?php
session_start();

$_SESSION["username"] = "Ahmed";

echo $_SESSION["username"];
?&gt;</code></pre>
`
},
{
title: "Cookies",
body: `
<h3>ملفات تعريف الارتباط</h3>
<pre><code>&lt;?php
setcookie(
    "theme",
    "dark",
    time() + 3600,
    "/",
    "",
    true,
    true
);
?&gt;</code></pre>
<p>يجب ضبط خصائص Secure وHttpOnly وSameSite حسب بيئة الموقع.</p>
`
},
{
title: "إنشاء حساب مستخدم",
body: `
<h3>التسجيل</h3>
<p>يجب التحقق من البيانات، والتأكد من عدم تكرار البريد الإلكتروني، وتخزين كلمة المرور باستخدام password_hash.</p>
<pre><code>&lt;?php
$password = "ExamplePassword";

$hash = password_hash(
    $password,
    PASSWORD_DEFAULT
);

echo $hash;
?&gt;</code></pre>
`
},
{
title: "تسجيل الدخول",
body: `
<h3>التحقق من كلمة المرور</h3>
<pre><code>&lt;?php
if (password_verify($password, $storedHash)) {
    session_regenerate_id(true);
    $_SESSION["user_id"] = $userId;
}
?&gt;</code></pre>
<p>يجب جلب الحساب من قاعدة البيانات باستخدام استعلام مجهز PDO.</p>
`
},
{
title: "تسجيل الخروج",
body: `
<h3>Logout</h3>
<pre><code>&lt;?php
session_start();

$_SESSION = [];

session_destroy();

header("Location: login.php");
exit;
?&gt;</code></pre>
`
}
]
},

{
title: "المستوى التاسع: البرمجة الكائنية وأمان المواقع",
lessons: [
{
title: "مقدمة OOP",
body: `
<h3>البرمجة الكائنية</h3>
<p>تعتمد على Classes وObjects لتنظيم البرامج الكبيرة وإعادة استخدام الكود.</p>
<pre><code>&lt;?php
class Student {
    public $name;

    public function sayHello() {
        return "Hello " . $this->name;
    }
}

$student = new Student();
$student->name = "Ahmed";

echo $student->sayHello();
?&gt;</code></pre>
`
},
{
title: "الخصائص وطرق الوصول",
body: `
<h3>Encapsulation</h3>
<pre><code>&lt;?php
class Account {
    private $balance = 0;

    public function deposit($amount) {
        if ($amount > 0) {
            $this->balance += $amount;
        }
    }

    public function getBalance() {
        return $this->balance;
    }
}
?&gt;</code></pre>
`
},
{
title: "الوراثة",
body: `
<h3>Inheritance</h3>
<pre><code>&lt;?php
class Person {
    public function speak() {
        return "Hello";
    }
}

class Teacher extends Person {
}

$teacher = new Teacher();

echo $teacher->speak();
?&gt;</code></pre>
`
},
{
title: "Interfaces و Abstract Classes",
body: `
<h3>Interfaces</h3>
<pre><code>&lt;?php
interface Payment {
    public function pay($amount);
}

class CashPayment implements Payment {
    public function pay($amount) {
        return "Paid: " . $amount;
    }
}
?&gt;</code></pre>
`
},
{
title: "حماية المواقع من SQL Injection",
body: `
<h3>SQL Injection</h3>
<p>يحدث عندما يتم دمج مدخلات المستخدم مباشرة داخل استعلام SQL بطريقة غير آمنة.</p>
<p>الحماية الأساسية هي استخدام Prepared Statements مع PDO وعدم تركيب الاستعلام من مدخلات المستخدم.</p>
`
},
{
title: "حماية المواقع من XSS و CSRF",
body: `
<h3>حماية XSS</h3>
<p>اعرض النصوص المدخلة باستخدام htmlspecialchars عند وضعها داخل HTML.</p>
<pre><code>&lt;?php
echo htmlspecialchars(
    $userInput,
    ENT_QUOTES,
    "UTF-8"
);
?&gt;</code></pre>
<h3>حماية CSRF</h3>
<p>استخدم رمز CSRF عشوائيًا محفوظًا في الجلسة وتحقق منه عند إرسال النماذج التي تغير البيانات.</p>
`
}
]
},

{
title: "المستوى العاشر: مشروعات PHP والاحتراف",
lessons: [
{
title: "تنظيم ملفات المشروع",
body: `
<h3>هيكل مشروع منظم</h3>
<pre><code>my-project/
    public/
        index.php
        assets/
    app/
        Controllers/
        Models/
    config/
    storage/
    vendor/</code></pre>
<p>اجعل مجلد public هو المجلد المتاح للويب، ولا تعرض ملفات الإعدادات والأسرار مباشرة.</p>
`
},
{
title: "Composer وإدارة الحزم",
body: `
<h3>Composer</h3>
<p>Composer مدير الحزم الشائع في PHP.</p>
<pre><code>composer init
composer require monolog/monolog
composer install</code></pre>
`
},
{
title: "مقدمة Laravel",
body: `
<h3>Laravel</h3>
<p>Laravel إطار عمل PHP يساعد على بناء التطبيقات المنظمة.</p>
<pre><code>composer create-project laravel/laravel my-app
cd my-app
php artisan serve</code></pre>
<p>تعرف على Routes وControllers وModels وMigrations وBlade.</p>
`
},
{
title: "بناء REST API",
body: `
<h3>واجهات API</h3>
<p>تسمح API للتطبيقات بالتواصل باستخدام HTTP وJSON.</p>
<pre><code>&lt;?php
header("Content-Type: application/json");

$data = [
    "success" => true,
    "message" => "Hello API"
];

echo json_encode(
    $data,
    JSON_UNESCAPED_UNICODE
);
?&gt;</code></pre>
`
},
{
title: "اختبار وتصحيح الأخطاء",
body: `
<h3>Debugging وTesting</h3>
<ul>
<li>استخدم بيئة تطوير منفصلة.</li>
<li>تعلم قراءة رسائل الأخطاء.</li>
<li>استخدم PHPUnit للاختبارات.</li>
<li>لا تعرض تفاصيل الأخطاء للمستخدم في الإنتاج.</li>
<li>استخدم سجلات الأخطاء لمتابعة المشكلات.</li>
</ul>
`
},
{
title: "مشروع نهائي: نظام إدارة الطلاب",
body: `
<h3>مشروع التخرج</h3>
<p>أنشئ نظامًا متكاملًا لإدارة الطلاب باستخدام PHP وMySQL.</p>
<ul>
<li>إنشاء حساب وتسجيل الدخول.</li>
<li>إضافة بيانات الطلاب.</li>
<li>عرض وتعديل وحذف البيانات.</li>
<li>البحث عن طالب.</li>
<li>صلاحيات المدير والمستخدم.</li>
<li>حماية النماذج وقاعدة البيانات.</li>
</ul>
<p>هذا المشروع يجمع المهارات الأساسية التي تعلمتها في الكورس.</p>
`
}
]
}
];

let phpAllLessons = [];
let phpCompleted = new Set();
let phpCurrentLesson = null;

function buildPHPLessons() {
    phpAllLessons = [];

    phpLevels.forEach((level, levelIndex) => {
        level.lessons.forEach((lesson, lessonIndex) => {
            phpAllLessons.push({
                ...lesson,
                levelTitle: level.title,
                levelIndex,
                lessonIndex
            });
        });
    });

    document.getElementById("totalLessons").textContent =
        phpAllLessons.length;

    buildPHPLevels();
    updatePHPProgress();
}

function buildPHPLevels() {
    const container = document.getElementById("levelsList");
    container.innerHTML = "";

    phpLevels.forEach((level, levelIndex) => {
        const title = document.createElement("div");
        title.className = "level-title";
        title.textContent = level.title;
        container.appendChild(title);

        level.lessons.forEach((lesson, lessonIndex) => {
            const button = document.createElement("button");
            const index = phpAllLessons.findIndex(
                item => item.levelIndex === levelIndex &&
                        item.lessonIndex === lessonIndex
            );

            button.className = "lesson-link";
            button.textContent = lesson.title;

            if (phpCompleted.has(index)) {
                button.classList.add("completed");
                button.textContent = "✓ " + lesson.title;
            }

            button.addEventListener("click", () => {
                showPHPLesson(index);
            });

            container.appendChild(button);
        });
    });
}

function showPHPLesson(index) {
    const lesson = phpAllLessons[index];

    if (!lesson) return;

    phpCurrentLesson = index;

    document.getElementById("welcomeScreen").hidden = true;
    document.getElementById("lessonContent").hidden = false;

    document.getElementById("lessonLevel").textContent =
        lesson.levelTitle;

    document.getElementById("lessonNumber").textContent =
        "الدرس " + (index + 1) + " من " + phpAllLessons.length;

    document.getElementById("lessonTitle").textContent =
        lesson.title;

    document.getElementById("lessonBody").innerHTML =
        lesson.body;

    document.querySelectorAll(".lesson-link").forEach((button, i) => {
        button.classList.toggle("active", i === index);
    });

    document.getElementById("completeBtn").textContent =
        phpCompleted.has(index) ? "✓ تم إتمام الدرس" : "✓ إتمام الدرس";

    document.getElementById("nextBtn").disabled =
        index === phpAllLessons.length - 1;

    document.querySelector(".lesson-area").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function completePHPLesson() {
    if (phpCurrentLesson === null) return;

    phpCompleted.add(phpCurrentLesson);

    savePHPProgress();
    buildPHPLevels();
    updatePHPProgress();

    document.getElementById("completeBtn").textContent =
        "✓ تم إتمام الدرس";
}

function updatePHPProgress() {
    const total = phpAllLessons.length;
    const completed = phpCompleted.size;
    const percent = total ? Math.round(completed / total * 100) : 0;

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("progressText").textContent =
        percent + "%";

    document.getElementById("completedText").textContent =
        `أكملت ${completed} من ${total} درس`;
}

function savePHPProgress() {
    localStorage.setItem(
        "studentAcademyPHPProgress",
        JSON.stringify([...phpCompleted])
    );
}

function loadPHPProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("studentAcademyPHPProgress") || "[]"
        );

        if (Array.isArray(saved)) {
            phpCompleted = new Set(
                saved.filter(index =>
                    Number.isInteger(index) &&
                    index >= 0 &&
                    index < phpAllLessons.length
                )
            );
        }
    } catch (error) {
        phpCompleted = new Set();
    }
}

document.getElementById("completeBtn").addEventListener(
    "click",
    completePHPLesson
);

document.getElementById("nextBtn").addEventListener(
    "click",
    () => {
        if (phpCurrentLesson !== null &&
            phpCurrentLesson < phpAllLessons.length - 1) {
            showPHPLesson(phpCurrentLesson + 1);
        }
    }
);

buildPHPLessons();
loadPHPProgress();
buildPHPLevels();
updatePHPProgress();

// ======================================
// اختبارات مستويات PHP والامتحان النهائي
// ======================================

const phpQuizQuestions = [
    [
        {
            q: "ما وظيفة لغة PHP؟",
            a: ["تصميم الصور", "برمجة تعمل على الخادم", "تحرير الفيديو"],
            correct: 1,
            explain: "PHP لغة برمجة تعمل على الخادم وتستخدم في تطوير مواقع الويب."
        },
        {
            q: "ما العلامة التي تبدأ بها تعليمات PHP؟",
            a: ["<script>", "<?php", "<html>"],
            correct: 1,
            explain: "تبدأ تعليمات PHP عادة بالعلامة <?php."
        }
    ],
    [
        {
            q: "بأي علامة يبدأ اسم المتغير في PHP؟",
            a: ["#", "$", "@"],
            correct: 1,
            explain: "تبدأ أسماء المتغيرات في PHP بعلامة الدولار $."
        },
        {
            q: "ما نوع البيانات للقيمة 10.5؟",
            a: ["Integer", "Boolean", "Float"],
            correct: 2,
            explain: "Float يستخدم للأعداد العشرية."
        }
    ],
    [
        {
            q: "ما الجملة المستخدمة لاتخاذ قرار؟",
            a: ["if", "echo", "class"],
            correct: 0,
            explain: "تستخدم if لتنفيذ كود بناءً على شرط."
        },
        {
            q: "ما وظيفة حلقة for؟",
            a: ["تعريف متغير فقط", "تكرار تنفيذ الكود", "إنشاء قاعدة بيانات"],
            correct: 1,
            explain: "تستخدم for لتكرار تنفيذ مجموعة من التعليمات."
        }
    ],
    [
        {
            q: "كيف نصل إلى أول عنصر في مصفوفة مفهرسة؟",
            a: ["$array[0]", "$array[1]", "$array[first]"],
            correct: 0,
            explain: "يبدأ ترقيم عناصر المصفوفة المفهرسة من الصفر."
        },
        {
            q: "ما وظيفة count()؟",
            a: ["حذف المصفوفة", "حساب عدد العناصر", "ترتيب النص"],
            correct: 1,
            explain: "تعيد count() عدد العناصر في المصفوفة."
        }
    ],
    [
        {
            q: "بأي كلمة نعرّف دالة في PHP؟",
            a: ["function", "method", "defineFunction"],
            correct: 0,
            explain: "نستخدم الكلمة function لتعريف الدوال."
        },
        {
            q: "ما وظيفة return؟",
            a: ["إرجاع قيمة من الدالة", "إنشاء حلقة", "طباعة صورة"],
            correct: 0,
            explain: "تُستخدم return لإرجاع نتيجة من الدالة."
        }
    ],
    [
        {
            q: "ما المتغير المستخدم لاستقبال بيانات نموذج POST؟",
            a: ["$_GET", "$_POST", "$_FILES"],
            correct: 1,
            explain: "نستخدم $_POST لاستقبال بيانات النماذج المرسلة بطريقة POST."
        },
        {
            q: "ما وظيفة htmlspecialchars()؟",
            a: ["تشفير كلمة المرور", "عرض النص بأمان داخل HTML", "حذف قاعدة البيانات"],
            correct: 1,
            explain: "تساعد على منع تنفيذ HTML غير المرغوب فيه عند عرض النصوص."
        }
    ],
    [
        {
            q: "ما أشهر استخدام لـ MySQL؟",
            a: ["إدارة قواعد البيانات", "تصميم الصور", "تشغيل الصوت"],
            correct: 0,
            explain: "MySQL نظام لإدارة قواعد البيانات."
        },
        {
            q: "ما فائدة Prepared Statements؟",
            a: ["زيادة حجم الصور", "المساعدة في منع SQL Injection", "تغيير لون الصفحة"],
            correct: 1,
            explain: "الاستعلامات المجهزة تفصل البيانات عن تعليمات SQL."
        }
    ],
    [
        {
            q: "ما وظيفة session_start()؟",
            a: ["بدء جلسة المستخدم", "حذف ملفات الموقع", "إنشاء جدول"],
            correct: 0,
            explain: "تبدأ أو تستأنف جلسة PHP."
        },
        {
            q: "ما الدالة المناسبة للتحقق من كلمة مرور مخزنة كـ hash؟",
            a: ["password_verify()", "password_show()", "check_text()"],
            correct: 0,
            explain: "تتحقق password_verify من كلمة المرور مقابل الهاش."
        }
    ],
    [
        {
            q: "ما المقصود بـ Class في OOP؟",
            a: ["قالب لإنشاء الكائنات", "نوع صورة", "قاعدة بيانات"],
            correct: 0,
            explain: "Class قالب يحدد الخصائص والدوال للكائنات."
        },
        {
            q: "ما الكلمة المستخدمة لإخفاء خاصية داخل الكلاس؟",
            a: ["public", "private", "echo"],
            correct: 1,
            explain: "private تمنع الوصول المباشر للخاصية من خارج الكلاس."
        }
    ],
    [
        {
            q: "ما وظيفة Composer؟",
            a: ["إدارة حزم ومكتبات PHP", "تصميم الصور", "إدارة الشاشة"],
            correct: 0,
            explain: "Composer مدير الاعتماديات والحزم في PHP."
        },
        {
            q: "ما Laravel؟",
            a: ["قاعدة بيانات", "إطار عمل PHP", "لغة تصميم"],
            correct: 1,
            explain: "Laravel إطار عمل يساعد على بناء تطبيقات PHP."
        }
    ]
];

// إعداد قسم الاختبارات
const phpQuizSection = document.getElementById("quizSection");

phpQuizSection.innerHTML = `
    <h2>📝 اختبارات كورس PHP</h2>
    <p>اختبر معلوماتك بعد الانتهاء من دراسة كل مستوى.</p>

    <div id="phpLevelQuizzes" class="php-quiz-grid"></div>

    <div class="php-final-box">
        <h3>🏆 الامتحان النهائي الشامل</h3>
        <p>اختبر معلوماتك في جميع مستويات PHP.</p>
        <button id="phpFinalButton" class="php-start-button">
            ابدأ الامتحان النهائي
        </button>
    </div>

    <div id="phpQuizArea"></div>

    <div class="php-rating-box">
        <h3>⭐ قيّم تجربتك في كورس PHP</h3>
        <p>ما رأيك في محتوى الكورس؟</p>
        <div id="phpStars" class="php-stars">
            ${[1, 2, 3, 4, 5].map(n =>
                `<button type="button" data-star="${n}" aria-label="${n} نجوم">★</button>`
            ).join("")}
        </div>
        <p id="phpRatingMessage">اختر عدد النجوم لتقييم الكورس.</p>
    </div>
`;

// تنسيق الاختبارات والتقييم
const phpQuizStyle = document.createElement("style");

phpQuizStyle.textContent = `
.php-quiz-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
    gap: 12px;
    margin: 20px 0;
}

.php-quiz-card, .php-final-box, .php-rating-box {
    background: #f8f5f7;
    border: 1px solid #eee;
    border-radius: 12px;
    padding: 18px;
    margin-top: 15px;
}

.php-quiz-card h4, .php-final-box h3,
.php-rating-box h3 {
    color: #713d55;
    margin-bottom: 10px;
}

.php-start-button, .php-submit-button,
.php-retry-button {
    border: 0;
    background: #713d55;
    color: white;
    padding: 10px 17px;
    border-radius: 8px;
    cursor: pointer;
    font-family: inherit;
    margin-top: 10px;
}

.php-question {
    background: white;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 15px;
    margin: 15px 0;
}

.php-question label {
    display: block;
    background: #f5f6fa;
    padding: 9px;
    border-radius: 7px;
    margin: 8px 0;
    cursor: pointer;
}

.php-question input {
    margin-left: 8px;
}

.php-result {
    background: #f5eaf0;
    padding: 20px;
    border-radius: 12px;
    margin-top: 20px;
}

.php-result h3 {
    color: #713d55;
}

.php-correct {
    color: #16834b;
    font-weight: bold;
}

.php-wrong {
    color: #c0392b;
    font-weight: bold;
}

.php-explanation {
    background: #f5f6fa;
    padding: 10px;
    border-radius: 8px;
    margin: 8px 0 15px;
}

.php-stars {
    display: flex;
    gap: 8px;
    margin: 12px 0;
}

.php-stars button {
    border: 0;
    background: transparent;
    color: #bbb;
    font-size: 35px;
    cursor: pointer;
}

.php-stars button.selected {
    color: #f0a500;
}

.php-final-box {
    background: #f5eaf0;
    text-align: center;
    padding: 25px;
}

@media(max-width: 500px) {
    .php-quiz-grid {
        grid-template-columns: 1fr;
    }
}
`;

document.head.appendChild(phpQuizStyle);

// إنشاء أزرار اختبارات المستويات
const phpLevelQuizzes = document.getElementById("phpLevelQuizzes");

phpLevels.forEach((level, index) => {
    const card = document.createElement("div");
    card.className = "php-quiz-card";

    const heading = document.createElement("h4");
    heading.textContent = level.title;

    const description = document.createElement("p");
    description.textContent = "اختبار قصير من سؤالين.";

    const button = document.createElement("button");
    button.className = "php-start-button";
    button.textContent = "ابدأ الاختبار";

    button.addEventListener("click", () => {
        startPHPQuiz(
            "اختبار " + level.title,
            phpQuizQuestions[index],
            false
        );
    });

    card.append(heading, description, button);
    phpLevelQuizzes.appendChild(card);
});

// بيانات الامتحان النهائي: سؤال من كل مستوى
const phpFinalQuestions = phpQuizQuestions.map(
    questions => questions[0]
);

let activePHPQuiz = null;

function startPHPQuiz(title, questions, isFinal) {
    activePHPQuiz = {
        title,
        questions,
        isFinal
    };

    const area = document.getElementById("phpQuizArea");

    area.innerHTML = `
        <div class="php-result">
            <h3>${title}</h3>
            <p>عدد الأسئلة: ${questions.length}</p>
            <p>اختر إجابة واحدة لكل سؤال.</p>

            <form id="phpQuizForm">
                ${questions.map((question, index) => `
                    <div class="php-question">
                        <h4>${index + 1}. ${question.q}</h4>

                        ${question.a.map((answer, answerIndex) => `
                            <label>
                                <input
                                    type="radio"
                                    name="phpQuestion${index}"
                                    value="${answerIndex}"
                                    required
                                >
                                ${answer}
                            </label>
                        `).join("")}
                    </div>
                `).join("")}

                <button type="submit" class="php-submit-button">
                    إنهاء الاختبار وعرض النتيجة
                </button>
            </form>
        </div>
    `;

    area.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    document.getElementById("phpQuizForm").addEventListener(
        "submit",
        function(event) {
            event.preventDefault();
            gradePHPQuiz();
        }
    );
}

function gradePHPQuiz() {
    if (!activePHPQuiz) return;

    const questions = activePHPQuiz.questions;
    let score = 0;
    const answers = [];

    questions.forEach((question, index) => {
        const selected = document.querySelector(
            `input[name="phpQuestion${index}"]:checked`
        );

        const answer = selected ? Number(selected.value) : -1;
        const correct = answer === question.correct;

        if (correct) score++;

        answers.push({
            question: question.q,
            selected: answer,
            correctAnswer: question.correct,
            correct
        });
    });

    const percentage = Math.round(
        score / questions.length * 100
    );

    const passed = percentage >= 60;

    const result = {
        title: activePHPQuiz.title,
        score,
        total: questions.length,
        percentage,
        passed,
        date: new Date().toISOString()
    };

    savePHPQuizResult(result);

    const area = document.getElementById("phpQuizArea");

    area.innerHTML = `
        <div class="php-result">
            <h3>نتيجة ${activePHPQuiz.title}</h3>

            <h2>${score} من ${questions.length}</h2>
            <h2>${percentage}%</h2>

            <h3 class="${passed ? "php-correct" : "php-wrong"}">
                ${passed ? "🎉 ناجح! أحسنت" : "تحتاج إلى مزيد من التدريب"}
            </h3>

            <h4>مراجعة الإجابات:</h4>

            ${answers.map((answer, index) => `
                <div class="php-explanation">
                    <strong>${index + 1}. ${answer.question}</strong>
                    <p class="${answer.correct ? "php-correct" : "php-wrong"}">
                        ${answer.correct ? "✓ إجابة صحيحة" : "✗ إجابة خاطئة"}
                    </p>
                    <p>
                        إجابتك:
                        ${answer.selected === -1
                            ? "لم تجب"
                            : questions[index].a[answer.selected]}
                    </p>
                    <p>
                        الإجابة الصحيحة:
                        ${questions[index].a[answer.correctAnswer]}
                    </p>
                    <p>${questions[index].explain}</p>
                </div>
            `).join("")}

            <button id="phpRetryButton" class="php-retry-button">
                إعادة الاختبار
            </button>
        </div>
    `;

    document.getElementById("phpRetryButton").addEventListener(
        "click",
        () => startPHPQuiz(
            activePHPQuiz.title,
            activePHPQuiz.questions,
            activePHPQuiz.isFinal
        )
    );

    area.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// حفظ نتائج الاختبارات على الجهاز
function savePHPQuizResult(result) {
    let results = [];

    try {
        results = JSON.parse(
            localStorage.getItem("studentAcademyPHPQuizResults") || "[]"
        );

        if (!Array.isArray(results)) results = [];
    } catch (error) {
        results = [];
    }

    results.push(result);

    localStorage.setItem(
        "studentAcademyPHPQuizResults",
        JSON.stringify(results)
    );
}

// الامتحان النهائي
document.getElementById("phpFinalButton").addEventListener(
    "click",
    () => {
        startPHPQuiz(
            "الامتحان النهائي الشامل لكورس PHP",
            phpFinalQuestions,
            true
        );
    }
);

// تقييم الطالب بالنجوم
let phpStudentRating = 0;

const savedPHPRating = Number(
    localStorage.getItem("studentAcademyPHPRating") || 0
);

if (savedPHPRating >= 1 && savedPHPRating <= 5) {
    phpStudentRating = savedPHPRating;
    updatePHPRating();
}

document.querySelectorAll("#phpStars button").forEach(button => {
    button.addEventListener("click", () => {
        phpStudentRating = Number(button.dataset.star);

        localStorage.setItem(
            "studentAcademyPHPRating",
            String(phpStudentRating)
        );

        updatePHPRating();
    });
});

function updatePHPRating() {
    document.querySelectorAll("#phpStars button").forEach(button => {
        const star = Number(button.dataset.star);

        button.classList.toggle(
            "selected",
            star <= phpStudentRating
        );
    });

    document.getElementById("phpRatingMessage").textContent =
        "شكراً لك! تقييمك: " + phpStudentRating + " من 5 نجوم.";
}
