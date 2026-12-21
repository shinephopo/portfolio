// progress bar
window.addEventListener('scroll', function () {
    var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    var scrolled = (winScroll / height) * 100;

    document.querySelector('#indicator').style.width = scrolled + '%';
});

// 메뉴바 클릭 이벤트
$('#gnb').on('click', function () {
    $('#gnb').css('display', 'none');
    $('#sidebar').css('right', '0');
    $('#menu-cancel').css('display', 'block');
});

$('#menu-cancel').on('click', function () {
    $('#menu-cancel').css('display', 'none');
    $('#sidebar').css('right', '-250px');
    $('#gnb').css('display', 'block');
});

// 타이핑 효과, 한글자씩 등장
const content = "웹디자인부터 HTML/CSS, 인쇄 제작까지 한 흐름으로 맡는 6년차 디자이너";
const text = document.querySelector(".text");
let index = 0;

function typing() {
    text.textContent += content[index++];

    if (index > content.length) {
        text.textContent = "";
        index = 0;
    }
}

// 타이핑 속도
setInterval(typing, 200);

// fade 효과
$(document).ready(function () {
    $(window).scroll(function () {
        $('.fade-effect').each(function () {
            var bottom_of_object = $(this).offset().top + $(this).outerHeight();
            var bottom_of_window = $(window).scrollTop() + $(window).height();

            if (bottom_of_window > bottom_of_object / 2) {
                $(this).animate({'opacity': '1'}, 2000);
            }
        });
    });
});

// Web swiper
var webSwiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 10,
    freeMode: true,
    cssMode: true,
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
    pagination: {
        el: ".mySwiper .swiper-pagination",
        clickable: true,
    },
    breakpoints: {
        550: {
            slidesPerView: 2,
            spaceBetween: 10
        },
        1100: {
            slidesPerView: 2,
            spaceBetween: 10
        }
    }
});

// 전시·행사, 편집·인쇄 제작물 swiper
document.querySelectorAll(".worksSwiper").forEach(function (swiperElement) {
    new Swiper(swiperElement, {
        slidesPerView: 1,
        spaceBetween: 10,
        freeMode: true,
        cssMode: true,
        pagination: {
            el: swiperElement.querySelector(".swiper-pagination"),
            clickable: true,
        },
        breakpoints: {
            550: {
                slidesPerView: 1,
                spaceBetween: 10
            },
            1200: {
                slidesPerView: 4,
                spaceBetween: 10
            }
        }
    });
});
