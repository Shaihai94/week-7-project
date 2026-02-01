console.log("Week 7 Project:");

//Part 1a
//          0  1  2   3   4  5  6   7
let ages = [3, 9, 23, 64, 2, 8, 28, 93];
// ages[0] => 3
// ages[7] => 93
// ages[7] - ages[0]
// ageMinus == ages[7]
// ageFromMinus == ages[0]
// Result == ageMinus - ageFromMinus
// result == 90
console.log("Ages:", ages);
let minusAge = ages[ages.length - 1] - ages[0];
console.log("minusAge:", minusAge);

//Part 1b
//  0   1  2   3   4  5  6   7   8
// [3, 9, 23, 64, 2, 8, 28, 93, 100]
// after pushing new age we get new value
// ages[8] - ages[0]
// ageMinus == ages[8]
// ageFromMinus == ages[0]
// Result == ageMinus - ageFromMinus
// result == 102
ages.push(105);
console.log("new age after push", ages);
let minusAgePush = ages[ages.length - 1] - ages[0];
console.log("minusAge:", minusAgePush);

//Part 1c
// Loop through the ages array and add each value to sumOfAges
// Then divide the total by the array length to get the average
let sumOfAges = 0;
for(let i = 0; i < ages.length; i++) {
    sumOfAges += ages[i];
    console.log("index", i,"sumOfAges", sumOfAges);
}
let avgAge = sumOfAges / ages.length;
console.log("Average Age", avgAge);

//Part 2a
// I created an array of names and used a loop to go through each name
// For each name, I added the number of characters to a total variable
// After looping through the array, I divided the total characters by
// the number of names to get the average number of characters per name
let names = ['Sam', 'Tommy', 'Tim', 'Sally', 'Buck', 'Bob'];
let totalChars = 0;
for (let i = 0; i < names.length; i++) {
  totalChars += names[i].length;
  console.log("Index", i, "Total Characters", totalChars);
  
}
let avgName = totalChars / names.length;
console.log("Average Characters per name:", avgName);

//Part 2b
// I created an empty string and used a loop to combine all the names
// into one string
// I added a space after each name so they are separated correctly
let concatNames = "";
for (let i = 0; i < names.length; i++) {
    concatNames = concatNames.concat(names [i] + " ");
    console.log(i, "Concatenated Names", concatNames);
}

//Part 3
// Access the last element of the ages array
// Use the array length minus one to get the final index
console.log("Last Element of Ages Array", ages[ages.length - 1]);

//Part 4
// Access the first element of the ages array
// The first element is always at index 0
console.log("First Element of Ages Array", ages[0]);

//Part 5
// I created a new array called namesLength
// I looped through the names array and pushed the length of each name
// into the namesLength array
let namesLength = [];
for (let i = 0; i < names.length; i++) {
    namesLength.push(names[i].length);
    console.log("Name Length:", namesLength);
}

//Part 6
// Initialize a variable to store the total of all name lengths
// I used a loop to go through the namesLength array
// I added each value together to get the total sum of all name lengths
let namesLengthSum = 0;
for (let i = 0; i < namesLength.length; i++) {
    namesLengthSum += namesLength[i];
    console.log(i,"Sum Of Name Length", namesLengthSum);
}

//Part 7
// I created a function that takes a word and a number
// I used the repeat method to repeat the word n number of times
// and logged the result to the console
function comncatWords(word, n) {
    console.log("Word Parameter:", word, "n Parameter", n);
    let concat = word.repeat(n);
    console.log(concat);
}
comncatWords("Hello", 3);

//Part 8
// I created a function that takes a first name and a last name.
// I combined them into one string with a space in between
// and logged the full name to the console.
function fullName(firstName, lastName){
    let fullName = firstName + " " + lastName;
    console.log(fullName);
}
fullName("John", "Smith");

//Part 9
// I created a function that takes an array of numbers.
// I looped through the array and added all the values together.
// If the total is greater than 100, the function returns true.
// Otherwise, it returns false.
let rowNumber1 = [10, 30, 50, 70, 90];
let rowNumber2 = [5, 10, 15, 20, 25];

function sumNumbers(numbers) {
    let total = 0;
    // Loop through the array and calculate the total sum
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
        console.log("Added Up:", total);
    }
    // Check if the total is greater than 100
    if (total > 100) {
        console.log("Total Greater Than 100",total, true);
        return true;
    } else {
        console.log("Total Less Than 100", total, false);
        return false;
    }
}
// Test both arrays
sumNumbers(rowNumber1);
sumNumbers(rowNumber2);

//Part 10
// I created a function that takes an array of numbers.
// I added all the numbers together using a loop.
// I then divided the total by the length of the array
// to calculate and log the average.
function averageOfNumbers(avg){
    let total = 0
    // Loop through the array and sum all values
    for (let i = 0; i < avg.length; i++) {
        total += avg[i]
        console.log("Summed up", total);
    }
    let totalAvg = total / avg.length;
    console.log("Total Average", totalAvg);
    return avg;
}
// Test the function with both arrays
averageOfNumbers(rowNumber1);
averageOfNumbers(rowNumber2);

//Part 11
// I created a function that takes two arrays of numbers.
// I calculated the average of each array separately.
// I compared the two averages and returned true if the first
// average is greater than the second.
let rowNumber3 = [20, 40, 60, 80, 100];
let rowNumber4 = [5, 10, 15, 20, 25];
function twoAverages(avg1, avg2) {
    let sum1 = 0;
    let sum2 = 0;
    // Calculate sum of first array
    for (let i = 0; i < avg1.length; i++) {
        sum1 += avg1[i];
    }
    // Calculate sum of second array
    for (let i = 0; i < avg2.length; i++) {
        sum2 += avg2[i];
    }
    let average1 = sum1 / avg1.length;
    let average2 = sum2 / avg2.length;
    console.log("Averages", average1, average2);
    // Compare the averages and return the result
    if (average1 > average2) {
        console.log(true);
        return true;
    } else if (average1 < average2) {
        console.log(false);
        return false;
    } else {
        console.log("Numbers are equal"); 
    }
}
// Tested the function
twoAverages(rowNumber3, rowNumber4);

//Part 12
// I created a function called willBuyDrink that takes two parameters:
// a boolean to check if it is hot outside and a number to represent the money in my pocket.
// I used a logical AND to return true only when it is hot outside
// and the amount of money in my pocket is greater than 10.50.
function willBuyDrink(isHotOutside, moneyInPocket) {
  console.log("Parameters", isHotOutside, moneyInPocket);

  let buyDrink = isHotOutside === true && moneyInPocket > 10.5;

  console.log("Buy a drink?", buyDrink);
  return buyDrink;
}
// I tested the function using different values to make sure it returns
// true and false correctly based on the conditions.
willBuyDrink(true, 11);   // true: hot outside and enough money
willBuyDrink(true, 7);    // false: not enough money
willBuyDrink(false, 11);  // false: not hot outside

//Part 13
// I created two arrays of numbers to test my custom function
// Each array contains different values so I can make sure
// the function works for multiple cases
let largeNumber1 = [10, 3, 17, 12, 9];
let largeNumber2 = [8, 200, 90, 55, 67];
// I created this function to find the largest number in an array
// The function starts by assuming the first number is the largest
// I then used a loop to compare each number to the current largest value
// If a number is larger, I update the largest variable
// At the end, the function logs and returns the largest number found
function findLargestNumber(numbers) {
    let largest = numbers[0];
    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i] 
        }
    }
    console.log("Largest Number", largest);
    
    return largest
}
// I tested the function using two different arrays
// to make sure it correctly finds the largest number
findLargestNumber(largeNumber1);
findLargestNumber(largeNumber2);