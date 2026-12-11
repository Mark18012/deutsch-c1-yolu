// ===== A1 KELİMELERİ =====
// Paket 1: Familie & Menschen, Essen & Trinken

ALANLAR.unshift(
    { id: "familie", ad: "Familie & Menschen", aciklama: "Aile, arkadaşlar, insanlar (A1)" },
    { id: "essen", ad: "Essen & Trinken", aciklama: "Yiyecek, içecek, öğünler (A1)" }
);

KELIMELER.push(

    // ---------- Familie & Menschen: isimler ----------
    { seviye: "A1", tur: "isim", artikel: "die", de: "Familie", tr: "aile", ornek: "Meine Familie wohnt in Izmir.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Mutter", tr: "anne", ornek: "Meine Mutter kocht sehr gut.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Vater", tr: "baba", ornek: "Mein Vater arbeitet viel.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Eltern", tr: "ebeveynler (anne-baba)", ornek: "Meine Eltern sind nett.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Bruder", tr: "erkek kardeş", ornek: "Ich habe einen Bruder.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Schwester", tr: "kız kardeş", ornek: "Meine Schwester ist zehn Jahre alt.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Sohn", tr: "oğul", ornek: "Ihr Sohn spielt Fußball.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Tochter", tr: "kız evlat", ornek: "Seine Tochter lernt Englisch.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Kind", tr: "çocuk", ornek: "Das Kind spielt im Park.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Baby", tr: "bebek", ornek: "Das Baby schläft.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Großmutter", tr: "büyükanne", ornek: "Meine Großmutter wohnt bei uns.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Großvater", tr: "büyükbaba", ornek: "Mein Großvater ist 80 Jahre alt.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Freund", tr: "erkek arkadaş, sevgili (erkek)", ornek: "Das ist mein Freund Mark.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Freundin", tr: "kız arkadaş, sevgili (kadın)", ornek: "Meine Freundin heißt Melike.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Mann", tr: "adam, koca", ornek: "Der Mann trinkt Kaffee.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Frau", tr: "kadın, eş", ornek: "Die Frau liest ein Buch.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Name", tr: "isim, ad", ornek: "Mein Name ist Melike.", alan: "familie" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Alter", tr: "yaş", ornek: "Wie ist dein Alter?", alan: "familie" },

    // ---------- Familie & Menschen: fiiller ----------
    { seviye: "A1", tur: "fiil", de: "heißen", tr: "adı ... olmak", ornek: "Ich heiße Melike.", alan: "familie" },
    { seviye: "A1", tur: "fiil", de: "wohnen", tr: "oturmak, yaşamak (bir yerde)", ornek: "Ich wohne in St. Gallen.", alan: "familie" },
    { seviye: "A1", tur: "fiil", de: "kommen", tr: "gelmek", ornek: "Ich komme aus der Türkei.", alan: "familie" },
    { seviye: "A1", tur: "fiil", de: "lieben", tr: "sevmek (aşkla)", ornek: "Ich liebe dich.", alan: "familie" },
    { seviye: "A1", tur: "fiil", de: "kennen", tr: "tanımak", ornek: "Kennst du meine Schwester?", alan: "familie" },
    { seviye: "A1", tur: "fiil", de: "besuchen", tr: "ziyaret etmek", ornek: "Im Januar besuche ich dich.", alan: "familie" },

    // ---------- Familie & Menschen: sıfatlar ----------
    { seviye: "A1", tur: "sifat", de: "verheiratet", tr: "evli", ornek: "Meine Eltern sind verheiratet.", alan: "familie" },
    { seviye: "A1", tur: "sifat", de: "ledig", tr: "bekâr", ornek: "Er ist noch ledig.", alan: "familie" },
    { seviye: "A1", tur: "sifat", de: "jung", tr: "genç", ornek: "Sie ist noch sehr jung.", alan: "familie" },
    { seviye: "A1", tur: "sifat", de: "alt", tr: "yaşlı, eski", ornek: "Wie alt bist du?", alan: "familie" },
    { seviye: "A1", tur: "sifat", de: "nett", tr: "kibar, hoş, tatlı", ornek: "Deine Familie ist sehr nett.", alan: "familie" },

    // ---------- Essen & Trinken: isimler ----------
    { seviye: "A1", tur: "isim", artikel: "das", de: "Brot", tr: "ekmek", ornek: "Ich kaufe ein Brot.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Brötchen", tr: "küçük ekmek, poğaça benzeri", ornek: "Zum Frühstück esse ich ein Brötchen.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Milch", tr: "süt", ornek: "Ich trinke Kaffee mit Milch.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Wasser", tr: "su", ornek: "Ein Glas Wasser, bitte.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Kaffee", tr: "kahve", ornek: "Morgens trinke ich Kaffee.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Tee", tr: "çay", ornek: "In der Türkei trinkt man viel Tee.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Saft", tr: "meyve suyu", ornek: "Der Saft ist sehr süß.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Ei", tr: "yumurta", ornek: "Ich esse jeden Morgen ein Ei.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Käse", tr: "peynir", ornek: "Der Käse aus der Schweiz ist lecker.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Fleisch", tr: "et", ornek: "Ich esse nicht viel Fleisch.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Fisch", tr: "balık", ornek: "In Izmir gibt es guten Fisch.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Gemüse", tr: "sebze", ornek: "Gemüse ist gesund.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Obst", tr: "meyve", ornek: "Ich kaufe Obst auf dem Markt.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Apfel", tr: "elma", ornek: "Der Apfel ist rot.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "die", de: "Kartoffel", tr: "patates", ornek: "Wir kochen heute Kartoffeln.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Reis", tr: "pirinç, pilav", ornek: "Ich esse gern Reis.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Frühstück", tr: "kahvaltı", ornek: "Das Frühstück ist um acht Uhr.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Mittagessen", tr: "öğle yemeği", ornek: "Was gibt es zum Mittagessen?", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "das", de: "Abendessen", tr: "akşam yemeği", ornek: "Wir kochen zusammen das Abendessen.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Hunger", tr: "açlık", ornek: "Ich habe Hunger.", alan: "essen" },
    { seviye: "A1", tur: "isim", artikel: "der", de: "Durst", tr: "susuzluk", ornek: "Hast du Durst?", alan: "essen" },

    // ---------- Essen & Trinken: fiiller ----------
    { seviye: "A1", tur: "fiil", de: "essen", tr: "yemek (yemek yemek)", ornek: "Was isst du gern?", alan: "essen" },
    { seviye: "A1", tur: "fiil", de: "trinken", tr: "içmek", ornek: "Ich trinke gern Tee.", alan: "essen" },
    { seviye: "A1", tur: "fiil", de: "kochen", tr: "yemek pişirmek", ornek: "Wir kochen heute zusammen.", alan: "essen" },
    { seviye: "A1", tur: "fiil", de: "kaufen", tr: "satın almak", ornek: "Ich kaufe Brot und Milch.", alan: "essen" },
    { seviye: "A1", tur: "fiil", de: "frühstücken", tr: "kahvaltı yapmak", ornek: "Am Sonntag frühstücken wir lange.", alan: "essen" },

    // ---------- Essen & Trinken: sıfatlar ----------
    { seviye: "A1", tur: "sifat", de: "lecker", tr: "lezzetli", ornek: "Das Essen ist sehr lecker.", alan: "essen" },
    { seviye: "A1", tur: "sifat", de: "süß", tr: "tatlı (tat)", ornek: "Der Kuchen ist zu süß.", alan: "essen" },
    { seviye: "A1", tur: "sifat", de: "warm", tr: "sıcak, ılık", ornek: "Die Suppe ist noch warm.", alan: "essen" },
    { seviye: "A1", tur: "sifat", de: "kalt", tr: "soğuk", ornek: "Ich trinke gern kaltes Wasser.", alan: "essen" }

);