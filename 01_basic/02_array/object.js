// singleton
//Object.create-->object literals
const mysymbol =Symbol("key1")
const jsuser={
     name: "Balram",
     age: 18,
     location: "ddhanbad",
     email: "ztyuihbx@gmail.com",
     lastloginday: ["monday","saturday"],
     [mysymbol]: "mykey1",
}
console.log(jsuser.email)
console.log(jsuser["email"])
console.log(jsuser[mysymbol])
//ydi kisi object ko modify krne se rokna hia  to usko freeze kr do
Object.freeze(jsuser)

//koi v 2-3 object bnao fir...const obj3=object.assign({},obj1,,obj2) kr do..
//issme first k reference m sb aa jayega




// ydi array k andr bahut sars objects hai or wo sb object ko excess krna chahte ho t