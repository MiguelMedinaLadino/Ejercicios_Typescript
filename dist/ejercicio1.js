"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function numbers(nums) {
    const count = nums.length;
    if (count === 0) {
        return { max: null, average: null, count: 0 };
    }
    let sum = 0;
    let max = nums[0];
    for (let i = 0; i < count; i++) {
        const value = nums[i];
        sum += value;
        if (value > max) {
            max = value;
        }
    }
    const average = sum / count;
    return { max, average, count };
}
console.log(numbers([]));
console.log(numbers([5]));
console.log(numbers([1, 2, 3, 4, 5]));
console.log(numbers([-8, 0, 19, 22]));
