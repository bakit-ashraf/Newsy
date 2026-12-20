var emploee = ["marcos" , "mostafa"]
var empSalary = [1000 , 2000]
var empPonus = [100 , 200]
var emppenalities = [50 , 100]


for (let i = 0; i < emploee.length; i++) {
console.log("the salary of " + emploee[i] + " is: " + (empSalary[i] - emppenalities[i] + empPonus[i]));

}