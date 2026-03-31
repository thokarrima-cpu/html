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
console.log({ string });

//1. I havea array of subjects.I want to print the subjects as comma separated string eg:[a,b]=ab//
let joinSub = subjects.join(",");
console.log({ joinSub });
//2. The same array,I want to print the subjects as seperated string eg:[a,b]=a@b//
let joinSubj = subjects.join("@");
console.log({ joinSubj });
//3.Ternary operator//
const time = "11:00";
const greetings =
  time >= "00:00" && time < "12:00"
    ? "Good Morning"
    : time >= "12:00" && time < "18:00"
      ? "Good Afternoon"
      : time >= "18:00" && time < "22:00"
        ? "Good Evening"
        : time >= "22:00" && time < "00:00"
          ? "Good Night"
          : "Subha ratri";
console.log({ greetings });
//a
subjects.push("sscc");
console.log(subjects);

subjects.shift();
console.log(subjects);

subjects.unshift("dti");
console.log(subjects);

subjects.pop();
console.log(subjects);

