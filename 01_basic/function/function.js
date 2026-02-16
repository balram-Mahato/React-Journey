function calculateCartPrice(...num1){
    //rest operator
    return num1
}
console.log(calculateCartPrice(200,400,250))
// function calculateCartPrice(val1, val2,...num1){
//     //rest operator
//     return num1
// }
// console.log(calculateCartPrice(200,400,250))
const user={
    username: "hitesh",
    price: 199
}
function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and itsprice is${anyobject.price}`)

}
handleObject(user)