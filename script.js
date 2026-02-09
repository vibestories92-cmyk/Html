let currentPage = 1; 
const totalPages = 3;

function nextPage(){
  if(currentPage < totalPages){
    document.getElementById('page' + currentPage).classList.remove('active');
    currentPage++;
    document.getElementById('page' + currentPage).classList.add('active');

    if(currentPage === 3){
      startHearts();
    }
  }
}

function startHearts(){
  const container = document.querySelector('.hearts-container');
  setInterval(() => {
    const heart = document.createElement('div');
    heart.className='heart';
    const hearts = ['❤️','💖','💗','💞'];
    heart.innerHTML=hearts[Math.floor(Math.random()*hearts.length)];

    heart.style.left=Math.random()*100+'vw';
    heart.style.fontSize=(Math.random()*25+18)+'px';
    heart.style.animationDuration=(Math.random()*3+5)+'s';

    container.appendChild(heart);
    setTimeout(()=>heart.remove(),8000);
  },200);
}
