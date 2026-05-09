function updateCount(btn) {
  const countEl = btn.querySelector(".count");
  let currCount = +countEl.textContent.split("/")[0];
  if (currCount === 10) return;//1
  currCount++;
  countEl.textContent = `${currCount}/10`;
}

const btns = document.querySelectorAll(".emoji-btn");//2
btns.forEach(btn => btn.addEventListener("click", () => updateCount(btn)));



/**
 long version of const currCount = +countEl.textContent.split("/")[0];
const count = countEl.textContent;
const split = count.split("/");
const currCount = parseInt(split[0]);
 */

/**
 long version of 1
 if (currCount !== 10) {
   currCount++;
   countEl.textContent = `${currCount}/10`; 
  } else {
    return currCount;
  } 
 */

/**
 DRY long version of the event listeners 2
const happyBtn = document.querySelector("#happy-btn");
const confusedBtn = document.querySelector("#confused-btn");
const sadBtn = document.querySelector("#sad-btn");
const lovingBtn = document.querySelector("#loving-btn");

happyBtn.addEventListener("click", () => updateCount(happyBtn));
confusedBtn.addEventListener("click", () => updateCount(confusedBtn));
sadBtn.addEventListener("click", () => updateCount(sadBtn));
lovingBtn.addEventListener("click", () => updateCount(lovingBtn));
 */