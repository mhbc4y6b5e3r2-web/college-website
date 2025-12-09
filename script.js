const cardsEl = document.getElementById('cards');
const searchEl = document.getElementById('search');
const cityFilter = document.getElementById('cityFilter');

let colleges = [];

function createCard(college){
  const div = document.createElement('article');
  div.className = 'card';
  div.innerHTML = `
    <h3>${college.name}</h3>
    <div class="meta">${college.city} — ${college.type || 'Public/Private'}</div>
    <div class="desc">${college.description}</div>
    <div class="tags">${college.courses.map(c=>`<span class="tag">${c}</span>`).join('')}</div>
    <div style="margin-top:10px"><a href="${college.website}" target="_blank" rel="noopener" style="color:var(--accent)">Visit website</a></div>
  `;
  return div;
}

function render(list){
  cardsEl.innerHTML = '';
  if(list.length===0){
    cardsEl.innerHTML = '<p style="color:rgba(255,255,255,0.7)">No colleges found.</p>';
    return;
  }
  list.forEach(c=> cardsEl.appendChild(createCard(c)));
}

function populateCityFilter(list){
  const cities = Array.from(new Set(list.map(c=>c.city))).sort();
  cities.forEach(city=>{
    const opt = document.createElement('option'); opt.value=city; opt.textContent = city; cityFilter.appendChild(opt);
  });
}

function applyFilters(){
  const q = searchEl.value.trim().toLowerCase();
  const city = cityFilter.value;
  const filtered = colleges.filter(c=>{
    const matchQ = c.name.toLowerCase().includes(q) || c.city.toLowerCase().includes(q) || c.description.toLowerCase().includes(q);
    const matchCity = city ? c.city === city : true;
    return matchQ && matchCity;
  });
  render(filtered);
}

fetch('colleges.json').then(r=>r.json()).then(data=>{
  colleges = data;
  populateCityFilter(colleges);
  render(colleges);
}).catch(err=>{
  cardsEl.innerHTML = '<p style="color:rgba(255,255,255,0.7)">Data failed to load — please check the `colleges.json` file.</p>';
  console.error(err);
});

searchEl.addEventListener('input', applyFilters);
cityFilter.addEventListener('change', applyFilters);
