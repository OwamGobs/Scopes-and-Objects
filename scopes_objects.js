let globalCount = 0;

function localScopeDemo() {
    let localCount = 3;
    console.log("Local Count:", localCount);
}

function modifyVariables() {
    let localCount = 5;
    globalCount += 1;
    console.log("Inside modifyVariables - localCount:", localCount);
}

function Student(firstName, lastName, age, course) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
    this.course = course;
}

// Student instances
const student1 = new Student("Okuhle", "Gobinca", 20, "Computer Science");
const student2 = new Student("Sipho", "Jones", 22, "Social Work");
const student3 = new Student("Mike", "Henson", 19, "Nursing");

// Object literal with nested properties
const school = {
    name: "Red Academy",
    location: {
        city: "Cape Town",
        country: "South Africa"
    },
    principal: {
        firstName: "Anita",
        lastName: "Taylor"
    }
};

// Testing
console.log("Global Count:", globalCount);

localScopeDemo();

modifyVariables();

console.log("\nStudents:");
console.log(student1);
console.log(student2);
console.log(student3);

console.log("\nSchool Object:");
console.log(school);