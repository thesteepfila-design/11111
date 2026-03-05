
const tg = window.Telegram.WebApp;
tg.ready();
tg.expand();

let user = tg.initDataUnsafe?.user;

if(!user){
    user = {
        id: "demo",
        first_name: "Demo User",
        username: "demo"
    }
}

document.getElementById("username").innerText = user.first_name;
document.getElementById("userhandle").innerText = "@" + (user.username || "user");

const balanceKey = "balance_" + user.id;

function getBalance(){
    return Number(localStorage.getItem(balanceKey) || 30);
}

function setBalance(v){
    localStorage.setItem(balanceKey,v);
}

function render(){
    document.getElementById("balance").innerText = getBalance();
}

render();

document.getElementById("add10").onclick = () => {
    setBalance(getBalance()+10);
    render();
};

const ref = "https://t.me/YOUR_BOT?start=" + user.id;
document.getElementById("reflink").value = ref;

document.getElementById("copy").onclick = () => {
    navigator.clipboard.writeText(ref);
};
