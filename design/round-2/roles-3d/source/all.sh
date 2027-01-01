cd "$(dirname "$0")"; mkdir -p out fr fc final
for s in parent caretaker vet shop; do env/bin/python scenes.py $s still; env/bin/python scenes.py $s blend; done
for s in parent caretaker vet shop; do env/bin/python scenes.py $s loop; done
echo ALLDONE
