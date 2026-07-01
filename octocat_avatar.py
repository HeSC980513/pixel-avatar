#!/usr/bin/env python3
"""
MD5哈希圆形像素头像生成器
基于固定9×9像素矩阵绘制方块章鱼，MD5哈希控制三色配色，输出正方形PNG圆形头像

依赖安装:
    pip install pillow
"""

import hashlib
from PIL import Image, ImageDraw


# ==================== 固定核心像素矩阵（9×9，永久不变） ====================
# 1=实心色块，0=空白，对应参考图像中的方块章鱼造型
OCTOCAT_MATRIX = [
    [0, 0, 0, 1, 0, 0, 0, 0, 0],
    [0, 0, 1, 1, 1, 1, 0, 0, 0],
    [0, 1, 1, 0, 0, 0, 1, 1, 0],
    [1, 1, 1, 0, 0, 0, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 1, 0, 0, 0, 1, 0, 0],
    [0, 0, 1, 0, 0, 0, 1, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0],
]

# ==================== 预留拓展：多套抽象方块矩阵 ====================
# 可通过哈希末尾数字随机切换造型，让头像更难辨认
ALTERNATE_MATRICES = [
    # 造型0：章鱼（默认）
    OCTOCAT_MATRIX,
    # 造型1：猫头
    [
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 1, 0],
        [1, 0, 1, 0, 0, 0, 1, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 0, 1, 0, 0, 0, 1, 0, 1],
        [1, 0, 0, 1, 1, 1, 0, 0, 1],
        [0, 1, 0, 0, 0, 0, 0, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
    ],
    # 造型2：外星人
    [
        [0, 0, 1, 0, 0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0, 0, 1, 0, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
        [1, 1, 0, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 0, 1, 0, 1, 0, 1, 0, 0],
        [0, 0, 1, 0, 0, 0, 1, 0, 0],
        [0, 0, 1, 0, 0, 0, 1, 0, 0],
    ],
    # 造型3：机器人
    [
        [0, 1, 1, 1, 1, 1, 1, 1, 0],
        [0, 1, 0, 0, 0, 0, 0, 1, 0],
        [1, 1, 0, 1, 0, 1, 0, 1, 1],
        [1, 1, 0, 0, 0, 0, 0, 1, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [1, 1, 0, 1, 1, 1, 0, 1, 1],
        [0, 1, 0, 1, 0, 1, 0, 1, 0],
        [0, 0, 0, 1, 0, 1, 0, 0, 0],
        [0, 0, 0, 1, 0, 1, 0, 0, 0],
    ],
    # 造型4：小鸟
    [
        [0, 0, 0, 1, 1, 1, 0, 0, 0],
        [0, 1, 1, 1, 1, 1, 1, 1, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 1, 0, 1, 0, 1, 1, 0],
        [1, 0, 1, 1, 1, 1, 1, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 0, 1, 1, 0, 1, 1, 0, 0],
        [0, 0, 0, 1, 1, 1, 0, 0, 0],
        [0, 0, 0, 0, 1, 0, 0, 0, 0],
    ],
    # 造型5：幽灵
    [
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
        [0, 1, 0, 0, 0, 0, 0, 1, 0],
        [1, 0, 1, 1, 0, 1, 1, 0, 1],
        [1, 0, 1, 1, 0, 1, 1, 0, 1],
        [1, 0, 0, 0, 0, 0, 0, 0, 1],
        [1, 1, 1, 1, 1, 1, 1, 1, 1],
        [0, 1, 0, 1, 0, 1, 0, 1, 0],
        [0, 1, 0, 0, 0, 0, 0, 1, 0],
        [0, 0, 1, 1, 1, 1, 1, 0, 0],
    ],
]


def hex_to_rgb(hex_str):
    """将6位十六进制字符串转换为(R,G,B)元组"""
    return (int(hex_str[0:2], 16), int(hex_str[2:4], 16), int(hex_str[4:6], 16))


def get_variant_index(md5_hash):
    """根据MD5哈希末尾字符选择造型矩阵索引"""
    return int(md5_hash[-1], 16) % len(ALTERNATE_MATRICES)


def generate_circular_avatar(input_text, size=512, save_path="circle_avatar.png", use_variant=False):
    """
    核心函数：生成MD5哈希圆形像素头像

    画面分层渲染（从底层到顶层）:
        1. 正方形画布底色 — 由哈希控制色A（hash[12:18]）
        2. 居中实心正圆形  — 由哈希控制色B（hash[0:6]），占画布85%宽度
        3. 顶层方块章鱼图案 — 由哈希控制色C（hash[6:12]），9×9像素矩阵
        4. 整体应用圆形蒙版 → 输出透明背景圆形头像

    参数:
        input_text  (str)  : 输入文本（用户名/邮箱等）
        size        (int)  : 输出分辨率，默认512×512
        save_path   (str)  : PNG输出路径
        use_variant (bool) : 是否启用多造型切换（走哈希末尾随机选矩阵）
    """
    # 计算输入文本的MD5哈希
    md5_hash = hashlib.md5(input_text.encode("utf-8")).hexdigest()

    # ---- 提取三色 ----
    # hash[0:6]    →   中间圆形底色（B）
    circle_color  = hex_to_rgb(md5_hash[0:6])
    # hash[6:12]   →   方块章鱼填充色（C）
    octopus_color = hex_to_rgb(md5_hash[6:12])
    # hash[12:18]  →   外层正方形画布底色（A）
    bg_color      = hex_to_rgb(md5_hash[12:18])

    # ---- 选择造型矩阵 ----
    if use_variant:
        # 拓展功能：按哈希末尾数字切换造型
        matrix = ALTERNATE_MATRICES[get_variant_index(md5_hash)]
    else:
        # 默认使用固定章鱼矩阵
        matrix = OCTOCAT_MATRIX

    rows = len(matrix)
    cols = len(matrix[0])

    # ---- 第1层：正方形画布 ----
    img = Image.new("RGB", (size, size), bg_color)
    draw = ImageDraw.Draw(img)

    # ---- 第2层：居中实心正圆形（占画布85%宽度） ----
    circle_diameter = int(size * 0.85)
    circle_radius   = circle_diameter // 2
    cx, cy = size // 2, size // 2
    circle_bbox = (cx - circle_radius, cy - circle_radius,
                   cx + circle_radius, cy + circle_radius)
    draw.ellipse(circle_bbox, fill=circle_color)

    # ---- 第3层：方块章鱼像素图案 ----
    # 圆形内部留边距，让像素矩阵不紧贴圆形边缘
    margin = int(circle_diameter * 0.08)
    drawable_size = circle_diameter - 2 * margin
    pixel_size = drawable_size // max(cols, rows)

    # 计算网格起始坐标（居中）
    grid_w = pixel_size * cols
    grid_h = pixel_size * rows
    start_x = cx - grid_w // 2
    start_y = cy - grid_h // 2

    # 逐块绘制像素方块
    for row_idx in range(rows):
        for col_idx in range(cols):
            if matrix[row_idx][col_idx] == 1:
                x0 = start_x + col_idx * pixel_size
                y0 = start_y + row_idx * pixel_size
                x1 = x0 + pixel_size
                y1 = y0 + pixel_size
                draw.rectangle([x0, y0, x1, y1], fill=octopus_color)

    # ---- 第4层：圆形蒙版 → 透明背景圆形头像 ----
    mask = Image.new("L", (size, size), 0)
    mask_draw = ImageDraw.Draw(mask)
    mask_draw.ellipse(circle_bbox, fill=255)

    output = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    output.paste(img, (0, 0), mask)
    output.save(save_path, "PNG")

    print(f"[✓] 头像已生成: {save_path}  ({size}×{size})")
    print(f"    输入: \"{input_text}\"  MD5: {md5_hash}")
    if use_variant:
        print(f"    造型索引: {get_variant_index(md5_hash)}")
    return output


# ==================== 批量测试用例 ====================

def batch_generate():
    """内置3组邮箱，一键生成3张不同配色的圆形章鱼头像"""
    test_cases = [
        ("alice@example.com", "avatar_alice.png"),
        ("bob@example.com",   "avatar_bob.png"),
        ("charlie@example.com", "avatar_charlie.png"),
    ]

    print("=" * 54)
    print("  MD5 哈希圆形像素头像生成器")
    print("=" * 54)

    for text, path in test_cases:
        generate_circular_avatar(text, size=512, save_path=path)

    print("-" * 54)
    print(f"  共生成 {len(test_cases)} 张头像")
    print()
    for text, path in test_cases:
        md5 = hashlib.md5(text.encode("utf-8")).hexdigest()
        print(f"  {text:30s}  →  {path}")
        print(f"  {'':30s}  MD5: {md5}")
    print("=" * 54)


# ==================== 主入口 ====================

if __name__ == "__main__":
    batch_generate()
    #
    # 单次调用示例（取消注释即可使用）:
    # generate_circular_avatar("user@example.com",
    #                          size=256,
    #                          save_path="my_avatar.png")
    #
    # 多造型切换示例:
    # generate_circular_avatar("test@user.com",
    #                           size=512,
    #                           save_path="variant_avatar.png",
    #                           use_variant=True)
