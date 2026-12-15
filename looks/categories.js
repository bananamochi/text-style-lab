/* Category names and stand-in footage for the review board.
   Each scene has a CSS background, the colors behind the text (bg) and a sample palette:
   accent (bold color from the video), tint (soft color from the video), deep (dark version of accent). */
window.CATNAMES = { food: 'Food & Cooking', beauty: 'Beauty, Fashion & Style', pets: 'Pets & Animals', fitness: 'Fitness, Health, Sports & Wellness', home: 'Home Interior & Design' };
window.SCENES = {
  food: {
    light: { css: 'radial-gradient(60% 18% at 50% 88%,#fff 0 60%,#e9dfcf 61% 64%,transparent 65%),linear-gradient(180deg,#f2ebde,#e6dccb)', bg: ['#efe6d6'], pal: { accent: '#c4572e', tint: '#f3c9a8', deep: '#8a3417' } },
    dark: { css: 'radial-gradient(55% 16% at 50% 86%,#3b302a 0 60%,transparent 61%),repeating-linear-gradient(90deg,#2b221d 0 60px,#30261f 60px 64px,#271f1a 64px 130px),#2a211c', bg: ['#2a211c'], pal: { accent: '#e8892f', tint: '#ffd9a0', deep: '#9a4d12' } },
    busy: { css: 'radial-gradient(circle at 18% 22%,#d93a26 0 9%,transparent 9.5%),radial-gradient(circle at 70% 15%,#2e5d2a 0 11%,transparent 11.5%),radial-gradient(circle at 45% 40%,#f2d65a 0 8%,transparent 8.5%),radial-gradient(circle at 85% 45%,#d93a26 0 10%,transparent 10.5%),radial-gradient(circle at 20% 58%,#7fb342 0 12%,transparent 12.5%),radial-gradient(circle at 60% 66%,#f6efe3 0 9%,transparent 9.5%),radial-gradient(circle at 35% 82%,#e8892f 0 11%,transparent 11.5%),radial-gradient(circle at 80% 85%,#2e5d2a 0 12%,transparent 12.5%),radial-gradient(circle at 10% 92%,#f2d65a 0 8%,transparent 8.5%),#6b3a22', bg: ['#f6efe3', '#2e5d2a', '#d93a26'], pal: { accent: '#d93a26', tint: '#ffe7a3', deep: '#8f2416' } }
  },
  beauty: {
    light: { css: 'radial-gradient(34% 20% at 50% 30%,#e8c9b8 0 60%,transparent 61%),linear-gradient(180deg,#f7ebe8,#efdcd6)', bg: ['#f3e3df'], pal: { accent: '#c2466b', tint: '#f6c6d3', deep: '#7a2140' } },
    dark: { css: 'radial-gradient(34% 20% at 50% 30%,#6b4a44 0 60%,transparent 61%),radial-gradient(70% 40% at 80% 10%,#5a3446,transparent 70%),#2e1d26', bg: ['#2e1d26'], pal: { accent: '#e0628a', tint: '#ffc9d8', deep: '#8c2a4c' } },
    busy: { css: 'radial-gradient(circle at 20% 20%,#d64f78 0 7%,transparent 7.5%),radial-gradient(circle at 72% 18%,#f2c9a0 0 10%,transparent 10.5%),radial-gradient(circle at 40% 45%,#2b2b2b 0 6%,transparent 6.5%),radial-gradient(circle at 82% 50%,#e7a0b4 0 11%,transparent 11.5%),radial-gradient(circle at 25% 68%,#c99a6e 0 10%,transparent 10.5%),radial-gradient(circle at 62% 75%,#ffffff 0 8%,transparent 8.5%),radial-gradient(circle at 85% 88%,#b0305a 0 9%,transparent 9.5%),#e9cfc4', bg: ['#e9cfc4', '#2b2b2b', '#ffffff'], pal: { accent: '#b0305a', tint: '#f9d3df', deep: '#6e1a36' } }
  },
  pets: {
    light: { css: 'radial-gradient(30% 14% at 50% 80%,#c89b62 0 60%,transparent 61%),linear-gradient(180deg,#f1ede6,#e2dbd0)', bg: ['#ece6dc'], pal: { accent: '#e08a1e', tint: '#ffe1a8', deep: '#8a5a10' } },
    dark: { css: 'radial-gradient(30% 14% at 50% 80%,#6e5236 0 60%,transparent 61%),linear-gradient(180deg,#2b2b34,#22222a)', bg: ['#27272f'], pal: { accent: '#f0a030', tint: '#ffe1a8', deep: '#8a5a10' } },
    busy: { css: 'repeating-linear-gradient(100deg,#4f8a3a 0 14px,#6aa84f 14px 22px,#3d7030 22px 34px),radial-gradient(circle at 30% 30%,#f4f1e8 0 9%,transparent 9.5%)', bg: ['#4f8a3a', '#6aa84f', '#3d7030'], pal: { accent: '#f0a030', tint: '#fff0c2', deep: '#8a5a10' } }
  },
  fitness: {
    light: { css: 'radial-gradient(22% 30% at 50% 62%,#c9ccd1 0 60%,transparent 61%),linear-gradient(180deg,#f2f4f6,#e3e6ea)', bg: ['#eceff2'], pal: { accent: '#2f6bff', tint: '#d9e4ff', deep: '#1a3d99' } },
    dark: { css: 'radial-gradient(22% 30% at 50% 62%,#3a3d42 0 60%,transparent 61%),repeating-linear-gradient(0deg,#16171a 0 120px,#1c1d21 120px 124px),#17181b', bg: ['#17181b'], pal: { accent: '#c7f23a', tint: '#e8ff9e', deep: '#4a6b00' } },
    busy: { css: 'repeating-linear-gradient(90deg,#1d1f24 0 50px,#c9ccd1 50px 58px,#2d3038 58px 120px),radial-gradient(circle at 70% 40%,#d23b3b 0 10%,transparent 10.5%)', bg: ['#1d1f24', '#c9ccd1', '#2d3038'], pal: { accent: '#d23b3b', tint: '#ffd6d6', deep: '#8c1f1f' } }
  },
  home: {
    light: { css: 'linear-gradient(180deg,#f3eee6 0 62%,#d8c9b2 62% 64%,#c9b79c 64%),radial-gradient(18% 10% at 30% 55%,#7a8f6a 0 60%,transparent 61%)', bg: ['#f3eee6'], pal: { accent: '#6f8560', tint: '#dbe5cf', deep: '#3f4f35' } },
    dark: { css: 'radial-gradient(25% 18% at 70% 30%,#f2c879 0 10%,#7a5a2f 30%,transparent 60%),linear-gradient(180deg,#2e2a25,#24211d)', bg: ['#2b2723'], pal: { accent: '#e0a54a', tint: '#f6dcaa', deep: '#7a5418' } },
    busy: { css: 'repeating-linear-gradient(90deg,#8b5e3c 0 26px,#c9a27a 26px 40px,#3f5a4a 40px 58px,#e8dcc8 58px 74px,#a3423a 74px 92px,#2e2b28 92px 98px)', bg: ['#8b5e3c', '#e8dcc8', '#2e2b28'], pal: { accent: '#a3423a', tint: '#f1dcc4', deep: '#5e241f' } }
  }
};
