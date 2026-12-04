const envelope=document.getElementById('envelope');
const modal=document.getElementById('letterModal');
const openButton=document.getElementById('openLetter');
const closeButton=document.getElementById('closeLetter');
function openLetter(){envelope.classList.add('open');modal.classList.add('show');modal.setAttribute('aria-hidden','false')}
function closeLetter(){modal.classList.remove('show');modal.setAttribute('aria-hidden','true')}
openButton.addEventListener('click',openLetter);
envelope.addEventListener('click',openLetter);
envelope.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openLetter()}});
closeButton.addEventListener('click',closeLetter);
modal.addEventListener('click',e=>{if(e.target===modal)closeLetter()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLetter()});
// Pause other tracks when a new song starts.
document.querySelectorAll('audio').forEach(player=>player.addEventListener('play',()=>{
  document.querySelectorAll('audio').forEach(other=>{if(other!==player)other.pause()});
}));
