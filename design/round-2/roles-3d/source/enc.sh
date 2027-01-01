cd "$(dirname "$0")"; mkdir -p out fr fc final
for p in parent:fdebe4 caretaker:fdf0d4 vet:e6eff7 shop:fce3de; do s=${p%:*}; c=${p#*:}; [ $(ls fr/$s 2>/dev/null|wc -l) = 72 ] || continue
mkdir -p fc/$s; env/bin/python - $s <<'P'
import sys,glob,os
from PIL import Image
from post import clean
s=sys.argv[1]; L=[]
for f in sorted(glob.glob(f'fr/{s}/*.png')):
    m=clean(Image.open(f)); m.save(f'fc/{s}/'+os.path.basename(f)); L.append(m.resize((480,480),Image.LANCZOS))
d=[42,42,41]*24
for q in (55,45,36,28):
    L[0].save(f'final/{s}.webp',save_all=True,append_images=L[1:],duration=d,loop=0,quality=q,alpha_quality=70,method=6)
    if os.path.getsize(f'final/{s}.webp')<960000: break
print(s,'webp quality',q)
P
ffmpeg -y -loglevel error -framerate 24 -i fc/$s/%03d.png -c:v libvpx-vp9 -pix_fmt yuva420p -crf 28 -b:v 0 -auto-alt-ref 0 -row-mt 1 final/$s.webm
for v in "light:$c" "dark:4a3240"; do ffmpeg -y -loglevel error -f lavfi -i color=0x${v#*:}:s=576x576:r=24 -framerate 24 -i fc/$s/%03d.png -filter_complex "[0][1]overlay=shortest=1:format=rgb,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 20 -preset slow -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart final/$s-${v%:*}.mp4; done
done; ls -la final
