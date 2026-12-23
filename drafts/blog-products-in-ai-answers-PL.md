# Produkty sklepu w ChatGPT i odpowiedziach AI: dlaczego rzadko się pojawiają i co poprawić

Title: Produkty sklepu w ChatGPT i odpowiedziach AI: dlaczego rzadko się pojawiają i co poprawić
Slug: produkty-sklepu-w-chatgpt-i-odpowiedziach-ai
Meta title: Produkty sklepu w ChatGPT Shopping i w odpowiedziach AI
Meta description: Jak ChatGPT, Google AI Mode, Gemini i Perplexity wybierają produkty w 2026 roku, skąd biorą dane i siedem powodów, przez które produktów sklepu nie ma w AI.

---

**W skrócie.** W 2026 roku klienci pytają ChatGPT, Gemini, Perplexity i Google AI Mode, jaki produkt kupić, a asystent odpowiada kartami produktów, cenami i krótkim porównaniem. Produkty sklepu trafiają do tych odpowiedzi na trzy sposoby: asystent czyta strony sklepu własnym robotem wyszukiwarki, sklep przesyła plik produktowy albo asystent bierze dane z Google Merchant Center. Funkcje zakupowe ChatGPT i przesyłanie pliku produktowego działają na razie w USA, ale ChatGPT czyta strony polskich sklepów już dziś. Większość powodów, dla których produkty nie pojawiają się w odpowiedziach AI, leży po stronie sklepu i da się je poprawić.

„Dlaczego moje produkty rzadko pojawiają się w podpowiedziach AI?” — z takim pytaniem właściciele sklepów trafiają na moją stronę. Tworzę i pozycjonuję sklepy internetowe i zajmuję się GEO i AEO (generative i answer engine optimization), czyli tym, żeby ChatGPT, Perplexity i Gemini mogły czytać strony firmy i je cytować. Poniżej opisuję, jak dziś działa wybór produktów, na podstawie tego, co opublikowały OpenAI, Google i Perplexity, oraz co sprawdzam, gdy sklep pyta, dlaczego jego produktów nie ma w odpowiedziach AI.

## Jak ChatGPT wybiera produkty w 2026 roku: karty produktów, protokół ACP i koniec Instant Checkout

Funkcje zakupowe ChatGPT zmieniły się dwa razy w pół roku, więc spora część poradników jest już nieaktualna.

We wrześniu 2025 roku OpenAI uruchomiło [Instant Checkout](https://openai.com/index/buy-it-in-chatgpt/): użytkownicy w USA mogli kupować u sprzedawców z Etsy bez wychodzenia z czatu, a płatność działała na protokole Agentic Commerce Protocol (ACP), stworzonym razem ze Stripe. W tym samym ogłoszeniu OpenAI napisało, że wyniki produktowe są organiczne i niesponsorowane, ułożone według trafności dla użytkownika, a gdy ten sam produkt sprzedaje kilku sprzedawców, ChatGPT bierze pod uwagę dostępność, cenę, jakość i to, czy sprzedawca jest głównym sprzedawcą.

24 marca 2026 roku OpenAI [zmieniło kierunek](https://openai.com/index/powering-product-discovery-in-chatgpt/). Firma napisała, że pierwsza wersja Instant Checkout nie dawała oczekiwanej elastyczności, więc zakup kończy się teraz na stronie lub w aplikacji sprzedawcy, a ChatGPT skupia się na znajdowaniu produktów. ACP rozszerzono z płatności na dane produktowe: sprzedawcy przesyłają przez niego pliki produktowe i promocje, bezpośrednio albo przez dostawców takich jak Salesforce i Stripe. Kupujący dostali przeglądanie produktów w formie graficznej, wyszukiwanie po zdjęciu i porównania obok siebie według ceny, opinii i funkcji. Sklepy na Shopify trafiają do ChatGPT przez Shopify Catalog bez żadnych działań po stronie sprzedawcy.

![Oś czasu zmian w zakupach z AI od listopada 2024 do maja 2026: zakupy w Perplexity, Instant Checkout w ChatGPT, AI Mode w ponad 200 krajach, ChatGPT przechodzi na wyszukiwanie produktów, raporty AI w Merchant Center](article-figures/fig-shop-ai-timeline-pl.png)

[Strona dla sprzedawców](https://chatgpt.com/merchants) podsumowuje obecny stan: zakupy działają dla użytkowników ChatGPT w USA, sprzedawcy zgłaszają chęć przesłania pliku produktowego i trafiają na listę oczekujących, katalogi Shopify i Etsy są już zintegrowane, samoobsługowy portal dla sprzedawców jest w planach, a za zakupy rozpoczęte w ChatGPT nie ma opłat.

## Skąd AI bierze dane o produktach polskiego sklepu: robot, plik produktowy albo Google Merchant Center

Dla sklepu w Polsce program plików produktowych nie jest dziś główną drogą. Działa za to droga najstarsza: asystent przeszukuje internet i czyta Twoje strony.

[Dokumentacja robotów OpenAI](https://developers.openai.com/api/docs/bots) rozróżnia trzech agentów. OAI-SearchBot służy do pokazywania stron w wynikach wyszukiwania ChatGPT, a strony, które go blokują, nie są pokazywane w odpowiedziach wyszukiwania ChatGPT. GPTBot zbiera treści do trenowania modeli i jego blokada nie usuwa strony z wyszukiwania. ChatGPT-User odwiedza stronę, gdy wymaga tego pytanie użytkownika. Strona dla sprzedawców odpowiada też wprost na oczywiste pytanie: plik produktowy daje większą kontrolę nad tym, jak produkty są pokazywane, choć ChatGPT i tak przeszukuje stronę sklepu.

Google bierze dane o produktach do AI Mode, AI Overviews i aplikacji Gemini z Merchant Center. W maju 2026 roku Google [zapowiedziało raporty AI](https://support.google.com/merchants/answer/17117204?hl=en) w Merchant Center: udział marki w AI Mode, AI Overviews i Gemini, popularne frazy produktowe i wskaźnik kompletności atrybutów, który pokazuje, którym produktom brakuje danych takich jak kolor, styl czy materiał. Raport trafia najpierw do USA, Kanady, Australii, Indii i Nowej Zelandii. Sam AI Mode działa od października 2025 roku w [ponad 200 krajach i terytoriach](https://blog.google/products/search/ai-mode-expands-languages-locations/), w tym w wielu krajach Europy, więc polski klient już dziś może pytać go o produkty.

Perplexity uruchomiło zakupy w USA w listopadzie 2024 roku, razem z [bezpłatnym programem dla sprzedawców](https://www.perplexity.ai/hub/blog/shop-like-a-pro) przeznaczonym dla dużych sklepów, które chcą przekazywać dane produktowe. Karty produktów w Perplexity nie są sponsorowane.

![Trzy drogi produktu ze sklepu do odpowiedzi AI: robot OAI-SearchBot dla wyszukiwania ChatGPT, plik produktowy przez ACP dla zakupów w ChatGPT w USA oraz Google Merchant Center dla AI Mode, AI Overviews i Gemini](article-figures/fig-shop-ai-paths-pl.png)

| Asystent | Skąd bierze dane o produktach | Co robi sklep | W Polsce |
|---|---|---|---|
| Wyszukiwanie ChatGPT | Strony sklepu czytane przez OAI-SearchBot, inne serwisy | Wpuszcza OAI-SearchBot, ma ceny, dostępność i atrybuty w HTML | Działa |
| Karty produktów w ChatGPT | Plik produktowy przez ACP, Shopify Catalog, Etsy | Zgłoszenie na chatgpt.com/merchants albo sprzedaż przez Shopify | Tylko USA, lista oczekujących |
| Google AI Mode, AI Overviews, Gemini | Dane z Merchant Center, strony sklepu | Uzupełnia atrybuty produktów w Merchant Center | AI Mode działa w Europie |
| Perplexity | Własny indeks, program dla sprzedawców, Shopify | Strony dostępne dla robotów; duże sklepy mogą dołączyć do programu | Zakupy uruchomione w USA |

## Siedem powodów, dla których produkty sklepu nie pojawiają się w odpowiedziach AI

To przyczyny, które sprawdzam najpierw i w tej kolejności, bo pierwsze blokują wszystko, co jest za nimi.

### 1. robots.txt albo zapora blokuje robota OAI-SearchBot

Wiele sklepów w latach 2023–2024 zablokowało „boty AI” jedną regułą i razem z robotami do trenowania odcięło roboty wyszukiwarek. Ochrona przed botami na poziomie CDN albo hostingu potrafi też odrzucać roboty, które robots.txt wpuszcza. Sprawdź w robots.txt osobno OAI-SearchBot i PerplexityBot, a w logach zapory zablokowane zapytania z adresów IP, które publikuje OpenAI. Według OpenAI zmiana w robots.txt dociera do wyszukiwania po około 24 godzinach.

### 2. Cena i dostępność pojawiają się dopiero po załadowaniu JavaScriptu

Jeśli strona produktu dociąga cenę, dostępność i warianty skryptem po otwarciu, robot, który nie uruchamia JavaScriptu, widzi produkt bez ceny. Otwórz źródło strony, a nie wyrenderowany widok: cena, waluta, dostępność i główne atrybuty muszą być w HTML.

### 3. Brak danych strukturalnych Product i Offer

Dane strukturalne mówią robotowi, która liczba jest ceną, która starą ceną, a która oceną. Strona produktu potrzebuje Product z marką, kodem EAN lub numerem producenta, zdjęciami i opisem, Offer z ceną, walutą, dostępnością i stanem oraz opinii, jeśli są prawdziwe.

### 4. Opis skopiowany od producenta

Gdy ten sam tekst publikuje pięćdziesiąt sklepów, asystent nie ma powodu cytować Twojego. Dopisz to, co możesz powiedzieć tylko Ty: dla kogo jest produkt, czym różni się od modelu obok, uwagi o rozmiarach na podstawie zwrotów, co jest w zestawie, ile trwa dostawa paczkomatem.

### 5. Brak atrybutów, o które pytają klienci

Klienci zadają asystentom długie pytania: „cicha zmywarka do 45 cm do małej kuchni”, „buty do biegania na płaskostopie do 400 zł”. Każdy warunek w takim pytaniu to atrybut. Jeśli szerokości, poziomu hałasu albo wsparcia łuku stopy nie ma na stronie ani w pliku produktowym, produkt nie pasuje do pytania. Wskaźnik kompletności atrybutów w Merchant Center mierzy właśnie to.

### 6. Nikt nie wspomina o sklepie ani produkcie poza sklepem

Asystenci budują odpowiedzi z wielu źródeł: opinii, porównywarek cen, rankingów „najlepszych”, forów, opisów filmów na YouTube. Produkt, który istnieje tylko na własnej karcie, rzadko trafia na listę. W Polsce liczą się tu Ceneo i inne porównywarki, opinie w niezależnych serwisach, oferty na Allegro i kilka niezależnych porównań przygotowanych przez innych.

### 7. Różne ceny na stronie, w pliku produktowym i w porównywarkach

Gdy plik produktowy podaje 349 zł, strona 399 zł, a Ceneo pokazuje promocję sprzed tygodnia, asystent wybiera tańszego konkurenta albo podaje złą cenę. OpenAI wymienia cenę i dostępność wśród czynników wyboru sprzedawcy, a strona dla sprzedawców podkreśla synchronizację cen i stanów.

| Powód | Jak sprawdzić | Co poprawić |
|---|---|---|
| Zablokowany OAI-SearchBot | robots.txt, logi zapory CDN | Wpuścić OAI-SearchBot i PerplexityBot; o GPTBot zdecydować osobno |
| Cena tylko w JavaScript | Źródło strony, wyszukanie ceny | Renderować cenę, dostępność i warianty po stronie serwera |
| Brak Product i Offer | Test wyników z elementami rozszerzonymi, walidator Schema | Product, Offer, marka, EAN, dostępność, opinie |
| Opis od producenta | Wyszukanie zdania w cudzysłowie | Własny tekst: dla kogo, porównanie, rozmiary, dostawa |
| Brak atrybutów | Merchant Center, plik produktowy, strona | Rozmiar, materiał, zgodność, zastosowania |
| Brak wzmianek poza sklepem | Zapytaj asystenta o najlepsze produkty w kategorii | Opinie, Ceneo, Allegro, rankingi |
| Różne ceny | Porównanie strony, pliku i porównywarek | Jedno źródło prawdy dla cen i stanów |

## Jak sprawdzić, co ChatGPT, Perplexity i Gemini mówią o Twoich produktach

Zapisz od dziesięciu do dwudziestu pytań tak, jak zadają je klienci: z budżetem, zastosowaniem i ograniczeniem, po polsku. Zadaj każde w ChatGPT, Perplexity, Gemini i Google AI Mode i zanotuj, jakie produkty i sklepy się pojawiają, które strony są cytowane i jaka cena pada. Powtarzaj test po każdej zmianie. Odpowiedzi różnią się między próbami, więc jedna odpowiedź niewiele dowodzi, a seria pokazuje kierunek. Metodę opisuję dokładnie w tekście o tym, [co asystenci AI mówią o Twojej firmie](/pl/blog/co-asystenci-ai-mowia-o-twojej-firmie).

Potem spójrz na dane, które już masz. Logi serwera pokazują, czy OAI-SearchBot i PerplexityBot pobierają strony produktów i jaki status dostają. Analityka pokazuje wejścia z chatgpt.com, perplexity.ai i gemini.google.com. Merchant Center pokazuje odrzucone produkty i brakujące atrybuty.

## Lista kontrolna dla sklepu internetowego: widoczność produktów w AI

- OAI-SearchBot i PerplexityBot wpuszczone w robots.txt i nieblokowane przez zaporę.
- Cena, waluta, dostępność i warianty w HTML każdej strony produktu.
- Dane strukturalne Product i Offer z marką, EAN, dostępnością i prawdziwymi opiniami.
- Własny opis bestsellerów: dla kogo, porównanie, rozmiary, dostawa.
- Atrybuty, o które pytają klienci, na stronie i w pliku produktowym.
- Kompletny plik w Merchant Center bez odrzuconych produktów.
- Ta sama cena i dostępność na stronie, w pliku i w porównywarkach.
- Opinie i wzmianki poza sklepem: Ceneo, Allegro, niezależne serwisy.
- Comiesięczny test tych samych pytań w czterech asystentach.

## Pytania o produkty w ChatGPT i odpowiedziach AI

**Czy polski sklep może przesłać plik produktowy do ChatGPT?**

Może zgłosić się na chatgpt.com/merchants, ale funkcje zakupowe działają dla użytkowników w USA, a zgłoszenia trafiają na listę oczekujących. ChatGPT i tak znajduje produkty polskich sklepów przez swoje wyszukiwanie, więc praca na stronach produktów ma znaczenie już teraz.

**Czy trzeba mieć sklep na Shopify, żeby pojawić się w ChatGPT?**

Nie. Sklepy na Shopify trafiają do ChatGPT przez Shopify Catalog bez konfiguracji, ale sklepy na WooCommerce, PrestaShop czy Shoper pojawiają się przez wyszukiwanie.

**Czy można zapłacić za miejsce w wynikach produktowych ChatGPT?**

OpenAI pisze, że wyniki produktowe są organiczne i niesponsorowane. ChatGPT ma program reklamowy, ale jest on oddzielony od wyników produktowych.

**Czy blokada GPTBot usuwa produkty z ChatGPT?**

Nie. GPTBot zbiera treści do trenowania modeli. O widoczności w wyszukiwaniu decyduje OAI-SearchBot, który ustawia się w robots.txt osobno.

**Ile trwa, zanim zmiany będą widoczne w odpowiedziach AI?**

Zmiana w robots.txt dociera do wyszukiwania ChatGPT po około dobie, według OpenAI. Nowe opisy i atrybuty wymagają ponownego odwiedzenia stron przez roboty, zwykle od kilku dni do kilku tygodni. Wzmianki poza sklepem budują się miesiącami.

**Czy Google Merchant Center ma znaczenie dla odpowiedzi AI?**

Tak, dla AI Google. Google opisuje nowe raporty w Merchant Center jako pokazujące, jak produkty są znajdowane w AI Mode, AI Overviews i aplikacji Gemini, i zaleca uzupełnianie atrybutów produktów.

## Audyt widoczności sklepu w AI

Sprawdzam robots.txt i ochronę przed botami, strony produktów, dane strukturalne, plik produktowy oraz to, co ChatGPT, Perplexity, Gemini i Google AI Mode mówią o Twoich produktach i produktach konkurencji, a Ty dostajesz listę poprawek od najważniejszej. [Audyt widoczności w AI](/pl/oferty/audyt-widocznosci-w-ai) kosztuje od 1000 zł. Stałą pracę dla sklepów opisuje strona [pozycjonowanie sklepów internetowych](/pl/oferty/pozycjonowanie-sklepow-internetowych), a o samym wyszukiwaniu ChatGPT piszę w tekście [jak pojawić się w ChatGPT](/pl/blog/jak-pojawic-sie-w-chatgpt).
