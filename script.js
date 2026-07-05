const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseover", () => {

const x = Math.random() * (window.innerWidth - 150);

const y = Math.random() * (window.innerHeight - 80);

noBtn.style.position = "fixed";

noBtn.style.left = x + "px";

noBtn.style.top = y + "px";

});

document.getElementById("yesBtn").addEventListener("click", () => {

document.getElementById("page1").style.display = "none";

document.getElementById("page2").style.display = "block";

});
document.getElementById("video").addEventListener("click", () => {

document.getElementById("page2").style.display = "none";

document.getElementById("page3").style.display = "block";

});
document.getElementById("hugBtn").addEventListener("click", () => {

document.getElementById("page3").style.display="none";

document.getElementById("page4").style.display="block";

for(let i=0;i<80;i++){

let heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*window.innerWidth+"px";

heart.style.top=window.innerHeight+"px";

heart.style.fontSize=(20+Math.random()*35)+"px";

document.body.appendChild(heart);

setTimeout(()=>{

heart.remove();

},2500);

}

});