function navbarOnScroll() {
  // When the user scrolls down 20px from the top of the document, slide down the navbar
  window.onscroll = function() {
    scrollFunction()
  };
  
  function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
      document.getElementById("navbar").style.top = "0";
    } else {
      document.getElementById("navbar").style.top = "-50px";
    }
  }
}

// Scroll to the top
function scrollToTheTop() {
  $("html, body").animate({scrollTop: 0}, 500);
  return false;
};



/* INIT */
function init () {
  navbarOnScroll();
  $(".scroll-top-btn ul").click(scrollToTheTop);
};

$(document).ready(init);