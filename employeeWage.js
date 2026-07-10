
const IS_ABSENT = 0;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;

const PART_TIME_HOURS = 4;
const FULL_TIME_HOURS = 8;

const WAGE_PER_HOUR = 20;

const MAX_WORKING_DAYS = 20;
const MAX_WORKING_HOURS = 160;



let totalEmpHours = 0;
let totalWorkingDays = 0;
let totalEmpWage = 0;

console.log("======================================");
console.log("      Employee Wage Computation");
console.log("======================================");

    switch (empCheck) {
        case IS_FULL_TIME:
            console.log("Status : Full Time");
            break;

        case IS_PART_TIME:
            console.log("Status : Part Time");
            break;

        default:
            console.log("Status : Absent");
    }

    console.log("Working Hours :", empHours);
    console.log("Daily Wage    : $" + dailyWage);
