// نظام متابعة تقدم الطالب في أكاديمية الطالب

document.addEventListener("DOMContentLoaded", function () {

    const lessons = document.querySelectorAll(".lesson");

    if (lessons.length === 0) return;

    // تحديد اسم الكورس تلقائيًا
    const pageName = location.pathname.split("/").pop();

    const courseNames = {
        "html-course.html": "html",
        "css-course.html": "css",
        "js-course.html": "javascript",
        "computer-course.html": "computer"
    };

    const courseName = courseNames[pageName] || pageName;
    const storageKey = "studentAcademy_" + courseName;

    // تحميل الدروس المحفوظة
    let completedLessons = [];

    try {
        completedLessons = JSON.parse(
            localStorage.getItem(storageKey)
        ) || [];
    } catch (error) {
        completedLessons = [];
    }

    // إضافة تصميم نظام التقدم
    const style = document.createElement("style");

    style.textContent = `
        .student-progress {
            background: white;
            padding: 22px;
            margin: 25px 0;
            border-radius: 12px;
            box-shadow: 0 3px 12px #00000012;
            border-right: 5px solid #1684d5;
        }

        .student-progress h3 {
            margin-bottom: 12px;
            color: #14558a;
        }

        .progress-track {
            height: 13px;
            background: #e5eaf0;
            border-radius: 20px;
            overflow: hidden;
            margin: 12px 0;
        }

        .progress-fill {
            height: 100%;
            width: 0;
            background: #16a36a;
            border-radius: 20px;
        }

        .progress-text {
            color: #34495e;
            font-weight: bold;
        }

        .complete-lesson {
            background: #0879c9;
            color: white;
            border: none;
            border-radius: 7px;
            padding: 9px 15px;
            margin-top: 12px;
            cursor: pointer;
            font-size: 14px;
        }

        .complete-lesson.done {
            background: #16834a;
        }

        .lesson.completed {
            border-right-color: #16a36a;
        }
    `;

    document.head.appendChild(style);

    // إنشاء صندوق التقدم
    const progressBox = document.createElement("section");
    progressBox.className = "student-progress";

    const progressTitle = document.createElement("h3");
    progressTitle.textContent = "📊 تقدمك في الكورس";

    const progressText = document.createElement("p");
    progressText.className = "progress-text";

    const progressTrack = document.createElement("div");
    progressTrack.className = "progress-track";

    const progressFill = document.createElement("div");
    progressFill.className = "progress-fill";

    progressTrack.appendChild(progressFill);

    progressBox.append(
        progressTitle,
        progressText,
        progressTrack
    );

    // وضع الصندوق قبل الدروس
    const lessonsSection = document.querySelector("#lessons");
    const firstLesson = lessons[0];

    if (lessonsSection) {
        lessonsSection.before(progressBox);
    } else {
        firstLesson.before(progressBox);
    }

    // تحديث نسبة التقدم
    function updateProgress() {

        const completedCount = completedLessons.length;
        const totalCount = lessons.length;

        const percentage = Math.round(
            (completedCount / totalCount) * 100
        );

        progressText.textContent =
            `أكملت ${completedCount} من ${totalCount} درس (${percentage}%)`;

        progressFill.style.width = percentage + "%";
    }

    // إضافة زر لكل درس
    lessons.forEach(function (lesson, index) {

        const lessonId = lesson.id || "lesson" + (index + 1);

        if (!lesson.id) {
            lesson.id = lessonId;
        }

        const button = document.createElement("button");
        button.type = "button";
        button.className = "complete-lesson";

        function refreshButton() {

            const isCompleted = completedLessons.includes(lessonId);

            button.textContent = isCompleted
                ? "✓ تم إكمال الدرس"
                : "تحديد الدرس كمكتمل";

            button.classList.toggle("done", isCompleted);
            lesson.classList.toggle("completed", isCompleted);
            button.setAttribute("aria-pressed", isCompleted);
        }

        button.addEventListener("click", function () {

            if (completedLessons.includes(lessonId)) {

                completedLessons = completedLessons.filter(
                    id => id !== lessonId
                );

            } else {

                completedLessons.push(lessonId);
            }

            try {
                localStorage.setItem(
                    storageKey,
                    JSON.stringify(completedLessons)
                );
            } catch (error) {
                alert("تعذر حفظ التقدم في هذا المتصفح.");
                return;
            }

            refreshButton();
            updateProgress();
        });

        lesson.appendChild(button);

        refreshButton();
    });

    updateProgress();

});