#!/bin/sh
# Parcours sur émulateur avec le compte de test (emutest, sans données réelles) : connexion, aventure 1, cartoon.
T=".github/scripts/tap.py"
python3 $T "Identifiant"; sleep 1; adb shell input text emutest
python3 $T "Mot de passe"; sleep 1; adb shell input text emulator-only-1; adb shell input keyevent 66
sleep 12; adb exec-out screencap -p > shot2.png
python3 $T "ISSUE 1"; sleep 4; adb exec-out screencap -p > shot3.png
python3 $T "Cartoon"; sleep 5; python3 $T "PLAY"; sleep 9; adb exec-out screencap -p > shot4.png
