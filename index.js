const selectedTimeframe=document.querySelectorAll("nav ul li");
const cardsSection=document.querySelector(".cards-section");
let appData;

    selectedTimeframe.forEach((li) => {
  li.addEventListener("click", () => {
    if (!appData) return;
    selectedTimeframe.forEach((item) => {
      item.setAttribute("aria-selected", "false");
      item.classList.remove("text-white");
    });
    li.setAttribute("aria-selected", "true");
    li.classList.add("text-white");
    updateTimeframe(appData);
  });
});
const bgClasses = {
  Work: "bg-work",
  Play: "bg-play",
  Study: "bg-study",
  Exercise: "bg-exercise",
  Social: "bg-social",
  "Self Care": "bg-self-care"
};

function updateTimeframe(data){
   let html="";
    const optionSelected=document.querySelectorAll("nav ul li[aria-selected='true']");

    if(optionSelected[0].dataset.timeframe==="day"){
        data.forEach(
            ({title,timeframes:{daily:{current,previous}}})=>{
            html+=`
            <div class="${bgClasses[title]} rounded-xl">
        <div class="h-[3rem]  
        bg-no-repeat bg-right" style="background-image: url('./images/icon-${title.split(" ").join("-")
          .toLowerCase()}.svg')"></div>
        <div class="flex flex-col gap-3 bg-navy-900 rounded-xl p-6 gap-4
        hover:cursor-pointer hover:bg-purple-600">
          <div class="flex items-center justify-between">
            <h2 class="text-lg text-white title-text">${title}</h2>
            <img src="./images/icon-ellipsis.svg" alt="Ellipsis icon" 
            class="hover:cursor-pointer hover:brightness-150">
          </div>
          <div class="flex items-center justify-between md:flex-col md:items-start md:gap-2">
            <p class="font-bold text-2xl text-white md:text-xl">${current}hrs</p>
            <p >Last ${optionSelected[0].dataset.timeframe}-${previous}hrs</p>
          </div>
        </div>
      </div>`
        })
        
    }else if(optionSelected[0].dataset.timeframe==="week"){
        data.forEach(
            ({title,timeframes:{weekly:{current,previous}}})=>{
            html+=`
            <div class="${bgClasses[title]} rounded-xl">
        <div class="h-[3rem] 
        bg-no-repeat bg-right" style="background-image: url('./images/icon-${title.split(" ").join("-")
          .toLowerCase()}.svg')"></div>
        <div class="flex flex-col gap-3 bg-navy-900 rounded-xl p-6 gap-4
        hover:cursor-pointer hover:bg-purple-600">
          <div class="flex items-center justify-between">
            <h2 class="text-lg text-white title-text">${title}</h2>
            <img src="./images/icon-ellipsis.svg" alt="Ellipsis icon" 
            class="hover:cursor-pointer hover:brightness-150">
          </div>
          <div class="flex items-center justify-between md:flex-col md:items-start md:gap-2">
            <p class="font-bold text-2xl text-white md:text-xl">${current}hrs</p>
            <p >Last ${optionSelected[0].dataset.timeframe}-${previous}hrs</p>
          </div>
        </div>
      </div>` })
    }else if(optionSelected[0].dataset.timeframe==="month"){
        data.forEach(
            ({title,timeframes:{monthly:{current,previous}}})=>{
            html+=`
            <div class="${bgClasses[title]} rounded-xl">
        <div class="h-[3rem]  
        bg-no-repeat bg-right" style="background-image: url('./images/icon-${title.split(" ").join("-")
          .toLowerCase()}.svg')"></div>
        <div class="flex flex-col gap-3 bg-navy-900 rounded-xl p-6 gap-4
        hover:cursor-pointer hover:bg-purple-600">
          <div class="flex items-center justify-between">
            <h2 class="text-lg text-white title-text">${title}</h2>
            <img src="./images/icon-ellipsis.svg" alt="Ellipsis icon" 
            class="hover:cursor-pointer hover:brightness-150">
          </div>
          <div class="flex items-center justify-between md:flex-col md:items-start md:gap-2">
            <p class="font-bold text-2xl text-white md:text-xl">${current}hrs</p>
            <p >Last ${optionSelected[0].dataset.timeframe}-${previous}hrs</p>
          </div>
        </div>
      </div>` })
    }
    cardsSection.innerHTML=html;
}


async function fetchData(){
    try{
        const response=await fetch("./data.json");
        appData=await response.json();
        updateTimeframe(appData);
    } catch (error) {
        console.error("Error fetching data:", error);
    }
}
fetchData();