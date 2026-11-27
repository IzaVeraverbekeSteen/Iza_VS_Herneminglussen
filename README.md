# Oefeningen JavaScript: Controlestructuren

**Doelgroep:** Secundair Onderwijs – Applicatie- en databeheer  
**Onderwerpen:** `if / else`, `for`, `while`, `break`, `continue`

---

### Opgave 1: Toegangscontrole

Maak een variabele `leeftijd`. Als de leeftijd 18 of ouder is, toon je `"Toegang toegestaan"`. Anders toon je `"Toegang geweigerd"`.

### Opgave 2: Positief, negatief of nul

Maak een variabele `getal`. Controleer met `if / else if / else` of het getal positief, negatief of exact `0` is, en log het resultaat in de console.

### Opgave 3: Even of oneven

Schrijf een programma dat controleert of een opgegeven `getal` even of oneven is.  
_(Tip: gebruik de modulo-operator `%`)_

### Opgave 4: Korting in de webshop

Een klant koopt voor een bepaald `bedrag`. Als het bedrag hoger is dan 50 euro, krijgt de klant 10% korting. Bereken en toon de uiteindelijke prijs die de klant moet betalen.

### Opgave 5: Examencijfer omzetten

Zet een score op 20 (`score`) om naar een beoordeling:

- Minder dan 10: `"Onvoldoende"`
- Van 10 tot en met 13: `"Voldoende"`
- Van 14 tot en met 17: `"Onderscheiding"`
- 18 of meer: `"Grote onderscheiding"`

### Opgave 6: Tellen van 1 tot 10

Gebruik een `for`-lus om de getallen van 1 tot en met 10 onder elkaar in de console te printen.

### Opgave 7: Aftellen voor lancering

Print de getallen van 10 naar 1 in de console en eindig na de lus met de tekst `"Lancering!"`.

### Opgave 8: Tafel van vermenigvuldiging

Kies een getal (bijv. `7`) en print de volledige tafel van vermenigvuldiging van 1 tot en met 10 (bijv. `1 x 7 = 7`, `2 x 7 = 14`, ...).

### Opgave 9: Alleen even getallen

Gebruik een `for`-lus om alle even getallen tussen 0 en 20 (inclusief) op het scherm te tonen.

### Opgave 10: Som berekenen

Bereken met een `for`-lus de som van alle getallen van 1 tot en met 50 en toon alleen het eindresultaat.

### Opgave 11: Spaardoel bereiken

Je hebt `spaargeld = 0` en je spaart elke week 15 euro. Gebruik een `while`-lus om te berekenen hoeveel weken het duurt voordat je minstens 100 euro hebt gespaard.

### Opgave 12: Getal verdubbelen

Start met `getal = 1`. Blijf dit getal verdubbelen (`getal = getal * 2`) zolang het kleiner is dan 1000. Print elke tussenstap.

### Opgave 13: Wachtwoord raden (simulatie)

Maak een array met pogingen:  
`const pogingen = ["1234", "admin", "welkom", "geheim123", "test"];`  
Gebruik een `while`-lus om door de pogingen te gaan totdat het juiste wachtwoord (`"geheim123"`) is gevonden.

### Opgave 14: Batterij opladen

Een smartphone heeft `batterij = 20` procent. Zolang de batterij minder dan 100% is, laadt hij elke minuut met 15% op (zorg dat hij niet boven 100% uitkomt of stop zodra hij 100% bereikt). Toon het percentage per minuut.

### Opgave 15: Machten van 3

Gebruik een `while`-lus om alle machten van 3 te tonen die kleiner zijn dan 500 ($3^1, 3^2, 3^3, \dots$).

### Opgave 16: Zoektocht stoppen (`break`)

Loop met een `for`-lus door de getallen van 1 tot en met 20. Zodra je het getal `13` tegenkomt, print je `"Ongeluksgetal gevonden, ik stop!"` en breek je de lus onmiddellijk af met `break`.

### Opgave 17: Getal overslaan (`continue`)

Print alle getallen van 1 tot en met 15, maar sla het getal `10` over met behulp van `continue`.

### Opgave 18: Eerste deelbare getal vinden (`break`)

Zoek het allereerste getal boven de 100 dat deelbaar is door zowel 7 als 3. Zodra je het vindt, print je het getal en stop je de lus met `break`.

### Opgave 19: Alleen positieve getallen optellen (`continue`)

Gegeven de array:  
`const cijfers = [12, -5, 8, -2, 10, 0, -9, 4];`  
Loop door de array en tel alleen de positieve getallen bij elkaar op. Gebruik `continue` om negatieve getallen en nul over te slaan.

### Opgave 20: Combinatie-oefening (Databeheer filter)

Gegeven een lijst met bestelbedragen:  
`const bestellingen = [25, 60, 0, 120, -10, 45, 999, 30];`

- Negatieve bedragen en `0` zijn foutieve invoer: sla deze over met `continue`.
- Het bedrag `999` is een noodstop-code in het systeem: stop de verwerking onmiddellijk met `break` zodra je dit tegenkomt.
- Tel alle geldige bestellingen vóór de noodstop bij elkaar op en print het totaalbedrag.
