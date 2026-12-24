const PANS={half:{n:'half sheet',w:18,d:13},quarter:{n:'quarter sheet',w:13,d:9.5}};
const $=id=>document.getElementById(id);
function draw(){
  const W=parseFloat($('ow').value),D=parseFloat($('od').value),p=PANS[$('pan').value],v=$('verdict');
  if(!(W>=8&&W<=40&&D>=8&&D<=40)){v.textContent='Enter a width and depth between 8 and 40 inches.';$('drawing').innerHTML='';return}
  const gap=(w,d)=>Math.min((W-w)/2,(D-d)/2),turn=gap(p.d,p.w)>gap(p.w,p.d);
  const w=turn?p.d:p.w,d=turn?p.w:p.d,g=gap(w,d),r=Math.round(g*100)/100,how=turn?' turned sideways':'';
  const state=g>=1.5?'ok':g>=1?'tight':'no';
  v.textContent=state==='ok'?`A ${p.n} fits${how}, with ${r} in of space at the tightest side.`:
    state==='tight'?`A ${p.n} just fits${how}. The tightest side has ${r} in, and 1.5 in or more is better.`:
    g>=0?`Too close. The tightest side has only ${r} in, and air needs at least 1 in.`:`A ${p.n} won't go in this oven.`;
  const s=20,m=46,X=m+(W-w)/2*s,Y=m+(D-d)/2*s,c={ok:'#7fd6a4',tight:'#ffc93c',no:'#ff8f78'}[state];
  let bars='';for(let x=1;x<W;x+=1.25)bars+=`<line x1="${m+x*s}" x2="${m+x*s}" y1="${m+6}" y2="${m+D*s-6}"/>`;
  $('drawing').innerHTML=`<svg viewBox="0 0 ${W*s+m*2} ${D*s+m*2}" role="img" aria-label="Oven rack from above with the pan drawn to scale">
  <rect x="${m}" y="${m}" width="${W*s}" height="${D*s}" rx="6" fill="#2340b8" stroke="#ffffff" stroke-width="3"/>
  <g stroke="#8ea2f0" stroke-width="2">${bars}</g>
  <rect x="${X}" y="${Y}" width="${w*s}" height="${d*s}" rx="14" fill="${c}"/>
  <rect x="${X+14}" y="${Y+14}" width="${w*s-28}" height="${d*s-28}" rx="8" fill="none" stroke="#141a3c" stroke-opacity=".45" stroke-width="2"/>
  <g font-family="Gabarito,system-ui,sans-serif" font-weight="600" text-anchor="middle">
  <text x="${X+w*s/2}" y="${Y+d*s/2+8}" font-size="24" fill="#141a3c">${w} x ${d} in</text>
  <text x="${m+W*s/2}" y="30" font-size="21" fill="#ffffff">${W} in wide</text>
  <text transform="translate(30 ${m+D*s/2}) rotate(-90)" font-size="21" fill="#ffffff">${D} in deep</text></g></svg>`;
}
['ow','od','pan'].forEach(i=>$(i).addEventListener('input',draw));draw();
