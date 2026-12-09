import { diff, unique } from "./sets.ts";

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const uniqueNumbers = unique(numbers);
console.log(uniqueNumbers);

const left = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
const right = [1, 3, 5, 7, 9];
const diffLR = diff(left, right);
console.log(diffLR);
