const tg = window.Telegram?.WebApp;

if (tg) {
    tg.ready();
    tg.expand();
}

// получаем пользователя
let user = tg?.initDataUnsafe?.user;

if (!user) {
    user = {
        id: "demo",
        first_name: "Demo User",
        username: "demo"
    };
}

// имя
const usernameEl = document.getElementById("username");
if (usernameEl) {
    usernameEl.innerText = user.first_name;
}

// username
const handleEl = document.getElementById("userhandle");
if (handleEl) {
    handleEl.innerText = "@" + (user.username || "user");
}

// баланс
const balanceKey = "balance_" + user.id;

function getBalance() {
    return Number(localStorage.getItem(balanceKey) || 30);
}

function setBalance(v) {
    localStorage.setItem(balanceKey, v);
}

function render() {
    const balanceEl = document.getElementById("balance");
    if (balanceEl) {
        balanceEl.innerText = getBalance();
    }
}

render();

// кнопка пополнения
const addBtn = document.getElementById("add10");

if (addBtn) {
    addBtn.onclick = () => {
        setBalance(getBalance() + 10);
        render();
    };
}

// реферальная ссылка
const ref = "https://t.me/YOUR_BOT?start=" + user.id;

const refInput = document.getElementById("reflink");
if (refInput) {
    refInput.value = ref;
}

// копировать ссылку
const copyBtn = document.getElementById("copy");

if (copyBtn) {
    copyBtn.onclick = () => {
        navigator.clipboard.writeText(ref);
        alert("Ссылка скопирована");
    };
}
