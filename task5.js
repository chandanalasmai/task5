// 1 Employee Salary Analysis System

let employees = [
    { name: "Ravi", salary: 25000 },
    { name: "Meena", salary: 60000 },
     { name: "Arun", salary: 45000 },
    { name: "Priya", salary: 80000 },
    { name: "John", salary: 30000 }
]


// Get employees whose salary is greater than 40000.
let highsalary = employees.filter((currentelement, index, totalarray) => {
    return currentelement.salary > 40000
})
console.log(highsalary);

// Find the first employee whose salary is above 70000.
let firstHighsalary = employees.find((currentelement, index, totalarray) => {
    return currentelement.salary > 70000
})
console.log(firstHighsalary);

// Calculate the total salary of all employees.
let totalsalary = employees.reduce((accumulator, currentelement, index, totalarray) => {
    return accumulator + currentelement.salary
}, 0)
console.log(totalsalary.toLocaleString());
// Check if any employee salary is below 20000.
let LowSalary = employees.some((currentelement, index, totalarray) => {
    return currentelement.salary < 20000
})
console.log(LowSalary);

// Check if all employees salary are above 20000.
let AboveSalary = employees.every((currentelement, index, totalarray) => {
    return currentelement.salary > 20000
})
console.log(AboveSalary);



// 2 E-commerce Product Search

let products = ["laptop","mobile","tablet","smartwatch","mobile"]

// Check if "tablet" exists in the product list.
console.log(products.includes("tablet"));

// Find the first index of "mobile".
console.log(products.indexOf("mobile"));

// Find the last index of "mobile".
console.log(products.lastIndexOf("mobile")); 

// Check if "camera" exists.
console.log(products.includes("camera"));



// 3 Website Username Formatter

let username = "   naveenkumar   ";

// Remove extra spaces.
let trimmedUsername = username.trim();
console.log(trimmedUsername);

// Convert the username to uppercase.
let upperCaseUsername = trimmedUsername.toUpperCase();
console.log(upperCaseUsername);

// Convert the username to lowercase.
let lowerCaseUsername = trimmedUsername.toLowerCase();
console.log(lowerCaseUsername);

// Extract only first 6 characters of the username.
let firstSixChars = trimmedUsername.slice(0, 6);
console.log(firstSixChars);


// 4  Game Platform Data Processing

let games = ["cricket", "football", "hockey", "tennis"]

// Print all games using forEach().
games.forEach((game, index, array) => {
    console.log(game);
    console.log(index);
    console.log(array);
});

let newarr = ["Game : cricket", "Game : football", "Game : hockey", "Game : tennis"]

// using map()
newarr.map((game, index, array) => {
    console.log(game);
    console.log(index);
    console.log(array);
});


// 5 Student Marks Analyzer

let marks = [45, 90, 23, 67, 88, 12]

// Sort marks ascending order.
let ascendingMarks = marks.sort((a, b) => a - b);
console.log("Ascending order:", ascendingMarks);

// Sort marks descending order.
let descendingMarks = marks.sort((a, b) => b - a);
console.log("Descending order:", descendingMarks);

// Reverse the marks array.
let reversedMarks = marks.reverse();
console.log("Reversed array:", reversedMarks);



//6  Salary Report Generator

let salaries = [10000, 20000, 30000, 40000]

// Find total salary paid by company.
let totalSalary = salaries.reduce((accumulator, currentValue, index, array) => {
    return accumulator + currentValue;
}, 0);
 console.log(totalSalary);

// Find average salary.
let total = salaries.reduce((acc, curr) => acc + curr, 0);
let averageSalary = total / salaries.length;
console.log("Average salary:", averageSalary);


//7  URL Processor

let url = "www-stackly-com";

// Convert the string into array using split().
let urlArray = url.split("-");

console.log(urlArray);


//8  Job Role Modifier
        
let role = "python developer"

// Replace python → javascript
let updatedRole = role.replace("python", "javascript");
console.log(updatedRole);

// Check if role starts with "python"
let startsWithPython = role.startsWith("python");
console.log(startsWithPython);

// Check if role ends with "developer"
let endsWithDeveloper = role.endsWith("developer");
console.log( endsWithDeveloper);


//9 Nested Array Data Cleanup

let data = [1, 2, [3, 4, [5, 6]]]

 // Flatten the array to:
let flattenedArray = data.flat(2);
console.log(flattenedArray);


//10 
let sports = ["cricket", "football", "tennis", "hockey", "golf"]

// Extract football and tennis
let footballTennis = sports.slice(1, 3);
console.log( footballTennis);

// Extract first 3 sports
let firstThreeSports = sports.slice(0, 3);
console.log("First 3 sports:", firstThreeSports);
        

