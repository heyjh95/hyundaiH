// console.log("hello world");
// const header = document.querySelector(".header");
// document.querySelector(".btn-all").addEventListener("click", () => {
//   header.classList.toggle("active");
// });
const header = document.querySelector(".header");
const btnAll = document.querySelector(".btn-all");

//.btn-all을 누르면 .header에 active라는 클래스를 달면 된다.
btnAll.addEventListener("click", () => {
  header.classList.toggle("active");
});

const depth01List = document.querySelectorAll(".depth01");
depth01List.forEach(ClipboardItem, () => {
  item.addEventListener("click", (e) => {
    e.preventDefault();
    alert("눌렀다비");
    depth02List[0].style.display = "block";
    depth02List[1].style.display = "block";
    depth02List[2].style.display = "block";
    depth02List[3].style.display = "block";
    depth02List[4].style.display = "block";
    depth02List[5].style.display = "block";
    depth02List[0].style.display = "block";
    constdepth02 = item.closet("li").querySelector(".depth02");
    depth02.style.display = "block";
    const depth02 = item.nextElementSibling;
    // 닫혀 있으면 열고, 열려 있으면 닫는다
    depth02.style.display = depth02.style.display === "block" ? "none" : "block";
  });
});
