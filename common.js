// Shared helpers for the HI Restaurant site
function toggleNav(){
  document.getElementById('navLinks').classList.toggle('open');
}

function toast(message, opts){
  opts = opts || {};
  var region = document.getElementById('toast-region');
  if(!region){
    region = document.createElement('div');
    region.id = 'toast-region';
    document.body.appendChild(region);
  }
  var el = document.createElement('div');
  el.className = 'toast' + (opts.error ? ' error' : '');
  el.innerHTML = '<span class="stamp">' + (opts.error ? '!' : '✓') + '</span><span>' + message + '</span>';
  region.appendChild(el);
  setTimeout(function(){
    el.style.transition = 'opacity .3s ease';
    el.style.opacity = '0';
    setTimeout(function(){ el.remove(); }, 300);
  }, opts.duration || 2600);
}
