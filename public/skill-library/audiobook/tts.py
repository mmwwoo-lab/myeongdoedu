#!/usr/bin/env python3
"""명도재 낭독: 준비된 한국어 UTF-8 대본 -> MP3."""
import argparse, json, pathlib, re, shutil, subprocess, tempfile, sys

RATES = {'논문':1.0,'동화':0.85,'시집':0.8,'소설':0.95,'수필':0.95,'신문':1.05}
def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True)
def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('input', type=pathlib.Path)
    p.add_argument('output', type=pathlib.Path)
    p.add_argument('--genre', choices=RATES, default='수필')
    p.add_argument('--rate', type=float)
    p.add_argument('--allow-online', action='store_true', help='대본을 Google TTS 서비스에 전송하는 데 동의')
    a=p.parse_args()
    if not a.allow_online: p.error('대본의 외부 전송에 동의할 경우 --allow-online 옵션을 추가하세요.')
    if a.output.suffix.lower()!='.mp3': p.error('출력 확장자는 .mp3이어야 합니다.')
    if a.output.exists(): p.error('기존 파일을 덮어쓸 수 없습니다.')
    if not all(shutil.which(x) for x in ('ffmpeg','ffprobe')): p.error('FFmpeg와 FFprobe 설치 필요')
    rate=a.rate if a.rate is not None else RATES[a.genre]
    if not 0.5<=rate<=2: p.error('속도는 0.5~2.0 범위')
    text=a.input.read_text(encoding='utf-8-sig').strip()
    if not text: p.error('대본이 비어 있습니다.')
    from gtts import gTTS
    with tempfile.TemporaryDirectory() as d:
        raw=pathlib.Path(d)/'raw.mp3'
        out=pathlib.Path(d)/'final.mp3'
        gTTS(text=text,lang='ko',timeout=30).save(str(raw))
        base=f'atempo={rate}'
        # 측정된 음량을 기준으로 클리핑 없는 선형 게인 적용.
        measure=run('ffmpeg','-hide_banner','-i',str(raw),'-af',base+',loudnorm=I=-19:TP=-1:LRA=11:print_format=json','-f','null','-')
        info=json.loads(re.findall(r'\{[^{}]+\}',measure.stderr)[-1])
        gain=min(-19-float(info['input_i']), -1.5-float(info['input_tp']))
        if not -60<=gain<=60: raise ValueError('음량 측정이 유효하지 않습니다.')
        run('ffmpeg','-v','error','-i',str(raw),'-af',base+f',volume={gain:.3f}dB','-ar','44100','-ac','1','-b:a','128k',str(out))
        run('ffmpeg','-v','error','-xerror','-i',str(out),'-f','null','-')
        meta=json.loads(run('ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_name,sample_rate,channels,bit_rate','-of','json',str(out)).stdout)
        measured=run('ffmpeg','-hide_banner','-i',str(out),'-af','loudnorm=I=-19:TP=-1:LRA=11:print_format=json','-f','null','-')
        levels=json.loads(re.findall(r'\{[^{}]+\}',measured.stderr)[-1])
        a.output.parent.mkdir(parents=True,exist_ok=True)
        with a.output.open('xb') as f: f.write(out.read_bytes())
        report={'engine':'gTTS (ko)','genre':a.genre,'rate':rate,'file':a.output.name,'metadata':meta,'integrated_lufs':levels['input_i'],'true_peak_dbtp':levels['input_tp'],'decode':'PASS','human_listening':'not performed'}
        print(json.dumps(report,ensure_ascii=False,indent=2))
if __name__=='__main__':
    try: main()
    except Exception as e: sys.exit(f'제작 실패: {e}')
