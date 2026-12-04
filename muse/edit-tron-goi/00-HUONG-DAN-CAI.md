# Goi A — Bo edit tron goi + dieu phoi + QC (12 skill)

Cai dat: giai nen, copy tung thu muc vao custom-skills. Moi thu muc la 1 skill doc lap.

bo-cat-short, bo-giai-thich, bo-youtube-dai, video-dieu-phoi, video-ke-hoach, video-mau-template, edit-video-toan-dien, edit-video-dai-youtube, edit-video-sub-va-hieu-ung, video-xuat-ban-qc, video-footage-tu-tim, video-ai-sinh-noi-dung.

Luu y:
- video-xuat-ban-qc nam trong goi nay — bo-short-doc (goi truoc) tu nay co du buoc QC.
- 2 skill edit-video-toan-dien va edit-video-sub-va-hieu-ung KHONG kem file model tach nen rvm_mobilenetv3_fp32.onnx (15MB, chi can khi lam chu 3D tach nen). Khi can: tai ban chinh thuc tai https://github.com/PeterL1n/RobustVideoMatting/releases/download/v1.0.0/rvm_mobilenetv3_fp32.onnx roi dat vao scripts/text3d/ cua skill tuong ung (file nay dung chung cho ca edit-video-cao-cap o goi truoc).
- Duong dan trong SKILL.md dang la duong dan Linux cua may gui; khi cai sang may khac, tu doi lai theo thu muc custom-skills / thu muc lam viec / thu muc xuat video cua may dich.
- Lan chay dau co the can cai them: faster-whisper, onnxruntime, opencv-python<5, ffmpeg, Node 20+.
