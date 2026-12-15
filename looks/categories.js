/* Category names and stand-in footage for the review board.
   Each scene has a CSS background, the colors behind the text (bg) and a sample palette:
   accent (bold color from the video), tint (soft color from the video), deep (dark version of accent). */
window.CATNAMES = { food: 'Food & Cooking', books: 'Books, Music & Entertainment', gardening: 'Gardening & Plants', diy: 'DIY, Crafts & Making', outdoor: 'Travel & Local Experiences', tech: 'Technology & AI', education: 'Education & Learning', work: 'Work, Business & Careers', money: 'Money & Personal Finance', relationships: 'Relationships, Social & Events', daily: 'Lifestyle, Hobbies & Personal Interests', beauty: 'Beauty, Fashion & Style', pets: 'Pets & Animals', fitness: 'Fitness, Health, Sports & Wellness', home: 'Home Interior & Design' };
window.SCENES = {
  food: {
    light: { css: 'radial-gradient(60% 18% at 50% 88%,#fff 0 60%,#e9dfcf 61% 64%,transparent 65%),linear-gradient(180deg,#f2ebde,#e6dccb)', bg: ['#efe6d6'], pal: { accent: '#c4572e', tint: '#f3c9a8', deep: '#8a3417' } },
    dark: { css: 'radial-gradient(55% 16% at 50% 86%,#3b302a 0 60%,transparent 61%),repeating-linear-gradient(90deg,#2b221d 0 60px,#30261f 60px 64px,#271f1a 64px 130px),#2a211c', bg: ['#2a211c'], pal: { accent: '#e8892f', tint: '#ffd9a0', deep: '#9a4d12' } },
    busy: { css: 'radial-gradient(circle at 18% 22%,#d93a26 0 9%,transparent 9.5%),radial-gradient(circle at 70% 15%,#2e5d2a 0 11%,transparent 11.5%),radial-gradient(circle at 45% 40%,#f2d65a 0 8%,transparent 8.5%),radial-gradient(circle at 85% 45%,#d93a26 0 10%,transparent 10.5%),radial-gradient(circle at 20% 58%,#7fb342 0 12%,transparent 12.5%),radial-gradient(circle at 60% 66%,#f6efe3 0 9%,transparent 9.5%),radial-gradient(circle at 35% 82%,#e8892f 0 11%,transparent 11.5%),radial-gradient(circle at 80% 85%,#2e5d2a 0 12%,transparent 12.5%),radial-gradient(circle at 10% 92%,#f2d65a 0 8%,transparent 8.5%),#6b3a22', bg: ['#f6efe3', '#2e5d2a', '#d93a26'], pal: { accent: '#d93a26', tint: '#ffe7a3', deep: '#8f2416' } }
  },
  books: {
    light: { css: 'linear-gradient(90deg,transparent 30%,#d9cbb3 30% 70%,transparent 70%) 0 62%/100% 26% no-repeat,linear-gradient(180deg,#f2ece1,#e6dccb)', bg: ['#efe8dc'], pal: { accent: '#c0396b', tint: '#ffd1e0', deep: '#7a1f42' } },
    dark: { css: 'radial-gradient(30% 20% at 80% 55%,#f5c97a 0 8%,#6b4a2a 30%,transparent 60%),linear-gradient(180deg,#221c27,#1a1520)', bg: ['#1f1a24'], pal: { accent: '#e0628a', tint: '#ffd1e0', deep: '#8c2a4c' } },
    busy: { css: 'repeating-linear-gradient(90deg,#7a1f2b 0 34px,#e8dcc4 34px 46px,#23415e 46px 78px,#c99a3e 78px 92px,#2b2b2b 92px 120px,#5d7a4c 120px 150px)', bg: ['#7a1f2b', '#e8dcc4', '#23415e'], pal: { accent: '#c0396b', tint: '#ffe0ea', deep: '#6e1a36' } }
  },
  gardening: {
    light: { css: 'radial-gradient(26% 18% at 50% 82%,#7fa65a 0 60%,transparent 61%),linear-gradient(180deg,#f3f5ee,#e3e9d8)', bg: ['#eef2e6'], pal: { accent: '#5f8f3a', tint: '#e3f0c8', deep: '#2f4a1c' } },
    dark: { css: 'radial-gradient(30% 20% at 50% 80%,#3e5a2c 0 60%,transparent 61%),linear-gradient(180deg,#1d2620,#161d18)', bg: ['#1b231d'], pal: { accent: '#9ccc65', tint: '#e3f0c8', deep: '#3f6b1f' } },
    busy: { css: 'radial-gradient(ellipse 14% 6% at 20% 20%,#7fb342 0 60%,transparent 61%),radial-gradient(ellipse 16% 7% at 70% 30%,#3d7030 0 60%,transparent 61%),radial-gradient(ellipse 15% 6% at 40% 50%,#a5cf6b 0 60%,transparent 61%),radial-gradient(ellipse 18% 7% at 80% 65%,#2e5d2a 0 60%,transparent 61%),radial-gradient(ellipse 14% 6% at 25% 80%,#7fb342 0 60%,transparent 61%),#4a6b34', bg: ['#4a6b34', '#a5cf6b', '#2e5d2a'], pal: { accent: '#d9534f', tint: '#f0f7e1', deep: '#2f4a1c' } }
  },
  diy: {
    light: { css: 'radial-gradient(circle,#cdbfa6 0 3px,transparent 4px) 0 0/40px 40px,linear-gradient(180deg,#efe6d6,#e2d6c2)', bg: ['#ece2d1'], pal: { accent: '#d49a00', tint: '#ffe36e', deep: '#6b5200' } },
    dark: { css: 'linear-gradient(180deg,transparent 60%,#4a3a2c 60% 64%,transparent 64%),linear-gradient(180deg,#2b2520,#221d19)', bg: ['#27211d'], pal: { accent: '#ffcf33', tint: '#ffe36e', deep: '#7a5c00' } },
    busy: { css: 'repeating-linear-gradient(35deg,#b5793a 0 40px,#3d3a36 40px 56px,#e7c04a 56px 80px,#8e5a2e 80px 120px,#d9d2c4 120px 132px)', bg: ['#b5793a', '#3d3a36', '#d9d2c4'], pal: { accent: '#d64933', tint: '#ffe36e', deep: '#7a2414' } }
  },
  outdoor: {
    light: { css: 'linear-gradient(180deg,#bcd9ef 0 55%,#e9dcc0 55% 70%,#cdb995 70%)', bg: ['#cfe3f3', '#e9dcc0'], pal: { accent: '#d0662a', tint: '#f3e9d2', deep: '#8a3f12' } },
    dark: { css: 'radial-gradient(40% 10% at 50% 62%,#e07a3a 0 30%,transparent 70%),linear-gradient(180deg,#1b2236 0 60%,#232a2e 60%)', bg: ['#1d2433'], pal: { accent: '#f08a48', tint: '#f3e9d2', deep: '#9a4a16' } },
    busy: { css: 'linear-gradient(170deg,#6d8fb5 0 22%,transparent 22%),repeating-linear-gradient(100deg,#3f5f3a 0 30px,#7c6a4e 30px 50px,#a9b8c2 50px 64px,#2f4a2a 64px 96px,#d8c7a3 96px 110px)', bg: ['#3f5f3a', '#7c6a4e', '#d8c7a3'], pal: { accent: '#d0662a', tint: '#fbefd6', deep: '#7a3410' } }
  },
  tech: {
    light: { css: 'linear-gradient(180deg,transparent 58%,#cfd3d8 58% 60%,transparent 60%),radial-gradient(26% 10% at 50% 70%,#2b2f36 0 60%,transparent 61%),linear-gradient(180deg,#f3f4f6,#e4e7eb)', bg: ['#eef0f2'], pal: { accent: '#1f9d5c', tint: '#b6f5c9', deep: '#11623a' } },
    dark: { css: 'radial-gradient(34% 14% at 50% 68%,#2a5a8a 0 40%,#16263a 70%,transparent 71%),linear-gradient(180deg,#10131a,#0c0e13)', bg: ['#0f1218'], pal: { accent: '#3ddc84', tint: '#b6f5c9', deep: '#11623a' } },
    busy: { css: 'repeating-linear-gradient(60deg,#2b2f36 0 18px,#8a9099 18px 22px,#1b1e23 22px 50px,#c7cbd1 50px 54px)', bg: ['#2b2f36', '#8a9099', '#c7cbd1'], pal: { accent: '#1f9d5c', tint: '#d6ffe4', deep: '#0f4f2e' } }
  },
  education: {
    light: { css: 'linear-gradient(180deg,#f7f5ef 0 70%,#d9d2c0 70%)', bg: ['#f4f1e8'], pal: { accent: '#5f8700', tint: '#e6fb9e', deep: '#3b5200' } },
    dark: { css: 'linear-gradient(180deg,#22302a,#1b2722)', bg: ['#1f2b26'], pal: { accent: '#c5e84a', tint: '#e6fb9e', deep: '#4a6600' } },
    busy: { css: 'repeating-linear-gradient(90deg,#3d5a80 0 30px,#e0b04f 30px 44px,#7a2e2e 44px 70px,#efe6d2 70px 84px,#2e4a3a 84px 110px)', bg: ['#3d5a80', '#efe6d2', '#7a2e2e'], pal: { accent: '#7a2e2e', tint: '#eefbc0', deep: '#3b5200' } }
  },
  work: {
    light: { css: 'repeating-linear-gradient(90deg,#e9ebee 0 180px,#dfe2e6 180px 184px),linear-gradient(180deg,#f2f3f5,#e5e7ea)', bg: ['#edeef0'], pal: { accent: '#3d5afe', tint: '#d6dcff', deep: '#1f2f8f' } },
    dark: { css: 'repeating-linear-gradient(0deg,#1d2026 0 140px,#262a31 140px 144px),#1d2026', bg: ['#1d2026'], pal: { accent: '#6f86ff', tint: '#d6dcff', deep: '#2a3aa8' } },
    busy: { css: 'repeating-linear-gradient(90deg,transparent 0 70px,#2e3640 70px 80px),repeating-linear-gradient(0deg,#cfdbe8 0 90px,#2e3640 90px 100px)', bg: ['#cfdbe8', '#2e3640'], pal: { accent: '#3d5afe', tint: '#e3e8ff', deep: '#1f2f8f' } }
  },
  money: {
    light: { css: 'radial-gradient(30% 12% at 50% 72%,#c7d6c0 0 60%,transparent 61%),linear-gradient(180deg,#f2f4ee,#e4e8de)', bg: ['#f0f2ec'], pal: { accent: '#2f8a52', tint: '#d3fb52', deep: '#1c5a34' } },
    dark: { css: 'radial-gradient(30% 12% at 50% 72%,#2f4a38 0 60%,transparent 61%),linear-gradient(180deg,#152119,#101913)', bg: ['#142019'], pal: { accent: '#4cc27a', tint: '#d3fb52', deep: '#1c5a34' } },
    busy: { css: 'repeating-linear-gradient(20deg,#7fa88a 0 60px,#e9efe2 60px 76px,#4a7a5a 76px 120px,#c9d9b8 120px 140px)', bg: ['#7fa88a', '#e9efe2', '#4a7a5a'], pal: { accent: '#1c5a34', tint: '#e4ff8a', deep: '#123d23' } }
  },
  relationships: {
    light: { css: 'radial-gradient(40% 16% at 50% 70%,#f2d3c4 0 60%,transparent 61%),linear-gradient(180deg,#f8efe9,#efe0d8)', bg: ['#f6ece6'], pal: { accent: '#d0436c', tint: '#ffd6e2', deep: '#8a2244' } },
    dark: { css: 'radial-gradient(circle at 20% 60%,#ffd27a 0 1.2%,transparent 1.5%),radial-gradient(circle at 60% 72%,#ffd27a 0 1.2%,transparent 1.5%),radial-gradient(circle at 85% 65%,#ffd27a 0 1.2%,transparent 1.5%),radial-gradient(circle at 40% 80%,#ffd27a 0 1.2%,transparent 1.5%),linear-gradient(180deg,#2a1b2e,#211625)', bg: ['#26182a'], pal: { accent: '#f06a92', tint: '#ffd6e2', deep: '#9a2a52' } },
    busy: { css: 'radial-gradient(circle at 15% 20%,#f06a92 0 4%,transparent 4.5%),radial-gradient(circle at 55% 15%,#ffd27a 0 5%,transparent 5.5%),radial-gradient(circle at 80% 30%,#6ac2f0 0 4%,transparent 4.5%),radial-gradient(circle at 30% 45%,#ffffff 0 5%,transparent 5.5%),radial-gradient(circle at 70% 55%,#f06a92 0 6%,transparent 6.5%),radial-gradient(circle at 20% 75%,#6ac2f0 0 5%,transparent 5.5%),radial-gradient(circle at 60% 85%,#ffd27a 0 6%,transparent 6.5%),#c9a3b8', bg: ['#c9a3b8', '#ffffff', '#f06a92'], pal: { accent: '#8a2244', tint: '#ffe3ec', deep: '#6a1834' } }
  },
  daily: {
    light: { css: 'radial-gradient(40% 20% at 70% 70%,#fff6dc 0 40%,transparent 70%),linear-gradient(180deg,#f7f1e6,#ebe1cf)', bg: ['#f5efe3'], pal: { accent: '#c46a2a', tint: '#fde5c8', deep: '#7a3e12' } },
    dark: { css: 'radial-gradient(20% 12% at 50% 75%,#4a3a2c 0 60%,transparent 61%),linear-gradient(180deg,#25231f,#1d1b18)', bg: ['#23211f'], pal: { accent: '#e08a4a', tint: '#fde5c8', deep: '#8a4a16' } },
    busy: { css: 'radial-gradient(circle at 25% 30%,#7a4a2a 0 10%,transparent 10.5%),radial-gradient(circle at 70% 25%,#f2e6cf 0 9%,transparent 9.5%),radial-gradient(circle at 50% 55%,#3e6b5a 0 11%,transparent 11.5%),radial-gradient(circle at 20% 75%,#d9a066 0 10%,transparent 10.5%),radial-gradient(circle at 80% 78%,#2e2b28 0 9%,transparent 9.5%),#b98b62', bg: ['#b98b62', '#f2e6cf', '#2e2b28'], pal: { accent: '#7a3e12', tint: '#fff0dc', deep: '#5a2a0a' } }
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
