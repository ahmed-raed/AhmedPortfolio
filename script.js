$(document).ready(function() {
    // Cache selectors to improve performance during scroll events
    var $navbar = $('.navbar');
    var $scrollUpBtn = $('.scroll-up-btn');

    $(window).scroll(function() {
        if (this.scrollY > 20){
            $navbar.addClass("sticky");
        }
        else {
            $navbar.removeClass("sticky");
        }

        if (this.scrollY > 500){
            $scrollUpBtn.addClass("show");
        }
        else {
            $scrollUpBtn.removeClass("show");
        }

    });

    $scrollUpBtn.click(function(){
        $('html').animate({scrollTop:0})

    })

        $('.menu-btn').click(function(){
            $('.navbar .menu').toggleClass("active");
            $('.menu-btn i').toggleClass("active");
        });

        var typed=new Typed (".typing", {
            strings: ["Developer", "Programmer", "Designer"],
            typeSpeed: 100,
            backSpeed: 60,
            loop: true
        });

        var typed=new Typed (".typing-2", {
            strings: ["Developer", "Programmer", "Designer"],
            typeSpeed: 100,
            backSpeed: 60,
            loop: true
        });

        $('.skill-per').each(function(){
            $(this).animate({
                width: $(this).attr('data-per')
            })
        });

});
