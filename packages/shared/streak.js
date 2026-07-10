function calculatedStreak(checkIns) {
    let streak = 0;

    for(let i = checkIns.length - 1; i >= 0; i--) {
        if(checkIns[i] === true){
            streak = streak + 1;
        }
        else {
            break;
        }
    }
    return streak;
}

const test1 = calculatedStreak([true, true, false, true, true, true]);
const test2 = calculatedStreak([false, true, true, true]);
const test3 = calculatedStreak([true, true, true, false]);
const test4 = calculatedStreak([true, true, true, false]);
const test5 = calculatedStreak([]);

console.log("Test 1 (except 3):", test1);
console.log("Test 2 (except 3):", test2);
console.log("Test 3 (except 0):", test3);
console.log("Test 4 (except 0):", test4);

module.exports = { calculatedStreak };