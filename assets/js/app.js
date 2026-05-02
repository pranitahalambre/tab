const cl = console.log;

const tabform = [...document.querySelectorAll('.tabform li')];

function onTabHandler(e){
    const targetId = e.target.dataset.id;

    document.querySelector('.tabform li.active').classList.remove('active');
    e.target.classList.add('active');

    let visibleDiv = document.querySelector('.tab-content.active');
    visibleDiv.classList.remove('active');

    let selectedDiv = document.getElementById(targetId);
    selectedDiv.classList.add('active');
}

tabform.forEach(li =>{
    li.addEventListener('click', onTabHandler);
});