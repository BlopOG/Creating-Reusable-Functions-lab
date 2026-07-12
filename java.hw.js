// 1. add up all numbers :D
function sumArray(arr) {
    let total = 0;
    for (let num of arr) {
        total += num;
    }
    return total;
}

// 2. average calculator
function averageArray(arr) {
    if (arr.length === 0) return 0; // stop divide by 0 errors
    return sumArray(arr) / arr.length;
}

// 3. find longest string
function findLongestString(arr) {
    let longest = "";
    for (let i = 0; i < arr.length; i++) {
        if (arr[i].length > longest.length) {
            longest = arr[i];
        }
    }
    return longest;
}

// 4. filter strings by length
function stringsLongerThan(arr, minLength) {
    let matches = [];
    for (let str of arr) {
        if (str.length > minLength) {
            matches.push(str);
        }
    }
    return matches;
}

// 5. recursion count down/up thingy
function printToN(maxNum, currentNum = 1) {
    if (currentNum > maxNum) return; // base case to stop infinite stack crash
    console.log(currentNum);
    printToN(maxNum, currentNum + 1);
}
const numbers = [1, 2, 3, 4, 5];
const words = ['apple', 'banana', 'tomatoes', 'say', 'hello', 'morning'];

console.log("1. Sum Array Result:", sumArray(numbers));
console.log("2. Average Array Result:", averageArray(numbers));
console.log("3. Longest String Result:", findLongestString(words));
console.log("4. Filter Strings Result:", stringsLongerThan(words, 3));

console.log("5. Recursion Counting Result:");
printToN(5);
// --- Part 2 ----

const LabData =[{ id: "42", name: "Bruce", occupation: "Knight", age: "41" },
 { id: "48", name: "Barry", occupation: "Runner", age: "25" },
 { id: "57", name: "Bob", occupation: "Fry Cook", age: "19" },
 { id: "63", name: "Blaine", occupation: "Quiz Master", age: "58" },
 { id: "7", name: "Bilbo", occupation: "None", age: "111" }]

 // Sort Array by da age
 // // Remember to cast the strings to Numbers so '111' doesn't break JavaScript's tiny brain
 const sortAge = [...LabData].sort((a, b) => Number(a.age) - Number(b.age));
console.log("Sorted by Age:", sortAge);

// basically you just gotta use .filter() to kick out anyone who's getting up there in years.
const under50 = LabData.filter(person => Number(person.age) <= 50);
console.log("Under 50 Only:", under50);

3. // Map the array: rename occupation to job and increment age by 1
const mutatedData = LabData.map(person => {
    return {
        id: person.id,
        name: person.name,
        job: person.occupation, // Extreme corporate restructuring
        age: String(Number(person.age) + 1) // Everyone gets a birthday
    };
});  console.log("Mapped Data:", mutatedData);
// 4. Use reduce to calculate total age, then find the average of the age
const totalAge = LabData.reduce((sum, person) => sum + Number(person.age), 0);
const aveAgeResult = totalAge / LabData.length;

console.log(`Total Combined Age: ${totalAge}`);
console.log(`Average Age of the Squad: ${aveAgeResult}`);
// PART 3: OBJECT COPIES VS REFERENCES LAST PARTTT YAYY

// directly mutates original object data
function incrementAgeDirectly(dataObj) {
    if (dataObj.age === undefined) {
        dataObj.age = 0;
    } else {
        dataObj.age = Number(dataObj.age) + 1; // parse string or it concatenates
    }
    dataObj.updated_at = new Date(); // timestamp
    return dataObj;
}

// creates a distinct shallow clone first, should work... hopefully
function incrementAgeOnCopy(dataObj) {
    const freshCopy = { ...dataObj }; // spread operator copy
    
    if (freshCopy.age === undefined) {
        freshCopy.age = 0;
    } else {
        freshCopy.age = Number(freshCopy.age) + 1;
    }
    
    // safe date clone check 
    if (dataObj.updated_at) {
        freshCopy.updated_at = new Date(dataObj.updated_at.getTime());
    } else {
        freshCopy.updated_at = new Date();
    }
    
    return freshCopy;
}
