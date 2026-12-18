// 正式立繪（PNG）設定。有列在這裡的角色／表情會使用圖檔，沒有的會沿用向量圖。
// 新增角色時：把圖放進 assets/characters/，再在下面加一段設定。
// 網站版使用壓縮過的 WebP（原始 PNG 保存在專案根目錄的「原始立繪PNG」資料夾）。
//   size : 圖檔寬高（像素）
//   faces: 已有的表情；遊戲要用的表情不在清單中時，會改用 normal
//   frame: 場景中顯示的範圍 [x, y, 寬, 高]，寬:高 固定 1:2。
//          用來讓每個角色在畫面上一樣高、站在同一條線上（可超出圖檔邊界，超出部分是透明的）
//   face : 臉部特寫的裁切範圍 [x, y, 寬, 高]（用在頭像小圓圈）
//   bust : 半身的裁切範圍 [x, y, 寬, 高]（用在同伴頁、羈絆卡）
const ALL_FACES = ['normal', 'smile', 'happy', 'worried', 'sad', 'surprised', 'determined'];

window.SPRITES = {
  jonathan: {
    file: 'assets/characters/jonathan_{face}.webp',
    size: [772, 2037],
    faces: ALL_FACES,
    frame: [-123, 0, 1018, 2037],
    face: [260, 180, 330, 330],
    bust: [110, 130, 600, 760],
  },
  miriam: {
    file: 'assets/characters/miriam_{face}.webp',
    size: [772, 2037],
    faces: ALL_FACES,
    frame: [-123, 0, 1018, 2037],
    face: [290, 150, 330, 330],
    bust: [90, 120, 600, 760],
  },
  lucius: {
    // 這組圖的人物在畫面中比較滿，用 frame 往外留白，讓他跟另外兩人一樣大
    file: 'assets/characters/lucius_{face}.webp',
    size: [890, 1769],
    faces: ALL_FACES,
    frame: [-27, -117, 943, 1886],
    face: [370, 40, 320, 320],
    bust: [150, 10, 620, 790],
  },
  stephen: {
    // 歷史人物卡：方形胸像，只有一張
    file: 'assets/characters/stephen.webp',
    size: [1254, 1254],
    faces: ['normal'],
    frame: [0, 0, 1254, 1254],
    face: [0, 0, 1254, 1254],
    bust: [0, 0, 1254, 1254],
  },
  athanasius: {
    // 第二時代人物卡：聖亞大納修
    file: 'assets/characters/athanasius.webp',
    size: [1254, 1254], faces: ['normal'],
    frame: [0, 0, 1254, 1254], face: [0, 0, 1254, 1254], bust: [0, 0, 1254, 1254],
  },
  leo: {
    // 第二時代人物卡：教宗聖良一世
    file: 'assets/characters/leo.webp',
    size: [1254, 1254], faces: ['normal'],
    frame: [0, 0, 1254, 1254], face: [0, 0, 1254, 1254], bust: [0, 0, 1254, 1254],
  },
};

// 預先載入，避免切換表情時閃爍
(function () {
  Object.values(window.SPRITES).forEach((s) => s.faces.forEach((f) => {
    const i = new Image(); i.src = s.faces.length === 1 ? s.file : s.file.replace('{face}', f);
  }));
})();
