# Alarm-Buttons und Rahmen

- `.buttons` zeigt die erste Entität mit Label `YellowAlert`, danach die erste mit Label `RedAlert`; Labels werden case-insensitive verglichen und bei mehreren Treffern nur die erste Entität verwendet.
- Alarm-Schalter: quadratisch, `30px` hoch, Icon `35px` breit, `4px` schwarzer Trenner und Name unten rechts; Icon öffnet More-Info, Text schaltet um.
- Inaktivfarbe für Buttons, Elbow und rechten Rahmen: `color2` des Raums; ohne Raumkontext dient `fuchsia` als Fallback.
- YellowAlert aktiv: `#d2bf50`; RedAlert aktiv: `alarm_color` mit Standard `#cc0000`. Icon und Text verwenden dieselbe Zustandsfarbe.
- `.corner`: Elbow mit äußerem Radius `50px`, rechtem Streifen `10px`, unterem Streifen `30px` und innerem Radius `30px`.
- `.side` und Elbow wechseln bei RedAlert `on` zu `alarm_color`, sonst zu `color2` des Raums.
- Editor-Option `alarm_color`: Farbfeld, Standard `#cc0000`.
