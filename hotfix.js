/* =====================================================================
   RB&A TechOps - LIVE HOT-PATCH LAYER

   This file is loaded by the app on every launch, straight from
   GitHub Pages. Editing THIS file pushes a change to every phone
   with NO Apps Script deployment and NO PWA re-install.

   1. LATEST_BUILD  -> set this to the build number of the newest
      Apps Script deployment. Any phone running an older build gets a
      green 'Tap to update' bar that clears its cache and reloads.
   2. Put quick JavaScript fixes in the PATCHES section at the bottom.
   ===================================================================== */
(function () {
  var LATEST_BUILD = 'v48';
  var UPDATE_TEXT  = 'RB&A TechOps has been updated.';

  var here = window.RBA_BUILD || 'unknown';
  try { console.log('[RBA] running ' + here + ', latest is ' + LATEST_BUILD); } catch (e) {}

  if (here !== LATEST_BUILD && typeof window.rbaUpdateBanner === 'function') {
    window.rbaUpdateBanner(UPDATE_TEXT);
  }

  /* ================= PATCHES - edit below this line ================= */

  /* Camera page used by Clock IN selfies and job-report photos.
     Change this and every phone picks it up on next launch. */
  try {
    if (typeof window.CAM_URL === 'string') {
      window.CAM_URL = 'https://dan-footpaths.github.io/rba-cam/cam.html';
    }
  } catch (e) {}

  /* Example of a live fix:
     if (document.getElementById('btnCamShot')) {
       document.getElementById('btnCamShot').textContent = 'Take Photo';
     }
  */

  /* ================= end of patches ================= */
})();
