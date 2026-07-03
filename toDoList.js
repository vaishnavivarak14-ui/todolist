//Accessing the html/css selectors using the DOM methods
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// This function is to add the task and this function should mention in the button tag of  html page

function addTask() {
  if (inputBox.value === "") {
    alert("You Must Enter the Task");
  } else {
    //creating a new list element dynamically
    let li = document.createElement("li");
    // console.log(li)
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span"); //creating a span element
    span.innerHTML = "remove";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
  // This saveData() function saves the data that we have enetred in the listContainer.
}

// click function for listContainer
listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  },
  false
);

function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);

  // Localstorage is a web storage object which are not sent to server with each request
  // This data survives a full page refresh and even a full browser restart
}

function showTask() {
  listContainer.innerHTML = localStorage.getItem("data");
}
showTask();



