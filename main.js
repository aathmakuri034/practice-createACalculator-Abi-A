input = require("readline-sync");

function absolute_value(value){
    return Math.abs(value);
}

function power(value, exp){
    return Math.pow(value, exp);
}

function sqrt(value){
    return Math.sqrt(value);
}

function min_max(values){
    if(values.length === 0){
        return null;
    }

    let min = values[0];
    let max = values[0];

    for(let val of values){
        if(min < val){
            min = val
        }
        if(max > val){
            max = val
        }
    }

    return [min, max];
}

function random_number(min, max){
    return Math.floor(Math.random() * (max - min + 1) + min);
}

function custom_rounding(number, places){
    return Number.parseFloat(number).toFixed(places)
}

while(true){
    console.log("1. Find Absolute Value");
    console.log("2. Raise number to expression");
    console.log("3. Find Square root of number: ");
    console.log("4. Find Minimum and Max of numbers");
    console.log("5. Generate a random number");
    console.log("6. Round a number to a specific number of decimal places")
    console.log("7. Exit");
    userInput = input.question("Enter your choice (1-7): ");

    if(userInput == 1){
        let num = input.question("Enter number: ");
        console.log(absolute_value(num));
    } else if(userInput == 2){
        let num = input.question("Enter number: ");
        let pow = input.question("Enter expression: ");
        console.log(power(num, pow));
    } else if(userInput == 3){
        let num = input.question("Enter number to square root: ")
        console.log(sqrt(num));
    } else if(userInput == 4){
        let numbers = input.question("Enter a comma seperated list of numbers: ");
        let numbers_array = numbers.split(", ").map(Number);
        values = min_max(numbers_array)
        console.log("Max: " + values[1] + " Min: " + values[0]);
    } else if(userInput == 5){
        let min_range = input.question("Enter Minimum amount:");
        let max_range = input.question("Enter Max range: ");
        console.log(random_number(min_range, max_range));
    } else if(userInput == 6){
        let number = input.question("Enter a decimal point number (ex 12.345): ");
        let places = input.question("What place would you like it round down to? (ex 1 = 12.3): ");
        console.log(custom_rounding(number, places));
    } else if(userInput == 7){
        break;
    } else {
        console.error("Error, you did not enter a valid response");
        console.log("Enter a number from 1-7\n\n");
    }
}



// Test Cases
// console.log(absolute_value(-45.47));
// console.log(power(5,3));
// console.log(sqrt(144));
// console.log(random_number(23, 45));
// console.log(custom_rounding(23.4523467, 3));
// min_max([4,6,5,7,3,2,6]);