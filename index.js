// console.log("hello js")


// let x= 17
// let isPrime = True
// for (let i=2; i<x; i++){
//     if(x%i ==0){
//         isPrime=False
//     }
// }
// if(isPrime){return 'prime'}
// else{return'not prime'}


// let sentence1="js is good";
// let word = sentence.split(" ");
// let new_sentence = sentence.replace("good","Bad");
// console.log(word);
// console.log(word.length);
// console.log(new_sentence)
// let sentence2 = "And misearable"
// let sentence = sentence1.concat(" ",sentence2);
// console.log(sentence)



// let pet = {color:"red",legs:4}
// console.log(pet.legs)
// console.log(pet.color)

// function Pet(name1,color1,cuteness1){
// this.name = name1
// this.color= color1
// this.cuteness = cuteness1
// }
//  let myPet = new Pet("kitty","black",90)
// console.log(myPet.color)
// console.log(myPet.name)
// console.log(myPet.cuteness)

// function animal (speed,name,){
//     this.speed = speed
//     this.name = name
// }
// let Tiger= new animal (125,"Tiger");
// let Deer= new animal (120,"Deer");



// function animalSpeedChecker(animal1,animal2){
//    if (animal1.speed > animal2.speed){
//     console.log(`${animal1.name} will hunt ${animal2.name}`)
//    } 
//    else {
//     console.log(`animal2.name) will escape from ${animal1.name}`);
//    }
// }
// animalSpeedChecker(Tiger,Deer);


// let arr = [1,2,3,10,15]
// arr.splice(2,2,6,13)
// console.log(arr);


// let numbers = [2,3,4,5,6,7,8,9]
// let evennumbers = numbers.filter (n =>n % 2 ===0)
// let oddumbers = numbers.filter (n => n % 2 !==0)

// console.log("Even Numbers:", evennumbers)
// console.log("Odd Numbers:", oddumbers)

// let months = ["may", "february", "june","january", "april"];
// months.sort();
// console.log(months);


let products = [
    {name:"pen",price:100},
    {name:"Notbook",price:200},
    {name:"sharpner",price:150},
]
const productsSort=products.sort((a,b)=>a.price-b.price);
const productsSort1=products.sort((a,b)=>b.price-a.price);

console.log(productsSort);
console.log(productsSort1);

