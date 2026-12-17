const home =document.querySelector('#home');

const card1 =document.querySelector('#card1');
const heading =document.querySelector('#heading');
const bio =document.querySelector('#bio');
const photo =document.querySelector('#photo');

heading.textContent = "Collins Agyemang";
photo.setAttribute("alt","portrait of Collins Agyemang");
card1.style.maxWidth = "280px";
card1.classList.add("featured"); 
bio.innerHTML = "Head Pastor at Amazing Grace Church";

const gatherings=["Sunday Service", "Wednesday Bible Study", "Friday Prayer Meeting"];
const list = document.querySelector('#gatherings');

gatherings.forEach((gathering)=>{
    const li = document.createElement("li")
    li.textContent = gathering;
    list.append(li);
})
