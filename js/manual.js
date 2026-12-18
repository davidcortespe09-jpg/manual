(function(){
  var btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
  if(btn){btn.addEventListener('click',function(){var o=menu.classList.toggle('abierto');btn.setAttribute('aria-expanded',o?'true':'false');});}
  var dlg=document.getElementById('visor');
  if(dlg&&typeof dlg.showModal==='function'){
    var img=dlg.querySelector('img'),cap=dlg.querySelector('.pie-visor');
    document.querySelectorAll('a.zoom').forEach(function(a){
      a.addEventListener('click',function(e){e.preventDefault();var im=a.querySelector('img');img.src=a.getAttribute('href');img.alt=im.alt;cap.textContent=im.alt;dlg.showModal();});
    });
    dlg.querySelector('.cerrar').addEventListener('click',function(){dlg.close();});
    dlg.addEventListener('click',function(e){if(e.target===dlg){dlg.close();}});
  }
})();
