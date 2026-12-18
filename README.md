# Face Namer: build your APK

1. Create a new empty repository on github.com.
2. Upload everything in this folder (keep the .github folder).
3. Open the Actions tab and wait for "Build APK" to finish (about 6 to 10 minutes).
   If it doesn't start, click "Build APK" then "Run workflow".
4. Download "face-namer-apk" under Artifacts, unzip it, send app-debug.apk to your phone and install it.
5. On first launch, allow camera access.

Quick test on a computer with Node installed:
    npm install
    npm run try
Then open the address it prints (localhost allows the camera).

Everything stays on the device: names and face data are saved only in the app's local storage.
