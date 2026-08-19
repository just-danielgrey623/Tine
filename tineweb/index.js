let ans;
let scale = 1.0;
let scale2 = 1.0;
let pos = "right";
// $(document).ready(count);

$("#no").click(no);
$("#yes").click(yes);

function no(){
    let mov = Math.random();
    let flo = Math.floor(mov*80);
    console.log(mov);
    console.log(flo);
    ans = 'no';
    if(ans=='no'){
        $("#no").css('transform','scale('+scale2+')');
        $("#yes").css('transform','scale('+scale+')');
        $("#label").html("<strong>Are you sure?😔 if yes click no</strong>");
        if(pos == "right"){
            $("#no").css('top',flo+'px');
            pos = "top";
        }else if(pos == "top"){
            $("#no").css('left',flo+'px');
            pos = "bottom";
        }else if(pos == "bottom"){
            $("#no").css('right',flo+'px');
            pos = "left";
        }else if(pos == "left"){
            $("#no").css('top',flo+'px');
            pos = "right";
        }
    }
    scale += 0.5;
    console.log(scale2);
    scale2-=0.1;
}
function yes(){
    scale = 1.0;
    if(ans=='no'){
        $("#yes").css('transform','scale('+scale+')');
        $("#con").removeClass('noDisplay');
        $("#no").css('display','none');
        $("#yes").css('display','none');
        $("#label").text("oh my gosh!!🥺, Thank you Pom Pom❤️❤️.");
    }else{
        $("#no").css('display','none');
        $("#label").text("Oh wow🥹, that was fast, thank you baby😭❤️");
        $("#con").removeClass('noDisplay');
        $("#yes").css('display','none');
    }
}

function count(){
    i=1
    // for(i=1; i<10; i++){
    //     $(".words").append("<span>"+i+"<span>");
    //     setTimeout(letters, 500);
    // }
    while(i<10){
        // $(".words").append("<span>"+i+"<span>");
        // i++
        setTimeout(letters, 800);
        function letters(){
            $(".words").append("<span>"+i+"<span>");
        }
        i++;
    }
}
        const slides = document.querySelector(".slides");
        const images = document.querySelectorAll(".image");
        // const next = document.querySelectorAll(".continue");
        // const prev = document.querySelector("#prev");
        let width = 370;
        let currentIndex = 0;
        // next.addEventListener("click", nextf);

        // prev.addEventListener("click", prevf);
        $(".next").click(nextf);
        $(".prev").click(prevf);

        function nextf(){
            if(currentIndex < images.length -1){
                currentIndex++
                slides.style.setProperty("left","-"+width+"px");
                width+=370;
                console.log(width);
                console.log(currentIndex);
            }
        }
        function prevf(){
            width-=370;
            if(currentIndex > -1){
                currentIndex--
                slides.style.setProperty("left","-"+width+"px");
                console.log(width);
                console.log(currentIndex);
            }
        }
    $(".toggle_button").hover(()=>{
        if ($('.nav_men').hasClass('hide')) {
            $('.nav_men').removeClass("hide");
            $('.nav_men').addClass("show");
        }else{
            $('.nav_men').removeClass("show");
            $('.nav_men').addClass("hide");
        }
    });
    const music = new Audio("Audio1.mp3");

music.loop = true;
music.volume = 0.3;

$(".play").click(function() {
    
    if($(".music").hasClass("music_off")) {
        $(".music").removeClass("music_off");
        $(".music").addClass("music_on");
        $(".sounditem").addClass("activ");
        $(".sounditem").removeClass("deactiv");
    }else{
        $(".music").removeClass("music_on");
        $(".music").addClass("music_off");
        $(".sounditem").addClass("deactiv");
        $(".sounditem").removeClass("activ");
    }
    
    if(music.paused) {
        music.play();
        //$(this).addClass("playing");
    }else{
        music.pause();
        //$(this).removeClass("playing");
    }
    
});

$(".music").click(()=>{
    
    
    if ($(".music").hasClass("music_off")) {
        $(".music").removeClass("music_off");
        $(".music").addClass("music_on");
        $(".sounditem").addClass("activ");
        $(".sounditem").removeClass("deactiv");
    } else {
        $(".music").removeClass("music_on");
        $(".music").addClass("music_off");
        $(".sounditem").addClass("deactiv");
        $(".sounditem").removeClass("activ");
    }
    
    if (music.paused) {
        music.play();
        //$(this).addClass("playing");
    } else {
        music.pause();
         //$(this).removeClass("playing");
    }
    
});