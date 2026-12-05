
class Student {
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    set name(value) {
        if (!value.trim()) {
            throw new Error("من فضلك أدخل اسم الطالب");
        }
        this.#name = value.trim();
    }

    get name() {
        return this.#name;
    }

    set grade1(value) {
        this.#grade1 = this.checkGrade(value);
    }

    set grade2(value) {
        this.#grade2 = this.checkGrade(value);
    }

    set grade3(value) {
        this.#grade3 = this.checkGrade(value);
    }

    set attendance(value) {
        this.#attendance = this.checkGrade(value);
    }

    checkGrade(value) {
        if (value === "" || value === null || value === undefined) {
            throw new Error("يجب إدخال جميع الدرجات ونسبة الحضور");
        }

        let number = Number(value);

        if (!Number.isFinite(number) || number < 0 || number > 100) {
            throw new Error("يجب أن تكون الدرجة بين 0 و 100");
        }

        return number;
    }

    get average() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

let studentsList = [];

let studentName = document.getElementById("studentName");
let grade1 = document.getElementById("grade1");
let grade2 = document.getElementById("grade2");
let grade3 = document.getElementById("grade3");
let attendance = document.getElementById("attendance");

let addStudent = document.getElementById("addStudent");
let graceBtn = document.getElementById("graceBtn");

let errorBox = document.getElementById("errorBox");
let studentsBox = document.getElementById("studentsBox");
let reportBox = document.getElementById("reportBox");

addStudent.onclick = function () {
    try {
        let student = new Student(
            studentName.value,
            grade1.value,
            grade2.value,
            grade3.value,
            attendance.value
        );

        studentsList.push(student);

        let li = document.createElement("li");
        li.textContent = student.name + " - المتوسط: " + student.average.toFixed(2);
        studentsBox.appendChild(li);

        studentName.value = "";
        grade1.value = "";
        grade2.value = "";
        grade3.value = "";
        attendance.value = "";

        errorBox.textContent = "";
        errorBox.classList.add("d-none");

    } catch (error) {
        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");
    }
};

graceBtn.onclick = function () {
    let students = studentsList.filter(function (student) {
        return student.average >= 40 && student.average <= 49;
    });

    let newGrades = students.map(function (student) {
        return {
            name: student.name,
            average: student.average + 5
        };
    });

    if (newGrades.length === 0) {
        reportBox.textContent = "لا يوجد طلاب متعثرون";
        return;
    }

    let total = newGrades.reduce(function (sum, student) {
        return sum + student.average;
    }, 0);

    let finalAverage = total / newGrades.length;

    let names = newGrades.map(function (student) {
        return `<li>${student.name} - المتوسط بعد الرأفة: ${student.average.toFixed(2)}</li>`;
    }).join("");

    reportBox.innerHTML = `
        <p>عدد الطلاب المتعثرين: ${newGrades.length}</p>
        <p>أسماء الطلاب:</p>
        <ul>${names}</ul>
        <p>المتوسط العام بعد الرأفة: ${finalAverage.toFixed(2)}</p>
    `;
};
