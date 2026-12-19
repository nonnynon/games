# รับเสียงตลอดเพลง + ปรับตัวตรวจจับ — 14 ธันวาคม 2026

## กติกา
- นับเสียงตีครั้งแรกที่ตัวตรวจจับพบระหว่างเพลงเริ่มเล่นจริงจนจบ ไม่มี scoring window รอบบีตเป้าหมาย ไม่เลือกครั้งที่ดีที่สุด ไม่เก็บประวัติทุกเสียงตี
- เป้าหมายเดิม 11.454 s: ตีที่ 1 s = -10454 ms; ที่ 29 s = +17546 ms ก่อนหัก correction เดิม
- ก่อนเวลาที่ source เริ่มเล่น / ตั้งแต่ไฟล์จบไม่นับ ค่า correction ใช้กับคะแนนเท่านั้น ไม่เปลี่ยนขอบเขตเพลง
- หนึ่งผลต่อรอบผู้เล่น; เสียงซ้ำไม่เปลี่ยนผล แม้ตีตรงกว่าเดิม ไม่มี timeout หลังเป้าหมาย ไม่พบเสียงสรุปเมื่อเพลงจบเท่านั้น (หรือยกเลิกรอบ)
- เพลงเล่นต่อหลังตีและยืนยันจนจบ เริ่มใหม่/ยกเลิกหรือเริ่มรอบคนถัดไปหยุดเพลงเก่าก่อนเริ่มเพลงใหม่ คะแนนยืนยันเดิมยังอยู่
- จอผู้ชมเห็นคะแนนหลังยืนยันเท่านั้น; localStorage keys และ audience sync เดิม ไม่เปลี่ยน
- ไมค์หลุด: ยกเลิกรับคะแนนที่ยังเปิด ไม่ลบผลล็อกแล้ว; เสียงเพลงไม่ถูกสั่งหยุด การพักเสียงโดย OS/browser ยังเกิดได้

## ตัวตรวจจับที่แก้ตามคำขอเพิ่มเติม
เดิมต้องมีเสียงเงียบติดกับ sample ที่ข้าม threshold ทำให้เสียงค่อย ๆ เพิ่มผ่านช่วงกลางรีเซ็ตตัวนับก่อนถึงเกณฑ์ ฉบับนี้เงียบ 25 ms แล้ว latch สถานะพร้อมไว้จนข้าม threshold; หลัง trigger ต้องเงียบเพื่อพร้อมใหม่ และห่างครั้งก่อนเกิน 120 ms

ปรับ threshold ได้และเห็นตัวเลข พร้อม peak meter ที่เก็บ peak ข้ามบล็อกระหว่างรายงาน และข้อความตรวจพบล่าสุด/ตัวนับเพื่อทดลองเคาะก่อนเริ่มรอบ (ไม่ใช่ประวัติคะแนน) ลองลด threshold หากเสียงเคาะไม่ถึงเกณฑ์ แต่จะเสี่ยงรับเสียงเพลง/คนพูดมากขึ้น

ไม่ใช่ระบบแยกเสียงหม้อจากเพลง อาจตรวจผิด/พลาดเมื่อมีเสียงพื้นหลังต่อเนื่องหรือเกณฑ์ไม่เหมาะ ต้องทดสอบเพลงอย่างเดียวตลอดเพลงและอุปกรณ์จริง ไม่มี raw mic recording/upload และ worklet ส่งออกเสียงเงียบเสมอ

## Mac: ใช้ patch กับ server เดิมที่ http://127.0.0.1:8001
1. Export CSV สำรอง ยืนยันผลที่ต้องการ แล้วหยุดรอบ/ปิดแท็บเกมและจอผู้ชม
2. แตก patch ZIP ในโฟลเดอร์แยก สำรองไฟล์เดิม app.mjs, index.html, onset-worklet.js, style.css ในโฟลเดอร์เกมที่ server เดิมกำลังให้บริการ
3. คัดลอก **ทั้ง 4 ไฟล์** จาก whitney-drum-challenge ใน patch ไปแทนไฟล์ชื่อเดียวกันในโฟลเดอร์เกมเดิม อย่าแทน root index.html ของ Game Hub และอย่าย้ายทั้งโฟลเดอร์ทับแบบลบไฟล์อื่น
4. คง Terminal/server workflow เดิมและ URL **http://127.0.0.1:8001** รวม path เดิม หาก server ยังทำงานอยู่ไม่ต้องเริ่มอีกตัว; ถ้าหยุดไว้ให้รันคำสั่งเดิมจากโฟลเดอร์เดิม ห้ามเปลี่ยนเป็น localhost หรือ port 8080 เพราะจะเป็นคนละ origin และคะแนนดูเหมือนหาย
5. ใช้ browser/profile เดิม ไม่ล้าง site data เปิด URL เดิมแล้ว Cmd+Shift+R เลือกเพลง เชื่อมต่อไมค์ใหม่ เปิดจอผู้ชมใหม่ ให้ worklet ใหม่โหลดจากแท็บใหม่
6. ตรวจว่าไม่มีช่องช่วงรับเสียง มี threshold/peak/ข้อความตรวจพบ ลองเคาะก่อนรอบต้องเห็น feedback แต่ไม่มีคะแนน จากนั้นลองตีเร็วที่ 1 s เพลงต้องเล่นต่อและตีซ้ำไม่เปลี่ยนผล

Complete ZIP สำหรับสำเนาครบชุด; patch ZIP สำหรับไฟล์ runtime เปลี่ยนทั้ง 4 ไฟล์ข้างต้น ไม่เปลี่ยน serve.mjs/server workflow ไม่ติดตั้ง ไม่ deploy/push ไม่มีเพลงแนบ

## Verification
37/37 Node tests passed; syntax checks app.mjs/onset-worklet.js passed. See TEST-REPORT.md and test-output.txt. Browser navigation to temporary localhost preview blocked by policy; temporary server stopped. Application lifecycle uses mocked DOM/Web Audio, while detector tests execute actual worklet source on deterministic samples. No real microphone/speaker/HDMI or browser rendering claim.

Stage privacy: removed yellow target marker and target timestamp from both moderator and audience stages, including obsolete render writes and marker CSS. Target stays editable in moderator-only setup. File info no longer repeats target time. Elapsed/progress and signed result reveal remain. Regression test passed; this hides visual clues, not developer-tool access to client-side scoring data.
