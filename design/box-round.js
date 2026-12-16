/* Box round: looks that lost their background box, with the version they replace, for review on the board.
   Boxes are now a design choice (a label, tag or card), not a default. Before = the approved version. */
window.BOXROUND = window.BOXROUND || {};
window.BOXROUND.food = {
 "recipe-title": {
  "before": {
   "id": "recipe-title",
   "name": "Recipe title",
   "direction": "Fine dining",
   "alias": "Elegant",
   "words": [
    "5-minute snack plate",
    "NO STOVE NEEDED"
   ],
   "title": {
    "font": "Playfair Display",
    "w": 500,
    "i": 1,
    "px": 96,
    "color": "white",
    "shadow": true
   },
   "sub": {
    "font": "Inter",
    "w": 600,
    "px": 54,
    "caps": 1,
    "track": 0.2,
    "color": "white",
    "shadow": true
   },
   "light": {
    "title": {
     "color": "ink",
     "shadow": false
    },
    "sub": {
     "color": "deep",
     "shadow": false
    }
   },
   "busy": {
    "title": {
     "box": "ink",
     "color": "cream",
     "shadow": false
    },
    "sub": {
     "box": "ink",
     "color": "cream",
     "shadow": false
    }
   }
  },
  "note": "Busy footage: outline and soft shadow instead of a dark box."
 },
 "ingredient-list": {
  "before": {
   "id": "ingredient-list",
   "name": "Ingredient list",
   "direction": "Recipe card",
   "alias": "Classic",
   "align": "left",
   "words": [
    "you'll need:",
    "yogurt, berries, honey"
   ],
   "title": {
    "font": "Inter",
    "w": 600,
    "px": 76,
    "color": "ink",
    "box": "white"
   },
   "sub": {
    "font": "Inter",
    "w": 400,
    "px": 54,
    "color": "ink",
    "box": "white"
   },
   "light": {
    "title": {
     "color": "white",
     "box": "ink"
    },
    "sub": {
     "color": "white",
     "box": "ink"
    }
   }
  },
  "note": "No white box. Bold capitals with a retro shadow in a color from the video; plain subtext."
 },
 "step-number": {
  "before": {
   "id": "step-number",
   "name": "Step number",
   "direction": "Recipe card",
   "alias": "Directional",
   "words": [
    "STEP 2",
    "fold, don't stir"
   ],
   "title": {
    "font": "Anton",
    "w": 400,
    "px": 150,
    "caps": 1,
    "track": 0.1,
    "color": "tint",
    "stroke": "ink",
    "strokeW": 0.06
   },
   "sub": {
    "font": "Inter",
    "w": 600,
    "px": 54,
    "color": "white",
    "shadow": true
   },
   "light": {
    "sub": {
     "color": "ink",
     "shadow": false
    }
   },
   "busy": {
    "sub": {
     "box": "ink",
     "color": "white",
     "shadow": false
    }
   }
  },
  "note": "Busy footage: the subtext gets an outline and shadow instead of a dark box."
 },
 "taste-test": {
  "before": {
   "id": "taste-test",
   "name": "Taste test",
   "direction": "Quick hack",
   "alias": "Strong",
   "words": [
    "$3 vs $12",
    "can you taste it?"
   ],
   "title": {
    "font": "Montserrat",
    "w": 800,
    "px": 100,
    "caps": 1,
    "color": "ink",
    "box": "tint"
   },
   "sub": {
    "font": "Montserrat",
    "w": 500,
    "px": 57,
    "color": "ink",
    "box": "tint"
   }
  },
  "note": "No boxes. White capitals with a long shadow; small spaced capitals for the subtext."
 },
 "snack-attack": {
  "before": {
   "id": "snack-attack",
   "name": "Snack attack",
   "direction": "Quick hack",
   "alias": "Bubble",
   "isNew": 1,
   "words": [
    "snack attack!",
    "3 ingredients"
   ],
   "title": {
    "font": "Fredoka",
    "w": 700,
    "px": 112,
    "color": "ink",
    "stroke": "tint"
   },
   "sub": {
    "font": "Poppins",
    "w": 400,
    "px": 57,
    "color": "ink",
    "box": "tint"
   }
  },
  "note": "Subtext box removed: small spaced capitals in the soft video color."
 },
 "menu-board": {
  "before": {
   "id": "menu-board",
   "name": "Menu board",
   "direction": "Fine dining",
   "alias": "Poster",
   "isNew": 1,
   "words": [
    "the chef's table",
    "6 courses, 1 night"
   ],
   "title": {
    "font": "Abril Fatface",
    "w": 400,
    "px": 96,
    "color": "cream",
    "box": "ink"
   },
   "sub": {
    "font": "Inter",
    "w": 400,
    "px": 54,
    "caps": 1,
    "track": 0.16,
    "color": "cream",
    "box": "ink"
   }
  },
  "note": "No boxes. Poster serif with a thin outline and shadow; wide-spaced capitals underneath."
 },
 "cozy-lowercase": {
  "before": {
   "id": "cozy-lowercase",
   "name": "Cozy lowercase",
   "direction": "Clean & healthy",
   "alias": "Modern",
   "align": "left",
   "words": [
    "sunday batch cook",
    "4 lunches, done"
   ],
   "title": {
    "font": "Poppins",
    "w": 400,
    "px": 88,
    "lower": 1,
    "color": "tint",
    "shadow": true
   },
   "sub": {
    "font": "Inter",
    "w": 600,
    "px": 54,
    "caps": 1,
    "track": 0.18,
    "color": "white",
    "shadow": true
   },
   "light": {
    "title": {
     "color": "deep",
     "shadow": false
    },
    "sub": {
     "color": "ink",
     "shadow": false
    }
   },
   "busy": {
    "title": {
     "box": "tint",
     "color": "ink",
     "shadow": false
    },
    "sub": {
     "box": "tint",
     "color": "ink",
     "shadow": false
    }
   }
  },
  "note": "Busy footage: outline and soft shadow instead of a soft-color box."
 },
 "diner-sign": {
  "before": {
   "id": "diner-sign",
   "name": "Diner sign",
   "direction": "Late night",
   "alias": "Retro",
   "isNew": 1,
   "words": [
    "late night eats",
    "open til 2am"
   ],
   "title": {
    "font": "Gorditas",
    "w": 700,
    "px": 120,
    "color": "cream",
    "fx": "hard",
    "fxc": "accent"
   },
   "sub": {
    "font": "Inter",
    "w": 600,
    "px": 56,
    "color": "ink",
    "shadow": false,
    "box": "cream"
   }
  },
  "note": "Subtext box removed: spaced capitals in the soft video color."
 },
 "noodle-night": {
  "before": {
   "id": "noodle-night",
   "name": "Noodle night",
   "direction": "Quick meal",
   "alias": "Wave",
   "isNew": 1,
   "words": [
    "noodle night",
    "ready in 15 minutes"
   ],
   "title": {
    "font": "Lilita One",
    "w": 400,
    "px": 112,
    "color": "ink",
    "box": "cream",
    "fx": "wave"
   },
   "sub": {
    "font": "Kalam",
    "w": 700,
    "px": 60,
    "color": "white",
    "shadow": true
   }
  },
  "note": "No box: wavy letters with an outline, as you asked."
 }
};
