
"use strict";

/* =========================================
   أكاديمية الطالب - كورس SQL الكامل
   10 مستويات - 50 درسًا - 40 سؤالًا
   امتحان نهائي - حفظ التقدم والنتائج
========================================= */

/* أدوات بناء الدروس */

function sqlLesson(title, intro, code, explanation, task, output = "") {
    return {
        title,
        content: `
            <div class="sql-lesson-section">
                <h3>📘 شرح الدرس</h3>
                <p>${intro}</p>

                <h3>💻 المثال العملي</h3>
                <pre><code>${code}</code></pre>

                <h3>🔍 شرح الكود</h3>
                <p>${explanation}</p>

                ${output ? `
                    <h3>📋 النتيجة المتوقعة</h3>
                    <pre><code>${output}</code></pre>
                ` : ""}

                <div class="sql-practice">
                    <h3>📝 تدريب عملي</h3>
                    <p>${task}</p>
                </div>
            </div>
        `
    };
}

/* =========================================
   المستوى الأول: مقدمة قواعد البيانات
========================================= */

const sqlLevels = [

{
title: "المستوى الأول: مقدمة قواعد البيانات وSQL",
lessons: [

sqlLesson(
"ما هي قواعد البيانات؟",
"قاعدة البيانات Database هي مكان منظم لتخزين المعلومات واسترجاعها وتعديلها. بدلًا من حفظ بيانات الطلاب في ملفات متفرقة، يمكننا تنظيمها داخل جداول مترابطة.",
`students
--------------------------------
id | name  | email
1  | Ahmed | ahmed@example.com
2  | Mona  | mona@example.com
3  | Ali   | ali@example.com`,
"كل صف يمثل طالبًا واحدًا، وكل عمود يمثل نوعًا من البيانات. يمكن أن يحتوي جدول الطلاب على الاسم والبريد الإلكتروني ورقم الطالب والدرجة.",
"صمم جدولًا للطلاب يحتوي على الرقم والاسم والبريد الإلكتروني ورقم الهاتف."
),

sqlLesson(
"ما هي لغة SQL؟",
"SQL اختصار Structured Query Language، وهي لغة الاستعلامات المنظمة. نستخدمها للتعامل مع قواعد البيانات العلائقية مثل MySQL وPostgreSQL.",
`SELECT name, email
FROM students;`,
"SELECT تعني اختيار البيانات، وFROM تحدد الجدول الذي نريد قراءة البيانات منه. هنا نطلب عرض الاسم والبريد الإلكتروني فقط.",
"اكتب استعلامًا يعرض أسماء الطلاب وأرقام هواتفهم."
),

sqlLesson(
"ما هو نظام DBMS؟",
"DBMS اختصار Database Management System، وهو البرنامج المسؤول عن إنشاء قواعد البيانات وإدارتها وتنظيم عمليات القراءة والإضافة والتعديل والحذف.",
`CREATE DATABASE academy;

USE academy;`,
"الأمر CREATE DATABASE ينشئ قاعدة بيانات جديدة، أما USE فيختار قاعدة البيانات التي سنعمل عليها.",
"اذكر الفرق بين قاعدة البيانات نفسها والبرنامج المسؤول عن إدارتها."
),

sqlLesson(
"التعرف على MySQL",
"MySQL نظام لإدارة قواعد البيانات العلائقية، ويستخدم SQL للتعامل مع البيانات. ينتشر استخدامه في المواقع والمتاجر الإلكترونية وأنظمة تسجيل المستخدمين.",
`CREATE DATABASE student_academy;

USE student_academy;

CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);`,
"أنشأنا قاعدة بيانات باسم student_academy ثم أنشأنا جدولًا باسم students يحتوي على رقم واسم الطالب.",
"أنشئ قاعدة بيانات باسم school ثم جدولًا باسم teachers."
),

sqlLesson(
"تجهيز بيئة العمل",
"لكي تنفذ SQL بنفسك تحتاج إلى خادم قاعدة بيانات وواجهة للتعامل معه. يمكنك استخدام XAMPP الذي يتضمن MariaDB وphpMyAdmin، أو تثبيت MySQL Server وMySQL Workbench.",
`-- أول قاعدة بيانات للتدريب
CREATE DATABASE academy;

-- اختيار قاعدة البيانات
USE academy;

-- إنشاء جدول
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);`,
"بعد تشغيل خدمة قاعدة البيانات، افتح أداة إدارة قواعد البيانات ونفذ الأوامر بالترتيب. في XAMPP يمكنك فتح phpMyAdmin من لوحة التحكم.",
"جهز بيئة العمل وأنشئ قاعدة academy وجدول students. لا تنفذ أوامر الحذف على قواعد بيانات حقيقية."
)

]
},

/* =========================================
   المستوى الثاني: إنشاء قواعد البيانات
========================================= */

{
title: "المستوى الثاني: إنشاء قواعد البيانات والجداول",
lessons: [

sqlLesson(
"إنشاء قاعدة بيانات CREATE DATABASE",
"يستخدم CREATE DATABASE لإنشاء قاعدة بيانات جديدة تحمل اسمًا تختاره. من الأفضل استخدام أسماء واضحة باللغة الإنجليزية وتجنب المسافات.",
`CREATE DATABASE school;

CREATE DATABASE IF NOT EXISTS academy;`,
"الجملة IF NOT EXISTS تمنع ظهور خطأ إذا كانت قاعدة البيانات موجودة بالفعل. وهي مفيدة عند تشغيل ملفات الإعداد أكثر من مرة.",
"أنشئ قاعدة بيانات باسم library، ثم جرب IF NOT EXISTS."
),

sqlLesson(
"اختيار قاعدة البيانات USE",
"بعد إنشاء قاعدة البيانات يجب تحديد القاعدة التي تريد تنفيذ الأوامر عليها. في MySQL نستخدم USE.",
`CREATE DATABASE academy;

USE academy;

CREATE TABLE courses (
    id INT PRIMARY KEY,
    title VARCHAR(150)
);`,
"بعد تنفيذ USE academy تصبح الأوامر التالية موجهة إلى قاعدة academy، ما لم تختر قاعدة أخرى.",
"أنشئ قاعدة باسم training واخترها ثم أنشئ جدولًا باسم lessons."
),

sqlLesson(
"إنشاء الجداول CREATE TABLE",
"الجدول هو المكان الذي نخزن فيه مجموعة من السجلات المتشابهة. يتكون من أعمدة، ولكل عمود اسم ونوع بيانات.",
`CREATE TABLE students (
    id INT,
    name VARCHAR(100),
    email VARCHAR(150),
    age INT
);`,
"أنشأنا جدول students بأربعة أعمدة. INT للأعداد الصحيحة وVARCHAR للنصوص ذات الطول المحدد.",
"أنشئ جدول employees يحتوي على id وname وsalary وemail."
),

sqlLesson(
"أنواع البيانات Data Types",
"يجب تحديد نوع البيانات المناسب لكل عمود. اختيار النوع الصحيح يساعد على تنظيم البيانات والتحقق منها واستخدام المساحة بشكل مناسب.",
`CREATE TABLE products (
    id INT,
    name VARCHAR(100),
    price DECIMAL(10,2),
    created_at DATE,
    available BOOLEAN
);`,
"INT للأعداد الصحيحة، VARCHAR للنصوص، DECIMAL للأرقام العشرية المالية، DATE للتاريخ، وBOOLEAN للقيم المنطقية. تختلف بعض التفاصيل حسب نظام قاعدة البيانات.",
"اختر نوع البيانات المناسب لاسم الطالب وعمره وسعر الكورس وتاريخ التسجيل."
),

sqlLesson(
"المفاتيح الأساسية PRIMARY KEY",
"المفتاح الأساسي هو عمود أو مجموعة أعمدة تميز كل سجل عن غيره. لا يسمح بتكرار قيمه ولا يقبل NULL.",
`CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(150)
);`,
"جعلنا id مفتاحًا أساسيًا. لذلك لا يمكن إضافة طالبين لهما نفس الرقم.",
"أنشئ جدولًا للمدرسين واجعل teacher_id هو المفتاح الأساسي."
)

]
},

/* =========================================
   المستوى الثالث: إضافة وعرض البيانات
========================================= */

{
title: "المستوى الثالث: إضافة البيانات واستعراضها",
lessons: [

sqlLesson(
"إضافة البيانات INSERT INTO",
"يستخدم INSERT INTO لإضافة سجل جديد داخل جدول. يجب تحديد أسماء الأعمدة والقيم المقابلة لها.",
`INSERT INTO students (id, name, email)
VALUES (1, 'Ahmed', 'ahmed@example.com');`,
"حددنا الأعمدة الثلاثة ثم وضعنا القيم بالترتيب نفسه. يجب وضع النصوص بين علامتي اقتباس مفردتين.",
"أضف طالبًا جديدًا رقمه 2 واسمه Mona وبريده mona@example.com."
),

sqlLesson(
"عرض البيانات SELECT",
"يستخدم SELECT لاسترجاع البيانات من الجداول. يمكن عرض كل الأعمدة أو اختيار أعمدة محددة.",
`SELECT * FROM students;

SELECT name FROM students;`,
"النجمة تعني جميع الأعمدة. أما SELECT name فيعرض عمود الاسم فقط.",
"اعرض جميع بيانات الطلاب ثم اعرض أسماءهم فقط."
),

sqlLesson(
"اختيار أعمدة محددة",
"ليس من الضروري عرض كل البيانات في كل مرة. يمكنك اختيار الأعمدة التي تحتاج إليها فقط، وهذا يجعل الاستعلام أوضح.",
`SELECT name, email
FROM students;

SELECT id, name
FROM students;`,
"في المثال الأول نعرض الاسم والبريد الإلكتروني. وفي الثاني نعرض رقم الطالب واسمه.",
"اكتب استعلامًا يعرض اسم الطالب ورقم هاتفه دون بقية الأعمدة."
),

sqlLesson(
"ترتيب النتائج ORDER BY",
"يسمح ORDER BY بترتيب النتائج حسب عمود معين. يمكن استخدام ASC للترتيب التصاعدي وDESC للتنازلي.",
`SELECT * FROM students
ORDER BY name ASC;

SELECT * FROM students
ORDER BY id DESC;`,
"الاستعلام الأول يرتب الأسماء أبجديًا تصاعديًا، والثاني يعرض أرقام الطلاب من الأكبر إلى الأصغر.",
"اعرض الطلاب مرتبين حسب الاسم تنازليًا."
),

sqlLesson(
"إزالة التكرار DISTINCT",
"تستخدم DISTINCT لإظهار القيم المختلفة فقط في نتائج الاستعلام، دون تكرار القيمة نفسها.",
`SELECT DISTINCT city
FROM students;`,
"إذا كان عدد كبير من الطلاب يعيشون في القاهرة، فسيعرض الاستعلام اسم القاهرة مرة واحدة فقط.",
"اعرض المدن المختلفة الموجودة في جدول students."
)

]
},

/* =========================================
   المستوى الرابع: البحث والتصفية
========================================= */

{
title: "المستوى الرابع: البحث والتصفية",
lessons: [

sqlLesson(
"استخدام WHERE",
"WHERE تستخدم لتصفية السجلات وإظهار السجلات التي تحقق شرطًا معينًا.",
`SELECT * FROM students
WHERE id = 5;

SELECT * FROM students
WHERE city = 'Cairo';`,
"الاستعلام الأول يبحث عن الطالب صاحب الرقم 5، والثاني يعرض الطلاب الذين يسكنون في القاهرة.",
"اعرض الطلاب الذين أعمارهم أكبر من 18 سنة."
),

sqlLesson(
"عوامل المقارنة",
"تسمح عوامل المقارنة بتحديد العلاقة بين قيمة وأخرى. من أشهرها = و> و< و>= و<= و<>.",
`SELECT * FROM students
WHERE age >= 18;

SELECT * FROM students
WHERE age <> 20;`,
"الأول يعرض من عمرهم 18 سنة أو أكثر. الثاني يستبعد الطلاب الذين أعمارهم 20 سنة.",
"اعرض المنتجات التي سعرها أقل من 500."
),

sqlLesson(
"الشروط AND وOR وNOT",
"يمكن دمج أكثر من شرط باستخدام AND وOR. تستخدم NOT لعكس نتيجة الشرط.",
`SELECT * FROM students
WHERE age >= 18 AND city = 'Cairo';

SELECT * FROM students
WHERE city = 'Cairo' OR city = 'Giza';

SELECT * FROM students
WHERE NOT city = 'Cairo';`,
"AND يتطلب تحقق الشرطين، وOR يكفي تحقق أحدهما، وNOT يستبعد السجلات التي تحقق الشرط.",
"اعرض الطلاب من القاهرة الذين أعمارهم أكبر من 18 سنة."
),

sqlLesson(
"البحث باستخدام LIKE",
"يستخدم LIKE للبحث عن نمط داخل النصوص. الرمز % يمثل عددًا من الأحرف، بينما _ يمثل حرفًا واحدًا.",
`SELECT * FROM students
WHERE name LIKE 'A%';

SELECT * FROM students
WHERE email LIKE '%gmail.com';`,
"الأول يبحث عن الأسماء التي تبدأ بحرف A، والثاني يبحث عن البريد الذي ينتهي بـ gmail.com.",
"ابحث عن الطلاب الذين تحتوي أسماؤهم على المقطع ah."
),

sqlLesson(
"استخدام BETWEEN وIN",
"BETWEEN يبحث داخل نطاق محدد، وIN يتحقق مما إذا كانت القيمة ضمن مجموعة من القيم.",
`SELECT * FROM products
WHERE price BETWEEN 100 AND 500;

SELECT * FROM students
WHERE city IN ('Cairo', 'Giza');`,
"الأول يعرض المنتجات التي أسعارها بين 100 و500 شاملًا الحدين. الثاني يعرض طلاب القاهرة والجيزة.",
"اعرض المنتجات التي أسعارها بين 50 و200، والطلاب الموجودين في ثلاث مدن تختارها."
)

]
},

/* =========================================
   المستوى الخامس: تعديل وإدارة البيانات
========================================= */

{
title: "المستوى الخامس: تعديل البيانات وإدارتها",
lessons: [

sqlLesson(
"تعديل البيانات UPDATE",
"يستخدم UPDATE لتغيير قيم موجودة في سجلات الجدول. يجب استخدام WHERE عند الرغبة في تعديل سجل معين.",
`UPDATE students
SET email = 'new@example.com'
WHERE id = 5;`,
"SET تحدد العمود والقيمة الجديدة. WHERE تحدد الطالب المطلوب. حذف WHERE قد يؤدي إلى تعديل جميع السجلات.",
"غيّر مدينة الطالب رقم 3 إلى Alexandria."
),

sqlLesson(
"حذف البيانات DELETE",
"يستخدم DELETE لحذف سجلات من الجدول. يمكن تحديد السجلات المراد حذفها باستخدام WHERE.",
`DELETE FROM students
WHERE id = 5;`,
"يحذف هذا الأمر الطالب صاحب الرقم 5 فقط. أما DELETE FROM students دون WHERE فيحذف جميع السجلات.",
"اكتب أمرًا يحذف منتجًا رقمه 10 من جدول products. جربه في قاعدة تدريبية فقط."
),

sqlLesson(
"تعديل هيكل الجدول ALTER TABLE",
"يستخدم ALTER TABLE لإضافة الأعمدة أو تعديلها أو حذفها من هيكل الجدول.",
`ALTER TABLE students
ADD phone VARCHAR(20);

ALTER TABLE students
DROP COLUMN phone;`,
"الأمر الأول يضيف عمود الهاتف. الثاني يحذف هذا العمود. انتبه إلى أن حذف عمود يؤدي إلى فقد بياناته.",
"أضف عمودًا باسم birth_date من نوع DATE إلى جدول students."
),

sqlLesson(
"حذف الجداول DROP TABLE",
"يستخدم DROP TABLE لحذف الجدول نفسه مع بنيته وبياناته. هذا أمر خطير ويجب عدم استخدامه إلا عند التأكد.",
`DROP TABLE IF EXISTS old_students;`,
"IF EXISTS يجعل الأمر يتجنب الخطأ إذا لم يكن الجدول موجودًا. بعد الحذف لن يعود الجدول متاحًا إلا من نسخة احتياطية أو إعادة إنشائه.",
"ما الفرق بين حذف جدول وحذف سجل واحد؟ لا تنفذ هذا المثال على بيانات مهمة."
),

sqlLesson(
"إفراغ الجدول TRUNCATE",
"يستخدم TRUNCATE TABLE لإزالة جميع السجلات من الجدول مع الاحتفاظ ببنية الجدول. تختلف تفاصيل التعامل مع المعاملات والمفاتيح التلقائية حسب النظام.",
`TRUNCATE TABLE test_students;`,
"الأمر يفرغ جدول الاختبار بالكامل، ولا يختار سجلات بعينها مثل DELETE مع WHERE.",
"قارن بين DELETE وTRUNCATE وDROP من حيث تأثير كل أمر. استخدم جدولًا تجريبيًا."
)

]
},

/* =========================================
   المستوى السادس: الدوال والتجميع
========================================= */

{
title: "المستوى السادس: الدوال والتجميع",
lessons: [

sqlLesson(
"الدالة COUNT",
"COUNT دالة تجميعية تحسب عدد السجلات أو القيم غير الفارغة حسب طريقة استخدامها.",
`SELECT COUNT(*) AS total_students
FROM students;

SELECT COUNT(email) AS students_with_email
FROM students;`,
"COUNT(*) تحسب الصفوف، بينما COUNT(email) تحسب القيم غير NULL في عمود البريد.",
"احسب عدد المنتجات الموجودة في جدول products."
),

sqlLesson(
"الدالتان SUM وAVG",
"SUM تحسب مجموع القيم الرقمية، وAVG تحسب المتوسط الحسابي للقيم.",
`SELECT SUM(price) AS total_prices
FROM products;

SELECT AVG(price) AS average_price
FROM products;`,
"يمكن استخدام الدالتين لحساب إجمالي أسعار المنتجات ومتوسط سعر المنتج.",
"احسب مجموع الدرجات ومتوسطها من جدول grades."
),

sqlLesson(
"الدالتان MIN وMAX",
"تستخدم MIN لاستخراج أصغر قيمة، بينما تستخدم MAX لاستخراج أكبر قيمة.",
`SELECT MIN(price) AS cheapest
FROM products;

SELECT MAX(price) AS most_expensive
FROM products;`,
"الاستعلام الأول يعرض أقل سعر، والثاني يعرض أعلى سعر.",
"استخرج أعلى وأقل درجة من جدول grades."
),

sqlLesson(
"التجميع GROUP BY",
"GROUP BY تجمع السجلات التي تتشارك نفس القيمة في عمود معين. تستخدم غالبًا مع دوال مثل COUNT وSUM وAVG.",
`SELECT city, COUNT(*) AS students_count
FROM students
GROUP BY city;`,
"سيتم إنشاء مجموعة لكل مدينة، ثم حساب عدد الطلاب في كل مجموعة.",
"احسب عدد الطلاب في كل مدينة."
),

sqlLesson(
"تصفية المجموعات HAVING",
"HAVING تستخدم لتصفية نتائج GROUP BY بعد إجراء التجميع. أما WHERE فتقوم بتصفية الصفوف قبل التجميع.",
`SELECT city, COUNT(*) AS total
FROM students
GROUP BY city
HAVING COUNT(*) > 5;`,
"الاستعلام يعرض المدن التي يزيد عدد الطلاب فيها عن خمسة.",
"اعرض الأقسام التي يزيد عدد الموظفين فيها عن عشرة."
)

]
},

/* =========================================
   المستوى السابع: العلاقات و JOIN
========================================= */

{
title: "المستوى السابع: العلاقات وJOIN",
lessons: [

sqlLesson(
"العلاقات بين الجداول",
"العلاقة تسمح بربط المعلومات الموجودة في جداول مختلفة. مثل ربط الطالب بالكورسات التي سجل فيها بدل تكرار بيانات الطالب في كل سجل.",
`CREATE TABLE courses (
    id INT PRIMARY KEY,
    title VARCHAR(100)
);

CREATE TABLE enrollments (
    student_id INT,
    course_id INT
);`,
"جدول enrollments يربط الطلاب بالكورسات عن طريق أرقامهم. في التطبيق الحقيقي نضيف المفاتيح الأجنبية المناسبة.",
"صمم علاقة تربط جدول الطلاب بجدول الاختبارات."
),

sqlLesson(
"المفتاح الأجنبي FOREIGN KEY",
"المفتاح الأجنبي يربط عمودًا في جدول بمفتاح أساسي في جدول آخر، ويساعد على الحفاظ على صحة العلاقات.",
`CREATE TABLE enrollments (
    id INT PRIMARY KEY,
    student_id INT,
    FOREIGN KEY (student_id)
    REFERENCES students(id)
);`,
"student_id يشير إلى id في جدول students. في MySQL يجب أن تكون المحركات وأنواع الأعمدة متوافقة.",
"أنشئ جدولًا باسم grades يحتوي على student_id كمفتاح أجنبي يشير إلى students."
),

sqlLesson(
"الربط INNER JOIN",
"INNER JOIN يعرض السجلات التي يوجد بينها تطابق في الجدولين وفق شرط الربط.",
`SELECT students.name, enrollments.course_id
FROM students
INNER JOIN enrollments
ON students.id = enrollments.student_id;`,
"نربط رقم الطالب في جدول students برقم الطالب في جدول enrollments، ثم نعرض اسم الطالب ورقم الكورس.",
"اعرض أسماء الطلاب وأرقام الاختبارات المرتبطة بهم."
),

sqlLesson(
"الربط LEFT JOIN",
"LEFT JOIN يعرض جميع سجلات الجدول الأيسر، ويضيف البيانات المتطابقة من الجدول الأيمن. إذا لم يوجد تطابق تظهر قيم NULL.",
`SELECT students.name, enrollments.course_id
FROM students
LEFT JOIN enrollments
ON students.id = enrollments.student_id;`,
"حتى الطالب الذي لم يسجل في أي كورس سيظهر في النتيجة، وستكون بيانات التسجيل NULL.",
"اعرض جميع الطلاب حتى الذين لم يسجلوا في أي كورس."
),

sqlLesson(
"الربط RIGHT JOIN",
"RIGHT JOIN يعرض جميع سجلات الجدول الأيمن، ويضيف السجلات المتطابقة من الجدول الأيسر.",
`SELECT students.name, enrollments.course_id
FROM students
RIGHT JOIN enrollments
ON students.id = enrollments.student_id;`,
"يحافظ هذا الربط على جميع سجلات enrollments حتى إذا لم توجد بيانات مطابقة في جدول الطلاب، مع مراعاة قيود المفاتيح الأجنبية إن كانت مطبقة.",
"قارن نتيجة INNER JOIN وLEFT JOIN وRIGHT JOIN على جدولين تجريبيين."
)

]
},

/* =========================================
   المستوى الثامن: استعلامات متقدمة
========================================= */

{
title: "المستوى الثامن: الاستعلامات المتقدمة",
lessons: [

sqlLesson(
"الاستعلامات الفرعية Subqueries",
"الاستعلام الفرعي هو استعلام SQL موجود داخل استعلام آخر. يمكن استخدامه للحصول على قيمة أو مجموعة قيم يعتمد عليها الاستعلام الخارجي.",
`SELECT name
FROM students
WHERE id IN (
    SELECT student_id
    FROM grades
    WHERE score >= 90
);`,
"الاستعلام الداخلي يستخرج أرقام الطلاب الذين حصلوا على 90 أو أكثر، ثم يعرض الاستعلام الخارجي أسماءهم.",
"اعرض أسماء الطلاب الذين سجلوا في كورس رقمه 3 باستخدام استعلام فرعي."
),

sqlLesson(
"دمج النتائج UNION",
"UNION يجمع نتائج استعلامين أو أكثر. يجب أن يكون عدد الأعمدة متساويًا وأن تكون أنواع البيانات متوافقة.",
`SELECT name FROM students
UNION
SELECT name FROM teachers;`,
"يجمع أسماء الطلاب والمدرسين في قائمة واحدة، ويحذف التكرارات. UNION ALL يحتفظ بالتكرارات.",
"اجمع أسماء العملاء والموردين في نتيجة واحدة."
),

sqlLesson(
"الشروط CASE",
"CASE تسمح بإرجاع قيمة مختلفة حسب تحقق الشروط، وتفيد في تصنيف البيانات داخل نتائج الاستعلام.",
`SELECT name, score,
CASE
    WHEN score >= 90 THEN 'ممتاز'
    WHEN score >= 75 THEN 'جيد جدًا'
    WHEN score >= 60 THEN 'ناجح'
    ELSE 'راسب'
END AS result
FROM grades;`,
"يتم اختبار الشروط بالترتيب، ويعيد الاستعلام التصنيف المناسب لكل درجة.",
"صنف المنتجات إلى غالي ومتوسط ورخيص حسب السعر."
),

sqlLesson(
"العروض VIEW",
"VIEW هو عرض افتراضي مبني على استعلام محفوظ. يمكن استخدامه لتبسيط الاستعلامات المتكررة وتحديد الأعمدة التي تظهر للمستخدم.",
`CREATE VIEW student_names AS
SELECT id, name
FROM students;

SELECT * FROM student_names;`,
"أنشأنا عرضًا يعرض رقم الطالب واسمه فقط، ثم استخدمناه كأنه جدول في الاستعلام.",
"أنشئ VIEW يعرض أسماء الطلاب وبريدهم الإلكتروني فقط."
),

sqlLesson(
"الفهارس INDEX",
"الفهرس يساعد نظام قاعدة البيانات على العثور على البيانات بسرعة في الأعمدة المناسبة. لكنه يحتاج مساحة وقد يزيد تكلفة عمليات الإضافة والتعديل.",
`CREATE INDEX idx_student_email
ON students(email);

DROP INDEX idx_student_email
ON students;`,
"الأمر الأول ينشئ فهرسًا على البريد الإلكتروني. الثاني يحذف الفهرس في MySQL. تختلف صياغة حذف الفهرس حسب نظام قاعدة البيانات.",
"اشرح لماذا قد يكون إنشاء فهرس على عمود يتم البحث فيه باستمرار مفيدًا."
)

]
},

/* =========================================
   المستوى التاسع: الاحتراف والأمان
========================================= */

{
title: "المستوى التاسع: الاحتراف والأمان",
lessons: [

sqlLesson(
"المعاملات Transactions",
"المعاملة هي مجموعة عمليات نريد تنفيذها كوحدة واحدة. يمكن اعتماد التغييرات أو التراجع عنها وفق نتيجة العملية.",
`START TRANSACTION;

UPDATE accounts
SET balance = balance - 100
WHERE id = 1;

UPDATE accounts
SET balance = balance + 100
WHERE id = 2;

COMMIT;`,
"هذا مثال مبسط لنقل مبلغ بين حسابين. في التطبيق الفعلي يجب التأكد من وجود الحسابات وكفاية الرصيد، واستخدام معالجة للأخطاء.",
"اشرح لماذا يجب أن تنجح عمليتا الخصم والإضافة معًا في عملية تحويل الأموال."
),

sqlLesson(
"خصائص ACID",
"ACID أربع خصائص مهمة لمعاملات قواعد البيانات: Atomicity الذرية، Consistency الاتساق، Isolation العزل، Durability الاستمرارية.",
`START TRANSACTION;

UPDATE accounts
SET balance = balance - 50
WHERE id = 1;

UPDATE accounts
SET balance = balance + 50
WHERE id = 2;

COMMIT;`,
"الذرية تعني تنفيذ العملية كاملة أو عدم اعتمادها، والاتساق يحافظ على قواعد البيانات، والعزل ينظم التزامن، والاستمرارية تحفظ المعاملة بعد اعتمادها.",
"اكتب مثالًا من الحياة يوضح أهمية الذرية في تحويل الأموال."
),

sqlLesson(
"التطبيع Normalization",
"التطبيع طريقة لتنظيم الجداول بهدف تقليل تكرار البيانات وتجنب مشكلات الإضافة والتعديل والحذف.",
`-- جدول الطلاب
CREATE TABLE students (
    id INT PRIMARY KEY,
    name VARCHAR(100)
);

-- جدول الكورسات
CREATE TABLE courses (
    id INT PRIMARY KEY,
    title VARCHAR(100)
);

-- جدول التسجيل
CREATE TABLE enrollments (
    student_id INT,
    course_id INT
);`,
"بدل تكرار اسم الطالب وبيانات الكورس في كل تسجيل، نفصل الطلاب والكورسات في جدولين ونربطهما بجدول التسجيل.",
"اشرح كيف يقلل فصل بيانات الطلاب والكورسات من التكرار."
),

sqlLesson(
"النسخ الاحتياطي والاستعادة",
"النسخ الاحتياطي يحفظ نسخة من البيانات لاستخدامها عند حدوث مشكلة أو فقدان البيانات. يجب تجربة الاستعادة دوريًا.",
`-- مثال باستخدام أداة mysqldump من الطرفية:
mysqldump -u root -p academy > academy_backup.sql

-- الاستعادة من ملف النسخة:
mysql -u root -p academy < academy_backup.sql`,
"هذه أوامر طرفية وليست استعلامات SQL تنفذ داخل محرر الاستعلامات. ستطلب منك الأداة كلمة المرور. تأكد من مسار الملف وصلاحيات الوصول.",
"اشرح لماذا لا يكفي إنشاء نسخة احتياطية دون اختبار إمكانية استعادتها."
),

sqlLesson(
"حماية قواعد البيانات وSQL Injection",
"يجب حماية قواعد البيانات باستخدام الصلاحيات المناسبة وكلمات المرور القوية وتحديث البرامج والاستعلامات المحضرة. SQL Injection هجوم يحدث عندما يتم إدخال بيانات غير موثوقة داخل استعلام بطريقة غير آمنة.",
`-- مثال لاستعلام آمن باستخدام PDO في PHP:

$stmt = $pdo->prepare(
    "SELECT * FROM students WHERE email = :email"
);

$stmt->execute([
    "email" => $email
]);`,
"الاستعلام المحضر يفصل قيمة البريد الإلكتروني عن نص SQL. لا تدمج مدخلات المستخدم مباشرة داخل نص الاستعلام. ويجب أيضًا استخدام صلاحيات محدودة لحساب التطبيق.",
"اشرح لماذا تعتبر Prepared Statements أكثر أمانًا من دمج مدخلات المستخدم مباشرة في SQL."
)

]
},

/* =========================================
   المستوى العاشر: مشاريع عملية
========================================= */

{
title: "المستوى العاشر: مشاريع عملية",
lessons: [

sqlLesson(
"مشروع إدارة الطلاب",
"سننشئ قاعدة بيانات بسيطة لإدارة الطلاب. ستحتوي على الرقم التعريفي والاسم والبريد الإلكتروني وتاريخ التسجيل.",
`CREATE DATABASE academy_project;

USE academy_project;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    created_at DATE
);

INSERT INTO students (name, email, created_at)
VALUES
('Ahmed', 'ahmed@example.com', '2026-01-10'),
('Mona', 'mona@example.com', '2026-01-11');

SELECT * FROM students;`,
"AUTO_INCREMENT يجعل الرقم يزيد تلقائيًا عند إضافة سجل جديد. NOT NULL يمنع ترك الاسم فارغًا، وUNIQUE يمنع تكرار البريد.",
"أضف ثلاثة طلاب آخرين، ثم اعرض الطلاب مرتبين حسب الاسم."
),

sqlLesson(
"مشروع إدارة الدرجات",
"سننشئ جدولًا للدرجات يربط كل درجة بالطالب والمادة. هذا التصميم يسمح للطالب بالحصول على درجات في مواد متعددة.",
`CREATE TABLE subjects (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(100) NOT NULL
);

CREATE TABLE grades (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT NOT NULL,
    score DECIMAL(5,2),
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (subject_id) REFERENCES subjects(id)
);`,
"جدول grades يحتوي على مفاتيح أجنبية تشير إلى الطلاب والمواد. هذا يمنع ربط الدرجة بطالب أو مادة غير موجودة إذا كانت القيود مفعلة.",
"أضف مادة باسم SQL ثم سجل درجة لطالب موجود."
),

sqlLesson(
"مشروع إدارة الكورسات",
"سننشئ نظامًا بسيطًا لتسجيل الطلاب في الكورسات. يمكن للطالب التسجيل في عدة كورسات، ويمكن للكورس أن يضم عدة طلاب.",
`CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL,
    price DECIMAL(10,2)
);

CREATE TABLE enrollments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrollment_date DATE,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);`,
"جدول enrollments هو جدول وسيط يربط الطلاب بالكورسات، ويمثل علاقة متعدد إلى متعدد.",
"أنشئ كورسين وسجل طالبًا في أحدهما."
),

sqlLesson(
"ربط SQL مع PHP",
"تستخدم PHP للتعامل مع قواعد البيانات وإنشاء صفحات ديناميكية. توفر PDO واجهة موحدة للاتصال بقواعد بيانات مختلفة.",
`<?php

$host = "localhost";
$db = "academy_project";
$user = "root";
$password = "";

try {
    $pdo = new PDO(
        "mysql:host=$host;dbname=$db;charset=utf8mb4",
        $user,
        $password
    );

    $pdo->setAttribute(
        PDO::ATTR_ERRMODE,
        PDO::ERRMODE_EXCEPTION
    );

    echo "تم الاتصال بقاعدة البيانات";

} catch (PDOException $e) {
    echo "تعذر الاتصال بقاعدة البيانات";
}
?>`,
"نحدد عنوان الخادم واسم القاعدة وبيانات الاتصال. في المواقع المنشورة يجب استخدام بيانات اتصال آمنة وعدم عرض تفاصيل الأخطاء الحساسة للزوار.",
"اشرح وظيفة PDO، ولماذا يجب عدم وضع كلمة مرور قاعدة البيانات في ملفات عامة."
),

sqlLesson(
"المشروع النهائي: قاعدة بيانات أكاديمية متكاملة",
"في المشروع النهائي ستجمع ما تعلمته لإنشاء قاعدة بيانات لأكاديمية تعليمية تشمل الطلاب والمدرسين والكورسات والتسجيلات والاختبارات والدرجات.",
`CREATE DATABASE final_academy;

USE final_academy;

CREATE TABLE students (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE
);

CREATE TABLE courses (
    id INT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(150) NOT NULL
);

CREATE TABLE enrollments (
    id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT,
    course_id INT,
    FOREIGN KEY (student_id) REFERENCES students(id),
    FOREIGN KEY (course_id) REFERENCES courses(id)
);

SELECT students.name, courses.title
FROM enrollments
INNER JOIN students
ON enrollments.student_id = students.id
INNER JOIN courses
ON enrollments.course_id = courses.id;`,
"أنشأنا قاعدة بيانات وجداول مترابطة، ثم استخدمنا INNER JOIN لعرض اسم الطالب مع اسم الكورس الذي سجل فيه.",
"أكمل المشروع بإضافة جدول للامتحانات وجدول للنتائج، ثم اكتب استعلامًا يعرض اسم الطالب واسم الكورس ودرجته."
)

]
}

];

/* =========================================
   إعداد الدروس والتقدم
========================================= */

let sqlAllLessons = [];
let sqlCompleted = new Set();
let sqlCurrentIndex = -1;

const SQL_PROGRESS_KEY = "studentAcademySQLProgress";
const SQL_RESULTS_KEY = "studentAcademySQLQuizResults";
const SQL_RATING_KEY = "studentAcademySQLRating";

function buildSQLLessons() {
    sqlAllLessons = [];

    sqlLevels.forEach((level, levelIndex) => {
        level.lessons.forEach((lesson, lessonIndex) => {
            sqlAllLessons.push({
                title: lesson.title,
                content: lesson.content,
                level: level.title,
                levelIndex,
                lessonIndex
            });
        });
    });
}

function buildSQLLevels() {
    const container = document.getElementById("levelsList");
    container.innerHTML = "";

    sqlLevels.forEach((level, levelIndex) => {
        const title = document.createElement("div");
        title.className = "level-title";
        title.textContent = level.title;
        container.appendChild(title);

        level.lessons.forEach((lesson, lessonIndex) => {
            const index = sqlAllLessons.findIndex(item =>
                item.levelIndex === levelIndex &&
                item.lessonIndex === lessonIndex
            );

            const button = document.createElement("button");
            button.type = "button";
            button.className = "lesson-link";
            button.dataset.index = index;
            button.textContent = `${lessonIndex + 1}. ${lesson.title}`;

            button.addEventListener("click", () => {
                showSQLLesson(index);
            });

            container.appendChild(button);
        });
    });

    updateSQLButtons();
}

function showSQLLesson(index) {
    if (index < 0 || index >= sqlAllLessons.length) return;

    sqlCurrentIndex = index;
    const lesson = sqlAllLessons[index];

    document.getElementById("welcomeScreen").hidden = true;
    document.getElementById("lessonContent").hidden = false;

    document.getElementById("lessonLevel").textContent = lesson.level;
    document.getElementById("lessonNumber").textContent =
        `الدرس ${index + 1} من ${sqlAllLessons.length}`;

    document.getElementById("lessonTitle").textContent = lesson.title;
    document.getElementById("lessonBody").innerHTML = lesson.content;

    document.getElementById("completeBtn").textContent =
        sqlCompleted.has(index) ? "تم إتمام الدرس ✓" : "إتمام الدرس ✓";

    document.getElementById("nextBtn").disabled =
        index === sqlAllLessons.length - 1;

    updateSQLButtons();
}

function completeSQLLesson() {
    if (sqlCurrentIndex < 0) return;

    sqlCompleted.add(sqlCurrentIndex);

    saveSQLProgress();
    updateSQLProgress();
    updateSQLButtons();

    document.getElementById("completeBtn").textContent =
        "تم إتمام الدرس ✓";
}

function updateSQLButtons() {
    document.querySelectorAll(".lesson-link").forEach(button => {
        const index = Number(button.dataset.index);
        const lesson = sqlAllLessons[index];

        button.classList.toggle("active", index === sqlCurrentIndex);
        button.classList.toggle("completed", sqlCompleted.has(index));

        button.textContent = sqlCompleted.has(index)
            ? `✓ ${lesson.lessonIndex + 1}. ${lesson.title}`
            : `${lesson.lessonIndex + 1}. ${lesson.title}`;
    });
}

function updateSQLProgress() {
    const total = sqlAllLessons.length;
    const completed = sqlCompleted.size;
    const percentage = Math.round((completed / total) * 100);

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("completedText").textContent =
        `أكملت ${completed} من ${total} درس`;
}

function saveSQLProgress() {
    localStorage.setItem(
        SQL_PROGRESS_KEY,
        JSON.stringify([...sqlCompleted])
    );
}

function loadSQLProgress() {
    try {
        const saved = JSON.parse(
            localStorage.getItem(SQL_PROGRESS_KEY) || "[]"
        );

        sqlCompleted = new Set(
            saved.filter(index =>
                Number.isInteger(index) &&
                index >= 0 &&
                index < sqlAllLessons.length
            )
        );
    } catch (error) {
        sqlCompleted = new Set();
    }
}

/* =========================================
   بنك أسئلة SQL - 40 سؤالًا
========================================= */

const sqlQuizBank = [

[
["ما المقصود بقاعدة البيانات؟",
["برنامج للرسم", "مكان منظم لتخزين المعلومات", "لغة تصميم", "نظام تشغيل"], 1,
"قاعدة البيانات تنظم المعلومات وتسمح بإدارتها."],

["ما معنى SQL؟",
["Structured Query Language", "Simple Question Language", "System Query Link", "Software Quick Language"], 0,
"SQL تعني لغة الاستعلامات المنظمة."],

["أي مما يلي نظام إدارة قواعد بيانات؟",
["Photoshop", "MySQL", "HTML", "CSS"], 1,
"MySQL نظام لإدارة قواعد البيانات."],

["ما وظيفة DBMS؟",
["تصميم الصور", "إدارة قواعد البيانات", "تشغيل الألعاب", "كتابة صفحات HTML"], 1,
"DBMS هو نظام إدارة قواعد البيانات."]
],

[
["أي أمر ينشئ قاعدة بيانات؟",
["CREATE DATABASE", "MAKE DATABASE", "ADD DATABASE", "NEW DATABASE"], 0,
"CREATE DATABASE ينشئ قاعدة بيانات."],

["أي أمر يختار قاعدة البيانات؟",
["OPEN", "USE", "SELECT DATABASE", "START"], 1,
"USE يحدد قاعدة البيانات المستخدمة."],

["أي أمر ينشئ جدولًا؟",
["CREATE TABLE", "NEW TABLE", "ADD TABLE", "MAKE ROW"], 0,
"CREATE TABLE ينشئ جدولًا."],

["ما وظيفة PRIMARY KEY؟",
["تكرار البيانات", "تحديد السجل بقيمة فريدة", "حذف الجدول", "ترتيب النتائج"], 1,
"المفتاح الأساسي يميز السجل ولا يسمح بتكرار قيمته."]
],

[
["أي أمر يعرض البيانات؟",
["SHOW ALL", "SELECT", "DISPLAY", "GET DATA"], 1,
"SELECT يسترجع البيانات."],

["أي أمر يضيف سجلًا جديدًا؟",
["INSERT INTO", "ADD ROW", "CREATE ROW", "UPDATE"], 0,
"INSERT INTO يضيف بيانات جديدة."],

["ماذا تعني النجمة في SELECT *؟",
["حذف كل الأعمدة", "اختيار كل الأعمدة", "اختيار أول عمود", "ترتيب الأعمدة"], 1,
"النجمة تعني جميع الأعمدة."],

["أي كلمة ترتب النتائج؟",
["GROUP", "ORDER BY", "SORT TABLE", "ARRANGE"], 1,
"ORDER BY يرتب النتائج."]
],

[
["ما وظيفة WHERE؟",
["إنشاء جدول", "تصفية السجلات بشرط", "حذف قاعدة البيانات", "إضافة عمود"], 1,
"WHERE تحدد السجلات التي تحقق الشرط."],

["ما وظيفة AND؟",
["يكفي تحقق شرط واحد", "يجب تحقق الشرطين", "تحذف النتائج", "ترتب النتائج"], 1,
"AND تتطلب تحقق الشرطين."],

["أي كلمة تستخدم للبحث عن نمط نصي؟",
["LIKE", "ORDER", "COUNT", "JOIN"], 0,
"LIKE تبحث عن نمط نصي."],

["ما وظيفة BETWEEN؟",
["تحديد نطاق من القيم", "حذف جدول", "إنشاء قاعدة", "ربط جدولين"], 0,
"BETWEEN تبحث داخل نطاق محدد."]
],

[
["أي أمر يعدل بيانات موجودة؟",
["INSERT", "UPDATE", "SELECT", "CREATE"], 1,
"UPDATE يعدل السجلات الموجودة."],

["أي أمر يحذف سجلات من جدول؟",
["DELETE", "SHOW", "SELECT", "ORDER"], 0,
"DELETE يحذف السجلات."],

["ما وظيفة ALTER TABLE؟",
["تعديل هيكل الجدول", "عرض البيانات", "حذف قاعدة البيانات", "ترتيب النتائج"], 0,
"ALTER TABLE يغير بنية الجدول."],

["أي أمر يحذف الجدول بالكامل؟",
["REMOVE TABLE", "DROP TABLE", "DELETE DATABASE", "CLEAR"], 1,
"DROP TABLE يحذف الجدول وبنيته."]
],

[
["ما وظيفة COUNT؟",
["حساب عدد السجلات", "حساب المتوسط", "ترتيب النتائج", "حذف البيانات"], 0,
"COUNT تحسب عدد السجلات."],

["ما وظيفة SUM؟",
["حساب المتوسط", "حساب المجموع", "أصغر قيمة", "عدد السجلات"], 1,
"SUM تحسب مجموع القيم."],

["أي دالة تعرض أكبر قيمة؟",
["MIN", "AVG", "MAX", "COUNT"], 2,
"MAX تعرض أكبر قيمة."],

["ما وظيفة GROUP BY؟",
["تجميع السجلات حسب عمود", "حذف السجلات", "إنشاء جدول", "تغيير كلمة المرور"], 0,
"GROUP BY تجمع السجلات المتشابهة."]
],

[
["ما وظيفة FOREIGN KEY؟",
["ربط الجداول", "حذف قاعدة البيانات", "ترتيب النصوص", "تشفير الملفات"], 0,
"المفتاح الأجنبي يربط جدولًا بجدول آخر."],

["ماذا يعرض INNER JOIN؟",
["كل سجلات الجدول الأول", "السجلات المتطابقة بين الجدولين", "كل السجلات دون شرط", "السجلات المحذوفة"], 1,
"INNER JOIN يعرض السجلات المتطابقة."],

["ماذا يعرض LEFT JOIN؟",
["كل سجلات الجدول الأيسر مع المتطابق من الأيمن", "كل سجلات الجدول الأيمن فقط", "السجلات المتطابقة فقط", "لا يعرض بيانات"], 0,
"LEFT JOIN يحتفظ بجميع سجلات الجدول الأيسر."],

["ما فائدة العلاقات بين الجداول؟",
["زيادة التكرار", "تنظيم البيانات وربطها", "حذف الأعمدة", "إيقاف قاعدة البيانات"], 1,
"العلاقات تساعد على تنظيم البيانات."]
],

[
["ما المقصود بالاستعلام الفرعي؟",
["استعلام داخل استعلام آخر", "جدول جديد", "قاعدة بيانات ثانية", "حذف البيانات"], 0,
"الاستعلام الفرعي يوجد داخل استعلام آخر."],

["ما وظيفة UNION؟",
["دمج نتائج استعلامات متوافقة", "حذف جدولين", "إنشاء مستخدم", "تغيير نوع البيانات"], 0,
"UNION يجمع نتائج استعلامات متوافقة."],

["ما وظيفة CASE؟",
["تنفيذ شروط منطقية", "حذف قاعدة البيانات", "إنشاء فهرس", "نسخ جدول"], 0,
"CASE تعيد نتائج مختلفة بناء على الشروط."],

["ما فائدة INDEX؟",
["تسريع البحث في البيانات", "حذف السجلات", "تكرار الجداول", "تغيير أسماء المستخدمين"], 0,
"INDEX قد يحسن سرعة البحث."]
],

[
["ما وظيفة COMMIT؟",
["تأكيد المعاملة", "التراجع عن المعاملة", "حذف قاعدة البيانات", "إغلاق الجدول"], 0,
"COMMIT يعتمد تغييرات المعاملة."],

["ما وظيفة ROLLBACK؟",
["تأكيد التغييرات", "التراجع عن تغييرات غير معتمدة", "إنشاء جدول", "ترتيب البيانات"], 1,
"ROLLBACK يتراجع عن تغييرات المعاملة."],

["ما الهدف من التطبيع؟",
["زيادة تكرار البيانات", "تقليل التكرار وتنظيم البيانات", "حذف العلاقات", "إيقاف الاستعلامات"], 1,
"التطبيع ينظم البيانات ويقلل التكرار."],

["ما هي SQL Injection؟",
["طريقة لتصميم الجداول", "هجوم يستغل إدخال البيانات في الاستعلامات", "نوع قاعدة بيانات", "أداة نسخ احتياطي"], 1,
"SQL Injection هجوم يستغل الاستعلامات غير الآمنة."]
],

[
["أي جدول يناسب تخزين بيانات الطلاب؟",
["students", "colors", "images_only", "games"], 0,
"students اسم مناسب لجدول الطلاب."],

["لماذا نربط جدول الطلاب بجدول الدرجات؟",
["لتنظيم وربط درجات كل طالب", "لحذف الطلاب", "لتغيير ألوان الموقع", "لتكرار الأسماء"], 0,
"العلاقة تربط الدرجة بالطالب الصحيح."],

["أي تقنية يمكن استخدامها للاتصال بـ MySQL من PHP؟",
["PDO", "Photoshop", "CSS", "Canvas"], 0,
"PDO واجهة في PHP للتعامل مع قواعد البيانات."],

["ما أفضل طريقة لتقليل خطر SQL Injection في PHP؟",
["دمج المدخلات مباشرة", "استخدام Prepared Statements", "تعطيل قاعدة البيانات", "حذف كلمات المرور"], 1,
"الاستعلامات المحضرة تفصل البيانات عن أوامر SQL."]
]

];

/* =========================================
   الامتحان النهائي - 20 سؤالًا
========================================= */

const sqlFinalQuestions = sqlQuizBank.flatMap(level => [
    level[0],
    level[2]
]);

/* =========================================
   حفظ نتائج الاختبارات
========================================= */

let currentSQLQuestions = [];
let currentSQLQuizName = "";
let sqlQuizResults = {};

function loadSQLQuizResults() {
    try {
        sqlQuizResults = JSON.parse(
            localStorage.getItem(SQL_RESULTS_KEY) || "{}"
        );
    } catch (error) {
        sqlQuizResults = {};
    }
}

function saveSQLQuizResults() {
    localStorage.setItem(
        SQL_RESULTS_KEY,
        JSON.stringify(sqlQuizResults)
    );
}

/* =========================================
   إنشاء واجهة الاختبارات
========================================= */

function buildSQLQuizButtons() {
    const section = document.getElementById("quizSection");
    const container = document.getElementById("quizContainer");

    section.hidden = false;

    container.innerHTML = `
        <div class="sql-quiz-menu">
            <h3>📝 اختبارات المستويات</h3>
            <p>أربعون سؤالًا موزعة على عشرة مستويات.</p>

            <div id="sqlLevelQuizButtons"></div>

            <hr>

            <h3>🏆 الامتحان النهائي</h3>
            <p>20 سؤالًا شاملًا لجميع مستويات الكورس.</p>

            <button type="button" class="sql-quiz-btn" id="sqlFinalBtn">
                ابدأ الامتحان النهائي
            </button>

            <div id="sqlSavedResults"></div>
        </div>

        <div id="sqlQuizArea"></div>

        <div class="sql-rating">
            <h3>⭐ قيّم تجربتك في الكورس</h3>
            <p>ما تقييمك للمحتوى التعليمي؟</p>
            <div id="sqlRatingStars"></div>
            <p id="sqlRatingMessage"></p>
        </div>
    `;

    const buttons = document.getElementById("sqlLevelQuizButtons");

    sqlQuizBank.forEach((questions, index) => {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "sql-quiz-btn";
        button.textContent = `اختبار المستوى ${index + 1}`;

        button.addEventListener("click", () => {
            startSQLQuiz(index);
        });

        buttons.appendChild(button);
    });

    document.getElementById("sqlFinalBtn").addEventListener("click", () => {
        startSQLFinal();
    });

    showSQLSavedResults();
    buildSQLRating();
}

/* =========================================
   بدء الاختبارات
========================================= */

function startSQLQuiz(levelIndex) {
    currentSQLQuestions = sqlQuizBank[levelIndex];
    currentSQLQuizName = `المستوى ${levelIndex + 1}`;

    renderSQLQuiz();
}

function startSQLFinal() {
    currentSQLQuestions = sqlFinalQuestions;
    currentSQLQuizName = "الامتحان النهائي";

    renderSQLQuiz();
}

/* =========================================
   عرض الأسئلة
========================================= */

function renderSQLQuiz() {
    const area = document.getElementById("sqlQuizArea");

    let html = `
        <div class="sql-quiz-box">
            <h3>${currentSQLQuizName}</h3>

            <p>عدد الأسئلة: ${currentSQLQuestions.length}</p>

            <form id="sqlQuizForm">
    `;

    currentSQLQuestions.forEach((question, index) => {
        html += `
            <div class="sql-question">
                <h4>${index + 1}. ${question[0]}</h4>
        `;

        question[1].forEach((option, optionIndex) => {
            html += `
                <label class="sql-option">
                    <input
                        type="radio"
                        name="sqlq${index}"
                        value="${optionIndex}"
                    >
                    ${option}
                </label>
            `;
        });

        html += `</div>`;
    });

    html += `
                <button type="submit" class="sql-quiz-btn">
                    تصحيح الاختبار
                </button>
            </form>

            <div id="sqlQuizResult"></div>
        </div>
    `;

    area.innerHTML = html;

    document.getElementById("sqlQuizForm").addEventListener(
        "submit",
        event => {
            event.preventDefault();
            gradeSQLQuiz();
        }
    );

    area.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =========================================
   تصحيح الاختبارات
========================================= */

function gradeSQLQuiz() {
    const form = document.getElementById("sqlQuizForm");
    const result = document.getElementById("sqlQuizResult");
    const formData = new FormData(form);

    let score = 0;
    let unanswered = 0;
    let review = "";

    currentSQLQuestions.forEach((question, index) => {
        const answer = formData.get(`sqlq${index}`);
        const correct = question[2];

        if (answer === null) {
            unanswered++;
        } else if (Number(answer) === correct) {
            score++;
        }

        const isCorrect =
            answer !== null && Number(answer) === correct;

        review += `
            <div class="sql-review-item">
                <strong>${index + 1}. ${question[0]}</strong>

                <p class="${isCorrect ? "sql-correct" : "sql-wrong"}">
                    ${isCorrect ? "إجابة صحيحة ✓" : "إجابة غير صحيحة ✗"}
                </p>

                <p>
                    إجابتك:
                    ${answer === null ? "لم تتم الإجابة" : question[1][Number(answer)]}
                </p>

                <p>
                    الإجابة الصحيحة:
                    ${question[1][correct]}
                </p>

                <p>التفسير: ${question[3]}</p>
            </div>
        `;
    });

    const total = currentSQLQuestions.length;
    const percentage = Math.round((score / total) * 100);
    const passed = percentage >= 60;

    sqlQuizResults[currentSQLQuizName] = {
        score,
        total,
        percentage,
        passed,
        unanswered,
        date: new Date().toLocaleDateString("ar-EG")
    };

    saveSQLQuizResults();

    form.querySelectorAll("input").forEach(input => {
        input.disabled = true;
    });

    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    result.innerHTML = `
        <div class="sql-result-card">
            <h3>
                ${passed ? "🎉 مبروك! نجحت في الاختبار" : "💪 حاول مرة أخرى"}
            </h3>

            <h2>${percentage}%</h2>

            <p>درجتك: ${score} من ${total}</p>
            <p>الإجابات الصحيحة: ${score}</p>
            <p>الإجابات الخاطئة: ${total - score - unanswered}</p>
            <p>الأسئلة دون إجابة: ${unanswered}</p>

            <p>
                حالة الاختبار:
                ${passed ? "ناجح" : "لم تحقق درجة النجاح"}
            </p>
        </div>

        <h3>📖 مراجعة الإجابات والتفسيرات</h3>

        ${review}

        <button type="button" class="sql-quiz-btn" id="sqlRetryBtn">
            إعادة الاختبار
        </button>
    `;

    document.getElementById("sqlRetryBtn").addEventListener(
        "click",
        () => renderSQLQuiz()
    );

    showSQLSavedResults();

    result.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/* =========================================
   عرض النتائج المحفوظة
========================================= */

function showSQLSavedResults() {
    const container = document.getElementById("sqlSavedResults");

    if (!container) return;

    const entries = Object.entries(sqlQuizResults);

    if (entries.length === 0) {
        container.innerHTML = `
            <p>لم يتم تسجيل نتائج اختبارات بعد.</p>
        `;
        return;
    }

    let html = `
        <h3>📊 نتائجك السابقة</h3>
        <div class="sql-saved-results">
    `;

    entries.forEach(([name, result]) => {
        html += `
            <div class="sql-saved-item">
                <strong>${name}</strong>
                <p>الدرجة: ${result.score} من ${result.total}</p>
                <p>النسبة: ${result.percentage}%</p>
                <p>${result.passed ? "ناجح ✓" : "لم ينجح بعد"}</p>
                <small>${result.date}</small>
            </div>
        `;
    });

    html += `</div>`;

    container.innerHTML = html;
}

/* =========================================
   تقييم الطالب
========================================= */

function buildSQLRating() {
    const container = document.getElementById("sqlRatingStars");
    const message = document.getElementById("sqlRatingMessage");

    if (!container || !message) return;

    const savedRating = Number(
        localStorage.getItem(SQL_RATING_KEY) || 0
    );

    const labels = [
        "ضعيف",
        "مقبول",
        "جيد",
        "جيد جدًا",
        "ممتاز"
    ];

    for (let i = 1; i <= 5; i++) {
        const button = document.createElement("button");

        button.type = "button";
        button.textContent = "★";
        button.className = "sql-star";

        button.classList.toggle("selected", i <= savedRating);

        button.addEventListener("click", () => {
            localStorage.setItem(SQL_RATING_KEY, String(i));
            buildSQLRating();
        });

        container.appendChild(button);
    }

    if (savedRating > 0) {
        message.textContent =
            `تقييمك: ${labels[savedRating - 1]} (${savedRating}/5)`;
    } else {
        message.textContent = "لم تقم بالتقييم بعد.";
    }
}

/* =========================================
   تنسيقات إضافية
========================================= */

const sqlQuizStyle = document.createElement("style");

sqlQuizStyle.textContent = `

.sql-lesson-section {
    line-height: 2;
}

.sql-lesson-section h3 {
    color: #713d55;
    margin-top: 24px;
    margin-bottom: 10px;
}

.sql-lesson-section p {
    margin-bottom: 14px;
}

.sql-lesson-section pre {
    direction: ltr;
    text-align: left;
    background: #24242c;
    color: #f4f4f4;
    padding: 18px;
    border-radius: 10px;
    overflow-x: auto;
    margin: 15px 0;
}

.sql-lesson-section code {
    font-family: Consolas, monospace;
    white-space: pre;
}

.sql-practice {
    background: #f7edf1;
    border-right: 4px solid #713d55;
    padding: 15px;
    border-radius: 8px;
    margin-top: 25px;
}

.sql-quiz-menu,
.sql-quiz-box {
    margin-top: 20px;
    padding: 20px;
    background: #faf7f9;
    border-radius: 12px;
}

.sql-quiz-btn {
    background: #713d55;
    color: white;
    border: none;
    padding: 12px 18px;
    border-radius: 8px;
    margin: 6px;
    cursor: pointer;
    font-size: 14px;
}

.sql-quiz-btn:hover {
    background: #542b3f;
}

.sql-quiz-btn:disabled {
    opacity: .5;
    cursor: not-allowed;
}

.sql-question {
    background: white;
    border: 1px solid #eee;
    border-radius: 10px;
    padding: 16px;
    margin: 15px 0;
}

.sql-option {
    display: block;
    padding: 9px;
    margin-top: 6px;
    cursor: pointer;
    border-radius: 6px;
}

.sql-option:hover {
    background: #f5eaf0;
}

.sql-option input {
    margin-left: 8px;
}

.sql-result-card {
    background: #f1e7ec;
    padding: 20px;
    margin: 20px 0;
    border-radius: 10px;
    text-align: center;
}

.sql-review-item,
.sql-saved-item {
    background: white;
    border: 1px solid #eee;
    padding: 14px;
    margin: 12px 0;
    border-radius: 9px;
}

.sql-correct {
    color: #16834b;
    font-weight: bold;
}

.sql-wrong {
    color: #c0392b;
    font-weight: bold;
}

.sql-rating {
    margin-top: 30px;
    background: #faf7f9;
    padding: 20px;
    border-radius: 12px;
}

.sql-star {
    border: none;
    background: transparent;
    color: #bbb;
    font-size: 32px;
    cursor: pointer;
}

.sql-star.selected {
    color: #e5a300;
}

.sql-saved-results {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
    gap: 10px;
}

`;

document.head.appendChild(sqlQuizStyle);

/* =========================================
   تشغيل الكورس بالكامل
========================================= */

function initializeSQLCourse() {
    buildSQLLessons();
    loadSQLProgress();
    loadSQLQuizResults();

    buildSQLLevels();
    updateSQLProgress();

    buildSQLQuizButtons();

    document.getElementById("completeBtn").addEventListener(
        "click",
        completeSQLLesson
    );

    document.getElementById("nextBtn").addEventListener(
        "click",
        () => {
            if (sqlCurrentIndex < sqlAllLessons.length - 1) {
                showSQLLesson(sqlCurrentIndex + 1);
            }
        }
    );
}

initializeSQLCourse();
