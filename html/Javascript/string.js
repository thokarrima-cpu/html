let w="hello world i am rima"
let s=w.split(" ", 3)
console.log({s})

let r=w.replace(" ", " ");
let rALL=w.replaceAll(" ","_")
console.log({r,rALL})

let z=" rima"
let rep=z.repeat(3)
console.log({rep})

let pade=z.padEnd(7,1)
console.log({pade})

let padS=z.padStart(6,2)
console.log({padS})

let trimE=z.trimEnd()
console.log({trimE})