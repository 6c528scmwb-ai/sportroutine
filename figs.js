/* Sportroutine – schematische Schaubilder (Strichfiguren) */
(function(){
const FL=140,L={T:40,TH:32,SH:30,UA:24,FA:22};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Grundposen */
const ST={p:[116,78],t:0,f1:[120,140],f2:[114,140],h1:[121,86],h2:[116,86]};           // Stand, Blick nach rechts
const FR={p:[120,78],t:0,w:10,nf:1,f1:[128,140],f2:[112,140],h1:[134,86],h2:[106,86]};  // Stand frontal
const SU={p:[130,135],t:-90,f1:[162,140],f2:[159,140],h1:[138,138],h2:[136,138],es:-1}; // Rückenlage, Knie auf
const s=(o)=>Object.assign({},ST,o), fr=(o)=>Object.assign({},FR,o), su=(o)=>Object.assign({},SU,o);

/* Plank-Basis */
const PL=(dx,o)=>Object.assign({p:[100+dx,116],t:84,e1:[140,138],e2:[136,138],h1:[162,138],h2:[158,138],f1:[42+dx,138],f2:[44+dx,138]},o||{});
/* Seitstütz-Basis */
const SP=(o)=>Object.assign({e1:[75,134],h1:[88,138],h2:[106,110],f1:[170,138],f2:[168,136]},o);
/* Vierfüßler */
const BD=(o)=>Object.assign({p:[88,108],t:76,k1:[88,140],f1:[60,140],k2:[86,140],f2:[58,140],h1:[128,140],h2:[124,140]},o||{});

const kb=(p,dx,dy)=>['kb',p,dx||0,dy==null?9:dy];
const FIG={
kbdl:{k:[s({p:[94,96],t:60,h1:[128,122],h2:[125,122],pr:[kb('A2'),kb('A1')]}),s({h1:[121,88],h2:[116,88],pr:[kb('A2'),kb('A1')]})]},
rdl:{k:[s({h1:[121,84],h2:[118,84],pr:[['pl','A1']]}),s({p:[102,82],t:75,f1:[118,140],f2:[114,140],h1:[141,118],h2:[139,118],pr:[['pl','A1']]})]},
trapbar:{k:[s({p:[98,100],t:48,h1:[128,122],h2:[125,122],pr:[['pl','A1']]}),s({h1:[119,86],h2:[116,86],pr:[['pl','A1']]})]},
swing:{k:[s({p:[96,92],t:65,f1:[124,140],f2:[116,140],h1:[112,116],h2:[110,116],pr:[kb('A1')]}),s({t:-4,f1:[124,140],f2:[116,140],h1:[162,46],h2:[160,46],pr:[kb('A1',9,0)]})]},
gbridge:{k:[su({h1:[128,128],h2:[126,128],pr:[['db','A1']]}),su({p:[128,112],t:-120,h1:[126,104],h2:[124,104],pr:[['db','A1']]})]},
hthrust:{k:[{p:[122,128],t:-62,f1:[152,140],f2:[150,140],h1:[120,114],h2:[118,114],es:-1,pr:[['bench',36,110,52,30],['pl',['hip',0,-10]]]},
            {p:[124,106],t:-88,f1:[152,140],f2:[150,140],h1:[122,92],h2:[120,92],es:-1,pr:[['bench',36,110,52,30],['pl',['hip',0,-10]]]}]},
hthrust1:{k:[{p:[122,128],t:-62,f1:[152,140],f2:[148,102],h1:[96,118],h2:[94,118],es:-1,pr:[['bench',36,110,52,30]]},
             {p:[124,106],t:-88,f1:[152,140],f2:[156,78],h1:[100,114],h2:[98,114],es:-1,pr:[['bench',36,110,52,30]]}]},
dbrow:{k:[{p:[95,78],t:85,f1:[100,140],f2:[64,110],h1:[134,118],h2:[134,110],pr:[['bench',58,110,84,30],['db','A1']]},
          {p:[95,78],t:85,f1:[100,140],f2:[64,110],h1:[116,90],h2:[134,110],pr:[['bench',58,110,84,30],['db','A1']]}]},
bentrow:{k:[s({p:[104,86],t:45,f1:[118,140],f2:[112,140],h1:[134,104],h2:[131,104],pr:[['db','A1']]}),
            s({p:[104,86],t:45,f1:[118,140],f2:[112,140],h1:[118,82],h2:[115,82],pr:[['db','A1']]})]},
lat:{k:[{p:[110,108],t:-6,f1:[144,138],f2:[141,138],h1:[112,26],h2:[110,26],pr:[['bench',90,112,40,28],['cable',[110,2],'A1'],['grip','A1']]},
        {p:[110,108],t:-6,f1:[144,138],f2:[141,138],h1:[121,64],h2:[119,64],pr:[['bench',90,112,40,28],['cable',[110,2],'A1'],['grip','A1']]}]},
chin:{k:[{p:[118,98],t:0,f1:[96,124],f2:[94,124],h1:[120,16],h2:[118,16],nofloor:1,pr:[['bar',96,146,14],['bench',84,126,34,6]]},
         {p:[118,64],t:0,f1:[96,90],f2:[94,90],h1:[120,16],h2:[118,16],nofloor:1,pr:[['bar',96,146,14],['bench',84,92,34,6]]}]},
crow:{k:[{p:[88,118],t:0,f1:[146,112],f2:[144,112],h1:[134,92],h2:[132,92],pr:[['bench',62,122,50,18],['bench',150,96,4,32],['cable',[204,104],'A1'],['grip','A1']]},
         {p:[88,118],t:0,f1:[146,112],f2:[144,112],h1:[106,98],h2:[104,98],pr:[['bench',62,122,50,18],['bench',150,96,4,32],['cable',[204,104],'A1'],['grip','A1']]}]},
deadbug:{k:[su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[92,90]}),su({f1:[160,104],f2:[190,128],h1:[50,128],h2:[92,90]}),
            su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[92,90]}),su({f1:[190,128],f2:[158,104],h1:[96,90],h2:[50,128]})]},
deadbug2:{k:[su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[92,90]}),su({f1:[160,104],f2:[192,134],h1:[50,128],h2:[92,90]}),
             su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[92,90]}),su({f1:[192,134],f2:[158,104],h1:[96,90],h2:[50,128]})]},
rdlkh:{k:[s({h1:[121,84],h2:[118,84],pr:[['db','A1']]}),s({p:[102,82],t:75,f1:[118,140],f2:[114,140],h1:[141,118],h2:[139,118],pr:[['db','A1']]})]},
sidebend:{k:[fr({h1:[134,84],h2:[108,72],e2:[98,60],pr:[['db','A1']]}),fr({t:14,k1:[129,110],k2:[112,110],h1:[150,94],h2:[106,70],e2:[96,56],pr:[['db','A1']]})]},
hkpress:{k:[s({p:[110,104],f1:[138,140],k2:[110,136],f2:[80,138],h1:[120,64],h2:[118,100],pr:[['db','A1']]}),s({p:[110,104],f1:[138,140],k2:[110,136],f2:[80,138],h1:[114,18],h2:[118,100],pr:[['db','A1']]})]},
chop:{k:[fr({p:[120,80],f1:[134,140],f2:[106,140],h1:[154,30],h2:[152,32],pr:[['bench',214,10,5,130],['band',[214,14],'A1'],['grip','A1']]}),fr({p:[120,80],f1:[134,140],f2:[106,140],h1:[100,96],h2:[102,94],pr:[['bench',214,10,5,130],['band',[214,14],'A1'],['grip','A1']]})]},
renegade:{k:[{p:[96,104],t:76,f1:[40,137],f2:[48,137],h1:[140,140],h2:[136,140],pr:[['db','A1'],['db','A2']]},{p:[96,104],t:76,f1:[40,137],f2:[48,137],h1:[140,140],h2:[126,112],pr:[['db','A1'],['db','A2']]}]},
deadbugkb:{k:[su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),su({f1:[160,104],f2:[190,128],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),
              su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),su({f1:[190,128],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]})]},
deadbugkb2:{k:[su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),su({f1:[160,104],f2:[192,134],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),
               su({f1:[160,104],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]}),su({f1:[192,134],f2:[158,104],h1:[96,90],h2:[94,90],pr:[['db','A1']]})]},
sidek:{k:[SP({p:[110,134],t:-60,k1:[140,138],k2:[138,136],f1:[158,128],f2:[156,126]}),SP({p:[108,120],t:-70,k1:[140,138],k2:[138,136],f1:[158,128],f2:[156,126]})]},
side:{k:[SP({p:[112,134],t:-56}),SP({p:[110,118],t:-72})]},
sidel:{k:[SP({p:[110,118],t:-72}),SP({p:[110,118],t:-72,f2:[174,102]})]},
saw:{k:[PL(0,{pr:[['bench',34,138,16,3]]}),PL(-14,{pr:[['bench',20,138,16,3]]})]},
plank:{k:[PL(0)]},
plankw:{k:[PL(5),PL(-5)]},
push:{k:[{p:[98,100],t:80,h1:[140,138],h2:[136,138],f1:[44,134],f2:[46,134]},{p:[98,124],t:86,e1:[122,126],e2:[120,126],h1:[140,138],h2:[136,138],f1:[44,136],f2:[46,136]}]},
goblet:{k:[s({h1:[132,54],h2:[130,54],pr:[['kbc','A1',4,2]]}),s({p:[100,112],t:22,f1:[122,140],f2:[118,140],h1:[128,88],h2:[126,88],pr:[['kbc','A1',4,2]]})]},
lunge:{k:[s({pr:[['db','A1']]}),s({p:[104,104],t:2,f1:[128,140],k2:[98,136],f2:[70,134],h1:[107,112],h2:[104,112],pr:[['db','A1']]})]},
split:{k:[s({p:[100,84],f1:[128,140],k2:[86,112],f2:[72,140],h1:[103,92],h2:[100,92],pr:[['db','A1']]}),
          s({p:[102,106],f1:[128,140],k2:[96,136],f2:[72,138],h1:[105,114],h2:[102,114],pr:[['db','A1']]})]},
bulg:{k:[s({p:[104,82],t:4,f1:[128,140],k2:[92,110],f2:[62,110],h1:[108,90],h2:[105,90],pr:[['bench',40,112,34,28],['db','A1']]}),
         s({p:[100,108],t:14,f1:[128,140],k2:[90,136],f2:[62,110],h1:[112,114],h2:[109,114],pr:[['bench',40,112,34,28],['db','A1']]})]},
front:{k:[s({e1:[136,48],e2:[134,48],h1:[128,40],h2:[126,40],pr:[['pl','A1',2,0]]}),
          s({p:[100,114],t:18,f1:[122,140],f2:[118,140],e1:[131,84],e2:[129,84],h1:[124,78],h2:[122,78],pr:[['pl','A1',2,0]]})]},
halo:{k:[fr({h1:[100,26],h2:[100,30],pr:[['kbc','A1',0,-7]]}),fr({h1:[122,8],h2:[118,8],pr:[['kbc','A1',0,-7]]}),
         fr({h1:[140,26],h2:[140,30],pr:[['kbc','A1',0,-7]]}),fr({h1:[122,54],h2:[118,54],pr:[['kbc','A1',0,-7]]})]},
standw:{k:[s({f2:[110,138],h2:[118,86],pr:[['db','A2']]}),s({p:[110,82],t:84,f1:[116,140],f2:[52,80],h1:[150,122],h2:[148,122],pr:[['db','A2']]})]},
dbbench:{k:[{p:[140,96],t:-90,f1:[172,140],f2:[168,140],h1:[106,52],h2:[104,52],pr:[['bench',70,100,96,8],['bench',112,108,8,32],['db','A1']]},
            {p:[140,96],t:-90,f1:[172,140],f2:[168,140],e1:[100,108],e2:[98,108],h1:[108,84],h2:[106,84],pr:[['bench',70,100,96,8],['bench',112,108,8,32],['db','A1']]}]},
carry:{k:[s({p:[117,80],f1:[134,140],f2:[100,140],h1:[118,88],h2:[126,84],pr:[kb('A1')]}),s({p:[117,80],f1:[100,140],f2:[134,140],h1:[118,88],h2:[108,84],pr:[kb('A1')]})]},
cpress:{k:[{p:[98,108],t:-4,f1:[134,140],f2:[131,140],h1:[124,64],h2:[122,64],pr:[['bench',84,112,40,28],['bench',78,54,6,58],['grip','A1']]},
           {p:[98,108],t:-4,f1:[134,140],f2:[131,140],h1:[140,64],h2:[138,64],pr:[['bench',84,112,40,28],['bench',78,54,6,58],['grip','A1']]}]},
face:{k:[s({h1:[160,40],h2:[158,40],pr:[['bench',214,10,5,130],['band',[216,32],'A1'],['grip','A1']]}),s({e1:[102,38],e2:[100,38],h1:[124,30],h2:[122,30],pr:[['bench',214,10,5,130],['band',[216,32],'A1'],['grip','A1']]})]},
pallof:{k:[s({e1:[118,64],e2:[116,64],h1:[132,56],h2:[130,56],pr:[['bench',24,10,5,130],['band',[27,56],'A1'],['grip','A1'],['cap','Band zieht von der Seite']]}),
           s({h1:[160,52],h2:[158,52],pr:[['bench',24,10,5,130],['band',[27,56],'A1'],['grip','A1'],['cap','Band zieht von der Seite']]})]},
pallofs:{k:[fr({p:[120,78],f1:[128,140],f2:[112,140],e1:[126,64],e2:[114,64],h1:[120,56],h2:[120,56],pr:[['bench',10,10,5,130],['band',[13,56],'A1'],['grip','A1']]}),
            fr({p:[146,78],f1:[156,140],f2:[138,140],e1:[152,64],e2:[140,64],h1:[146,56],h2:[146,56],pr:[['bench',10,10,5,130],['band',[13,56],'A1'],['grip','A1']]})]},
csrow:{k:[{p:[92,108],t:55,f1:[70,140],f2:[66,140],h1:[126,128],h2:[123,128],pr:[['ln',74,127,132,89],['ln',106,108,106,140],['ln',76,128,76,140],['db','A1']]},
          {p:[92,108],t:55,f1:[70,140],f2:[66,140],h1:[110,104],h2:[107,104],pr:[['ln',74,127,132,89],['ln',106,108,106,140],['ln',76,128,76,140],['db','A1']]}]},
floorp:{k:[su({h1:[96,92],h2:[94,92],pr:[['db','A1']]}),su({e1:[100,137],e2:[98,137],h1:[104,116],h2:[102,116],pr:[['db','A1']]})]},
walk:{k:[fr({p:[120,78],f1:[130,140],f2:[110,140],h1:[134,86],h2:[106,86],pr:[['band',['F1',0,-8],['F2',0,-8]]]}),fr({p:[130,78],f1:[150,140],f2:[114,140],h1:[144,86],h2:[116,86],pr:[['band',['F1',0,-8],['F2',0,-8]]]})]},
abd:{k:[fr({h2:[90,72],h1:[134,86],pr:[['bench',70,10,6,130],['cable',[74,134],'F1']]}),fr({f1:[156,128],h2:[90,72],h1:[134,86],pr:[['bench',70,10,6,130],['cable',[74,134],'F1']]})]},
/* Routinen */
breath:{k:[su({e1:[106,138],e2:[104,138],h1:[124,128],h2:[122,128]}),su({e1:[106,138],e2:[104,138],h1:[124,123],h2:[122,123]})]},
clav:{k:[fr({h1:[126,46],h2:[114,46]}),fr({h1:[127,49],h2:[113,49]})]},
footpump:{k:[{p:[110,135],t:-90,f1:[172,135],f2:[170,135],h1:[118,138],h2:[116,138],es:-1},{p:[110,135],t:-90,f1:[172,135],f2:[170,135],h1:[118,138],h2:[116,138],es:-1,fa:60}]},
tilt:{k:[su({}),su({p:[130,132],t:-86})]},
bridge:{k:[su({}),su({p:[128,112],t:-120,h1:[136,138],h2:[134,138]})]},
birddog:{k:[BD(),BD({h1:[172,94],f2:[28,100],k2:null})]},
openbook:{k:[{p:[130,80],t:-90,nofloor:1,f1:[152,58],f2:[150,56],h1:[96,36],h2:[94,36],pr:[['cap','Ansicht von oben']]},
             {p:[130,80],t:-90,nofloor:1,f1:[152,58],f2:[150,56],h1:[96,124],h2:[94,36],pr:[['cap','Ansicht von oben']]}]},
pullapart:{k:[fr({e1:[129,50],e2:[111,50],h1:[128,58],h2:[112,58],pr:[['band','A1','A2']]}),fr({e1:[150,44],e2:[90,44],h1:[170,46],h2:[70,46],pr:[['band','A1','A2']]})]},
wallangel:{k:[fr({e1:[150,44],e2:[90,44],h1:[150,20],h2:[90,20],pr:[['wallbg']]}),fr({e1:[146,20],e2:[94,20],h1:[128,2],h2:[112,2],pr:[['wallbg']]})]},
tiptoe:{k:[s({}),s({p:[116,71],f1:[120,133],f2:[114,133],fa:58})]},
legswall:{k:[{p:[134,135],t:-90,f1:[138,74],f2:[136,74],e1:[110,138],e2:[108,138],h1:[126,128],h2:[124,128],pr:[['wall',140]]},{p:[134,135],t:-90,f1:[138,74],f2:[136,74],e1:[110,138],e2:[108,138],h1:[126,123],h2:[124,123],pr:[['wall',140]]}]},
kneechest:{k:[su({k1:[118,104],f1:[146,108],f2:[190,136],h1:[118,100],h2:[116,102]}),su({f1:[190,136],k2:[118,104],f2:[146,108],h1:[118,100],h2:[116,102]})]},
hipflex:{k:[{p:[102,104],t:-4,k1:[136,108],f1:[140,140],k2:[96,138],f2:[68,138],h1:[104,92],h2:[102,92]},
            {p:[110,106],t:-6,k1:[140,110],f1:[140,140],k2:[96,138],f2:[68,138],h1:[112,94],h2:[110,94]}]},
fig4:{k:[su({f1:[160,140],k2:[138,112],f2:[148,110]}),su({f1:[148,102],k2:[128,94],f2:[138,92],h1:[130,106],h2:[128,108]})]},
ballglute:{k:[{p:[112,124],t:-35,f1:[160,140],f2:[150,128],h1:[72,138],h2:[70,138],pr:[['ball',112,132,7]]},{p:[118,124],t:-35,f1:[164,140],f2:[156,128],h1:[78,138],h2:[76,138],pr:[['ball',112,132,7]]}]},
ballfoot:{k:[s({f1:[132,129],f2:[112,140],pr:[['ball',140,134,6]]}),s({f1:[148,129],f2:[112,140],pr:[['ball',140,134,6]]})]},
child:{k:[{p:[110,128],t:96,k1:[140,138],f1:[110,140],k2:[138,138],f2:[108,140],h1:[196,138],h2:[192,138]},{p:[110,126],t:94,k1:[140,138],f1:[110,140],k2:[138,138],f2:[108,140],h1:[196,138],h2:[192,138]}]},
rest:{k:[{p:[120,135],t:-90,f1:[182,136],f2:[180,136],h1:[128,138],h2:[126,138],es:-1},{p:[120,134],t:-91,f1:[182,136],f2:[180,136],h1:[128,138],h2:[126,138],es:-1}]},
shcirc:{k:[fr({}),fr({h1:[136,80],h2:[104,80]}),fr({h1:[134,74],h2:[106,74]}),fr({h1:[130,80],h2:[110,80]})]},
hipflexst:{k:[s({p:[104,80],f1:[130,140],f2:[78,140],h1:[106,70],h2:[104,70]}),s({p:[112,84],f1:[130,140],f2:[78,140],h1:[114,74],h2:[112,74]})]}
};
const ALIAS={latc:'lat',pallofh:'pallof'};

/* Geometrie */
function ik(r,t,l1,l2,sg){const dx=t[0]-r[0],dy=t[1]-r[1];let d=Math.hypot(dx,dy)||1;const ux=dx/d,uy=dy/d;
  if(d>=l1+l2)return[[r[0]+ux*l1,r[1]+uy*l1],[r[0]+ux*(l1+l2),r[1]+uy*(l1+l2)]];
  d=Math.max(d,Math.abs(l1-l2)+.5);const a=(l1*l1-l2*l2+d*d)/(2*d),h=Math.sqrt(Math.max(0,l1*l1-a*a));
  return[[r[0]+ux*a-uy*h*sg,r[1]+uy*a+ux*h*sg],t]}
function solve(P){const a=P.t*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),w=P.w||0,px=-dy,py=dx,hip=P.p;
  const nk=[hip[0]+dx*L.T,hip[1]+dy*L.T],sh=[hip[0]+dx*L.T*.92,hip[1]+dy*L.T*.92];
  const hd=[nk[0]+dx*11,nk[1]+dy*11];if(!P.nofloor&&hd[1]>FL-8)hd[1]=FL-8;
  const J={hip,nk,hd,S:sh};
  J.S1=[sh[0]+px*w,sh[1]+py*w];J.S2=[sh[0]-px*w,sh[1]-py*w];J.H1=[hip[0]+px*w*.6,hip[1]+py*w*.6];J.H2=[hip[0]-px*w*.6,hip[1]-py*w*.6];
  for(const i of[1,2]){
    const lf=P['k'+i]?[P['k'+i],P['f'+i]]:ik(J['H'+i],P['f'+i],L.TH,L.SH,P['ks'+i]??P.ks??-1);J['K'+i]=lf[0];J['F'+i]=lf[1];
    const la=P['e'+i]?[P['e'+i],P['h'+i]]:ik(J['S'+i],P['h'+i],L.UA,L.FA,P['es'+i]??P.es??1);J['E'+i]=la[0];J['A'+i]=la[1];
    if(!P.nf){const ux=J['F'+i][0]-J['K'+i][0],uy=J['F'+i][1]-J['K'+i][1],d=Math.hypot(ux,uy)||1;let fx=uy/d,fy=-ux/d;const r=(P.fa||0)*Math.PI/180;
      J['T'+i]=[J['F'+i][0]+(fx*Math.cos(r)-fy*Math.sin(r))*9,J['F'+i][1]+(fx*Math.sin(r)+fy*Math.cos(r))*9]}}
  const pt=v=>typeof v==='string'?J[v]:(Array.isArray(v)&&typeof v[0]==='string')?[J[v[0]][0]+v[1],J[v[0]][1]+v[2]]:v;
  const pr=(P.pr||[]).map(q=>{const o=[q[0]];for(const v of q.slice(1)){if(typeof v==='number'||typeof v==='string'&&o[0]==='cap')o.push(v);else{const p=pt(v);o.push(p[0],p[1])}}return o});
  return{J,pr,nf:!!P.nf,nofloor:!!P.nofloor}}
const cache={};
function frames(k){k=ALIAS[k]||k;return cache[k]||(cache[k]=FIG[k]?FIG[k].k.map(solve):null)}
function lerp(A,B,e){if(e<=0)return A;if(e>=1)return B;const J={};for(const k in A.J){const a=A.J[k],b=B.J[k]||a;J[k]=[a[0]+(b[0]-a[0])*e,a[1]+(b[1]-a[1])*e]}
  const pr=A.pr.map((q,i)=>{const r=B.pr[i];if(!r||r.length!==q.length)return q;return q.map((v,j)=>typeof v==='number'?v+(r[j]-v)*e:v)});return{J,pr,nf:A.nf,nofloor:A.nofloor}}

/* Zeichnen */
const f1=n=>n.toFixed(1),P2=p=>`${f1(p[0])},${f1(p[1])}`;
const BG={ln:1,bench:1,wall:1,wallbg:1,ball:1,bar:1,cable:1};
function prop(q){const[t,a,b,c,d]=q;switch(t){
  case'bench':return`<rect class=eq x="${f1(a)}" y="${f1(b)}" width="${f1(c)}" height="${f1(d)}" rx="2"/>`;
  case'wall':return`<rect class=eq x="${f1(a)}" y="0" width="7" height="${FL}"/>`;
  case'wallbg':return`<rect class=wbg x="60" y="0" width="120" height="${FL}"/>`;
  case'ball':return`<circle class=wt cx="${f1(a)}" cy="${f1(b)}" r="${f1(c)}"/>`;
  case'ln':return`<line class=eqs x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}"/>`;
  case'bar':return`<line class=eqs x1="${f1(a)}" y1="${f1(c)}" x2="${f1(b)}" y2="${f1(c)}"/>`;
  case'cable':return`<line class=cb x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}"/><circle class=wt cx="${f1(a)}" cy="${f1(b)}" r="3.5"/>`;
  case'kb':{const x=a+c,y=b+d;return`<path class=kbh d="M${f1(a-4)},${f1(y-4)} Q${f1(a)},${f1(b-3)} ${f1(a+4)},${f1(y-4)}"/><circle class=wt cx="${f1(x)}" cy="${f1(y)}" r="7"/>`}
  case'kbc':{const x=a+(c||0),y=b+(d||0);return`<circle class=wt cx="${f1(x)}" cy="${f1(y)}" r="7"/>`}
  case'db':return`<rect class=wt x="${f1(a-7)}" y="${f1(b-3)}" width="14" height="6" rx="2"/>`;
  case'pl':return`<circle class=pl cx="${f1(a+(c||0))}" cy="${f1(b+(d||0))}" r="10"/><circle class=wt cx="${f1(a+(c||0))}" cy="${f1(b+(d||0))}" r="2.5"/>`;
  case'band':return`<line class=bnd x1="${f1(a)}" y1="${f1(b)}" x2="${f1(c)}" y2="${f1(d)}"/>`;
  case'grip':return`<circle class=wt cx="${f1(a)}" cy="${f1(b)}" r="3"/>`;
  case'cap':return`<text x="6" y="12" class=cap>${a}</text>`;}return''}
function draw(F,cls){const J=F.J,o=[];
  for(const q of F.pr)if(BG[q[0]])o.push(prop(q));
  if(!F.nofloor)o.push(`<line class=fl x1="4" y1="${FL+1.5}" x2="236" y2="${FL+1.5}"/>`);
  const limb=(i,c)=>{o.push(`<polyline class="${c}" points="${P2(J['H'+i])} ${P2(J['K'+i])} ${P2(J['F'+i])}${J['T'+i]?' '+P2(J['T'+i]):''}"/>`);o.push(`<polyline class="${c}" points="${P2(J['S'+i])} ${P2(J['E'+i])} ${P2(J['A'+i])}"/>`)};
  limb(2,'lb far');
  o.push(`<line class="lb bd" x1="${f1(J.hip[0])}" y1="${f1(J.hip[1])}" x2="${f1(J.nk[0])}" y2="${f1(J.nk[1])}"/>`);
  if(J.S1[0]!==J.S2[0]||J.S1[1]!==J.S2[1])o.push(`<line class="lb bd" x1="${f1(J.S1[0])}" y1="${f1(J.S1[1])}" x2="${f1(J.S2[0])}" y2="${f1(J.S2[1])}"/><line class="lb bd" x1="${f1(J.H1[0])}" y1="${f1(J.H1[1])}" x2="${f1(J.H2[0])}" y2="${f1(J.H2[1])}"/>`);
  o.push(`<circle class=hd cx="${f1(J.hd[0])}" cy="${f1(J.hd[1])}" r="8"/>`);
  limb(1,'lb nr');
  for(const q of F.pr)if(!BG[q[0]])o.push(prop(q));
  return cls?`<g class="${cls}">${o.join('')}</g>`:o.join('')}

function figSVG(k,cls){if(!frames(k))return'';return`<svg class="fig${cls?' '+cls:''}" viewBox="0 0 240 150" role="img" aria-label="Schaubild der Bewegung" data-fig="${ALIAS[k]||k}"></svg>`}
const ease=x=>x<.5?2*x*x:1-((-2*x+2)**2)/2;
let raf=0,last=0;const T0=performance.now();
function staticDraw(el){const fr=frames(el.dataset.fig);if(!fr)return;
  el.innerHTML=fr.length>1&&RM?draw(fr[0],'ghost')+draw(fr[fr.length===2?1:Math.floor(fr.length/2)]):draw(fr[0])}
function loop(now){raf=0;const els=document.querySelectorAll('svg.fig[data-fig]');if(!els.length)return;
  if(now-last>=33){last=now;for(const el of els){const fr=frames(el.dataset.fig);if(!fr||fr.length<2)continue;if(el.closest('details:not([open])'))continue;
    const seg=1.7,n=fr.length,tt=((now-T0)/1000)%(n*seg),i=Math.floor(tt/seg),loc=(tt-i*seg)/seg,a=i%n,b=(i+1)%n;
    el.innerHTML=draw(lerp(fr[a],fr[b],loc<.65?ease(loc/.65):1))}}
  raf=requestAnimationFrame(loop)}
function figInit(){document.querySelectorAll('svg.fig[data-fig]').forEach(staticDraw);if(!RM&&!raf)raf=requestAnimationFrame(loop)}
window.FIGS={figSVG,figInit,has:k=>!!frames(k),keys:()=>Object.keys(FIG)};
})();
