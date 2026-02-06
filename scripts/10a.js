let g = document.querySelector('.gaming-button');
let k = document.querySelector('.kaizen-button');
let j= document.querySelector('.jin-button');

function gaming(b, b1, b2){

  if(b.classList.contains('is-toggeled')){
    b.classList.remove('is-toggeled');
  }
  else if(!(b1.classList.contains('is-toggeled')) && !(b2.classList.contains('is-toggeled'))){
  b.classList.add('is-toggeled');
  }

}
