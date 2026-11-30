# Free Speech in Japanese: does Alana's method fit Japanese?

**Short answer: yes.** The method Alana Shuster teaches is Zev bar-Lev's *Sheltered Initiation Language Learning* (SILL). Bar-Lev wrote SILL mini-courses for about thirty languages, Japanese among them. He published "Beyond Proficiency in a Japanese Mini-Course" (Proceedings of the Ninth Lake Erie Teachers of Japanese Conference, University of Michigan, 1997), and his SILL website offered sample lessons in Hebrew, Italian and Japanese.

## What carries over unchanged

| SILL principle | In the Japanese app |
|---|---|
| Speak from minute one; reading follows | Every lesson is spoken first. Kana appear inside words you already say. |
| About 5 words a lesson, one sample sentence | 16 lessons, 74 words, one sample each |
| One grammar idea at a time | The small marker words arrive one per lesson: wa, ga, o, ni, mo, ka |
| One basic verb form for every person | Japanese verbs never change for I, you, he or she, which suits this even better than Hebrew. The app uses the plain (dictionary) form. |
| No lists in a row | Numbers come a few at a time (1, 3, 5, 10). Times and days are mixed in with other words. |
| Memory hooks ("associations"), optional | Every word and every hiragana has an original sound-alike hook |
| Four steps: word-play, word-quiz, pattern-drill, free speech | Same engine as the Hebrew app |

## What had to change

| Japanese difference | Design response | Evidence |
|---|---|---|
| **Pitch accent** is part of each word and can change the meaning (hashi: bridge or chopsticks). Most courses skip it. | The high part of every word is shown in colour in the romaji (Kanjium accent data), and you copy a native voice in step 1. | Shport: American learners did not acquire pitch from input alone. Yoshida and Fukada: repeat-after-the-model practice gave large gains (d = 1.93), while classroom teaching alone did not. Ochiai: listening practice with a visual accent line. |
| **Three scripts** | Hiragana first, with picture hooks; katakana words shown as written; kanji shown small, taught later | Quackenbush and Ohso's *Hiragana in 48 Minutes* and later studies of kana mnemonics; a Trinity College Dublin thesis found that leaning on romaji can hurt recognition of the real script |
| **Polite and plain speech** | Unit A uses desu and kudasai (polite). Stories use plain verbs, natural among friends. Polite -masu verbs come in a later unit. | A practical choice: only the plain verb forms have clean native recordings |
| Long and short sounds (koohii, gakkou) | Doubled letters explained in the Guide; Blind Pilot game trains near-identical words | |

## Memory research applied (same as the Hebrew app)
- Practice testing and spaced review (Dunlosky et al., 2013): word-quiz plus FSRS reviews
- Successive relearning: missed words come back in the same session
- The production effect: everything is said aloud
- Sleep: an optional five-word review before bed

## Native audio: source and checks
- **Source:** Lingua Libre (Wikimedia), volunteer recordings under open licences
  - 114 clips are by Fukujinzuke (CC BY 4.0).
  - 6 clips are by 葵心, a self-described native speaker.
  - Nothing is synthesised; only loudness and silence at the ends were changed.
- **Pitch test:** 15 recordings of word pairs that differ only in pitch, for example 箸 (chopsticks) and 橋 (bridge). All 15 rose or fell exactly as the Tokyo-standard dictionary predicts, across three speakers.
- **Word test:** every clip was transcribed by Whisper speech models.
  - Three clips by the second speaker (店, 先生, パン) were misheard every time, so they were replaced with the main speaker's せんせい, 本屋 and ケーキ.
  - Too-aggressive silence trimming was clipping some soft openings, so it was made gentler.
  - After those fixes, every clip was recognised as its word or kana by at least one model. The exceptions are the number words, which come back as digits, and 円 (en), which sounds like the letter M.
  - こんばんは was the closest call: its k is soft, and one model heard it as 本番は.

## Second research pass (revision 3)
| Finding | Added to the app |
|---|---|
| Shadowing, speaking along with a native voice, improved learners' Japanese rhythm and melody (Onsei Kenkyu 2015; Sonu 2018). One semester-long study found no significant fluency gain, so the evidence is for rhythm and melody, not speed. | A Shadowing card on the Words tab |
| Held sounds and small pauses (っ) are hard for English speakers to hear, the pauses most of all. Web-based training with real words helps (Motohashi-Saigo and Hardison). | The Length ears drill: obasan/obaasan, biru/biiru, oto/otto and more |
| Japanese listeners answer constantly while others talk (aizuchi). Learners carry over their own habits unless it is taught (Maynard; Hatasa). | Unit F, Keep the talk going: ee, un, sou, hontou, sugoi |
| Breaking kanji into meaningful parts helped learners remember them (Flaherty and Noguchi). Too much extra visual detail can interfere (Hou and Jiang 2022). | First kanji: 20 picture kanji tied to known words, plus bar-Lev's semantic keys inside bigger kanji |
| The general counter -tsu covers most things up to ten. | Unit E, Counting things |
| JLPT N5 is about 800 words and 100 kanji, roughly 325 to 600 study hours for learners with no kanji background. | A roadmap card in the Guide |
| Tome, hane and harai stroke endings: Japan's Agency for Cultural Affairs told teachers not to be strict about them. Print fonts hide some handwritten breaks (き, さ). | A Writing by hand card in the Kana tab |

## Not yet built (honest gaps)
The negative (-masen) and past (-mashita) endings, adjectives that change form, more than 20 kanji, typing Japanese on a keyboard, and graded reading. Revision 2 added the polite verbs, katakana and stroke order.

## Sources
- [bar-Lev's SILL page](https://languagebazaar.sdsu.edu/SILL_Language_Lessons/) and [bibliography](https://languagebazaar.sdsu.edu/Bibliog.html)
- [Yoshida and Fukada, accent repetition study](https://journals.ku.edu/iallt/article/download/8533/8042)
- [Shport, pitch accent acquisition by American learners](https://www.dijtokyo.org/wp-content/uploads/2016/09/165-187_ACQUISITION-OF-JAPANESE-PITCH-ACCENT-BY-AMERICAN-LEARNERS_43-Heinrich_Sugita-11.pdf)
- [Ochiai, JALT Journal](https://jalt-publications.org/sites/default/files/pdf-article/jj46.2-art2.pdf)
- [TCD thesis on romaji and vocabulary](https://www.tara.tcd.ie/bitstreams/590a0eca-8705-4310-a577-2d21eebf6ca1/download)
- [Study of hiragana mnemonics](https://cir.nii.ac.jp/crid/1390009224882398592)
- [Kanjium accent data](https://github.com/mifunetoshiro/kanjium)
- [Lingua Libre](https://lingualibre.org)
