const burgerIcon = document.getElementById('burger');
const navbarMenu = document.getElementById('nav-links');

burgerIcon.addEventListener('click', () => {
    navbarMenu.classList.toggle('is-active');
    burgerIcon.classList.toggle('is-active');
})

const tabs = document.querySelectorAll('.tabs li');
const contents = document.querySelectorAll('#tab-contents div');

tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
        tabs.forEach(item => item.classList.remove('is-active'));
        tab.classList.add('is-active');
        const target = tab.dataset.target;
        contents.forEach(content => {
            if(content.getAttribute('id') == target) {
                content.classList.remove('is-hidden');
            } else {
                content.classList.add('is-hidden');
            }
        })
    })
})

const msg1Close = document.getElementById('msg-1-close');
const msg1 = document.getElementById('msg-1');
const columnInfo = document.getElementById('column-info');

msg1Close.addEventListener('click', () => {
    msg1.classList.add('is-hidden');
    columnInfo.classList.remove('is-7-tablet');
})

const joinBtn = document.getElementById("join-now");
const modal = document.getElementById("modal");
const modalBg = document.getElementById("modal-background");

joinBtn.addEventListener("click", () => {
    modal.classList.add("is-active");
})

modalBg.addEventListener("click", () => {
    modal.classList.remove("is-active");
})