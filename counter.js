const subtractBtn = document.getElementById('subtractbtn');
const resetBtn = document.getElementById('resetbtn');
const addBtn = document.getElementById('addbtn');
const countLabel = document.getElementById('count-label');
let count = 0;

addBtn.onclick = function(){
    count++;
    countLabel.textContent = count;
}
subtractBtn.onclick = function(){
//   count = Math.max(0, count - 1);
if (count > 0)
    count--;

    countLabel.textContent = count;
}
resetBtn.onclick = function(){
    count = 0;
    countLabel.textContent = count;
}


let darkmode = localStorage.getItem('darkmode')
const themeSwitch = document.getElementById('theme-switch')

const enableDarkmode = () => {
    document.body.classList.add('darkmode')
    localStorage.setItem('darkmode', 'active')
}
const disableDarkmode = () => {
    document.body.classList.remove('darkmode')
    localStorage.setItem('darkmode', null)
}

if(darkmode === "active") enableDarkmode()

themeSwitch.addEventListener("click", () => {
    darkmode = localStorage.getItem('darkmode')
    darkmode !== "active" ? enableDarkmode() : disableDarkmode()
})