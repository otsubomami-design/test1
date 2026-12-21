(function(){
 var f=document.getElementById('f'),cur=1,max=3,bars=document.querySelectorAll('.progress div'),next=document.getElementById('next'),back=document.getElementById('back');
 function val(n){var els=f.elements[n];if(!els)return'';if(els.length!==undefined&&els.tagName!=='SELECT'){var a=[];for(var i=0;i<els.length;i++)if(els[i].checked)a.push(els[i].value);return a.join(',')}if(els.type==='checkbox')return els.checked?'1':'';return els.value.trim()}
 function ok(n,v){if(n==='tel')return /^0\d{9,10}$/.test(v.replace(/-/g,''));return !!v}
 function check(){var good=true;document.querySelectorAll('.pstep[data-s="'+cur+'"] .field[data-req]').forEach(function(el){var n=el.dataset.req,b=ok(n,val(n));el.classList.toggle('bad',!b);if(!b)good=false});return good}
 function show(s){cur=s;document.querySelectorAll('.pstep').forEach(function(p){p.classList.toggle('active',+p.dataset.s===s)});bars.forEach(function(b,i){b.classList.toggle('on',i<s)});back.style.visibility=s>1?'visible':'hidden';next.textContent=s===max?'この内容で申し込む':'次へ ▶';if(location.hash!=='#form-step'+s)history.replaceState(null,'','#form-step'+s)}
 next.onclick=function(){if(!check())return;if(cur<max){show(cur+1);document.getElementById('form').scrollIntoView({behavior:'smooth'})}else{var o={};['trade','exp','lic','style','wish','pref','when','name','age','tel','mail','time'].forEach(function(n){o[n]=val(n)});f.style.display='none';document.querySelector('.progress').style.display='none';document.getElementById('thanks').style.display='block';document.getElementById('dump').textContent='送信予定データ（確認用）\n'+JSON.stringify(o,null,2)}};
 back.onclick=function(){if(cur>1)show(cur-1)};
 f.addEventListener('change',function(e){var fl=e.target.closest('.field.bad');if(fl&&ok(fl.dataset.req,val(fl.dataset.req)))fl.classList.remove('bad')});
 var m=location.hash.match(/^#form-step(\d)$/);if(m){show(+m[1]);document.getElementById('form').scrollIntoView()}
})();
