// let user ={
//     name:"Ziad",
//     salary:1000,
//     tax:function(){
//        return this.salary*0.1;
//     },
//     total:function()
//     {
//       return this.salary - this.tax();
//     }
// }
// console.log(user.total());

class user {
    static count = 0;
    constructor(name,age,islive)
    {
        this.name = name;
        this.age = age;
        this.islive = islive;
        user.count++;
    }
    login() {
        console.log("You Are Login :-)");
    }
}
class admin extends user{
    constructor(isadmin,name,age,islive){
        super(name,age,isadmin);
        this.isadmin = isadmin;
    }
}

let us1 = new user(true,"Ziad",18,true);
let us2 = new user(true,"Ziad",18,true);
let us = new user(true,"Ziad",18,true);
let us3 = new user(true,"Ziad",18,true);
console.log(user.count);