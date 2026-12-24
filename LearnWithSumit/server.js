const lodash =require("lodash");

const people=require("./people");

console.log(global);

console.log(__dirname);

console.log(__filename);

console.log(people.people);

people.greet();

console.log(lodash.last(people.people));