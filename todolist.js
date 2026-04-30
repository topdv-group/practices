
const input = document.querySelector("input");
const list = document.querySelector(".list-items");
const button = document.querySelector("button");

let savedTasks = loadFromStorage();

savedTasks.forEach(element => {
    
});


input.addEventListener("keydown",(e)=>{

    if(e.key==="Enter"){
        button.click();
    }

});


button.addEventListener("click", () => {
    if (input.value === "") return;

    const li = document.createElement("li");

    const text = document.createElement("span");
    text.textContent = input.value;

    const delbutton = document.createElement("button");
    delbutton.textContent = "×";

    delbutton.addEventListener("click",()=>{
        li.remove(li);
    });
    
    li.appendChild(text);
    li.appendChild(delbutton);

    list.appendChild(li);

    input.value = "";
});

// to pull from storage
function loadFromStorage(){
    const data = localStorage.getItem("tasks");
    data = [{
        
    }];
    if(!data) return [];

    return JSON.parse(data);
    
}