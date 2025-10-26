 var slideIndex = 0;

function indexChecker(btnClass, index, i) {
    if (btnClass === "pre") {
        if (index === 0 && i === 0) {
            slideIndex = 3;
        } else if (index === 0) {
            slideIndex = 4;
    }
    } else {
        if (index === 3 && i === 0) {
            slideIndex = 0;
        } else if (index === 3 ) {
            slideIndex = -1;
        }
    }
}

function slider(btnClass) {
    var slide = document.querySelectorAll(".slide-image");
    var currnetSlide = document.querySelectorAll(".slide-image")[slideIndex];

    for (let i=0; i<slide.length; i++) {
        if (btnClass === "pre") {
            if (currnetSlide.classList.contains("show")) {
                slide[slideIndex].classList.remove("show");
                indexChecker(btnClass, slideIndex, i);
                slideIndex = slideIndex - i;
                slide[slideIndex].classList.add("fadein");
            } else if (currnetSlide.classList.contains("fadein")) {
                slide[slideIndex].classList.remove("fadein");
                indexChecker(btnClass, slideIndex, i);
                slideIndex = slideIndex - i;
                slide[slideIndex].classList.add("fadein");
            }
        } else {
            if (currnetSlide.classList.contains("show")) {
                slide[slideIndex].classList.remove("show");
                indexChecker(btnClass, slideIndex, i);
                slideIndex = slideIndex + i;
                slide[slideIndex].classList.add("fadein");
            } else if (currnetSlide.classList.contains("fadein")) {
                slide[slideIndex].classList.remove("fadein");
                indexChecker(btnClass, slideIndex, i);
                slideIndex = slideIndex + i;
                slide[slideIndex].classList.add("fadein");
            }
        }
    }
}

document.querySelector(".pre").addEventListener("click", function () {
    var btnClass = document.querySelector(".pre").className;
    slider(btnClass);
});

document.querySelector(".next").addEventListener("click", function () {
    var btnClass = document.querySelector(".next").className;
    slider(btnClass);
});

