const subjects = ["htmlCssJs", "database", "python", "Nepal parichaya"];
let firstele = subjects[1];
console.log({ firstele });
console.log(`I read  ${subjects[0]}`);
console.log(`I read ${subjects[1]}`);
console.log(`I read ${subjects[2]}`);
console.log(`I read ${subjects[3]}`);

//how to find length of array
let size = subjects.length;
console.log({ size });
let string = subjects.toString();
console.log({string});
//now join the arrey using underscore
let joinSub=subjects.join("_")
let joinsubject=subjects.join("😡")
console.log({ joinsubject})

