$(document).ready(function(){
            // const toggle = $("#links");
            // const toggle = document.getElementById("links");
            $(".toggle_button").hover(function(){
                const line1 = document.getElementById("line1"); 
                const line2 = document.getElementById("line2");
                const line3 = document.getElementById("line3");
                if(line1.classList.contains("line1") && line2.classList.contains("line2") && line3.classList.contains("line3") ){
                    $("#line3").removeClass("line3");
                    $("#line3").removeClass("clear");
                    $("#line3").addClass("line_rev3");
                    $("#line1").removeClass("line1");
                    $("#line1").addClass("line_rev1");
                    $("#line2").removeClass("line2");
                    $("#line2").addClass("line_rev2");
                    // console.log("Element Has class");
                }else{
                    $("#line3").removeClass("line_rev3");
                    $("#line3").addClass("line3");
                    $("#line3").addClass("clear");
                    $("#line1").removeClass("line_rev1");
                    $("#line1").addClass("line1");
                    $("#line2").removeClass("line_rev2");
                    $("#line2").addClass("line2");
                    // console.log("Element Does not have class but has been added");
                }
            }); 
        });