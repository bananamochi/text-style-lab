/* Cap height of each font as a share of its font size, read from each font file (OS/2 cap height).
   Used for the letter-size rule: capital letters at least 2% of the frame height (38.4 px on 1080 x 1920).
   The lab has its own copy in index.html (CAPS); keep them in step. */
window.CAPS = {"Albert Sans":0.7,"Alumni Sans":0.591,"Balthazar":0.605,"Crimson Text":0.641,"DM Sans":0.7,"Kalam":0.76,"Knewave":0.78,"Kode Mono":0.7,"Lobster":0.748,"Manrope":0.72,"Merriweather":0.743,"Oswald":0.81,"Outfit":0.709,"Pacifico":0.84,"Pangolin":0.72,"Parisienne":0.761,"Poppins":0.709,"Quicksand":0.7,"Slabo 27px":0.667,"Smooch Sans":0.62,"Ultra":0.719,"VT323":0.56};
window.MIN_CAP_PX = 38.4;
/* Smallest font size that meets the rule, with a 3% margin for measuring error. */
window.minPx = f => Math.ceil(window.MIN_CAP_PX * 1.03 / (window.CAPS[f] || 0.7));
