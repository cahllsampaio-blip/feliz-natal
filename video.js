(function(){
  var c=document.getElementById('video'); if(!c) return;
  var video=c.getAttribute('data-video'), pasta=c.getAttribute('data-pasta');
  if(video){
    c.innerHTML='<iframe title="Video de Natal" allow="autoplay; fullscreen" allowfullscreen style="height:min(78vh,720px)" src="https://drive.google.com/file/d/'+video+'/preview"></iframe>';
  } else {
    c.innerHTML='<div class="breve"><strong>O v\u00eddeo est\u00e1 chegando</strong><span>Volte daqui a pouco e aponte a c\u00e2mera de novo.</span></div>'+
      '<iframe title="Video de Natal" style="height:260px" src="https://drive.google.com/embeddedfolderview?id='+pasta+'#grid"></iframe>';
  }
})();