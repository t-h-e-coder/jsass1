// Question 1
//CHECK RANGE USING && //

let n=15
if(n<=10 && n>=50)
    console.log("In range")
else
    console.log("Out of range")



// Question 2
// Multiple of 3 & 5 //

let n=0
if(n===0)
    console.log("no. is zero")
else if(n%3===0&&n%5===0)
    console.log("divisible")
else
    console.log("Not divisible")



// Question 3
// Multiple of 3 & 5 || //

let n=21
if(n===0)
    console.log("no. is zero")
else if(n%3===0||n%5===0)
    console.log("divisible")
else
    console.log("Not divisible")



// Question 4
// Eligible for discount //

let age=21
let person="student"
if(age===0||person==="")
    console.log("not aligible")
else if(age>60||person==="student")
    console.log("discount allowed")
else
    console.log("No discount")



// Question 5
// Print no. until 10(using break)//

for(let n=1; n<=20;n++)
{
    if(n===10){
        break
    }
    console.log(n)
}



// Question 6
// Skip multiplies of 3 (using continue)//

for(let n=1; n<=15;n++)
{
    if(n%3===0){
        continue
    }
    console.log(n)
}



// Question 7
// Find first even no. (using break)//

for(let n=1; n<=10;n++)
{
    if(n%2===0){
        console.log(n)
        break
    }
}



// Question 8
// Count no divisible by 2 or 5//

let count=0
for(let n=1; n<=20;n++)
{
    if(n%2===0||n%5===0){
        count++
    }
}
console.log(count) 



// Question 9
// Login check (using &&)//

let user="admin"
let pass="123"
if(user==="admin" && pass==="1234")
    console.log("login success")
else
    console.log("Invalid credentials") 



// Question 10
// No. guess (using loop + break)//

let guess=1
for(let n=1;;n++)
{
    if(guess===7){
        console.log(guess)
        break
    }
}
 








