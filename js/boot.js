/* Moka Pot — загрузка и защита. Внешний файл, чтобы CSP не пускал inline-скрипты. */
(function(){
  /* 1. Защита от встраивания в чужие сайты (clickjacking). Локально (localhost) отключена. */
  try{
    if(top!==self&&!/^(localhost|127\.0\.0\.1)$/.test(location.hostname)){
      document.documentElement.style.display='none';
      top.location=self.location;
    }
  }catch(e){}
  /* 2. Если приложение не запустилось за 9 секунд — понятное сообщение вместо чёрного экрана. */
  setTimeout(function(){
    var l=document.getElementById('ld');if(l)l.style.display='none';
    var r=document.getElementById('root');
    if(r&&!r.children.length){
      r.innerHTML="<div class='fail'><b>Moka Pot</b><span>Не удалось загрузить сайт. Проверьте соединение и обновите страницу.</span><button type='button'>Обновить</button></div>";
      var b=r.querySelector('button');if(b)b.addEventListener('click',function(){location.reload()});
    }
  },9000);
})();
