if(!document.querySelector('#layout-stage')){const stage=document.createElement('main');stage.id='layout-stage';stage.setAttribute('aria-label','Asset Library');document.body.replaceChildren(stage);document.title='ASSET LIBRARY · Brand Identity';}
const SOURCE_WIDTH = 668.6640000000001;
const SOURCE_HEIGHT = 93.30700000000002;
const SOURCE_SEGMENTS = [["m", [662.503, 0.0]], ["l", [103.875, 0.0]], ["c", [78.03, 0.0], [73.328, 5.106], [62.593, 15.841]], ["l", [0.0, 78.434]], ["c", [-11.099, 89.533], [-1.601, 93.307], [6.161, 93.307]], ["l", [576.881, 93.307]], ["c", [591.725, 93.307], [603.393, 80.144], [605.027, 78.51]], ["l", [668.664, 14.873]], ["c", [674.152, 9.385], [670.265, 0.0], [662.503, 0.0]]];
const SILVER_STOPS = [{"offset": "0.0000000", "stop-color": "rgb(95,91,138)"}, {"offset": "0.0035403", "stop-color": "rgb(97,94,140)"}, {"offset": "0.0070807", "stop-color": "rgb(100,96,142)"}, {"offset": "0.0106210", "stop-color": "rgb(102,99,143)"}, {"offset": "0.0141613", "stop-color": "rgb(105,101,145)"}, {"offset": "0.0177016", "stop-color": "rgb(107,104,147)"}, {"offset": "0.0212420", "stop-color": "rgb(110,106,149)"}, {"offset": "0.0247823", "stop-color": "rgb(112,109,151)"}, {"offset": "0.0283226", "stop-color": "rgb(115,112,153)"}, {"offset": "0.0318630", "stop-color": "rgb(117,114,154)"}, {"offset": "0.0354033", "stop-color": "rgb(120,117,156)"}, {"offset": "0.0389436", "stop-color": "rgb(122,119,158)"}, {"offset": "0.0424839", "stop-color": "rgb(125,122,160)"}, {"offset": "0.0460243", "stop-color": "rgb(127,124,162)"}, {"offset": "0.0495646", "stop-color": "rgb(130,127,164)"}, {"offset": "0.0531049", "stop-color": "rgb(132,129,165)"}, {"offset": "0.0566453", "stop-color": "rgb(135,132,167)"}, {"offset": "0.0601856", "stop-color": "rgb(137,135,169)"}, {"offset": "0.0637259", "stop-color": "rgb(140,137,171)"}, {"offset": "0.0672662", "stop-color": "rgb(142,140,173)"}, {"offset": "0.0708066", "stop-color": "rgb(145,142,175)"}, {"offset": "0.0743469", "stop-color": "rgb(147,145,176)"}, {"offset": "0.0778872", "stop-color": "rgb(150,147,178)"}, {"offset": "0.0814275", "stop-color": "rgb(152,150,180)"}, {"offset": "0.0849679", "stop-color": "rgb(155,153,182)"}, {"offset": "0.0885082", "stop-color": "rgb(157,155,184)"}, {"offset": "0.0920485", "stop-color": "rgb(160,158,186)"}, {"offset": "0.0955889", "stop-color": "rgb(162,160,187)"}, {"offset": "0.0991292", "stop-color": "rgb(165,163,189)"}, {"offset": "0.1026695", "stop-color": "rgb(167,165,191)"}, {"offset": "0.1062098", "stop-color": "rgb(170,168,193)"}, {"offset": "0.1097502", "stop-color": "rgb(172,170,195)"}, {"offset": "0.1132905", "stop-color": "rgb(175,173,196)"}, {"offset": "0.1168308", "stop-color": "rgb(177,176,198)"}, {"offset": "0.1203712", "stop-color": "rgb(180,178,200)"}, {"offset": "0.1239115", "stop-color": "rgb(182,181,202)"}, {"offset": "0.1274518", "stop-color": "rgb(185,183,204)"}, {"offset": "0.1309921", "stop-color": "rgb(187,186,206)"}, {"offset": "0.1345325", "stop-color": "rgb(190,188,207)"}, {"offset": "0.1380728", "stop-color": "rgb(192,191,209)"}, {"offset": "0.1416131", "stop-color": "rgb(195,194,211)"}, {"offset": "0.1451535", "stop-color": "rgb(197,196,213)"}, {"offset": "0.1486938", "stop-color": "rgb(200,199,215)"}, {"offset": "0.1522341", "stop-color": "rgb(202,201,217)"}, {"offset": "0.1557744", "stop-color": "rgb(205,204,218)"}, {"offset": "0.1593148", "stop-color": "rgb(207,206,220)"}, {"offset": "0.1628551", "stop-color": "rgb(210,209,222)"}, {"offset": "0.1663954", "stop-color": "rgb(212,211,224)"}, {"offset": "0.1699357", "stop-color": "rgb(215,214,226)"}, {"offset": "0.1734761", "stop-color": "rgb(217,217,228)"}, {"offset": "0.1770164", "stop-color": "rgb(220,219,229)"}, {"offset": "0.1805567", "stop-color": "rgb(222,222,231)"}, {"offset": "0.1840971", "stop-color": "rgb(225,224,233)"}, {"offset": "0.1876374", "stop-color": "rgb(227,227,235)"}, {"offset": "0.1911777", "stop-color": "rgb(230,229,237)"}, {"offset": "0.1947180", "stop-color": "rgb(232,232,239)"}, {"offset": "0.1982584", "stop-color": "rgb(235,235,240)"}, {"offset": "0.2017987", "stop-color": "rgb(237,237,242)"}, {"offset": "0.2053390", "stop-color": "rgb(240,240,244)"}, {"offset": "0.2088794", "stop-color": "rgb(242,242,246)"}, {"offset": "0.2124197", "stop-color": "rgb(245,245,248)"}, {"offset": "0.2159600", "stop-color": "rgb(247,247,250)"}, {"offset": "0.2195003", "stop-color": "rgb(250,250,251)"}, {"offset": "0.2230407", "stop-color": "rgb(252,252,253)"}, {"offset": "0.2265810", "stop-color": "rgb(255,255,255)"}, {"offset": "0.2265810", "stop-color": "rgb(255,255,255)"}, {"offset": "0.2301558", "stop-color": "rgb(252,252,253)"}, {"offset": "0.2337306", "stop-color": "rgb(250,249,252)"}, {"offset": "0.2373054", "stop-color": "rgb(247,246,250)"}, {"offset": "0.2408802", "stop-color": "rgb(245,243,248)"}, {"offset": "0.2444550", "stop-color": "rgb(243,240,247)"}, {"offset": "0.2480298", "stop-color": "rgb(240,237,245)"}, {"offset": "0.2516046", "stop-color": "rgb(238,234,244)"}, {"offset": "0.2551794", "stop-color": "rgb(235,231,242)"}, {"offset": "0.2587542", "stop-color": "rgb(233,228,240)"}, {"offset": "0.2623290", "stop-color": "rgb(230,225,239)"}, {"offset": "0.2659038", "stop-color": "rgb(228,222,237)"}, {"offset": "0.2694786", "stop-color": "rgb(226,219,236)"}, {"offset": "0.2730534", "stop-color": "rgb(223,216,234)"}, {"offset": "0.2766282", "stop-color": "rgb(221,213,233)"}, {"offset": "0.2802030", "stop-color": "rgb(219,211,231)"}, {"offset": "0.2837777", "stop-color": "rgb(216,208,229)"}, {"offset": "0.2873525", "stop-color": "rgb(214,205,228)"}, {"offset": "0.2909273", "stop-color": "rgb(212,202,226)"}, {"offset": "0.2945021", "stop-color": "rgb(209,199,225)"}, {"offset": "0.2980769", "stop-color": "rgb(207,197,224)"}, {"offset": "0.3016517", "stop-color": "rgb(205,194,222)"}, {"offset": "0.3052265", "stop-color": "rgb(203,191,221)"}, {"offset": "0.3088013", "stop-color": "rgb(201,189,219)"}, {"offset": "0.3123761", "stop-color": "rgb(198,186,218)"}, {"offset": "0.3159509", "stop-color": "rgb(196,183,216)"}, {"offset": "0.3195257", "stop-color": "rgb(194,181,215)"}, {"offset": "0.3231005", "stop-color": "rgb(192,178,213)"}, {"offset": "0.3266753", "stop-color": "rgb(190,175,212)"}, {"offset": "0.3302501", "stop-color": "rgb(188,173,211)"}, {"offset": "0.3338249", "stop-color": "rgb(186,170,209)"}, {"offset": "0.3373997", "stop-color": "rgb(184,168,208)"}, {"offset": "0.3409745", "stop-color": "rgb(181,165,207)"}, {"offset": "0.3445493", "stop-color": "rgb(179,163,205)"}, {"offset": "0.3481241", "stop-color": "rgb(177,160,204)"}, {"offset": "0.3516989", "stop-color": "rgb(175,158,203)"}, {"offset": "0.3552737", "stop-color": "rgb(173,156,201)"}, {"offset": "0.3588485", "stop-color": "rgb(172,153,200)"}, {"offset": "0.3624233", "stop-color": "rgb(170,151,199)"}, {"offset": "0.3659981", "stop-color": "rgb(168,149,198)"}, {"offset": "0.3695729", "stop-color": "rgb(166,146,196)"}, {"offset": "0.3731477", "stop-color": "rgb(164,144,195)"}, {"offset": "0.3767225", "stop-color": "rgb(162,142,194)"}, {"offset": "0.3802973", "stop-color": "rgb(160,140,193)"}, {"offset": "0.3838721", "stop-color": "rgb(159,138,192)"}, {"offset": "0.3874469", "stop-color": "rgb(157,135,190)"}, {"offset": "0.3910217", "stop-color": "rgb(155,133,189)"}, {"offset": "0.3945965", "stop-color": "rgb(154,131,188)"}, {"offset": "0.3981712", "stop-color": "rgb(152,129,187)"}, {"offset": "0.4017460", "stop-color": "rgb(150,127,186)"}, {"offset": "0.4053208", "stop-color": "rgb(149,125,185)"}, {"offset": "0.4088956", "stop-color": "rgb(147,123,184)"}, {"offset": "0.4124704", "stop-color": "rgb(146,122,183)"}, {"offset": "0.4160452", "stop-color": "rgb(144,120,182)"}, {"offset": "0.4196200", "stop-color": "rgb(143,118,181)"}, {"offset": "0.4231948", "stop-color": "rgb(141,116,180)"}, {"offset": "0.4267696", "stop-color": "rgb(140,115,179)"}, {"offset": "0.4303444", "stop-color": "rgb(139,113,178)"}, {"offset": "0.4339192", "stop-color": "rgb(137,112,178)"}, {"offset": "0.4374940", "stop-color": "rgb(136,110,177)"}, {"offset": "0.4410688", "stop-color": "rgb(135,109,176)"}, {"offset": "0.4446436", "stop-color": "rgb(134,108,175)"}, {"offset": "0.4482184", "stop-color": "rgb(133,107,175)"}, {"offset": "0.4517932", "stop-color": "rgb(133,106,174)"}, {"offset": "0.4553680", "stop-color": "rgb(132,105,174)"}, {"offset": "0.4553680", "stop-color": "rgb(132,105,174)"}, {"offset": "0.4591306", "stop-color": "rgb(132,105,174)"}, {"offset": "0.4628931", "stop-color": "rgb(133,106,174)"}, {"offset": "0.4666557", "stop-color": "rgb(133,106,175)"}, {"offset": "0.4704182", "stop-color": "rgb(134,107,175)"}, {"offset": "0.4741808", "stop-color": "rgb(134,108,176)"}, {"offset": "0.4779434", "stop-color": "rgb(135,109,176)"}, {"offset": "0.4817059", "stop-color": "rgb(136,110,177)"}, {"offset": "0.4854685", "stop-color": "rgb(137,111,177)"}, {"offset": "0.4892311", "stop-color": "rgb(138,112,178)"}, {"offset": "0.4929936", "stop-color": "rgb(139,114,179)"}, {"offset": "0.4967562", "stop-color": "rgb(140,115,179)"}, {"offset": "0.5005188", "stop-color": "rgb(141,117,180)"}, {"offset": "0.5042813", "stop-color": "rgb(143,118,181)"}, {"offset": "0.5080439", "stop-color": "rgb(144,120,182)"}, {"offset": "0.5118064", "stop-color": "rgb(145,121,183)"}, {"offset": "0.5155690", "stop-color": "rgb(147,123,184)"}, {"offset": "0.5193316", "stop-color": "rgb(148,125,185)"}, {"offset": "0.5230941", "stop-color": "rgb(150,127,186)"}, {"offset": "0.5268567", "stop-color": "rgb(151,128,187)"}, {"offset": "0.5306192", "stop-color": "rgb(153,130,188)"}, {"offset": "0.5343818", "stop-color": "rgb(154,132,189)"}, {"offset": "0.5381444", "stop-color": "rgb(156,134,190)"}, {"offset": "0.5419069", "stop-color": "rgb(158,136,191)"}, {"offset": "0.5456695", "stop-color": "rgb(159,138,192)"}, {"offset": "0.5494321", "stop-color": "rgb(161,141,193)"}, {"offset": "0.5531946", "stop-color": "rgb(163,143,194)"}, {"offset": "0.5569572", "stop-color": "rgb(165,145,196)"}, {"offset": "0.5607197", "stop-color": "rgb(167,147,197)"}, {"offset": "0.5644823", "stop-color": "rgb(169,150,198)"}, {"offset": "0.5682449", "stop-color": "rgb(171,152,199)"}, {"offset": "0.5720074", "stop-color": "rgb(173,154,201)"}, {"offset": "0.5757700", "stop-color": "rgb(175,157,202)"}, {"offset": "0.5795326", "stop-color": "rgb(177,159,203)"}, {"offset": "0.5832951", "stop-color": "rgb(179,162,205)"}, {"offset": "0.5870577", "stop-color": "rgb(181,165,206)"}, {"offset": "0.5908202", "stop-color": "rgb(183,167,208)"}, {"offset": "0.5945828", "stop-color": "rgb(185,170,209)"}, {"offset": "0.5983454", "stop-color": "rgb(187,173,210)"}, {"offset": "0.6021079", "stop-color": "rgb(190,175,212)"}, {"offset": "0.6058705", "stop-color": "rgb(192,178,213)"}, {"offset": "0.6096331", "stop-color": "rgb(194,181,215)"}, {"offset": "0.6133956", "stop-color": "rgb(197,184,216)"}, {"offset": "0.6171582", "stop-color": "rgb(199,187,218)"}, {"offset": "0.6209208", "stop-color": "rgb(201,190,220)"}, {"offset": "0.6246833", "stop-color": "rgb(204,192,221)"}, {"offset": "0.6284459", "stop-color": "rgb(206,195,223)"}, {"offset": "0.6322084", "stop-color": "rgb(209,198,224)"}, {"offset": "0.6359710", "stop-color": "rgb(211,202,226)"}, {"offset": "0.6397336", "stop-color": "rgb(214,205,228)"}, {"offset": "0.6434961", "stop-color": "rgb(216,208,230)"}, {"offset": "0.6472587", "stop-color": "rgb(219,211,231)"}, {"offset": "0.6510212", "stop-color": "rgb(221,214,233)"}, {"offset": "0.6547838", "stop-color": "rgb(224,217,235)"}, {"offset": "0.6585464", "stop-color": "rgb(227,221,236)"}, {"offset": "0.6623089", "stop-color": "rgb(230,224,238)"}, {"offset": "0.6660715", "stop-color": "rgb(232,227,240)"}, {"offset": "0.6698341", "stop-color": "rgb(235,231,242)"}, {"offset": "0.6735966", "stop-color": "rgb(238,234,244)"}, {"offset": "0.6773592", "stop-color": "rgb(241,237,246)"}, {"offset": "0.6811217", "stop-color": "rgb(243,241,247)"}, {"offset": "0.6848843", "stop-color": "rgb(246,244,249)"}, {"offset": "0.6886469", "stop-color": "rgb(249,248,251)"}, {"offset": "0.6924094", "stop-color": "rgb(252,251,253)"}, {"offset": "0.6961720", "stop-color": "rgb(255,255,255)"}, {"offset": "0.6961720", "stop-color": "rgb(255,255,255)"}, {"offset": "0.7009193", "stop-color": "rgb(252,252,253)"}, {"offset": "0.7056666", "stop-color": "rgb(250,250,251)"}, {"offset": "0.7104139", "stop-color": "rgb(247,247,250)"}, {"offset": "0.7151612", "stop-color": "rgb(245,245,248)"}, {"offset": "0.7199086", "stop-color": "rgb(242,242,246)"}, {"offset": "0.7246559", "stop-color": "rgb(240,240,244)"}, {"offset": "0.7294032", "stop-color": "rgb(237,237,242)"}, {"offset": "0.7341505", "stop-color": "rgb(235,235,240)"}, {"offset": "0.7388978", "stop-color": "rgb(232,232,239)"}, {"offset": "0.7436451", "stop-color": "rgb(230,229,237)"}, {"offset": "0.7483924", "stop-color": "rgb(227,227,235)"}, {"offset": "0.7531397", "stop-color": "rgb(225,224,233)"}, {"offset": "0.7578871", "stop-color": "rgb(222,222,231)"}, {"offset": "0.7626344", "stop-color": "rgb(220,219,229)"}, {"offset": "0.7673817", "stop-color": "rgb(217,217,228)"}, {"offset": "0.7721290", "stop-color": "rgb(215,214,226)"}, {"offset": "0.7768763", "stop-color": "rgb(212,211,224)"}, {"offset": "0.7816236", "stop-color": "rgb(210,209,222)"}, {"offset": "0.7863709", "stop-color": "rgb(207,206,220)"}, {"offset": "0.7911183", "stop-color": "rgb(205,204,218)"}, {"offset": "0.7958656", "stop-color": "rgb(202,201,217)"}, {"offset": "0.8006129", "stop-color": "rgb(200,199,215)"}, {"offset": "0.8053602", "stop-color": "rgb(197,196,213)"}, {"offset": "0.8101075", "stop-color": "rgb(195,194,211)"}, {"offset": "0.8148548", "stop-color": "rgb(192,191,209)"}, {"offset": "0.8196021", "stop-color": "rgb(190,188,207)"}, {"offset": "0.8243494", "stop-color": "rgb(187,186,206)"}, {"offset": "0.8290967", "stop-color": "rgb(185,183,204)"}, {"offset": "0.8338441", "stop-color": "rgb(182,181,202)"}, {"offset": "0.8385914", "stop-color": "rgb(180,178,200)"}, {"offset": "0.8433387", "stop-color": "rgb(177,176,198)"}, {"offset": "0.8480860", "stop-color": "rgb(175,173,196)"}, {"offset": "0.8528333", "stop-color": "rgb(172,170,195)"}, {"offset": "0.8575806", "stop-color": "rgb(170,168,193)"}, {"offset": "0.8623279", "stop-color": "rgb(167,165,191)"}, {"offset": "0.8670753", "stop-color": "rgb(165,163,189)"}, {"offset": "0.8718226", "stop-color": "rgb(162,160,187)"}, {"offset": "0.8765699", "stop-color": "rgb(160,158,186)"}, {"offset": "0.8813172", "stop-color": "rgb(157,155,184)"}, {"offset": "0.8860645", "stop-color": "rgb(155,153,182)"}, {"offset": "0.8908118", "stop-color": "rgb(152,150,180)"}, {"offset": "0.8955591", "stop-color": "rgb(150,147,178)"}, {"offset": "0.9003064", "stop-color": "rgb(147,145,176)"}, {"offset": "0.9050537", "stop-color": "rgb(145,142,175)"}, {"offset": "0.9098011", "stop-color": "rgb(142,140,173)"}, {"offset": "0.9145484", "stop-color": "rgb(140,137,171)"}, {"offset": "0.9192957", "stop-color": "rgb(137,135,169)"}, {"offset": "0.9240430", "stop-color": "rgb(135,132,167)"}, {"offset": "0.9287903", "stop-color": "rgb(132,129,165)"}, {"offset": "0.9335376", "stop-color": "rgb(130,127,164)"}, {"offset": "0.9382849", "stop-color": "rgb(127,124,162)"}, {"offset": "0.9430323", "stop-color": "rgb(125,122,160)"}, {"offset": "0.9477796", "stop-color": "rgb(122,119,158)"}, {"offset": "0.9525269", "stop-color": "rgb(120,117,156)"}, {"offset": "0.9572742", "stop-color": "rgb(117,114,154)"}, {"offset": "0.9620215", "stop-color": "rgb(115,112,153)"}, {"offset": "0.9667688", "stop-color": "rgb(112,109,151)"}, {"offset": "0.9715161", "stop-color": "rgb(110,106,149)"}, {"offset": "0.9762634", "stop-color": "rgb(107,104,147)"}, {"offset": "0.9810108", "stop-color": "rgb(105,101,145)"}, {"offset": "0.9857581", "stop-color": "rgb(102,99,143)"}, {"offset": "0.9905054", "stop-color": "rgb(100,96,142)"}, {"offset": "0.9952527", "stop-color": "rgb(97,94,140)"}, {"offset": "1.0000000", "stop-color": "rgb(95,91,138)"}];
const NS='http://www.w3.org/2000/svg';
function svgElement(tag,attrs={}){const el=document.createElementNS(NS,tag);for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);return el;}
function makePlaque(link,id){
 const svg=svgElement('svg',{'aria-hidden':'true',class:'plaque-art',preserveAspectRatio:'none'});
 const defs=svgElement('defs');const gradient=svgElement('linearGradient',{id:'silver-'+id,x1:0,y1:0,x2:1,y2:0});
 for(const stop of SILVER_STOPS)gradient.append(svgElement('stop',stop));defs.append(gradient);
 const path=svgElement('path',{fill:'#35204f',stroke:'url(#silver-'+id+')','stroke-width':1.25,'vector-effect':'non-scaling-stroke'});
 svg.append(defs,path);link.prepend(svg);window.DSButtonColourB(path);
 return ()=>{const w=link.offsetWidth,h=link.offsetHeight,scale=(h-8)/SOURCE_HEIGHT,nw=(w-16)/scale;
 const map=x=>x<SOURCE_WIDTH/2?x:nw-(SOURCE_WIDTH-x);
 const d=SOURCE_SEGMENTS.map(([op,...pts])=>op.toUpperCase()+pts.map(([x,y])=>map(x).toFixed(4)+' '+y).join(' ')).join(' ')+' Z';
 svg.setAttribute('viewBox',`0 0 ${w} ${h}`);path.setAttribute('d',d);path.setAttribute('transform',`translate(8 4) scale(${scale})`);
 };
}


 function makeDownloadZip(files){
  const encoder=new TextEncoder(),parts=[],central=[];let offset=0,centralSize=0;
  function crc32(bytes){let crc=0xffffffff;for(const value of bytes){crc^=value;for(let bit=0;bit<8;bit++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}return(crc^0xffffffff)>>>0;}
  const used=new Set();
  for(const file of files){
   let name=file.name.replace(/[\\/]/g,'_'),n=2;const original=name;while(used.has(name)){const dot=original.lastIndexOf('.');name=dot>0?original.slice(0,dot)+' ('+n+++')'+original.slice(dot):original+' ('+n+++')';}used.add(name);
   const bytes=file.bytes,label=encoder.encode(name),crc=crc32(bytes),header=new Uint8Array(30),h=new DataView(header.buffer);
   h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x800,true);h.setUint32(14,crc,true);h.setUint32(18,bytes.length,true);h.setUint32(22,bytes.length,true);h.setUint16(26,label.length,true);
   const entry=new Uint8Array(46),v=new DataView(entry.buffer);v.setUint32(0,0x02014b50,true);v.setUint16(4,20,true);v.setUint16(6,20,true);v.setUint16(8,0x800,true);v.setUint32(16,crc,true);v.setUint32(20,bytes.length,true);v.setUint32(24,bytes.length,true);v.setUint16(28,label.length,true);v.setUint32(42,offset,true);
   parts.push(header,label,bytes);central.push(entry,label);offset+=header.length+label.length+bytes.length;centralSize+=entry.length+label.length;
  }
  const end=new Uint8Array(22),v=new DataView(end.buffer);v.setUint32(0,0x06054b50,true);v.setUint16(8,files.length,true);v.setUint16(10,files.length,true);v.setUint32(12,centralSize,true);v.setUint32(16,offset,true);
  return new Blob([...parts,...central,end],{type:'application/zip'});
 }

'use strict';
(async()=>{
 const stage=document.querySelector('#layout-stage'),NS='http://www.w3.org/2000/svg';
 const gallery=window.DSGalleryLayout?.(stage);
 let projectMenu=null;
 const S=(tag,attrs={})=>{const e=document.createElementNS(NS,tag);for(const[k,v]of Object.entries(attrs))e.setAttribute(k,v);return e};
 const H=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 async function deepVisionPdfs(){
   try{
     const response=await fetch('/asset-library/data/builder.json',{cache:'no-store'});
     if(!response.ok)return [];
     const library=await response.json();
     const logo=library.nodes.find(node=>node.id==='logo'&&node.parent==='brand-identity');
     const brand=logo&&library.nodes.find(node=>node.parent===logo.id&&node.name==='DeepVision');
     const color=library.nodes.find(node=>node.parent==='brand-identity'&&node.name.toLowerCase()==='color');
   const mov=library.nodes.find(node=>node.parent==='brand-identity'&&node.name==='.mov');
  const title=mov&&library.nodes.find(node=>node.parent===mov.id&&node.name==='Title');
   return [
    ...library.assets.filter(asset=>brand&&asset.folder===brand.id&&asset.extension==='.pdf'&&asset.download_url)
     .map((asset,slot)=>({...asset,brand:brand.name,variant:'3D',revision:library.revision,slot})),
    ...library.assets.filter(asset=>color&&asset.folder===color.id&&asset.download_url)
     .map((asset,slot)=>({...asset,collection:'2-0',variant:'PNG',revision:library.revision,slot})),
    ...library.assets.filter(asset=>mov&&asset.folder===mov.id&&asset.download_url).map((asset,slot)=>({...asset,collection:'3-0',variant:'.mov',revision:library.revision,slot})),
    ...library.assets.filter(asset=>title&&asset.folder===title.id&&asset.download_url).map((asset,slot)=>({...asset,collection:'3-title',variant:'Title',revision:library.revision,slot}))
   ];
   }catch{return []}
 }
 const [ownerRaw,raw,catalog,brandAssets,headingRaw,libraryPdfs]=await Promise.all([fetch('/asset-library/assets/third-tier-sample19/owner02nov/owner-reference.svg').then(r=>{if(!r.ok)throw Error('Updated layout could not load.');return r.text()}),fetch('/asset-library/assets/third-tier-sample19/owner27/owner-reference.svg').then(r=>{if(!r.ok)throw Error('Layout could not load. Refresh to try again.');return r.text()}),fetch('/asset-library/data/bins.json').then(r=>{if(!r.ok)throw Error('Assets could not load. Refresh to try again.');return r.json()}),fetch('/asset-library/assets/third-tier-sample19/owner02nov/brands/brand-assets.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Brand assets could not load.');return r.json()}),fetch('/asset-library/assets/third-tier-sample19/owner02nov/brand-identity-extrabold.svg').then(r=>{if(!r.ok)throw Error('Heading could not load.');return r.text()}),deepVisionPdfs()]);
 stage.innerHTML=raw;const source=stage.querySelector('svg');source.id='legacy-templates';source.setAttribute('width','100%');source.setAttribute('height','100%');source.setAttribute('aria-hidden','true');
 const nodes=[...source.children];nodes.forEach((e,i)=>e.dataset.sourceIndex=i);
 source.style.cssText='position:absolute;inset:0;visibility:hidden;pointer-events:none';const ownerSource=new DOMParser().parseFromString(ownerRaw,'image/svg+xml').documentElement;ownerSource.id='source-art';ownerSource.setAttribute('aria-hidden','true');ownerSource.setAttribute('width','100%');ownerSource.setAttribute('height','100%');stage.append(ownerSource);const nativeOriginal=[...ownerSource.children];const homeLink=document.createElement('a');homeLink.id='library-home-link';homeLink.href='/asset-library/next19.html?drawer=all';homeLink.setAttribute('aria-label','DeepStack — Asset Library home');homeLink.title='Asset Library home';homeLink.style.cssText='position:absolute;left:calc(92.98641 * var(--u));top:calc(132.74933 * var(--u));width:calc(520.08009 * var(--u));height:calc(155.43493 * var(--u));z-index:8;display:block;cursor:pointer;background:transparent';stage.prepend(homeLink);nativeOriginal.forEach((e,i)=>e.dataset.nativeIndex=i);for(const i of [47,48,49,50])nativeOriginal[i].remove();const headingGroup=new DOMParser().parseFromString(headingRaw,'image/svg+xml').documentElement.firstElementChild;nativeOriginal[46].replaceChild(headingGroup,nativeOriginal[46].children[1]);
 // Replace only the inherited Elton label, whose clipped raster group is node59.
 nodes[59].remove();const assetTitle=S('text',{x:664.1694336,y:205.2,'font-family':'Inter,Arial,sans-serif','font-size':36,'font-weight':400,fill:'#f1f2f4',id:'asset-library-title'});assetTitle.textContent='ASSET LIBRARY';source.append(assetTitle);
 // Reuse the existing ambient renderer; static source plate remains the fallback.
 const ambient=H('div','ambient-smoke-layer');ambient.setAttribute('aria-hidden','true');stage.prepend(ambient);
 const syncAmbient=()=>{const ready=ambient.classList.contains('smoke-ready');stage.classList.toggle('ambient-ready',ready)};new MutationObserver(syncAmbient).observe(ambient,{attributes:true,attributeFilter:['class']});
 const galaxy=H('script');galaxy.src='/asset-library/drawer-galaxy-calm13.js?v=13nov-calm-stars';galaxy.onerror=()=>{ambient.remove();stage.classList.remove('ambient-ready')};document.body.append(galaxy);

 const captionSource=nodes[54],tileSource=nodes[57].querySelector('[id^="Thumbnail-1_"]'),tilePaths=[...tileSource.children].filter(e=>e.tagName==='path');
 const tileRect=tilePaths[0].getBBox(),checkRect=tilePaths[1].getBBox();
 const clone=e=>e.cloneNode(true);let unique=0;
 function fresh(svg){const prefix='owner27-'+unique+++'-';const ids=new Map([...svg.querySelectorAll('[id]')].map(e=>[e.id,prefix+e.id]));for(const e of svg.querySelectorAll('*')){if(e.id)e.id=ids.get(e.id)||e.id;for(const a of [...e.attributes]){let v=a.value;for(const[old,id]of ids){v=v.split('url(#'+old+')').join('url(#'+id+')');if(v==='#'+old)v='#'+id}e.setAttribute(a.name,v)}}return svg}
 fresh(source);
 function crop(element,box,defs=[]){const svg=S('svg',{viewBox:`${box.x} ${box.y} ${box.width??box.w} ${box.height??box.h}`,'aria-hidden':'true'});if(defs.length){const d=S('defs');for(const e of defs)d.append(clone(e));svg.append(d)}svg.append(clone(element));return fresh(svg)}
 const firstTileFrame=S('g');for(const e of tileSource.children)if(e.tagName==='linearGradient')firstTileFrame.append(clone(e));firstTileFrame.append(clone(tilePaths[0]));
 const header2=crop(nodes[43],{x:662.9267578125,y:435.2275543,w:43.983902,h:26.542969}),header3=crop(nodes[44],{x:662.4169922,y:901.6816406,w:44.774918,h:26.894531});
 const downloadPath=clone(nodes[38]);downloadPath.id='download-source-path';const downloadBox={x:1145.10791,y:835.121979,w:190.220215,h:38.073029};
 const gradientID=/url\(#([^)]*)\)/.exec(downloadPath.getAttribute('style'))[1],downloadGradient=source.querySelector('[id="'+gradientID+'"]');
 const menuSurface = ownerSource.querySelector('[data-native-index="8"]');
 const menuFill = ownerSource.querySelector(menuSurface.getAttribute('fill').slice(4, -1));
 const menuRim = ownerSource.querySelector(menuSurface.getAttribute('stroke').slice(4, -1));
 const menuBox = menuSurface.getBBox();
 const actionFill = clone(menuFill);
 actionFill.id = 'section-action-native-fill';
 // Refit the native fill to the existing action path, preserving its stop colours.
 const nativeTransform = actionFill.getAttribute('gradientTransform');
 actionFill.setAttribute('gradientTransform',
  `translate(${downloadBox.x} ${downloadBox.y}) scale(${downloadBox.w / menuBox.width} ${downloadBox.h / menuBox.height}) translate(${-menuBox.x} ${-menuBox.y}) ${nativeTransform}`);
 downloadPath.style.removeProperty('fill');
 downloadPath.style.removeProperty('stroke');
 downloadPath.setAttribute('fill', 'url(#' + actionFill.id + ')');
 downloadPath.setAttribute('stroke', 'url(#' + downloadGradient.id + ')');
 downloadPath.style.strokeWidth = menuSurface.getAttribute('stroke-width');
 downloadGradient.replaceChildren(...Array.from(menuRim.children, clone));
 const downloadArt = crop(downloadPath, downloadBox, [actionFill, downloadGradient]);
 // Retain the owner's static artwork verbatim; replace only live content and controls.
 for(const i of [39,40,42,43,44,54,55,57,58,38])nodes[i].remove();
 const sr=H('h1','sr-only','Asset Library — Brand Identity');stage.append(sr);
 const scroll=H('div','asset-scroll');scroll.id='asset-scroll';scroll.tabIndex=0;scroll.setAttribute('aria-label','Scroll asset thumbnails');stage.append(scroll);
 const count=H('div','asset-count');count.setAttribute('aria-live','polite');if(!gallery)stage.append(count);
 const preview=H('section','asset-preview');preview.setAttribute('aria-label','Enlarged asset preview');const image=H('img','preview-image');image.alt='';image.draggable=false;preview.append(image);stage.append(preview);
 const movie=H('video','preview-movie');movie.muted=true;movie.defaultMuted=true;movie.loop=true;movie.playsInline=true;movie.preload='metadata';movie.hidden=true;movie.setAttribute('aria-label','Movie preview');movie.style.cssText='width:100%;height:100%;object-fit:contain;background:#000;pointer-events:none';preview.append(movie);
 function paintPreviewMedia(asset,live){
  if(gallery)return;
  const isMovie=/\.(mp4|mov|m4v|webm)$/i.test(asset.extension||asset.filename||'')&&!!asset.download_url;
  if(!isMovie){movie.pause();movie.hidden=true;image.hidden=false;return}
  if(movie.dataset.assetId!==asset.id){movie.pause();movie.dataset.assetId=asset.id;movie.src=asset.download_url;movie.poster=asset.thumbnail_url;}
  movie.hidden=false;image.hidden=true;
  if(live)movie.play().catch(()=>{movie.hidden=true;image.hidden=false;});
 }
 movie.addEventListener('error',()=>{movie.hidden=true;image.hidden=false});
 stage.addEventListener('pointermove',event=>{
  if(movie.hidden)return;
  const inPreview=event.target.closest?.('.preview-select-hit,.asset-preview,.preview-filename');
  const tile=event.target.closest?.('.asset-tile');
  if(inPreview||(tile&&tile.dataset.assetId===movie.dataset.assetId))movie.play().catch(()=>{});else movie.pause();
 });
 stage.addEventListener('pointerleave',()=>movie.pause());
 document.addEventListener('visibilitychange',()=>{if(document.hidden)movie.pause()});
 const filename=H('p','preview-filename');filename.id='preview-filename';stage.append(filename);
 // Preserve the exact native silver frames above full-bleed scrolling content.
 const panelRims=S('svg',{id:'panel-rims-overlay',viewBox:ownerSource.getAttribute('viewBox')||'0 0 1920 1080','aria-hidden':'true'});
 panelRims.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:8;pointer-events:none;overflow:visible';
 panelRims.append(nativeOriginal[42],nativeOriginal[44]);stage.append(panelRims);

 const downloadActions=[];let returnAction=null;
 const announcement=H('p','sr-only');announcement.setAttribute('role','status');stage.append(announcement);
 const empty=H('p','empty-message');empty.hidden=true;scroll.append(empty);
 let activeTileRim=null;function lightTile(rim){if(activeTileRim&&activeTileRim!==rim)setGlare(activeTileRim,false);activeTileRim=rim;if(rim)setGlare(rim,true)}
  let assets=[...catalog.bins.filter(a=>a.download_ready!==false),...brandAssets,...libraryPdfs],currentAssets=[],previewAsset=null,activeGroup=0,activeSub=0,busy=false;
 const selected=new Map();try{for(const id of JSON.parse(sessionStorage.getItem('ds-owner27-selected')||'[]')){const a=assets.find(x=>x.id===id);if(a)selected.set(id,a)}}catch{}
 const family=a=>/^DS-AL-(2D|3D)-/.exec(a.filename)?.[1]||(a.variant==='.ai'?'AI':a.variant)||'Other';
 // Native November 2 artwork supplies every visible menu shape and label.
 const groups=[['Logo','Main Logo','Symbols','Wordmarks','Lockups','Mono'],['Font'],['Color'],['.mov']];
 let currentBrand='Deepstack';
 // Enter with main controls only; reveal brands through an explicit parent hover/focus.
 const menuState={root:null,brand:null,format:null};
 let menuTimer=0,hoveredMenu=null,menuKeyboard=false,lastFormatScroll=null;
 let hoverTimer=0,pendingHover=null,hoverPoint=null,hoverStartX=0,inBrandColumn=false;
 function revealFormatSections(){for(const s of scroll.querySelectorAll('[data-format-before]')){s.style.visibility='';delete s.dataset.formatBefore}lastFormatScroll=null}
 scroll.addEventListener('scroll',()=>{if(lastFormatScroll!==null&&scroll.scrollTop!==lastFormatScroll)revealFormatSections()},{passive:true});
 const menuRecords=[],navButtons=[],brandButtons=[],formatButtons=[];
 const nativeNodes=[...ownerSource.children];
 const hitClipSvg=S('svg',{'aria-hidden':'true',width:0,height:0,style:'position:absolute;pointer-events:none'}),hitClipDefs=S('defs');hitClipSvg.append(hitClipDefs);stage.append(hitClipSvg);
 function pointerOwnsMenu(rec,e){return document.elementFromPoint(e.clientX,e.clientY)?.closest('.menu-hit')===rec.hit}
 function cancelMenuHover(rec){
   if(rec&&pendingHover!==rec)return;
   clearTimeout(hoverTimer);
   pendingHover=null;
 }
 function isOpenMenuChoice(rec){
   if(rec.level===0)return menuState.root===rec.label;
   if(rec.level===1)return menuState.root===(rec.parentRoot||'Logo')&&menuState.brand===rec.label;
   return menuState.format===rec.label;
 }
 function lightMenu(rec){
   if(hoveredMenu===rec)return;
   if(hoveredMenu){
     hoveredMenu.art.style.filter='';
     setGlare(hoveredMenu.path,false);
   }
   hoveredMenu=rec;
   if(rec){
     rec.art.style.filter='brightness(1.12)';
     setGlare(rec.path,true);
   }
 }
 function crossingBrandColumn(rec,e){
   if(menuState.root!=='Logo')return false;
   if(rec.level===1)inBrandColumn=true;
   if(!inBrandColumn||rec.level!==0||rec.label==='Logo')return false;
   const first=brandRecords[0].hit.getBoundingClientRect();
   const last=brandRecords.at(-1).hit.getBoundingClientRect();
   inBrandColumn=e.clientX>=first.left&&e.clientX<=first.right&&e.clientY>=first.top&&e.clientY<=last.bottom;
   // The parent buttons show through the sloped edges between brand rows.
   // Keep the branch while traversing that column. A direct click still works.
   return inBrandColumn;
 }
 function trackMenuHover(rec,e){
   if(e.pointerType==='touch'||(innerWidth<1200&&!projectMenu)||!pointerOwnsMenu(rec,e))return;
   menuKeyboard=false;
   clearTimeout(menuTimer);
   lightMenu(rec);
   if(crossingBrandColumn(rec,e)){cancelMenuHover();return}
   if(!menuState.root||isOpenMenuChoice(rec)||rec===titleRecord){activateMenu(rec,true);return}
   hoverPoint={clientX:e.clientX,clientY:e.clientY};
   const switchingBrand=rec.level===1&&!!menuState.brand;
   // Count time along the open column. A rightward move can be heading for formats.
   if(pendingHover===rec&&switchingBrand&&Math.abs(e.clientX-hoverStartX)<8)return;
   cancelMenuHover();
   pendingHover=rec;
   hoverStartX=e.clientX;
   hoverTimer=setTimeout(()=>{
     if(pendingHover!==rec)return;
     cancelMenuHover();
     if(pointerOwnsMenu(rec,hoverPoint))activateMenu(rec,true);
   },switchingBrand?135:200);
 }
 const nativeBrandNames=['Deepstack','ALLIN 1','BLUVV','DeepVision','DeepGFX'];
 const brandNames=['Deepstack','BLUVV','ALLIN 1','DeepVision','DeepGFX'];
 function nativeMenu(parts,label,level){
   const art=S('g',{'class':'menu-node','data-menu-label':label,'data-menu-tier':level});
   for(const part of parts){
     part.removeAttribute('opacity');
     for(const el of part.querySelectorAll('[opacity="0.28"]'))el.removeAttribute('opacity');
     art.append(part);
   }
   ownerSource.append(art);
   const b=art.getBBox(),box={x:b.x,y:b.y,w:b.width,h:b.height};
   const hit=H('button','menu-hit');hit.type='button';hit.setAttribute('aria-label',label);
   hit.dataset.menuTier=level;hit.dataset.menuLabel=label;stage.append(hit);
   const path=art.querySelector(':scope>path')||art.querySelector('path');
   if(gallery){
     for(let node=path;node!==art;node=node.parentNode){
       for(const sibling of node.parentNode.children){
         if(sibling!==node)sibling.classList.add('gallery-menu-lettering');
       }
     }
   }
   const clipID='owner02-menu-hit-'+menuRecords.length,clip=S('clipPath',{id:clipID,clipPathUnits:'objectBoundingBox'});
   const local=art.getCTM().inverse().multiply(path.getCTM());
   const norm=new DOMMatrix([1/box.w,0,0,1/box.h,-box.x/box.w,-box.y/box.h]).multiply(local);
   clip.append(S('path',{d:path.getAttribute('d'),transform:`matrix(${norm.a} ${norm.b} ${norm.c} ${norm.d} ${norm.e} ${norm.f})`}));hitClipDefs.append(clip);
   const rec={label,level,art,hit,path,box,clipID};menuRecords.push(rec);
   hit.addEventListener('pointerenter',e=>trackMenuHover(rec,e));
   hit.addEventListener('pointermove',e=>trackMenuHover(rec,e));
   hit.addEventListener('pointerdown',()=>{menuKeyboard=false});
   hit.addEventListener('pointerleave',()=>{cancelMenuHover(rec);if(hoveredMenu===rec)lightMenu(null);deferCloseMenu()});
   hit.addEventListener('focus',()=>{if(menuKeyboard||hit.matches(':focus-visible'))activateMenu(rec,false)});
   hit.addEventListener('click',e=>{if(e.detail&&!pointerOwnsMenu(rec,e)){e.preventDefault();e.stopImmediatePropagation()}},true);
   hit.addEventListener('blur',deferCloseMenu);
   hit.addEventListener('keydown',e=>menuKey(rec,e));
   return rec;
 }
 const rootRecords=[nativeMenu([nativeNodes[8],nativeNodes[9]],'Logo',0),nativeMenu([nativeNodes[10]],'Font',0),nativeMenu([nativeNodes[11]],'Color',0)];
 // Reuse Color's native trapezoid and spacing for the new root folder.
 const movArt=fresh(clone(nativeNodes[11]));
 const oldLabel=movArt.querySelector('g');
 const labelBox=nativeNodes[11].querySelector('g').getBBox();
 oldLabel?.remove();movArt.append(S('text',{x:labelBox.x,y:labelBox.y+labelBox.height,'font-family':'Inter,Arial,sans-serif','font-size':24,'font-weight':400,fill:'#F1F2F4'}));
 movArt.lastChild.textContent='.mov';
 const movWrap=S('g',{transform:`translate(0 ${rootRecords[2].box.y-rootRecords[1].box.y})`});movWrap.append(movArt);
 rootRecords.push(nativeMenu([movWrap],'.mov',0));
 // Overlay belongs to a different drawer; it is not a Brand Identity root.
 nativeNodes[12].remove();
 const sourceBrandRecords=nativeBrandNames.map((label,i)=>nativeMenu([nativeNodes[15+i*4],nativeNodes[16+i*4]],label,1));
 const brandRecords=brandNames.map(label=>sourceBrandRecords.find(r=>r.label===label));
 brandRecords.forEach(rec=>stage.append(rec.hit));
 const titleArt=fresh(clone(sourceBrandRecords[0].art));
 const titleSurface=titleArt.querySelector('path');
 for(const child of [...titleArt.children])if(child!==titleSurface)child.remove();
 const titleBox=sourceBrandRecords[0].box;
 const titleLabel=S('text',{x:titleBox.x+titleBox.w*.42,y:titleBox.y+titleBox.h*.64,'font-family':'Inter,Arial,sans-serif','font-size':22,'font-weight':400,fill:'#F1F2F4'});titleLabel.textContent='Title';titleArt.append(titleLabel);
 const titleRecord=nativeMenu([titleArt],'Title',1);titleRecord.parentRoot='.mov';
 const logoFormats = [
   nativeMenu([nativeNodes[35],nativeNodes[36]],'2D',2),
   nativeMenu([nativeNodes[39],nativeNodes[40]],'3D',2)
 ];
 function formatMenu(label, template, offset = 0) {
   const art = fresh(clone(template.art));
   art.replaceChildren(art.querySelector(':scope>path'));
   const box = template.box;
   const text = S('text',{x:box.x+box.w*.5,y:box.y+box.h*.65,'text-anchor':'middle','font-family':'Inter,Arial,sans-serif','font-size':20,fill:'#F1F2F4'});
   text.textContent = label;
   art.append(text);
   const wrapper = S('g',{transform:`translate(0 ${offset})`});
   wrapper.append(art);
   return nativeMenu([wrapper],label,2);
 }
 const aiRecord = formatMenu('AI',logoFormats[1],logoFormats[1].box.y-logoFormats[0].box.y);
 const fileFormats = [formatMenu('.png',logoFormats[0]),formatMenu('.ai',logoFormats[1])];
 const formatRecords = [...logoFormats,aiRecord,...fileFormats];
 const usesFileFormats = brand => brand==='DeepVision'||brand==='DeepGFX';
 function activeFormats(brand){
   if (usesFileFormats(brand)) return fileFormats;
   return assets.some(asset=>asset.brand===brand&&family(asset)==='AI')?[...logoFormats,aiRecord]:logoFormats;
 }
 // Invisible travel areas sit underneath all of the usable button faces.
 // They preserve the open branch through the gaps and angled edges.
 const menuCorridors=[1,2].map(level=>{
   const el=H('div','menu-corridor');el.setAttribute('aria-hidden','true');el.dataset.menuCorridor=String(level);el.hidden=true;stage.append(el);
   el.addEventListener('pointerenter',()=>{cancelMenuHover();clearTimeout(menuTimer);stage.dataset.menuTravel=String(level)});
   el.addEventListener('pointermove',()=>{menuKeyboard=false;clearTimeout(menuTimer)});
   el.addEventListener('pointerleave',()=>{if(stage.dataset.menuTravel===String(level))delete stage.dataset.menuTravel;deferCloseMenu()});
   return el;
 });
 function placeCorridor(el,box,visible,level,clip=''){
   el.hidden=!visible;
   if(!visible)return;
   const layer=7+level;
   if(projectMenu){
     const boxOnScreen=projectMenu(box);
     el.style.cssText=`position:absolute;left:${boxOnScreen.left}px;top:${boxOnScreen.top}px;width:${boxOnScreen.width}px;height:${boxOnScreen.height}px;z-index:${layer}`;
   }else{
     const x=logoBox.x+menuScale*(box.x-logoBox.x),y=logoBox.y+menuScale*(box.y-logoBox.y);
     el.style.cssText=`position:absolute;left:calc(${x} * var(--u) + ${menuRightPixels}px);top:calc(${y} * var(--u));width:calc(${box.w*menuScale} * var(--u));height:calc(${box.h*menuScale} * var(--u));z-index:${layer};background:transparent;`;
   }
   el.style.clipPath=clip;
 }
 rootRecords.forEach(r=>navButtons.push(r.hit));brandRecords.forEach(r=>brandButtons.push(r.hit));formatRecords.forEach(r=>formatButtons.push(r.hit));
 const logoBox=rootRecords[0].box,brandDock=brandRecords[0].box;
 const brandStride=sourceBrandRecords[1].box.y-brandDock.y;
 const branchGap=brandStride-brandDock.h;
 const brandRest={x:logoBox.x+logoBox.w+logoBox.h/2-brandDock.w,y:logoBox.y+logoBox.h+branchGap};
 function placeRootCorridor(root,child,count){
   const y=root.y+root.h-(count===1?6:2);
   const w=child.x+brandDock.w-root.x;
   // Title needs a bridge across the gap, without an invisible area below it.
   if(count===1){placeCorridor(menuCorridors[0],{x:root.x,y,w,h:child.y+brandDock.h*.45-y},true,1);return}
   const h=child.y+brandStride*(count-1)+brandDock.h-y;
   const childLeft=(child.x-root.x)/w*100;
   const bridgeDepth=(child.y-y+brandDock.h*.25)/h*100;
   // Extend the first gap back to the parent while keeping the other roots reachable.
   const clip=`polygon(0 0,100% 0,100% 100%,${childLeft}% 100%,${childLeft}% ${bridgeDepth}%,0 ${bridgeDepth}%)`;
   placeCorridor(menuCorridors[0],{x:root.x,y,w,h},true,1,clip);
 }
 // Owner clearance correction supersedes the oversized 150% menu.
 // Reserve space for the fully extended branch before choosing one uniform scale.
 const menuMaximumScale=.99,menuRightPixels=14,menuPanelGapPixels=22;
 let menuScale=menuMaximumScale;
 const extendedRight=Math.max(...rootRecords.map(r=>r.box.x+r.box.w),brandRest.x+brandDock.w,...formatRecords.map(r=>r.box.x+brandRest.x-brandDock.x+r.box.w));
 const menuOverlay=S('svg',{id:'menu-art-overlay',viewBox:'0 0 1920 1080','aria-hidden':'true'});
 const menuDefs=S('defs'),menuAssembly=S('g');menuOverlay.append(menuDefs,menuAssembly);
 const needed=new Set();
 for(const rec of menuRecords)for(const el of [rec.art,...rec.art.querySelectorAll('*')])for(const attr of el.attributes){
   for(const match of attr.value.matchAll(/url\(#([^)]*)\)/g))needed.add(match[1]);
 }
 for(const id of needed){const def=ownerSource.querySelector('[id="'+id+'"]');if(def&&!def.closest('.menu-node'))menuDefs.append(def.cloneNode(true))}
 for(const rec of menuRecords)menuAssembly.append(rec.art);
 fresh(menuOverlay);stage.append(menuOverlay);
 function updateMenuAssembly(){
   projectMenu=gallery?.wideLayout()?gallery.projectMenu(logoBox,menuOverlay,menuAssembly):null;
   if(projectMenu){setMenu();return}
   if(gallery)menuOverlay.setAttribute('viewBox','0 0 1920 1080');
   if(innerWidth<1200){menuScale=1;setMenu();return}
   const stageBox=stage.getBoundingClientRect(),u=stageBox.width/1920;
   const available=scroll.getBoundingClientRect().left-stageBox.left-logoBox.x*u-menuRightPixels-menuPanelGapPixels;
   menuScale=Math.min(menuMaximumScale,available/((extendedRight-logoBox.x)*u));
   menuAssembly.setAttribute('transform',`translate(${logoBox.x+menuRightPixels/u} ${logoBox.y}) scale(${menuScale}) translate(${-logoBox.x} ${-logoBox.y})`);
   stage.dataset.menuScale=String(menuScale);stage.dataset.menuMinimumGap=String(menuPanelGapPixels);
   setMenu();
 }
 function placeMenu(rec,target,visible){
   rec.hit.style.setProperty('--menu-ratio',String(rec.box.w/rec.box.h));rec.hit.hidden=!visible;rec.art.style.visibility=visible?'visible':'hidden';
   // Native tier dimensions already encode the owner's size reduction.
   // Do not invent another scale factor or resize outlined lettering.
   rec.art.style.transform=`translate(${target.x-rec.box.x}px,${target.y-rec.box.y}px)`;
   const layer=10+rec.level;
   const x=logoBox.x+menuScale*(target.x-logoBox.x),y=logoBox.y+menuScale*(target.y-logoBox.y);
   rec.hit.style.cssText=`--menu-ratio:${rec.box.w/rec.box.h};left:calc(${x} * var(--u) + ${menuRightPixels}px);top:calc(${y} * var(--u));width:calc(${rec.box.w*menuScale} * var(--u));height:calc(${rec.box.h*menuScale} * var(--u));z-index:${layer};clip-path:url(#${rec.clipID})`;
   if(innerWidth<1200){const parent=rec.level===0?rec:(rec.parentRecord||rootRecords.find(r=>r.label===(rec.parentRoot||'Logo')));rec.hit.style.order=String(Math.max(0,rootRecords.indexOf(parent))*100+(rec.level===0?0:rec.level===1?10+brandRecords.indexOf(rec):80+formatRecords.indexOf(rec)));}
   rec.hit.setAttribute('aria-pressed' ,String(rec.level===0?activeGroup===rootRecords.indexOf(rec):rec.level===1?currentBrand===rec.label:menuState.format===rec.label));
   if(projectMenu){
     const height=rec.box.h*projectMenu.scale;
     const factor=rec.level===2?Math.max(1,24/height):1;
     const box=projectMenu({...target,w:rec.box.w*factor,h:rec.box.h*factor});
     if(factor>1)rec.art.style.transform=`translate(${target.x}px,${target.y}px) scale(${factor}) translate(${-rec.box.x}px,${-rec.box.y}px)`;
     rec.hit.style.setProperty('--menu-x',box.left+'px');
     rec.hit.style.setProperty('--menu-y',box.top+'px');
     rec.hit.style.setProperty('--menu-w',box.width+'px');
     rec.hit.style.setProperty('--menu-h',box.height+'px');
     rec.hit.style.setProperty('--menu-z',layer);
     rec.hit.style.setProperty('--menu-clip',`url(#${rec.clipID})`);
   }
   if(!visible&&hoveredMenu===rec)lightMenu(null);
 }
 function setMenu(){
   const logoOpen=menuState.root==='Logo',movOpen=menuState.root==='.mov',brandOpen=logoOpen&&!!menuState.brand;
   stage.dataset.submenuOpen=String(logoOpen||movOpen);
   stage.dataset.menuPath=[menuState.root,menuState.brand,menuState.format].filter(Boolean).join(' / ');
   rootRecords.forEach(r=>{placeMenu(r,r.box,true);if(r.label==='Logo'||r.label==='.mov')r.hit.setAttribute('aria-expanded',String(r.label==='Logo'?logoOpen:movOpen))});
   brandRecords.forEach((r,i)=>{
     // A tier has one fixed set of slots. Hover never translates or reorders it.
     const target={x:brandRest.x,y:brandRest.y+i*brandStride};
     placeMenu(r,target,logoOpen);
     r.hit.setAttribute('aria-expanded',String(brandOpen&&r.label===menuState.brand));
   });
   const titleRest={x:brandRest.x,y:rootRecords[3].box.y+rootRecords[3].box.h+branchGap};
    placeMenu(titleRecord,titleRest,movOpen);
    titleRecord.hit.setAttribute('aria-pressed',String(activeGroup===3&&activeSub==='title'));
    if(logoOpen)placeRootCorridor(logoBox,brandRest,brandNames.length);
    else if(movOpen)placeRootCorridor(rootRecords[3].box,titleRest,1);
    else menuCorridors[0].hidden=true;
    const activeBrandIndex=Math.max(0,brandNames.indexOf(menuState.brand));
   const availableFormats=activeFormats(menuState.brand);
   formatRecords.forEach(r=>{
     const index=availableFormats.indexOf(r);
     const target={x:r.box.x+brandRest.x-brandDock.x+(projectMenu?14/projectMenu.scale:0),y:r.box.y+brandRest.y+activeBrandIndex*brandStride-brandDock.y};
     if(index>0&&projectMenu)target.y=Math.max(target.y,availableFormats[0].box.y+brandRest.y+activeBrandIndex*brandStride-brandDock.y+index*27/projectMenu.scale);
     placeMenu(r,target,brandOpen&&index!==-1);
   });
   const formatTop=availableFormats[0].box,formatBottom=availableFormats.at(-1).box;
   const formatTravel={x:formatTop.x+brandRest.x-brandDock.x,y:formatTop.y+brandRest.y+activeBrandIndex*brandStride-brandDock.y,w:Math.max(formatTop.w,formatBottom.w),h:formatBottom.y+formatBottom.h-formatTop.y};
   if(projectMenu){formatTravel.w+=14/projectMenu.scale;formatTravel.h=Math.max(formatTravel.h,(24+27*(availableFormats.length-1))/projectMenu.scale)}
   const formatLeft=Math.min(formatTravel.x,brandRest.x+brandDock.w*.68);
   formatTravel.w+=formatTravel.x-formatLeft;
   formatTravel.x=formatLeft;
   placeCorridor(menuCorridors[1],formatTravel,brandOpen,2);
 }
 function activateMenu(rec,pointer){if(pointer&&innerWidth<1200&&!projectMenu)return;
   stage.dataset.menuActivation=pointer?'hover':'keyboard-or-click';
   cancelMenuHover();
   clearTimeout(menuTimer);
   if(pointer&&isOpenMenuChoice(rec))return;
   if(rec.level===0){inBrandColumn=false;menuState.root=rec.label;menuState.brand=null;menuState.format=null}
   else if(rec.level===1){menuState.root=rec.parentRoot||'Logo';menuState.brand=rec.label;menuState.format=null}
   else menuState.format=rec.label;
   setMenu();
   syncMenuContent(rec);
 }
 function closeMenu(){
   cancelMenuHover();clearTimeout(menuTimer);
   lightMenu(null);inBrandColumn=false;delete stage.dataset.menuTravel;
   menuState.root=menuState.brand=menuState.format=null;setMenu();
 }
 // Return to resting state outside the menu; preserve submenu travel corridors.
 function deferCloseMenu(){if(innerWidth<1200&&!projectMenu)return;clearTimeout(menuTimer);menuTimer=setTimeout(()=>{if(!hoveredMenu&&!stage.dataset.menuTravel&&!menuKeyboard)closeMenu()},120)}

 const titleBranch=[rootRecords[3].hit,titleRecord.hit,menuCorridors[0]];
 function leaveTitleBranch(event){
   if(menuState.root!=='.mov'||menuKeyboard||event.pointerType==='touch'||(innerWidth<1200&&!projectMenu))return;
   const next=event.relatedTarget?.closest?.('.menu-hit,.menu-corridor');
   if(!titleBranch.includes(next))closeMenu();
 }
 for(const control of titleBranch)control.addEventListener('pointerleave',leaveTitleBranch);

 function resetOutsideMenu(e){if(e.pointerType==='touch'||e.target.closest?.('.menu-hit,.menu-corridor,.gallery-viewer'))return;if(!menuState.root)return;cancelMenuHover();lightMenu(null);menuKeyboard=false;delete stage.dataset.menuTravel;if(e.type==='pointerdown')closeMenu();else deferCloseMenu()}
 document.addEventListener('pointermove',resetOutsideMenu);document.addEventListener('pointerdown',resetOutsideMenu);
 function chooseBrand(label){currentBrand=label;showCollection(label==='.mov'?3:0,0)}
 // Hover/focus changes the content immediately; crossing a protected gap does not.
 function syncMenuContent(rec){
    if(rec===titleRecord){if(activeGroup!==3||activeSub!=='title')showCollection(3,'title');return}
   const filteredFormat=gallery&&scroll.hasAttribute('data-format-filter');
   if(rec.level===0){
     const group=rootRecords.indexOf(rec);
     if(activeGroup!==group||activeSub!==0||filteredFormat)showCollection(group,0);
     return;
   }
   const targetBrand=rec.level===1?rec.label:(menuState.brand||currentBrand);
   if(activeGroup!==0||activeSub!==0||currentBrand!==targetBrand||(filteredFormat&&rec.level===1))chooseBrand(targetBrand);
   if(rec.level!==2)return;
   if(fileFormats.includes(rec)){
     const section = scroll.querySelector(`[data-family="${rec.label}"]`);
     section?.scrollIntoView({block:'nearest',inline:'nearest',behavior:'instant'});
     return;
   }
   const list=currentAssets.filter(asset=>family(asset)===rec.label);
   stage.dataset.visibleCount=String(list.length);
   if(gallery||rec===aiRecord){
     scroll.replaceChildren();
     gallery?.resetActions();
     scroll.removeAttribute('data-grouped');
     scroll.dataset.formatFilter=rec.label;
     downloadActions.length=0;
     section(rec.label,list);
     if(rec===aiRecord&&list.length)inspect(list[0]);
     if(!list.length)scroll.querySelector('.asset-section').append(H('p','empty-message',`No ${rec.label} assets yet.`));
     paintCount();
     return;
   }
   const normalize=a=>a.filename.replace(/-(2D|3D)-/,'-FORMAT-').replace('-White-','-');
   const preferred=previewAsset&&list.find(a=>normalize(a)===normalize(previewAsset));
   if(list.length)inspect(preferred||list[0]);
   else{movie.pause();movie.hidden=true;image.hidden=true;filename.hidden=true;previewAsset=null;preview.setAttribute('aria-label','Enlarged asset preview');syncPreviewSelection()}
   const formatSection=scroll.querySelector(`[data-family="${rec.label}"]`);
   if(formatSection){
     revealFormatSections();
     scroll.style.paddingBottom='';
     const style=getComputedStyle(scroll),top=parseFloat(style.paddingTop),bottom=parseFloat(style.paddingBottom);
     scroll.style.paddingBottom=Math.max(bottom,scroll.clientHeight-top-formatSection.offsetHeight)+'px';
     scroll.scrollTo({top:formatSection.offsetTop-top,behavior:'instant'});
     lastFormatScroll=scroll.scrollTop;
     // Keep earlier controls out of the preserved headroom after a format jump.
     // Any manual scroll reveals the full continuous list again before painting.
     for(const previous of scroll.querySelectorAll('.asset-section'))if(previous.offsetTop<formatSection.offsetTop){previous.style.visibility='hidden';previous.dataset.formatBefore='true'}
   }
 }
 rootRecords.forEach((rec,i)=>{
   if(i===0)rec.hit.setAttribute('aria-haspopup','true');
   rec.hit.onclick=()=>activateMenu(rec,false);
 });
 brandRecords.forEach(rec=>{if(rec.label!=='.mov')rec.hit.setAttribute('aria-haspopup','true');rec.hit.onclick=()=>activateMenu(rec,false)});
 formatRecords.forEach(rec=>{rec.hit.onclick=()=>activateMenu(rec,false)});
 titleRecord.hit.onclick=()=>activateMenu(titleRecord,false);
 function menuKey(rec,e){
   menuKeyboard=true;
   const siblings=rec.level===0?rootRecords:rec.level===1?(rec===titleRecord?[titleRecord]:brandRecords):activeFormats(menuState.brand);
   if(e.key==='ArrowDown'||e.key==='ArrowUp'){
     e.preventDefault();siblings[(siblings.indexOf(rec)+(e.key==='ArrowDown'?1:siblings.length-1))%siblings.length].hit.focus();
   }else if(e.key==='ArrowRight'){
     const children=rec.level===0&&rec.label==='Logo'?brandRecords:rec.level===0&&rec.label==='.mov'?[titleRecord]:rec.level===1&&rec!==titleRecord?activeFormats(rec.label):[];
     if(children.length){e.preventDefault();activateMenu(rec,false);children[0].hit.focus()}
   }else if(e.key==='ArrowLeft'||e.key==='Escape'){
     e.preventDefault();if(rec.level===2)brandRecords.find(r=>r.label===menuState.brand)?.hit.focus();
     else if(rec.level===1)rootRecords[rec===titleRecord?3:0].hit.focus();else{rec.hit.blur();closeMenu()}
   }
 }
 // Focusing thumbnails, download links or the confirmation must retain the navigation branch.
 document.addEventListener('keydown',e=>{if(e.key==='Tab')menuKeyboard=true});
 const reset=H('button','reset-hit');reset.type='button';reset.setAttribute('aria-label','Reset menu');
 reset.style.cssText='left:calc(157 * var(--u));top:calc(934 * var(--u));width:calc(112 * var(--u));height:calc(25 * var(--u))';
 reset.remove();reset.onclick=()=>{currentBrand='Deepstack';closeMenu();showCollection(0,0)};

 function paintCount(){for(const {button,label,list,name,selectionList=list,selectAll,deselectAll}of downloadActions){const n=list.filter(a=>selected.has(a.id)).length;const localCount=selectionList.filter(a=>selected.has(a.id)).length;label.textContent=`Download (${n})`;button.setAttribute('aria-label',`Download ${name} (${n})`);button.disabled=busy||!n;if(selectAll)selectAll.disabled=busy||!selectionList.length||localCount===selectionList.length;if(deselectAll)deselectAll.disabled=busy||!localCount;for(const b of [button,selectAll,deselectAll])if(b?.disabled)setGlare(b.querySelector('svg>path'),false);}try{sessionStorage.setItem('ds-owner27-selected',JSON.stringify([...selected.keys()]))}catch{}for(const tile of scroll.querySelectorAll('[role=checkbox]')){const yes=selected.has(tile.dataset.assetId);tile.setAttribute('aria-checked',String(yes));tile.classList.toggle('checked',yes)}stage.dataset.selectedCount=String(selected.size);syncPreviewSelection()}
 function inspect(asset,live=false){previewAsset=asset;image.src=asset.thumbnail_url;image.hidden=false;filename.replaceChildren();if(asset.extension==='.pdf'&&asset.download_url){const link=H('a','',asset.name.replaceAll('-',' ')+' (PDF)');link.href=asset.download_url;link.setAttribute('download',asset.filename);link.setAttribute('aria-label','Download '+asset.filename);link.style.color='inherit';link.style.textUnderlineOffset='.2em';filename.append(link)}else if(asset.official_url){const link=H('a','','Download '+asset.filename);link.href=asset.official_url;link.target='_blank';link.rel='noopener noreferrer';link.style.color='inherit';link.style.textUnderlineOffset='.2em';filename.append(link)}else filename.textContent=asset.filename;filename.hidden=false;stage.classList.toggle('previewing',live);preview.setAttribute('aria-label','Enlarged preview of '+asset.filename);paintPreviewMedia(asset,live);syncPreviewSelection()}
 function tile(asset){const b=H('button','asset-tile');b.type='button';b.setAttribute('role','checkbox');b.setAttribute('aria-label','Select '+asset.filename);b.setAttribute('aria-describedby','preview-filename');b.setAttribute('aria-checked',String(selected.has(asset.id)));b.dataset.assetId=asset.id;const frame=crop(firstTileFrame,tileRect);b.append(frame);const rim=frame.querySelector('path');addGlare(frame,rim,tileRect.width,{tinted:true});const img=H('img','tile-image');img.src=asset.thumbnail_url;img.alt='';img.draggable=false;img.loading='lazy';b.append(img);
 const extension = asset.filename.match(/\.(ai|png)$/i)?.[0].toLowerCase();
 const needsFormatBadge = extension === '.ai'
   ? !scroll.hasAttribute('data-logo-brand')
   : extension === '.png' && usesFileFormats(asset.brand);
 if(asset.download_url && needsFormatBadge){
   const format = H('span', 'tile-file-format', extension);
   format.setAttribute('aria-hidden', 'true');
   b.append(format);
 }
 const c=S('g');const cp=clone(tilePaths[1]);cp.setAttribute('class','check-box-path');c.append(cp);c.append(S('path',{class:'check-tick',d:`M${checkRect.x+7},${checkRect.y+16} l6,6 l13,-15`,fill:'none',stroke:'#fff','stroke-width':4}));const check=crop(c,checkRect);check.classList.add('check-art');b.append(check);b.onpointerenter=()=>{lightTile(rim);if(!gallery||/\.pdf$/i.test(asset.extension||asset.filename||''))inspect(asset,true)};b.onpointerleave=()=>{if(activeTileRim===rim)lightTile(null);stage.classList.remove('previewing')};b.onfocus=()=>{lightTile(rim);if(!gallery||/\.pdf$/i.test(asset.extension||asset.filename||''))inspect(asset,true)};b.onblur=()=>{if(activeTileRim===rim)lightTile(null);stage.classList.remove('previewing')};if(asset.link_only&&!asset.official_url){check.remove();b.setAttribute('role','button');b.removeAttribute('aria-checked');b.setAttribute('aria-label','Preview '+asset.filename)}b.onclick=()=>{if(!gallery||/\.pdf$/i.test(asset.extension||asset.filename||''))inspect(asset,true);if(asset.link_only&&!asset.official_url)return;if(selected.has(asset.id))selected.delete(asset.id);else selected.set(asset.id,asset);paintCount()};return b}
 function section(name,list,{actionName=name,actionList=list}={}){
  const s=H('section','asset-section');s.dataset.family=name;
  const h=H('h2','family-title');h.setAttribute('aria-label',name);
  if(name==='2D'||name==='3D')h.append(fresh(clone(name==='2D'?header2:header3)));else h.textContent=name;
  const grid=H('div','tiles');
  const toolbar=gallery?.prepareSection(s,h,null,grid);
  if(gallery)gallery.addTiles(grid,list,tile);
  else{s.append(h);for(const a of list)grid.append(tile(a));s.append(grid)}
  const downloadable=actionList.filter(a=>a.download_url||a.official_url);
  const selectionList=downloadable;
  if(!downloadable.length){scroll.append(s);return}
  const actions=H('div','section-actions');
  function action(text,classes){
   const b=H('button','download-action section-download '+classes),label=H('span','',text),art=fresh(clone(downloadArt));
   b.type='button';b.dataset.category=actionName;b.append(art,label);
   const route=art.querySelector('path');window.DSButtonColourB(route);addGlare(art,route,190);
   const light=on=>setGlare(route,on&&!b.disabled);
   b.onpointerenter=()=>light(true);b.onpointerleave=()=>light(false);
   b.onfocus=()=>light(true);b.onblur=()=>light(false);
   return{button:b,label};
  }
  const all=action('Select All','section-select-all'),uncheck=action('Deselect All','section-uncheck-all'),download=action('Download (0)','');
  all.button.setAttribute('aria-label','Select all '+actionName);
  all.button.onclick=()=>{if(busy)return;for(const a of selectionList)selected.set(a.id,a);paintCount();announcement.textContent=selectionList.length+' '+actionName+' items selected';};
  download.button.onclick=()=>openDownload(downloadable.filter(a=>selected.has(a.id)),download.button);
  uncheck.button.setAttribute('aria-label','Deselect all '+actionName);uncheck.button.onclick=()=>{if(busy)return;for(const a of selectionList)selected.delete(a.id);paintCount();};
  actions.append(all.button,uncheck.button,download.button);if(!gallery?.mountActions(actions))s.append(actions);
  downloadActions.push({button:download.button,label:download.label,list:downloadable,selectionList,name:actionName,selectAll:all.button,deselectAll:uncheck.button});scroll.append(s);
 }
 function showCollection(group,sub){
   lightTile(null);activeGroup=group;activeSub=sub;setMenu();
   currentAssets=assets.filter(asset=>{
     if(group===0&&asset.brand)return asset.brand===currentBrand;
     if(group===0&&currentBrand!=='Deepstack')return false;
     if(group===0&&sub===0)return asset.collection.startsWith('0-')&&asset.id!=='8a0d0e6e52494babb74fda38511618c4';
     return asset.collection===group+'-'+sub;
   });
   currentAssets.sort((a,b)=>(a.slot-b.slot)||a.filename.localeCompare(b.filename));
   scroll.replaceChildren();gallery?.resetActions();
   scroll.removeAttribute('data-grouped');
   scroll.removeAttribute('data-format-filter');
   scroll.removeAttribute('data-logo-brand');
   const groupedLogo = group===0&&usesFileFormats(currentBrand);
   if(groupedLogo)scroll.dataset.logoBrand=currentBrand;
   if(!gallery){
     count.textContent='Total Items : '+currentAssets.length;
     count.setAttribute('aria-label',count.textContent);
     scroll.append(count);
   }
   downloadActions.length=0;
   scroll.scrollTop=0;
   const displayAssets = groupedLogo ? currentAssets : currentAssets.filter(asset=>family(asset)!=='AI');
   if(!currentAssets.length){
     scroll.append(H('p','empty-message','No '+(group===0?currentBrand:groups[group][0])+' assets yet.'));
     movie.pause();movie.hidden=true;image.hidden=true;filename.hidden=true;previewAsset=null;
     preview.setAttribute('aria-label','Enlarged asset preview');syncPreviewSelection();
   }else{
     const sectionName = groupedLogo ? asset=>asset.filename.match(/\.[^.]+$/)?.[0].toLowerCase()||family(asset) : family;
     const names = displayAssets.map(sectionName);
     const order = groupedLogo ? fileFormats.map(format=>format.label) : ['2D','3D'];
     const sections = [...new Set([...order,...names])]
       .map(name=>({name,list:displayAssets.filter(asset=>sectionName(asset)===name)}))
       .filter(({list})=>list.length);
     if(gallery&&(groupedLogo||(names.includes('2D')&&names.includes('3D')))){
       scroll.dataset.grouped='';
       sections.forEach(({name,list},index)=>section(name,list,{actionName:currentBrand,actionList:index===0?displayAssets:[]}));
     }else if(gallery){
       section(group===0?currentBrand:rootRecords[group].label,sections.flatMap(({list})=>list));
     }else{
       sections.forEach(({name,list})=>section(name,list));
     }
     const first = groupedLogo ? sections[0].list[0]
       : currentAssets.find(asset=>asset.filename==='DS-AL-2D-Signature-Ver-White-Square-600.png')||currentAssets[0];
     inspect(first);
   }
   paintCount();
   announcement.textContent=currentAssets.length+' assets loaded';
   stage.dataset.visibleCount=String(displayAssets.length);
 }
 const dialog=H('dialog');dialog.id='library-download-confirm';dialog.setAttribute('aria-labelledby','library-download-question');const question=H('h2');question.id='library-download-question';const detail=H('p');detail.id='library-download-detail';const error=H('p','download-error');error.hidden=true;error.setAttribute('role','alert');const actions=H('div','download-confirm-actions');const cancel=H('button','confirm-plaque'),yes=H('button','confirm-plaque');cancel.type=yes.type='button';cancel.append(H('span','','Cancel'));yes.append(H('span','','Yes'));actions.append(cancel,yes);dialog.append(question,detail,error,actions);document.body.append(dialog);
 const dialogRim=S('svg',{'aria-hidden':'true',class:'dialog-rim'});dialog.prepend(dialogRim);
 function paintDialogRim(){
  const w=dialog.clientWidth,h=dialog.clientHeight,r=parseFloat(getComputedStyle(dialog).borderRadius),x=1,y=1,W=w-2,H=h-2;
  dialogRim.replaceChildren();dialogRim.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const route=S('path',{d:`M${x+r},${y} H${x+W-r} Q${x+W},${y} ${x+W},${y+r} V${y+H-r} Q${x+W},${y+H} ${x+W-r},${y+H} H${x+r} Q${x},${y+H} ${x},${y+H-r} V${y+r} Q${x},${y} ${x+r},${y} Z`,fill:'none',stroke:'none'});
  dialogRim.append(route);addGlare(dialogRim,route,w,{tinted:true}).classList.add('active-glare');
 }
 new ResizeObserver(()=>{if(dialog.open)paintDialogRim()}).observe(dialog);
 const paintCancel=makePlaque(cancel,'owner27-cancel'),paintYes=makePlaque(yes,'owner27-yes');let downloadItems=[];
 const officialLinks=H('div','official-download-links');dialog.insertBefore(officialLinks,error);
 function openDownload(items,button){
  if(busy||!items.length)return;downloadItems=items;returnAction=button;
  const external=items.some(a=>!a.download_url&&a.official_url);officialLinks.replaceChildren();officialLinks.hidden=!external;yes.hidden=external;
  cancel.querySelector('span').textContent=external?'Close':'Cancel';
  question.textContent=external?'Font downloads':items.length===1?'Download this file?':`Download these ${items.length} files?`;
  detail.textContent=external?'Choose a font to download from its publisher.':items.length===1?items[0].filename:'Saved as one ZIP.';
  const paints=[];
  if(external)for(const a of items){const link=H('a','confirm-plaque official-download-link');link.href=a.official_url||a.download_url;link.target='_blank';link.rel='noopener noreferrer';link.append(H('span','',a.filename));officialLinks.append(link);paints.push([link,makePlaque(link,'official-'+a.id)]);}
  error.hidden=true;dialog.showModal();paintDialogRim();paintCancel();controlGlare(cancel);
  if(!external){paintYes();controlGlare(yes)}for(const[link,paint]of paints){paint();controlGlare(link)}cancel.focus();
 };
 cancel.onclick=()=>dialog.close();dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault()});dialog.addEventListener('close',()=>{if(returnAction?.isConnected)returnAction.focus({preventScroll:true})});
 yes.onclick=async()=>{if(busy)return;busy=true;yes.disabled=cancel.disabled=true;error.hidden=true;let url='';try{let href=downloadItems[0].download_url,name=downloadItems[0].filename;if(downloadItems.length>1){yes.querySelector('span').textContent='Preparing…';const files=await Promise.all(downloadItems.map(async a=>{const r=await fetch(a.download_url);if(!r.ok)throw Error('Could not prepare '+a.filename+'. Try again.');return{name:a.filename,bytes:new Uint8Array(await r.arrayBuffer())}}));url=URL.createObjectURL(makeDownloadZip(files));href=url;name='DS-Assets-'+downloadItems.length+'-files.zip'}const a=H('a');a.href=href;a.download=name;a.hidden=true;document.body.append(a);a.click();a.remove();announcement.textContent='Downloading '+downloadItems.length+(downloadItems.length===1?' file':' files');stage.dataset.downloadCount=String((Number(stage.dataset.downloadCount)||0)+downloadItems.length);dialog.close()}catch(e){error.textContent=e.message||'Download could not start. Try again.';error.hidden=false}finally{busy=false;yes.disabled=cancel.disabled=false;yes.querySelector('span').textContent='Yes';paintCount();if(url)setTimeout(()=>URL.revokeObjectURL(url),60000)}};
 // Native trap light: identical needle, halo/core blur, two phases and 7.2s clockwise lap.
 let glareSerial=0;const glareMap=new WeakMap();
 function addGlare(parent,route,width,{tinted=false}={}){
 const wrap=S('g',{class:'native-glare'});parent.append(wrap);
 for(const phase of ['0s','-3.6s']){const beam=S('g');wrap.append(beam);window.DSBorderGlare.fill(beam,route.getAttribute('d'),phase,width)}
 glareMap.set(route,wrap);return wrap;
 }
 function setGlare(route,active){glareMap.get(route)?.classList.toggle('active-glare',active)}
 function controlGlare(b){const svg=b.querySelector('svg'),path=svg.querySelector(':scope>path');svg.querySelector('.native-glare')?.remove();const g=addGlare(svg,path,SOURCE_WIDTH);g.setAttribute('transform',path.getAttribute('transform'));b.onpointerenter=()=>{if(!b.disabled)g.classList.add('active-glare')};b.onpointerleave=()=>g.classList.remove('active-glare')}
 menuRecords.forEach(rec=>{window.DSButtonColourB(rec.path);addGlare(rec.path.parentNode,rec.path,rec.path.getBBox().width,{tinted:true})});
 
 // Each native panel owns its hover light; preview selection shares the tile state.
 const galleryRim=nativeOriginal[42].querySelector('path');
 const previewRim=nativeOriginal[44].querySelector('path');
 for(const [route,name] of [[galleryRim,'thumbnails'],[previewRim,'preview']]){
  const light=addGlare(route.parentNode,route,route.getBBox().width,{tinted:true});
  light.dataset.panelGlare=name;
 }
 const previewSelect=H('button','preview-select-hit');
 previewSelect.type='button';previewSelect.setAttribute('aria-describedby','preview-filename');
 const previewBox=nativeOriginal[44].getBBox();
 previewSelect.style.cssText=`position:absolute;left:calc(${previewBox.x} * var(--u));top:calc(${previewBox.y} * var(--u));width:calc(${previewBox.width} * var(--u));height:calc(${previewBox.height} * var(--u));border-radius:calc(29.77 * var(--u))`;
 stage.append(previewSelect);
 function syncPreviewSelection(){
  const available=!!previewAsset&&!(previewAsset.link_only&&!previewAsset.official_url);
  previewSelect.disabled=busy||!available;
  previewSelect.setAttribute('aria-label',previewAsset?'Select '+previewAsset.filename+' from enlarged preview':'Select enlarged preview');
  previewSelect.setAttribute('aria-pressed',String(!!previewAsset&&selected.has(previewAsset.id)));
 }
 stage.addEventListener('library-preview-asset',event=>{const asset=currentAssets.find(a=>a.id===event.detail.id);if(asset){previewAsset=asset;syncPreviewSelection()}});
 previewSelect.onclick=()=>{
  if(!previewAsset||busy||previewSelect.disabled)return;
  if(selected.has(previewAsset.id))selected.delete(previewAsset.id);else selected.set(previewAsset.id,previewAsset);
  paintCount();
 };
 function insidePanel(route,event){
  const matrix=route.getScreenCTM();
  return !!matrix&&route.isPointInFill(new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse()));
 }
 function updatePanelHover(event){
  const blocked=!!document.querySelector('dialog[open]');
  const onControl=event.target.closest?.('button,a,input,video,audio,[role="checkbox"],.pdf-paged-tile');
  setGlare(galleryRim,!blocked&&!onControl&&insidePanel(galleryRim,event));
  setGlare(previewRim,!blocked&&insidePanel(previewRim,event));
 }
 stage.addEventListener('pointermove',updatePanelHover);
 stage.addEventListener('pointerdown',updatePanelHover);
 stage.addEventListener('pointerleave',()=>{setGlare(galleryRim,false);setGlare(previewRim,false)});
 previewSelect.addEventListener('focus',()=>{if(previewSelect.matches(':focus-visible'))setGlare(previewRim,true)});
 previewSelect.addEventListener('blur',()=>{if(!previewSelect.matches(':hover'))setGlare(previewRim,false)});
 syncPreviewSelection();
const mobileHeader=H('header','mobile-library-header');
 const mobileHome=H('a','','DeepStack · Asset Library');mobileHome.href='/asset-library/next19.html?drawer=all';mobileHeader.append(mobileHome,H('div','',document.querySelector('h1')?.textContent.replace(/^Asset Library — /,'')||'Asset Library'));stage.append(mobileHeader);
 const mobileNav=H('nav','mobile-library-nav');mobileNav.setAttribute('aria-label','Folders');stage.append(mobileNav);
 const mobileMenuLayer=H('style');
 mobileMenuLayer.textContent='#layout-stage[data-gallery-layout]:not([data-gallery-wide]) .mobile-library-nav{position:relative;z-index:5}';
 stage.append(mobileMenuLayer);
 for(const rec of menuRecords){
  const {x,y,w,h}=rec.box;
  const art=S('svg',{class:'mobile-menu-art',viewBox:`${x} ${y} ${w} ${h}`,'aria-hidden':'true'});
  const surface=rec.path.cloneNode(true);
  const local=rec.art.getCTM().inverse().multiply(rec.path.getCTM());
  surface.removeAttribute('id');
  surface.setAttribute('transform',`matrix(${local.a} ${local.b} ${local.c} ${local.d} ${local.e} ${local.f})`);
  art.append(surface);
  const label=H('span','mobile-menu-label',rec.label);
  label.setAttribute('aria-hidden','true');
  rec.hit.append(art,label);
  mobileNav.append(rec.hit);
 }
 function resize(){const u=stage.getBoundingClientRect().width/1920;document.documentElement.style.setProperty('--u',u+'px');updateMenuAssembly();if(dialog.open){paintCancel();paintYes();controlGlare(cancel);controlGlare(yes)}}new ResizeObserver(resize).observe(stage);resize();showCollection(({font:1,color:2,mov:3})[new URLSearchParams(location.search).get('folder')]||0,new URLSearchParams(location.search).get('subfolder')==='title'?'title':0);if(new URLSearchParams(location.search).get('subfolder')==='title'){menuState.root='.mov';menuState.brand='Title';setMenu()}stage.dataset.ready='true';window.DSLibraryReady?.('drawer');stage.dataset.version='02nov-logo-home';
 // Refresh the catalogue when returning to the test; retain existing checks and current folder.
 window.addEventListener('focus',async()=>{try{const r=await fetch('/asset-library/data/bins.json');if(!r.ok)return;const j=await r.json();const next=[...j.bins.filter(a=>a.download_ready!==false),...brandAssets,...await deepVisionPdfs()];if(JSON.stringify(next.map(a=>a.id+':'+a.revision))!==JSON.stringify(assets.map(a=>a.id+':'+a.revision))){assets=next;showCollection(activeGroup,activeSub)}}catch{}});
})().catch(error=>{console.error(error);if(window.DSLibraryLoadFailed){window.DSLibraryLoadFailed();return;}const e=document.createElement('p');e.className='load-error';e.setAttribute('role','alert');e.textContent=error.message||'The library could not load. Refresh to try again.';document.querySelector('#layout-stage').append(e)});
