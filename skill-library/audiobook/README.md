# 명도재 AI 오디오북 제작 전문 스킬 V1.0 — 실행 부록
- 원본 SKILL.md는 그대로 보존한다.
- 한국어 음성 제작: gTTS 2.5.4 및 FFmpeg. Python 3와 FFmpeg/FFprobe가 PATH에 있어야 한다.
- python -m pip install gTTS==2.5.4
- python tts.py sample.txt 낭독.mp3 --genre 수필 --allow-online
- 장르: 논문, 동화, 시집, 소설, 수필, 신문. --rate 0.5~2.0으로 덮어쓸 수 있다.
- UTF-8 TXT 대본을 입력한다. 번역·OCR·각주는 AI 스킬로 선행한다. gTTS는 온라인 서비스라 원문이 외부 전송되며 연결 실패 가능성이 있다. 다중 음색은 구현하지 않는다.
- 시험 음원은 sample.mp3, 검수 결과는 verification.json. 청취 평가는 아직 하지 않았다.
