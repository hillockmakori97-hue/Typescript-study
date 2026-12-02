"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let student = {
    name: "Hillock",
    age: 20,
    course: "Informatics And Comp Science",
    isEnrolled: true
};
// Implicit //
let student2 = {
    name: "java",
    isOOp: true
};
console.log(student);
console.log(student2);
// objects as parameters and return types
function create_student(student) {
    console.log(student.name);
    console.log(student.age);
    console.log(student.isEnrolled);
}
create_student({ name: "hillock",
    age: 18,
    isEnrolled: true
});
function create_student1() {
    return {
        name: "hillock",
        age: 18
    };
}
console.log(create_student1);
let student4 = {
    name: "Maigua",
    isEnrolled: true,
    age: 34
};
create_student(student4);
//# sourceMappingURL=objects.js.map