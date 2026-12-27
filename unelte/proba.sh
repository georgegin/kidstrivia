# Rulează pe telefonul virtual din GitHub Actions
adb install KidsTrivia.apk
adb shell cmd connectivity airplane-mode enable; adb shell svc wifi disable; adb shell svc data disable
adb shell settings put secure immersive_mode_confirmations confirmed
adb logcat -c
adb shell am start -W -n ro.kidstrivia.app/.Joc
sleep 25; adb exec-out screencap -p > proba1.png
adb exec-out screencap -p > /dev/null
S=$(adb shell wm size | grep -o '[0-9]*x[0-9]*' | tail -1); W=${S%x*}; H=${S#*x}
adb shell input tap $((W/4)) $((H*68/100)); sleep 6; adb exec-out screencap -p > proba2.png
adb shell input keyevent 4; sleep 3; adb shell input swipe $((W/2)) $((H*80/100)) $((W/2)) $((H*30/100)) 300; sleep 3; adb exec-out screencap -p > proba3.png
adb shell pidof ro.kidstrivia.app > proba.txt; adb logcat -d | grep -E 'AndroidRuntime|chromium.*(ERROR|Uncaught)|ro.kidstrivia' | tail -40 >> proba.txt; true

# Cu internet: aplicația trebuie să treacă singură pe versiunea de pe site (se vede jos, în meniu)
adb shell cmd connectivity airplane-mode disable; adb shell svc wifi enable; adb shell svc data enable; sleep 25
adb shell am force-stop ro.kidstrivia.app; adb shell am start -W -n ro.kidstrivia.app/.Joc; sleep 5
for i in 1 2 3 4 5 6 7 8; do adb shell input swipe $((W/2)) $((H*80/100)) $((W/2)) $((H*20/100)) 200; done; sleep 1; adb exec-out screencap -p > proba4.png
sleep 40; for i in 1 2 3 4 5 6 7 8; do adb shell input swipe $((W/2)) $((H*80/100)) $((W/2)) $((H*20/100)) 200; done; sleep 2; adb exec-out screencap -p > proba5.png
adb shell run-as ro.kidstrivia.app ls files/site 2>&1 | head >> proba.txt; true
