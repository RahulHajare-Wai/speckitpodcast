(function(){
  const DATA_URL = '/data/episodes.json';

  async function fetchEpisodes(){
    const res = await fetch(DATA_URL);
    if(!res.ok) throw new Error('Failed to load episodes');
    return await res.json();
  }

  function byNewest(a,b){
    return new Date(b.date) - new Date(a.date);
  }

  function episodeCard(ep){
    const img = ep.imageUrl ? `<img class="cover" src="${ep.imageUrl}" alt="">` : '';
    return `<article class="card">
      ${img}
      <h3><a href="/episode.html?id=${encodeURIComponent(ep.id)}">#${ep.number} · ${escapeHtml(ep.title)}</a></h3>
      <p class="muted">${formatMeta(ep)}</p>
      <p>${escapeHtml(ep.description)}</p>
    </article>`;
  }

  function featuredCard(ep){
    const img = ep.imageUrl ? `<img class="cover" src="${ep.imageUrl}" alt="">` : '';
    return `<div>
      ${img}
      <h3><a href="/episode.html?id=${encodeURIComponent(ep.id)}">#${ep.number} · ${escapeHtml(ep.title)}</a></h3>
      <p class="muted">${formatMeta(ep)}</p>
      <p>${escapeHtml(ep.description)}</p>
      <p><a class="button" href="/episode.html?id=${encodeURIComponent(ep.id)}">Listen</a></p>
    </div>`;
  }

  function formatMeta(ep){
    return `${new Date(ep.date).toLocaleDateString()} · ${ep.duration}`;
  }

  function escapeHtml(str){
    return String(str).replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[s]));
  }

  async function renderIndex(){
    const featuredEl = document.getElementById('featured-episode');
    const latestEl = document.getElementById('latest-list');
    if(!featuredEl || !latestEl) return;
    try{
      const eps = (await fetchEpisodes()).sort(byNewest);
      const featured = eps[0];
      featuredEl.innerHTML = featuredCard(featured);
      latestEl.innerHTML = eps.slice(0,6).map(episodeCard).join('');
    } catch(err){
      featuredEl.textContent = 'Failed to load episodes.';
      latestEl.textContent = 'Failed to load episodes.';
      console.error(err);
    }
  }

  async function renderEpisodesList(){
    const listEl = document.getElementById('episodes-list');
    if(!listEl) return;
    try{
      const eps = (await fetchEpisodes()).sort(byNewest);
      listEl.innerHTML = eps.map(episodeCard).join('');
    } catch(err){
      listEl.textContent = 'Failed to load episodes.';
      console.error(err);
    }
  }

  function getQueryParam(name){
    const params = new URLSearchParams(location.search);
    return params.get(name);
  }

  async function renderEpisodeDetail(){
    const container = document.getElementById('episode-detail');
    if(!container) return;
    const id = Number(getQueryParam('id'));
    try{
      const eps = await fetchEpisodes();
      const ep = eps.find(e => Number(e.id) === id) || eps.sort(byNewest)[0];
      document.title = `#${ep.number} · ${ep.title} · Modern Podcast`;
      const titleEl = document.getElementById('episode-title');
      const metaEl = document.getElementById('episode-meta');
      const imgEl = document.getElementById('episode-image');
      const descEl = document.getElementById('episode-description');
      const audioEl = document.getElementById('episode-audio');
      titleEl.textContent = `#${ep.number} · ${ep.title}`;
      metaEl.textContent = formatMeta(ep);
      if(ep.imageUrl){ imgEl.src = ep.imageUrl; imgEl.hidden = false; }
      descEl.textContent = ep.description;
      if(ep.audioUrl){
        audioEl.innerHTML = `<div class="audio"><audio controls preload="none" src="${ep.audioUrl}">Your browser does not support the audio element.</audio></div>`;
      } else {
        audioEl.innerHTML = `<div class="audio muted">Audio preview not available for this mocked episode.</div>`;
      }
      container.setAttribute('aria-busy','false');
    } catch(err){
      container.innerHTML = '<p>Failed to load episode.</p>';
      console.error(err);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    renderIndex();
    renderEpisodesList();
    renderEpisodeDetail();
  });
})();
