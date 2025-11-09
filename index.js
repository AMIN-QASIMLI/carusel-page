const img = document.getElementById("img");
const prevButton = document.getElementById("prevButton");
const nextButton = document.getElementById("nextButton");
const addButton = document.getElementById("addButton");
const deleteButton = document.getElementById("deleteButton");
const input = document.getElementById("input");
let imgArr = [];
let lastImgId = 0;

const whenPageOpened = () => {
  imgArr.push(window.localStorage.getItem("imgArr"));
  lastImgId = window.localStorage.getItem("lastIndex");
  img.src = imgArr[lastImgId]
  img.setAttribute("alt", imgArr[lastImgId]);
};-qa

const handleAddButtonClick = () => {
  imgArr.push(input.value);
  if (imgArr.length === 1) {
    img.setAttribute("src", imgArr[0]);
    img.setAttribute("alt", imgArr[0]);
  } else {
    img.setAttribute("src", input.value);
    img.setAttribute("alt", input.value);
  }
  input.value = "";
  window.localStorage.setItem("imgArr", imgArr);
  window.localStorage.setItem("lastIndex", lastImgId);
};

const handlePrevButtonClick = () => {
  if (lastImgId !== 0) lastImgId--;
  else lastImgId = imgArr.length - 1;
  img.src = imgArr[lastImgId];
  img.setAttribute("alt", imgArr[lastImgId]);
  window.localStorage.setItem("lastIndex", lastImgId);
};

const handleNextButtonClick = () => {
  if (lastImgId < imgArr.length - 1) lastImgId++;
  else lastImgId = 0;
  img.src = imgArr[lastImgId];
  img.setAttribute("alt", imgArr[lastImgId]);
  window.localStorage.setItem("lastIndex", lastImgId);
};

const handleDeleteButtonClick = () => {
  imgArr = imgArr.splice(lastImgId, lastImgId);
  img.src = imgArr[0];
  img.setAttribute("alt", "");
  window.localStorage.setItem("imgArr", imgArr);
  window.localStorage.setItem("lastIndex", lastImgId);
};

addButton.addEventListener("click", handleAddButtonClick);
prevButton.addEventListener("click", handlePrevButtonClick);
nextButton.addEventListener("click", handleNextButtonClick);
deleteButton.addEventListener("click", handleDeleteButtonClick);

whenPageOpened();
