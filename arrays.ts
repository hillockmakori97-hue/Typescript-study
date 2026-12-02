let my_array :number[]=[1,2,3,4,5,6]
console.log(my_array)


my_array.push(20)
console.log(my_array)
my_array.push(60)

console.log(my_array)

function add( a:number , b:number){
    return a+b
}


let sum=add(5,4)
console.log(sum)

function add1( a:number , b:number) :number{
    return a + b
}

let sum2 =add1(6,9)

function hello( name ?:string):void{
    console.log(`Hello ${name}`)
}

hello('Hillock')