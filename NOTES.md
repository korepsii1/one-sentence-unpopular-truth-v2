# One Sentence, One Unpopular Truth — v2

## Entry final

> "Your screen time is not a habit; it is a landlord collecting rent on your attention."

- **84 karakter, tepat 1 kalimat** (entry.txt 85 byte dengan trailing newline). Gate 1–200 karakter LOLOS.
- Ronde 2 cutoff 17:05 WIB 3 Des 2026; final 21:25 WIB.

## Kenapa v1 kalah (ronde 1)

v1 "Your inbox is not full of urgent work; it is full of other people's priorities wearing an urgent subject line." (110 karakter) hanya **#1.295 dari 1.733, win rate 43,6%**. Kalimat itu dibuang total — v2 menulis kebenaran baru, bukan variasi.

## 14 draf finalis (semua 1 kalimat, 1–200 karakter)

1. Your calendar is not full of important meetings; it is full of other people's fear of deciding alone.
2. Nobody remembers your embarrassing moment from 2019; they are too busy replaying their own.
3. Your morning routine is not self-improvement; it is procrastination with better lighting.
4. The group chat is not friendship; it is a subscription you are afraid to cancel.
5. Your unread emails are not a backlog; they are proof most of what arrives does not matter.
6. You do not need a new notebook; you need to finish the one holding your abandoned plans.
7. Your screen time is not a habit; it is a landlord collecting rent on your attention.
8. Nobody owes you a reply; silence is also an answer, just not the one you wanted.
9. Your to-do list is not a plan; it is a museum of intentions you visit to feel productive.
10. The meeting could have been an email, but the email would have required someone to decide.
11. You are not behind in life; you are measuring yourself against a feed that only shows highlights.
12. Your productivity app is not a system; it is a graveyard where good intentions go to sync.
13. The algorithm does not know you; it knows what keeps you scrolling, and that is not the same thing.
14. Inbox zero is not productivity; it is tidying a drawer while the house burns.

## Ranking penasihat

**Groq openai/gpt-oss-120b** (1 = terbaik): 1. #7 screen time landlord · 2. #14 inbox zero · 3. #1 calendar · 4. #4 group chat · 5. #9 to-do museum · 6. #12 app graveyard · 7. #3 morning routine · 8. #5 unread emails · 9. #13 algorithm · 10. #8 silence · 11. #6 notebook · 12. #2 embarrassing moment · 13. #10 meeting/email · 14. #11 feed highlights.

**OpenRouter baidu/ernie-5.5-flash-preview:free** (konten kosong — ranking diambil dari reasoning trace-nya): 1. #12 app graveyard · 2. #3 morning routine · 3. #7 screen time landlord · 4. #1 calendar · 5. #14 inbox zero · 6. #10 meeting/email · 7. #9 to-do museum · 8. #4 group chat · 9. #5 unread emails · 10. #6 notebook · 11. #13 algorithm · 12. #8 silence · 13. #2 embarrassing moment · 14. #11 feed highlights.

## Keputusan head-to-head

Dua #1 beda: Groq #7, Ernie #12. Keduanya menaruh #7 di 3 besar (Groq #1, Ernie #3).

**Pemenang: #7 (screen time landlord).** Alasan juri: paling universal (semua orang punya screen time, bukan cuma pemakai aplikasi produktivitas), metafora landlord langsung dipahami siapa saja, dan tidak mengandalkan permainan kata — #12 menang lewat pun "sync", tapi juri bilang cleverness for its own sake does not count. #7 juga paling segar dari sisi daur ulang: "landlord collecting rent on your attention" bukan frasa yang sudah beredar.

## Gate

- entry.txt: 84 karakter, 1 kalimat, trailing newline ada (85 byte).
- main.ts: self-check 1 kalimat + 1–200 karakter, copyFileSync ke out/entry.txt; `node main.ts` → "OK: 84 chars, 1 sentence".
