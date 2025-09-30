// Your code here.
const container = document.getElementById("container");
const items = document.querySelectorAll(".item");

let selected = null;
let offsetX = 0, offsetY = 0;

// Place items initially in grid
let x = 10, y = 10;
items.forEach((item, i) => {
  item.style.left = x + "px";
  item.style.top = y + "px";
  x += 120;
  if ((i + 1) % 8 === 0) {  // 8 per row
    x = 10;
    y += 120;
  }

  item.addEventListener("mousedown", (e) => {
    selected = item;
    offsetX = e.clientX - item.offsetLeft;
    offsetY = e.clientY - item.offsetTop;
    item.style.cursor = "grabbing";
  });
});

document.addEventListener("mousemove", (e) => {
  if (!selected) return;

  // Calculate new position
  let newX = e.clientX - offsetX;
  let newY = e.clientY - offsetY;

  // Boundaries
  const rect = container.getBoundingClientRect();
  const maxX = rect.width - selected.offsetWidth;
  const maxY = rect.height - selected.offsetHeight;

  if (newX < 0) newX = 0;
  if (newY < 0) newY = 0;
  if (newX > maxX) newX = maxX;
  if (newY > maxY) newY = maxY;

  selected.style.left = newX + "px";
  selected.style.top = newY + "px";
});

document.addEventListener("mouseup", () => {
  if (selected) {
    selected.style.cursor = "grab";
    selected = null;
  }
});
