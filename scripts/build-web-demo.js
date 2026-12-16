// 웹 시연용 한 파일 HTML 만들기: npx expo export --platform web --output-dir dist && node scripts/build-web-demo.js dist demo.html
const fs=require('fs');const [src,out]=process.argv.slice(2);
let html=fs.readFileSync(src+'/index.html','utf8');
const m=html.match(/<script src="([^"]+)" defer><\/script>/);
const js=fs.readFileSync(src+m[1],'utf8').replace(/<\/script/gi,'<\\/script');
const shim=`<script>try{if(location.pathname!=='/'){history.replaceState(null,'','/')}}catch(e){}</script>`;
html=html.replace(m[0],()=>shim+'<script>'+js+'</script>');
html=html.replace('<html lang="en">','<html lang="ko">');
html=html.replace(/<link rel="icon"[^>]*>/,'');
html=html.replace('<title>따라들</title>',`<title>따라들 MVP 시연</title>
    <meta name="claude:search" content="어르신을 위한 AI 도우미 앱 따라들의 MVP 시연 화면입니다. 홈, 대화, 안심, 설정 탭을 눌러 보고, 대화에서 병원 예약을 부탁하면 승인 카드가 뜹니다. 네이비와 코랄 색의 휴대폰 앱 모양입니다. 답변은 데모용 가짜 응답입니다.">`);
html=html.replace('#root {','body{margin:0;background:#0F1B2D}\n      #root { max-width: 430px; margin: 0 auto; box-shadow: 0 0 40px rgba(0,0,0,.4);');
fs.writeFileSync(out,html);console.log(html.length);
