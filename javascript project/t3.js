
let addTodoButton = document.getElementById("addTodoButton")
let todoList = [{
    text : "Learn HTML" ,
    uniqueNo : 1
},
{
    text : "Learn CSS",
    uniqueNo : 2
},
{
    text : "Learn JavaScript",
    uniqueNo : 3
}];

let todosCount = todoList.length;

addTodoButton .onclick = function (){
    onAddtodo()
} 

function onAddtodo(){
    let userInputElement = document.getElementById("todoUserInput");
    let userInputValue = userInputElement.value; 
    if (userInputValue === ""){
        alert("Enter a  valid text");
        return;
    }
    let uniqueNumberCount  = todosCount + 1 ;
    let newTodo = {
        text : userInputValue,
        uniqueNo: uniqueNumberCount
};
createAndAppendTodo(newTodo)
userInputElement.value = "";
}

function onTodoStatusChange(checkboxId,labelId){
    let checkboxElement = document.getElementById(checkboxId);
    console.log(checkboxElement.checked);
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle("checked")
} 

function onDeleteTodo(todoId){
    let todoElement = document.getElementById(todoId);
    todoItemsContainer.removeChild(todoElement)
}
function createAndAppendTodo(todo){
// Get the container to hold todos
let todoItemsContainer = document.getElementById("todoItemsContainer");

let checkboxId = "checkbox" + todo.uniqueNo;
let labelId = "label" + todo.uniqueNo;

// Create <li> element
let todoId = "todo" + todo.uniqueNo;
let todoElement = document.createElement("li");

todoElement.classList.add("todo-item");
todoElement.id = todoId;
todoItemsContainer.appendChild(todoElement);

// Create checkbox input
let inputElement = document.createElement("input");
inputElement.type = "checkbox";
inputElement.id = checkboxId;
inputElement.onclick = function(){
    onTodoStatusChange(checkboxId,labelId)
}
inputElement.classList.add("checkbox-input");
todoElement.appendChild(inputElement);

// Create label container ✅ full-width with background
let labelContainer = document.createElement("div");
labelContainer.classList.add("label-container");
todoElement.appendChild(labelContainer);

// Label text
let labelElement = document.createElement("label");
labelElement.classList.add("checkbox-label");
labelElement.setAttribute("for", checkboxId);
labelElement.textContent = todo.text;
labelElement.id = labelId;
labelContainer.appendChild(labelElement);

// Delete icon section   
let deleteIconContainer = document.createElement("div");
deleteIconContainer.classList.add("delete-icon-container");
labelContainer.appendChild(deleteIconContainer);

let deleteIcon = document.createElement("i");
deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon");
deleteIcon.onclick = function(){
    onDeleteTodo(todoId);
}
deleteIconContainer.appendChild(deleteIcon);
} 

for (let todo of todoList){
    createAndAppendTodo(todo)

}