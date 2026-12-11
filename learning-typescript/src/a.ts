enum Helly {
    UP = "UP",
    DOWN = "DOWN"
}

interface Employee {
    name: string;
}

interface Manager {
    // name: number;
    age: number;
}

type TeamLead = Employee & Manager

const leady: TeamLead = { name: "", age: 1 }

console.log(Helly.DOWN)

console.log(Helly.UP)