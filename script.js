function showLetter(){
  document.getElementById("letter").classList.remove("hidden");
}

function nextScene(){
  document.getElementById("clouds").classList.remove("hidden");

  setTimeout(()=>{
    document.getElementById("scene1").classList.add("hidden");
    document.getElementById("scene2").classList.remove("hidden");
    document.getElementById("clouds").classList.add("hidden");
  },1000);
}

function lastScene(){
  document.getElementById("scene2").classList.add("hidden");
  document.getElementById("scene3").classList.remove("hidden");
}
