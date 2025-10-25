document.getElementById('inBtn')?.addEventListener('click', async ()=>{
  const email = document.getElementById('email').value;
  if (!email) return alert('Nhập email');
  const res = await fetch('/api/clock', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email, type:'in'})});
  const j = await res.json();
  if (j.error) return alert(j.error);
  document.getElementById('msg').textContent = 'Đã chấm công vào: ' + new Date(j.record.time).toLocaleString();
});
document.getElementById('outBtn')?.addEventListener('click', async ()=>{
  const email = document.getElementById('email').value;
  if (!email) return alert('Nhập email');
  const res = await fetch('/api/clock', {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({email, type:'out'})});
  const j = await res.json();
  if (j.error) return alert(j.error);
  document.getElementById('msg').textContent = 'Đã chấm công ra: ' + new Date(j.record.time).toLocaleString();
});
