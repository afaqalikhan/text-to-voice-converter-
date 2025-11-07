// SpeechSynthesisUtterance(); is like a blank letter where we write
// window.speechSynthesis.speak(robot); is like a mouth who read letter loud

// talking message built-in browser object from the Web Speech API. store in robot var.
let robot = new SpeechSynthesisUtterance();

// webpage par button element ko select karo or us par click hony k bad
document.querySelector("button").addEventListener("click", () => {
  // robot.text jo k robot ki property ha us ma store hojao
  robot.text = document.querySelector("textarea").value;
  // speak() is a method of speechSynthesis / speechSynthesis is the browser speech engine 🗣️
  window.speechSynthesis.speak(robot);

});

let voices = [];

let voiceSelect = document.querySelector("select");


// onvoiceschanged ka main use yehi hai “Jab bhi voice list load ho ya update ho, mujhe batao — taake main getVoices() se latest list le sakoon.”
window.speechSynthesis.onvoiceschanged = () => {
  voices = window.speechSynthesis.getVoices();
  robot.voice = voices[0];

  voices.forEach((voice, i) => (voiceSelect.options[i] = new Option(voice.name, i)));

  // I use this code because this is more readable .
//   voices.forEach((voice) => {
//     const text = `${voice.name} [${voice.lang}]`; // [] and space is string
//     const value = voice.lang;
//     const option = new Option(text, value);
//     voiceSelect.add(option);
//   });

};

voiceSelect.addEventListener("change", () => {
    robot.voice = voices[voiceSelect.value];
});


// voiceSelect.addEventListener("change", () => {
//   const selectedLang = voiceSelect.value;
//   const selectedVoice = voices.find(v => v.lang === selectedLang); // eg-us === eg-us
//   robot.voice = selectedVoice;
// });



