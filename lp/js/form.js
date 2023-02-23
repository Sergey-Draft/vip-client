let open_modal = document.querySelectorAll('.open_modal');
let close_modal = document.getElementById('close_modal');
let modal = document.getElementById('modal');
let body = document.getElementsByTagName('body')[0];
let feedbackForm = document.getElementById("form");

console.log("hello")

for (let i = 0; i < open_modal.length; i++) {
    open_modal[i].onclick = function() { 
        modal.classList.add('modal_vis'); 
        modal.classList.remove('bounceOutDown'); 
        body.classList.add('body_block'); 
        console.log('sdsds')
    };
}
close_modal.onclick = function() { 
    modal.classList.add('bounceOutDown'); 
    window.setTimeout(function() { 
        modal.classList.remove('modal_vis'); 
        body.classList.remove('body_block'); 
    }, 500);
};





feedbackForm.addEventListener("submit", (e) => {
    // e.preventDefault();
  
    console.log('submit')
    const unixTime = Math.floor(Date.now() / 1000);
    feedbackForm.append('<input type="hidden" name="tick" value="'+unixTime+'" />')
  });