const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function addTask(){
    if(inputBox.value ===""){
    alert("You have to write something!");
 }

else{
    let li = document.createElement("li");
    li.textContent = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7"; //u00d7 is a cross icon code
    li.appendChild(span); //To display 
    listContainer.appendChild(li);

 }
    // CLEAR INPUT AFTER ADDING
    inputBox.value ="";
    saveData();
} 

listContainer.addEventListener("click", function(e){
     if(e.target.tagName === "LI"){
        e.stopPropagation();
        e.target.classList.toggle("checked");
        saveData();
   
   }     
     
     else if(e.target.tagName === "SPAN"){
        e.target.parentElement.remove();
        saveData();
     }
}, false);

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask();

const themeSwitch = document.getElementById("theme-switch");

themeSwitch.addEventListener("change", () => {
  document.body.classList.toggle("dark-theme");
  document.body.classList.toggle("light-theme");

  // Save theme preference
  const theme = document.body.classList.contains("dark-theme") ? "dark" : "light";
  localStorage.setItem("theme", theme);
});

// Load theme on page load
window.addEventListener("load", () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
  } else {
    document.body.classList.add("light-theme");
  }
});




