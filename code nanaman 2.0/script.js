/* ===== Food Park Go – script.js ===== */

/* PARTICIPATING STALLS
   Palitan ang "img" ng path ng sarili mong larawan (ilagay sa mismong folder ng index.html).
   Pansamantala, larawan ng best-seller ng bawat stall ang gamit. Kapag wala pa ang file, emoji muna ang ipapakita. */
   const ST=[
      {n:"Lola's Grill",d:"Rice meals • Grilled specialties",r:4.8,e:"🔥",img:"chicken inasal.jpg"},
      {n:"Fresh Sip Bar",d:"Drinks • Fruit shakes",r:4.6,e:"🥤",img:"Mango Shake.jpg"},
      {n:"Sweet Spot",d:"Desserts • Snacks",r:4.7,e:"🍨",img:"halo-halo special.jpg"}];
     
     /* MENU ITEMS (s = index ng stall sa ST) */
     const M=[
     {id:1,img:"sisig rice bowl.jpg",s:0,n:"Sisig Rice Bowl",p:95,c:"Rice Meals",e:"🍚",r:4.8,v:326,best:1,d:"Crispy pork sisig on steamed rice with a calamansi wedge."},
     {id:2,img:"chicken inasal.jpg",s:0,n:"Chicken Inasal",p:120,c:"Rice Meals",e:"🍗",r:4.7,v:210,d:"Charcoal-grilled chicken, garlic rice and atchara."},
     {id:3,img:"pork barbecue skewers.jpg",s:0,n:"Pork BBQ Skewers",p:40,c:"Snacks",e:"🍢",r:4.5,v:154,d:"Two sweet-smoky skewers brushed with house marinade."},
     {id:4,img:"Mango Shake.jpg",s:1,n:"Mango Shake",p:65,c:"Drinks",e:"🥭",r:4.7,v:189,d:"Ripe Guimaras mango blended with milk and ice."},
     {id:5,img:"iced tea.jpg",s:1,n:"Iced Tea",p:45,c:"Drinks",e:"🧋",r:4.4,v:97,d:"Freshly brewed black tea with lemon, served cold."},
     {id:6,img:"halo-halo special.jpg",s:2,n:"Halo-Halo Special",p:75,c:"Desserts",e:"🍧",r:4.9,v:402,d:"Shaved ice, leche flan, ube, sweet beans and ice cream."},
     {id:7,img:"turon.jpg",s:2,n:"Turon",p:35,c:"Snacks",e:"🍌",r:4.6,v:120,d:"Banana and jackfruit rolled in lumpia wrapper, caramelized."}];
     
     /* HOME BANNER: ilagay ang sarili mong larawan sa folder ng index.html at pangalanan na hero.jpg
        (pinakamaganda ang pahalang na larawan, mga 800x400). Kapag wala pa, 🍜 ang ipapakita. */
     const HERO={n:"",img:"all in.jpg",e:"🍜"};
     
     /* WELCOME SLIDES (n:"" = pampalamuti lang ang larawan, kaya walang alt text) */
     const OB=[
      {n:"",img:"chicken inasal.jpg",e:"🍗",t:"Delicious Food",d:"Browse every stall in the food park and find your favorites."},
      {n:"",img:"Mango Shake.jpg",e:"🥭",t:"Order from your table",d:"Scan your table, add dishes from any stall, and pay in one go."},
      {n:"",img:"halo-halo special.jpg",e:"🍧",t:"Track and pick up",d:"Watch your order progress and pick it up when it's ready."}];
     
     const SZ={Small:-10,Medium:0,Large:20};
     const AD={"Rice Meals":[["Extra Rice",15],["Extra Egg",20],["Iced Tea (upgrade)",25]],Drinks:[["Less sugar",0],["Extra ice",0],["Add pearls",15]],Desserts:[["Extra leche flan",20],["Extra ice cream",25]],Snacks:[["Extra dip",10]]};
     const CATS=["All","Rice Meals","Drinks","Desserts","Snacks"],ICO={"Rice Meals":"🍚",Drinks:"🥤",Desserts:"🍧",Snacks:"🍢"};
     const FEE=15,F=n=>"₱"+n.toFixed(2),$=s=>document.querySelector(s);
     
     /* APP STATE */
     const S={scr:"welcome",ob:0,hist:[],cat:"All",stall:-1,q:"",cart:[],sel:null,pay:"gcash",num:"",order:null,undo:null};
     let tt,pt;
     
     /* ICONS (inline SVG) */
     const svg=p=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
     const P={home:'<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',menu:'<path d="M6 3v8M9 3v8M6 7h3M7.5 11v10M17 3c-2 2-2 6 0 8v10"/>',cart:'<path d="M3 4h2l2.5 11h10L20 7H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',orders:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',back:'<path d="M15 5l-7 7 7 7"/>',check:'<path d="M5 12l5 5 9-10"/>'};
     
     /* NAVIGATION */
     function go(s){S.hist.push(S.scr);S.scr=s;draw()}
     function back(){S.scr=S.hist.pop()||"home";draw()}
     function tab(s){S.hist=[];S.scr=s;draw()}
     
     /* FEEDBACK */
     function toast(m,u){clearTimeout(tt);const o=$(".toast");o&&o.remove();const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.innerHTML=`<span>✓</span><span>${m}</span>${u?'<button onclick="undo()">Undo</button>':""}`;$("#ph").append(d);tt=setTimeout(()=>d.remove(),3200)}
     
     /* CART HELPERS */
     const count=()=>S.cart.reduce((a,l)=>a+l.q,0);
     const sub=()=>S.cart.reduce((a,l)=>a+l.u*l.q,0);
     function unit(sl){const m=sl.m;return m.p+SZ[sl.sz]+sl.ad.reduce((a,n)=>a+AD[m.c].find(x=>x[0]==n)[1],0)}
     function pushLine(m,sz,ad,note,q){const k=m.id+sz+ad.join()+note;const ex=S.cart.find(l=>l.k==k);const u=unit({m,sz,ad});if(ex)ex.q+=q;else S.cart.push({k,m,sz,ad,note,q,u})}
     function quick(id,e){e.stopPropagation();pushLine(M.find(x=>x.id==id),"Medium",[],"",1);toast("Added to cart ✓");paint()}
     function paint(){document.querySelectorAll(".cb").forEach(c=>{c.textContent=count()||"";c.style.display=count()?"":"none"})}
     
     /* IMAGE HELPER: larawan ang ipapakita; emoji kapag wala ang file.
        pic(item, size, cssClass): size sa px (0 = default size ng class) */
     function pic(t,sz,cls="tile"){return `<div class="${cls} simg"${sz?` style="width:${sz}px;height:${sz}px;font-size:${Math.round(sz*.5)}px"`:""}><span aria-hidden="true">${t.e}</span><img src="${t.img}" alt="${t.n}" onerror="this.remove()"></div>`}
     
     /* SHARED UI PIECES */
     function hdr(t,bk,cart=true){return `<header>${bk?`<button class="ib" aria-label="Go back" onclick="back()">${svg(P.back)}</button>`:`<span class="ib" aria-hidden="true">${svg(P.menu)}</span>`}<div class="t">${t}</div>${cart?`<button class="ib" aria-label="Open cart" onclick="tab('cart')">${svg(P.cart)}<span class="bd cb" ${count()?"":'style="display:none"'}>${count()||""}</span></button>`:'<span class="ib" style="background:none"></span>'}</header>`}
     function nv(){const T=[["home",P.home,"Home"],["menu",P.menu,"Menu"],["cart",P.cart,"Cart"],["status",P.orders,"Orders"]];return `<nav aria-label="Main">${T.map(t=>`<button class="${S.scr==t[0]?"on":""}" ${S.scr==t[0]?'aria-current="page"':""} onclick="tab('${t[0]}')"><i>${svg(t[1])}</i>${t[2]}${t[0]=="cart"?`<span class="bd nb cb" ${count()?"":'style="display:none"'}>${count()||""}</span>`:""}</button>`).join("")}</nav>`}
     
     /* SCREEN RENDERER */
     function draw(){
      const s=S.scr;let h="",n=0,ft="";
     
      /* 1. HOME */
      /* 0. WELCOME */
      if(s=="welcome"){const o=OB[S.ob],last=S.ob==OB.length-1;h=`<div class="wl"><button class="skip" onclick="tab('home')">Skip</button><div class="ring" aria-hidden="true">${pic(o,0,"wp")}</div><h1>${o.t}</h1><p class="mu wd">${o.d}</p><div class="dots">${OB.map((_,i)=>`<button aria-label="Go to slide ${i+1}" ${i==S.ob?'aria-current="true"':""} onclick="S.ob=${i};draw()"><span class="${i==S.ob?"on":""}"></span></button>`).join("")}</div><button class="btn go" onclick="${last?"tab('home')":"S.ob++;draw()"}">${last?"Get started":"Next"}</button></div>`}
     
      /* 1. HOME */
      else if(s=="home"){n=1;h=hdr("Food Park Go",0)+`<main>${pic(HERO,0,"hero hh")}
      <div class="mu">Table No. 12</div><h2 style="font-size:26px;margin-top:2px">Hi John Talla!</h2><div class="vf">${svg(P.check)}Scan verified — browse and order below</div>
      <input class="search" readonly placeholder="Search stalls or dishes…" aria-label="Search stalls or dishes" onclick="tab('menu')">
      <div class="sec">Categories</div><div class="chips">${CATS.slice(1).map(c=>`<button class="chip" onclick="S.cat='${c}';S.stall=-1;S.q='';tab('menu')">${ICO[c]} ${c}</button>`).join("")}</div>
      <div class="row" style="justify-content:space-between"><div class="sec" style="margin:8px 0">Participating stalls</div><button class="mu b" onclick="S.cat='All';S.stall=-1;tab('menu')">See all</button></div>
      ${ST.map((t,i)=>`<div class="card row" style="margin-bottom:10px">${pic(t,76)}<div style="flex:1"><div class="b">${t.n}</div><div class="mu">${t.d}</div><div class="mu">★ ${t.r}</div></div><button class="sm" onclick="S.stall=${i};S.cat='All';S.q='';tab('menu')" aria-label="View ${t.n} menu">View</button></div>`).join("")}
      <button class="btn" style="margin-top:6px" onclick="S.stall=-1;S.cat='All';tab('menu')">Browse full menu</button></main>`}
     
      /* 2. MENU */
      else if(s=="menu"){n=1;h=hdr("Menu",0)+`<main><input class="search" id="q" value="${S.q}" placeholder="Search menu…" aria-label="Search menu" oninput="S.q=this.value;list()">
      <div class="mu" style="margin:10px 0 0">Filter by stall</div><div class="chips">${["All",...ST.map(t=>t.n)].map((t,i)=>`<button class="chip ${S.stall==i-1?"on":""}" onclick="S.stall=${i-1};draw()">${t}</button>`).join("")}</div>
      <div class="chips" style="padding-top:0">${CATS.map(c=>`<button class="chip ${S.cat==c?"on":""}" onclick="S.cat='${c}';draw()">${c}</button>`).join("")}</div><div id="list"></div></main>`}
     
      /* 3. ITEM DETAILS */
      else if(s=="detail"){const d=S.sel,m=d.m,u=unit({m,sz:d.sz,ad:d.ad});
      h=hdr("Item details",1)+`<main>${pic(m,0,"hero")}<h2 style="font-size:26px">${m.n}</h2><div class="mu" style="margin:4px 0 6px">${ST[m.s].n} • <span style="color:var(--wr);font-weight:800">★ ${m.r}</span> (${m.v})</div><p style="margin:0 0 6px">${m.d}</p>
      <div class="sec">Size</div><div class="row" role="radiogroup" aria-label="Size">${Object.keys(SZ).map(z=>`<button role="radio" aria-checked="${d.sz==z}" class="opt ${d.sz==z?"on":""}" style="flex:1;justify-content:center;flex-direction:column;gap:0" onclick="S.sel.sz='${z}';draw()">${z}<span class="mu">${SZ[z]?(SZ[z]>0?"+":"−")+"₱"+Math.abs(SZ[z]):"Regular"}</span></button>`).join("")}</div>
      <div class="sec">Add-ons <span class="mu">(optional)</span></div>${AD[m.c].map(a=>{const on=d.ad.includes(a[0]);return `<button role="checkbox" aria-checked="${on}" class="opt ${on?"on":""}" onclick="tg('${a[0]}')"><span class="row"><span class="mk sq">${on?"✓":""}</span>${a[0]}</span><span class="mu">${a[1]?"+₱"+a[1]:"Free"}</span></button>`}).join("")}
      <div class="sec">Special instructions</div><textarea rows="2" maxlength="80" aria-label="Special instructions" placeholder="e.g. less salty, no onions" oninput="S.sel.note=this.value">${d.note}</textarea>
      <div class="row" style="justify-content:space-between;margin-top:14px"><span class="b">Quantity</span><div class="step"><button aria-label="Decrease quantity" onclick="S.sel.q=Math.max(1,S.sel.q-1);draw()">−</button><span>${d.q}</span><button aria-label="Increase quantity" onclick="S.sel.q=Math.min(10,S.sel.q+1);draw()">+</button></div></div></main>`;
      ft=`<div class="bar"><button class="btn" onclick="addSel()">Add to cart — ${F(u*d.q)}</button></div>`}
     
      /* 4. CART */
      else if(s=="cart"){n=1;h=hdr("Your cart",S.hist.length>0,0);
       if(!S.cart.length)h+=`<main><div class="empty"><div class="e">🛒</div><h3 style="font-size:22px;margin:8px 0">Your cart is empty</h3><p class="mu">Add dishes from any stall. You can mix stalls in one order.</p><button class="btn" onclick="tab('menu')">Browse menu</button></div></main>`;
       else{const g=[...new Set(S.cart.map(l=>l.m.s))];h+=`<main>${g.map(si=>`<div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;margin-bottom:6px"><span class="b">${ST[si].e} ${ST[si].n}</span><span class="badge b1">In cart</span></div>${S.cart.map((l,i)=>l.m.s!=si?"":`<div class="row" style="padding:8px 0;border-top:1px solid var(--bd)">${pic(l.m,48)}<div style="flex:1;min-width:0"><div class="b">${l.m.n}</div><div class="mu">${l.sz}${l.ad.length?" • "+l.ad.join(", "):""}${l.note?" • “"+l.note+"”":""}</div><div class="pr" style="font-size:15px">${F(l.u*l.q)}</div></div><div style="text-align:center"><div class="step"><button aria-label="Decrease" onclick="chg(${i},-1)">−</button><span>${l.q}</span><button aria-label="Increase" onclick="chg(${i},1)">+</button></div><button class="mu b" style="min-height:32px" onclick="rm(${i})">Remove</button></div></div>`).join("")}</div>`).join("")}
       <button class="btn g" onclick="tab('menu')">+ Add items from another stall</button>
       <div class="card sum" style="margin-top:12px"><div><span>Subtotal</span><span>${F(sub())}</span></div><div><span>Service fee</span><span>${F(FEE)}</span></div><div class="tot"><span>Total</span><b>${F(sub()+FEE)}</b></div></div></main>`;ft=`<div class="bar"><button class="btn" onclick="go('pay')">Proceed to payment</button></div>`}}
     
      /* 5. PAYMENT */
      else if(s=="pay"){const e=S.pay!="cash",ok=!e||/^09\d{9}$/.test(S.num);h=hdr("Payment",1,0)+`<main><div class="card sum"><div class="b" style="margin-bottom:4px">Order summary • Table 12</div>${S.cart.map(l=>`<div><span>${l.q}× ${l.m.n}</span><span>${F(l.u*l.q)}</span></div>`).join("")}<div class="tot"><span>Total</span><b>${F(sub()+FEE)}</b></div></div>
      <div class="sec">Pay with</div>${[["gcash","💙","GCash"],["maya","💚","Maya"],["cash","💵","Cash at the counter"]].map(p=>`<button role="radio" aria-checked="${S.pay==p[0]}" class="opt ${S.pay==p[0]?"on":""}" onclick="S.pay='${p[0]}';draw()"><span class="row"><span class="mk">${S.pay==p[0]?"●":""}</span>${p[1]} ${p[2]}</span></button>`).join("")}
      ${e?`<label class="b" for="num" style="display:block;margin:12px 0 6px">${S.pay=="gcash"?"GCash":"Maya"} mobile number</label><input class="search" id="num" inputmode="numeric" maxlength="11" placeholder="09XX XXX XXXX" value="${S.num}" oninput="S.num=this.value.replace(/\\D/g,'');this.value=S.num;chk()"><div class="err" id="er" role="alert"></div>`:`<p class="mu">Pay when you pick up. We'll hold your order until it's paid.</p>`}</main>`;
      ft=`<div class="bar"><button class="btn" id="pb" ${ok?"":"disabled"} onclick="ask()">Place order — ${F(sub()+FEE)}</button></div>`}
     
      /* 6. ORDER STATUS */
      else if(s=="status"){n=1;const o=S.order;h=hdr("Order status",0,0);
      if(!o)h+=`<main><div class="empty"><div class="e">🧾</div><h3 style="font-size:22px;margin:8px 0">No active orders</h3><p class="mu">Your order progress will show up here after you pay.</p><button class="btn" onclick="tab('menu')">Order food</button></div></main>`;
      else{const mn=Math.min(...o.st),L=["Received","Preparing","Ready"],B=[["b0","⏳ Received"],["b1","👨‍🍳 Preparing"],["b2","✓ Ready"]];h+=`<main><div class="ok" role="status">✓ Order #${o.no} confirmed! Thank you — we notified ${o.names.length} stall${o.names.length>1?"s":""}.</div>
      <div class="stp" aria-label="Overall progress">${L.map((l,i)=>`<div class="${i<mn?"d":i==mn?(mn==2?"d":"c"):""}"><i>${i<mn||mn==2?"✓":i+1}</i>${l}</div>`).join("")}</div>
      <div class="sec">Per-stall progress</div>${o.names.map((nm,i)=>`<div class="card row" style="margin-bottom:10px"><div class="tile" style="width:48px;height:48px;font-size:26px">${ST[o.ids[i]].e}</div><div style="flex:1"><div class="b">${nm}</div><div class="mu">${o.st[i]==2?"Pick up at the stall counter":o.st[i]==1?"About "+(2+i)+" min left":"Waiting for the kitchen"}</div></div><span class="badge ${B[o.st[i]][0]}">${B[o.st[i]][1]}</span></div>`).join("")}
      <div class="card" style="background:var(--o2);border-style:dashed"><div class="b">Live updates</div><div class="mu">You'll get a sound and a vibration when each item is ready. Show Table 12 at the stall to pick up.</div></div>
      <button class="btn g" style="margin-top:14px" onclick="tab('home')">Back to home</button></main>`}}
     
      $("#ph").innerHTML=h+ft+(n?nv():"");
      if(s=="menu")list();
      const m=$("main");m&&(m.scrollTop=0)}
     
     /* MENU LIST (search + filters) */
     function list(){const q=S.q.toLowerCase(),L=M.filter(m=>(S.stall<0||m.s==S.stall)&&(S.cat=="All"||m.c==S.cat)&&(m.n+ST[m.s].n).toLowerCase().includes(q));
      $("#list").innerHTML=L.length?L.map(m=>`<div class="gi" onclick="open_(${m.id})" role="button" tabindex="0" onkeydown="if(event.key=='Enter')open_(${m.id})">${pic(m,0,"mi")}${m.best?'<span class="badge b1 bs">★ Best seller</span>':""}<div class="b gn">${m.n}</div><div class="mu">${ST[m.s].n}</div><div class="row gb"><span class="pr">${F(m.p)}</span><button class="add" aria-label="Add ${m.n} to cart" onclick="quick(${m.id},event)">+</button></div></div>`).join(""):`<div class="empty"><div class="e">🔎</div><p class="b">No dishes match “${S.q.replace(/</g,"")}”.</p><p class="mu">Try another word or clear the filters.</p><button class="btn g" onclick="S.q='';S.cat='All';S.stall=-1;draw()">Clear filters</button></div>`}
     
     /* ITEM DETAILS + CART ACTIONS */
     function open_(id){S.sel={m:M.find(x=>x.id==id),sz:"Medium",ad:[],note:"",q:1};go("detail")}
     function tg(a){const x=S.sel.ad,i=x.indexOf(a);i<0?x.push(a):x.splice(i,1);draw()}
     function addSel(){const d=S.sel;pushLine(d.m,d.sz,d.ad.slice(),d.note.trim(),d.q);S.hist.pop();S.scr="menu";draw();toast("Added to cart ✓ — "+d.m.n)}
     function chg(i,d){const l=S.cart[i];l.q=Math.min(10,l.q+d);if(l.q<1)return rm(i);draw()}
     function rm(i){S.undo={l:S.cart[i],i};S.cart.splice(i,1);draw();toast("Item removed",1)}
     function undo(){if(S.undo){S.cart.splice(S.undo.i,0,S.undo.l);S.undo=null;draw()}}
     
     /* PAYMENT: validation, confirm dialog, place order, live tracking */
     function chk(){const ok=/^09\d{9}$/.test(S.num);$("#pb").disabled=!ok;$("#er").textContent=S.num.length>=11&&!ok?"Enter an 11-digit number starting with 09.":""}
     function ask(){const w=S.pay=="cash"?"Cash at the counter":S.pay=="gcash"?"GCash":"Maya",d=document.createElement("div");d.className="ov";d.innerHTML=`<div class="sheet" role="dialog" aria-modal="true" aria-label="Confirm order"><h3 style="font-size:24px">Place this order?</h3><p class="mu">You'll pay ${F(sub()+FEE)} with ${w}. Stalls start cooking right after you confirm.</p><button class="btn" onclick="place()">Yes, place order</button><button class="btn g" style="margin-top:8px;border-color:var(--bd);color:var(--tx)" onclick="this.closest('.ov').remove()">Cancel</button></div>`;$("#ph").append(d)}
     function place(){const ids=[...new Set(S.cart.map(l=>l.m.s))];S.order={no:"0231",ids,names:ids.map(i=>ST[i].n),st:ids.map(()=>0)};S.cart=[];S.hist=[];S.scr="status";S.num="";draw();navigator.vibrate&&navigator.vibrate(60);
      clearInterval(pt);let t=0;pt=setInterval(()=>{const o=S.order,i=t%o.st.length;t++;let k=o.st.findIndex(x=>x<2);if(k<0){clearInterval(pt);return}k=o.st[i]<2?i:k;o.st[k]++;if(S.scr=="status")draw();if(o.st[k]==2)toast(o.names[k]+" order is ready!");if(o.st.every(x=>x==2))clearInterval(pt)},3500)}
     
     draw();