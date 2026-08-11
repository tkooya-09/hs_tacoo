#!/usr/bin/env python3
"""코리요 원본 이미지 → 색칠 도안(라인아트) 변환 파이프라인.
원본 이미지 폴더가 연결되면 실행: python3 convert_lineart.py <입력폴더> <출력폴더>
- 본보기용: 500px 리사이즈 + JPEG 압축 → base64
- 도안용: 그레이스케일 → 가우시안 블러 → 적응형 임계값(윤곽선 추출) → 노이즈 제거 → PNG → base64
결과는 images.js (JS 배열)로 저장되어 단일 HTML에 임베드된다.
"""
import sys, os, base64, io, json
from PIL import Image, ImageFilter, ImageOps

def reference(img, size=500, q=72):
    im = ImageOps.exif_transpose(img).convert('RGB')
    im.thumbnail((size, size), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, 'JPEG', quality=q, optimize=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()

def lineart(img, size=700):
    im = ImageOps.exif_transpose(img).convert('L')
    im.thumbnail((size, size), Image.LANCZOS)
    edges = im.filter(ImageFilter.GaussianBlur(1)).filter(ImageFilter.FIND_EDGES)
    edges = ImageOps.invert(edges)
    bw = edges.point(lambda p: 0 if p < 200 else 255, '1').convert('L')
    bw = bw.filter(ImageFilter.MinFilter(3))  # 선 두껍게
    buf = io.BytesIO(); bw.save(buf, 'PNG', optimize=True)
    return 'data:image/png;base64,' + base64.b64encode(buf.getvalue()).decode()

def main(src, dst):
    os.makedirs(dst, exist_ok=True)
    items = []
    for fn in sorted(os.listdir(src)):
        if not fn.lower().endswith(('.jpg', '.jpeg', '.png')): continue
        img = Image.open(os.path.join(src, fn))
        name = os.path.splitext(fn)[0]
        items.append({'name': name, 'ref': reference(img), 'line': lineart(img)})
        print('변환 완료:', fn)
    with open(os.path.join(dst, 'images.js'), 'w', encoding='utf-8') as f:
        f.write('const RASTER_IMAGES=' + json.dumps(items, ensure_ascii=False) + ';')
    print(f'{len(items)}장 → {dst}/images.js')

if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
