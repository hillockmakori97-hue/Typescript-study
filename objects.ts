let student : {
    name:string
    age:number
    course:string
    isEnrolled:boolean
}={
    name:"Hillock",
    age:20,
    course:"Informatics And Comp Science",
    isEnrolled:true
}


// Implicit //

let student2={
    name:"java",
    isOOp: true
}


console.log(student)
console.log(student2)


// objects as parameters and return types


function create_student(student:{
    name:string
    age:number
    isEnrolled:boolean
}):void{
    console.log(student.name)
    console.log(student.age)
    console.log(student.isEnrolled)
}

create_student({name:"hillock",
    age:18,
    isEnrolled:true
})


function create_student1():{name:string,age:number}{
    return{
        name:"hillock",
        age:18
    }
}

console.log(create_student1)


// Type alises and interface

type Student ={
    name:string
    isEnrolled:boolean
    age:number
}


let student4 :Student={
    name:"Maigua", 
    isEnrolled:true,
    age:34
}
create_student(student4)


//interfaces 

interface Person{
    Name:string
    age:number
    job_title:string

}


let person1 :Person={
    Name:"brian",
    age:34,
    job_title:"trainer"
}

console.log(person1)


interface Teacher extends Person{
    teacher_id:number
    subjects:string[]
}