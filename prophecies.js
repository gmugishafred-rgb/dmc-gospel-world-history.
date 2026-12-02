/* DMC Prophecies study tab — Scripture references and interpretation notes. */
(function(){
"use strict";
const prophecies=[
{t:"Messiya avuka i Betelehemu",c:"Byasohoye muri Kristo",p:"Mika 5:2",f:"Matayo 2:1–6; Luka 2:1–7",d:"Mika yavuze ko umutegetsi wa Isirayeli azaturuka i Betelehemu. Ubutumwa Bwiza buhuza ivuka rya Yesu n'uyu murongo.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umwana w'isugi azabyara",c:"Byasohoye muri Kristo",p:"Yesaya 7:14",f:"Matayo 1:18–23",d:"Matayo asubiramo Yesaya mu gusobanura ivuka rya Yesu. Uko Yesaya 7:14 yumvikanaga mu bihe byawo ni ingingo yigwaho n'abasobanuzi.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umucyo ukomeye uzabonekera i Galilaya",c:"Byasohoye muri Kristo",p:"Yesaya 9:1–2",f:"Matayo 4:12–16",d:"Matayo abona umurimo wa Yesu mu Galilaya nk'isohozwa ry'aya magambo y'umucyo ku bari mu mwijima.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umugaragu w'Imana ubabazwa",c:"Byasohoye muri Kristo",p:"Yesaya 52:13–53:12",f:"Ibyakozwe 8:32–35; 1 Petero 2:22–25",d:"Abakristo benshi basobanura indirimbo y'umugaragu ubabazwa nk'igaragaza umurimo wa Yesu, wapfuye azira abandi.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umwami aje yicaye ku ndogobe",c:"Byasohoye muri Kristo",p:"Zekariya 9:9",f:"Matayo 21:1–11; Yohana 12:12–16",d:"Kwinjira kwa Yesu i Yerusalemu ku ndogobe guhuzwa n'ishusho y'umwami wicisha bugufi.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umugambanyi agurishwa ibiceri by'ifeza",c:"Byasohoye / isano yigwaho",p:"Zekariya 11:12–13",f:"Matayo 26:14–16; 27:3–10",d:"Matayo ahuza ibiceri mirongo itatu n'ibyabaye kuri Yuda. Imikoreshereze y'uyu murongo n'uburyo bwo kuwuhuza n'inkuru ya Yuda biraganirwaho mu busobanuro bwa Bibiliya.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Imyambaro ye bagabana ubufindo",c:"Byasohoye muri Kristo",p:"Zaburi 22:18",f:"Yohana 19:23–24",d:"Yohana avuga ko abasirikare bagabanye imyambaro ya Yesu, agahuza ibyo bakoze na Zaburi 22.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Ntibazavuna amagufwa ye",c:"Byasohoye muri Kristo",p:"Kuva 12:46; Zaburi 34:20",f:"Yohana 19:31–36",d:"Yohana ahuza kutavunika kw'amagufwa ya Yesu n'amashusho y'Isezerano rya Kera ajyanye n'umwana w'intama wa Pasika n'umurinzi w'umukiranutsi.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Azazuka kandi ntazarekwa mu gituro",c:"Byasohoye muri Kristo",p:"Zaburi 16:10",f:"Ibyakozwe 2:25–32; 13:35–37",d:"Petero na Pawulo basobanura iyi Zaburi mu gutangaza izuka rya Yesu.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Umwuka azasukwa ku bantu",c:"Byatangiye gusohora",p:"Yoweli 2:28–32",f:"Ibyakozwe 2:1–21",d:"Petero asobanura ibyabaye kuri Pentekote nk'isohozwa ry'ibyavuzwe na Yoweli. Abakristo batandukanye bagira n'uburyo basobanura uko isohozwa rikomeza.",s:"Isezerano rya Kera → Isezerano Rishya"},
{t:"Ubutumwa bwiza buzagezwa ku mahanga",c:"Birakomeje",p:"Yesaya 49:6; Matayo 24:14",f:"Matayo 28:18–20; Ibyakozwe 1:8",d:"Yesu yategetse abigishwa guhindura abantu bo mu mahanga yose abigishwa. Itorero rikomeza uyu murimo.",s:"Inshingano y'Itorero"},
{t:"Abantu bazumva intambara n'ibihuha by'intambara",c:"Ikimenyetso Yesu yavuze",p:"Matayo 24:4–8",f:"Mariko 13:5–8; Luka 21:8–11",d:"Yesu yavuze ko intambara, inzara n'imitingito bitagomba guhita byitirirwa imperuka; yabigereranyije n'intangiriro y'imibabaro.",s:"Ibyo Yesu yigishije ku bihe bizaza"},
{t:"Ubutumwa bwiza buzabwirizwa mu isi yose",c:"Birakomeje / ibisobanuro biratandukanye",p:"Matayo 24:14",f:"Matayo 28:19–20; Ibyahishuwe 7:9–10",d:"Abakristo benshi babona ko kwamamaza ubutumwa ku mahanga ari umurimo ukomeje. Uko iki kimenyetso gifitanye isano n'igihe cy'imperuka bisobanurwa mu buryo butandukanye.",s:"Ibyo Yesu yigishije ku bihe bizaza"},
{t:"Kugaruka kwa Yesu",c:"Abakristo baracyategereje",p:"Daniyeli 7:13–14; Matayo 24:30–31",f:"Ibyakozwe 1:9–11; 1 Abatesalonike 4:16–17",d:"Isezerano Rishya ryigisha ko Yesu azagaruka. Amatorero yemera iri shingiro, ariko hari ibyo atumvikanaho ku rutonde n'igihe cy'ibyabaye.",s:"Ibyiringiro by'Itorero"},
{t:"Izuka ry'abapfuye n'urubanza",c:"Abakristo baracyategereje",p:"Daniyeli 12:2; Yohana 5:28–29",f:"1 Abakorinto 15:20–26; Ibyahishuwe 20:11–15",d:"Bibiliya yigisha izuka n'urubanza rw'Imana. Ibisobanuro birambuye ku bihe n'uko bizakurikirana biratandukanye mu matorero.",s:"Ibyiringiro by'Itorero"},
{t:"Ijuru rishya n'isi nshya",c:"Abakristo baracyategereje",p:"Yesaya 65:17; 66:22",f:"2 Petero 3:13; Ibyahishuwe 21:1–5",d:"Ibyahishuwe bishushanya kuremwa bundi bushya, aho Imana izabana n'abantu kandi urupfu n'agahinda bitazongera kubaho.",s:"Ibyiringiro by'Itorero"},
{t:"Abantu bo mu mahanga yose basenga Imana",c:"Ishusho y'ubwami bw'Imana",p:"Yesaya 2:2–4; 56:6–8",f:"Ibyahishuwe 7:9–10",d:"Abahanuzi bavuga amahanga aza gusenga Imana; Ibyahishuwe bigaragaza imbaga y'abantu bo mu mahanga yose imbere y'Intebe y'Imana.",s:"Ibyiringiro by'Itorero"}
];
const root=document.getElementById("propheciesList");
if(!root)return;
const search=document.getElementById("prophecySearch"),filter=document.getElementById("prophecyFilter"),count=document.getElementById("prophecyCount");
function esc(v){return String(v).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));}
function render(){
 const q=(search.value||"").toLocaleLowerCase();
 const cat=filter.value;
 const rows=prophecies.filter(x=>(cat==="all"||x.c===cat)&&[x.t,x.c,x.p,x.f,x.d,x.s].join(" ").toLocaleLowerCase().includes(q));
 count.textContent=rows.length+" / "+prophecies.length+" ubuhanuzi";
 root.innerHTML=rows.map(x=>'<article class="card"><span class="tag">'+esc(x.c)+'</span><h3 style="margin-top:9px">'+esc(x.t)+'</h3><p><b>Ubuhanuzi:</b> '+esc(x.p)+'</p><p><b>Isohozwa / aho buvugwa:</b> '+esc(x.f)+'</p><p>'+esc(x.d)+'</p><p class="muted">'+esc(x.s)+'</p></article>').join("")||'<p class="muted">Nta buhanuzi buhuye n'ibyo washakishije.</p>';
}
search.addEventListener("input",render);filter.addEventListener("change",render);render();
})();