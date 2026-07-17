// element from html
const input = document.getElementById("todo");
const btn = document.getElementById("add");
const list = document.getElementById("task-list");
// whole button
btn.addEventListener("click", function () {
  const output = input.value.trim();
  const div = document.createElement("div");
  const checkbox = document.createElement("input");
  const li = document.createElement("li");
  li.ariaPlaceholder = "add more";
  var del = document.createElement("button");

  checkbox.type = "checkbox";
  del.textContent = "do it this";

  //statement for filtering only space value and character
  if (output == "") {
  } else {
    li.textContent = output;
    li.appendChild(div);
    div.appendChild(checkbox);
    div.appendChild(del);
    list.appendChild(li);
    Object.assign(li.style, {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    });
    input.value = "";
    //checking the box
    checkbox.addEventListener("change", function () {
      if (checkbox.checked) {
        li.style.textDecoration = "line-through";
        del.textContent = "delete";
        del.style.color = "white";
        del.style.backgroundColor = "red";
        del.addEventListener("click", function () {
          const delitem = del.closest("li");
          delitem.remove();
        });
      } else {
        li.style.textDecoration = "none";
      }
    });
  }
});
