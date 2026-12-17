
"use strict";

/*
  أكاديمية الطالب
  Python Course - المرحلة الأولى
*/

const pythonLevels = [
{
    title: "المستوى الأول: أساسيات Python",
    lessons: [
        {
            title: "مقدمة في لغة Python",
            body: `
                <h3>ما هي لغة Python؟</h3>
                <p>Python لغة برمجة عالية المستوى، سهلة القراءة والتعلم، وتستخدم في تطوير التطبيقات وتحليل البيانات والذكاء الاصطناعي والأتمتة.</p>
                <h3>لماذا نتعلم Python؟</h3>
                <ul>
                    <li>سهلة للمبتدئين.</li>
                    <li>تستخدم في الذكاء الاصطناعي.</li>
                    <li>تستخدم في تطوير مواقع الويب.</li>
                    <li>تستخدم في تحليل البيانات.</li>
                    <li>لديها مكتبات كثيرة ومجتمع كبير.</li>
                </ul>
                <div class="note">معلومة: Python لا تقتصر على مجال واحد، بل تدخل في مجالات تقنية كثيرة.</div>
                <h3>أين تستخدم Python؟</h3>
                <p>في التطبيقات، والأتمتة، والروبوتات، وتحليل البيانات، والتعلم الآلي.</p>
            `
        },
        {
            title: "تثبيت Python وتجهيز بيئة العمل",
            body: `
                <h3>الأدوات المطلوبة</h3>
                <ul>
                    <li>لغة Python.</li>
                    <li>محرر الأكواد Visual Studio Code.</li>
                    <li>إضافة Python داخل VS Code.</li>
                </ul>
                <h3>خطوات التجهيز</h3>
                <ol>
                    <li>حمّل Python من الموقع الرسمي python.org.</li>
                    <li>أثناء التثبيت فعّل Add Python to PATH.</li>
                    <li>افتح VS Code.</li>
                    <li>ثبّت إضافة Python من Microsoft.</li>
                    <li>أنشئ ملفًا باسم main.py.</li>
                </ol>
                <div class="note">تأكد من أن أمر python --version يعمل في الطرفية بعد التثبيت.</div>
            `
        },
        {
            title: "أول برنامج في Python",
            body: `
                <h3>كتابة أول كود</h3>
                <p>نستخدم الأمر print لعرض النصوص والنتائج على الشاشة.</p>
                <pre><code>print("Hello World")
print("Welcome to Python")</code></pre>
                <h3>عرض العمليات الحسابية</h3>
                <pre><code>print(10 + 5)
print(20 - 8)
print(4 * 3)</code></pre>
                <div class="example">جرب تغيير الأرقام والنصوص وشاهد النتيجة.</div>
            `
        },
        {
            title: "المتغيرات Variables",
            body: `
                <h3>ما هو المتغير؟</h3>
                <p>المتغير اسم نخزن بداخله قيمة يمكن استخدامها لاحقًا.</p>
                <pre><code>name = "Ahmed"
age = 20
country = "Egypt"

print(name)
print(age)
print(country)</code></pre>
                <h3>قواعد تسمية المتغيرات</h3>
                <ul>
                    <li>لا يبدأ الاسم برقم.</li>
                    <li>لا يحتوي على مسافات.</li>
                    <li>يمكن استخدام الشرطة السفلية.</li>
                    <li>Python تفرق بين الحروف الكبيرة والصغيرة.</li>
                </ul>
                <pre><code>student_name = "Ali"
score = 95</code></pre>
            `
        },
        {
            title: "أنواع البيانات Data Types",
            body: `
                <h3>الأنواع الأساسية</h3>
                <ul>
                    <li>int: الأعداد الصحيحة.</li>
                    <li>float: الأعداد العشرية.</li>
                    <li>str: النصوص.</li>
                    <li>bool: True أو False.</li>
                </ul>
                <pre><code>age = 21
price = 19.5
name = "Sara"
is_student = True

print(type(age))
print(type(price))
print(type(name))
print(type(is_student))</code></pre>
                <h3>التحويل بين الأنواع</h3>
                <pre><code>number = "25"
number = int(number)
print(number + 5)</code></pre>
            `
        },
        {
            title: "الإدخال والإخراج Input and Output",
            body: `
                <h3>استقبال البيانات من المستخدم</h3>
                <p>نستخدم input لقراءة ما يكتبه المستخدم.</p>
                <pre><code>name = input("Enter your name: ")
print("Welcome", name)</code></pre>
                <h3>التعامل مع الأرقام</h3>
                <pre><code>age = int(input("Enter your age: "))
print(age + 1)</code></pre>
                <div class="note">الدالة input ترجع نصًا دائمًا، لذلك نستخدم int أو float عند الحاجة إلى رقم.</div>
            `
        },
        {
            title: "العمليات الحسابية",
            body: `
                <h3>المعاملات الحسابية</h3>
                <pre><code>a = 10
b = 3

print(a + b)
print(a - b)
print(a * b)
print(a / b)
print(a // b)
print(a % b)
print(a ** b)</code></pre>
                <ul>
                    <li>+ الجمع.</li>
                    <li>- الطرح.</li>
                    <li>* الضرب.</li>
                    <li>/ القسمة.</li>
                    <li>// القسمة الصحيحة.</li>
                    <li>% باقي القسمة.</li>
                    <li>** الأس.</li>
                </ul>
            `
        },
        {
            title: "المقارنات والعمليات المنطقية",
            body: `
                <h3>عمليات المقارنة</h3>
                <pre><code>x = 10
print(x == 10)
print(x != 5)
print(x > 3)
print(x < 20)</code></pre>
                <h3>العمليات المنطقية</h3>
                <pre><code>age = 20
has_id = True

print(age >= 18 and has_id)
print(age < 18 or has_id)
print(not has_id)</code></pre>
                <p>تنتج المقارنات قيمًا منطقية True أو False.</p>
            `
        }
    ]
},

{
    title: "المستوى الثاني: التحكم وهياكل البيانات",
    lessons: [
        {
            title: "الشروط if و else",
            body: `
                <h3>اتخاذ القرارات</h3>
                <pre><code>age = 18

if age >= 18:
    print("Adult")
else:
    print("Minor")</code></pre>
                <p>تنفذ Python الجزء المناسب حسب نتيجة الشرط.</p>
            `
        },
        {
            title: "الشروط elif",
            body: `
                <h3>أكثر من احتمال</h3>
                <pre><code>score = 85

if score >= 90:
    print("Excellent")
elif score >= 75:
    print("Very Good")
elif score >= 50:
    print("Pass")
else:
    print("Fail")</code></pre>
            `
        },
        {
            title: "حلقة for",
            body: `
                <h3>التكرار باستخدام for</h3>
                <pre><code>for number in range(5):
    print(number)</code></pre>
                <p>تستخدم range لإنشاء سلسلة من الأرقام.</p>
                <pre><code>for number in range(1, 6):
    print(number)</code></pre>
            `
        },
        {
            title: "حلقة while",
            body: `
                <h3>التكرار بشرط</h3>
                <pre><code>count = 1

while count <= 5:
    print(count)
    count += 1</code></pre>
                <div class="note">احرص على تغيير الشرط أو العداد حتى لا تدخل في حلقة لا نهائية.</div>
            `
        },
        {
            title: "break و continue",
            body: `
                <h3>إيقاف التكرار وتخطي دورة</h3>
                <pre><code>for number in range(10):
    if number == 5:
        break
    print(number)</code></pre>
                <pre><code>for number in range(5):
    if number == 2:
        continue
    print(number)</code></pre>
            `
        },
        {
            title: "القوائم Lists",
            body: `
                <h3>تخزين مجموعة عناصر</h3>
                <pre><code>fruits = ["Apple", "Banana", "Orange"]

print(fruits[0])
fruits.append("Mango")
fruits.remove("Banana")
print(len(fruits))</code></pre>
                <p>القوائم قابلة للتعديل، ويبدأ الترقيم من الصفر.</p>
            `
        },
        {
            title: "Tuples و Sets",
            body: `
                <h3>Tuples</h3>
                <pre><code>colors = ("Red", "Green", "Blue")
print(colors[0])</code></pre>
                <p>Tuple مجموعة مرتبة لا يمكن تعديل عناصرها مباشرة.</p>
                <h3>Sets</h3>
                <pre><code>numbers = {1, 2, 2, 3}
numbers.add(4)
print(numbers)</code></pre>
                <p>Set لا تحتفظ بالعناصر المكررة.</p>
            `
        },
        {
            title: "القواميس Dictionaries",
            body: `
                <h3>تخزين البيانات بمفتاح وقيمة</h3>
                <pre><code>student = {
    "name": "Ahmed",
    "age": 20,
    "grade": 90
}

print(student["name"])
student["age"] = 21
student["city"] = "Cairo"</code></pre>
            `
        },
        {
            title: "التعامل مع النصوص Strings",
            body: `
                <h3>دوال النصوص</h3>
                <pre><code>name = "python programming"

print(name.upper())
print(name.lower())
print(name.title())
print(name.replace("python", "web"))
print(name.split())</code></pre>
                <h3>تنسيق النصوص</h3>
                <pre><code>name = "Ahmed"
age = 20

print(f"My name is {name}, age {age}")</code></pre>
            `
        }
    ]
},

{
    title: "المستوى الثالث: البرمجة المتوسطة",
    lessons: [
        {
            title: "الدوال Functions",
            body: `
                <h3>إنشاء دالة</h3>
                <pre><code>def greet():
    print("Welcome")

greet()</code></pre>
                <p>الدوال تساعد على تنظيم الكود وإعادة استخدامه.</p>
            `
        },
        {
            title: "Parameters و Return",
            body: `
                <h3>تمرير القيم وإرجاع النتائج</h3>
                <pre><code>def add(a, b):
    return a + b

result = add(10, 20)
print(result)</code></pre>
            `
        },
        {
            title: "Lambda Functions",
            body: `
                <h3>الدوال المختصرة</h3>
                <pre><code>square = lambda x: x * x
print(square(5))

add = lambda a, b: a + b
print(add(3, 4))</code></pre>
            `
        },
        {
            title: "Modules و Packages",
            body: `
                <h3>استخدام المكتبات</h3>
                <pre><code>import math

print(math.sqrt(25))
print(math.pi)</code></pre>
                <h3>مكتبة عشوائية</h3>
                <pre><code>import random

print(random.randint(1, 10))</code></pre>
            `
        },
        {
            title: "قراءة وكتابة الملفات",
            body: `
                <h3>فتح الملفات</h3>
                <pre><code>with open("data.txt", "w", encoding="utf-8") as file:
    file.write("Hello Python")

with open("data.txt", "r", encoding="utf-8") as file:
    print(file.read())</code></pre>
                <p>استخدام with يساعد على إغلاق الملف تلقائيًا.</p>
            `
        },
        {
            title: "معالجة الأخطاء Exceptions",
            body: `
                <h3>منع توقف البرنامج بسبب خطأ</h3>
                <pre><code>try:
    number = int(input("Enter number: "))
    print(10 / number)
except ValueError:
    print("Please enter a valid number")
except ZeroDivisionError:
    print("Cannot divide by zero")
finally:
    print("Program finished")</code></pre>
            `
        },
        {
            title: "List Comprehension",
            body: `
                <h3>إنشاء القوائم بطريقة مختصرة</h3>
                <pre><code>squares = [x * x for x in range(1, 6)]
print(squares)

evens = [x for x in range(10) if x % 2 == 0]
print(evens)</code></pre>
            `
        },
        {
            title: "النطاق Scope",
            body: `
                <h3>المتغيرات المحلية والعامة</h3>
                <pre><code>name = "Ahmed"

def show():
    age = 20
    print(name)
    print(age)

show()</code></pre>
                <p>المتغير المحلي داخل الدالة يختلف عن المتغير العام خارجها.</p>
            `
        }
    ]
},

{
    title: "المستوى الرابع: البرمجة كائنية التوجه",
    lessons: [
        {
            title: "مقدمة OOP",
            body: `
                <h3>ما هي البرمجة كائنية التوجه؟</h3>
                <p>أسلوب لتنظيم البرامج باستخدام Classes وObjects.</p>
                <pre><code>class Student:
    pass

student1 = Student()</code></pre>
            `
        },
        {
            title: "Classes و Objects",
            body: `
                <h3>إنشاء كلاس وكائن</h3>
                <pre><code>class Car:
    color = "Red"

car1 = Car()
print(car1.color)</code></pre>
            `
        },
        {
            title: "Constructor و self",
            body: `
                <h3>تهيئة الكائن</h3>
                <pre><code>class Student:
    def __init__(self, name, age):
        self.name = name
        self.age = age

student = Student("Ali", 20)
print(student.name)</code></pre>
            `
        },
        {
            title: "Inheritance الوراثة",
            body: `
                <h3>إعادة استخدام الكلاسات</h3>
                <pre><code>class Animal:
    def eat(self):
        print("Eating")

class Dog(Animal):
    def bark(self):
        print("Woof")

dog = Dog()
dog.eat()
dog.bark()</code></pre>
            `
        },
        {
            title: "Encapsulation",
            body: `
                <h3>تنظيم الوصول للبيانات</h3>
                <pre><code>class Account:
    def __init__(self, balance):
        self.__balance = balance

    def get_balance(self):
        return self.__balance</code></pre>
                <p>الشرطة السفلية المزدوجة تستخدم لعمل Name Mangling وليست حماية أمنية كاملة.</p>
            `
        },
        {
            title: "Polymorphism",
            body: `
                <h3>تعدد الأشكال</h3>
                <pre><code>class Cat:
    def sound(self):
        print("Meow")

class Dog:
    def sound(self):
        print("Woof")

for animal in [Cat(), Dog()]:
    animal.sound()</code></pre>
            `
        },
        {
            title: "Abstraction",
            body: `
                <h3>الكلاسات المجردة</h3>
                <pre><code>from abc import ABC, abstractmethod

class Shape(ABC):
    @abstractmethod
    def area(self):
        pass</code></pre>
            `
        }
    ]
},

{
    title: "المستوى الخامس: Python المتقدمة",
    lessons: [
        {
            title: "Iterators و Iterables",
            body: `
                <h3>التكرار على العناصر</h3>
                <pre><code>numbers = [10, 20, 30]
iterator = iter(numbers)

print(next(iterator))
print(next(iterator))</code></pre>
            `
        },
        {
            title: "Generators و yield",
            body: `
                <h3>توليد القيم عند الحاجة</h3>
                <pre><code>def count_up():
    yield 1
    yield 2
    yield 3

for number in count_up():
    print(number)</code></pre>
            `
        },
        {
            title: "Decorators",
            body: `
                <h3>تغليف الدوال</h3>
                <pre><code>def my_decorator(func):
    def wrapper():
        print("Before")
        func()
        print("After")
    return wrapper

@my_decorator
def hello():
    print("Hello")

hello()</code></pre>
            `
        },
        {
            title: "Regular Expressions",
            body: `
                <h3>البحث داخل النصوص</h3>
                <pre><code>import re

text = "My number is 12345"
result = re.findall(r"\\d+", text)

print(result)</code></pre>
            `
        },
        {
            title: "Type Hints",
            body: `
                <h3>توضيح أنواع البيانات</h3>
                <pre><code>def add(a: int, b: int) -> int:
    return a + b

print(add(5, 3))</code></pre>
                <p>Type Hints تساعد على توضيح الأنواع لأدوات الفحص والمبرمجين، ولا تفرض التحقق تلقائيًا وقت التشغيل.</p>
            `
        },
        {
            title: "Debugging و Testing",
            body: `
                <h3>اختبار الكود</h3>
                <pre><code>def add(a, b):
    return a + b

assert add(2, 3) == 5</code></pre>
                <p>يمكن استخدام unittest وpytest لاختبار البرامج بشكل منظم.</p>
            `
        },
        {
            title: "Virtual Environments و pip",
            body: `
                <h3>إدارة المكتبات والبيئات</h3>
                <pre><code>python -m venv .venv
python -m pip install requests</code></pre>
                <p>البيئة الافتراضية تفصل مكتبات كل مشروع عن المشروعات الأخرى.</p>
            `
        }
    ]
},

{
    title: "المستوى السادس: قواعد البيانات والإنترنت",
    lessons: [
        {
            title: "التعامل مع JSON",
            body: `
                <h3>تخزين البيانات بصيغة JSON</h3>
                <pre><code>import json

student = {"name": "Ali", "age": 20}

text = json.dumps(student, ensure_ascii=False)
print(text)

data = json.loads(text)
print(data["name"])</code></pre>
            `
        },
        {
            title: "ملفات CSV",
            body: `
                <h3>قراءة وكتابة CSV</h3>
                <pre><code>import csv

with open("students.csv", "w", newline="", encoding="utf-8") as file:
    writer = csv.writer(file)
    writer.writerow(["Name", "Age"])
    writer.writerow(["Ali", 20])</code></pre>
            `
        },
        {
            title: "قواعد البيانات SQLite",
            body: `
                <h3>إنشاء قاعدة بيانات</h3>
                <pre><code>import sqlite3

connection = sqlite3.connect("school.db")
cursor = connection.cursor()

cursor.execute("""
CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY,
    name TEXT
)
""")

connection.commit()
connection.close()</code></pre>
            `
        },
        {
            title: "SQL والاستعلامات",
            body: `
                <h3>إضافة وقراءة البيانات</h3>
                <pre><code>cursor.execute(
    "INSERT INTO students (name) VALUES (?)",
    ("Ahmed",)
)

cursor.execute("SELECT * FROM students")
print(cursor.fetchall())</code></pre>
                <div class="note">استخدم معاملات SQL المعلّمة مثل ? بدل دمج مدخلات المستخدم داخل الاستعلام.</div>
            `
        },
        {
            title: "التعامل مع APIs",
            body: `
                <h3>ما هي API؟</h3>
                <p>واجهة تسمح للتطبيقات بتبادل البيانات.</p>
                <pre><code>import requests

response = requests.get(
    "https://api.github.com",
    timeout=10
)

print(response.status_code)
print(response.json())</code></pre>
                <p>يتطلب المثال تثبيت مكتبة requests واتصالًا بالإنترنت.</p>
            `
        },
        {
            title: "مقدمة تطوير الويب",
            body: `
                <h3>Python على الويب</h3>
                <ul>
                    <li>Flask لبناء تطبيقات ويب بسيطة.</li>
                    <li>Django لبناء تطبيقات متكاملة.</li>
                    <li>FastAPI لبناء APIs.</li>
                </ul>
                <p>هذه الأطر تستخدم Python في جانب الخادم، وتحتاج تعلم أساسيات HTTP وقواعد البيانات.</p>
            `
        }
    ]
},

{
    title: "المستوى السابع: مجالات التخصص",
    lessons: [
        {
            title: "أتمتة المهام Automation",
            body: `
                <h3>تنفيذ المهام تلقائيًا</h3>
                <pre><code>from pathlib import Path

folder = Path("reports")
folder.mkdir(exist_ok=True)

print("Folder created")</code></pre>
                <p>يمكن استخدام Python لإدارة الملفات والمجلدات وتنظيم الأعمال المتكررة.</p>
            `
        },
        {
            title: "Web Scraping",
            body: `
                <h3>استخراج البيانات من صفحات الويب</h3>
                <pre><code>import requests
from bs4 import BeautifulSoup

url = "https://example.com"
response = requests.get(url, timeout=10)

soup = BeautifulSoup(response.text, "html.parser")
print(soup.title.text)</code></pre>
                <p>استخدم هذه التقنيات مع احترام شروط المواقع وملفات robots.txt والقوانين المعمول بها.</p>
            `
        },
        {
            title: "NumPy",
            body: `
                <h3>الحسابات والمصفوفات</h3>
                <pre><code>import numpy as np

numbers = np.array([1, 2, 3, 4])
print(numbers.mean())
print(numbers * 2)</code></pre>
                <p>تحتاج تثبيت المكتبة باستخدام pip install numpy.</p>
            `
        },
        {
            title: "Pandas",
            body: `
                <h3>تحليل الجداول والبيانات</h3>
                <pre><code>import pandas as pd

data = {
    "name": ["Ali", "Sara"],
    "score": [90, 85]
}

df = pd.DataFrame(data)
print(df)
print(df.describe())</code></pre>
            `
        },
        {
            title: "الرسوم البيانية",
            body: `
                <h3>رسم البيانات</h3>
                <pre><code>import matplotlib.pyplot as plt

x = [1, 2, 3, 4]
y = [10, 20, 15, 30]

plt.plot(x, y)
plt.title("My Chart")
plt.show()</code></pre>
                <p>يمكن تثبيت المكتبة باستخدام pip install matplotlib.</p>
            `
        },
        {
            title: "مقدمة الذكاء الاصطناعي",
            body: `
                <h3>ما هو Machine Learning؟</h3>
                <p>مجال يتيح للأنظمة تعلم الأنماط من البيانات واستخدامها في التوقع والتصنيف.</p>
                <ul>
                    <li>Supervised Learning.</li>
                    <li>Unsupervised Learning.</li>
                    <li>Model Training.</li>
                    <li>Model Evaluation.</li>
                </ul>
            `
        },
        {
            title: "بناء نموذج تعلم آلي",
            body: `
                <h3>مثال مبسط باستخدام Scikit-learn</h3>
                <pre><code>from sklearn.tree import DecisionTreeClassifier

features = [[1], [2], [3], [4]]
labels = [0, 0, 1, 1]

model = DecisionTreeClassifier()
model.fit(features, labels)

print(model.predict([[3]]))</code></pre>
                <p>هذا مثال تعليمي صغير، والمشروعات الحقيقية تحتاج بيانات وتقييمًا مناسبين.</p>
            `
        }
    ]
},

{
    title: "المستوى الثامن: الاحتراف والمشروعات",
    lessons: [
        {
            title: "كتابة كود احترافي",
            body: `
                <h3>Clean Code</h3>
                <ul>
                    <li>استخدم أسماء واضحة للمتغيرات والدوال.</li>
                    <li>قسم البرنامج إلى دوال صغيرة.</li>
                    <li>تجنب تكرار الكود.</li>
                    <li>اكتب تعليقات عند الحاجة.</li>
                    <li>التزم بإرشادات PEP 8.</li>
                </ul>
            `
        },
        {
            title: "Git و GitHub",
            body: `
                <h3>إدارة إصدارات المشروعات</h3>
                <pre><code>git init
git add .
git commit -m "First commit"</code></pre>
                <p>Git يساعدك على تتبع التغييرات، وGitHub يستضيف مستودعات الكود.</p>
            `
        },
        {
            title: "الأمان في Python",
            body: `
                <h3>ممارسات برمجية آمنة</h3>
                <ul>
                    <li>لا تضع كلمات المرور داخل الكود.</li>
                    <li>استخدم متغيرات البيئة للأسرار.</li>
                    <li>تحقق من مدخلات المستخدم.</li>
                    <li>تجنب تنفيذ نصوص غير موثوقة.</li>
                    <li>استخدم استعلامات قواعد بيانات آمنة.</li>
                    <li>حدّث المكتبات وتحقق من مصادرها.</li>
                </ul>
            `
        },
        {
            title: "نشر التطبيقات",
            body: `
                <h3>نقل المشروع إلى الإنترنت</h3>
                <ul>
                    <li>تجهيز متطلبات المشروع.</li>
                    <li>إعداد متغيرات البيئة.</li>
                    <li>اختبار التطبيق.</li>
                    <li>اختيار خدمة استضافة مناسبة.</li>
                    <li>متابعة الأخطاء والسجلات.</li>
                </ul>
                <div class="note">GitHub Pages يستضيف المواقع الثابتة، ولا يشغّل تطبيقات Python الخلفية مباشرة.</div>
            `
        },
        {
            title: "المشروع النهائي: نظام إدارة الطلاب",
            body: `
                <h3>ماذا سنبني؟</h3>
                <p>برنامج لإدارة بيانات الطلاب باستخدام Python وقاعدة SQLite.</p>
                <h3>المهارات المستخدمة</h3>
                <ul>
                    <li>المتغيرات والدوال.</li>
                    <li>القوائم والقواميس.</li>
                    <li>البرمجة كائنية التوجه.</li>
                    <li>قواعد البيانات.</li>
                    <li>معالجة الأخطاء.</li>
                </ul>
                <h3>المطلوب</h3>
                <p>إضافة طالب، وعرض الطلاب، والبحث عن طالب، وتعديل بياناته، وحذفه.</p>
            `
        },
        {
            title: "المشروع النهائي: تطبيق API",
            body: `
                <h3>بناء خدمة ويب</h3>
                <p>استخدم FastAPI لإنشاء واجهة لإدارة بيانات الطلاب.</p>
                <ul>
                    <li>إنشاء مسارات API.</li>
                    <li>استقبال البيانات والتحقق منها.</li>
                    <li>تنفيذ عمليات الإضافة والقراءة والتعديل والحذف.</li>
                    <li>اختبار الواجهات.</li>
                    <li>توثيق الخدمة.</li>
                </ul>
            `
        },
        {
            title: "خطة التطور بعد الكورس",
            body: `
                <h3>كيف تصبح مطور Python محترفًا؟</h3>
                <ol>
                    <li>تدرب على حل المشكلات يوميًا.</li>
                    <li>ابنِ مشروعات بنفسك.</li>
                    <li>اقرأ كود مشروعات مفتوحة المصدر.</li>
                    <li>تعلم إطارًا واحدًا بعمق.</li>
                    <li>تعلم الاختبارات وقواعد البيانات.</li>
                    <li>أنشئ معرض أعمال على GitHub.</li>
                </ol>
                <div class="example">الاحتراف يأتي بالممارسة وبناء المشروعات، وليس بمشاهدة الدروس فقط.</div>
            `
        }
    ]
}
];

// تجهيز الدروس في قائمة واحدة
const allLessons = [];

pythonLevels.forEach((level, levelIndex) => {
    level.lessons.forEach((lesson, lessonIndex) => {
        allLessons.push({
            ...lesson,
            levelTitle: level.title,
            levelIndex,
            lessonIndex
        });
    });
});

// عناصر الصفحة
const levelsList = document.getElementById("levelsList");
const lessonContent = document.getElementById("lessonContent");
const welcomeScreen = document.getElementById("welcomeScreen");
const lessonTitle = document.getElementById("lessonTitle");
const lessonBody = document.getElementById("lessonBody");
const lessonLevel = document.getElementById("lessonLevel");
const lessonNumber = document.getElementById("lessonNumber");
const completeBtn = document.getElementById("completeBtn");
const nextBtn = document.getElementById("nextBtn");

let currentLessonIndex = -1;

const STORAGE_KEY = "studentAcademyPythonProgress";

function loadProgress() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (Array.isArray(saved)) {
            return new Set(
                saved.filter(
                    index => Number.isInteger(index) &&
                    index >= 0 &&
                    index < allLessons.length
                )
            );
        }
    } catch (error) {
        console.error("Progress loading error:", error);
    }

    return new Set();
}

const completedLessons = loadProgress();

// بناء قائمة المستويات
function buildLevels() {
    levelsList.innerHTML = "";

    pythonLevels.forEach((level, levelIndex) => {
        const box = document.createElement("div");
        box.className = "level-box";

        const title = document.createElement("button");
        title.className = "level-title";
        title.type = "button";

        const titleText = document.createElement("span");
        titleText.textContent = level.title;

        const arrow = document.createElement("span");
        arrow.textContent = "⌄";

        title.append(titleText, arrow);

        const lessonsBox = document.createElement("div");
        lessonsBox.className = "level-lessons";

        level.lessons.forEach((lesson, lessonIndex) => {
            const globalIndex = getGlobalIndex(levelIndex, lessonIndex);

            const button = document.createElement("button");
            button.type = "button";
            button.className = "lesson-link";

            const isDone = completedLessons.has(globalIndex);
            button.textContent =
                (isDone ? "✓ " : "📘 ") + lesson.title;

            if (isDone) button.classList.add("completed");

            button.addEventListener("click", () => {
                openLesson(globalIndex);
            });

            lessonsBox.appendChild(button);
        });

        title.addEventListener("click", () => {
            lessonsBox.hidden = !lessonsBox.hidden;
            arrow.textContent = lessonsBox.hidden ? "›" : "⌄";
        });

        box.append(title, lessonsBox);
        levelsList.appendChild(box);
    });

    document.getElementById("totalLessons").textContent =
        allLessons.length;
}

function getGlobalIndex(levelIndex, lessonIndex) {
    let index = 0;

    for (let i = 0; i < levelIndex; i++) {
        index += pythonLevels[i].lessons.length;
    }

    return index + lessonIndex;
}

// عرض درس
function openLesson(index) {
    if (index < 0 || index >= allLessons.length) return;

    currentLessonIndex = index;

    const lesson = allLessons[index];

    welcomeScreen.hidden = true;
    lessonContent.hidden = false;

    lessonTitle.textContent = lesson.title;
    lessonBody.innerHTML = lesson.body;
    lessonLevel.textContent = lesson.levelTitle;
    lessonNumber.textContent =
        `الدرس ${index + 1} من ${allLessons.length}`;

    completeBtn.textContent = completedLessons.has(index)
        ? "✓ تم إتمام الدرس"
        : "✓ إتمام الدرس";

    completeBtn.classList.toggle(
        "done",
        completedLessons.has(index)
    );

    nextBtn.disabled = index === allLessons.length - 1;
    nextBtn.style.opacity = nextBtn.disabled ? ".5" : "1";

    document.querySelectorAll(".lesson-link").forEach(button => {
        button.classList.remove("active");
    });

    const buttons = document.querySelectorAll(".lesson-link");
    if (buttons[index]) buttons[index].classList.add("active");

    if (window.innerWidth < 850) {
        lessonContent.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

// حفظ الإنجاز
function saveProgress() {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...completedLessons])
    );
}

// تحديث شريط التقدم
function updateProgress() {
    const total = allLessons.length;
    const completed = completedLessons.size;
    const percentage = total
        ? Math.round((completed / total) * 100)
        : 0;

    document.getElementById("progressBar").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "%";

    document.getElementById("completedText").textContent =
        `أكملت ${completed} من ${total} درس`;

    buildLevels();
}

// إتمام الدرس
completeBtn.addEventListener("click", () => {
    if (currentLessonIndex === -1) return;

    completedLessons.add(currentLessonIndex);

    saveProgress();
    updateProgress();

    completeBtn.textContent = "✓ تم إتمام الدرس";
    completeBtn.classList.add("done");
});

// الدرس التالي
nextBtn.addEventListener("click", () => {
    if (
        currentLessonIndex >= 0 &&
        currentLessonIndex < allLessons.length - 1
    ) {
        openLesson(currentLessonIndex + 1);
    }
});

// تشغيل الكورس
buildLevels();
updateProgress();

/* =========================================
   اختبارات المستويات والامتحان النهائي
   وتقييم الطالب - Python Course
========================================= */

const pythonQuizBank = [
    [
        ["ما الأمر المستخدم لعرض النص على الشاشة؟", ["input()", "print()", "type()"], 1],
        ["أي علامة تستخدم لإسناد قيمة لمتغير؟", ["=", "==", "!="], 0],
        ["ما نوع القيمة True؟", ["str", "int", "bool"], 2]
    ],
    [
        ["ما الكلمة المستخدمة لاتخاذ قرار؟", ["for", "if", "def"], 1],
        ["أي حلقة تستخدم للتكرار؟", ["while", "class", "return"], 0],
        ["أي نوع بيانات يخزن عناصر قابلة للتعديل؟", ["Tuple", "String", "List"], 2]
    ],
    [
        ["كيف نعرّف دالة في Python؟", ["function", "def", "make"], 1],
        ["ما الكلمة التي تعيد نتيجة الدالة؟", ["return", "print", "break"], 0],
        ["أي مكتبة من التالية مكتبة رياضية؟", ["random", "math", "json"], 1]
    ],
    [
        ["ما الكلمة المستخدمة لإنشاء Class؟", ["object", "new", "class"], 2],
        ["ما وظيفة __init__؟", ["تهيئة الكائن", "حذف الكائن", "طباعة الكائن"], 0],
        ["ما معنى Inheritance؟", ["التكرار", "الوراثة", "التشفير"], 1]
    ],
    [
        ["ما وظيفة yield؟", ["حذف قيمة", "توليد قيمة من Generator", "إنشاء Class"], 1],
        ["ما فائدة Type Hints؟", ["توضيح أنواع البيانات", "تسريع الإنترنت", "حذف الأخطاء تلقائياً"], 0],
        ["ما الأمر المستخدم لإنشاء بيئة افتراضية؟", ["python -m venv", "python -m delete", "python -m start"], 0]
    ],
    [
        ["ما المكتبة المدمجة للتعامل مع SQLite؟", ["requests", "sqlite3", "random"], 1],
        ["ما صيغة تبادل البيانات الشائعة؟", ["JPG", "MP3", "JSON"], 2],
        ["ما وظيفة API؟", ["تبادل البيانات بين التطبيقات", "تنسيق الألوان", "تشغيل الشاشة"], 0]
    ],
    [
        ["ما المكتبة المستخدمة للمصفوفات والحسابات العلمية؟", ["NumPy", "Flask", "sqlite3"], 0],
        ["ما المكتبة المستخدمة لتحليل البيانات؟", ["Pandas", "random", "abc"], 0],
        ["ما المقصود بـ Machine Learning؟", ["تصميم الصور", "تعلم الأنماط من البيانات", "إدارة الملفات فقط"], 1]
    ],
    [
        ["ما وظيفة Git؟", ["إدارة إصدارات الكود", "تصميم الصور", "إنشاء قواعد بيانات فقط"], 0],
        ["أين يجب تخزين كلمات المرور السرية؟", ["داخل الكود مباشرة", "في متغيرات البيئة أو مخزن أسرار آمن", "في تعليق برمجي"], 1],
        ["هل GitHub Pages يشغل تطبيق Python الخلفي مباشرة؟", ["نعم دائماً", "لا، يستضيف المواقع الثابتة", "يشغل قواعد SQLite فقط"], 1]
    ]
];

const pythonFinalQuestions = [
    ["ما الأمر المستخدم لعرض قيمة؟", ["print()", "input()", "len()"], 0],
    ["ما نوع البيانات الخاص بالنصوص؟", ["int", "str", "bool"], 1],
    ["ما الكلمة المستخدمة للشرط؟", ["if", "for", "def"], 0],
    ["ما نوع البيانات الذي لا يحتفظ بالعناصر المكررة؟", ["List", "Set", "Tuple"], 1],
    ["ما الكلمة المستخدمة لتعريف دالة؟", ["class", "return", "def"], 2],
    ["ما مفهوم OOP؟", ["البرمجة كائنية التوجه", "تحليل الصور", "إدارة الشبكات"], 0],
    ["ما المكتبة المستخدمة للتعامل مع JSON؟", ["json", "math", "random"], 0],
    ["ما المكتبة المستخدمة لتحليل البيانات؟", ["Pandas", "abc", "os"], 0],
    ["ما الأمر المستخدم لتثبيت مكتبة باستخدام pip؟", ["pip install", "pip delete", "pip open"], 0],
    ["ما أفضل ممارسة لحماية كلمات المرور؟", ["كتابتها في الكود", "رفعها على GitHub", "عدم وضعها داخل الكود"], 2]
];

const quizSection = document.createElement("section");
quizSection.id = "pythonQuizSection";
quizSection.innerHTML = `
    <div class="python-quiz-card">
        <h2>📝 اختبارات وتقييم Python</h2>
        <p>اختبر فهمك بعد كل مستوى، ثم انتقل إلى الامتحان النهائي.</p>

        <div id="pythonQuizButtons" class="python-quiz-buttons"></div>

        <div id="pythonQuizArea">
            <div class="python-quiz-welcome">
                <h3>أهلاً بك في الاختبارات</h3>
                <p>اختر اختبار أحد المستويات أو الامتحان النهائي للبدء.</p>
            </div>
        </div>

        <div id="pythonStudentEvaluation"></div>
    </div>
`;

document.querySelector(".course-layout").insertAdjacentElement("afterend", quizSection);

const quizStyle = document.createElement("style");
quizStyle.textContent = `
#pythonQuizSection {
    margin: 35px 0;
}
.python-quiz-card {
    background: white;
    padding: 25px;
    border-radius: 18px;
    box-shadow: 0 5px 22px rgba(0,0,0,.07);
}
.python-quiz-card h2 {
    color: #713d55;
}
.python-quiz-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin: 20px 0;
}
.python-quiz-buttons button,
.python-submit-btn {
    border: 0;
    background: #713d55;
    color: white;
    padding: 12px 17px;
    border-radius: 9px;
    cursor: pointer;
    font-weight: bold;
}
.python-quiz-buttons button:hover,
.python-submit-btn:hover {
    background: #542c40;
}
.python-question {
    background: #f7f5f7;
    padding: 17px;
    border-radius: 12px;
    margin: 15px 0;
}
.python-question h4 {
    margin: 0 0 12px;
    color: #333;
}
.python-option {
    display: block;
    padding: 9px;
    cursor: pointer;
}
.python-option input {
    margin-left: 8px;
}
.python-submit-btn {
    margin-top: 15px;
}
.python-result {
    margin-top: 20px;
    padding: 18px;
    border-radius: 12px;
    background: #f1f7f1;
    line-height: 1.9;
}
.python-review {
    margin-top: 12px;
    padding: 12px;
    background: #f7f5f7;
    border-radius: 9px;
}
.python-quiz-welcome {
    background: #f7f5f7;
    padding: 20px;
    border-radius: 12px;
}
#pythonStudentEvaluation {
    margin-top: 20px;
}
`;
document.head.appendChild(quizStyle);

const quizButtons = document.getElementById("pythonQuizButtons");
const quizArea = document.getElementById("pythonQuizArea");
const evaluationArea = document.getElementById("pythonStudentEvaluation");

let activeQuiz = null;

pythonLevels.forEach((level, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = `اختبار المستوى ${index + 1}`;
    button.addEventListener("click", () => {
        startPythonQuiz(
            `اختبار ${level.title}`,
            pythonQuizBank[index],
            false
        );
    });
    quizButtons.appendChild(button);
});

const finalButton = document.createElement("button");
finalButton.type = "button";
finalButton.textContent = "🏆 الامتحان النهائي";
finalButton.addEventListener("click", () => {
    startPythonQuiz(
        "الامتحان النهائي الشامل",
        pythonFinalQuestions,
        true
    );
});
quizButtons.appendChild(finalButton);

function startPythonQuiz(title, questions, isFinal) {
    activeQuiz = { title, questions, isFinal };

    let html = `
        <h3>${title}</h3>
        <p>عدد الأسئلة: ${questions.length} - اختر إجابة واحدة لكل سؤال.</p>
        <form id="pythonQuizForm">
    `;

    questions.forEach((question, index) => {
        html += `
            <div class="python-question">
                <h4>${index + 1}. ${question[0]}</h4>
        `;

        question[1].forEach((option, optionIndex) => {
            html += `
                <label class="python-option">
                    <input type="radio"
                        name="question${index}"
                        value="${optionIndex}">
                    ${option}
                </label>
            `;
        });

        html += `</div>`;
    });

    html += `
        <button class="python-submit-btn" type="submit">
            إنهاء الاختبار وعرض النتيجة
        </button>
        </form>
    `;

    quizArea.innerHTML = html;

    document.getElementById("pythonQuizForm").addEventListener("submit", function(event) {
        event.preventDefault();
        gradePythonQuiz();
    });

    quizArea.scrollIntoView({ behavior: "smooth", block: "start" });
}

function gradePythonQuiz() {
    const questions = activeQuiz.questions;
    let score = 0;
    const answers = [];

    for (let i = 0; i < questions.length; i++) {
        const selected = document.querySelector(
            `input[name="question${i}"]:checked`
        );

        if (!selected) {
            alert("من فضلك أجب عن جميع الأسئلة أولاً.");
            return;
        }

        const userAnswer = Number(selected.value);
        const correctAnswer = questions[i][2];
        const isCorrect = userAnswer === correctAnswer;

        if (isCorrect) score++;

        answers.push({
            question: questions[i][0],
            selected: questions[i][1][userAnswer],
            correct: questions[i][1][correctAnswer],
            isCorrect
        });
    }

    const percentage = Math.round((score / questions.length) * 100);

    let grade;
    let message;

    if (percentage >= 90) {
        grade = "ممتاز";
        message = "أداء رائع! أتقنت معظم المعلومات.";
    } else if (percentage >= 80) {
        grade = "جيد جداً";
        message = "مستوى قوي، استمر في التدريب.";
    } else if (percentage >= 65) {
        grade = "جيد";
        message = "نتيجة جيدة، راجع بعض النقاط.";
    } else if (percentage >= 50) {
        grade = "مقبول";
        message = "تحتاج إلى مراجعة الدروس والتدريب أكثر.";
    } else {
        grade = "يحتاج إلى تحسين";
        message = "ننصحك بمراجعة الدروس وإعادة الاختبار.";
    }

    const passed = percentage >= 60;

    let reviewHTML = "";

    answers.forEach((answer, index) => {
        reviewHTML += `
            <div class="python-review">
                <strong>${index + 1}. ${answer.question}</strong><br>
                إجابتك: ${answer.selected}<br>
                الإجابة الصحيحة: ${answer.correct}<br>
                ${answer.isCorrect ? "✅ إجابة صحيحة" : "❌ إجابة غير صحيحة"}
            </div>
        `;
    });

    quizArea.innerHTML = `
        <div class="python-result">
            <h3>نتيجة ${activeQuiz.title}</h3>
            <h2>${percentage}%</h2>
            <p>الإجابات الصحيحة: ${score} من ${questions.length}</p>
            <p>التقدير: <strong>${grade}</strong></p>
            <p>${message}</p>
            <p>${passed ? "🎉 اجتزت الاختبار بنجاح." : "📚 لم تصل إلى درجة النجاح (60%). حاول مرة أخرى."}</p>
            <button class="python-submit-btn" type="button"
                onclick="startPythonQuiz(
                    '${activeQuiz.title.replace(/'/g, "\\'")}',
                    pythonFinalOrLevelQuestions(),
                    ${activeQuiz.isFinal}
                )">
                إعادة الاختبار
            </button>
        </div>
        <h3>مراجعة الإجابات</h3>
        ${reviewHTML}
    `;

    const result = {
        title: activeQuiz.title,
        score,
        total: questions.length,
        percentage,
        grade,
        date: new Date().toLocaleString("ar-EG")
    };

    try {
        const oldResults = JSON.parse(
            localStorage.getItem("studentAcademyPythonQuizResults") || "[]"
        );

        oldResults.push(result);

        localStorage.setItem(
            "studentAcademyPythonQuizResults",
            JSON.stringify(oldResults)
        );
    } catch (error) {
        console.error("Quiz result saving error:", error);
    }

    showPythonEvaluation(result);
}

function pythonFinalOrLevelQuestions() {
    return activeQuiz.questions;
}

function showPythonEvaluation(result) {
    evaluationArea.innerHTML = `
        <div class="python-result">
            <h3>📊 تقييم الطالب</h3>
            <p>الاختبار: ${result.title}</p>
            <p>الدرجة: ${result.percentage}%</p>
            <p>التقدير: ${result.grade}</p>
            <p>تاريخ الاختبار: ${result.date}</p>
            <p>حالة الاختبار: ${result.percentage >= 60 ? "ناجح" : "يحتاج إلى إعادة"}</p>
        </div>
    `;
}

// عرض آخر النتائج المحفوظة على هذا الجهاز
try {
    const savedResults = JSON.parse(
        localStorage.getItem("studentAcademyPythonQuizResults") || "[]"
    );

    if (savedResults.length) {
        const last = savedResults[savedResults.length - 1];

        evaluationArea.innerHTML = `
            <div class="python-result">
                <h3>آخر تقييم محفوظ</h3>
                <p>${last.title}</p>
                <p>الدرجة: ${last.percentage}%</p>
                <p>التقدير: ${last.grade}</p>
                <p>التاريخ: ${last.date}</p>
            </div>
        `;
    }
} catch (error) {
    console.error("Evaluation loading error:", error);
}
