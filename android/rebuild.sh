#!/usr/bin/env bash
set -euo pipefail

BT=/opt/android-sdk/build-tools/35.0.0
AJAR=/opt/android-sdk/platforms/android-35/android.jar
ROOT=/home/antigravity/dot-android
PROJ="$ROOT/app/src/main"
BUILD="$ROOT/build"
OUT_APK=/home/antigravity/dot-store-app.apk
KEYSTORE="$ROOT/dot-release.jks"

# تحديث ملفات المتجر من مجلد dot-store
cp -r /home/antigravity/dot-store/index.html \
  /home/antigravity/dot-store/styles.css \
  /home/antigravity/dot-store/data.js \
  /home/antigravity/dot-store/app.js \
  /home/antigravity/dot-store/assets \
  "$PROJ/assets/www/"

rm -rf "$BUILD"
mkdir -p "$BUILD/gen" "$BUILD/obj" "$BUILD/dex" "$BUILD/compiled_res"

"$BT/aapt2" compile --dir "$PROJ/res" -o "$BUILD/compiled_res/resources.zip"
"$BT/aapt2" link -I "$AJAR" \
  --manifest "$PROJ/AndroidManifest.xml" \
  --java "$BUILD/gen" \
  -A "$PROJ/assets" \
  --auto-add-overlay \
  -o "$BUILD/dot-unsigned.apk" \
  "$BUILD/compiled_res/resources.zip"

javac -source 8 -target 8 -bootclasspath "$AJAR" -d "$BUILD/obj" \
  "$BUILD/gen/eg/dot/store/R.java" \
  "$PROJ/java/eg/dot/store/MainActivity.java"

"$BT/d8" --lib "$AJAR" --min-api 24 --output "$BUILD/dex" $(find "$BUILD/obj" -name '*.class')

cp "$BUILD/dot-unsigned.apk" "$BUILD/dot-with-dex.apk"
python3 -c "import zipfile; z=zipfile.ZipFile('$BUILD/dot-with-dex.apk','a'); z.write('$BUILD/dex/classes.dex','classes.dex', zipfile.ZIP_DEFLATED); z.close()"

"$BT/zipalign" -f -p 4 "$BUILD/dot-with-dex.apk" "$BUILD/dot-aligned.apk"

"$BT/apksigner" sign \
  --ks "$KEYSTORE" \
  --ks-key-alias dotstore \
  --ks-pass pass:dotstore123 \
  --key-pass pass:dotstore123 \
  --v1-signing-enabled true \
  --v2-signing-enabled true \
  --v3-signing-enabled true \
  --out "$OUT_APK" \
  "$BUILD/dot-aligned.apk"

"$BT/apksigner" verify "$OUT_APK"
echo "Done: $OUT_APK"
