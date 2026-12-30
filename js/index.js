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

// Web, 전시·행사, 편집·인쇄 제작물 swiper
document.querySelectorAll(".worksSwiper").forEach(function (swiperElement) {
    var pcSlides = Number(swiperElement.dataset.pcSlides || 3);
    new Swiper(swiperElement, {
        slidesPerView: 1.18,
        spaceBetween: 14,
        pagination: {
            el: swiperElement.querySelector(".swiper-pagination"),
            clickable: true,
        },
        breakpoints: {
            700: {
                slidesPerView: 2.2,
                spaceBetween: 14
            },
            884: {
                slidesPerView: 3,
                spaceBetween: 14
            },
            1200: {
                slidesPerView: pcSlides,
                spaceBetween: 16,
                allowTouchMove: false
            }
        }
    });
});

// 대배너·카드뉴스·전시·행사·편집·인쇄 제작물 팝업
(function () {
    var projects = {
        banner: {hideMeta:true, period:'2023 ~ 2026', contribution:'100%', title:'대배너·프로모션', role:'프로모션 디자인', desc:'기획전과 프로모션 목적에 맞춰 PC·모바일·SNS 채널별 배너를 제작했습니다. 캠페인을 누르면 대표 배너와 채널별 배너를 함께 볼 수 있습니다.', items:[
            {title:'Black Friday (2025)', period:'2025.10.30', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'7장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:6, img:'img/web_banner_01.jpg', imgs:['img/web_banner_01.jpg','img/web_banner_01-1.jpg','img/web_banner_01-2.jpg','img/web_banner_01-3.jpg','img/web_banner_01-4.jpg','img/web_banner_01-5.jpg','img/web_banner_01-6.jpg']},
            {title:'Deity Summer (2026)', period:'2026.06.19', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'12장 · PC·모바일·SNS · 제품 이미지', masonry:true, grid:2, gridStart:1, gridEnd:11, img:'img/web_banner_02.jpg', imgs:['img/web_banner_02.jpg','img/web_banner_02-1.jpg','img/web_banner_02-2.jpg','img/web_banner_02-3.jpg','img/web_banner_02-4.jpg','img/web_banner_02-5.jpg','img/web_banner_02-6.jpg','img/web_banner_02-7.jpg','img/web_banner_02-8.jpg','img/web_banner_02-9.jpg','img/web_banner_02-10.jpg','img/web_banner_02-11.jpg']},
            {title:'Tascam US-4x4HR (2026)', period:'2026.11.17', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'6장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:5, img:'img/web_banner_03.jpg', imgs:['img/web_banner_03.jpg','img/web_banner_03-1.jpg','img/web_banner_03-2.jpg','img/web_banner_03-3.jpg','img/web_banner_03-4.jpg','img/web_banner_03-5.jpg']},
            {title:'Tascam X8·X6 (2026)', period:'2026.11.17', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'6장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:5, img:'img/web_banner_04.jpg', imgs:['img/web_banner_04.jpg','img/web_banner_04-1.jpg','img/web_banner_04-2.jpg','img/web_banner_04-3.jpg','img/web_banner_04-4.jpg','img/web_banner_04-5.jpg']},
            {title:'Tascam DR-XP 시리즈', period:'2026.07.14', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'8장 · PC·모바일·SNS · 제품 이미지', masonry:true, grid:2, gridStart:1, gridEnd:7, img:'img/web_banner_05.jpg', imgs:['img/web_banner_05.jpg','img/web_banner_05-1.jpg','img/web_banner_05-2.jpg','img/web_banner_05-3.jpg','img/web_banner_05-4.jpg','img/web_banner_05-5.jpg','img/web_banner_05-6.jpg','img/web_banner_05-7.jpg']},
            {title:'FOCAL x iCON 증정 프로모션', period:'2025.06.05', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'7장 · PC·모바일·SNS · 제품 이미지', masonry:true, grid:2, gridStart:1, gridEnd:6, img:'img/web_banner_06.jpg', imgs:['img/web_banner_06.jpg','img/web_banner_06-1.jpg','img/web_banner_06-2.jpg','img/web_banner_06-3.jpg','img/web_banner_06-4.jpg','img/web_banner_06-5.jpg','img/web_banner_06-6.jpg']},
            {title:'FLUX Summer Sale (2025.07)', period:'2025.07.08', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'5장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:4, img:'img/web_banner_07.jpg', imgs:['img/web_banner_07.jpg','img/web_banner_07-1.jpg','img/web_banner_07-2.jpg','img/web_banner_07-3.jpg','img/web_banner_07-4.jpg']},
            {title:'Thiry 30% (2025.09)', period:'2025.09.23', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'6장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:5, img:'img/web_banner_08.jpg', imgs:['img/web_banner_08.jpg','img/web_banner_08-1.jpg','img/web_banner_08-2.jpg','img/web_banner_08-3.jpg','img/web_banner_08-4.jpg','img/web_banner_08-5.jpg']},
            {title:'FlockAudio Black Friday (2025.11)', period:'2025.11.17', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'6장 · PC·모바일·SNS · 제품 이미지', masonry:true, grid:2, gridStart:1, gridEnd:5, img:'img/web_banner_09.jpg', imgs:['img/web_banner_09.jpg','img/web_banner_09-1.jpg','img/web_banner_09-2.jpg','img/web_banner_09-3.jpg','img/web_banner_09-4.jpg','img/web_banner_09-5.jpg']},
            {title:'Grace Design Summer Big Sale (2023)', period:'2023.06.29', role:'PC · 모바일 · SNS 배너 디자인', contribution:'100%', sub:'3장 · PC·모바일·SNS', masonry:true, grid:2, gridStart:1, gridEnd:2, img:'img/web_banner_10.jpg', imgs:['img/web_banner_10.jpg','img/web_banner_10-1.jpg','img/web_banner_10-2.jpg']}]},
        cardnews: {hideMeta:true, period:'2023.06 ~ 2026.11', contribution:'100%', title:'카드뉴스', role:'SNS 콘텐츠 디자인', desc:'제품 정보와 행사 소식을 SNS에서 쉽게 읽히도록 구성한 카드뉴스입니다. 시리즈를 누르면 좌우로 넘겨볼 수 있습니다.', items:[
            {title:'Prism Sound Summer Big Sale', period:'2023.06.28', role:'카드뉴스 디자인', contribution:'100%', sub:'2023.06.28 · 기여도 100% · 4장', img:'img/web_cardnews_01.jpg', slides:['img/web_cardnews_01.jpg','img/web_cardnews_01-1.jpg','img/web_cardnews_01-2.jpg','img/web_cardnews_01-3.jpg']},
            {title:'IsoAcoustics Summer Special Sale', period:'2023.06.28', role:'카드뉴스 디자인', contribution:'100%', sub:'2023.06.28 · 기여도 100% · 6장', img:'img/web_cardnews_02.jpg', slides:['img/web_cardnews_02.jpg','img/web_cardnews_02-1.jpg','img/web_cardnews_02-2.jpg','img/web_cardnews_02-3.jpg','img/web_cardnews_02-4.jpg','img/web_cardnews_02-5.jpg']},
            {title:'Sonarworks Summer Sale', period:'2023.06.29', role:'카드뉴스 디자인', contribution:'100%', sub:'2023.06.29 · 기여도 100% · 7장', img:'img/web_cardnews_03.jpg', slides:['img/web_cardnews_03.jpg','img/web_cardnews_03-1.jpg','img/web_cardnews_03-2.jpg','img/web_cardnews_03-3.jpg','img/web_cardnews_03-4.jpg','img/web_cardnews_03-5.jpg','img/web_cardnews_03-6.jpg']},
            {title:'EKMF New Year Party', period:'2025.01.13', role:'카드뉴스 디자인', contribution:'100%', sub:'2025.01.13 · 기여도 100% · 6장', img:'img/web_cardnews_04.png', slides:['img/web_cardnews_04.png','img/web_cardnews_04-1.jpg','img/web_cardnews_04-2.jpg','img/web_cardnews_04-3.jpg','img/web_cardnews_04-4.jpg','img/web_cardnews_04-5.jpg']},
            {title:'inlook magazine 소금빵 아이스크림', period:'2025.09', role:'기획 · 자료 취합 · 카드뉴스 디자인', contribution:'100%', sub:'2025.09 · 업체 말투에 맞춰 기획·자료 취합 · 기여도 100% · 8장', img:'img/web_cardnews_05.jpg', slides:['img/web_cardnews_05.jpg','img/web_cardnews_05-1.jpg','img/web_cardnews_05-2.jpg','img/web_cardnews_05-3.jpg','img/web_cardnews_05-4.jpg','img/web_cardnews_05-5.jpg','img/web_cardnews_05-6.jpg','img/web_cardnews_05-7.jpg']},
            {title:'2026 Deity 세미나', period:'2026.11.24', role:'카드뉴스 디자인', contribution:'100%', sub:'2026.11.24 · 기여도 100% · 7장', viewerRatio:'4 / 5', img:'img/web_cardnews_06.jpg', slides:['img/web_cardnews_06.jpg','img/web_cardnews_06-1.jpg','img/web_cardnews_06-2.jpg','img/web_cardnews_06-3.jpg','img/web_cardnews_06-4.jpg','img/web_cardnews_06-5.jpg','img/web_cardnews_06-6.jpg']},
            {title:'EKMF Spring Spectrum', period:'2024.03.25', role:'카드뉴스 디자인', contribution:'100%', sub:'2024.03.25 · 기여도 100% · 2장', img:'img/web_cardnews_07.jpg', slides:['img/web_cardnews_07.jpg','img/web_cardnews_07-1.jpg']},
            {title:'Focal · Harrison · iCON 프로모션', period:'2025.06', role:'카드뉴스 디자인', contribution:'100%', sub:'2025.06 · 기여도 100% · 4장', img:'img/web_cardnews_08.jpg', slides:['img/web_cardnews_08.jpg','img/web_cardnews_08-1.jpg','img/web_cardnews_08-2.jpg','img/web_cardnews_08-3.jpg']}]},
        deity: {hidePeriod:true, yearNotes:{'2026':'2026년 11월 26일','2025':'2025년 12월 1일 ~ 12월 10일'}, period:'2025.12 · 2026.11', contribution:'100%', title:'Deity 세미나', role:'행사 제작물 디자인', grouped:true, desc:'제품 이미지 다운로드와 해상도 보정, AI 스튜디오 컷 제작부터 디자인과 발주까지 전부 담당했습니다.', items:[
            {title:'2026 현장 제작물', year:'2026', big:true, sub:'현수막 · 엑스배너 · 추첨권', img:'img/event_deity_2026_banners.jpg', imgs:['img/event_deity_2026_banners.jpg','img/event_deity_2026_scene_01.jpg','img/event_deity_2026_scene_02.jpg','img/event_deity_2026_scene_03.jpg']},
            {title:'2026 A3 포스터', year:'2026', sub:'디자인 · 현장 사진', img:'img/event_deity_2026_poster_photo.jpg', imgs:['img/event_deity_2026_poster.jpg','img/event_deity_2026_poster_photo.jpg']},
            {title:'2026 카드뉴스', year:'2026', sub:'7장 · 좌우로 넘겨보기', viewerRatio:'4 / 5', img:'img/web_cardnews_06-1.jpg', slides:['img/web_cardnews_06.jpg','img/web_cardnews_06-1.jpg','img/web_cardnews_06-2.jpg','img/web_cardnews_06-3.jpg','img/web_cardnews_06-4.jpg','img/web_cardnews_06-5.jpg','img/web_cardnews_06-6.jpg']},
            {title:'2025 현장 제작물', year:'2025', big:true, sub:'현수막 · 엑스배너 · QR판', img:'img/event_deity_2025_banners.jpg', imgs:['img/event_deity_2025_banners.jpg','img/event_deity_2025_scene_01.jpg','img/event_deity_2025_scene_02.jpg','img/event_deity_2025_scene_03.jpg']},
            {title:'2025 A3 포스터', year:'2025', sub:'디자인 · 현장 사진', img:'img/print_promo_poster_03_photo.jpg', imgs:['img/print_promo_poster_03.jpg','img/print_promo_poster_03_photo.jpg','img/event_deity_2025_poster_scene.jpg']},
            {title:'2025 카드뉴스', year:'2025', sub:'8장 · 좌우로 넘겨보기', viewerRatio:'4 / 5', img:'img/event_deity_2025_cardnews-1.jpg', slides:['img/event_deity_2025_cardnews.jpg','img/event_deity_2025_cardnews-1.jpg','img/event_deity_2025_cardnews-2.jpg','img/event_deity_2025_cardnews-3.jpg','img/event_deity_2025_cardnews-4.jpg','img/event_deity_2025_cardnews-5.jpg','img/event_deity_2025_cardnews-6.jpg','img/event_deity_2025_cardnews-7.jpg']}]},
        koba: {period:'2026.04.21 ~ 05.06', contribution:'60%', title:'KOBA', role:'현장 인쇄물 · 카탈로그 디자인', grouped:true, desc:'2026년 5월 12~15일 KOBA 전시의 랙판넬, 명패, 엑스배너, 할인쿠폰, 티셔츠와 카탈로그를 제작했습니다. 현장 인쇄물은 4월 27일~5월 6일, 카탈로그 3권은 4월 21~24일 작업했습니다. 랙판넬 및 명패 디자인 폼: 선임 디자이너 제작(담당 브랜드 명패와 판넬에 적용하여 제작)', items:[
            {title:'2026 랙판넬 · 명패', year:'2026', big:true, sub:'판넬 12종 · 명패', img:'img/event_koba_2026_panel_main.jpg', imgs:['img/event_koba_2026_panel_main.jpg','img/event_koba_2026_rack_scene_01.jpg','img/event_koba_2026_rack_scene_02.jpg','img/event_koba_2026_nameplate_scene_01.jpg','img/event_koba_2026_nameplate_scene_02.jpg']},
            {title:'2026 엑스배너', year:'2026', sub:'디자인 · 현장 사진', img:'img/event_koba_2026_xbanner_scene.jpg', imgs:['img/event_koba_2026_xbanner.jpg','img/event_koba_2026_xbanner_scene.jpg']},
            {title:'2026 할인쿠폰', year:'2026', sub:'디자인 · 현장 사진', img:'img/event_koba_2026_coupon_scene.jpg', imgs:['img/event_koba_2026_coupon.jpg','img/event_koba_2026_coupon_scene.jpg']},
            {title:'2026 티셔츠', year:'2026', sub:'디자인 · 실물 사진', img:'img/event_koba_2026_tshirt_photo.jpg', imgs:['img/event_koba_2026_tshirt.jpg','img/event_koba_2026_tshirt_photo.jpg']},
            {title:'2026 카탈로그', year:'2026', big:true, short:true, grid:3, gridStart:1, gridEnd:3, sub:'현장 사진 · 3종', img:'img/print_catalog_place.jpg', imgs:['img/print_catalog_place.jpg','img/print_catalog_waves_cover.jpg','img/print_catalog_birddog_cover.jpg','img/print_catalog_acousticline_cover.jpg'], pdfs:[{label:'Waves PDF 보기',href:'pdf/catalog_waves.pdf'},{label:'BirdDog PDF 보기',href:'pdf/catalog_birddog.pdf'},{label:'Acousticline PDF 보기',href:'pdf/catalog_acousticline.pdf'}]}]},
        fair: {period:'2024.09.30 ~ 11.04', contribution:'80%', title:'블스박람회', role:'현장 제작물 디자인', grouped:true, desc:'전제 작업물 컨펌 및 내용 수정 후 오탈자 확인 작업. 카탈로그 및 명패 폼은 선임 디자이너가 제작했습니다.', items:[
            {title:'엑스배너', year:'2024', big:true, sub:'현장 사진 · 6종', grid:2, gridStart:5, gridEnd:10, img:'img/event_fair_xbanner_main.jpg', imgs:['img/event_fair_xbanner_main.jpg','img/event_fair_scene_01.jpg','img/event_fair_scene_02.jpg','img/event_fair_scene_03.jpg','img/event_fair_scene_04.jpg','img/event_fair_xbanner.jpg','img/event_fair_xbanner-1.jpg','img/event_fair_xbanner-2.jpg','img/event_fair_xbanner-3.jpg','img/event_fair_xbanner-4.jpg','img/event_fair_xbanner-5.jpg']},
            {title:'안내판 세트', year:'2024', widePc:true, sub:'카테고리판 8종 · 스태프 명찰', img:'img/event_fair_sign_main.jpg', imgs:['img/event_fair_sign_main.jpg','img/event_fair_namecard.jpg','img/event_fair_category.jpg','img/event_fair_category-1.jpg','img/event_fair_category-2.jpg','img/event_fair_category-3.jpg','img/event_fair_category-4.jpg','img/event_fair_category-5.jpg','img/event_fair_category-6.jpg','img/event_fair_category-7.jpg']},
            {title:'컵', year:'2024', sub:'행사 굿즈 · 3장', img:'img/print_goods_cup.jpg', imgs:['img/print_goods_cup.jpg','img/print_goods_cup-1.jpg','img/print_goods_cup-2.jpg']}]},
        ekmf: {period:'2024.03 · 2025.01', contribution:'100%', title:'EKMF 신년파티', role:'컨셉 · 포스터 · 카드뉴스 · 스토리 · 굿즈 · 실색 선택', grouped:true, desc:'개인 외주로 디자인 컨셉을 정하고 포스터, 카드뉴스, 인스타그램 스토리, 굿즈 디자인과 실색까지 직접 골랐습니다. 2025년 1월 12~13일, 2024년 3월 23~25일 · 기여도 100%.', items:[
            {title:'2025 포스터', year:'2025', big:true, sub:'디자인 · 현장 사진', img:'img/print_promo_poster_02_photo.jpg', imgs:['img/print_promo_poster_02.jpg','img/print_promo_poster_02_photo.jpg']},
            {title:'2025 스토리', year:'2025', sub:'인스타그램 스토리', img:'img/event_ekmf_2025_story.jpg'},
            {title:'2025 팔찌', year:'2025', sub:'완성 사진 · 착용 사진', img:'img/print_goods_bracelet_photo.jpg', imgs:['img/print_goods_bracelet.jpg','img/print_goods_bracelet_photo.jpg']},
            {title:'2025 카드뉴스', year:'2025', sub:'6장 · 좌우로 넘겨보기', img:'img/web_cardnews_04-1.jpg', slides:['img/web_cardnews_04.png','img/web_cardnews_04-1.jpg','img/web_cardnews_04-2.jpg','img/web_cardnews_04-3.jpg','img/web_cardnews_04-4.jpg','img/web_cardnews_04-5.jpg']},
            {title:'2024 포스터', year:'2024', big:true, sub:'디자인 · 현장 사진', img:'img/print_promo_poster_01_photo.jpg', imgs:['img/print_promo_poster_01.jpg','img/print_promo_poster_01_photo.jpg']},
            {title:'2024 인스타그램 스토리', year:'2024', sub:'인스타그램 스토리', img:'img/event_ekmf_2024_story.jpg'},
            {title:'2024 카드뉴스', year:'2024', sub:'2장 · 좌우로 넘겨보기', img:'img/web_cardnews_07-1.jpg', slides:['img/web_cardnews_07.jpg','img/web_cardnews_07-1.jpg']}]},
        magazine: {hideMeta:true, period:'2024.03 ~ 2026.12', contribution:'100%', title:'광고 홍보물 인쇄 디자인', role:'인쇄 홍보물 · 편집 디자인', desc:'유치원 홍보 전단지와 홍보 포스터, 잡지 담당 지면까지 인쇄 사양에 맞춰 제작했습니다.', hero:true, heroWide:true, heroImg:'img/print_magazine_stack.jpg', heroAlt:'실제 잡지들을 꽂아놓은 사진', items:[
            {title:'어린이 스튜디오 전단지', desc:'내용 기획 및 디자인 방향성 제시 후 전체 디자인 작업', period:'2026.01.24~25', role:'인쇄 홍보물 디자인', contribution:'100%', sub:'2026.01.24~25 · 기여도 100% · 디자인 · 실사 사진', img:'img/print_promo_kindergarten.jpg', imgs:['img/print_promo_kindergarten.jpg','img/print_promo_kindergarten_photo.jpg']},
            {title:'EKMF Spring Spectrum', period:'2024.03.23', role:'인쇄 홍보물 디자인', contribution:'100%', sub:'2024.03.23 · 기여도 100% · 디자인 · 실사 사진', img:'img/print_promo_poster_01.jpg', imgs:['img/print_promo_poster_01.jpg','img/print_promo_poster_01_photo.jpg']},
            {title:'EKMF New Year Party', period:'2025.01.12', role:'인쇄 홍보물 디자인', contribution:'100%', sub:'2025.01.12 · 기여도 100% · 디자인 · 실사 사진', img:'img/print_promo_poster_02.jpg', imgs:['img/print_promo_poster_02.jpg','img/print_promo_poster_02_photo.jpg']},
            {title:'Deity 동시 녹음의 모든 것', period:'2025.12.01', role:'인쇄 홍보물 디자인', contribution:'100%', sub:'2025.12.01 · 기여도 100% · 디자인 · 실사 사진', img:'img/print_promo_poster_03.jpg', imgs:['img/print_promo_poster_03.jpg','img/print_promo_poster_03_photo.jpg']},
            {title:'avMix 2027년 1월호 좌', period:'2026.12.08~10', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2026.12.08~10', brand:'avMix', product:'2027년 1월호 좌', img:'img/print_magazine_01.jpg'},
            {title:'avMix 2027년 1월호 우', period:'2026.12.14~15', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2026.12.14~15', brand:'avMix', product:'2027년 1월호 우', img:'img/print_magazine_02.jpg'},
            {title:'avMix 2026년 10월호', period:'2026.09.16~17', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2026.09.16~17', brand:'avMix', product:'2026년 10월호', img:'img/print_magazine_03.jpg'},
            {title:'avMix 2026년 07월호 우', period:'2026.06.16~17', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2026.06.16~17', brand:'avMix', product:'2026년 07월호 우', img:'img/print_magazine_04.jpg'},
            {title:'avMix 2026년 07월호 좌', period:'2026.06.16~17', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2026.06.16~17', brand:'avMix', product:'2026년 07월호 좌', img:'img/print_magazine_05.jpg'},
            {title:'avMix 2026년 01월호', period:'2025.12.08~09', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2025.12.08~09', brand:'avMix', product:'2026년 01월호', img:'img/print_magazine_06.jpg'},
            {title:'avMix 2025년 11월호', period:'2025.10.15~16', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2025.10.15~16', brand:'avMix', product:'2025년 11월호', img:'img/print_magazine_07.jpg'},
            {title:'avMix 2025년 02월호', period:'2025.01.15~16', role:'잡지 지면 디자인', contribution:'100%', desc:'담당자의 의견을 반영하여 제작', date:'2025.01.15~16', brand:'avMix', product:'2025년 02월호', img:'img/print_magazine_08.jpg'}]},
        catalog: { period:'2024.09 ~ 2026.04', contribution:'100%', title:'카탈로그', role:'번역 레이아웃 · 내용 수정 · 오탈자 검수', desc:'해외 카탈로그의 디자인 가이드를 유지하며 번역 레이아웃을 조정하고, 신제품 페이지를 같은 디자인으로 추가 제작했습니다.', hero:true, heroImg:'img/print_catalog_place.jpg', heroAlt:'카탈로그 현장 배치 사진', items:[
            {title:'Waves 카탈로그', period:'2024.09.02 ~ 11.22', role:'번역 레이아웃 · 사진 자료 요청으로 기간 연장', contribution:'100%', sub:'카탈로그 표지', img:'img/print_catalog_waves_cover.jpg', pdf:'pdf/catalog_waves.pdf'},
            {title:'BirdDog 카탈로그', period:'2024.09.02 ~ 09.23', role:'내용 수정 · 오탈자 검수', contribution:'100%', sub:'카탈로그 표지', img:'img/print_catalog_birddog_cover.jpg', pdf:'pdf/catalog_birddog.pdf'},
            {title:'SEEBURG 카탈로그', period:'2026.04.21 ~ 04.24', role:'내용 수정 · 오탈자 검수', contribution:'100%', sub:'카탈로그 표지', img:'img/print_catalog_acousticline_cover.jpg', pdf:'pdf/catalog_acousticline.pdf'}]},
        goods: {hideMeta:true, period:'2020.08 ~ 2026.12', contribution:'100%', title:'굿즈 제작', role:'굿즈 디자인 · 제작', desc:'캐릭터와 실사용 굿즈를 인쇄·제작 사양에 맞춰 완성했습니다.', items:[
            {title:'개스터 티셔츠', period:'2024.12.09', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'3장', img:'img/print_goods_tshirt.jpg', imgs:['img/print_goods_tshirt.jpg','img/print_goods_tshirt-1.jpg','img/print_goods_tshirt-2.jpg']},
            {title:'차뭉치 띠부띠부씰', period:'2026.03.23', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'3장', img:'img/print_goods_sticker_01.jpg', imgs:['img/print_goods_sticker_01.jpg','img/print_goods_sticker_01-1.jpg','img/print_goods_sticker_01-2.jpg']},
            {title:'에코백', period:'2026.03.02', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'6장', img:'img/print_goods_ecobag.jpg', imgs:['img/print_goods_ecobag.jpg','img/print_goods_ecobag-1.jpg','img/print_goods_ecobag-2.jpg','img/print_goods_ecobag-3.jpg','img/print_goods_ecobag-4.jpg','img/print_goods_ecobag-5.jpg']},
            {title:'그립톡 및 포토카드', period:'2026.12.24', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'5장', img:'img/print_goods_haena.jpg', imgs:['img/print_goods_haena.jpg','img/print_goods_haena-1.jpg','img/print_goods_haena-2.jpg','img/print_goods_haena-3.jpg','img/print_goods_haena-4.jpg']},
            {title:'웨딩 드로잉 액자', period:'2025.11.07~09', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'3장', img:'img/print_goods_frame_01.jpg', imgs:['img/print_goods_frame_01.jpg','img/print_goods_frame_01-1.jpg','img/print_goods_frame_01-2.jpg']},
            {title:'아동 드로잉 액자', period:'2020.08.10~12', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'2장', img:'img/print_goods_frame_02.jpg', imgs:['img/print_goods_frame_02.jpg','img/print_goods_frame_02-1.jpg']},
            {title:'Manley 컵', period:'2024.09.27', role:'굿즈 디자인 · 제작', contribution:'100%', desc:'10월 11일 제품확인 후 불량 선별 작업', sub:'3장', img:'img/print_goods_cup.jpg', imgs:['img/print_goods_cup.jpg','img/print_goods_cup-1.jpg','img/print_goods_cup-2.jpg']},
            {title:'EKMF 입장 팔찌', period:'2025.01.13', role:'굿즈 디자인 · 제작', contribution:'100%', sub:'완성 사진 · 착용 사진', img:'img/print_goods_bracelet.jpg', imgs:['img/print_goods_bracelet.jpg','img/print_goods_bracelet_photo.jpg']}]},
        museum: {period:'2026.09', contribution:'70%', title:'충남역사박물관 마을 지도', role:'지도 일러스트 · 건물 드로잉 · 최종 확인 · 발주 요청', desc:'기여도 70%. 2026년 9월 4~5일 초안 완성, 9월 8일 컨펌 후 일부 건물 변경 드로잉, 9월 14일 의뢰 업체의 AI 처리 및 지도 가배치, 9월 15일 최종 비교 확인 후 발주 요청, 9월 18일 충남역사박물관에 전시됐습니다.', stack:true, items:[
            {title:'전시 현장', sub:'충남역사박물관 전시 모습', img:'img/print_museum_exhibit.jpg', hero:true},
            {title:'완성본', sub:'실제 제작된 마을 지도', img:'img/print_museum_done.jpg'},
            {title:'일러스트 원본', sub:'건물 특징을 단순화한 전체 이미지', img:'img/print_museum_illustration.jpg'},{title:'초안 AI 일러스트화', sub:'초안을 AI로 일러스트화한 이미지', img:'img/print_museum_ai_illustration.jpg'},{title:'AI 가배치', sub:'AI로 지도 가배치한 이미지', img:'img/print_museum_ai_layout.jpg'},{title:'전시 관람', sub:'전시 관람 모습', img:'img/print_museum_viewing.jpg'}]},
        drawing: {period:'확인 필요', contribution:'100%', title:'간단한 드로잉', role:'취미', desc:'캐릭터와 일러스트를 그리며 표현의 폭을 넓힙니다.', items:[
            {title:'드로잉 01', sub:'간단한 드로잉', img:'img/hobby_drawing_01.jpg'},
            {title:'드로잉 02', sub:'간단한 드로잉', img:'img/hobby_drawing_02.jpg'},
            {title:'드로잉 03', sub:'간단한 드로잉', img:'img/hobby_drawing_03.jpg'},
            {title:'드로잉 04', sub:'간단한 드로잉', img:'img/hobby_drawing_04.jpg'},
            {title:'드로잉 05', sub:'간단한 드로잉', img:'img/hobby_drawing_05.jpg'},
            {title:'드로잉 06', sub:'간단한 드로잉', img:'img/hobby_drawing_06.jpg'},
            {title:'드로잉 07', sub:'간단한 드로잉', img:'img/hobby_drawing_07.jpg'},
            {title:'드로잉 08', sub:'간단한 드로잉', img:'img/hobby_drawing_08.jpg'}]}
    };
    var popup=document.getElementById('worksPopup');
    var panel=document.getElementById('worksPopupPanel');
    var listView=document.getElementById('worksListView');
    var viewer=document.getElementById('worksViewer');
    var grid=document.getElementById('worksThumbGrid');
    function showList(){viewer.classList.remove('is-open');listView.style.display='block';panel.scrollTop=0;}
    function closePopup(){popup.classList.remove('is-open');popup.setAttribute('aria-hidden','true');document.body.classList.remove('works-popup-open');}
    var slideWrap=document.getElementById('worksSlideWrap');
    var slideTrack=document.getElementById('worksSlideTrack');
    var slideCount=document.getElementById('worksSlideCount');
    function updateSlideCount(){
        if(!slideTrack.children.length) return;
        var index=Math.round(slideTrack.scrollLeft / slideTrack.clientWidth);
        index=Math.max(0,Math.min(index,slideTrack.children.length-1));
        slideCount.textContent=(index+1)+' / '+slideTrack.children.length;
    }
    function moveSlide(direction){
        slideTrack.scrollBy({left:direction*slideTrack.clientWidth,behavior:'smooth'});
    }
    slideTrack.addEventListener('scroll',function(){window.requestAnimationFrame(updateSlideCount);});
    document.getElementById('worksSlidePrev').addEventListener('click',function(){moveSlide(-1);});
    document.getElementById('worksSlideNext').addEventListener('click',function(){moveSlide(1);});
    function openViewer(item){
        document.getElementById('worksViewerTitle').textContent=item.title;
        document.getElementById('worksViewerMeta').style.display=item.period?'':'none';
        document.getElementById('worksViewerPeriod').textContent=item.period||'';
        document.getElementById('worksViewerRole').textContent=item.role||'';
        document.getElementById('worksViewerContribution').textContent=item.contribution||'';
        var viewerDesc=item.desc||'';
        if(!viewerDesc && item.period && item.sub){viewerDesc=item.sub.replace(item.period,'').replace(/기여도\s*[^·]+/,'').replace(/날짜 확인 필요/,'').split('·').map(function(x){return x.trim();}).filter(Boolean).join(' · ');}
        document.getElementById('worksViewerSub').textContent=item.period ? viewerDesc : ((item.date||item.brand||item.product) ? '광고일 '+(item.date||'확인 필요')+' · 브랜드 '+(item.brand||'확인 필요')+' · 제품명 '+(item.product||'확인 필요') : item.sub);
        var img=document.getElementById('worksLargeImg');
        var stack=document.getElementById('worksStackImages');
        stack.classList.remove('is-visible'); stack.innerHTML='';
        if(item.imgs && item.imgs.length){
            img.style.display='none';
            slideWrap.classList.remove('is-visible'); slideTrack.innerHTML='';
            var gridWrap=null;
            item.imgs.forEach(function(src,index){
                var stackImg=document.createElement('img');stackImg.src=src;stackImg.loading='lazy';stackImg.decoding='async';stackImg.alt=item.title+' '+(index+1)+'번째 이미지';
                if(item.grid && index>=item.gridStart && index<=item.gridEnd){
                    if(!gridWrap){gridWrap=document.createElement('div');gridWrap.className='works-grid-images is-grid-'+item.grid+(item.masonry?' is-masonry':'');stack.appendChild(gridWrap);}
                    if(item.pdfs && item.pdfs[index-item.gridStart]){
                        var cell=document.createElement('div');cell.className='works-grid-cell';
                        var pdf=item.pdfs[index-item.gridStart];
                        var a=document.createElement('a');a.className='works-pdf-btn';a.href=pdf.href;a.target='_blank';a.rel='noopener';a.textContent=pdf.label;
                        cell.appendChild(stackImg);cell.appendChild(a);gridWrap.appendChild(cell);
                    }else{gridWrap.appendChild(stackImg);}
                }else{gridWrap=null;stack.appendChild(stackImg);}
            });
            stack.classList.add('is-visible');
        }else if(item.slides && item.slides.length){
            img.style.display='none';
            slideWrap.classList.add('is-visible');
            slideWrap.classList.toggle('is-portrait', item.viewerRatio==='4 / 5');
            slideTrack.innerHTML='';
            item.slides.forEach(function(src,index){
                var slide=document.createElement('div');
                slide.className='works-slide';
                if(item.viewerRatio) slide.style.aspectRatio=item.viewerRatio;
                var slideImg=document.createElement('img');
                slideImg.src=src;
                slideImg.alt=item.title+' '+(index+1)+'번째 이미지';
                if(item.viewerRatio) slideImg.style.aspectRatio=item.viewerRatio;
                slide.appendChild(slideImg);
                slideTrack.appendChild(slide);
            });
            slideTrack.scrollLeft=0;
            updateSlideCount();
        }else{
            slideWrap.classList.remove('is-visible');
            slideTrack.innerHTML='';
            img.style.display='block';
            img.src=item.img; img.alt=item.title+' 전체 이미지';
        }
        listView.style.display='none'; viewer.classList.add('is-open'); panel.scrollTop=0;
    }
    function openPopup(key){
        var project=projects[key];
        document.getElementById('worksPopupTitle').textContent=project.title;
        document.getElementById('worksPopupPeriod').textContent=project.period||'확인 필요';
        document.getElementById('worksPopupRole').textContent=project.role;
        document.getElementById('worksPopupContribution').textContent=project.contribution||'확인 필요';
        document.querySelector('.works-meta').style.display=project.hideMeta?'none':'';
        document.getElementById('worksPopupPeriod').parentElement.style.display=project.hidePeriod?'none':'';
        document.getElementById('worksPopupDesc').textContent=project.desc;
        var popupHero=document.getElementById('worksPopupHero');
        popupHero.classList.toggle('is-visible', !!project.hero);
        popupHero.classList.toggle('is-wide', !!project.heroWide);
        if(project.heroImg){var heroImg=document.getElementById('worksPopupHeroImg');heroImg.src=project.heroImg;heroImg.alt=project.heroAlt||project.title+' 대표 사진';}
        var popupStack=document.getElementById('worksPopupStack');
        popupStack.innerHTML='';
        popupStack.classList.toggle('is-visible', !!project.stack);
        grid.style.display=project.stack ? 'none' : '';
        if(project.stack){
            project.items.forEach(function(item){
                var figure=document.createElement('figure');
                figure.className='works-popup-figure'+(item.hero?' is-hero':'');
                var stackImg=document.createElement('img');
                stackImg.src=item.img; stackImg.alt=item.title+' 이미지';
                var caption=document.createElement('figcaption');
                var captionTitle=document.createElement('strong');
                captionTitle.textContent=item.title;
                caption.appendChild(captionTitle);
                caption.appendChild(document.createTextNode(' · '+item.sub));
                figure.appendChild(stackImg); figure.appendChild(caption);
                popupStack.appendChild(figure);
            });
        }
        grid.innerHTML='';
        grid.classList.toggle('is-grouped', !!project.grouped);
        grid.classList.toggle('is-banner-grid', key==='banner');
        var lastYear='';
        project.items.forEach(function(item){
            if(project.grouped && item.year && item.year!==lastYear){
                lastYear=item.year;
                var yearLi=document.createElement('li');
                yearLi.className='works-year-label'; yearLi.textContent=item.year;
                if(project.yearNotes&&project.yearNotes[item.year]){var note=document.createElement('span');note.className='works-year-note';note.textContent=project.yearNotes[item.year];yearLi.appendChild(note);}
                grid.appendChild(yearLi);
            }
            var li=document.createElement('li');
            li.className=(item.big?'is-big ':'')+(item.widePc?'is-wide-pc ':'')+(item.short?'is-short':'');
            var button=document.createElement('button');
            button.type='button'; button.className='works-thumb-card'+(key==='catalog'?' is-catalog':key==='cardnews'?' is-cardnews':key==='banner'?' is-banner':'');
            button.innerHTML='<span class="works-thumb"><img src="'+item.img+'" alt="'+item.title+' 썸네일"></span><span class="works-item-title">'+item.title+'</span>';
            button.addEventListener('click',function(){openViewer(item);});
            li.appendChild(button);
            if(item.pdf){
                var link=document.createElement('a');
                link.className='works-pdf-btn'; link.href=item.pdf; link.target='_blank'; link.rel='noopener'; link.textContent='PDF 보기';
                li.appendChild(link);
            }
            grid.appendChild(li);
        });
        showList();
        popup.classList.add('is-open'); popup.setAttribute('aria-hidden','false');
        document.body.classList.add('works-popup-open');
    }
    document.querySelectorAll('[data-project]').forEach(function(card){
        card.addEventListener('click',function(){openPopup(card.dataset.project);});
        card.addEventListener('keydown',function(event){if(event.key==='Enter'||event.key===' '){event.preventDefault();openPopup(card.dataset.project);}});
    });
    document.getElementById('closeWorksPopup').addEventListener('click',closePopup);
    document.getElementById('backWorksList').addEventListener('click',showList);
    popup.addEventListener('click',function(event){if(event.target===popup)closePopup();});
    document.addEventListener('keydown',function(event){if(event.key==='Escape'&&popup.classList.contains('is-open'))closePopup();});
})();


// 취미 템플릿 팝업
(function () {
    var popup=document.getElementById('templatePopup');
    var openButton=document.getElementById('openTemplatePopup');
    if(!popup || !openButton) return;
    function openPopup(){
        popup.classList.add('is-open');
        popup.setAttribute('aria-hidden','false');
        document.body.classList.add('works-popup-open');
    }
    function closePopup(){
        popup.classList.remove('is-open');
        popup.setAttribute('aria-hidden','true');
        document.body.classList.remove('works-popup-open');
    }
    openButton.addEventListener('click',openPopup);
    openButton.addEventListener('keydown',function(event){
        if(event.key==='Enter' || event.key===' '){
            event.preventDefault();
            openPopup();
        }
    });
    document.getElementById('closeTemplatePopup').addEventListener('click',closePopup);
    popup.addEventListener('click',function(event){if(event.target===popup)closePopup();});
    document.addEventListener('keydown',function(event){
        if(event.key==='Escape' && popup.classList.contains('is-open')) closePopup();
    });
})();
