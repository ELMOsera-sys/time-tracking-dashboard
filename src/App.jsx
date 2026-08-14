import { useState } from "react";
import { useEffect } from "react";
import Card from "./template/card";
function App() {

  const [optionSelected, setOptionSelected]=useState("weekly");

  const [appData, setAppData]=useState(null);

  useEffect( ()=>{
    async function fetchData(){
      try{
        const response=await fetch("data.json");
        const data=await response.json();
        setAppData(data);

      }catch(error){
        console.error("Error fetching data:", error);
      }
  }
  fetchData();
  },[]);


  const handleOptionClick=(option)=>{
    setOptionSelected(option);
  }
  
  return (
      <main className="flex flex-col gap-6 md:flex-row
       md:justify-center md:items-center p-10 ">
    <section className="bg-navy-900 rounded-xl h-[15rem] md:h-[35rem]
    flex flex-col items-center gap-6 md:w-[15rem]">
      <div className="bg-purple-600 rounded-xl w-full h-[70%] pl-6
      flex items-center gap-4 md:flex-col md:items-start md:justify-center
       md:gap-3
       ">

        <img src="assets/images/image-jeremy.png" 
        alt="Jeremy Robson's profile picture" 
        className="w-16 h-16 rounded-full border-3 border-white md:mb-5" />
        <div className="profile-info ">
          <p className="report-for">Report for</p>
          <h1 className="text-xl text-white md:text-[3rem]">Jeremy Robson</h1>
        </div>

      </div>
      <nav className="w-full flex justify-center items-center 
       md:px-6 md:justify-start" >
        <ul className="flex w-full justify-around text-navy-500 md:flex-col md:items-start md:gap-4">
          <li onClick={() => handleOptionClick("daily")}
          className={`hover:text-white cursor-pointer ${optionSelected==="daily"?"text-white":""}`} 
          ><a href="#"
            >Daily</a></li>
          <li onClick={() => handleOptionClick("weekly")}
          className={`hover:text-white cursor-pointer ${optionSelected==="weekly"?"text-white":""}`}
          ><a href="#"
            >Weekly</a></li>
          <li onClick={() => handleOptionClick("monthly")}
          className={`hover:text-white cursor-pointer ${optionSelected==="monthly"?"text-white":""}`} 
          ><a href="#"
            >Monthly</a></li>
        </ul>
      </nav>
    </section>
    <section className="cards-section flex flex-col gap-6
     md:grid md:grid-cols-3 md:grid-auto-flow-row md:gap-6 md:w-[70%]
     md:h-[35rem]">

      {appData && appData.map(({title,timeframes})=>{
        const {current, previous}=timeframes[optionSelected];
        return <Card 
        key={title} 
        title={title} 
        current={current} 
        previous={previous} 
        optionSelected={optionSelected}/>
      })}
    </section>
  </main>
   )
}

export default App
