/* 공통 메뉴와 푸터. 메뉴를 바꿀 때는 이 파일 한 곳만 수정하면 모든 페이지에 적용됩니다. */
(function(){
  var MENU=[["index.html","홈"],["auction.html","가치관 경매"],["programs.html","프로그램"],["products.html","제품"],["counseling.html","가치상담소"],["partnership.html","협업"]];
  var here=location.pathname.split("/").pop()||"index.html";
  var nav=MENU.map(function(m){return '<a href="'+m[0]+'"'+(m[0]===here?' aria-current="page"':'')+'>'+m[1]+'</a>'}).join("");
  var header='<header class="site-header"><div class="wrap"><a class="brand" href="index.html" aria-label="가치관 실험실 홈"><img src="images/common/logo-ulit.png" alt="ULIT"><span>가치관 실험실</span></a><nav class="nav" id="nav">'+nav+'</nav><button class="menu-btn" aria-label="메뉴" aria-expanded="false"><i></i><i></i></button></div></header>';
  var footer='<footer class="site-footer"><div class="wrap"><div><b>가치관 실험실 (ULIT)</b><br>즐겁게 나를 알아가는 경험<br><span style="color:var(--ink-3)">상호 유리트 · 대표 최우성 · 사업자등록번호 205-44-80898<br>통신판매업 신고번호 제2026-인천서해-0242호</span></div><div class="links"><a href="https://instagram.com/ulit_offical" target="_blank" rel="noopener">Instagram</a><a href="mailto:sungwc3@naver.com">이메일</a></div></div></footer>';
  var h=document.getElementById("site-header"),f=document.getElementById("site-footer");
  if(h)h.outerHTML=header; if(f)f.outerHTML=footer;
  var b=document.querySelector(".menu-btn"),n=document.getElementById("nav");
  if(b&&n)b.addEventListener("click",function(){var o=n.classList.toggle("open");b.setAttribute("aria-expanded",o)});
  /* 흐르는 카드 줄: 내용을 한 번 복제해 끊김 없이 반복 */
  document.querySelectorAll("[data-marquee]").forEach(function(t){t.innerHTML+=t.innerHTML});
})();
/* 문의 폼: 아직 서버와 연결되지 않았으므로 전송하지 않고 안내만 표시 */
(function(){var f=document.getElementById("inquiry");if(!f)return;f.addEventListener("submit",function(e){e.preventDefault();document.getElementById("formnote").textContent="아직 문의 채널이 연결되지 않은 미리보기입니다. 실제 사이트에서는 문의가 접수됩니다."});})();
/* Programs 교육 탭 (부모·자녀 / 전문가 교육) */
(function(){
  var tabs=document.querySelectorAll(".tab");if(!tabs.length)return;
  document.documentElement.classList.add("js-tabs");
  function show(id){tabs.forEach(function(t){t.classList.toggle("active",t.dataset.tab===id)});document.querySelectorAll(".panel").forEach(function(p){p.classList.toggle("active",p.id===id)})}
  tabs.forEach(function(t){t.addEventListener("click",function(){show(t.dataset.tab)})});
  function fromHash(){var h=location.hash.replace("#","");if(h==="parent"||h==="expert")show(h)}
  window.addEventListener("hashchange",fromHash);fromHash();
})();
/* Value Counseling 도식: 마우스 올리기 / 탭하면 설명 펼침 */
(function(){
  var fw=document.getElementById("fw");if(!fw)return;
  var nodes=fw.querySelectorAll(".node");
  function off(){nodes.forEach(function(x){x.classList.remove("on")})}
  nodes.forEach(function(n){
    n.addEventListener("click",function(){var was=n.classList.contains("on");off();if(!was)n.classList.add("on")});
    n.addEventListener("mouseenter",function(){if(window.matchMedia("(hover:hover)").matches){off();n.classList.add("on")}});
    n.addEventListener("mouseleave",function(){if(window.matchMedia("(hover:hover)").matches)n.classList.remove("on")});
    n.addEventListener("focus",function(){off();n.classList.add("on")});
  });
})();

/* 맨 위로 버튼 + 지정 위치로 스크롤 */
(function(){
  var b=document.createElement("button");b.type="button";b.className="to-top";b.setAttribute("aria-label","맨 위로");b.innerHTML="↑";b.hidden=true;
  document.body.appendChild(b);
  b.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"});});
  var t=false;window.addEventListener("scroll",function(){if(t)return;t=true;requestAnimationFrame(function(){b.hidden=window.pageYOffset<700;t=false;});},{passive:true});
  document.addEventListener("click",function(e){
    var el=e.target.closest&&e.target.closest("[data-scrollto]");if(!el)return;
    var tg=document.querySelector(el.getAttribute("data-scrollto"));if(!tg)return;
    window.scrollTo({top:tg.getBoundingClientRect().top+window.pageYOffset-90,behavior:"smooth"});
  });
})();

/* 모바일 메뉴: 현재 페이지 탭이 보이도록 스크롤 */
(function(){var c=document.querySelector("#nav a[aria-current=page]");if(c&&c.scrollIntoView&&window.innerWidth<=760){var n=document.getElementById("nav");n.scrollLeft=Math.max(0,c.offsetLeft-28);}})();
