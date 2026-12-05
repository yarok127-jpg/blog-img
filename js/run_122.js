window.__layout=function(C,toks,orig){
const ed=tinymce.editors[0];ed.setContent(orig);
const body=ed.getBody();const doc=body.ownerDocument;
const P=h=>{const d=doc.createElement('div');d.innerHTML=h;return [...d.childNodes]};
const img=n=>'<p>'+toks[n]+'</p>';
const after=(node,html)=>{let ref=node;for(const x of P(html)){ref.parentNode.insertBefore(x,ref.nextSibling);ref=x}return ref};
const before=(node,html)=>{for(const x of P(html))node.parentNode.insertBefore(x,node)};
const iframe=id=>'<iframe width="360" height="640" src="https://www.youtube.com/embed/'+id+'" frameborder="0" allowfullscreen></iframe>';
const isHead=el=>/^H[2-4]$/.test(el.tagName)||(el.tagName==='P'&&(()=>{const b=el.querySelector('b,strong');const t=el.textContent.trim();return b&&t&&b.textContent.trim()===t&&t.length<50})());
const endRe=/━|claude\.ai\/artifact|출강 안내|출강 문의/;
let kids=[...body.children];
let endNode=kids.find(b=>endRe.test(b.textContent));if(endNode){const pv=endNode.previousElementSibling;if(pv&&isHead(pv))endNode=pv;}
const content=endNode?kids.slice(0,kids.indexOf(endNode)):kids;
const heads=content.filter(isHead);
const tables=[...body.querySelectorAll('table')];
const cards=C.cards.slice(1);
const tblCards=cards.filter(n=>/table/.test(n));
const chkCard=cards.find(n=>/check/.test(n));
const stepCards=cards.filter(n=>/steps|diagram/.test(n));
const stopCard=stepCards.length>1?stepCards[stepCards.length-1]:null;
const midCards=stopCard?stepCards.slice(0,-1):stepCards;
let stopEl=content.find(el=>isHead(el)&&/멈추|병원|이럴 땐/.test(el.textContent))||content.find(el=>!isHead(el)&&/병원|진료|멈추/.test(el.textContent));if(stopEl&&!isHead(stopEl)){const pv=stopEl.previousElementSibling;if(pv&&isHead(pv))stopEl=pv;}
// 1) stop card (before stop paragraph's position is preserved by inserting after it)
if(stopCard){if(stopEl)before(stopEl,img(stopCard));else if(endNode)before(endNode,img(stopCard));else body.insertAdjacentHTML('beforeend',img(stopCard))}
// 2) table cards after tables
tblCards.forEach((n,i)=>{const t=tables[Math.min(i,tables.length-1)];if(t)after(t,img(n));else{const h=heads[1]||heads[0];if(h)after(h.nextElementSibling||h,img(n))}});
// 3) first mid card + demos + video1 after first section block
const firstHead=heads[0];
let anchor=firstHead?(firstHead.nextElementSibling||firstHead):content[0];
let demoHtml='';C.demo.forEach(d=>{demoHtml+=img(d[0])+'<p data-ke-size="size14"><em>물리치료사 김윤하 직접 시연 — '+d[1]+' ('+d[0]+')</em></p>'});
demoHtml+=iframe(C.vids[0][2])+'<p data-ke-size="size14"><em>윤해피 셀프 무브먼트 「'+C.vids[0][1]+'」 영상 ('+C.vids[0][0]+')</em></p>';
let ref=anchor;
if(midCards[0])ref=after(ref,img(midCards[0]));
after(ref,demoHtml);
// further mid cards after later heads' blocks
midCards.slice(1).forEach((n,i)=>{const h=heads[i+1];const a=h?(h.nextElementSibling||h):anchor;after(a,img(n))});
// 4) tail before end box
let tail='';
if(chkCard)tail+=img(chkCard);
if(C.chk){tail+='<h3 data-ke-size="size23">'+C.chk[0]+'</h3><p data-ke-size="size16">'+C.chk[1].map(x=>'✅ '+x).join('<br>')+'</p>'+(C.chk[2]?'<p data-ke-size="size16">'+C.chk[2]+'</p>':'')}
if(C.vids[1])tail+=iframe(C.vids[1][2])+'<p data-ke-size="size14"><em>집에서 이어 하기: 윤해피 셀프 무브먼트 「'+C.vids[1][1]+'」 ('+C.vids[1][0]+')</em></p>';
tail+='<h3 data-ke-size="size23">다음 글</h3><p data-ke-size="size16">'+C.next[0]+' → <a href="'+C.next[1]+'">'+C.next[1]+'</a></p>';
if(C.next[2])tail+='<p data-ke-size="size16"><b>'+C.next[2]+'</b></p>';
tail+='<p data-ke-size="size16">글쓴이 — 물리치료사 김윤하(윤해피). 임상 15년, 기업·기관에서 몸 체크 교육을 합니다. 인스타 @yoonhap_py</p>';
const lectureBox='<p data-ke-size="size16">━━━━━━━━━━<br>📮 임직원 몸 체크 교육(60·90·120분) 문의 받습니다.<br>인원 · 희망 월 · 사무직/현장직 세 가지만 남겨 주시면 맞춤 구성과 견적을 보내드립니다.<br>→ 출강 안내: <a href="https://lecture.firstscene.co.kr">https://lecture.firstscene.co.kr</a><br>━━━━━━━━━━</p>';
if(endNode){before(endNode,tail);const rest=[...body.children].slice([...body.children].indexOf(endNode));rest.forEach(b=>{b.innerHTML=b.innerHTML.replace(/https:\/\/claude\.ai\/artifact\/[A-Za-z0-9]+/g,'https://lecture.firstscene.co.kr')});if(!rest.some(b=>b.innerHTML.includes('lecture.firstscene.co.kr')))body.insertAdjacentHTML('beforeend',lectureBox)}
else body.insertAdjacentHTML('beforeend',tail+lectureBox);
body.insertAdjacentHTML('afterbegin',img(C.cards[0]));
ed.setContent(ed.getContent());ed.fire('change');
const c=ed.getContent();
return JSON.stringify({imgs:(c.match(/##_Image/g)||[]).length,iframes:(c.match(/<iframe/g)||[]).length,tables:(c.match(/<table/g)||[]).length,heads:heads.length,stop:!!stopEl,lecture:c.includes('lecture.firstscene.co.kr'),artifact:c.includes('claude.ai/artifact'),len:c.length});
};

window.__done=null;(async()=>{const C={"cards": ["01_cover", "02_steps", "03_table", "04_check", "05_steps"], "demo": [["P6-01", "발바닥 풀기"], ["P6-05", "무릎 펴기"], ["P6-06", "엉덩이 스트레칭"], ["P3-07", "어깨 으쓱하기"]], "vids": [["P6-01", "발바닥 풀기", "M-8Zf2Jjssc"], ["P6-05", "무릎 펴기", "kKpp393u5UA"]], "chk": ["우리 기관은 몇 개 해당되나요?", ["하루에 여러 번 들고 옮긴다", "교육이 사무직 자료 그대로다", "쉬는 시간 루틴이 없다", "교육 전후를 비교한 적 없다", "침대 높이·발 위치를 다룬 적 없다"], "두 개 이상이면 현장형 구성이 맞습니다."], "next": ["조사와 교육을 같이 잡는 순서", "https://simdan.tistory.com/124", "우리 기관에서 가장 자주 하는 동작 하나를 댓글로 남겨 주세요."], "base": "https://raw.githubusercontent.com/yarok127-jpg/blog-img/main/t122/"};const sleep=ms=>new Promise(r=>setTimeout(r,ms));
for(let t=0;t<40&&!(window.tinymce&&tinymce.editors[0]&&tinymce.editors[0].getBody()&&tinymce.editors[0].getContent().length>50);t++)await sleep(500);
const ed=tinymce.editors[0];const orig=ed.getContent();window.__orig=orig;if(orig.includes('##_Image'))return 'HAS IMAGES';
const toks={};async function up(name){const r=await fetch(C.base+name+'.jpg');if(!r.ok)return null;const b=await r.blob();ed.setContent('');ed.focus();const f=new File([b],name+'.jpg',{type:'image/jpeg'});const dt=new DataTransfer();dt.items.add(f);ed.getBody().dispatchEvent(new ClipboardEvent('paste',{clipboardData:dt,bubbles:true,cancelable:true}));for(let t=0;t<60;t++){await sleep(500);const m=ed.getContent().match(/\[##_Image\|[^\]]*?_##\]/);if(m)return m[0]}return null}
for(const n of [...C.cards,...C.demo.map(d=>d[0])]){toks[n]=await up(n);if(!toks[n]){ed.setContent(orig);return 'upload fail '+n}}
window.__toks=toks;return window.__layout(C,toks,orig)})().then(r=>window.__done=r,e=>{window.__done='ERR '+e;try{tinymce.editors[0].setContent(window.__orig)}catch(x){}});"started"