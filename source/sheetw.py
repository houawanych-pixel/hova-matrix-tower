from PIL import Image
K=['doors','chair','side','up','statue','mid'];s=Image.new('RGB',(2400,2025))
for i,k in enumerate(K): s.paste(Image.open(f'/home/claude/office/out/w_{k}.png').convert('RGB'),((i%2)*1200,(i//2)*675))
s.resize((1800,1519)).save('/home/claude/office/out/w.png')
