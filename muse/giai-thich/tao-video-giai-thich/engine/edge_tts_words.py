# Giọng đọc Edge TTS + mốc từng từ. Đọc JSON {"text","voice","rate","pitch","out"} từ stdin, in JSON danh sách từ ra stdout.
import asyncio, json, os, sys
import edge_tts

async def main():
    a = json.loads(sys.stdin.buffer.read().decode('utf-8'))
    c = edge_tts.Communicate(a['text'], a['voice'], rate=a.get('rate', '+0%'), pitch=a.get('pitch', '+0Hz'), boundary='WordBoundary')
    audio = bytearray(); cues = []
    async for ch in c.stream():
        if ch['type'] == 'audio': audio += ch['data']
        elif ch['type'] == 'WordBoundary': cues.append({'text': ch['text'], 'start': ch['offset'] / 1e7, 'end': (ch['offset'] + ch['duration']) / 1e7})
    if not audio: raise SystemExit('Edge TTS trả về âm thanh rỗng')
    out = os.path.abspath(a['out'])
    if os.name == 'nt' and not out.startswith('\\\\?\\'): out = '\\\\?\\' + out  # Windows: cho phép đường dẫn dài hơn 260 ký tự
    with open(out, 'wb') as f: f.write(audio)
    sys.stdout.buffer.write(json.dumps(cues, ensure_ascii=False).encode('utf-8'))

asyncio.run(main())
