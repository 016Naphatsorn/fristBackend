import{add, divide, minus, Modulo, multipy} from"./math.js";
const a=7;
const b=2;
console.log(`${a}+${b}=+${add(a,b)}`);
console.log(`${a}-${b}=+${minus(a,b)}`);
console.log(`${a}*${b}=+${multipy(a,b)}`);
console.log(`${a}/${b}=+${divide(a,b)}`);
console.log(`${a}%${b}=+${Modulo(a,b)}`);
