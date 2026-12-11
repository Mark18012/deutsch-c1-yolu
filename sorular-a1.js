// ===== A1 SORULARI =====
// 5 konu, her konuya 10 soru

SORULAR.push(

    // ---------- sein & haben ----------
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Ich ___ Melike.", secenekler: ["bin", "bist", "ist", "habe"], dogru: 0, aciklama: "ich ile sein → bin." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Du ___ sehr nett.", secenekler: ["bist", "bin", "seid", "hast"], dogru: 0, aciklama: "du ile sein → bist." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Wir ___ zusammen in Izmir.", secenekler: ["sind", "seid", "ist", "haben"], dogru: 0, aciklama: "wir ile sein → sind." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Ihr ___ heute müde.", secenekler: ["seid", "sind", "bist", "habt"], dogru: 0, aciklama: "ihr ile sein → seid." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "___ du heute Zeit?", secenekler: ["Hast", "Habe", "Hat", "Bist"], dogru: 0, aciklama: "du ile haben → hast. Soru olduğu için fiil başta." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Er ___ eine Schwester.", secenekler: ["hat", "habt", "hast", "ist"], dogru: 0, aciklama: "er ile haben → hat." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Ich ___ Hunger. (Açım.)", secenekler: ["habe", "bin", "hat", "ist"], dogru: 0, aciklama: "Açlık, susuzluk, korku haben ile söylenir: Ich habe Hunger." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "Ich ___ 19 Jahre alt.", secenekler: ["bin", "habe", "ist", "hat"], dogru: 0, aciklama: "Yaş sein ile söylenir: Ich bin 19 Jahre alt." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "\"Siz\" (resmî, saygılı) Almancada hangisi?", secenekler: ["Sie", "sie", "ihr", "du"], dogru: 0, aciklama: "Resmî siz: Sie, her zaman büyük harfle." },
    { seviye: "A1", konu: "a1-sein-haben", konuAdi: "sein & haben + kişi zamirleri", soru: "\"sie sind\" ne demek?", secenekler: ["onlar", "o (kadın)", "biz", "sen"], dogru: 0, aciklama: "Küçük harf sie + sind = onlar. sie ist = o (kadın), Sie sind = siz (resmî)." },

    // ---------- Präsens ----------
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Ich ___ in St. Gallen. (wohnen)", secenekler: ["wohne", "wohnst", "wohnt", "wohnen"], dogru: 0, aciklama: "ich → kök + e: wohne." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Du ___ gern Valorant. (spielen)", secenekler: ["spielst", "spiele", "spielt", "spielen"], dogru: 0, aciklama: "du → kök + st: spielst." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Sie (o, kadın) ___ ihre Hausaufgaben. (machen)", secenekler: ["macht", "machen", "machst", "mache"], dogru: 0, aciklama: "er/sie/es → kök + t: macht." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Wir ___ zusammen Deutsch. (lernen)", secenekler: ["lernen", "lernt", "lernst", "lerne"], dogru: 0, aciklama: "wir her zaman mastarla aynı: lernen." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Du ___ viel. (arbeiten)", secenekler: ["arbeitest", "arbeitst", "arbeitet", "arbeiten"], dogru: 0, aciklama: "Kök -t ile bitiyor, araya e girer: du arbeitest." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Ihr ___ zu viel. (arbeiten)", secenekler: ["arbeitet", "arbeitt", "arbeiten", "arbeitest"], dogru: 0, aciklama: "ihr → kök + t, kök -t ile bittiği için araya e: arbeitet." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Wie ___ du? (heißen)", secenekler: ["heißt", "heißst", "heißest", "heißen"], dogru: 0, aciklama: "Kök ß ile bitiyor, du ile sadece -t eklenir: heißt." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "Er ___ den Schlüssel nicht. (finden)", secenekler: ["findet", "findt", "finden", "findest"], dogru: 0, aciklama: "Kök -d ile bitiyor, araya e girer: er findet." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "\"Öğreniyorum\" Almancada nasıl söylenir?", secenekler: ["Ich lerne.", "Ich bin lernen.", "Ich lernen.", "Ich lernst."], dogru: 0, aciklama: "Almancada \"I am learning\" gibi bir yapı yok. Sadece fiili çek: Ich lerne." },
    { seviye: "A1", konu: "a1-praesens", konuAdi: "Präsens (düzenli fiiller)", soru: "\"Morgen besuche ich dich.\" ne demek?", secenekler: ["Yarın seni ziyaret edeceğim.", "Dün seni ziyaret ettim.", "Seni her gün ziyaret ederim.", "Seni ziyaret etmek istiyorum."], dogru: 0, aciklama: "Präsens + morgen = yakın gelecek." },

    // ---------- Artikel ----------
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "___ Tisch", secenekler: ["der", "die", "das"], dogru: 0, sabitSira: true, aciklama: "der Tisch = masa." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "___ Zeitung", secenekler: ["der", "die", "das"], dogru: 1, sabitSira: true, aciklama: "-ung ile bitenler hep die: die Zeitung = gazete." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "___ Mädchen", secenekler: ["der", "die", "das"], dogru: 2, sabitSira: true, aciklama: "-chen ile bitenler hep das: das Mädchen = kız çocuğu." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "___ Montag", secenekler: ["der", "die", "das"], dogru: 0, sabitSira: true, aciklama: "Günler, aylar, mevsimler hep der: der Montag = pazartesi." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "___ Freiheit", secenekler: ["der", "die", "das"], dogru: 1, sabitSira: true, aciklama: "-heit ile bitenler hep die: die Freiheit = özgürlük." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "Çoğul: ___ Bücher", secenekler: ["der", "die", "das"], dogru: 1, sabitSira: true, aciklama: "Çoğulda artikel her zaman die: die Bücher." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "Ich habe ___ Buch.", secenekler: ["ein", "eine", "der", "die"], dogru: 0, aciklama: "das Buch → belirsizi ein: ein Buch." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "Das ist ___ Tür.", secenekler: ["eine", "ein", "der", "das"], dogru: 0, aciklama: "die Tür → belirsizi eine: eine Tür." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "Das ist ___ Tisch.", secenekler: ["ein", "eine", "die", "das"], dogru: 0, aciklama: "der Tisch → belirsizi ein: ein Tisch." },
    { seviye: "A1", konu: "a1-artikel", konuAdi: "Artikel (der, die, das, ein, eine)", soru: "\"die Information\" neden die?", secenekler: ["-ion ile bittiği için", "Bilgi dişil bir şey olduğu için", "Çoğul olduğu için", "Bütün isimler die olduğu için"], dogru: 0, aciklama: "-ion, -ung, -heit, -keit, -schaft ile biten isimler hep die." },

    // ---------- Satzbau ----------
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru?", secenekler: ["Heute lerne ich Deutsch.", "Heute ich lerne Deutsch.", "Heute ich Deutsch lerne.", "Lerne heute ich Deutsch."], dogru: 0, aciklama: "Fiil 2. sırada, özne fiilin arkasına geçer." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru?", secenekler: ["Am Wochenende spiele ich Valorant.", "Am Wochenende ich spiele Valorant.", "Ich am Wochenende spiele Valorant.", "Am spiele Wochenende ich Valorant."], dogru: 0, aciklama: "\"Am Wochenende\" tek parça sayılır, fiil hemen arkasından gelir." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru?", secenekler: ["Ich möchte Deutsch lernen.", "Ich möchte lernen Deutsch.", "Ich Deutsch möchte lernen.", "Ich lernen möchte Deutsch."], dogru: 0, aciklama: "Çekimli fiil (möchte) 2. sırada, ikinci fiil (lernen) en sonda." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Normal bir cümlede çekimli fiil kaçıncı sıradadır?", secenekler: ["2.", "1.", "En sonda", "3."], dogru: 0, aciklama: "Almancanın altın kuralı: çekimli fiil hep 2. sırada." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru?", secenekler: ["Meine Freundin wohnt in Izmir.", "Meine Freundin in Izmir wohnt.", "In Izmir meine Freundin wohnt.", "Meine wohnt Freundin in Izmir."], dogru: 0, aciklama: "\"Meine Freundin\" tek parça, fiil (wohnt) 2. sırada." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Morgen ___", secenekler: ["besuche ich dich.", "ich besuche dich.", "ich dich besuche.", "dich ich besuche."], dogru: 0, aciklama: "Cümle Morgen ile başlıyor, fiil hemen arkasından gelir: Morgen besuche ich dich." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru sırada? (önce zaman, sonra yer)", secenekler: ["Ich lerne heute zu Hause.", "Ich heute lerne zu Hause.", "Zu Hause heute ich lerne.", "Ich lerne zu Hause heute."], dogru: 0, aciklama: "Fiil 2. sırada, önce zaman (heute), sonra yer (zu Hause)." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Hangi cümle doğru?", secenekler: ["Wir können zusammen kochen.", "Wir können kochen zusammen.", "Wir zusammen können kochen.", "Wir kochen können zusammen."], dogru: 0, aciklama: "können 2. sırada, kochen en sonda." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "\"Am Wochenende\" cümlede kaç sıra sayılır?", secenekler: ["1 sıra", "2 sıra", "3 sıra", "Hiç sayılmaz"], dogru: 0, aciklama: "Sıra kelimeyle değil parçayla sayılır. Am Wochenende tek parça." },
    { seviye: "A1", konu: "a1-satzbau", konuAdi: "Satzbau (fiil 2. sırada)", soru: "Cümlede iki fiil varsa, çekimsiz fiil nereye gider?", secenekler: ["Cümlenin en sonuna", "1. sıraya", "2. sıraya", "Öznenin hemen arkasına"], dogru: 0, aciklama: "Çekimli fiil 2. sırada, diğeri en sonda: iki fiil cümleyi çerçeve gibi sarar." },

    // ---------- Fragen ----------
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "Hangi soru doğru?", secenekler: ["Wo wohnst du?", "Wo du wohnst?", "Wohnst wo du?", "Du wo wohnst?"], dogru: 0, aciklama: "Soru kelimesi 1., fiil 2., özne 3. sırada." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ kommst du? – Aus der Türkei.", secenekler: ["Woher", "Wo", "Wohin", "Wann"], dogru: 0, aciklama: "Woher = nereden." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ gehst du? – Ins Kino.", secenekler: ["Wohin", "Wo", "Woher", "Wer"], dogru: 0, aciklama: "Wohin = nereye (bir yere doğru hareket)." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ bist du? – Zu Hause.", secenekler: ["Wo", "Wohin", "Woher", "Was"], dogru: 0, aciklama: "Wo = nerede (bir yerde durmak)." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ heißt du? – Ich heiße Mark.", secenekler: ["Wie", "Was", "Wer", "Wo"], dogru: 0, aciklama: "İsim sorarken Wie heißt du? denir (Türkçedeki \"Adın ne?\" gibi Was değil)." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ ist das? – Das ist Melike.", secenekler: ["Wer", "Was", "Wie", "Wo"], dogru: 0, aciklama: "Kişi sorarken Wer = kim." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "Hangisi doğru bir evet/hayır sorusu?", secenekler: ["Lernst du Deutsch?", "Du lernst Deutsch?", "Deutsch du lernst?", "Lernen du Deutsch?"], dogru: 0, aciklama: "Evet/hayır sorularında çekimli fiil en başta." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "Kommst du nicht? – ___, ich komme!", secenekler: ["Doch", "Ja", "Nein", "Nicht"], dogru: 0, aciklama: "Olumsuz soruya olumlu cevap: doch." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ lernst du Deutsch? – Weil ich in der Schweiz leben möchte.", secenekler: ["Warum", "Wann", "Wie viel", "Woher"], dogru: 0, aciklama: "Sebep sorarken Warum = neden." },
    { seviye: "A1", konu: "a1-fragen", konuAdi: "Fragen (W-Fragen, Ja/Nein)", soru: "___ kostet das? – Fünf Franken.", secenekler: ["Wie viel", "Wie alt", "Wann", "Wer"], dogru: 0, aciklama: "Fiyat sorarken Wie viel = ne kadar." }

);