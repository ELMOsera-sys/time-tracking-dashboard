
function Card({ title, current, previous, optionSelected }) {

  const bgClasses = {
  Work: "bg-work",
  Play: "bg-play",
  Study: "bg-study",
  Exercise: "bg-exercise",
  Social: "bg-social",
  "Self Care": "bg-self-care"
};
const cardImg = {
  Work: "assets/images/icon-work.svg",
  Play: "assets/images/icon-play.svg",
  Study: "assets/images/icon-study.svg",
  Exercise: "assets/images/icon-exercise.svg",
  Social: "assets/images/icon-social.svg",
  "Self Care": "assets/images/icon-self-care.svg"
}
function getOptionText(optionSelected) {
  switch (optionSelected) {
    case "daily":
      return "Yesterday";
    case "weekly":
      return "Last Week";
    case "monthly":
      return "Last Month";
    default:
      return "";
  }
}

  return (
    <div className={bgClasses[title] + " rounded-xl overflow-hidden"} id={title}>
      <div
        className="h-[3rem] bg-no-repeat bg-right"
  style={{ backgroundImage: `url('${cardImg[title]}')` }}
      ></div>
      <div className="flex flex-col gap-3
       bg-navy-900 rounded-xl p-6 gap-4 md:h-[100%]
       hover:cursor-pointer hover:bg-purple-600">
        <div className="flex items-center justify-between ">
          <h2 className="text-lg text-white title-text">{title}</h2>
          <img
            src="assets/images/icon-ellipsis.svg"
            alt="Ellipsis icon"
            className="hover:cursor-pointer hover:brightness-150"
          />
        </div>
        <div className="flex items-center justify-between md:flex-col md:items-start md:gap-2">
          <p className="font-bold text-2xl text-white md:text-[3rem]">{current}hrs</p>
          <p>{getOptionText(optionSelected)} - {previous}hrs</p>
        </div>
      </div>
    </div>
  );
}

export default Card;