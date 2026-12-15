/* Cap height of each font as a share of its font size, measured in the browser (to about 1.5%).
   Used for the letter-size rule: capital letters at least 2% of the frame height (38.4 px on 1080 x 1920).
   The lab has its own copy in index.html (CAPS); keep them in step. */
window.CAPS = {"Playfair Display":0.719,"Caveat":0.719,"Inter":0.734,"Montserrat":0.703,"Anton":0.859,"Poppins":0.703,"Fredoka":0.703,"Yellowtail":0.734,"Bigshot One":0.625,"Abril Fatface":0.703,"Chela One":0.719,"Special Elite":0.703,"Bebas Neue":0.703,"EB Garamond":0.656,"Creepster":0.75,"Akronim":0.734,"DM Mono":0.703,"DM Serif Display":0.672,"Aboreto":0.703,"Poiret One":0.75,"Albert Sans":0.703,"Amiri":0.656,"Petit Formal Script":0.797,"Dr Sugiyama":0.891,"Permanent Marker":0.75,"Archivo Black":0.703,"Bowlby One":0.75,"Barrio":0.719,"Courier Prime":0.594,"Luckiest Guy":0.703,"Bangers":0.75,"Cherry Bomb One":0.703,"Great Vibes":0.813,"Alumni Sans":0.594,"Chivo":0.688,"Asset":0.641,"Bungee":0.734,"Oswald":0.813,"Barlow Condensed":0.703,"Engagement":0.734,"Aguafina Script":0.781};
window.MIN_CAP_PX = 38.4;
/* Smallest font size that meets the rule, with a 3% margin for measuring error. */
window.minPx = f => Math.ceil(window.MIN_CAP_PX * 1.03 / (window.CAPS[f] || 0.7));
