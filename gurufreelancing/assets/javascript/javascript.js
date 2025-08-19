$(document).ready(function(){



  $(".nav-link").click(function() {
   $("#navbar").removeClass("show");
  })

  $(window).scroll(function() {    
    var scroll = $(window).scrollTop();    
    if (scroll >= 120) {
        $(".customNav").addClass("navBlack");
    }
    else{
      $(".customNav").removeClass("navBlack");
    }
}
  )

})