// Tải nhạc và tiếng động từ OpenGameArt rồi cắt ra game/am (mp3). Cần ffmpeg và unzip trong PATH. File gốc tải về thietke/am/, không commit.
// node tools/am/cat-am.mjs            → bài đầu tiên của mỗi chỗ (đang dùng) ra game/am, ghi nguồn ra tools/am/nguon.json (chạy python3 tools/art/ghi-nguon.py sau đó)
// node tools/am/cat-am.mjs thu <thư mục> → cắt hết các bài để nghe thử, kèm danh sách ds.json
import { execFileSync, spawn } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { existsSync, mkdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const goc = fileURLToPath(new URL('../../', import.meta.url)), KHO = goc + 'thietke/am/', hang = [], FF = (...a) => hang.push(a), F = 'https://opengameart.org/sites/default/files/';
// Trang ở OpenGameArt: [tên bài, tác giả, giấy phép]
const TRANG = {
  'medieval-town': ['medieval town', 'syncopika', 'CC-BY 3.0'], 'exploring-town': ['Exploring Town', 'Spring Spring', 'CC0'], 'city-01': ['City 01', 'Fantasy Musica', 'CC-BY-SA 4.0'], 'woodland-fantasy': ['Woodland Fantasy', 'Matthew Pablo', 'CC-BY 3.0'],
  'fantasy-music-night-town': ['Fantasy Music: Night Town', 'Amacnaughton', 'CC-BY 4.0'], 'forest-exploration': ['Forest Exploration', 'Tsorthan Grove', 'CC0'], forest: ['forest', 'syncopika', 'CC-BY 3.0'], 'dark-forest-theme': ['Dark Forest Theme', 'cynicmusic', 'CC0'],
  'swamp-01': ['Swamp 01', 'Fantasy Musica', 'CC-BY-SA 4.0'], 'happy-swamp': ['Happy Swamp', 'ShggothSlave', 'CC0'], 'fire-level': ['Fire Level', 'Spring Spring', 'CC0'], 'another-volcano': ['Another Volcano', 'Mega Pixel Music Lab', 'CC-BY 3.0'], 'lava-dungeon-battle': ['Lava Dungeon Battle', 'Sorth', 'CC0'],
  'dark-cavern-ambient': ['Dark Cavern Ambient', 'Paul Wortmann', 'CC0'], 'dungeon-ambience': ['Dungeon Ambience', 'yd', 'CC0'], 'boss-battle-music': ['Epic Boss Battle', 'Juhani Junkala (SubspaceAudio)', 'CC0'], 'boss-battle-theme': ['Boss Battle Theme', 'CleytonKauffman', 'CC0'],
  'battle-theme-a': ['Battle Theme A', 'cynicmusic', 'CC0'], 'fast-fight-battle-music-looped': ['Fast fight / battle music', 'XCVG', 'CC0'], 'cheerful-christmas-time': ['Cheerful Christmas Time', 'Tarush Singhal', 'CC0'], 'deck-the-halls-christmas-song-203': ['Deck the Halls', 'Dizzy Crow', 'CC-BY 4.0'],
  liyan: ['liyan', 'elerya', 'CC-BY 3.0'], 'sunrise-in-the-dynasty': ['Sunrise in the Dynasty', 'Yottabyte1024', 'CC-BY 3.0'], asianoriental2: ['asianoriental2', 'Tozan', 'CC0'],
  '50-rpg-sound-effects': ['50 RPG sound effects', 'Kenney', 'CC0'], '80-cc0-rpg-sfx': ['80 CC0 RPG SFX', 'rubberduck', 'CC0'], '25-cc0-bang-firework-sfx': ['25 CC0 bang / firework SFX', 'rubberduck', 'CC0'], 'rpg-sound-pack': ['RPG Sound Pack', 'artisticdude', 'CC0'],
  '51-ui-sound-effects-buttons-switches-and-clicks': ['51 UI sound effects', 'Kenney', 'CC0'], 'swishes-sound-pack': ['Swishes Sound Pack', 'artisticdude', 'CC0'], '3-melee-sounds': ['3 Melee sounds', 'remaxim', 'CC0'], 'blacksmiths-hammer': ["Blacksmith's hammer", 'VishwaJai', 'CC0'], 'hammer-on-anvil': ['Hammer on anvil', 'themightyglider', 'CC0'],
  'bow-arrow-shot': ['Bow and arrow shot', 'dorkster', 'CC-BY-SA 3.0'], 'completion-sound': ['Completion sound', 'HaelDB', 'CC0'], 'new-thing-get': ['New thing get!', 'congusbongus', 'CC0'], 'win-jingle': ['Win jingle', 'Fupi', 'CC0'], 'level-up-power-up-coin-get-13-sounds': ['Level up, power up, coin get', 'wobbleboxx', 'CC0'],
  'amb-rain-loop-1': ['AMB Rain Loop 1', 'Kresiek The Furry', 'CC0'], 'rain-long-thunder': ['Rain + Long Thunder', 'WuxiaScrub', 'CC0'], 'park-ambiences': ['Park ambiences', 'Thimras', 'CC0'], 'crickets-ambient-noise-loopable': ['Crickets ambient noise', 'Wolfgang_', 'CC0'], 'fire-crackling': ['Fire crackling', 'AntumDeluge', 'CC0'],
};
// Nhạc: chỗ → các bài [trang, file, giây bắt đầu, dài mấy giây]; bài đầu là bài đang dùng
const NHAC = {
  tran: [['medieval-town', '022815townbgm_0.ogg'], ['exploring-town', 'Exploring%20Town_0.ogg', 0, 110], ['city-01', 'City%2001.ogg'], ['woodland-fantasy', 'Woodland%20Fantasy_0.mp3', 0, 110]],
  dem: [['fantasy-music-night-town', 'Fantasy%20Night%20mp3.mp3', 0, 110], ['dungeon-ambience', 'dungeon002_0.ogg', 0, 110]],
  rung: [['forest-exploration', 'forest_exploration_loop.flac'], ['forest', 'forest_0.mp3'], ['woodland-fantasy', 'Woodland%20Fantasy_0.mp3', 0, 110]],
  dam: [['dark-forest-theme', 'GameMusic_ForestTheme_24_0.mp3'], ['swamp-01', 'Swamp%2001.ogg', 0, 110], ['happy-swamp', 'happy_swamp_0.mp3', 0, 110]],
  nui: [['fire-level', 'Danish%20Mega%20Pony%20v.%204%20OST%20-%20Track%2002%20%28Fire%20Level%29_0.mp3'], ['another-volcano', 'Another%20Volcano_0.mp3', 0, 110], ['lava-dungeon-battle', 'lava_dungeon_8-bit.mp3']],
  nguc: [['dark-cavern-ambient', 'dark_cavern_ambient_001.ogg', 0, 110], ['dungeon-ambience', 'dungeon002_0.ogg', 0, 110], ['dark-cavern-ambient', 'dark_cavern_ambient_002.ogg', 0, 110]],
  boss: [['boss-battle-music', 'Juhani%20Junkala%20-%20Epic%20Boss%20Battle%20%5BSeamlessly%20Looping%5D.wav', 0, 110], ['boss-battle-theme', 'CleytonRX%20-%20Battle%20RPG%20Theme_1.mp3', 0, 110]],
  vay: [['battle-theme-a', 'battleThemeA.mp3'], ['fast-fight-battle-music-looped', 'fight_looped.wav'], ['boss-battle-theme', 'CleytonRX%20-%20Battle%20RPG%20Theme_1.mp3', 0, 110]],
  xmas: [['cheerful-christmas-time', 'christmass.mp3'], ['deck-the-halls-christmas-song-203', 'Deck%20the%20Halls_0.ogg']],
  tet: [['liyan', 'liyan.mp3'], ['sunrise-in-the-dynasty', 'Sunrise_in_the_Dynasty.mp3', 0, 110], ['asianoriental2', 'asianoriental2_0.ogg', 0, 110]],
};
const KEN = ['50-rpg-sound-effects', 'RPGsounds_Kenney.zip'], R80 = ['80-cc0-rpg-sfx', '80-CC0-RPG-SFX_0.zip'], B25 = ['25-cc0-bang-firework-sfx', '25-CC0-bang-sfx.zip'], RPG = ['rpg-sound-pack', 'rpg_sound_pack.zip'], UI = ['51-ui-sound-effects-buttons-switches-and-clicks', 'UI_SFX_Set.zip'], LV = ['level-up-power-up-coin-get-13-sounds', 'SoundPack01.zip'];
const z = ([t, f], p, o) => [t, f, { p, ...o }], rpg = (p, o) => z(RPG, 'RPG Sound Pack/' + p + '.wav', o), r80 = (p, o) => z(R80, p + '.ogg', o), ken = (p, o) => z(KEN, 'OGG/' + p + '.ogg', o), bang = (p, o) => z(B25, p + '.ogg', o), sw = n => ['swishes-sound-pack', 'swishes.zip', { p: `swishes/swish-${n}.wav` }];
// Tiếng: tên → các cách; mỗi cách là một hoặc nhiều file (phát ngẫu nhiên cho đỡ nhàm) [trang, file, { p: chỗ trong file nén, tu: giây bắt đầu, dai: dài mấy giây, lap: phát lặp }]
const TIENG = {
  chem: [[rpg('battle/swing'), rpg('battle/swing2'), rpg('battle/swing3')], [sw(1), sw(2), sw(3)]],
  dam: [[ken('knifeSlice'), ken('knifeSlice2')], [sw(9), sw(11)]],
  cung: [[['bow-arrow-shot', 'shoot.ogg', {}]], [sw(6)]],
  phep: [[r80('spell_fire_01'), r80('spell_fire_03')], [rpg('battle/magic1')], [rpg('battle/spell')]],
  trung: [[ken('chop'), r80('wood_02')], [['3-melee-sounds', 'melee%20sounds.zip', { p: 'melee sounds/melee sound.wav' }]], [r80('metal_01'), r80('metal_02')]],
  nga0: [[rpg('NPC/gutteral beast/mnstr2'), rpg('NPC/gutteral beast/mnstr9')], [r80('creature_die_01')]],
  nga1: [[rpg('NPC/shade/shade3'), rpg('NPC/shade/shade8')], [r80('creature_misc_04')]],
  nga2: [[rpg('NPC/ogre/ogre2'), rpg('NPC/ogre/ogre4')], [r80('creature_monster_02')]],
  chieu: [[r80('spell_01'), r80('spell_02')], [r80('spell_fire_05')]],
  dap: [[bang('cannon_02', { dai: 2 })], [bang('bang_05', { dai: 2 })]],
  nhat: [[r80('item_gem_01'), r80('item_gem_02')], [rpg('inventory/metal-ringing')]],
  xu: [[r80('item_coins_01'), r80('item_coins_02')], [ken('handleCoins')], [rpg('inventory/coin')]],
  ren: [[['blacksmiths-hammer', 'blacksmithhammer.wav', { dai: 2 }]], [['hammer-on-anvil', 'forger_0.ogg', { dai: 2 }]]],
  duoc: [[['completion-sound', 'completetask_0.mp3', {}]], [z(LV, 'Rise02.aif')], [z(LV, 'Upper01.aif', { dai: 3 })]],
  truot: [[r80('stones_02')], [rpg('misc/random2')], [ken('metalPot2')]],
  ruong: [[ken('doorOpen_1')], [r80('lock_02')], [ken('creak2')]],
  cap: [[z(LV, 'Rise04.aif', { dai: 3 })], [['new-thing-get', 'newthingget_0.ogg', { dai: 4 }]], [['win-jingle', 'winfretless_0.ogg', { dai: 5 }]]],
  bam: [[z(UI, 'click3.wav')], [z(UI, 'switch3.wav')], [rpg('interface/interface1')]],
  mo: [[ken('bookOpen')], [ken('bookFlip1')], [rpg('inventory/cloth')]],
  dong: [[ken('bookClose')], [ken('bookFlip3')], [rpg('inventory/cloth-heavy')]],
  phaobay: [[bang('fw_01', { dai: 2 })], [bang('fw_03', { dai: 2 })]],
  phaono: [[bang('bang_01', { dai: 2 }), bang('bang_03', { dai: 2 })], [bang('fw_05', { dai: 2.5 })]],
  sam: [[['rain-long-thunder', 'rain-thunder.ogg', { tu: 4, dai: 9 }]], [bang('cannon_05', { dai: 4 })]],
  mua: [[['amb-rain-loop-1', 'amb_rain_loop_1_0.mp3', { tu: 5, dai: 24, lap: 1 }]]],
  gio: [[['park-ambiences', 'park_ambience_wind.wav', { tu: 2, dai: 24, lap: 1, dau: 9e6 }]]],
  chim: [[['park-ambiences', 'park_ambience_birds.wav', { tu: 2, dai: 24, lap: 1, dau: 9e6 }]]],
  de: [[['crickets-ambient-noise-loopable', 'crickets_1.mp3', { lap: 1 }]]],
  lua: [[['fire-crackling', 'fire-1_0.ogg', { lap: 1 }]]],
};
// to: âm lượng so với các tiếng khác, đặt lúc chạy ở game/data/am.js
function lay([trang, file, o = {}]) {
  mkdirSync(KHO, { recursive: true }); const f = KHO + trang + '--' + decodeURIComponent(file).replace(/[^\w.-]+/g, '_'); if (!existsSync(f)) execFileSync('curl', ['-sfL', '-m', '110', '--retry', '2', ...(o?.dau ? ['-r', '0-' + o.dau] : []), '-o', f, F + file]);
  if (!o?.p) return f; const x = f + '.d/'; if (!existsSync(x + o.p)) { mkdirSync(x, { recursive: true }); execFileSync('unzip', ['-qo', f, '-d', x]); } return x + o.p;
}
const LAM = { nhac(a, ra) { const [, , tu = 0, dai] = a, v = lay(a.slice(0, 2)); FF('-ss', String(tu), ...(dai ? ['-t', String(dai)] : []), '-i', v, '-map', '0:a', '-af', 'silenceremove=start_periods=1:start_threshold=-55dB,loudnorm=I=-19:TP=-2:LRA=11', '-ar', '44100', '-ac', '2', '-b:a', '80k', '-map_metadata', '-1', ra); },
  tieng(a, ra) { const o = a[2] || {}, v = lay(a); FF(...(o.tu ? ['-ss', String(o.tu)] : []), ...(o.dai ? ['-t', String(o.dai)] : []), '-i', v, '-map', '0:a', '-af', o.lap ? 'loudnorm=I=-24:TP=-3' : `silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-50dB,afade=t=in:d=0.06,areverse,dynaudnorm=f=500:g=3:p=.8:m=20`, '-ar', '44100', '-ac', '1', '-b:a', o.lap ? '64k' : '80k', '-map_metadata', '-1', ra); if (!o.lap) hang.at(-1).ngan = true; } };
const [che, thu] = process.argv.slice(2), ds = { nhac: {}, tieng: {} }, dung = new Set(), ra = che === 'thu' ? thu.replace(/\/?$/, '/') : goc + 'game/am/'; let tong = 0;
if (che !== 'thu') rmSync(ra, { recursive: true, force: true }); mkdirSync(ra, { recursive: true }); const lam = (loai, a, ten) => LAM[loai](a, ra + ten);
for (const [k, bai] of Object.entries(NHAC)) ds.nhac[k] = bai.slice(0, che === 'thu' ? 9 : 1).map((a, i) => { const f = `n-${k}${che === 'thu' ? i : ''}.mp3`; lam('nhac', a, f); dung.add(a[0]); return { f, ten: TRANG[a[0]][0], tg: TRANG[a[0]][1], gp: TRANG[a[0]][2] }; });
for (const [k, cach] of Object.entries(TIENG)) ds.tieng[k] = cach.slice(0, che === 'thu' ? 9 : 1).map((c, i) => c.map((a, j) => { const f = `t-${k}${che === 'thu' ? i + '-' : ''}${j}.mp3`; lam('tieng', a, f); dung.add(a[0]); return f; }));
// cắt nhiều file cùng lúc; tiếng ngắn đo trước rồi chỉnh trung bình về DO_TO dB
const DO_TO = -18, chay = (a, v = 'error') => new Promise((ok, loi) => { let chu = ''; const p = spawn('ffmpeg', ['-hide_banner', '-v', v, '-y', '-threads', '1', ...a], { stdio: ['ignore', 'ignore', 'pipe'] }); p.stderr.on('data', d => { chu += d; }); p.on('close', c => { if (v === 'error' && chu) console.error(chu); c ? loi(new Error('ffmpeg hỏng: ' + a.at(-1))) : ok(chu); }); });
await Promise.all(Array.from({ length: availableParallelism() }, async () => { for (let a; (a = hang.shift());) { if (a.ngan) { const i = a.indexOf('-af') + 1, d = await chay([...a.slice(0, i), a[i] + ',volumedetect', '-ac', '1', '-f', 'null', '-'], 'info'), to = +d.match(/mean_volume: (-?[\d.]+)/)[1]; a[i] += `,volume=${Math.min(24, DO_TO - to).toFixed(1)}dB,alimiter=limit=0.89:level=0`; } await chay(a); tong += statSync(a.at(-1)).size; } }));
if (che === 'thu') writeFileSync(ra + 'ds.json', JSON.stringify(ds)); else writeFileSync(goc + 'tools/am/nguon.json', JSON.stringify([...dung].map(t => [...TRANG[t], 'opengameart.org/content/' + t]), null, 1) + '\n');
console.log(Object.keys(ds.nhac).length, 'chỗ nhạc,', Object.keys(ds.tieng).length, 'tiếng,', (tong / 1e6).toFixed(1), 'MB', JSON.stringify(Object.fromEntries(Object.entries(ds.tieng).map(([k, v]) => [k, v[0].length]))));
