# Czy ChatGPT zrobi SEO? ChatGPT i Claude w pozycjonowaniu strony w 2027 roku

Title: Czy ChatGPT zrobi SEO? ChatGPT i Claude w pozycjonowaniu strony w 2027 roku
Slug: czy-chatgpt-zrobi-seo
Meta title: ChatGPT i Claude w SEO: co zrobi AI, a co specjalista
Meta description: Co ChatGPT i Claude robią w SEO z wtyczkami, skillami i konektorami oraz bez nich, co Google mówi o treściach z AI i które decyzje zostają przy człowieku.

---

**W skrócie.** ChatGPT i Claude zrobią dużą część pracy nad SEO: pomysły na frazy, szkice podstron, tytuły i opisy, dane strukturalne, techniczne sprawdzenie strony i analizę danych, które im przekażesz. Same nie widzą jednak prawdziwej liczby wyszukiwań, Twojego Search Console ani pozycji, więc zgadują. Podłączone do danych SEO przez wtyczki i konektory (Ahrefs, Semrush lub SE Ranking w ChatGPT; Ahrefs i inne narzędzia przez MCP w Claude) pracują na prawdziwych liczbach, a Claude Code potrafi też sam zmieniać stronę. Nie decydują natomiast, które zapytania przyprowadzą klientów, nie sprawdzą każdego faktu przed publikacją i nie biorą odpowiedzialności za zmiany, które mają skutki. Google dopuszcza treści pisane przez AI, ale wymaga sprawdzania faktów i ostrzega przed masowo generowanymi podstronami. Model, który działa w 2027 roku, to AI, które wykonuje pracę, i człowiek, który wyznacza kierunek i zatwierdza.

„Czy ChatGPT zrobi SEO?” i „Czy AI zastąpi SEO?” to pytania, które Google pokazuje w sekcji „Podobne pytania” przy wyszukiwaniach o pozycjonowanie. W 2026 roku doszła druga połowa pytania: „Claude SEO” wpisuje się w Polsce częściej niż „ChatGPT SEO”. Na co dzień pracuję nad SEO z agentami AI, na własnej stronie i u klientów, więc odpowiadam na oba pytania z praktyki: co narzędzia potrafią dziś, gdzie się zatrzymują i jak z nich korzystać, jeśli chcesz pozycjonować stronę samodzielnie.

## Czy ChatGPT zrobi SEO: co robi dobrze, a czego nie widzi

Bez podłączonych narzędzi ChatGPT, Claude, Gemini i Perplexity dobrze radzą sobie z tą częścią SEO, która dotyczy języka i struktury:

- listy zapytań, którymi klienci mogą szukać Twoich usług, pogrupowane według intencji;
- plany i szkice podstron usług oraz artykułów;
- tytuły, opisy meta i nagłówki o właściwej długości, z główną frazą;
- dane strukturalne (JSON-LD) dla firmy, usługi, artykułu albo FAQ;
- ocena wklejonej podstrony: brakujące informacje, niejasne nagłówki, słabe wezwania do działania;
- wyjaśnianie danych, które sam wyeksportujesz, na przykład tabeli zapytań i pozycji z Search Console.

Sam model nie mierzy. Nie ma dostępu do liczby wyszukiwań w Google, do Twojego Search Console, do pozycji ani do tego, kto linkuje do strony. Zapytany o liczbę wyszukiwań, szacuje albo szuka w internecie i powtarza to, co znajdzie. Anthropic pisze to wprost w poleceniu audytu SEO w swojej oficjalnej wtyczce marketingowej dla Claude: bez podłączonego narzędzia SEO Claude bada frazy przez wyszukiwarkę i radzi [podłączyć Ahrefs lub Semrush przez MCP](https://raw.githubusercontent.com/anthropics/knowledge-work-plugins/main/marketing/skills/seo-audit/SKILL.md), żeby dostać dokładniejsze dane o liczbie wyszukiwań i trudności fraz.

| Zadanie SEO | Sam ChatGPT lub Claude | Z wtyczką lub konektorem SEO | Potrzebny człowiek |
|---|---|---|---|
| Dobór fraz | Pomysły i grupy, liczby zgadywane | Prawdziwe liczby, trudność, konkurenci | Wybór fraz, które dają klientów |
| Audyt techniczny | Sprawdzenie wklejonego kodu i pojedynczych podstron | Dane z crawla, raporty audytu | Decyzja, co poprawić najpierw, a co zostawić |
| Podstrony usług i artykuły | Szybkie szkice | Szkice oparte na prawdziwych zapytaniach | Fakty, ceny, realizacje, własne doświadczenie |
| Tytuły, opisy, dane strukturalne | Dobre szkice | Sprawdzone pod zapytania | Ostateczna kontrola przed publikacją |
| Analiza Search Console | Tylko to, co wyeksportujesz i wkleisz | Bezpośredni dostęp przez konektor | Interpretacja pod kątem biznesu |
| Linki i wzmianki | Pomysły i treść wiadomości | Dane o linkach Twoich i konkurencji | Relacje, publikacje, partnerzy |
| Wizytówka Google | Teksty i odpowiedzi na opinie | Ograniczone | Weryfikacja, zdjęcia, prawdziwe opinie |
| Zmiany na działającej stronie | Instrukcje | Claude Code i Codex zmieniają kod i CMS | Zgoda na każdą zmianę, która ma skutki |

## ChatGPT w SEO: wtyczki Ahrefs, Semrush i SE Ranking oraz tryb agenta

ChatGPT ma dziś oficjalne wtyczki największych dostawców danych SEO. [Wtyczka Ahrefs](https://openai.com/pl-PL/business/plugins/ahrefs/) pozwala analizować słowa kluczowe, pozycje, trendy ruchu, linki zwrotne, wyniki konkurencji i widoczność marki, także w wyszukiwarkach AI i we wzmiankach w LLM. [Wtyczka Semrush](https://openai.com/pl-PL/business/plugins/semrush/) wnosi do rozmowy dane Semrush o SEO, ruchu i konkurencji. Swoją wtyczkę ma też SE Ranking. Według stron OpenAI wtyczki działają w ChatGPT i w Codex, a dostępność zależy od wtyczki, planu i ustawień przestrzeni roboczej. Do samych danych nadal potrzebne jest konto u dostawcy.

Druga umiejętność to działanie, a nie tylko odpowiadanie. [Agent ChatGPT](https://openai.com/pl-PL/index/introducing-chatgpt-agent/) pracuje na własnym wirtualnym komputerze z przeglądarką wizualną, przeglądarką tekstową, terminalem i podłączonymi aplikacjami, prosi o zgodę przed działaniami o poważnych skutkach i pozwala w każdej chwili przejąć przeglądarkę. Do takich zadań OpenAI kieruje dziś do agentów przestrzeni roboczej i ChatGPT Work. W SEO oznacza to, że ChatGPT może otworzyć Twoje podstrony i strony konkurencji, porównać je i przygotować arkusz lub raport.

## Claude SEO: skille, wtyczki, konektory i Claude Code

Claude podchodzi do tej samej pracy przez trzy elementy.

- **Skille.** [Agent Skills](https://www.anthropic.com/news/skills) to foldery z instrukcjami, skryptami i zasobami, które Claude wczytuje dopiero wtedy, gdy zadanie ich wymaga. Od grudnia 2025 roku to otwarty standard. Skill SEO może trzymać Twoje zasady: styl nagłówków, długość tytułów, słowa, których nie używasz na stronie, sposób sprawdzania podstrony przed publikacją.
- **Wtyczki.** [Wtyczki](https://www.anthropic.com/news/claude-code-plugins) łączą polecenia, subagentów, serwery MCP i hooki i instalują się jednym poleceniem. Oficjalna [wtyczka marketingowa](https://github.com/anthropics/knowledge-work-plugins/tree/main/marketing) Anthropic, zrobiona głównie dla Cowork i działająca też w Claude Code, ma polecenie `/seo-audit` do doboru fraz, analizy podstron, luk w treściach, kontroli technicznej i porównania z konkurencją. Wśród narzędzi, z którymi się łączy, wymienia Ahrefs.
- **Konektory (MCP).** Model Context Protocol łączy Claude ze źródłami danych: narzędziami SEO, analityką, CMS-em, własnymi skryptami.

To, co w SEO wyróżnia Claude, to Claude Code. Pracuje w folderze projektu, więc nie tylko proponuje zmiany: pisze podstronę, uruchamia skrypt, który publikuje ją w CMS-ie, sprawdza wynik na stronie i dodaje linki wewnętrzne. Po stronie OpenAI to samo robi Codex.

Na GitHubie jest też wiele społecznościowych skilli SEO dla Claude. Anthropic radzi [instalować skille tylko z zaufanych źródeł](https://www.anthropic.com/engineering/equipping-agents-for-the-real-world-with-agent-skills), a przed instalacją przeczytać pliki, zwracając uwagę na skrypty i instrukcje, które łączą się z zewnętrznymi adresami w sieci. Skill działa z takim dostępem, jaki dasz Claude, łącznie z Twoją stroną.

| | ChatGPT | Claude |
|---|---|---|
| Dane SEO w rozmowie | Wtyczki Ahrefs, Semrush i SE Ranking | Ahrefs i inne narzędzia przez konektory MCP |
| Instrukcje SEO wielokrotnego użytku | Wtyczki z poleceniami od dostawcy | Skille (otwarty standard) i wtyczki z poleceniami |
| Gotowy audyt SEO | Polecenia dostawcy, na przykład podsumowanie audytu technicznego w Semrush | `/seo-audit` we wtyczce marketingowej Anthropic |
| Praca na plikach strony | Codex | Claude Code |
| Działanie w przeglądarce | Agent na własnym wirtualnym komputerze | Claude in Chrome, Cowork |
| Główne ryzyko | Liczby i fakty podane z pewnością siebie | To samo plus skille z zewnątrz, które uruchamiają kod |

To, który z nich lepiej radzi sobie z SEO, zależy mniej od modelu, a bardziej od tego, co jest do niego podłączone i kto sprawdza wynik. Oba dobrze piszą; żaden nie zna Twojej firmy, cen ani klientów, dopóki mu o nich nie powiesz.

## Jak łączę agentów AI i kontrolę specjalisty w pracy nad SEO

Agenci AI wykonują dużą część pracy na mojej stronie, która ma trzy wersje językowe, setki podstron usług i ponad 170 artykułów, oraz w projektach klientów. Podział pracy jest zawsze ten sam:

1. **Badanie.** Frazy badam specjalistycznymi narzędziami, a widoczność mierzę w wyszukiwarkach i w systemach AI: na jakich pozycjach jest strona, które zapytania dają zgłoszenia i co mówią o firmie ChatGPT, Perplexity, Gemini i Google AI Overviews.
2. **Plan.** Agent proponuje strukturę, nagłówki z frazami i źródła. Ja zatwierdzam, zmieniam albo odrzucam, bo tylko ja wiem, dla jakich klientów jest strona.
3. **Teksty.** Agent pisze szkice we wszystkich trzech językach strony i przygotowuje infografiki.
4. **Zasady.** Każdy nagłówek, tytuł i opis jest sprawdzany według stałych reguł: długość, słowa, których nie ma na stronie, nagłówki zrozumiałe bez kontekstu.
5. **Zgoda.** Przed publikacją widzę dokładnie, co się zmieni, i dopiero wtedy zmiana trafia na stronę. Decyzje, które mają skutki, zostają przy mnie.
6. **Kontrola.** Po publikacji sprawdzane są podstrony na żywo, wersje językowe i linki, a nowa podstrona dostaje linki z powiązanych.

Gdzie w tej serii był potrzebny człowiek: pierwszy szkic poprzedniego artykułu, [czy pozycjonowanie ma sens w 2027 roku](/pl/blog/czy-pozycjonowanie-ma-sens-2027), zaczynał się od badania z danymi zebranymi w marcu 2025 roku. Poprosiłem o coś nowszego i dziś artykuł otwiera eksperyment terenowy z marca 2026 roku. Moimi decyzjami są też rynki, na które kieruje się każda wersja językowa, usługi, które sprzedaję, i klienci, do których mówię. Agent proponuje, nie decyduje.

![Praca nad SEO z agentami AI pod kontrolą specjalisty: badanie fraz specjalistycznymi narzędziami, pomiar widoczności w wyszukiwarkach i systemach AI, plan, szkice w trzech językach, kontrola zasad, zgoda przed publikacją i kontrola na żywo; plan i zgoda należą do specjalisty](article-figures/fig-ai-seo-workflow-pl.png)

W efekcie jedna osoba wykonuje pracę, do której inaczej potrzebny byłby mały zespół, ale tylko dlatego, że każdy krok ze skutkami ma człowieka, który go zatwierdza. Ta sama myśl od strony kodu jest w tekście [agent AI potrzebuje specjalisty, który nim kieruje](/pl/blog/agent-ai-potrzebuje-specjalisty).

## Treści pisane przez AI a SEO: stanowisko Google

Google nie obniża pozycji treści tylko dlatego, że napisało je AI. Jego [wskazówki dotyczące treści z generatywnej AI](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content?hl=pl) mówią, że generatywna AI „może być szczególnie przydatna podczas badania tematu i dodawania struktury do treści oryginalnych”. Stawiają przy tym trzy granice:

- generowanie wielu podstron bez wartości dla użytkowników może naruszać zasady dotyczące spamu w postaci nadużywania treści na dużą skalę;
- modele generatywne „nie pobierają faktów, ale przewidują prawdopodobną sekwencję słów”, więc mogą halucynować, a wszystko trzeba sprawdzić przed publikacją, także tytuły, opisy meta, dane strukturalne i teksty alternatywne obrazów;
- w sklepach obrazy wygenerowane przez AI potrzebują metadanych IPTC, a tytuły i opisy produktów z AI trzeba oznaczyć w Merchant Center.

W praktyce sto podstron miast napisanych przez AI, które różnią się tylko nazwą miejscowości, to ryzyko. Podstrona, którą AI naszkicowało, a Ty uzupełniłeś prawdziwymi cenami, realizacjami i zdjęciami, ryzykiem nie jest.

## AI w SEO a specjalista: gdzie człowiek jest nadal potrzebny

![ChatGPT i Claude w SEO: bez podłączonych danych proponują pomysły, szkice, tytuły i dane strukturalne, a liczby wyszukiwań zgadują; z wtyczkami i konektorami widzą prawdziwe liczby, pozycje, Search Console i linki; człowiek nadal wybiera frazy, które dają klientów, sprawdza fakty i zatwierdza zmiany](article-figures/fig-ai-seo-data-pl.png)

- **Wybór fraz.** Liczba wyszukiwań to nie popyt na Twoje usługi. Żeby zdecydować, które zapytania przyprowadzą płacących klientów, a które czytelników, którzy nigdy nie zadzwonią, trzeba znać firmę.
- **Sprawdzanie faktów.** Ceny, adresy, przepisy, informacje medyczne i finansowe, cytaty i statystyki. AI podaje złą liczbę z taką samą pewnością jak dobrą.
- **Zmiany ze skutkami.** Przekierowania, przeniesienie na nową platformę, usuwanie podstron, robots.txt. Błąd tutaj może zabrać ruch na miesiące, tak jak na [stronie, którą niemal zabił niekontrolowany vibecoding](/pl/blog/jak-vibecoding-prawie-zabil-strone).
- **Linki i reputacja.** Wzmianki na innych stronach biorą się z relacji, publikacji i partnerów. AI napisze wiadomość, ale nie zostanie Twoim partnerem.
- **Odpowiedzialność.** Poradnik Google [Czy potrzebujesz specjalisty ds. SEO?](https://developers.google.com/search/docs/fundamentals/do-i-need-seo?hl=pl) przypomina właścicielom stron, że to oni odpowiadają za działania firm, które zatrudniają. Przy agencie AI nadal ktoś musi odpowiadać za wynik.

Tak samo jest z GEO i AEO, czyli z obecnością w odpowiedziach ChatGPT, Perplexity, Gemini i Google AI Overviews. AI naszkicuje fakty do cytowania przez asystentów, ale ktoś musi dopilnować, żeby były prawdziwe i wszędzie takie same.

## Czy można samemu zrobić SEO z ChatGPT lub Claude

Tak, w małej firmie z jasną usługą i lokalnym rynkiem, jeśli masz na to czas. Kolejność, która działa:

1. Wyeksportuj zapytania i podstrony z Search Console i zapytaj ChatGPT lub Claude, które podstrony są blisko pierwszej strony wyników i czego im brakuje.
2. Poproś o mapę podstron: jedna główna fraza na podstronę, usługi i miejscowości.
3. Napisz lub przepisz podstrony z AI, a potem dodaj to, co wiesz tylko Ty: ceny, zdjęcia, realizacje, odpowiedzi na prawdziwe pytania klientów.
4. Poproś o tytuły, opisy i dane strukturalne i sprawdź je sam.
5. Dbaj o aktualną wizytówkę Google i proś klientów o opinie.
6. Raz w miesiącu porównuj zgłoszenia z wyników organicznych z poprzednim miesiącem.

Pełny plan samodzielnej pracy jest w tekście [jak samemu zrobić SEO](/pl/blog/jak-samemu-zrobic-seo), a o tym, czy AI zastąpi audyt, piszę w części „Czy ChatGPT zrobi audyt SEO za darmo?” artykułu [za co płacisz w audycie SEO](/pl/blog/za-co-placisz-w-audycie-seo). Jeśli chodzi Ci o to, żeby Twoja strona pojawiała się w odpowiedziach ChatGPT, to osobny temat, opisany w tekście [jak pojawić się w ChatGPT](/pl/blog/jak-pojawic-sie-w-chatgpt).

## Pytania o ChatGPT i Claude w SEO

**Czy ChatGPT zrobi za mnie SEO?**

Zrobi dużą część pracy, którą mu zlecisz: szkice, tytuły, dane strukturalne, analizę danych, które mu dasz. Nie zajmie się SEO z własnej inicjatywy, bez podłączonego narzędzia nie widzi Twoich danych z wyszukiwarki i niczego nie opublikuje, dopóki nie zrobisz tego Ty albo agent z dostępem do strony.

**ChatGPT czy Claude: który lepiej radzi sobie z SEO?**

W pisaniu i analizie oba są mocne. ChatGPT ma oficjalne wtyczki Ahrefs, Semrush i SE Ranking; Claude ma skille, wtyczki i Claude Code, który pracuje bezpośrednio na plikach strony. Ważniejsze od wyboru modelu są podłączone narzędzia i człowiek, który sprawdza wynik.

**Czy AI zastąpi SEO?**

AI zastępuje dużą część ręcznej pracy: szkice, kontrole, raporty. Nie zastępuje decyzji, na jakie frazy pozycjonować stronę, które zmiany są bezpieczne i kto za nie odpowiada. Specjaliści, którzy pracują z AI, robią więcej w tym samym czasie.

**Czy Google rozpozna tekst z ChatGPT lub Claude?**

Google nie ustala pozycji według tego, kto napisał tekst. Ocenia jakość i przydatność, a jego zasady dotyczące spamu dotyczą podstron produkowanych masowo bez wartości, niezależnie od tego, jak powstały.

**Czy Claude zrobi audyt SEO?**

Tak, z ograniczeniami. Wtyczka marketingowa Anthropic ma polecenie `/seo-audit`, a Claude Code potrafi przeskanować stronę i sprawdzić jej kod. Bez podłączonego narzędzia SEO liczby wyszukiwań i trudność fraz są szacunkami, a priorytety nadal ustala ktoś, kto zna firmę.

**Czy narzędzia AI do SEO są darmowe?**

ChatGPT i Claude mają darmowe plany, ale agenci, wtyczki i Claude Code wymagają planów płatnych, a dane SEO wymagają konta u dostawcy, na przykład Ahrefs lub Semrush. Dane, które już masz, z Search Console i Google Analytics, możesz wyeksportować i analizować bezpłatnie.

## SEO z AI pod kontrolą specjalisty: jak zacząć

Jeśli chcesz, żeby pracę wykonywało AI, a kierunek wyznaczał i sprawdzał ją człowiek, tak właśnie pracuję, z Warszawy, dla firm w całej Polsce. Zaczynamy od audytu od 1000 zł: zapytania o Twoje usługi, to, co blokuje stronę, co mówią o Tobie ChatGPT, Perplexity, Gemini i Google AI Overviews, oraz plan, co można zrobić z AI, a co wymaga ostrożności. Stałe pozycjonowanie zaczyna się od 3500 zł miesięcznie i opisuje je strona [strategia i optymalizacja SEO](/pl/oferty/strategia-i-optymalizacja-seo), a pracę nad widocznością w odpowiedziach AI strona [optymalizacja GEO i usługi GEO SEO](/pl/oferty/ai-seo-and-geo-optymalizacja).
