# Spielekiste

Kleine Browserspiele als einzelne HTML-Dateien: Kettengrollen, Blechbande, Solitaire, Sudoku und Tatraster.

Der Mehrspielermodus verbindet die Browser direkt miteinander. Zum Verbinden (und auf Wunsch als Ersatzweg) werden die öffentlichen MQTT-Server von HiveMQ und EMQX benutzt, die Daten sind verschlüsselt. Der Schlüssel in den Dateien ist öffentlich, private Räume brauchen ein Passwort.
