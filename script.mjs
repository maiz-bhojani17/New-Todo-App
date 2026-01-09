// ===== Background Images (bahar) =====
let images = [
  "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
//   "https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
//   "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
  "https://images.unsplash.com/photo-1526772662000-3f88f10405ff",
  "https://images.unsplash.com/photo-1470770841072-f978cf4d019e",
  "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
//   "https://images.unsplash.com/photo-1491553895911-0055eca6402d",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
];

let index = 0;

function changeBackground(){
  document.body.style.backgroundImage = `url(${images[index]})`;
  index = (index + 1) % images.length;
}

changeBackground();
setInterval(changeBackground, 5000); // 5 sec


// ===== Todo App =====
function add_todo(){
  var input = document.getElementById("todoInput");

  if(input.value === ""){
    alert("Enter task");
    return;
  }

document.getElementById("result").insertAdjacentHTML(
  "afterbegin",
  `<li>
      <span>${input.value}</span>
      <div class="action">
        <button class='ed' onclick="edit(this)">Edit</button>
        <button class='de' onclick="del(this)">Delete</button>
      </div>
  </li>`
);


  input.value = "";
}

function del(btn){
  btn.parentNode.parentNode.remove();
}

function edit(btn){
  var text = btn.parentNode.parentNode.children[0];
  var newText = prompt("Edit task", text.innerText);

  if(newText !== "" && newText !== null){
    text.innerText = newText;
  }
}
