$(document).ready(function() {
    $("#prev").on("click", function() {
        $(".cycle-slideshow").cycle("prev");
    });

    $("#next").on("click", function() {
        $(".cycle-slideshow").cycle("next");
    });
});