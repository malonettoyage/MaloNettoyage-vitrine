/**
 * ═══════════════════════════════════════════
 * SOCIAL PROOF GOOGLE — Malo Nettoyage
 * ═══════════════════════════════════════════
 * Badge d'avis Google 100% CODE (reproduit l'ancienne image).
 *
 * ── METTRE À JOUR LE NOMBRE D'AVIS ──
 *   Modifier COUNT ci-dessous → toutes les pages se mettent à jour.
 *   (Le hub /outils/ a sa propre copie inline à modifier aussi.)
 *
 * ── UTILISATION ──  <div class="img-google"></div>
 * ═══════════════════════════════════════════
 */
(function () {
  var COUNT = '+100'; // ← nombre d'avis affiché
  var FACES = ['avatar-avis-4', 'avatar-avis-15', 'avatar-avis-5'];

  var STAR = '<svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true"><path fill="#FBAB00" d="M12 2l2.9 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l7.1-1.01z"/></svg>';
  var GLOGO = '<svg class="gb-g" viewBox="0 0 48 48" width="33.5" height="33.5" aria-hidden="true">'
    + '<path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>'
    + '<path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>'
    + '<path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78z"/>'
    + '<path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>'
    + '</svg>';
  var faces = FACES.map(function (f) {
    return '<img src="/img/testimonials/' + f + '.webp" alt="" loading="lazy">';
  }).join('');
  var HTML = '<div class="google-badge" role="img" aria-label="Note 5 sur 5, plus de 100 avis Google">'
    + GLOGO
    + '<span class="gb-mid">'
    +   '<span class="gb-stars" aria-hidden="true">' + STAR + STAR + STAR + STAR + STAR + '</span>'
    +   '<span class="gb-rating"><strong>5/5</strong> sur <strong>' + COUNT + ' avis</strong></span>'
    + '</span>'
    + '<span class="gb-faces" aria-hidden="true">' + faces + '<span class="gb-count">' + COUNT + '</span></span>'
    + '</div>';

  document.querySelectorAll('.img-google').forEach(function (c) { c.innerHTML = HTML; });
})();
