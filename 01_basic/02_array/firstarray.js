const myarray=[1,2,3,4]
myarray.push(5,6)
console.log(myarray)
//myarray.pp() krte to last wala element gayab ho jata
//myarray.unshift(9) krenge to 9 starting m aa jayega or sb element shift ho jayega
console.log(myarray.indexOf(3))
const newarry=myarray.slice(1,3)
//ismme element 1 or element 2 print hoga.+original array ko 6ed 6aad nhi krega
const newarray2=myarray.splice(1,3)
//isme 1 se 3 element ko print to krega prr origanal array se ye sb hta degaa
const  marvel_heroes=["spiderrman","Thor"]
const Dc_heroes=["batman","supermanm"]
//push karo ya concinate kro set ka andr se set aywga
const all_newheroes=[...marvel_heroes, ...Dc_heroes]
console.log(all_newheroes)//spread

//ydi array k and araay k andr array ho to
//....variablename.flat(infinity) krke uske single bna skte h
