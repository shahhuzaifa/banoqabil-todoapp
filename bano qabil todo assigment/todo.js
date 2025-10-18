
var list = document.getElementById("addli");
var input = document.getElementById("input");


var allItems = JSON.parse(localStorage.getItem("todoList")) || [];


window.onload = function () {
  allItems.forEach(showItem);
};


function addItem() {
  var value = input.value.trim(); 
  if (value === "") {
    alert("Please Enter a Task!");
    return;
  }

 
  var newItem = {
    text: value,
    id: Date.now(), 
  };

  
  allItems.push(newItem);

  
  localStorage.setItem("todoList", JSON.stringify(allItems));

  
  showItem(newItem);

  
  input.value = "";
}


function showItem(item) {
  var li = document.createElement("ul");
  li.setAttribute("data-id", item.id);
  li.textContent = item.text;

  
  var delBtn = document.createElement("button");
  delBtn.textContent = "DELETE";
  delBtn.className = "btn";
  delBtn.onclick = function () {
    deleteItem(item.id);
  };

  
  var editBtn = document.createElement("button");
  editBtn.textContent = "EDIT";
  editBtn.className = "btn";
  editBtn.onclick = function () {
    editItem(item.id);
  };

  li.appendChild(delBtn);
  li.appendChild(editBtn);
  list.appendChild(li);
}


function deleteItem(id) {
  allItems = allItems.filter((item) => item.id !== id);
  localStorage.setItem("todoList", JSON.stringify(allItems));

  document.querySelector(`[data-id="${id}"]`).remove();
}


function editItem(id) {
  var item = allItems.find((i) => i.id === id);
  var updatedText = prompt("Edit your task:", item.text);

  if (!updatedText || updatedText.trim() === "") return;

  item.text = updatedText;
  localStorage.setItem("todoList", JSON.stringify(allItems));

  
  document.querySelector(`[data-id="${id}"]`).firstChild.nodeValue =
    updatedText;
}


function deleteAll() {
  allItems = [];
  localStorage.removeItem("todoList");
  list.innerHTML = "";
}
