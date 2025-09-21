// Sincronizar las letras con la canción
//var audio = document.querySelector("audio");
//var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
//var lyricsData = [
 // { text: "At the timeIf you ever find yourself stuck on the middle of the sea", time: 4 },
  //{ text: "ill sail the world", time: 5 },
 // { text: "to find you, if you ever find yourself lost in the dark and you cant see", time: 12 },
 // { text: "ill be the light", time: 16 },
  //{ text: "to guide you", time: 18 },
  //{ text: "Find out what were made of", time: 20 },
  //{ text: "when we are called to help our friends in need", time: 21},
  //{ text: "you can count on me like 123", time: 23 },
  //{ text: "ill be there", time: 67 },
 // { text: "and i know when i need it i can count on you like 432", time: 72 },
// { text: "and youll be there", time: 78 },
 //// { text: "cause thats what friends are suposed to do ooh yeah!", time: 83 },
  //{ text: "oooooooooh.....", time: 91 },
  //{ text: "If youre tossing and your turning and you just cant fall asleep", time: 97 },
  //{ text: "ill sing a song", time: 104 },
 // { text: "beside you", time: 108 },
  //{ text: "and if you ever forget how much you really mean to me", time: 144 },
  //{ text: "everyday i will", time: 148 },
 // { text: "remind you", time: 153 },
  //{ text: "Find out what were made of", time: 47 },
  //{ text: "when we are called to help our friends in need", time: 54 },
 // { text: "you can count on me like 123", time: 59 },
  //{ text: "ill be there", time: 67 },
 // { text: "and i know when i need it i can count on you like 432", time: 72 },
 // { text: "and youll be there", time: 78 },
  //{ text: "cause thats what friends are suposed to do ooh yeah!", time: 83 },
  //{ text: "oooooooooh.....", time: 91 },
 // { text: "Youll always have my shoulder when you cry", time: 158 },
 // { text: "ill never let go, never say goodbyeee", time: 164 },
  //{ text: "you can count on me like 123", time: 59 },
 // { text: "ill be there", time: 67 },
 // { text: "and i know when i need it i can count on you like 432", time: 72 },
  //{ text: "and youll be there", time: 78 },
  //{ text: "cause thats what friends are suposed to do ooh yeah!", time: 83 },
  ////{ text: "oooooooooh.....", time: 91 },
  //{ text: "You count on me cause i can count on youu...", time: 169 },

//];

// Animar las letras
//function updateLyrics() {
  //var time = Math.floor(audio.currentTime);
  //var currentLine = lyricsData.find(
    //(line) => time >= line.time && time < line.time + 6
  //);

  //if (currentLine) {
    // Calcula la opacidad basada en el tiempo en la línea actual
    //var fadeInDuration = 0.1; // Duración del efecto de aparición en segundos
    //var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    // Aplica el efecto de aparición
    //lyrics.style.opacity = opacity;
    //lyrics.innerHTML = currentLine.text;
  //} else {
    // Restablece la opacidad y el contenido si no hay una línea actual
    //lyrics.style.opacity = 0;
   // lyrics.innerHTML = "";
  //}
//}

//setInterval(updateLyrics, 1000);

//funcion titulo
// Función para ocultar el título después de 216 segundos
//function ocultarTitulo() {
  //var titulo = document.querySelector(".titulo");
  //titulo.style.animation =
    //"fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  //setTimeout(function () {
    //titulo.style.display = "none";
  //}, 3000); // Espera 3 segundos antes de ocultar completamente
//}

// Llama a la función después de 216 segundos (216,000 milisegundos)
//setTimeout(ocultarTitulo, 216000);