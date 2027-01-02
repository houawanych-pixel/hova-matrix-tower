cd /home/claude/office/web
sed -e "s/__LM_MAX__/$(cat ../out/LM)/;s/__LT_MAX__/$(cat ../out/LT)/;s/__ENV_MAX__/8.0/" src/main.js > src/.main.gen.js
npx esbuild src/.main.gen.js --bundle --minify --format=esm --outfile=../dist/office.js 2>&1 | grep -i error; cp src/index.html ../dist/index.html
npx esbuild src/play.js --bundle --minify --format=esm --outfile=../dist/play.js 2>&1 | grep -i error; cp src/play.html ../dist/play.html

# version stamp: phones must not keep an old build (code) or old characters (models)
V=$(cat ../dist/office.js ../dist/assets/people/*.glb | sha1sum | cut -c1-8); sed -i "s/__STAMP__/$V/g" ../dist/office.js; sed -i "s/src=\"office.js\"/src=\"office.js?v=$V\"/" ../dist/index.html; echo stamp $V
