/* Computer speech from the browser. The books' recordings are not part of this site. */
(function () {
  const TY = window.TY, synth = window.speechSynthesis;
  let voices = [];
  const find = () => { voices = synth ? synth.getVoices().filter(v => /^tr/i.test(v.lang)) : []; };
  if (synth) { find(); if (synth.addEventListener) synth.addEventListener('voiceschanged', () => { const had = voices.length; find(); if (!had && voices.length) document.dispatchEvent(new Event('ty-voices')); }); }
  const Sp = TY.speech = { ready: () => voices.length > 0 };
  let token = 0;
  Sp.stop = () => { token++; if (synth) synth.cancel(); };
  Sp.say = function (text, opt) {
    opt = opt || {};
    if (!voices.length) { TY.toast(TY.u('This device has no Turkish voice. Use the syllables and the text instead.', 'لا يوجد صوت تركي على هذا الجهاز. استعن بالمقاطع والنص.')); return false; }
    Sp.stop(); const my = token;
    const u = new SpeechSynthesisUtterance(text.replace(/___/g, ' ').replace(/[“”]/g, ''));
    u.lang = 'tr-TR'; u.voice = opt.second && voices[1] ? voices[1] : voices[0];
    u.rate = opt.rate || TY.store.data.set.rate; u.pitch = opt.second ? 0.8 : 1.05;
    u.onend = u.onerror = () => { if (my === token && opt.end) opt.end(); };
    synth.speak(u); return true;
  };
})();
