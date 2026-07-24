const cardsArray = [
  {
    name: "iceCream",
    source: "images/ice-cream.jpg"
  },
  {
    name: "burger",
    source: "images/burger.jpg"
  },
  {
    name: "cone",
    source: "images/cone.jpg"
  },
  {
    name: "pizza",
    source: "images/pizza.jpg"
  },
  {
    name:"biryani",
    source:"images/biryani.jpg"
  },
  {
    name:"noodles",
    source:"images/noodles.jpg"
  },
  {
    name:"soda",
    source:"images/soda.jpg"
  },
  {
    name:"hitman",
    source:"images/hitman.jpg"
  },
  {
    name:"steaks",
    source:"images/steaks.jpg"
  },
  {
    name:"doc",
    source:"images/doc.jpg"
  },

  // second iteration
  {
    name:"doc",
    source:"images/doc.jpg"
  },
  {
    name: "iceCream",
    source: "images/ice-cream.jpg"
  },
  {
    name: "burger",
    source: "images/burger.jpg"
  },
  {
    name: "cone",
    source: "images/cone.jpg"
  },
  {
    name: "pizza",
    source: "images/pizza.jpg"
  },
  {
    name:"biryani",
    source:"images/biryani.jpg"
  },
  {
    name:"noodles",
    source:"images/noodles.jpg"
  },
  {
    name:"soda",
    source:"images/soda.jpg"
  },
  {
    name:"hitman",
    source:"images/hitman.jpg"
  },
  {
    name:"steaks",
    source:"images/steaks.jpg"
  }

]

const cardImages = [
  'images/tile.jpg', 'images/burger.jpg', 'images/soda.jpg', 'images/biryani.jpg',
  'images/pizza.jpg', 'images/noodles.jpg', 'images/ice-cream.jpg', 'images/cone.jpg', 
  'images/steaks.jpg', 'images/doc.jpg', 'images/hitman.jpg'
];

function preloadImages(sources) {
  sources.forEach((src) => {
    const img = new Image();
    img.src = src;
  });
}
preloadImages(cardImages);
const gridDisplay = document.querySelector("#grid");

//shuffling 
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {

    let j = Math.floor(Math.random() * (i + 1))

    //replace
    let temp = array[i];
    array[i] = array[j];
    array[j] = temp;
  }

}
//cardSearcch
function cardSearch(firstCard, secondCard) {

  if (firstCard === null || secondCard === null)
    return false;
  if (firstCard === secondCard)
    return false;

  return (cardsArray[firstCard].name === cardsArray[secondCard].name)


}


(shuffle(cardsArray))

//for Showing on the screen
function drawingTiles(){
for (let i = 0; i < cardsArray.length; i++) {
  let image = document.createElement("img");
  image.src = "images/tile.jpg";
  image.setAttribute("data-id", i);

  

  gridDisplay.append(image);

}
}

function resetTurn() {
    firstCard = null;
    secondCard = null;
    firstImgRef = null;
    secondImgRef = null;
}

drawingTiles();

let firstCard = null;
let secondCard = null;
let firstImgRef;
let secondImgRef;
let canClick = true;
const scoreCounter=document.querySelector("#score");
const statusCounter=document.querySelector("#status");
const movesCounter=document.querySelector("#move");
const resetBtn=document.querySelector("#restart");
let moves=0;
let score=0;
let winCheck=0;

//restarting
resetBtn.addEventListener("click",function(){
   moves=0;
 score=0;
 winCheck=0;
 resetTurn();
 (shuffle(cardsArray));

 let images=gridDisplay.querySelectorAll("img");
 for(let image of images){
  image.src="images/tile.jpg";
  image.classList.remove("matched");
 }
 movesCounter.textContent=`Moves: ${moves}`;
 scoreCounter.textContent=`Score: ${score}`;
 statusCounter.textContent=" Hunting For Cards 🔎 (◉ _ ◉) 🔎";
 statusCounter.classList.remove("win");
})
 
gridDisplay.addEventListener("click", function (e) {

  if (!canClick || e.target === firstImgRef || e.target.classList.contains("matched"))
    return;

  if (firstCard === null) //First click
  {
    firstCard = Number(e.target.getAttribute("data-id"));
    firstImgRef = e.target;
    firstImgRef.src = cardsArray[firstCard].source;
  }
  else
  //second click
  {
    secondCard = Number(e.target.getAttribute("data-id"));
    secondImgRef = e.target;
    secondImgRef.src = cardsArray[secondCard].source;
  }
 

  if (firstCard !== null && secondCard !== null) {
    canClick = false;

    if (cardSearch(firstCard, secondCard)) {
      firstImgRef.src = cardsArray[firstCard].source;
      secondImgRef.src = cardsArray[secondCard].source;
      canClick = true;
      firstImgRef.classList.add("matched");
      secondImgRef.classList.add("matched");

      winCheck++;
       moves++;
      movesCounter.textContent=`Moves: ${moves}`;
      score+=10;
      scoreCounter.textContent=`Score: ${score}`;
     resetTurn();
     

    }
    else {//mismathc
      setTimeout(() => {
        firstImgRef.src = "images/tile.jpg";
        secondImgRef.src = "images/tile.jpg";
        canClick = true;
         moves++;
   movesCounter.textContent=`Moves: ${moves}`;
   score-=2 ;
      scoreCounter.textContent=`Score: ${score}`;
        resetTurn();
      }, 1000)
    }
    
    
  }
  if(winCheck===cardsArray.length/2)
    { statusCounter.classList.add("win");
      statusCounter.textContent="🎉🥳🎉 YOU WON 🎉🥳🎉";
    }
})