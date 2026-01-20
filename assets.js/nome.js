const saveFunction = function () {
  const inputBox = document.getElementById("input-box").value;
  localStorage.setItem("user", inputBox);
};

const deleteFunction = function () {
  const inputBox = document.getElementById("input-box");
  inputBox.value = "";
  localStorage.removeItem("user");
};

const buttonSave = document.getElementById("save");
buttonSave.addEventListener("click", saveFunction);

const buttonDelete = document.getElementById("delete");
buttonDelete.addEventListener("click", deleteFunction);

const counter = document.getElementById("counter");

let count = sessionStorage.getItem("counterValue");

count = count !== null ? Number(count) : 0;

counter.textContent = count;

setInterval(() => {
  count++;
  counter.textContent = count;

  sessionStorage.setItem("counterValue", count);
}, 1000);
