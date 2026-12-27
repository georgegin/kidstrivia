# Rulează pe telefonul virtual din GitHub Actions
adb install KidsTrivia.apk
adb shell cmd connectivity airplane-mode enable; adb shell svc wifi disable; adb shell svc data disable
adb logcat -c
adb shell am start -W -n ro.kidstrivia.app/.Joc
sleep 25; adb exec-out screencap -p > proba1.png
S=$(adb shell wm size | grep -o '[0-9]*x[0-9]*' | tail -1); W=${S%x*}; H=${S#*x}
adb shell input tap $((W/4)) $((H*68/100)); sleep 6; adb exec-out screencap -p > proba2.png
adb shell input keyevent 4; sleep 3; adb exec-out screencap -p > proba3.png
adb shell pidof ro.kidstrivia.app > proba.txt; adb logcat -d | grep -E 'AndroidRuntime|chromium.*(ERROR|Uncaught)|ro.kidstrivia' | tail -40 >> proba.txt; true
