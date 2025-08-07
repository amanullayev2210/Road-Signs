const elBody = document.body
const elRenderList = document.querySelector(".js-list");
const elTemplate = document.querySelector(".js-template").content;
const elText = document.querySelector(".js-title");
const elCount = document.querySelector(".js-count");
const elImg = document.querySelector(".js-img");
const elWrapper = document.querySelector(".js-wrapper");
const elGameOver =  document.querySelector(".js-game-over");
const elPoint = document.querySelector(".js-point");
const elRestPoint = document.querySelector(".js-rest-point");
const elCheckTime = document.querySelector(".js-time");
const elBtn = document.querySelector(".js-btn");
const elWrapperBtn = document.querySelector(".js-game-over-btn");
const elGameOverRestPoint = document.querySelector(".js-game-over-rest_point");
const elGameOverPoint = document.querySelector(".js-game-over_point");
const elWinWrapper = document.querySelector(".js-win-wrapper");
const elYouWin = document.querySelector(".js-you-win");
const elYouWinRestPoint = document.querySelector(".js-you-win-rest_point");
const elYouwinPoint = document.querySelector(".js-you-win-point");
const elYouwinBtn = document.querySelector(".js-you-win-btn");


const GameOverImg = document.createElement("img");
const YouWinImg = document.createElement("img");
GameOverImg.src = "assets/images/Game-Over-text.png";
YouWinImg.src = "assets/images/youwinimg-removebg-preview.png";


let data = [...road_data].sort(() => Math.random() - 0.5).slice(0, 28);

let count = 10;
let point = 0;
let RestPoint = 0;
let time = 5 * 60;
let timerInterval;

function renderList(arr, node) {
  node.innerHTML = "";
  const docFrg = document.createDocumentFragment();
  arr.forEach((item) => {
    const templateClone = elTemplate.cloneNode(true);
    templateClone.querySelector(".js-img").src = item.img;
    templateClone.querySelector(".js-img").alt = item.title;
    templateClone.querySelector(".js-signs-item").dataset.title = item.title;
    templateClone.querySelector(".js-signs-item").dataset.code = item.id;

    docFrg.appendChild(templateClone);
  });
  node.appendChild(docFrg);
}

renderList(data, elRenderList)


elRenderList.addEventListener("click" , (evt) => {
  evt.preventDefault()
  let target = evt.target
  if (!(target.closest(".js-signs-item")?.dataset.title)) return;

  let bg_red = "#ff0000";
  let bg_green = "#00ff00";
  let bg_white = "#ffffff";


   try {
     if (target.closest(".js-signs-item").dataset.title === elText.textContent) {
      target.closest(".js-signs-item").classList.add("cake");
      target.closest(".js-inner_item").style.backgroundColor = bg_green;
      setTimeout(() => {
        target.closest(".js-inner_item").style.backgroundColor = bg_white;
        target.closest(".js-img").remove();
        getText(data);
      }, 2000);
      let dataTitle = target.closest(".js-signs-item").dataset.title;   
      data = data.filter(item => item.title !== dataTitle);   
      getSound(true);
      point++
      RestPoint++
      getRestPoint();
      getPoint();
      target.closest(".js-signs-item").dataset.title  = "";
     }
    else {
      target.closest(".js-signs-item").classList.add("shake");
      target.closest(".js-inner_item").style.backgroundColor = bg_red;
      getSound(false);
      count--
      RestPoint++
      getRestPoint();
      getCount();
      setTimeout(() => {
        target.closest(".js-inner_item").style.backgroundColor = bg_white;
      }, 1000);
    }
   } catch (error) {
    console.error(error);
   }
    
})

elBtn.addEventListener("click", () => {
  location.reload();
})

elYouwinBtn.addEventListener("click", () => {
  location.reload();
})

function getSound(proms) {
  let data;
  if (proms === true) {
    data = new Audio("/assets/audios/audios.mp3");
    data.play();
  } else if(proms === "GameOver") {
    data = new Audio("/assets/audios/errors.mp3");
    data.play();
  } else if(proms === "You win") {
    data = new Audio("/assets/audios/audio-win.mp3");
    data.play();
  } else {
    data = new Audio("/assets/audios/error-voice.mp3");
    data.play();
  }
}

function getCount() {
  if (count > 0) {
    elCount.innerText = count;
  } else {
    GameOver();
  }
}
getCount()
 

function getText(arr) {
  if (!arr || arr.length === 0) {
    console.log("you win");
    YouWin();
    return;
  }

  const item = arr[Math.floor(Math.random() * arr.length)];
  elText.textContent = item.title;
}

getText(data)

function getPoint(proms) {
  if (proms === true) {
    elGameOverPoint.textContent = point;
  } else if(proms === "You win") {
    elYouwinPoint.textContent = point;
  } else {
    elPoint.textContent = point;
  }
}

getPoint()

function getRestPoint(proms) {
  if (proms === true) {
    elGameOverRestPoint.textContent = RestPoint;
    } else if(proms === "You win") {
      elYouWinRestPoint.textContent = RestPoint;
    } else {
    elRestPoint.textContent = RestPoint;
    }
}

getRestPoint()

function GameOver() {
  clearInterval(timerInterval);
  elBody.style.backgroundImage = 'url("assets/images/Game-Over.png")';
  elWrapper.style.display = "none";
  elText.style.display = "none";
  elRenderList.style.display = "none";
  GameOverImg.className = "signs_game-over_img" ;
  elWrapperBtn.style.display = "block";
  elGameOver.style.display = "block";
  getPoint(true)
  getRestPoint(true)
  elGameOver.append(GameOverImg, elWrapperBtn);
  getSound("GameOver")
}

function YouWin() {
  clearInterval(timerInterval);
  elBody.style.backgroundImage = 'url("assets/images/youwin.png")';
  elWrapper.style.display = "none";
  elText.style.display = "none";
  elRenderList.style.display = "none";
  YouWinImg.className = "signs_you-win_img";
  elYouwinBtn.style.display = "block";
  elYouWin.style.display = "block";
  elYouwinBtn.style.display = "block";
  getPoint("You win")
  getRestPoint("You win")
  elYouWin.appendChild(YouWinImg)
  getSound("You win")
}

function getTime() {
  timerInterval = setInterval(() => {

    let minutes = Math.floor(time / 60);
    let seconds = time % 60;

    let formattedMinutes = minutes < 10 ? "0" + minutes : minutes;
    let formattedSeconds = seconds < 10 ? "0" + seconds : seconds;

    elCheckTime.textContent = `${formattedMinutes}:${formattedSeconds}`;

    if (time <= 0) {
      clearInterval(timerInterval);
      GameOver()
    }

    time--;
  }, 1000);
}


getTime();