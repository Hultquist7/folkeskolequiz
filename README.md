# Tilbage til folkeskolen

En quiz til storskærm og telefoner i et klasseværelse. Otte fag, tre frikvarterer og en karakterbog til alle.

**Spil den her: https://hultquist7.github.io/folkeskolequiz/**

## Sådan er du vært

1. Åbn adressen på computeren ved tv'et, og vælg **Storskærm**.
2. Tryk på **Værtens telefon**, og scan koden med din egen telefon. Den viser facit og er fjernbetjening. Vis ikke koden til gæsterne.
3. Gæsterne scanner QR-koden på storskærmen, eller taster koden på fire tegn, og skriver deres navn. De skal ikke have en konto.
4. Tryk **Start**.

Hver computer får sin egen kode, så flere kan spille hver deres quiz på samme tid. Lad fanen med storskærmen være åben under hele quizzen, for den styrer spillet. Genindlæser du den, fortsætter spillet, hvor I var.

## Ret spørgsmålene

Vælg **Ret spørgsmål** på forsiden. Rettelserne gemmes i browseren på den computer, du retter på. Med **Kopiér mine rettelser** kan de flyttes til en anden computer. Vil du ændre spørgsmålene for alle, skal du rette i `spoergsmaal.js`.

## Teknik

- Rene filer uden byggetrin: `index.html` (spillet), `klasse.js` (klasseværelset i 3D), `spoergsmaal.js` (spørgsmål), `kort.js` (verdenskort).
- Telefoner og storskærm taler sammen gennem fire offentlige MQTT-servere på samme tid. Det er nok, at én af dem virker. Skriv kun fornavne, for trafikken er ikke krypteret mellem deltagerne.
- Malerierne er offentligt frie værker. Kortet er fra Natural Earth. Skrifterne Andika og Playwrite er under SIL Open Font License. `bib` indeholder three.js, MQTT.js og qrcode-generator, alle under MIT.
