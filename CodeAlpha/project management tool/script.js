let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

display();

function addTask(){

let project =
document.getElementById("project").value;

let task =
document.getElementById("task").value;

tasks.push({
project,
task,
completed:false
});

save();

display();

}

function save(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

}

function display(){

let list =
document.getElementById("list");

list.innerHTML="";

tasks.forEach((t,index)=>{

list.innerHTML += `

<li class="${t.completed?'done':''}">

<b>${t.project}</b>

<br>

${t.task}

<button onclick="complete(${index})">

Done

</button>

<button onclick="removeTask(${index})">

Delete

</button>

</li>

`;

});

}

function complete(i){

tasks[i].completed=true;

save();

display();

}

function removeTask(i){

tasks.splice(i,1);

save();

display();

}