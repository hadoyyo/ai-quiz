(window.QUIZ_DATA ||= []).push({ subject: "wizja", questions: [
  // ===== W03 — Punkty charakterystyczne w obrazach =====
  { id: "W03-01", w: "W03", c: "etapy", type: "single",
    q: "Na czym polega etap deskrypcji punktów charakterystycznych?",
    options: ["Na znalezieniu miejsca wartego zbadania", "Na wyznaczeniu parametrów opisujących punkt", "Na usunięciu punktów o niskim kontraście", "Na pomniejszeniu obrazu do kolejnej oktawy DoG"],
    correct: [1], explain: "Detekcja znajduje miejsce z potencjalnym punktem, deskrypcja opisuje jego cechy, aby można było szukać podobnego.", src: "W03, slajd 5", note: "W03-punkty-charakterystyczne" },

  { id: "W03-02", w: "W03", c: "orb", type: "single",
    q: "Jak powstaje jeden bit deskryptora ORB?",
    options: ["Z porównania jasności dwóch pikseli pary", "Ze znaku sumy odpowiedzi falki Haara", "Z progowania słupka histogramu gradientów", "Ze znaku wyznacznika macierzy Hessego"],
    correct: [0], explain: "Dla każdej z 256 par test zwraca 1, jeśli I(pi) < I(qi), w przeciwnym razie 0.", src: "W03, slajd 80", note: "W03-punkty-charakterystyczne" },

  { id: "W03-03", w: "W03", c: "harris-r", type: "single",
    q: "Jaką wartość ma odpowiedź narożnikowa Harrisa R dla krawędzi?",
    options: ["R w przybliżeniu równe 0", "R znacząco większe od 0", "R mniejsze od 0", "R równe stałej k"],
    correct: [2], explain: "R ~ 0 to jednolita powierzchnia, R < 0 krawędź, R znacząco > 0 narożnik.", src: "W03, slajd 13", note: "W03-punkty-charakterystyczne" },

  { id: "W03-04", w: "W03", c: "harris-r", type: "single",
    q: "Jak wyliczana jest odpowiedź narożnikowa Harrisa?",
    options: ["R = det(M) − k × Tr(M)", "R = det(M) − k × (Tr(M))²", "R = Tr(M) − k × (det(M))²", "R = min(λ1, λ2) − k"],
    correct: [1], explain: "R = det(M) − k × (Tr(M))², gdzie det(M) = A × B − C², a Tr(M) = A + B.", src: "W03, slajd 13", note: "W03-punkty-charakterystyczne" },

  { id: "W03-05", w: "W03", c: "harris-m", type: "single",
    q: "Jak w detektorze Harrisa realizowane jest mnożenie obrazów Ix², Iy², IxIy przez sumy wag okna?",
    options: ["Przez filtr medianowy obrazów", "Przez obraz całkowy i 4 narożniki", "Przez rozmycie Gaussa obrazów", "Przez odejmowanie z nasyceniem"],
    correct: [2], explain: "Wagi okna mają rozkład Gaussa, więc sumy ważone daje rozmycie Gaussa trzech obrazów; wynik to macierze A, B, C.", src: "W03, slajd 12", note: "W03-punkty-charakterystyczne" },

  { id: "W03-06", w: "W03", c: "shi-tomasi", type: "single",
    q: "Jaki problem odpowiedzi Harrisa rozwiązuje wyznacznik Shi-Tomasi?",
    options: ["Brak odporności detektora na skalę", "Konieczność dobierania stałej k", "Brak odporności detektora na obroty", "Konieczność liczenia gradientów Sobela"],
    correct: [1], explain: "Stałą k (0,04–0,06) trzeba dobierać; Shi-Tomasi bazuje na wartościach własnych M i jej nie potrzebuje.", src: "W03, slajd 14", note: "W03-punkty-charakterystyczne" },

  { id: "W03-07", w: "W03", c: "shi-tomasi", type: "single",
    q: "Ile wynosi odpowiedź Shi-Tomasi?",
    options: ["Mniejsza z dwóch wartości λ", "Większa z dwóch wartości λ", "Suma obu wartości λ", "Iloczyn obu wartości λ1 × λ2"],
    correct: [0], explain: "Obie λ muszą być duże, więc wystarczy sprawdzić mniejszą: R = min(λ1, λ2).", src: "W03, slajd 14", note: "W03-punkty-charakterystyczne" },

  { id: "W03-08", w: "W03", c: "harris-odpornosc", type: "single",
    q: "Na co detektor Harrisa NIE jest odporny?",
    options: ["Na obrót obrazu", "Na ogólną zmianę jasności", "Na przesunięcie obiektu", "Na zmianę skali obiektu"],
    correct: [3], explain: "Z bliska narożnik zajmuje wiele pikseli i gradient nie jest dość ostry, by uruchomić detektor.", src: "W03, slajd 17", note: "W03-punkty-charakterystyczne" },

  { id: "W03-09", w: "W03", c: "harris-odpornosc", type: "single",
    q: "Dlaczego detektor Harrisa jest całkowicie odporny na obroty?",
    options: ["Bo obrót nie zmienia wartości λ1 i λ2", "Bo zapisuje kierunek dominującego gradientu", "Bo obraz jest wcześniej rozmywany Gaussem", "Bo próg T zależy od kontrastu obrazu"],
    correct: [0], explain: "λ1 i λ2 są kierunkami głównymi elipsy jasności; obrót elipsy nie zmienia ich wartości.", src: "W03, slajd 16", note: "W03-punkty-charakterystyczne" },

  { id: "W03-10", w: "W03", c: "fast", type: "single",
    q: "Z iloma pikselami okręgu porównywany jest badany piksel w algorytmie FAST?",
    options: ["Z 8 pikselami sąsiedztwa o promieniu 1 px", "Z 16 pikselami okręgu o promieniu 3 px", "Z 26 pikselami sąsiednimi w kostce", "Z 109 punktami okręgu o promieniu 6s"],
    correct: [1], explain: "Okrąg o promieniu 3 px kreślony metodą Bresenhama daje 16 pikseli. 26 sąsiadów to DoG, 109 punktów to SURF.", src: "W03, slajd 18", note: "W03-punkty-charakterystyczne" },

  { id: "W03-11", w: "W03", c: "fast", type: "single",
    q: "Kiedy w najpowszechniejszej wersji FAST piksel P jest uznany za narożnik?",
    options: ["Gdy 9 kolejnych pikseli okręgu jest jaśniejszych lub ciemniejszych", "Gdy co najmniej 3 z pikseli 1, 5, 9, 13 są wyraźnie jaśniejsze od Ip", "Gdy odpowiedź narożnikowa R jest większa od progu T", "Gdy jest największy spośród 27 jasności w kostce 3x3x3"],
    correct: [0], explain: "N kolejnych pikseli jaśniejszych od Ip + t lub ciemniejszych od Ip − t; najczęściej N = 9. Piksele 1, 5, 9, 13 to tylko test odrzucenia.", src: "W03, slajd 19", note: "W03-punkty-charakterystyczne" },

  { id: "W03-12", w: "W03", c: "fast", type: "single",
    q: "Które piksele okręgu FAST sprawdza test odrzucenia?",
    options: ["1, 2, 3 i 4", "1, 9, 13 i 16", "1, 5, 9 i 13", "4, 8, 12 i 16"],
    correct: [2], explain: "Jeśli mniej niż 3 z pikseli 1, 5, 9, 13 są wyraźnie jaśniejsze lub ciemniejsze, P nie może być narożnikiem.", src: "W03, slajd 20", note: "W03-punkty-charakterystyczne" },

  { id: "W03-13", w: "W03", c: "fast-er", type: "single",
    q: "Dlaczego FAST-ER z drzewem decyzyjnym nie sprawdza się na procesorach x86 i GPU?",
    options: ["Bo wymaga kosztownych obliczeń zmiennoprzecinkowych", "Bo drzewo trzeba uczyć dla każdego obrazu", "Bo częste warunki łamią predykcję procesora", "Bo nie mieści się w rejestrach AVX-512"],
    correct: [2], explain: "Złożone drzewo warunków prowadzi do częstego załamania predykcji i kosztownych wycofań (pipeline flush).", src: "W03, slajd 23", note: "W03-punkty-charakterystyczne" },

  { id: "W03-14", w: "W03", c: "fast-simd", type: "single",
    q: "Jaką operacją w wersji SIMD algorytmu FAST sprawdza się, czy piksel jest znacznie jaśniejszy?",
    options: ["Instrukcją BSF (bit scan forward)", "Odejmowaniem z nasyceniem", "Drzewem decyzyjnym ID3", "Iloczynem bitowym AND masek"],
    correct: [1], explain: "WJ1 = V1 ⊖ (Vp + Vt): wartości nieprzekraczające progu dają 0, przekraczające > 0.", src: "W03, slajd 26", note: "W03-punkty-charakterystyczne" },

  { id: "W03-15", w: "W03", c: "dog", type: "single",
    q: "Kiedy piksel jest uznany za punkt charakterystyczny w detektorze DoG?",
    options: ["Gdy jest skrajny spośród 27 jasności kostki 3x3x3", "Gdy 9 kolejnych pikseli okręgu jest jaśniejszych", "Gdy wyznacznik macierzy Hessego w pikselu jest ujemny", "Gdy różnica L3 − L0 przekracza próg T"],
    correct: [0], explain: "Piksel musi być najjaśniejszy lub najciemniejszy w kostce 3x3x3: 8 sąsiadów na swoim poziomie, 9 wyżej i 9 niżej.", src: "W03, slajd 38", note: "W03-punkty-charakterystyczne" },

  { id: "W03-16", w: "W03", c: "dog", type: "single",
    q: "Który poziom rozmycia w oktawie DoG jest pomniejszany 2x i staje się bazą kolejnej oktawy?",
    options: ["L0 o σ = 1,6", "L3 o σ = 3,2", "L5 o σ = 5,0", "L1 o σ = 2,0"],
    correct: [1], explain: "L3 ma rozmycie podwojone względem bazowego 1,6; usuwa się co 2. piksel w pionie i poziomie.", src: "W03, slajd 38", note: "W03-punkty-charakterystyczne" },

  { id: "W03-17", w: "W03", c: "dog", type: "single",
    q: "Dla których obrazów DoG w oktawie (S = 3) prowadzone jest badanie ekstremów?",
    options: ["Dla DoG0–DoG4", "Dla DoG0–DoG2", "Dla DoG2–DoG4", "Dla DoG1–DoG3"],
    correct: [3], explain: "Każde badanie sięga do niższego i wyższego poziomu, więc DoG0 i DoG4 służą tylko jako sąsiedzi.", src: "W03, slajd 37", note: "W03-punkty-charakterystyczne" },

  { id: "W03-18", w: "W03", c: "sift-orientacja", type: "single",
    q: "Na ile koszyków dzielony jest histogram kierunków gradientów przy wyznaczaniu orientacji w SIFT?",
    options: ["8 koszyków po 45°", "16 koszyków po 22,5°", "36 koszyków po 10°", "72 koszyki po 5°"],
    correct: [2], explain: "Orientacja: 36 koszyków po 10°. Podział na 8 zakresów dotyczy histogramów w deskryptorze.", src: "W03, slajd 46", note: "W03-punkty-charakterystyczne" },

  { id: "W03-19", w: "W03", c: "sift-orientacja", type: "single",
    q: "Kiedy SIFT tworzy w tym samym miejscu drugi punkt kluczowy?",
    options: ["Gdy punkt leży na krawędzi okna", "Gdy inny kierunek ma min. 80% szczytu", "Gdy odległość euklidesowa jest mała", "Gdy słupek przekracza wartość 0,2"],
    correct: [1], explain: "Drugi punkt z drugą orientacją znacząco podnosi skuteczność dopasowań.", src: "W03, slajd 48", note: "W03-punkty-charakterystyczne" },

  { id: "W03-20", w: "W03", c: "sift-deskryptor", type: "single",
    q: "Skąd bierze się długość deskryptora SIFT?",
    options: ["4 x 4 obszary x 8 zakresów = 128", "16 obszarów x 4 sumy = 64", "256 par pikseli = 256 bitów", "36 koszyków x 4 = 144"],
    correct: [0], explain: "16 obszarów (4x4), w każdym histogram z 8 zakresami: 128 liczb. 64 to SURF, 256 bitów to ORB.", src: "W03, slajd 53", note: "W03-punkty-charakterystyczne" },

  { id: "W03-21", w: "W03", c: "sift-deskryptor", type: "single",
    q: "Po co słupki znormalizowanego deskryptora SIFT przycina się do 0,2?",
    options: ["By skrócić deskryptor do 64 liczb", "By ograniczyć wpływ odblasków", "By uniezależnić go od obrotu", "By zamienić go na ciąg bitów"],
    correct: [1], explain: "Przycięcie i ponowna normalizacja usuwają wysokie gradienty z nieliniowych zmian jasności, np. odblasków.", src: "W03, slajd 54", note: "W03-punkty-charakterystyczne" },

  { id: "W03-22", w: "W03", c: "surf-integral", type: "single",
    q: "Jaką wartość ma piksel w obrazie całkowym (integral image)?",
    options: ["Średnią jasność okna 9x9 wokół piksela", "Wyznacznik macierzy Hessego w pikselu", "Różnicę dwóch poziomów rozmycia Gaussa", "Sumę jasności pikseli w górę i na lewo"],
    correct: [3], explain: "IΣ(x, y) to suma I(i, j) dla i od 0 do x i j od 0 do y; zapis w Int32 lub więcej.", src: "W03, slajd 56", note: "W03-punkty-charakterystyczne" },

  { id: "W03-23", w: "W03", c: "surf-integral", type: "single",
    q: "Dlaczego SURF przy kolejnych oktawach nie zmniejsza obrazu?",
    options: ["Bo suma prostokąta z obrazu całkowego ma stały koszt", "Bo filtry pudełkowe działają tylko w skali 9x9", "Bo deskryptor ma zawsze tę samą długość 64", "Bo orientację wyznacza skan radarowy 60°"],
    correct: [0], explain: "Suma dowolnego prostokąta to 4 odczyty narożników, więc można tylko powiększać okno filtru.", src: "W03, slajd 57", note: "W03-punkty-charakterystyczne" },

  { id: "W03-24", w: "W03", c: "surf-hessian", type: "single",
    q: "Jak SURF wylicza wyznacznik macierzy Hessego z odpowiedzi filtrów pudełkowych?",
    options: ["det(H) = Dxx × Dyy − k × (Dxx + Dyy)²", "det(H) = Dxx + Dyy − 0,9 × Dxy", "det(H) = (Dxx − Dyy)² + 4 × Dxy²", "det(H) = Dxx × Dyy − (0,9 × Dxy)²"],
    correct: [3], explain: "Dla znalezionego narożnika wyznacznik jest zawsze dodatni; opcja z k przypomina odpowiedź Harrisa.", src: "W03, slajd 61", note: "W03-punkty-charakterystyczne" },

  { id: "W03-25", w: "W03", c: "orb", type: "single",
    q: "Jak w ORB wyznaczana jest orientacja punktu kluczowego?",
    options: ["Z najwyższego słupka histogramu 36 koszyków", "Ze środka ciężkości jasności w kole wokół punktu", "Ze skanu radarowego wycinkiem koła 60°", "Z mniejszej wartości własnej macierzy M"],
    correct: [1], explain: "Intensity Centroid: momenty m00, m10, m01 dają środek masy jasności przesunięty względem środka koła.", src: "W03, slajd 75", note: "W03-punkty-charakterystyczne" },
]});
