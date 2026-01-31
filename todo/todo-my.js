const fs = require("fs");
const filePath = "./task.json"

const loadTasks = () => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const dataJSON = dataBuffer.toString();
        return JSON.parse(dataJSON);
    }catch (error){
        return [];
    }
}

const saveTasks = (tasks) => {
    const dataJSON = JSON.stringify(tasks);
    fs.writeFileSync(filePath, dataJSON);
}

const addtask = (task) => {
    const tasks = loadTasks();
    tasks.push({task});
    saveTasks(tasks);
    console.log("Task added", task);
}

const listtask = () => {
    const tasks = loadTasks();
    tasks.forEach((task, index) => {console.log(`${index + 1} - ${task.task}`)});
}

const removetask = (index) => {
    const tasks = loadTasks();
    if(!Number.isInteger(index) || index < 1 || index > tasks.length){
        console.log("Invalid index");
        return;
    }
    const removed = tasks.splice(index - 1, 1)[0];
    saveTasks(tasks);
    console.log("Task removed", removed.task);
}

const command = process.argv[2];
const argument = process.argv[3];

if (command === "add"){
    addtask(argument);
}else if (command === "list"){
    listtask();
}else if (command === "remove"){
    removetask(parseInt(argument));
} else {
    console.log("Command not found!");
}