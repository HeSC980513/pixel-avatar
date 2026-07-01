/* ========== MD5 实现（Joseph Myers 算法，公共领域） ========== */
function md5(s) {
    function md5cycle(x, k) {
        let a = x[0], b = x[1], c = x[2], d = x[3];
        a += (b & c | ~b & d) + k[0]  - 680876936 | 0; a = a << 7 | a >>> 25; a += b | 0;
        d += (a & b | ~a & c) + k[1]  - 389564586 | 0; d = d << 12 | d >>> 20; d += a | 0;
        c += (d & a | ~d & b) + k[2]  + 606105819 | 0; c = c << 17 | c >>> 15; c += d | 0;
        b += (c & d | ~c & a) + k[3]  - 1044525330 | 0; b = b << 22 | b >>> 10; b += c | 0;
        a += (b & c | ~b & d) + k[4]  - 176418897 | 0; a = a << 7 | a >>> 25; a += b | 0;
        d += (a & b | ~a & c) + k[5]  + 1200080426 | 0; d = d << 12 | d >>> 20; d += a | 0;
        c += (d & a | ~d & b) + k[6]  - 1473231341 | 0; c = c << 17 | c >>> 15; c += d | 0;
        b += (c & d | ~c & a) + k[7]  - 45705983 | 0; b = b << 22 | b >>> 10; b += c | 0;
        a += (b & c | ~b & d) + k[8]  + 1770035416 | 0; a = a << 7 | a >>> 25; a += b | 0;
        d += (a & b | ~a & c) + k[9]  - 1958414417 | 0; d = d << 12 | d >>> 20; d += a | 0;
        c += (d & a | ~d & b) + k[10] - 42063 | 0; c = c << 17 | c >>> 15; c += d | 0;
        b += (c & d | ~c & a) + k[11] - 1990404162 | 0; b = b << 22 | b >>> 10; b += c | 0;
        a += (b & c | ~b & d) + k[12] + 1804603682 | 0; a = a << 7 | a >>> 25; a += b | 0;
        d += (a & b | ~a & c) + k[13] - 40341101 | 0; d = d << 12 | d >>> 20; d += a | 0;
        c += (d & a | ~d & b) + k[14] - 1502002290 | 0; c = c << 17 | c >>> 15; c += d | 0;
        b += (c & d | ~c & a) + k[15] + 1236535329 | 0; b = b << 22 | b >>> 10; b += c | 0;
        a += (b & d | c & ~d) + k[1]  - 165796510 | 0; a = a << 5 | a >>> 27; a += b | 0;
        d += (a & c | b & ~c) + k[6]  - 1069501632 | 0; d = d << 9 | d >>> 23; d += a | 0;
        c += (d & b | a & ~b) + k[11] + 643717713 | 0; c = c << 14 | c >>> 18; c += d | 0;
        b += (c & a | d & ~a) + k[0]  - 373897302 | 0; b = b << 20 | b >>> 12; b += c | 0;
        a += (b & d | c & ~d) + k[5]  - 701558691 | 0; a = a << 5 | a >>> 27; a += b | 0;
        d += (a & c | b & ~c) + k[10] + 38016083 | 0; d = d << 9 | d >>> 23; d += a | 0;
        c += (d & b | a & ~b) + k[15] - 660478335 | 0; c = c << 14 | c >>> 18; c += d | 0;
        b += (c & a | d & ~a) + k[4]  - 405537848 | 0; b = b << 20 | b >>> 12; b += c | 0;
        a += (b & d | c & ~d) + k[9]  + 568446438 | 0; a = a << 5 | a >>> 27; a += b | 0;
        d += (a & c | b & ~c) + k[14] - 1019803690 | 0; d = d << 9 | d >>> 23; d += a | 0;
        c += (d & b | a & ~b) + k[3]  - 187363961 | 0; c = c << 14 | c >>> 18; c += d | 0;
        b += (c & a | d & ~a) + k[8]  + 1163531501 | 0; b = b << 20 | b >>> 12; b += c | 0;
        a += (b & d | c & ~d) + k[13] - 1444681467 | 0; a = a << 5 | a >>> 27; a += b | 0;
        d += (a & c | b & ~c) + k[2]  - 51403784 | 0; d = d << 9 | d >>> 23; d += a | 0;
        c += (d & b | a & ~b) + k[7]  + 1735328473 | 0; c = c << 14 | c >>> 18; c += d | 0;
        b += (c & a | d & ~a) + k[12] - 1926607734 | 0; b = b << 20 | b >>> 12; b += c | 0;
        a += (b ^ c ^ d) + k[5]  - 378558 | 0; a = a << 4 | a >>> 28; a += b | 0;
        d += (a ^ b ^ c) + k[8]  - 2022574463 | 0; d = d << 11 | d >>> 21; d += a | 0;
        c += (d ^ a ^ b) + k[11] + 1839030562 | 0; c = c << 16 | c >>> 16; c += d | 0;
        b += (c ^ d ^ a) + k[14] - 35309556 | 0; b = b << 23 | b >>> 9; b += c | 0;
        a += (b ^ c ^ d) + k[1]  - 1530992060 | 0; a = a << 4 | a >>> 28; a += b | 0;
        d += (a ^ b ^ c) + k[4]  + 1272893353 | 0; d = d << 11 | d >>> 21; d += a | 0;
        c += (d ^ a ^ b) + k[7]  - 155497632 | 0; c = c << 16 | c >>> 16; c += d | 0;
        b += (c ^ d ^ a) + k[10] - 1094730640 | 0; b = b << 23 | b >>> 9; b += c | 0;
        a += (b ^ c ^ d) + k[13] + 681279174 | 0; a = a << 4 | a >>> 28; a += b | 0;
        d += (a ^ b ^ c) + k[0]  - 358537222 | 0; d = d << 11 | d >>> 21; d += a | 0;
        c += (d ^ a ^ b) + k[3]  - 722521979 | 0; c = c << 16 | c >>> 16; c += d | 0;
        b += (c ^ d ^ a) + k[6]  + 76029189 | 0; b = b << 23 | b >>> 9; b += c | 0;
        a += (b ^ c ^ d) + k[9]  - 640364487 | 0; a = a << 4 | a >>> 28; a += b | 0;
        d += (a ^ b ^ c) + k[12] - 421815835 | 0; d = d << 11 | d >>> 21; d += a | 0;
        c += (d ^ a ^ b) + k[15] + 530742520 | 0; c = c << 16 | c >>> 16; c += d | 0;
        b += (c ^ d ^ a) + k[2]  - 995338651 | 0; b = b << 23 | b >>> 9; b += c | 0;
        a += (c ^ (b | ~d)) + k[0]  - 198630844 | 0; a = a << 6 | a >>> 26; a += b | 0;
        d += (b ^ (a | ~c)) + k[7]  + 1126891415 | 0; d = d << 10 | d >>> 22; d += a | 0;
        c += (a ^ (d | ~b)) + k[14] - 1416354905 | 0; c = c << 15 | c >>> 17; c += d | 0;
        b += (d ^ (c | ~a)) + k[5]  - 57434055 | 0; b = b << 21 | b >>> 11; b += c | 0;
        a += (c ^ (b | ~d)) + k[12] + 1700485571 | 0; a = a << 6 | a >>> 26; a += b | 0;
        d += (b ^ (a | ~c)) + k[3]  - 1894986606 | 0; d = d << 10 | d >>> 22; d += a | 0;
        c += (a ^ (d | ~b)) + k[10] - 1051523 | 0; c = c << 15 | c >>> 17; c += d | 0;
        b += (d ^ (c | ~a)) + k[1]  - 2054922799 | 0; b = b << 21 | b >>> 11; b += c | 0;
        a += (c ^ (b | ~d)) + k[8]  + 1873313359 | 0; a = a << 6 | a >>> 26; a += b | 0;
        d += (b ^ (a | ~c)) + k[15] - 30611744 | 0; d = d << 10 | d >>> 22; d += a | 0;
        c += (a ^ (d | ~b)) + k[6]  - 1560198380 | 0; c = c << 15 | c >>> 17; c += d | 0;
        b += (d ^ (c | ~a)) + k[13] + 1309151649 | 0; b = b << 21 | b >>> 11; b += c | 0;
        a += (c ^ (b | ~d)) + k[4]  - 145523070 | 0; a = a << 6 | a >>> 26; a += b | 0;
        d += (b ^ (a | ~c)) + k[11] - 1120210379 | 0; d = d << 10 | d >>> 22; d += a | 0;
        c += (a ^ (d | ~b)) + k[2]  + 718787259 | 0; c = c << 15 | c >>> 17; c += d | 0;
        b += (d ^ (c | ~a)) + k[9]  - 343485551 | 0; b = b << 21 | b >>> 11; b += c | 0;
        x[0] = a + x[0] | 0; x[1] = b + x[1] | 0; x[2] = c + x[2] | 0; x[3] = d + x[3] | 0;
    }
    function str2blks(s) {
        const nblk = ((s.length + 8) >> 6) + 1;
        const blks = new Array(nblk * 16);
        let i;
        for (i = 0; i < nblk * 16; i++) blks[i] = 0;
        for (i = 0; i < s.length; i++)
            blks[i >> 2] |= s.charCodeAt(i) << ((i % 4) * 8);
        blks[i >> 2] |= 0x80 << ((i % 4) * 8);
        blks[nblk * 16 - 2] = s.length * 8;
        return blks;
    }
    const x = str2blks(s);
    const state = [1732584193, -271733879, -1732584194, 271733878];
    for (let i = 0; i < x.length; i += 16) {
        const y = x.slice(i, i + 16);
        md5cycle(state, y);
    }
    const hex = "0123456789abcdef";
    function rhex(n) {
        let s = "";
        for (let j = 0; j < 4; j++)
            s += hex.charAt((n >> (j * 8 + 4)) & 15) + hex.charAt((n >> (j * 8)) & 15);
        return s;
    }
    return rhex(state[0]) + rhex(state[1]) + rhex(state[2]) + rhex(state[3]);
}

/* ========== 像素造型矩阵库（9×9，共6套） ========== */
const MATRICES = [
    // 0-章鱼（默认）
    [
        [0,0,0,1,0,0,0,0,0],
        [0,0,1,1,1,1,0,0,0],
        [0,1,1,0,0,0,1,1,0],
        [1,1,1,0,0,0,1,1,1],
        [1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1],
        [0,0,1,0,0,0,1,0,0],
        [0,0,1,0,0,0,1,0,0],
        [0,0,0,0,0,0,0,0,0],
    ],
    // 1-猫头
    [
        [0,0,1,1,1,1,1,0,0],
        [0,1,0,0,0,0,0,1,0],
        [1,0,1,0,0,0,1,0,1],
        [1,0,1,0,0,0,1,0,1],
        [1,0,0,0,0,0,0,0,1],
        [1,0,1,0,0,0,1,0,1],
        [1,0,0,1,1,1,0,0,1],
        [0,1,0,0,0,0,0,1,0],
        [0,0,1,1,1,1,1,0,0],
    ],
    // 2-外星人
    [
        [0,0,1,0,0,0,1,0,0],
        [0,0,1,0,0,0,1,0,0],
        [0,0,1,1,1,1,1,0,0],
        [1,1,0,1,1,1,0,1,1],
        [1,1,1,1,1,1,1,1,1],
        [1,1,1,1,1,1,1,1,1],
        [0,0,1,0,1,0,1,0,0],
        [0,0,1,0,0,0,1,0,0],
        [0,0,1,0,0,0,1,0,0],
    ],
    // 3-机器人
    [
        [0,1,1,1,1,1,1,1,0],
        [0,1,0,0,0,0,0,1,0],
        [1,1,0,1,0,1,0,1,1],
        [1,1,0,0,0,0,0,1,1],
        [1,1,1,1,1,1,1,1,1],
        [1,1,0,1,1,1,0,1,1],
        [0,1,0,1,0,1,0,1,0],
        [0,0,0,1,0,1,0,0,0],
        [0,0,0,1,0,1,0,0,0],
    ],
    // 4-小鸟
    [
        [0,0,0,1,1,1,0,0,0],
        [0,1,1,1,1,1,1,1,0],
        [1,1,1,1,1,1,1,1,1],
        [0,1,1,0,1,0,1,1,0],
        [1,0,1,1,1,1,1,0,1],
        [1,1,1,1,1,1,1,1,1],
        [0,0,1,1,0,1,1,0,0],
        [0,0,0,1,1,1,0,0,0],
        [0,0,0,0,1,0,0,0,0],
    ],
    // 5-幽灵
    [
        [0,0,1,1,1,1,1,0,0],
        [0,1,0,0,0,0,0,1,0],
        [1,0,1,1,0,1,1,0,1],
        [1,0,1,1,0,1,1,0,1],
        [1,0,0,0,0,0,0,0,1],
        [1,1,1,1,1,1,1,1,1],
        [0,1,0,1,0,1,0,1,0],
        [0,1,0,0,0,0,0,1,0],
        [0,0,1,1,1,1,1,0,0],
    ],
];

const MATRIX_NAMES = ["章鱼", "猫头", "外星人", "机器人", "小鸟", "幽灵"];

/* ========== 辅助函数 ========== */
function hexToRgb(hex) {
    return {
        r: parseInt(hex.substring(0, 2), 16),
        g: parseInt(hex.substring(2, 4), 16),
        b: parseInt(hex.substring(4, 6), 16),
    };
}

function rgbToCSS(c) {
    return `rgb(${c.r},${c.g},${c.b})`;
}

function hexToCSS(hex) {
    return `#${hex}`;
}

/* ========== 核心渲染函数 ========== */
function renderAvatar(inputText, size, circular) {
    const hash = md5(inputText);
    const circleColor = hexToRgb(hash.substring(0, 6));
    const pixelColor  = hexToRgb(hash.substring(6, 12));
    const bgColor     = hexToRgb(hash.substring(12, 18));

    // 根据哈希末尾十六进制字符选择造型（0-f → 0-5）
    const matrixIdx = parseInt(hash[31], 16) % MATRICES.length;
    const matrix = MATRICES[matrixIdx];

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    // ---- 第1层：正方形画布底色 ----
    ctx.fillStyle = rgbToCSS(bgColor);
    ctx.fillRect(0, 0, size, size);

    const circleDiam = Math.floor(size * 0.85);
    const circleRad  = circleDiam / 2;
    const cx = size / 2;
    const cy = size / 2;

    // ---- 第2层：实心正圆形 ----
    ctx.beginPath();
    ctx.arc(cx, cy, circleRad, 0, Math.PI * 2);
    ctx.fillStyle = rgbToCSS(circleColor);
    ctx.fill();

    // ---- 第3层：方块像素 ----
    // 圆形内部留边距，使像素矩阵不紧贴圆形边缘
    const margin     = Math.floor(circleDiam * 0.08);
    const drawable   = circleDiam - 2 * margin;
    const pixelSize  = Math.floor(drawable / 9);
    const gridW      = pixelSize * 9;
    const gridH      = pixelSize * 9;
    const startX     = Math.floor(cx - gridW / 2);
    const startY     = Math.floor(cy - gridH / 2);

    ctx.fillStyle = rgbToCSS(pixelColor);
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            if (matrix[r][c] === 1) {
                ctx.fillRect(
                    startX + c * pixelSize,
                    startY + r * pixelSize,
                    pixelSize,
                    pixelSize
                );
            }
        }
    }

    // ---- 圆形蒙版（circular 模式时裁切外部） ----
    if (circular) {
        ctx.globalCompositeOperation = "destination-in";
        ctx.beginPath();
        ctx.arc(cx, cy, circleRad, 0, Math.PI * 2);
        ctx.fill();
    }

    return { canvas, hash, circleColor, pixelColor, bgColor, matrixIdx, shapeName: MATRIX_NAMES[matrixIdx] };
}

/* ========== 下载 ========== */
function downloadCanvas(canvas, filename) {
    canvas.toBlob(function(blob) {
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, "image/png");
}

/* ========== UI 更新 ========== */
const canvasEl   = document.getElementById("previewCanvas");
const textInput  = document.getElementById("textInput");
const genBtn     = document.getElementById("generateBtn");
const dlBtn      = document.getElementById("downloadBtn");
const dlSqBtn    = document.getElementById("downloadSquareBtn");

const infoText   = document.getElementById("infoText");
const infoHash   = document.getElementById("infoHash");
const infoShape  = document.getElementById("infoShape");
const swatchBg   = document.getElementById("swatchBg");
const swatchCirc = document.getElementById("swatchCircle");
const swatchPix  = document.getElementById("swatchPixel");

function update(inputText) {
    const size = canvasEl.width;
    const result = renderAvatar(inputText, size, true);

    // 绘制到显示用 canvas
    const dispCtx = canvasEl.getContext("2d");
    dispCtx.clearRect(0, 0, size, size);
    dispCtx.drawImage(result.canvas, 0, 0);

    // 更新信息面板
    infoText.textContent = inputText;
    infoHash.textContent = result.hash;
    if (infoShape) infoShape.textContent = result.shapeName;
    swatchBg.style.backgroundColor   = rgbToCSS(result.bgColor);
    swatchCirc.style.backgroundColor = rgbToCSS(result.circleColor);
    swatchPix.style.backgroundColor  = rgbToCSS(result.pixelColor);

    // 缓存结果供下载用
    window._lastResult = result;
}

/* ========== 事件绑定 ========== */
genBtn.addEventListener("click", function() {
    const val = textInput.value.trim();
    if (!val) { textInput.focus(); return; }
    update(val);
});

textInput.addEventListener("keydown", function(e) {
    if (e.key === "Enter") genBtn.click();
});

dlBtn.addEventListener("click", function() {
    if (!window._lastResult) return;
    downloadCanvas(window._lastResult.canvas, "avatar_circular.png");
});

dlSqBtn.addEventListener("click", function() {
    const val = textInput.value.trim();
    if (!val) return;
    const result = renderAvatar(val, canvasEl.width, false);
    downloadCanvas(result.canvas, "avatar_square.png");
});

/* ========== 初始渲染 ========== */
update("alice@example.com");
