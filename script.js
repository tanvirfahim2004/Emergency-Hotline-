
let historydata=[];

// reusable function
function getinnertext(id){
const heart =document.getElementById(id);
const heartText = heart.innerText;
const heartNo =parseInt(heartText);
return heartNo;
}

function setinnertext(heartvalue){
const heartindigit= document.getElementById("heart-counter");
heartindigit.innerText =heartvalue ;
}

function setcoin(newcoin){
    const coinNO = document.getElementById("coin-counter");
    coinNO.innerText = newcoin;
}
function setcopy(copyvalue){
    const copyid = document.getElementById("copy-counter");
    copyid.innerText =copyvalue;
}



// heart functionality
let hearts = document.getElementsByClassName("heart-btn");
for(heart of hearts){
    heart.addEventListener('click',function(e){
        e.preventDefault();
        const heart = getinnertext("heart-counter");
const heartvalue = heart+1;
setinnertext(heartvalue);
    })
}


// call-btn1 functionality
document.getElementById("call-btn1").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`National Emergency Number : 999`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "National Emergency Number",
        callno: "999",
        time: new Date().toLocaleTimeString()
    });

    renderHistory(); // ✅ THIS is rendering
});


// call-btn2 functionality
document.getElementById("call-btn2").addEventListener("click", function (e) {
    e.preventDefault();

    alert(`Police Helpline Number : 999`);

    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Police Helpline Number",
        callno: "999",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn3 functionality
document.getElementById("call-btn3").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Fire Service Number : 999`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Fire Service Number",
        callno: "999",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn5 functionality
document.getElementById("call-btn5").addEventListener("click", function (e) {
    e.preventDefault();
     alert(`Ambulance Service : 1994-999999`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Ambulance Service",
        callno: "1994-999999",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn6 functionality
document.getElementById("call-btn6").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Women & child Helpline : 109`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Women & child Helpline",
        callno: "109",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn7 functionality
document.getElementById("call-btn7").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Anti corruption Helpline : 106`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Anti corruption Helpline",
        callno: "106",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn8 functionality
document.getElementById("call-btn8").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Electricity Helpline : 16216`);
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Electricity Helpline",
        callno: "16216",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn9 functionality
document.getElementById("call-btn9").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Brac Helpline : 16445`)
    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Brac Helpline",
        callno: "16445",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// call-btn10 functionality
document.getElementById("call-btn10").addEventListener("click", function (e) {
    e.preventDefault();
    alert(`Bangladesh Railway Helpline : 163`);

    const coin = getinnertext("coin-counter");
    const newcoin = coin - 20;

    if (newcoin < 0) {
        alert("insufficient coin");
        return;
    }

    setcoin(newcoin);

    historydata.push({
        name: "Bangladesh Railway Helpline",
        callno: "163",
        time: new Date().toLocaleTimeString()
    });

    renderHistory();
});

// push data to container
function renderHistory() {
    const cardContainer = document.getElementById("card-container");
    cardContainer.innerHTML = "";

    for (const data of historydata) {
        const div = document.createElement("div");
        div.innerHTML = `
            <div class="bg-[#fafafa] h-[83px] w-[352px] flex justify-between items-center rounded-lg px-4 mb-1">
                <div>
                    <h1 class="font-semibold text-xl">${data.name}</h1>
                    <p class="text-[#5c5c5c]">${data.callno}</p>
                </div>
                <p>${data.time}</p>
            </div>
        `;
        cardContainer.appendChild(div);
    }
}

//clear-btn functionality
document.getElementById("clear-btn").addEventListener('click',function(){
    const boss=  document.getElementById("card-container");
    boss.innerText = " ";
})

//copy hotline-no functionality
function copyHotline(button){
    const card = button.closest(".card");
    const hotline = card.querySelector(".hotline-no").innerText;
    navigator.clipboard.writeText(hotline);
    alert("Hotline number copied");
}

// copy-btn increment functionality
const copys=document.getElementsByClassName("copy-btn");
for(const copy of copys){
    copy.addEventListener('click',function(){
    const copyNo =getinnertext("copy-counter");
    const copyvalue = copyNo+1;;
    setcopy(copyvalue);
})}