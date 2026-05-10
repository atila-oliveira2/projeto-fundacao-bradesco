'use strict'
const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function (){
   // Alterna entre as duas classes para garantir que apenas uma esteja ativa
   document.body.classList.toggle('light-theme');
   document.body.classList.toggle('dark-theme');

   // Verifica se o tema atual é escuro para atualizar o texto do botão
   if (document.body.classList.contains('dark-theme')) {
       this.textContent = "Light";
   } else {
       this.textContent = "Dark";
   }
   console.log('current class name: ' + document.body.className);
});