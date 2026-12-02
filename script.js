const MY_NUMBER = "2349130817724"; // 09130817724

document.getElementById('findBtn').addEventListener('click', () => {
  const desc = document.getElementById('descInput').value.toLowerCase();
  const gender = document.getElementById('genderInput').value;
  const culture = document.getElementById('cultureInput').value;
  const box = document.getElementById('suggestion');
  box.style.display = 'block';
  if(!desc){ box.innerHTML = 'Abeg describe am first'; return; }
  let style="", reason="";
  const isMan = gender === 'man';
  if(culture === 'yoruba'){ style = isMan ? "👑 Agbada + Fila" : "👗 Aso Oke + Gele"; reason = "For Yoruba Owambe, na the main."; }
  else if(culture === 'igbo'){ style = isMan ? "👑 Isiagu + Red Cap" : "👑 George + Coral"; reason = "For Igbo wedding, na the king/queen cloth."; }
  else if(culture === 'hausa'){ style = "✨ Kaftan + Cap"; reason = "For Northern wedding, Kaftan dey royal."; }
  else if(culture === 'edo'){ style = isMan ? "👑 Edo Groom - Coral + Staff" : "👑 Edo Bride - Coral Crown"; reason = "For Edo wedding, coral na royalty."; }
  else if(culture === 'efik'){ style = "✨ Calabar Bride / Groom - Coral"; reason = "For Calabar wedding, beaded red cloth na the main."; }
  else if(culture === 'tiv'){ style = "🦓 Tiv Black & White Cloth"; reason = "For Tiv wedding, na identity."; }
  else if(culture === 'ijaw'){ style = "👑 Ijaw George + Coral"; reason = "For Ijaw wedding, George + coral na queen look."; }
  else if(culture === 'kanuri'){ style = "👑 Kanuri Boubou + Cap"; reason = "For Borno wedding, big Boubou dey show royalty."; }
  else if(culture === 'nupe'){ style = "🧵 Nupe Woven"; reason = "For Nupe wedding, woven na tradition."; }
  else if(culture === 'urhobo'){ style = "👗 Urhobo George + Coral"; reason = "For Urhobo wedding, George + coral na bride cloth."; }
  else { style = isMan ? "👔 Senator Set" : "👗 Ankara Gown"; reason = "Fit any occasion."; }
  const msg = encodeURIComponent("Hello, I want to ask if this cloth is okay? " + style + " - " + desc);
  box.innerHTML = `<h3>${style}</h3><p><b>Why:</b> ${reason}</p><p>Not for sale. Just ask me if e okay.</p><a class="ask-link" href="https://wa.me/${MY_NUMBER}?text=${msg}" target="_blank">💬 Ask me on WhatsApp - 09130817724</a>`;
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.pin').forEach(pin => { pin.style.display = (f === 'all' || pin.dataset.cat === f) ? 'block' : 'none'; });
  });
});

document.addEventListener('click', (e) => {
  if(e.target.classList.contains('ask-btn')){
    const name = e.target.dataset.name;
    const msg = encodeURIComponent("Hello, I see this cloth for DRESS NAIJA: " + name + ". Abeg, is this cloth okay for me?");
    window.open("https://wa.me/" + MY_NUMBER + "?text=" + msg, "_blank");
  }
});
