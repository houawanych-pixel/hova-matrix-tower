from PIL import Image
s=Image.new('RGB',(1536,1530))
for i,(n,b) in enumerate([('marble_floor',(0,0,512,512)),('marble_wall',(512,0,1024,512)),('marble_black',(1024,0,1536,512)),('walnut',(0,512,512,1024)),('banner',(512,512,909,1024))]):
    s.paste(Image.open(f'tex/{n}.png').convert('RGB').resize((b[2]-b[0],b[3]-b[1])),b[:2])
s.paste(Image.open('tex/screen.png').resize((1536,108)),(0,1030)); s.paste(Image.open('out/city.png').resize((1536,384)),(0,1140)); s.save('out/tex.png')
