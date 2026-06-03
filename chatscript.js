console.log("Скрипт подключён!"); //proverka

const inpmsg = document.getElementById('inpttxt');
const savebtn = document.getElementById('snd');

const input = document.getElementById("inpttxt");
  
  input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
      //в падлу форму делать
      document.getElementById("snd").click();
      
      //на форуме сказали что -> сделает так что не будет скрол при энетере
      event.preventDefault(); 
    }
  });

savebtn.addEventListener('click', () => {
    savedvalue = inpmsg.value;
    console.log("Saved temporarily:", savedvalue);
});

snd.addEventListener('click', () => {
    const userText = inpmsg.value;
    localStorage.setItem('savedlocaltxt', userText); // превращает в связку ключ-значение
    alert("Сообщение сохраненно, если вы перезагрузите страницу, оно останется");
});
// переносит автоматом после перезагруза
window.addEventListener('DOMContentLoaded', () => {
    const storedText = localStorage.getItem('savedlocaltxt');
    if (storedText) {
        inpmsg.value = storedText; // заносит в поле slt
    }
});

const inptimg = document.getElementById('inptimg');
const imgPreview = document.getElementById('imgPreview');
    inptimg.addEventListener('change', function(event) {
      //первый файл юзера
      const file = event.target.files[0];

      if (file) {
        const objectUrl = URL.createObjectURL(file);
        imgPreview.src = objectUrl;
        imgPreview.style.display = 'block';
        //временный локальный юрл для файла и он идёт в имг в хтмл плюс видимость
        //после загрузки просто выкинуть
        imgPreview.onload = function() {
          URL.revokeObjectURL(imgPreview.src);
        };
      }
    });

async function getData() {
  const url = "http://127.0.0.1:5500/mainp%20copy.html";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    console.log(result);
  } catch (error) {
    console.error(error.message);
  }
}