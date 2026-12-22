.banner{
    width: 100%;
    height: 500px;
    background-color: var(--text-color);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    padding: 0 20px;
}
.banner > p{
    text-align: center;
    word-break: keep-all;
    width: 80%;
}
#story, .skill, .career, .hobby{
    margin-bottom: 50px;
}
/* 배너의 타이핑효과 애니메이션 */
@keyframes cursor{
    50%{border-color: transparent;}
}
.text{
    vertical-align: middle;
    text-align: center;
    color: var(--text-point);
    font-size: 22px;
    visibility: visible;
}
.cursor{
    border-right: 0.05em solid var(--text-point);
    animation: cursor 0.2s ease infinite;
    vertical-align: middle;
}
.photo{
    width: 100%;
    display: block;
    overflow: hidden;
}
img{
    object-fit: cover;
    width: 100%; height: 100%;
}
.photo+h1{margin-top: 20px;}
.fade-in {
    opacity: 0;
    transition: opacity 1s ease-in;
}
.fade-in.appear {
    opacity: 1;
}
.title{
    font-size: 32px;
    font-weight: 600;
    margin-top: 65px;
    display: inline;
}
h1~p{
    font-weight: 300;
}
.second-p{
    margin-top: 20px;
}
.text-box p{
    word-break: keep-all;
}
/* skill */
.can{
    background-color: var(--text-color);
}
dl > dt{
    margin: 20px 0 20px;
    font-size: 20px;
    font-weight: 600;
}
dl > dd{
    font-size: 14px;
    line-height: 16px;
    margin-top: 15px;
    display: flex;
    justify-content: space-between;
}
dl > dd > span{
    display: inline-block;
    width: 16px; height: 16px;
    border-radius: 50%;
    background-color: #b9b9b9;
}
/* career */
.history{
    position:relative;
    border-left:none;
    margin-top:58px;
    padding-left:24px;
}
.history::before{
  content:"";
  position:absolute;
  left:0;
  top:-34px;
  transform:translateX(-50%);
  width:0;
  height:0;
  border-left:6px solid transparent;
  border-right:6px solid transparent;
  border-bottom:10px solid #3f3e3e;
}
.history::after{
  content:"";
  position:absolute;
  left:0;
  top:-24px;
  bottom:0;
  width:2px;
  background:#3f3e3e;
  transform:translateX(-50%);
}
.history > li,
.history > li:first-child{
  list-style:none;
  position:relative;
  left:0;
  top:0;
  font-size:18px;
  font-weight:600;
  color:var(--text-color);
}
.history > li::before{
  content:"";
  position:absolute;
  left:-24px;
  top:7px;
  width:8px;
  height:8px;
  border-radius:50%;
  background:#3f3e3e;
  transform:translateX(-50%);
}
.history > li > span{
  display:block;
  font-size:14px;
  font-weight:300;
  color:var(--sub-text);
  margin-bottom:25px;
}
/* hobby */
h2{
    font-size: 18px; margin-bottom: 15px;
}
.hobby-grid{
    display:grid;
    grid-template-columns:1fr;
    gap:16px;
    margin-top:30px;
}
.hobby-box{
    min-width:0;
}
.hobby-photo{
    aspect-ratio:4 / 3;
    overflow:hidden;
    border-radius:8px;
    background-color:#f0f0f0;
}
.hobby-photo img{
    width:100%;
    height:100%;
    object-fit:cover;
    display:block;
}
.hobby-box h2{
    margin:12px 0 6px;
    font-size:17px;
}
.hobby-box p{
    font-size:14px;
    font-weight:300;
    line-height:1.55;
    word-break:keep-all;
}
.photo-hobby > a{
    display: none;
    width: 100%; height: 100%;
    text-align: center;
    font-weight: 600;
    font-size: 25px;
    align-items: center;
    justify-content: center;
    background-color: #ff0000c5;
    transition: 0.5s;
}
.photo-hobby:hover > a{
    display: flex;
    background-color: #181818c5;
}
/* works */
#works{
    background-color: #f0f0f0;
    padding-top: 3vh;
}
#webDesign > p, #event > p, #print > p, #web > p{
    margin: 10px 0 30px;
}
.web_works > li{
    border-radius: 10px;
    overflow: hidden;
    width: 80vw; height: 160vw;
    display: flex;
    flex-direction: column;
}
.web_photo, .explanation{
    display: block;
    width: 100%; height: 100%;
    text-align: center;
    background-color: #fff;
}
.explanation > h2{
    margin-top: 35px;
    font-size: 24px;
    font-weight: 500;
}
.explanation > h2::after{
    content: ' ';
    display: block;
    width: 1px;
    height: 20px;
    background-color: var(--text-color);
    margin: 15px auto 0;
}
.explanation > p{
    font-weight: 300;
    margin-bottom: 15px;
}
/* works 공통 카드와 모바일 스와이프 */
.worksSwiper{
    padding-bottom:54px;
    margin-bottom:34px;
}
.works-cards{
    margin:30px 0 0;
    padding:0;
    list-style:none;
}
.worksSwiper .swiper-slide{
    height:auto;
}
.web-design-card{
    display:block;
    width:100%;
    padding:0;
    border:0;
    background:transparent;
    color:inherit;
    font:inherit;
    text-align:left;
    cursor:pointer;
}
.web-design-thumb{
    display:block;
    aspect-ratio:1 / 1;
    overflow:hidden;
    border-radius:5px;
    background-color:#dddddd;
}
.web-design-thumb img{
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
    object-position:top center;
}
.web-design-label{
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:10px;
    padding:10px 2px 0;
    font-size:14px;
}
.web-design-label strong{
    font-weight:600;
}
.web-design-label small{
    color:#888888;
    font-size:11px;
    white-space:nowrap;
}
.works-swipe-hint{
    position:absolute;
    left:0;
    right:0;
    bottom:25px;
    margin:0;
    text-align:center;
    color:#888888;
    font-size:12px;
    font-weight:300;
}
.worksSwiper .swiper-pagination{
    bottom:5px;
}
.worksSwiper .swiper-pagination-bullet-active{
    background:#222222;
}
/* 상세페이지 팝업 */
body.detail-popup-open,
body.works-popup-open{
    overflow:hidden;
}
.detail-popup,
.works-popup{
    display:none;
    position:fixed;
    inset:0;
    z-index:9999;
    padding:18px;
    background:rgba(0,0,0,.72);
    box-sizing:border-box;
}
.detail-popup.is-open,
.works-popup.is-open{
    display:block;
}
.detail-popup-panel,
.works-popup-panel{
    width:100%;
    max-width:1100px;
    height:100%;
    margin:0 auto;
    padding:22px;
    overflow-y:auto;
    border-radius:16px;
    background:#ffffff;
    box-sizing:border-box;
}
.detail-popup-head,
.detail-viewer-head,
.works-popup-head,
.works-viewer-head{
    display:flex;
    justify-content:space-between;
    align-items:flex-start;
    gap:16px;
}
.detail-popup-head h2,
.detail-viewer-head h2,
.works-popup-head h2,
.works-viewer-head h2{
    margin:0;
    font-size:25px;
    line-height:1.2;
}
.detail-meta,
.works-meta{
    display:flex;
    flex-wrap:wrap;
    gap:14px 22px;
    margin-top:14px;
    color:#666666;
    font-size:12px;
}
.detail-meta strong,
.works-meta strong{
    display:block;
    margin-top:3px;
    color:#222222;
    font-size:13px;
}
.detail-popup-btn,
.works-popup-btn{
    flex:0 0 auto;
    padding:8px 13px;
    border:0;
    border-radius:999px;
    background:#222222;
    color:#ffffff;
    font:inherit;
    font-size:13px;
    cursor:pointer;
}
.detail-popup-desc,
.works-popup-desc{
    margin:18px 0 0;
    color:#555555;
    font-size:14px;
    font-weight:300;
    line-height:1.65;
    word-break:keep-all;
}
.detail-thumb-grid,
.works-thumb-grid{
    display:grid;
    grid-template-columns:repeat(2, 1fr);
    gap:12px;
    margin:18px 0 0;
    padding:0;
    list-style:none;
}
.detail-thumb-card,
.works-thumb-card{
    display:block;
    width:100%;
    padding:0;
    border:0;
    background:transparent;
    color:#555555;
    font:inherit;
    font-size:12px;
    text-align:left;
    cursor:pointer;
}
.detail-thumb,
.works-thumb{
    display:block;
    aspect-ratio:3 / 4;
    margin-bottom:7px;
    overflow:hidden;
    border-radius:7px;
    background-color:#dddddd;
}
.detail-thumb img,
.works-thumb img{
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
    object-position:top center;
}
.detail-viewer,
.works-viewer{
    display:none;
}
.detail-viewer.is-open,
.works-viewer.is-open{
    display:block;
}
.detail-viewer-head,
.works-viewer-head{
    position:sticky;
    top:-22px;
    z-index:2;
    margin:-8px 0 14px;
    padding:14px 0;
    border-bottom:1px solid #eeeeee;
    background:rgba(255,255,255,.96);
}
.detail-company,
.works-viewer-sub{
    margin:5px 0 0;
    color:#888888;
    font-size:13px;
    font-weight:300;
}
.detail-long-img{
    display:block;
    width:min(430px, 100%);
    height:auto;
    margin:0 auto;
    object-fit:contain;
}
/* 작업물 팝업 추가 요소 */
.works-popup-hero{
    display:none;
    aspect-ratio:16 / 9;
    margin-top:18px;
    overflow:hidden;
    border-radius:10px;
    background-color:#dddddd;
}
.works-popup-hero.is-visible{
    display:block;
}
.works-popup-hero img{
    display:block;
    width:100%;
    height:100%;
    object-fit:cover;
}
.works-item-title{
    display:block;
    margin-top:7px;
}
.works-pdf-btn{
    display:inline-block;
    margin-top:9px;
    padding:7px 11px;
    border:1px solid #222222;
    border-radius:999px;
    color:#222222;
    font-size:12px;
    text-decoration:none;
}
.works-large-img{
    display:block;
    width:min(760px, 100%);
    height:auto;
    margin:0 auto;
    object-fit:contain;
}
/* contact */
#pick p{
    font-size: 18px;
    margin: 10px 0 30px;
}
#pick span{
    font-size: 25px;
    font-weight: 600;
}
#pick a{
    border: 1px solid #3f3e3e;
    border-radius: 20px;
    width: 100%; height: 35px;
    text-align: center; line-height: 32px;
    display: block;
    margin: 10px 0;
}
@media(min-width:700px){
    #story{
        display:flex;
        gap:3%;
        align-items:flex-start;
    }
    .myphoto{
        flex:0 0 40%;
        width:auto;
        display:block;
        float:none;
    }
    .text-box{
        flex:1;
        min-width:0;
        width:auto;
        float:none;
        margin-left:0;
    }
    #info{
        display:flex;
        flex-wrap:wrap;
        gap:32px 48px;
        align-items:stretch;
    }
    .skill, .career{
        width:auto;
        float:none;
        margin:40px 0 0;
    }
    .skill{
        flex:1 1 280px;
        max-width:420px;
    }
    .career{
        flex:1 1 320px;
        max-width:500px;
    }
    .hobby{
        flex:1 1 100%;
        clear:none;
        margin:0 0 50px;
    }
    .hobby-grid{
        grid-template-columns:repeat(2, 1fr);
    }
    .hobby > div{
        margin-top: 30px;
    }
    .detail-thumb-grid,
    .works-thumb-grid{
        grid-template-columns:repeat(3, 1fr);
    }
    .web_works > li{
        height: 72vw;
    }
}
@media(min-width:884px){
    .myphoto{
        flex:0 0 30%;
        width:auto;
        float:none;
    }
    .text-box{
        flex:1;
        width:auto;
        float:none;
        margin-left:0;
    }
    .text-box p{
        margin-top: 10px;
    }
    #story{
        display:flex;
        gap:3%;
        align-items:flex-start;
    }
    #info{
        clear: both;
    }
    .career{
        margin-left: 0%;
    }
    .explanation > h2{
        margin-top: 50px;
    }
}
@media(min-width:1200px){
    .worksSwiper{
        padding-bottom:10px;
    }
    .works-swipe-hint,
    .worksSwiper .swiper-pagination{
        display:none;
    }
    .myphoto{
        flex-basis:25%;
    }
    .text-box{
        flex:1;
        width:auto;
    }
    .text-box p{
        margin-top: 30px;
    }
    #info{
        display:flex;
        flex-wrap:nowrap;
        gap:60px;
        align-items:stretch;
    }
    .skill, .career, .hobby{
        min-width:0;
        width:auto;
        float:none;
        margin:40px 0 50px;
    }
    .skill{
        flex:0 1 420px;
        max-width:420px;
    }
    .career{
        flex:1 1 0;
        max-width:500px;
    }
    .hobby{
        flex:1 1 0;
        max-width:none;
    }
    #info > .career{margin-top:40px}
    .photo-hobby{
        height: 220px;
    }
    .explanation > h2{
        margin-top: 100px;
    }
    .mat{
        margin-top: 36px;
    }
    #pick{
        position: relative;
    }
    #pick > .title{
        position: relative;
        top: 15px;
    }
    #pick > p{
        position: relative;
        top: 26px;
        margin-bottom: 145px;
    }
    .cont-btn{
        width: 30%;
        margin-top: 30px;
    }
    #pick > .photo{
        width: 40%;
        position: absolute;
        top: 20px;
        right: 65px;
    }
}
@media(min-width:1400px){
    .mat{
        margin-top: 50px;
    }
    .myphoto{
        width: 15%;
    }
    .text-box{
        width: 77%;
    }
    .text-box p{
        margin-top: 20px;
    }
    .web_works > li{
        height: 22vw;
        flex-direction: row;
    }
    #pick > .title{
        top: 90px;
    }
    #pick > p{
        top: 110px;
        margin-bottom: 250px;
    }
    #pick > .photo{
        width: 33%;
        right: 130px;
    }
    .title-cover{
        text-align: center;
        margin-bottom: 20px;
    }
}
@media(min-width:2000px){
    .myphoto{
        width: 20%;
    }
    .text-box{
        width: 73%;
    }
    .text-box p{
        font-size: 22px;
        margin-top: 50px;
    }
    dl > dt, .history > li{
        font-size: 25px;
    }
    dl > dd, .history > li span{
        font-size: 22px;
        line-height: 32px;
    }
    .photo-hobby{
        height: 320px;
    }
    .web_works > li{
        width: 20vw;
    }
}
@media(min-width:2500px){
    .explanation > h2{
        margin-top: 175px;
    }
}
