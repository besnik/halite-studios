// Plays the video in the place of its picture. YouTube is asked for nothing until the visitor
// starts it: this is in Setlist's Terms and privacy (#privacy), and a change here changes that
// text too. Without JavaScript the picture stays a link to YouTube.
const poster = document.querySelector('[data-video]');
poster.addEventListener('click', (event) => {
  // A click that asks for a new tab or window stays a link.
  if (event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  const player = document.createElement('iframe');
  player.className = 'player';
  player.title = document.querySelector('.video h2').textContent;
  player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  player.allowFullscreen = true;
  player.src = `https://www.youtube-nocookie.com/embed/${poster.dataset.video}?rel=0&playsinline=1&autoplay=1`;
  poster.replaceWith(player);
  player.focus();
});
