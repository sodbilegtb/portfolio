/**
 * Läuft vor dem ersten Rendern im <head> und setzt die Klasse .dark, bevor
 * der Browser malt. Ohne dieses Skript blitzt bei dunkler Einstellung kurz
 * die helle Seite auf.
 */
export const themeScript = `
(function(){
  try {
    var stored = localStorage.getItem('theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {}
})();
`;
