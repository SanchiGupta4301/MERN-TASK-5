let obj = {
    name: "sanchi",
    age : 22,
    salary: "53435",
    address: {
        town: "chd",
        state: "hry",
    },
};
//spred operator
//shallow 
//let obj=obj1
let obj1 = {...obj};
obj1.name = "ria";
obj1.address.town = "pkl";
console.log(obj);
console.log(obj1);


