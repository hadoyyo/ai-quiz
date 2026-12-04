(window.QUIZ_DATA ||= []).push({ subject: "wizja", questions: [
  // ===== W02 — Podstawowe metody przetwarzania obrazów =====
  { id: "W02-01", w: "W02", c: "bezkontekstowe", type: "single",
    q: "Jak nazywa się przekształcenie, w którym wynik piksela zależy od wartości tej samej pozycji na kilku obrazach?",
    options: ["Monadyczne", "Splotowe", "Diadyczne", "Morfologiczne"],
    correct: [2], explain: "Diadyczne: kilka obrazów wejściowych, ta sama pozycja piksela. Monadyczne: tylko jeden piksel jednego obrazu.", src: "W02, slajd 6", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-02", w: "W02", c: "bezkontekstowe", type: "single",
    q: "Która operacja NIE jest przekształceniem bezkontekstowym?",
    options: ["Negatyw obrazu", "Korekcja gamma", "Progowanie binarne", "Rozmycie Gaussa"],
    correct: [3], explain: "Rozmycie Gaussa to splot: wynik zależy od sąsiedztwa piksela. Pozostałe zależą tylko od wartości samego piksela.", src: "W02, slajd 33", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-03", w: "W02", c: "lut", type: "single",
    q: "Na czym polega przyspieszenie przekształceń bezkontekstowych za pomocą Look-Up Table?",
    options: ["Na podziale obrazu na niezależne kafelki", "Na prekalkulacji wyniku dla każdej wartości", "Na rozkładzie maski na dwa wektory 1D", "Na przeniesieniu obrazu do dziedziny FFT"],
    correct: [1], explain: "LUT liczy wynik raz dla każdej możliwej wartości, a potem tylko odczytuje go z pamięci dla każdego piksela.", src: "W02, slajd 6", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-04", w: "W02", c: "bezkontekstowe-zastosowania", type: "single",
    q: "Które przekształcenie wykład wskazuje do wyświetlania obrazów HDR w zakresie 0–255?",
    options: ["Transformacja logarytmiczna", "Negatyw obrazu", "Maskowanie logiczne AND", "Odejmowanie obrazów"],
    correct: [0], explain: "Logarytm uwydatnia subtelne zmiany w niskich intensywnościach, które zwykłe skalowanie by spłaszczyło.", src: "W02, slajd 10", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-05", w: "W02", c: "bezkontekstowe-zastosowania", type: "single",
    q: "Kamera stoi nieruchomo i ma szybko wykrywać ruch w kadrze. Które proste przekształcenie wskazuje wykład?",
    options: ["Korekcja gamma", "Pseudo-kolorowanie", "Odejmowanie obrazów", "Rozciąganie histogramu"],
    correct: [2], explain: "Image Subtraction: jeśli po odjęciu kolejnych klatek pojawiają się duże wartości, wykryto ruch.", src: "W02, slajd 11", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-06", w: "W02", c: "ffc", type: "single",
    q: "Jakie dwa obrazy wzorcowe są potrzebne do kalibracji metodą Flat-Field Correction?",
    options: ["Obraz przed i po wyrównaniu histogramu", "Zasłonięty obiektyw i jednolita biała płaszczyzna", "Dwie kolejne klatki tej samej sceny", "Obraz wejściowy i obraz po negatywie"],
    correct: [1], explain: "Dark Frame (D) przy zasłoniętym obiektywie i Flat Field (F) jednolicie oświetlonej białej płaszczyzny.", src: "W02, slajd 15", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-07", w: "W02", c: "ffc", type: "single",
    q: "Która zależność opisuje korekcję FFC?",
    options: ["Iout = (Iin − D) · m / (F − D)", "Iout = (Iin − F) · m / (D − F)", "Iout = Iin · D / (F − m)", "Iout = (Iin + D) · (F − D) / m"],
    correct: [0], explain: "Od intensywności odejmuje się D, potem mnoży przez skaler G = m / (F − D).", src: "W02, slajd 16", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-08", w: "W02", c: "he", type: "single",
    q: "Jak w globalnym wyrównaniu histogramu liczy się nową intensywność poziomu k?",
    options: ["Ik = IMAX − k", "Ik = round(IMAX · pk)", "Ik = k · MAX / (Imax − Imin)", "Ik = round(IMAX · CDFk)"],
    correct: [3], explain: "Najpierw pk = nk/n, potem dystrybuanta CDFk (suma pi od 0 do k), na końcu mapowanie round(IMAX · CDFk).", src: "W02, slajd 23", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-09", w: "W02", c: "he", type: "single",
    q: "Co NIE jest wadą globalnego wyrównania histogramu według wykładu?",
    options: ["Łatwo o prześwietlenia i niedoświetlenia", "Wzmacnianie szumu w ciemnych obszarach", "Zmiana rozmiaru macierzy obrazu", "Artefakty plakatyzacji (banding)"],
    correct: [2], explain: "HE nie zmienia rozmiaru obrazu. Wady ze slajdu: prześwietlenia, wzmacnianie szumu i banding.", src: "W02, slajd 25", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-10", w: "W02", c: "clahe", type: "single",
    q: "Czym jest Clip Limit w metodzie CLAHE?",
    options: ["Maksymalną liczbą pikseli jednego poziomu w kafelku", "Rozmiarem kafelka, najczęściej 8x8 lub 16x16", "Progiem jasności oddzielającym obiekt od tła", "Promieniem koła maski w widmie amplitudy"],
    correct: [0], explain: "Clip Limit to krotność (2x, 3x) średniej liczby pikseli na poziom; słupki powyżej są przycinane.", src: "W02, slajd 27", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-11", w: "W02", c: "clahe", type: "single",
    q: "Skąd w CLAHE pochodzi dystrybuanta użyta do mapowania piksela wewnątrz obrazu?",
    options: ["Z jednego histogramu całego obrazu", "Z CDF kafelka, w którym leży piksel", "Z interpolacji biliniowej CDF 4 kafelków", "Z histogramu obrazu wzorcowego"],
    correct: [2], explain: "CDF kafelka nie jest używana wprost: dla każdego piksela interpoluje się CDF czterech sąsiednich kafelków.", src: "W02, slajd 29", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-12", w: "W02", c: "gradient-morf", type: "single",
    q: "Który gradient morfologiczny daje krawędź grubości 1 piksela leżącą tuż za krawędzią obiektu?",
    options: ["Podstawowy (dylatacja − erozja)", "Wewnętrzny (oryginał − erozja)", "Zewnętrzny (dylatacja − oryginał)", "Szarości (maksimum − minimum)"],
    correct: [2], explain: "Zewnętrzny: od obrazu rozszerzonego odejmuje się oryginał. Wewnętrzny daje krawędź wewnątrz obiektu, podstawowy ma 2 piksele.", src: "W02, slajd 72", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-13", w: "W02", c: "padding", type: "single",
    q: "Jaka strategia uzupełniania brzegu jest standardem w architekturach DL, np. PyTorch?",
    options: ["Border Reflect 101", "Clamp to edge", "Wrapping", "Zero-padding"],
    correct: [3], explain: "Zero-padding jest najprostszy i nie wymaga analizy obrazu; wadą jest skok jasności na brzegach.", src: "W02, slajd 37", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-14", w: "W02", c: "padding", type: "single",
    q: "Która strategia paddingu nie tworzy sztucznych krawędzi dla filtrów opartych na pochodnych?",
    options: ["Clamp to edge / replicate", "Border Reflect", "Zero-padding", "Border constant"],
    correct: [1], explain: "Odbicie lustrzane powiela nachylenie gradientu z odwróceniem kierunku: powstaje łagodna górka lub dolinka.", src: "W02, slajd 39", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-15", w: "W02", c: "padding", type: "single",
    q: "Obraz z analizy FFT jest periodyczny. Którą strategię brzegu wskazuje dla niego wykład?",
    options: ["Wrapping", "Valid Convolution", "Zero-padding", "Clamp to edge"],
    correct: [0], explain: "Wrapping traktuje obraz jak torus; stosowany głównie do periodycznych wyników analizy częstotliwościowej.", src: "W02, slajd 40", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-16", w: "W02", c: "separowalnosc", type: "single",
    q: "Kiedy filtr splotowy jest separowalny?",
    options: ["Gdy suma wag maski wynosi 1", "Gdy maska ma rozmiar 3x3", "Gdy jądro ma rząd równy 1", "Gdy wagi maski są całkowite"],
    correct: [2], explain: "Rząd 1 oznacza, że macierz to iloczyn wektora kolumnowego i wierszowego.", src: "W02, slajd 47", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-17", w: "W02", c: "separowalnosc", type: "single",
    q: "Jaka jest złożoność splotu maską separowalną o rozmiarze K rozłożoną na dwie maski 1D (obraz M x N)?",
    options: ["M · N · K²", "M · N · 2K", "M · N · K", "2 · M · N · K²"],
    correct: [1], explain: "Maska 2D daje M · N · K², dwie maski 1D tylko M · N · 2K.", src: "W02, slajd 46", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-18", w: "W02", c: "szum", type: "single",
    q: "Losowe piksele mają wartość 0 lub 255. Jakim filtrem wykład zaleca usuwać taki szum?",
    options: ["Filtrem Gaussa", "Filtrem Laplace'a", "Filtrem medianowym", "Filtrem Sobela"],
    correct: [2], explain: "To szum sól i pieprz; usuwa go mediana (nie jest splotem) lub jej warianty adaptacyjne.", src: "W02, slajd 52", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-19", w: "W02", c: "szum", type: "single",
    q: "Dlaczego filtr bilateralny nie rozmywa krawędzi tak jak filtr Gaussa?",
    options: ["Dużą wagę dają mu tylko piksele o podobnej jasności", "Używa stałych wag wspólnych dla całego obrazu", "Jest separowalny i działa w dwóch krokach 1D", "Liczy medianę zamiast średniej ważonej"],
    correct: [0], explain: "Piksele za krawędzią mają inną jasność, więc prawie nie wpływają na uśrednienie. Wagi liczone są dla każdego piksela osobno.", src: "W02, slajd 51", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-20", w: "W02", c: "fft-faza", type: "single",
    q: "Która część wyniku FFT odpowiada za krawędzie, kontury i lokalizację obiektów?",
    options: ["Widmo amplitudy", "Składowa stała", "Widmo fazy", "Część rzeczywista R"],
    correct: [2], explain: "Faza mówi, gdzie fale się spotykają; amplituda niesie energię, styl i tekstury.", src: "W02, slajd 57", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-21", w: "W02", c: "fft-faza", type: "single",
    q: "Za co według wykładu odpowiada widmo amplitudy?",
    options: ["Za lokalizację i geometrię obiektów", "Za ziarnistość, kontrast i tekstury", "Za przesunięcie fal w przestrzeni", "Za kontury i krawędzie obiektów"],
    correct: [1], explain: "Amplituda to energia fal: styl, ziarnistość, kontrast, orientacja wzorów. Położenie i krawędzie niesie faza.", src: "W02, slajd 56", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-22", w: "W02", c: "filtry-czestotliwosc", type: "single",
    q: "Jak zmieni się wynik filtru dolnoprzepustowego w widmie, gdy zmniejszy się promień koła maski?",
    options: ["Obraz będzie mniej rozmyty", "Zostaną tylko gwałtowne krawędzie", "Usunięte zostaną okresowe plamki", "Obraz będzie bardziej rozmyty"],
    correct: [3], explain: "Mniejsze koło przepuszcza mniej częstotliwości, więc rozmycie jest większe.", src: "W02, slajd 59", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-23", w: "W02", c: "filtry-czestotliwosc", type: "single",
    q: "Zdjęcie zrobiono przez siatkę i widać na nim powtarzalny wzór. Którą metodę spektralną wskazuje wykład?",
    options: ["Filtr selektywny (Notch)", "Dyskretną transformatę DCT", "Filtr dolnoprzepustowy", "Dekonwolucję z PSF"],
    correct: [0], explain: "Notch Filtering usuwa okresowe zakłócenia widoczne jako symetryczne plamki w widmie amplitudy.", src: "W02, slajd 61", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-24", w: "W02", c: "morfologia", type: "single",
    q: "Jaka jest kolejność operacji w otwarciu morfologicznym?",
    options: ["Dylatacja, potem erozja", "Erozja, potem dylatacja", "Dwie erozje pod rząd", "Erozja odjęta od dylatacji"],
    correct: [1], explain: "Otwarcie: erozja usuwa drobny szum, dylatacja przywraca rozmiar. Zamknięcie ma kolejność odwrotną.", src: "W02, slajd 69", note: "W02-przetwarzanie-obrazow" },

  { id: "W02-25", w: "W02", c: "morfologia", type: "single",
    q: "Obiekty na obrazie binarnym mają drobne szczeliny i otwory. Która operacja je zamknie bez zmiany wielkości obiektów?",
    options: ["Otwarcie", "Erozja", "Zamknięcie", "Gradient zewnętrzny"],
    correct: [2], explain: "Zamknięcie: dylatacja wypełnia szczeliny, erozja przywraca rozmiar obiektów.", src: "W02, slajd 70", note: "W02-przetwarzanie-obrazow" },
]});
