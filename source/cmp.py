from PIL import Image, ImageDraw, ImageFont
bp=Image.open('../kit/hova-office-3d-kit-v1/blueprints/tower-05b-hovas-office-v5.1.png').convert('RGB')
t=Image.open('out/s1_top.png').convert('RGB')  # 40px/m, x=-1..41, y=21..-1
# measured pixel anchors on the blueprint: x4->151, x36->1053 ; y20->152, y0->716
sx=(1053-151)/32; sy=(716-152)/20
crop=bp.transform((1680,880),Image.AFFINE,(sx/40,0,151-5*sx,0,sy/40,152-1*sy),Image.BICUBIC)
f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',40)
W=Image.new('RGB',(1680,3*960),'black'); d=ImageDraw.Draw(W)
for i,(im,s) in enumerate([(crop,'BLUEPRINT v5.1'),(t,'3D SHELL, straight from above'),(Image.blend(crop,t,.5),'BOTH LAID ON TOP OF EACH OTHER')]):
    d.text((20,i*960+16),s,font=f,fill='#ffc14d'); W.paste(im,(0,i*960+75))
W.save('out/office-shell-v1-vs-blueprint.png')
s=Image.new('RGB',(1280,1440)); s.paste(Image.open('out/s1_doors.png').convert('RGB'),(0,0)); s.paste(Image.open('out/s1_chair.png').convert('RGB'),(0,720)); s.save('out/a.png')
s=Image.new('RGB',(1280,1440)); s.paste(Image.open('out/s1_hatch.png').convert('RGB'),(0,0)); s.paste(Image.open('out/s1_bird.png').convert('RGB'),(0,720)); s.save('out/b.png')
