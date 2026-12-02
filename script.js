// FINDER - ALL CULTURES
document.getElementById('findBtn').addEventListener('click', () => {
  const desc = document.getElementById('descInput').value.toLowerCase();
  const gender = document.getElementById('genderInput').value;
  const culture = document.getElementById('cultureInput').value;
  const box = document.getElementById('suggestion');
  box.style.display = 'block';
  if(!desc){ box.innerHTML = 'Abeg describe am first, e.g "I be Edo bride, wedding Saturday"'; return; }
  let style="", reason="", price="";
  const isMan = gender === 'man';
  if(culture === 'yoruba'){ style = isMan ? "👑 Royal Agbada + Fila" : "👗 Aso Oke + Big Gele"; reason = "For Yoruba Owambe, Aso Oke / Agbada na the main. E no get competition."; price = "Tailor: ₦50k - ₦85k"; }
  else if(culture === 'igbo'){ style = isMan ? "👑 Isiagu + Red Cap + Coral Beads" : "👑 George Wrapper + Blouse + Coral"; reason = "For Igbo traditional wedding, George na queen cloth, Isiagu na king cloth."; price = "Tailor: ₦60k - ₦90k"; }
  else if(culture === 'hausa'){ style = "✨ Kaftan + Cap / Hijab Style"; reason = "For Northern wedding, Kaftan dey royal and decent. Na the best."; price = "Tailor: ₦45k - ₦70k"; }
  else if(culture === 'edo'){ style = isMan ? "👑 Edo Groom - White + Coral + Staff" : "👑 Edo Bride - Coral Crown + Red Gown"; reason = "For Edo wedding, coral na royalty. No coral, no Edo bride."; price = "Tailor: ₦75k - ₦120k"; }
  else if(culture === 'efik'){ style = "✨ Ofod Ukod Anwang - Calabar Bride / Velvet + Coral - Groom"; reason = "For Calabar wedding, this beaded red cloth na the main. Very royal."; price = "Tailor: ₦60k - ₦95k"; }
  else if(culture === 'tiv'){ style = "🦓 Tiv Black & White Cloth + Beaded Cap"; reason = "For Tiv wedding, black & white striped cloth na identity. Wear am proud."; price = "Tailor: ₦30k - ₦45k"; }
  else if(culture === 'ijaw'){ style = "👑 Ijaw / Kalabari George + Coral"; reason = "For Ijaw wedding, George + coral beads na the queen look."; price = "Tailor: ₦65k - ₦90k"; }
  else if(culture === 'kanuri'){ style = "👑 Kanuri Grand Boubou + Cap"; reason = "For Borno wedding, big Boubou dey show royalty."; price = "Tailor: ₦50k - ₦75k"; }
  else if(culture === 'nupe'){ style = "🧵 Nupe Woven + Embroidery"; reason = "For Nupe wedding, woven cloth na tradition."; price = "Tailor: ₦35k - ₦55k"; }
  else if(culture === 'urhobo'){ style = "👗 Urhobo George + Coral"; reason = "For Urhobo wedding, George + coral na the bride cloth."; price = "Tailor: ₦60k - ₦85k"; }
  else if(desc.includes('wedding') || desc.includes('owambe')){
    if(desc.includes('shine') || desc.includes('loud')){ style = "👗 Royal Aso Oke + Big Gele"; reason = "Aso Oke go make you shine for Owambe."; price = "Tailor: ₦45k - ₦80k"; }
    else { style = isMan ? "👑 Royal Agbada" : "👗 Simple Ankara Gown"; reason = "Classy, no too loud, but you go still fine."; price = "Tailor: ₦25k - ₦40k"; }
  }
  else if(desc.includes('church')){ style = isMan ? "👔 Clean Senator Set" : "👗 Long Ankara / Buba & Wrapper"; reason = "For church, make am decent but fine."; price = "Tailor: ₦20k - ₦35k"; }
  else if(desc.includes('birthday') || desc.includes('party')){ style = isMan ? "✨ Senator + Sneakers" : "✨ Short Ankara / Two-Piece"; reason = "For party, you need free style wey you fit dance."; price = "Tailor: ₦20k - ₦30k"; }
  else if(desc.includes('office') || desc.includes('work')){ style = isMan ? "👔 Corporate Senator" : "👗 Corporate Ankara Gown"; reason = "For office, make am neat and simple."; price = "Tailor: ₦25k - ₦35k"; }
  else { style = isMan ? "👔 Senator Set - Safe Style" : "👗 Ankara Gown - Safe Style"; reason = "Ankara / Senator dey fit any occasion."; price = "Tailor: ₦25k - ₦40k"; }
  box.innerHTML = `<h3>${style}</h3><p><b>Why:</b> ${reason}</p><p><b>💰 ${price}</b></p><p>📸 Scroll down see similar styles!</p>`;
});

// FILTER
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.pin').forEach(pin => { pin.style.display = (f === 'all' || pin.dataset.cat === f) ? 'block' : 'none'; });
  });
});

// ADD PIN
document.getElementById('addBtn').addEventListener('click', () => {
  const img = document.getElementById('imgInput').value;
  const title = document.getElementById('titleInput').value;
  const cat = document.getElementById('catInput').value;
  const price = document.getElementById('priceInput').value;
  if(!img) return alert('Put image link first');
  const div = document.createElement('div');
  div.className = 'pin'; div.dataset.cat = cat;
  div.innerHTML = `<img src="${img}"><p>${title || 'New Style'}</p><span class="tag">${cat}</span><span class="price">₦${price || '---'}</span><button class="like-btn">❤️ 0</button><a class="wa-btn" href="https://wa.me/2340000000000?text=I%20want%20this%20style" target="_blank">💬 Chat Tailor</a>`;
  document.getElementById('board').prepend(div);
});

// LIKE
document.addEventListener('click', (e) => {
  if(e.target.classList.contains('like-btn')){
    let n = parseInt(e.target.textContent.replace('❤️ ','')) || 0;
    e.target.textContent = '❤️ ' + (n+1);
  }
});

// FALLBACK IMAGE
document.addEventListener('error', (e) => {
  if(e.target.tagName === 'IMG'){ e.target.src = 'https://via.placeholder.com/400x500?text=DRESS+NAIJA'; }
}, true);
