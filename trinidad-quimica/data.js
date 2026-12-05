const drugsData = [
  {
  slug: "lsd",
  name: "LSD",
  chemical: "Dietilamida del ácido lisérgico",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Lisergamida",                // Lisergamida | Triptamina | Feniletilamina | Entactógeno | etc.
  tier: "D",
  image: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
  description: "Psicodélico semisintético derivado del cornezuelo del centeno. Alterador profundo de la percepción sensorial, pensamiento abstracto, percepción del tiempo y límites del 'yo'. Produce geometría visual compleja, sinestesia y experiencias de disolución del ego a dosis elevadas.",
  mechanism: "Agonista parcial de los receptores de serotonina 5-HT₂₄ (responsable del efecto psicodélico principal), con modulación secundaria en receptores 5-HT₁₄, 5-HT₂꜀ y dopaminérgicos D₂.",
  
  // Dosis detalladas
  doses: {
    threshold: "10 - 20 µg (Microdosis)",
    low: "20 - 75 µg",
    medium: "75 - 150 µg (Dosis estándar)",
    high: "150 - 300 µg",
    heavy: "300+ µg (Disolución del ego)"
  },
  
  // Tiempos de acción
  duration: {
    onset: "30 - 90 min",
    peak: "2.5 - 5 horas",
    comeDown: "4 - 8 horas",
    total: "8 - 12+ horas"
  },
  
  // Precio estimado en España (2026)
  spainPrice: "5€ - 10€ por secante/gota (Dosis estándar 100-125 µg)",
  
  // Riesgos principales
  risks: [
    "Mal viaje (Crisis de ansiedad, paranoia o pánico agudo)",
    "HPPD (Trastorno de percepción persistente por alucinógenos)",
    "Desencadenamiento de psicosis latente o brotes en personas predispuestas",
    "Vasoconstricción leve, insomnio y midriasis (dilatación pupilar)"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: Litio (provoca convulsiones graves y fugas psicóticas), Tramadol (alto riesgo de convulsiones) y Cannabis (aumenta exponencialmente la paranoia y la confusión mental)."
},
  {
  slug: "psilocibina",
  name: "Psilocibina (Setas / Trufas)",
  chemical: "4-PO-DMT (Profármaco) / 4-HO-DMT (Psilocina)",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Triptamina",                // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "D",                             // Tier D = Riesgo físico y adictivo muy bajo
  image: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide psicodélico natural presente en más de 200 especies de hongos (como Psilocybe cubensis). Tras ser digerida, la psilocibina se desfosforila en psilocina, generando alteraciones visuales con patrones orgánicos y fluidos, introspección emocional profunda, cambios en la percepción del espacio-tiempo y conexión sintiente con el entorno.",
  mechanism: "Agonista principal de los receptores de serotonina 5-HT₂A y 5-HT₁A. Disminuye temporalmente la hiperactividad de la Red Neuronal por Defecto (DMN), permitiendo una hiperconectividad no habitual entre regiones cerebrales que normalmente no se comunican directamente.",
  
  // Dosis detalladas (Basadas en Psilocybe cubensis seca)
  doses: {
    threshold: "0.1g - 0.5g (Microdosis)",
    low: "0.5g - 1.5g",
    medium: "1.5g - 2.5g (Dosis estándar)",
    high: "2.5g - 4.5g",
    heavy: "4.5g+ (Dosis 'Heroica' / Disolución del ego)"
  },
  
  // Tiempos de acción
  duration: {
    onset: "20 - 50 min (Más rápido en infusión/Lemon Tek)",
    peak: "2 - 3 horas",
    comeDown: "1.5 - 2.5 horas",
    total: "4 - 7 horas"
  },
  
  // Precio estimado en España
  spainPrice: "10€ - 15€ por dosis estándar (2g-2.5g secas o ración de trufas) / Panes de cultivo: 30€ - 40€",
  
  // Riesgos principales
  risks: [
    "Mal viaje (Ansiedad intensa, paranoia o bucles de pensamiento obsesivo)",
    "Náuseas y malestar estomacal durante la fase de subida",
    "Desencadenamiento de brotes psicóticos latentes en personas con antecedentes genéticos",
    "Pérdida temporal de coordinación motora y desorientación espacial"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: Litio (alto riesgo de convulsiones y episodios psicóticos graves), Tramadol (riesgo convulsivo) e IMAOs (potencian la intensidad de forma impredecible). El Cannabis aumenta significativamente el riesgo de confusión y pánico."
},
  {
  slug: "dmt",
  name: "DMT",
  chemical: "N,N-Dimetiltriptamina",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Triptamina",                // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "D",                             // Tier D = Riesgo físico y adictivo muy bajo
  image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide psicodélico de la familia de las triptaminas presente de forma natural en numerosas plantas (como Mimosa hostilis o Psychotria viridis) y en el cuerpo humano. Cuando se vaporiza en su forma libre (freebase), produce una ruptura casi instantánea de la realidad ('breakthrough'), geometría hiperdimensional compleja, visión de paisajes alienígenas e interacción con 'entidades', todo en una experiencia sumamente breve pero inmersiva.",
  mechanism: "Agonista potente no selectivo de los receptores de serotonina 5-HT₂A, 5-HT₁A y 5-HT₂C, con interacción directa en receptores sigma-1 implicados en la plasticidad neuronal y neuroprotección.",
  
  // Dosis detalladas (Vaporizado / Fumado en base libre)
  doses: {
    threshold: "2 - 5 mg",
    low: "5 - 15 mg",
    medium: "15 - 30 mg (Dosis estándar / Ruptura ligera)",
    high: "30 - 45 mg (Breakthrough completo)",
    heavy: "50+ mg (Riesgo de 'blackout' o amnesia por sobre-dosificación)"
  },
  
  // Tiempos de acción (Vaporizado)
  duration: {
    onset: "5 - 15 segundos",
    peak: "3 - 6 minutos",
    comeDown: "5 - 10 minutos",
    total: "15 - 25 minutos"
  },
  
  // Precio estimado en España
  spainPrice: "15€ - 25€ por dosis de breakthrough (30-40 mg) / 80€ - 120€ por gramo en cristal",
  
  // Riesgos principales
  risks: [
    "Shock o desestabilización psicológica debido a la inmediatez e extrema intensidad del efecto",
    "Pérdida total del control motor y disociación del entorno corporal durante el pico",
    "Aumento brusco de la frecuencia cardíaca y la presión arterial",
    "Riesgo de broncoaspiración si se produce vómito en estado de inconsciencia (requiere cuidador/sitter)"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: Inhibidores de la MAO / IMAOs sintéticos (riesgo de síndrome serotoninérgico grave y crisis hipertensiva mortal si no está preparado minuciosamente como en la Ayahuasca), Litio, Tramadol y Estimulantes intensos."
},
  {
  slug: "2c-b",
  name: "2C-B",
  chemical: "4-bromo-2,5-dimetoxifeniletilamina (Nexus)",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Feniletilamina",             // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "D",                             // Tier D = Riesgo físico y adictivo muy bajo
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Psicodélico y entactógeno sintético sintetizado por Alexander Shulgin en 1974. A dosis bajas ofrece efectos estimulantes y de mayor empatía o sensibilidad táctil (similares a rasgos del MDMA), mientras que a dosis medias-altas desencadena geometría visual vibrante, modificación del color y patrones vivos, manteniendo una notable claridad mental en comparación con otros psicodélicos.",
  mechanism: "Agonista parcial de alta afinidad en los receptores de serotonina 5-HT₂A y 5-HT₂C, con modulación secundaria en la liberación e inhibición de recaptación de noradrenalina y dopamina.",
  
  // Dosis detalladas (Vía Oral)
  doses: {
    threshold: "2 - 5 mg",
    low: "5 - 12 mg",
    medium: "12 - 22 mg (Dosis estándar oral)",
    high: "22 - 35 mg",
    heavy: "35+ mg (Geometría visual intensa y sobrecarga sensorial)"
  },
  
  // Tiempos de acción (Vía Oral)
  duration: {
    onset: "45 - 90 min (Afectado fuertemente si se ha comido recientemente)",
    peak: "2 - 4 horas",
    comeDown: "1 - 2 horas",
    total: "4 - 8 horas"
  },
  
  // Precio estimado en España
  spainPrice: "10€ - 15€ por comprimido/pastilla (15-20 mg) / 60€ - 90€ por gramo en polvo puro",
  
  // Riesgos principales
  risks: [
    "Curva de dosis-respuesta empinada (un incremento de solo 3-5 mg cambia drásticamente la intensidad)",
    "Carga corporal o 'body load' (náuseas en la subida, tensión muscular y temblores leve-moderados)",
    "Confusión con el 'Tusi/Coca Rosa' (el Tusi comercial suele ser una mezcla impredecible de ketamina, MDMA y cafeína, rara vez contiene 2C-B auténtico)",
    "Insomnio y leve vasoconstricción periférica"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: Litio (alto riesgo de convulsiones y fugas psicóticas), Tramadol, IMAOs y Estimulantes potentes (aumentan peligrosamente la tensión arterial y la frecuencia cardíaca)."
},
  {
  slug: "mescalina",
  name: "Mescalina",
  chemical: "3,4,5-trimetoxifenetilamina",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Feniletilamina",             // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "D",                             // Tier D = Riesgo físico y adictivo muy bajo
  image: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide psicodélico natural de la familia de las feniletilaminas presente en cactáceas como el Peyote (Lophophora williamsii) y el San Pedro (Echinopsis pachanoi), además de producirse por síntesis. Fue uno de los primeros psicodélicos estudiados en Occidente. Produce visiones geométricas de tonos cálidos y orgánicos, conexión con la naturaleza, introspección filosófica y una marcada alteración de la sensibilidad corporal.",
  mechanism: "Agonista no selectivo de los receptores de serotonina, actuando principalmente sobre los receptores 5-HT₂A y 5-HT₂C. Posee también cierta afinidad por receptores dopaminérgicos y noradrenérgicos debido a su estructura feniletilamínica.",
  
  // Dosis detalladas (Calculadas en hidrocloruro de mescalina pura / Mescaline HCl)
  doses: {
    threshold: "100 mg",
    low: "100 - 200 mg",
    medium: "200 - 400 mg (Dosis estándar oral)",
    high: "400 - 600 mg",
    heavy: "600+ mg (Experiencia mística/introspectiva muy intensa)"
  },
  
  // Tiempos de acción
  duration: {
    onset: "45 - 120 min (Proceso de subida lenta y purga inicial)",
    peak: "3 - 5 horas",
    comeDown: "3 - 5 horas",
    total: "8 - 14 horas"
  },
  
  // Precio estimado en España
  spainPrice: "15€ - 25€ por dosis estándar (corte de cactus San Pedro/Peyote o extracto) / 70€ - 100€ por gramo en cristal puro",
  
  // Riesgos principales
  risks: [
    "Náuseas severas y vómito ('purga') en la fase de subida debido a la digestión de la materia vegetal o estimulación gástrica",
    "Duración sumamente prolongada que puede derivar en agotamiento físico o mental",
    "Aumento de la frecuencia cardíaca, presión arterial y temperatura corporal",
    "Desencadenamiento de brotes psicóticos latentes en personas con predisposición genético-psiquiátrica"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: Litio (alto riesgo de convulsiones y fugas psicóticas), Tramadol (riesgo de convulsiones), IMAOs (aumentan la toxicidad y presión arterial de forma peligrosa) y Estimulantes potentes."
},
  {
  slug: "mdma",
  name: "MDMA (Éxtasis / Cristal)",
  chemical: "3,4-metilendioximetanfetamina",
  category: "Estimulante",
  subtype: "Entactógeno / Empatógeno (Feniletilamina / Anfetamina substituida)",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Sustancia entactógena y empatógena de la familia de las feniletilaminas y anfetaminas substituidas. Produce una marcada sensación de conexión emocional, empatía profunda, euforia, extroversión y mayor sensibilidad sensorial. Requiere espaciar estrictamente los consumos (regla de las 6 a 8 semanas como mínimo, idealmente 3 meses) para permitir la regeneración de las reservas cerebrales de serotonina y mitigar el riesgo neurotóxico.",
  mechanism: "Invierte la acción de los transportadores vesiculares y de recaptación (principalmente SERT, y en menor medida DAT y NET), provocando una liberación masiva de serotonina, dopamina y noradrenalina a la hendidura sináptica. Estimula además de forma directa la secreción de oxitocina (responsable de la empatía y afectividad) y vasopresina (hormona antidiurética).",
  doses: {
    threshold: "30 - 40 mg",
    low: "40 - 75 mg",
    medium: "75 - 125 mg (o pauta orientativa de 1.5 mg por kg de peso corporal)",
    high: "125 - 175 mg",
    heavy: "175+ mg (Aumento drástico del riesgo neurotóxico, hipertermia severa, bruxismo e insomnio prolongado)"
  },
  duration: {
    onset: "20 - 60 minutos (Vía oral)",
    peak: "2 - 3 horas",
    comeDown: "1 - 2 horas",
    total: "3 - 6 horas (Efectos residuales y dificultad para dormir hasta 12 horas)"
  },
  spainPrice: "40€ - 60€ / gramo (cristal) | 8€ - 12€ / pastilla (éxtasis)",
  risks: [
    "Golpe de calor e hipertermia severa en entornos cerrados, calurosos o bailando de forma prolongada",
    "Hiponatremia (intoxicación por agua/falta de sales al beber exceso de agua sin reponer electrolitos)",
    "Neurotoxicidad serotoninérgica y agotamiento de los depósitos de neurotransmisores por uso frecuente",
    "Bajón anímico, labilidad emocional y depresión en los días posteriores ('Tuesday blues')",
    "Bruxismo agudo, tensión mandibular severa, hipertonía muscular y trismo"
  ],
  deadlyMix: "MORTAL / CRÍTICO: MAOIs (Inhibidores de la Monoaminooxidasa) y antidepresivos ISRS/IRSN (Riesgo extremo de Síndrome Serotoninérgico mortal). La combinación con otros estimulantes (Cocaína, Anfetaminas) o DXM/Tramadol dispara el riesgo de sobrecarga cardíaca, arritmias e hipertermia."
},
  {
  slug: "ketamina",
  name: "Ketamina (Keta / Special K)",
  chemical: "2-(2-clorofenil)-2-(metilamino)ciclohexan-1-ona",
  category: "Disociativa",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Arilciclohexilamina",       // Lisergamida | Triptamina | Feniletilamina | Arilciclohexilamina | etc.
  tier: "B",                             // Tier C = Riesgo moderado (dependencia psicológica, tolerancia rápida y daño urinario)
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Anestésico disociativo sintético desarrollado en la década de 1960. A dosis bajas y moderadas produce una leve euforia, ligera intoxicación motora similar al alcohol y sensación de flotabilidad. A dosis altas desconecta la percepción sensorial del cerebro, introduciendo al usuario en el 'K-Hole', un estado de disociación profunda mente-cuerpo.",
  mechanism: "Antagonista no competitivo de los receptores NMDA de glutamato. Bloquea la señalización sináptica en la red talamocortical, inhibiendo la transmisión de señales sensoriales al córtex cerebral.",
  
  // Dosis detalladas (Vía Insuflada / Esnifada)
  doses: {
    threshold: "10 - 15 mg",
    low: "15 - 30 mg",
    medium: "30 - 75 mg (Dosis estándar)",
    high: "75 - 150 mg (Entrada progresiva al K-Hole)",
    heavy: "150+ mg (K-Hole profundo / disociación completa)"
  },
  
  // Tiempos de acción (Vía Insuflada)
  duration: {
    onset: "5 - 15 minutos",
    peak: "20 - 50 minutos",
    comeDown: "30 - 45 minutos",
    total: "1 - 2 horas"
  },
  
  // Precio estimado en España
  spainPrice: "30€ - 50€ por gramo (polvo/cristal)",
  
  // Riesgos principales
  risks: [
    "Cistitis por ketamina y daño celular irreversible en la vejiga/vías urinarias por uso continuado o crónico",
    "Pérdida total del control motor, caídas y traumatismos graves durante la disociación (K-Hole)",
    "Alto potencial de adicción psicológica y tolerancia de desarrollo rápido",
    "Depresión respiratoria si se combina con otros depresores del sistema nervioso central"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL / EXTREMADAMENTE PELIGROSO: Alcohol, GHB/GBL, Benzodiacepinas u Opiáceos. La combinación de depresores multiplica el riesgo de asfixia por aspiración de vómito, paro respiratorio y coma."
},
  
  {
  slug: "ayahuasca",
  name: "Ayahuasca",
  chemical: "DMT (Dimetiltriptamina) + Harmalina / Harmina (IMAO)",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Triptamina + IMAO",          // Lisergamida | Triptamina | Feniletilamina | Entactógeno | etc.
  tier: "C",                             // Tier D = Toxicidad física nula y sin adicción (requiere precaución extrema por interacciones farmacológicas del IMAO)
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Brebaje enteógeno tradicional amazónico preparado mediante la cocción prolongada de la liana Banisteriopsis caapi (que aporta inhibidores de la MAO) junto a las hojas de Psychotria viridis o Diplopterys cabrerana (que aportan DMT). Induce visiones complejas, introspección emocional profunda y procesos catárticos de purga dentro de contextos rituales o terapéuticos.",
  mechanism: "Los alcaloides beta-carbolinas de la liana inhiben temporalmente la enzima digestiva Monoaminooxidasa (MAO-A), permitiendo que el DMT oral no sea degradado en el tracto gastrointestinal y atraviese la barrera hematoencefálica para activar masivamente los receptores de serotonina 5-HT₂A.",
  
  // Dosis detalladas (Brebaje tradicional)
  doses: {
    threshold: "20 - 30 ml",
    low: "30 - 50 ml",
    medium: "50 - 100 ml (Dosis ceremonial estándar)",
    high: "100 - 150 ml",
    heavy: "150+ ml (Proceso visionario e introspectivo de extrema intensidad)"
  },
  
  // Tiempos de acción
  duration: {
    onset: "30 - 60 minutos",
    peak: "2 - 4 horas",
    comeDown: "1 - 2 horas",
    total: "4 - 8 horas"
  },
  
  // Precio estimado en España
  spainPrice: "60€ - 150€ por sesión/retiro ceremonial (no suele venderse como sustancia aislada de mercado)",
  
  // Riesgos principales
  risks: [
    "Purga gastrointestinal intensa (vómitos severos y diarrea habituales como parte de la experiencia)",
    "Riesgo de Síndrome Serotoninérgico mortal si no se respeta la abstinencia estricta de ciertos medicamentos y drogas",
    "Crisis hipertensiva grave si se ingieren alimentos ricos en tiramina previamente",
    "Desestabilización psicológica severa o brotes psicóticos en personas con patología mental latente"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL: Antidepresivos (ISRS, IRNS, Tricíclicos), MDMA, Anfetaminas, Tramadol, Dextrometorfano (DXM), Descongestionantes y Estimulantes. La inhibición de la MAO impide la eliminación de monoaminas provocando toxicidad letal."
},
  {
  slug: "5-meo-dmt",
  name: "5-MeO-DMT (Sapo Bufo / Molem)",
  chemical: "5-metoxi-N,N-dimetiltriptamina",
  category: "Psicodélica",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Triptamina",                // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "C",                             // Tier D = Riesgo físico y adictivo muy bajo (precaución extrema en administración)
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Potente psicodélico de la familia de las triptaminas encontrado en las glándulas del sapo Incilius alvarius (Bufo alvarius) y en diversas plantas, además de producirse por síntesis. A diferencia del N,N-DMT (que produce geometría visual compleja), el 5-MeO-DMT produce una disolución radical del ego, sensación de unificación no-dual ('vacío/luz blanca') e inmersión total sin foco visual definido.",
  mechanism: "Agonista no selectivo de alta afinidad en los receptores de serotonina 5-HT₁A y 5-HT₂A. Su acción sobre el receptor 5-HT₁A es significativamente mayor que la de otros psicodélicos, provocando la rápida supresión de la consciencia individual y del sentido del yo.",
  
  // Dosis detalladas (Vaporizado / Base libre o Veneno seco de Bufo alvarius)
  doses: {
    threshold: "1 - 3 mg (Sintético) / 10 mg (Bufo)",
    low: "3 - 6 mg (Sintético) / 10 - 20 mg (Bufo)",
    medium: "6 - 12 mg (Sintético) / 20 - 40 mg (Bufo - Dosis estándar)",
    high: "12 - 20 mg (Sintético) / 40 - 60 mg (Bufo - Breakthrough completo)",
    heavy: "20+ mg (Sintético) / 60+ mg (Bufo - Riesgo de amnesia, apnea o sobrecarga psíquica)"
  },
  
  // Tiempos de acción (Vaporizado)
  duration: {
    onset: "5 - 15 segundos",
    peak: "5 - 15 minutos",
    comeDown: "10 - 20 minutos",
    total: "30 - 45 minutos (Efectos residuales/integración durante varias horas)"
  },
  
  // Precio estimado en España
  spainPrice: "80€ - 150€ por sesión/retiro ceremonial guiado / 100€ - 150€ por gramo sintético (muy raro en mercado informal)",
  
  // Riesgos principales
  risks: [
    "Depresión o parálisis respiratoria temporal durante la fase de pico si se exceden dosis",
    "Pérdida total del control motor, convulsiones musculares bruscas y riesgo de broncoaspiración por vómito (requiere cuidador/sitter obligatorio)",
    "Aumento repentino y drástico de la presión arterial y frecuencia cardíaca",
    "Trastorno de Estrés Postraumático (TEPT) o reactivaciones nocturnas ('reactivaciones/flashbacks') en días/semanas posteriores si la experiencia no es integrada"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL / CRÍTICO: Inhibidores de la MAO (IMAOs/Ayahuasca) producen toxicidad fatal por acumulación de serotonina. Igualmente peligroso con Antidepresivos (ISRS, IRNS), Tramadol, MDMA, DXM y Estimulantes intensos."
},
  {
  slug: "mda",
  name: "MDA (Sass / Tenanfetamina)",
  chemical: "3,4-metilendioxianfetamina",
  category: "Estimulante",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Entactógeno / Empatógeno",    // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "A",                             // Tier C = Riesgo moderado (mayor neurotoxicidad que el MDMA)
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Sustancia entactógena y psicodélica de la familia de las anfetaminas sustituidas, molécula madre del MDMA y metabolito directo de este en el organismo. A diferencia del MDMA, produce una estimulación más prolongada, mayor empatía física, y marcadas alucinaciones o distorsiones geométricas en la visión debido a su mayor afinidad por los receptores de serotonina.",
  mechanism: "Liberador masivo e inhibidor de la recaptación de serotonina, dopamina y noradrenalina a través de la inversión de transportadores (SERT, DAT y NET). A diferencia del MDMA, actúa además como agonista directo con mayor potencia en el receptor de serotonina 5-HT₂A, lo que desencadena sus marcados efectos psicodélicos y alucinatorios.",
  
  // Dosis detalladas (Vía Oral)
  doses: {
    threshold: "15 - 30 mg",
    low: "30 - 60 mg",
    medium: "60 - 100 mg (Dosis estándar oral)",
    high: "100 - 145 mg",
    heavy: "145+ mg (Elevado riesgo de neurotoxicidad, hipertermia y alucinaciones intensas)"
  },
  
  // Tiempos de acción
  duration: {
    onset: "30 - 90 minutos",
    peak: "2 - 4 horas",
    comeDown: "2 - 4 horas",
    total: "6 - 10 horas"
  },
  
  // Precio estimado en España
  spainPrice: "40€ - 60€ por gramo en cristal / 10€ - 15€ por pastilla (a menudo vendido o confundido con MDMA)",
  
  // Riesgos principales
  risks: [
    "Mayor neurotoxicidad sobre las neuronas serotoninérgicas en comparación con el MDMA",
    "Hipertermia y golpe de calor grave en ambientes calurosos o de baile intensivo",
    "Bruxismo agudo, tensión mandibular severa y contracción muscular involuntaria",
    "Aumento significativo de la presión arterial y frecuencia cardíaca",
    "Bajón anímico / depresión severa prolongada durante varios días debido al agotamiento profundo de serotonina"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "CRÍTICO: IMAOs (Inhibidores de la MAO - riesgo de Síndrome Serotoninérgico mortal), Estimulantes potentes (Cocaína, Anfetaminas - riesgo de arritmias e hipertermia), Tramadol, DXM y Antidepresivos ISRS/IRNS."
},
  {
  slug: "anfetamina",
  name: "Anfetamina (Speed / Sulfato)",
  chemical: "1-fenilpropan-2-amina (Racémico d- y l-anfetamina)",
  category: "Estimulante",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Feniletilamina",             // Lisergamida | Triptamina | Feniletilamina | Entactógeno | Opiáceo | etc.
  tier: "A",                             // Tier B = Riesgo moderado-alto (dependencia psíquica y sobrecarga cardiovascular)
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Estimulante potente del sistema nervioso central de la familia de las feniletilaminas. Aumenta drásticamente el estado de alerta, la concentración, la resistencia física y la autoconfianza, suprimiendo la sensación de fatiga, el sueño y el apetito. Se presenta habitualmente en forma de polvo o pasta (sulfato de anfetamina).",
  mechanism: "Inhibidor de la recaptación e inductor de la liberación masiva de dopamina y noradrenalina mediante la inversión de los transportadores DAT y NET, además de inhibir el almacenamiento en las vesículas monoaminérgicas a través de VMAT2.",
  
  // Dosis detalladas (Vía Insuflada / Oral de sulfato puro)
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 15 mg",
    medium: "15 - 30 mg (Dosis estándar)",
    high: "30 - 65 mg",
    heavy: "65+ mg (Alto riesgo de paranoia, arritmias y colapso cardiovascular)"
  },
  
  // Tiempos de acción (Vía Insuflada)
  duration: {
    onset: "5 - 15 minutos (Oral: 30 - 60 min)",
    peak: "1.5 - 3 horas",
    comeDown: "2 - 4 horas",
    total: "4 - 8 horas (Efectos residuales de insomnio hasta 12+ horas)"
  },
  
  // Precio estimado en España
  spainPrice: "10€ - 20€ por gramo (polvo o pasta)",
  
  // Riesgos principales
  risks: [
    "Psicosis anfetamínica (paranoia, alucinaciones auditivas/visuales y delirios de persecución tras consumo continuado o privación de sueño)",
    "Alta dependencia psicológica, tolerancia rápida y fuerte 'craving' (deseo compulsivo de re-dosificar)",
    "Cardiotoxicidad: Taquicardia, hipertensión arterial severa, arritmias y riesgo de infarto",
    "Bruxismo agudo, deshidratación, pérdida rápida de peso e insomnio crónico",
    "Bajón severo ('comedown') caracterizado por anhedonia, irritabilidad y depresión"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL / CRÍTICO: IMAOs (Riesgo de crisis hipertensiva mortal y accidente cerebrovascular). Altamente peligroso con otros Estimulantes (Cocaína, MDMA - sobredosis cardiovascular) y Alcohol/Depresores (enmascara la embriaguez aumentando el riesgo de intoxicación etílica letal)."
},
  {
  slug: "cocaina",
  name: "Cocaína",
  chemical: "Benzoilmetilecgonina",
  category: "Estimulante",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Tropano",                    // Lisergamida | Triptamina | Feniletilamina | Tropano | etc.
  tier: "A",                             // Tier B = Riesgo moderado-alto (alto potencial adictivo y cardiotoxicidad)
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide tropánico estimulante extraído de las hojas de la planta de coca (Erythroxylum coca). Produce una euforia intensa y de corta duración, incremento de la energía, falsa sensación de claridad mental, hipervigilancia y supresión del cansancio y el apetito. Su uso repetido genera un ciclo compulsivo de consumo ('craving') muy marcado.",
  mechanism: "Inhibidor potente de la recaptación de los neurotransmisores monoaminérgicos al unirse competitivamente a los transportadores de dopamina (DAT), serotonina (SERT) y noradrenalina (NET), provocando una acumulación masiva de dopamina en el espacio sináptico del sistema de recompensa cerebral.",
  
  // Dosis detalladas (Vía Insuflada / Esnifada - Dependiendo de la pureza)
  doses: {
    threshold: "10 - 20 mg",
    low: "20 - 50 mg",
    medium: "50 - 100 mg (Dosis estándar)",
    high: "100 - 150 mg",
    heavy: "150+ mg (Alto riesgo de sobredosis, taquicardia severa y ataques de pánico)"
  },
  
  // Tiempos de acción (Vía Insuflada)
  duration: {
    onset: "1 - 3 minutos",
    peak: "15 - 30 minutos",
    comeDown: "30 - 60 minutos",
    total: "1 - 2 horas (Con un fuerte deseo de re-dosificar tras el declive)"
  },
  
  // Precio estimado en España
  spainPrice: "50€ - 70€ por gramo (en la calle, con pureza muy variable)",
  
  // Riesgos principales
  risks: [
    "Altísimo potencial de dependencia psicológica y compulsión por repetir las tomas ('craving')",
    "Cardiotoxicidad aguda: Riesgo elevado de infarto agudo de miocardio, arritmias ventriculares y accidentes cerebrovasculares (ictus) incluso en personas jóvenes",
    "Necrosis y perforación del tabique nasal por el uso continuo de la vía insuflada",
    "Psicosis paranoide cocainica, agitación extrema y ansiedad severa tras consumos prolongados (binges)",
    "Contaminación frecuente en el mercado negro con sustancias de corte peligrosas (como levamisol)"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL / CRÍTICO: Alcohol (al combinarse en el hígado metaboliza en *cocaetilena*, una sustancia altamente tóxica y cardiotóxica que multiplica el riesgo de muerte súbita). Igualmente letal con IMAOs, Opioides (riesgo extremo de sobredosis cruzada, como el *speedball*) y otros Estimulantes potentes."
},
  {
  slug: "3-mmc",
  name: "3-MMC (Metaphedrone / 3-Metilmetcatinona)",
  chemical: "1-(3-metilfenil)-2-(metilamino)propan-1-ona",
  category: "Estimulante",               // Estimulante | Depresora | Psicodélica | Cannabinoide | Disociativa
  subtype: "Catinona sintética",         // Lisergamida | Triptamina | Feniletilamina | Catinona sintética | etc.
  tier: "A",                             // Tier B = Riesgo moderado-alto (potencial de adicción elevado y craving intenso)
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Catinona sintética análoga a la mefedrona (4-MMC). Produce una estimulación eufórica intensa combinada con empatía, sociabilidad y agudeza sensorial. Posee un ciclo de acción rápido y un patrón de consumo compulsivo ('craving') muy marcado, lo que dificulta enormemente espaciar las dosis una vez iniciado el consumo.",
  mechanism: "Inhibidor de la recaptación e inductor de la liberación masiva de dopamina, serotonina y noradrenalina mediante la interacción con sus respectivos transportadores (DAT, SERT y NET), con una mayor afinidad relativa hacia los sistemas dopaminérgicos y noradrenérgicos.",
  
  // Dosis detalladas (Vía Insuflada / Oral)
  doses: {
    threshold: "15 - 30 mg",
    low: "30 - 75 mg",
    medium: "75 - 150 mg (Dosis estándar oral / Insuflar con precaución y menor cantidad)",
    high: "150 - 250 mg",
    heavy: "250+ mg (Alto riesgo de taquicardia severa, paranoia, hiperestimulación y colapso)"
  },
  
  // Tiempos de acción (Vía Oral / Insuflada)
  duration: {
    onset: "Oral: 15 - 45 min | Insuflado: 5 - 15 min",
    peak: "1 - 2 horas",
    comeDown: "1 - 2 horas",
    total: "3 - 6 horas (con efectos residuales de estimulación e insomnio)"
  },
  
  // Precio estimado en España
  spainPrice: "25€ - 45€ por gramo (cristal/polvo)",
  
  // Riesgos principales
  risks: [
    "Altísimo poder adictivo psicológico y comportamiento de re-dosis compulsiva ('craving') difícil de controlar",
    "Cardiotoxicidad aguda: Taquicardia extrema, vasoconstricción, picos graves de presión arterial y riesgo de arritmias",
    "Neurotoxicidad serotoninérgica y dopaminérgica, con episodios de bajón anímico severo, apatía y fatiga los días posteriores",
    "Bruxismo intenso, deshidratación, hipertermia e insomnio prolongado",
    "Riesgo de episodios psicóticos agudos, ansiedad extrema y paranoia tras binges (sesiones largas sin dormir)"
  ],
  
  // Mezclas peligrosas
  deadlyMix: "MORTAL / CRÍTICO: IMAOs (Riesgo letal de Síndrome Serotoninérgico y crisis hipertensiva). Altamente peligroso con otros Estimulantes (Cocaína, MDMA, Anfetaminas - sobrecarga cardiovascular severa) y con Alcohol o Depresores."
},
  {
  slug: "mefedrona",
  name: "Mefedrona (4-MMC / Meow Meow)",
  chemical: "4-metilmetcatinona",
  category: "Estimulante",
  subtype: "Catinona sintética",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Catinona sintética sustituida con efectos mixtos estimulantes y entactógenos muy potentes. Produce una euforia social e intensificación sensorial extremadamente alta, acompañada de un patrón de consumo compulsivo ('craving') muy superior al de otras sustancias similares.",
  mechanism: "Induce una liberación masiva y bloquea la recaptación de dopamina, serotonina y noradrenalina a través de los transportadores DAT, SERT y NET, con una velocidad de acción y potencia muy elevadas en el sistema de recompensa.",
  doses: {
    threshold: "15 - 30 mg",
    low: "30 - 75 mg",
    medium: "75 - 150 mg (Dosis estándar oral)",
    high: "150 - 250 mg",
    heavy: "250+ mg (Riesgo severo de taquicardia, sobreestimulación y neurotoxicidad)"
  },
  duration: {
    onset: "Oral: 15 - 30 min | Insuflado: 5 - 10 min",
    peak: "1 - 1.5 horas",
    comeDown: "1 - 2 horas",
    total: "2 - 4 horas (con fuerte tendencia a re-dosificar)"
  },
  spainPrice: "30€ - 50€ por gramo",
  risks: [
    "Poder adictivo psicológico devastador con impulsividad incontrolable para re-dosificar",
    "Vasoconstricción severa, coloración azulada en extremidades, taquicardia extrema y riesgo cardiovascular agudo",
    "Agotamiento profundo de neurotransmisores, generando bajones y depresión severa ('suicide tuesday')",
    "Bruxismo extremo, hipertermia y daño renal/hepático por consumo crónico"
  ],
  deadlyMix: "MORTAL / CRÍTICO: IMAOs (Síndrome Serotoninérgico y crisis hipertensiva letal). Combinado con otros estimulantes (Cocaína, MDMA, Anfetaminas) multiplica drásticamente el riesgo de colapso cardiovascular y parada cardíaca."
},
{
  slug: "metilfenidato",
  name: "Metilfenidato (Ritalina / Concerta)",
  chemical: "Clorhidrato de metilfenidato",
  category: "Estimulante",
  subtype: "Fenilpiperidina",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco estimulante del sistema nervioso central recetado principalmente para el Trastorno por Déficit de Atención e Hiperactividad (TDAH). Incrementa la concentración, la atención y la alerta mental, reduciendo la fatiga y el apetito.",
  mechanism: "Inhibidor de la recaptación de dopamina (DAT) y noradrenalina (NET) al unirse a los transportadores presinápticos, aumentando la disponibilidad de ambos neurotransmisores en la corteza prefrontal.",
  doses: {
    threshold: "5 - 10 mg",
    low: "10 - 20 mg",
    medium: "20 - 40 mg (Dosis clínica estándar)",
    high: "40 - 60 mg",
    heavy: "60+ mg (Riesgo alto de taquicardia, ansiedad extrema y psicosis)"
  },
  duration: {
    onset: "Liberación inmediata: 20 - 30 min | Liberación prolongada: 60 - 90 min",
    peak: "1 - 3 horas",
    comeDown: "2 - 4 horas",
    total: "Liberación inmediata: 3 - 5 horas | Liberación prolongada: 8 - 12 horas"
  },
  spainPrice: "Receta médica obligatoria (Precio regulado por la Seguridad Social / ~5€ - 25€ caja)",
  risks: [
    "Tolerancia rápida y dependencia psicológica en usos recreativos o dosis elevadas",
    "Ansiedad, ataques de pánico, irritabilidad y taquicardia sinusal",
    "Supresión del apetito y pérdida de peso severa con insomnio prolongado",
    "Psicosis paranoide en abusos continuados o vías de administración alteradas (triturado/fumado/inyectado)"
  ],
  deadlyMix: "MORTAL: IMAOs (Crisis hipertensiva severa). Peligroso con alcohol (enmascara la borrachera y aumenta la toxicidad cardiovascular) y otros estimulantes potentes."
},
{
  slug: "modafinilo",
  name: "Modafinilo (Modalert / Provigil)",
  chemical: "2-[(difenilmetil)sulfinil]acetamida",
  category: "Estimulante",
  subtype: "Eugeroico",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Eugeroico o promotor de la vigilia utilizado clínicamente para tratar la narcolepsia, la apnea del sueño y la somnolencia diurna excesiva. Mantiene un estado de alerta limpia y sostenida sin la euforia intensa, el nerviosismo o el bajón brusco característicos de las anfetaminas clásicas.",
  mechanism: "Inhibidor débil de la recaptación de dopamina (DAT) e inductor indirecto de la liberación de histamina en el hipotálamo, además de modular los sistemas de orexina/hipocretina, GABA y glutamato.",
  doses: {
    threshold: "50 mg",
    low: "50 - 100 mg",
    medium: "100 - 200 mg (Dosis estándar terapéutica)",
    high: "200 - 400 mg",
    heavy: "400+ mg (Aumento de efectos secundarios como cefalea e insomnio severo)"
  },
  duration: {
    onset: "30 - 60 minutos",
    peak: "2 - 4 horas",
    comeDown: "4 - 6 horas",
    total: "12 - 15 horas (Larga duración con dificultad para conciliar el sueño)"
  },
  spainPrice: "Receta médica obligatoria (~30€ - 60€ caja en farmacia)",
  risks: [
    "Insomnio prolongado e incapacidad para dormir durante muchas horas posteriores",
    "Cefaleas tensionales intensas, mareos, náuseas y sequedad de boca",
    "Reacciones cutáneas graves y poco frecuentes (como el síndrome de Stevens-Johnson)",
    "Ansiedad leve o nerviosismo en personas predispuestas"
  ],
  deadlyMix: "Precaución con anticonceptivos hormonales (el modafinilo reduce su eficacia). Peligroso con alcohol y estimulantes fuertes por sobrecarga del sistema nervioso."
},
{
  slug: "metanfetamina",
  name: "Metanfetamina (Crystal Meth / Glass)",
  chemical: "(S)-N,α-dimetilfeniletilamina",
  category: "Estimulante",
  subtype: "Feniletilamina",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Poderoso y altamente adictivo estimulante del sistema nervioso central. Modifica drásticamente la estructura cerebral, provocando una euforia intensa, prolongada y una energía desmedida, acompañada de un potencial de dependencia y neurotoxicidad extremadamente alto.",
  mechanism: "Inhibidor potente de la recaptación e inductor masivo de la liberación de dopamina, serotonina y noradrenalina, logrando atravesar la barrera hematoencefálica con mucha mayor rapidez y potencia que la anfetamina estándar.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 15 mg",
    medium: "15 - 30 mg (Dosis recreativa estándar)",
    high: "30 - 60 mg",
    heavy: "60+ mg (Riesgo extremo de sobredosis, psicosis aguda y colapso)"
  },
  duration: {
    onset: "Fumado/Inyectado: Segundos | Oral/Insuflado: 15 - 30 min",
    peak: "2 - 6 horas",
    comeDown: "6 - 12 horas",
    total: "8 - 24+ horas (Efectos de estimulación residual muy prolongados)"
  },
  spainPrice: "60€ - 100€ por gramo (escasez relativa en mercado callejero habitual en España)",
  risks: [
    "Alto potencial de adicción física y psicológica devastadora desde los primeros consumos",
    "Psicosis anfetamínica severa, paranoia extrema, alucinaciones y conductas agresivas o autolesivas",
    "Deterioro físico acelerado ('Meth mouth', pérdida extrema de peso, úlceras cutáneas y daño dental severo)",
    "Neurotoxicidad permanente y daño irreversible en los terminales dopaminérgicos"
  ],
  deadlyMix: "MORTAL: IMAOs (Crisis hipertensiva y hemorragia cerebral letal). Altamente letal con otros estimulantes, depresores pesados (riesgo de enmascaramiento y sobredosis cruzada) y alcohol."
},
{
  slug: "oxido-nitroso",
  name: "Óxido Nitroso (Gas de la risa / N2O)",
  chemical: "Óxido nitroso (Monóxido de dinitrógeno)",
  category: "Disociativa",
  subtype: "Gas anestésico / Disociativo",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Gas incoloro con propiedades anestésicas, analgésicas y disociativas leves. Al inhalarse produce una euforia fugaz, distorsión auditiva (efecto 'flanging' metálico), risa incontrolable y una disociación corporal breve pero intensa.",
  mechanism: "Antagonista no competitivo de los receptores NMDA de glutamato y modulador positivo de los receptores GABA-A y opioides endógenos, inhibiendo de forma transitoria la transmisión sináptica.",
  doses: {
    threshold: "1 carga (cartucho de 8g inhalado mediante globo)",
    low: "1 - 2 cargas",
    medium: "2 - 3 cargas (Dosis estándar)",
    high: "3 - 5 cargas consecutivas",
    heavy: "5+ cargas o uso prolongado en bombonas (Alto riesgo de hipoxia y daño neurológico)"
  },
  duration: {
    onset: "10 - 30 segundos",
    peak: "30 - 60 segundos",
    comeDown: "1 - 2 minutos",
    total: "2 - 5 minutos"
  },
  spainPrice: "0.50€ - 1.00€ por carga de 8g / 25€ - 50€ por bombona grande",
  risks: [
    "Inactivación irreversible de la vitamina B12 por consumo frecuente, provocando anemia megaloblástica y daño medular severo (mielosis neurémica / pérdida de movilidad en piernas)",
    "Hipoxia cerebral aguda y desmayos por falta de oxígeno si no se respira aire normal entre inhalación e inhalación",
    "Congelaciones y quemaduras por frío extremo en labios, boca y garganta si se inhala directamente del sifón/bombona sin usar globo",
    "Pérdida brusca del equilibrio y caídas graves"
  ],
  deadlyMix: "MORTAL / PELIGROSO: Alcohol, Ketamina, GHB o Depresores. Combinado con otras sustancias depresoras multiplica el riesgo de pérdida de consciencia fulminante, asfixia y caídas accidentales."
},
{
  slug: "dxm",
  name: "DXM (Dextrometorfano)",
  chemical: "+-3-metoxi-N-metilmorfinan",
  category: "Disociativa",
  subtype: "Morfinano / Arilciclohexilamina análogo",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco antitusígeno de venta libre en jarabes y pastillas para la tos que, a dosis elevadas, actúa como un potente agente disociativo y psicodélico. Sus efectos se dividen en 'mesetas' (plateaus) que van desde una ligera ebriedad hasta la disociación total y pérdida de contacto con la realidad.",
  mechanism: "Antagonista de los receptores NMDA (bloqueo del glutamato) y débil inhibidor de la recaptación de serotonina y noradrenalina, además de metabolizarse en dextrorfano en el hígado.",
  doses: {
    threshold: "100 - 200 mg (Platillo 1)",
    low: "200 - 400 mg (Platillo 2)",
    medium: "400 - 600 mg (Platillo 3 - Dosis disociativa profunda)",
    high: "600 - 900 mg (Platillo 4 - Experiencia ultra-disociativa / pérdida de ego)",
    heavy: "900+ mg (Riesgo extremo de intoxicación y coma)"
  },
  duration: {
    onset: "30 - 60 minutos",
    peak: "2 - 4 horas",
    comeDown: "3 - 6 horas",
    total: "6 - 10 horas (Efectos de resaca residuales hasta 24h)"
  },
  spainPrice: "5€ - 15€ por envase farmacéutico (jarabe o comprimidos específicos sin paracetamol/guayacol)",
  risks: [
    "Intoxicación hepática severa y daños estomacales graves si se consumen jarabes con excipientes tóxicos (paracetamol, antihistamínicos o guaifenesina)",
    "Síndrome Serotoninérgico mortal si se mezcla con antidepresivos (ISRS)",
    "Pérdida absoluta de coordinación motora (marcha robótica), visión doble y confusión mental aguda",
    "Ataques de pánico, terror disociativo y 'bad trips' prolongados"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Antidepresivos (ISRS, IRNS, IMAOs) -> Síndrome Serotoninérgico fatal. Peligroso con Alcohol, Opiáceos y Antihistamínicos de primera generación."
},
{
  slug: "pcp",
  name: "PCP (Fenciclidina / Polvo de ángel)",
  chemical: "1-(1-fenilciclohexil)piperidina",
  category: "Disociativa",
  subtype: "Arilciclohexilamina",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Potente agente anestésico disociativo sintético desarrollado en los años 50. Produce una desconexión total de la realidad, analgesia extrema, insensibilidad al dolor físico, alteraciones profundas de la imagen corporal, delirios de invulnerabilidad y agitación impredecible.",
  mechanism: "Antagonista no competitivo de los receptores NMDA de glutamato con una alta potencia de bloqueo, además de interactuar de forma secundaria con los receptores sigma, dopaminérgicos y colinérgicos.",
  doses: {
    threshold: "1 - 3 mg",
    low: "3 - 5 mg",
    medium: "5 - 10 mg (Dosis estándar)",
    high: "10 - 20 mg",
    heavy: "20+ mg (Alto riesgo de coma, catatonia, convulsiones y psicosis violenta)"
  },
  duration: {
    onset: "Fumado: 2 - 5 min | Oral/Insuflado: 30 - 60 min",
    peak: "2 - 4 horas",
    comeDown: "4 - 8 horas",
    total: "6 - 12 horas (con efectos residuales de embriaguez hasta 24h)"
  },
  spainPrice: "Sustancia extremadamente rara y casi ausente en el mercado negro de España",
  risks: [
    "Brotes psicóticos violentos, delirios paranoides severos y pérdida total del juicio de la realidad",
    "Insensibilidad total al dolor físico, lo que predispone a autolesiones graves o accidentes fatales sin percatarse",
    "Convulsiones, coma, depresión respiratoria grave y colapso cardiovascular a dosis altas",
    "Adicción psicológica y flashbacks cognitivos persistentes"
  ],
  deadlyMix: "MORTAL: Alcohol, Benzodiacepinas, Opiáceos y cualquier depresor del sistema nervioso central (riesgo extremo de parada respiratoria y muerte)."
},
{
  slug: "mxe",
  name: "MXE (Metoxetamina)",
  chemical: "2-(3-metoxifenil)-2-(etilamino)ciclohexanona",
  category: "Disociativa",
  subtype: "Arilciclohexilamina",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Análogo sintético de la ketamina de larga duración con propiedades disociativas, analgésicas y cálidas propiedades serotoninérgicas. A diferencia de la ketamina, induce un estado de introspección profunda, empatía eufórica y el denominado 'MXE-hole', con una duración considerablemente mayor.",
  mechanism: "Antagonista potente de los receptores NMDA y moderado inhibidor de la recaptación de serotonina (SERT), lo que le otorga un perfil disociativo más cálido y eufórico.",
  doses: {
    threshold: "5 - 10 mg",
    low: "10 - 25 mg",
    medium: "25 - 50 mg (Dosis estándar)",
    high: "50 - 75 mg",
    heavy: "75+ mg (Disociación extrema, pérdida de consciencia y anestesia profunda)"
  },
  duration: {
    onset: "Sublingual/Insuflado: 10 - 20 min | Oral: 30 - 45 min",
    peak: "1.5 - 3 horas",
    comeDown: "2 - 3 horas",
    total: "4 - 6 horas (Efectos residuales de ligereza hasta 8-12h)"
  },
  spainPrice: "Sustancia de investigación (Research Chemical) muy poco común en la calle",
  risks: [
    "Riesgo elevado de sobredosis por acumulación debido a una percepción errónea de tardanza en el inicio de sus efectos",
    "Cistitis ulcerosa y daño renal/urinario crónico por uso repetido",
    "Pérdida temporal de movilidad, ataxia severa y desorientación espacial profunda",
    "Depresión respiratoria si se combina con depresores"
  ],
  deadlyMix: "MORTAL: Alcohol, GHB, Opioides y Benzodiacepinas. La combinación con otros depresores multiplica de forma crítica el riesgo de coma y asfixia."
},
{
  slug: "salvia-divinorum",
  name: "Salvia Divinorum (Salvia / Pastora)",
  chemical: "Salvinorina A",
  category: "Psicodélica",
  subtype: "Diterpeno neoclerodano",
  tier: "B",
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Planta herbácea nativa de Oaxaca (México) cuyo principio activo (Salvinorina A) no es un alcaloide ni una triptamina, sino un diterpeno único. Produce efectos disociativos y psicodélicos hiper-intensos y breves, caracterizados por la alteración radical de la geometría espacial, pérdida del sentido del tiempo y transformación en objetos o entidades.",
  mechanism: "Agonista selectivo y potente de los receptores opioides kappa ($\kappa$), sin interacción significativa con los receptores serotoninérgicos 5-HT₂A (a diferencia de los psicodélicos clásicos como el LSD o la psilocibina).",
  doses: {
    threshold: "Hojas secas: 200mg | Extracto 5x: 50mg | Extracto 20x: 10-15mg",
    low: "Extracto 5x: 100mg | Extracto 20x: 20-30mg",
    medium: "Extracto 5x: 200mg | Extracto 20x: 40-60mg (Dosis intensa)",
    high: "Extracto 20x: 60-100mg (Inmersión completa / Desconexión de la realidad)",
    heavy: "Extracto 20x: 100+ mg (Amnesia total del viaje y pérdida del control motor)"
  },
  duration: {
    onset: "Fumado en pipa de agua con soplete: 30 - 60 segundos",
    peak: "2 - 5 minutos",
    comeDown: "5 - 10 minutos",
    total: "15 - 30 minutos (Retorno rápido a la sobriedad)"
  },
  spainPrice: "15€ - 30€ por gramo de hoja seca o extracto estandarizado",
  risks: [
    "Pérdida absoluta de consciencia corporal, lo que puede llevar a movimientos automáticos bruscos, caídas o golpes (requiere cuidador estricto)",
    "Terror psicológico agudo, confusión extrema y pánico durante el pico debido a la velocidad de instauración del efecto",
    "Ausencia de potencial adictivo físico o psicológico (su intensidad suele limitar el consumo frecuente)"
  ],
  deadlyMix: "No presenta interacciones químicas letales directas con fármacos, pero su combinación con alcohol o depresores incrementa drásticamente los riesgos físicos por caídas y pérdida de control motriz."
},
{
  slug: "ghb",
  name: "GHB (Gamma-hidroxibutirato / Líquido)",
  chemical: "Ácido 4-hidroxibutanoico",
  category: "Depresora",
  subtype: "Depresor del SNC / Neurotransmisor análogo",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Sustancia depresora del sistema nervioso central que actúa como un neuromodulador natural en el cerebro humano. A dosis bajas produce desinhibición, relajación y euforia similar al alcohol pero con la mente más clara; a dosis ligeramente superiores induce un sueño comatoso instantáneo ('k.o.').",
  mechanism: "Agonista de los receptores metabotrópicos GHB y agonista parcial de los receptores GABA-B, inhibiendo la actividad neuronal y modulando la liberación de dopamina.",
  doses: {
    threshold: "0.5 g (~1.0 ml)",
    low: "1.0 - 1.5 g (~1.5 - 2.0 ml)",
    medium: "1.5 - 2.2 g (~2.0 - 3.0 ml - Dosis estándar)",
    high: "2.5 - 3.0 g (~3.5 - 4.0 ml)",
    heavy: "3.5+ g (Riesgo extremo de coma y depresión respiratoria fulminante)"
  },
  duration: {
    onset: "10 - 20 minutos",
    peak: "30 - 60 minutos",
    comeDown: "30 - 60 minutos",
    total: "1.5 - 3 horas"
  },
  spainPrice: "10€ - 20€ por 10ml (en formato líquido)",
  risks: [
    "Línea milimétrica extremadamente estrecha entre la dosis recreativa y el coma profundo ('G-out')",
    "Fuerte dependencia física y tolerancia con un síndrome de abstinencia severo (similar al delirium tremens del alcohol) que puede ser potencialmente mortal",
    "Pérdida súbita e imprevisible de la consciencia sin capacidad de respuesta",
    "Amnesia retrógrada durante el periodo de efectos"
  ],
  deadlyMix: "MORTAL / EXTREMADAMENTE PELIGROSO: Alcohol, Ketamina, Benzodiacepinas y Opioides. La combinación con cualquier depresor provoca depresión respiratoria letal, asfixia por vómito y parada cardiorrespiratoria inmediata."
},
{
  slug: "gbl",
  name: "GBL (Gamma-butirolactona)",
  chemical: "Dihectilmetanona / Dihidrofurano-2-ona",
  category: "Depresora",
  subtype: "Profármaco de GHB / Lactona",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Disolvente industrial que actúa como un profármaco de acción directa del GHB (se convierte en GHB en la sangre en pocos minutos). Es significativamente más potente y de absorción más rápida que el GHB, lo que multiplica de forma exponencial el riesgo de sobredosis accidental.",
  mechanism: "Se convierte rápidamente por acción de las lactonas séricas en GHB una vez ingerido, activando los receptores GABA-B y GHB del cerebro.",
  doses: {
    threshold: "0.3 ml (~0.35 g)",
    low: "0.5 - 0.8 ml",
    medium: "1.0 - 1.5 ml (Dosis estándar - Requiere medición con jeringuilla milimetrada)",
    high: "1.6 - 2.0 ml",
    heavy: "2.0+ ml (Riesgo gravísimo de coma fulminante y colapso respiratorio)"
  },
  duration: {
    onset: "5 - 15 minutos (Mucho más rápido que el GHB)",
    peak: "30 - 45 minutos",
    comeDown: "30 minutos",
    total: "1.5 - 2.5 horas"
  },
  spainPrice: "10€ - 25€ por bote de uso industrial/limpieza",
  risks: [
    "Toxicidad corrosiva directa sobre las mucosas gástricas y esofágicas si no se diluye adecuadamente",
    "Riesgo altísimo de sobredosis por cálculo erróneo de mililitros o mayor concentración",
    "Adicción física severa con síndrome de abstinencia crítico",
    "Pérdida repentina del conocimiento sin aviso previo ('G-out')"
  ],
  deadlyMix: "MORTAL / EXTREMADAMENTE PELIGROSO: Alcohol, Ketamina, Benzodiacepinas y Opiáceos. La mezcla con alcohol es la causa más frecuente de paradas respiratorias letales en este grupo de sustancias."
},
  {
  slug: "alprazolam",
  name: "Alprazolam (Trankimazin / Xanax)",
  chemical: "8-cloro-1-metil-6-fenil-4H-[1,2,4]triazolo[4,3-a][1,4]benzodiazepina",
  category: "Depresora",
  subtype: "Benzodiacepina de potencia alta",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco benzodiacepínico de alta potencia y acción rápida, recetado para el tratamiento de trastornos de ansiedad severos y ataques de pánico. Produce una sedación mental profunda, relajación muscular y desinhibición, con un fuerte potencial de amnesia y dependencia.",
  mechanism: "Modulador alostérico positivo de los receptores GABA-A, potenciando los efectos inhibitorios del neurotransmisor GABA en el sistema nervioso central.",
  doses: {
    threshold: "0.125 - 0.25 mg",
    low: "0.25 - 0.5 mg",
    medium: "0.5 - 1.5 mg (Dosis clínica estándar)",
    high: "2.0 - 3.0 mg",
    heavy: "3.0+ mg (Riesgo severo de amnesia retrógrada, sedación extrema y coma)"
  },
  duration: {
    onset: "15 - 30 minutos",
    peak: "1 - 2 horas",
    comeDown: "2 - 4 horas",
    total: "5 - 8 horas (Vida media corta, generando bajones bruscos de ansiedad)"
  },
  spainPrice: "Receta médica obligatoria (~2€ - 8€ caja en farmacia / Precio variable en mercado ilícito)",
  risks: [
    "Fuerte dependencia física y psicológica con tolerancia rápida y síndrome de abstinencia potencialmente mortal (convulsiones)",
    "Amnesia anterógrada severa ('blackouts' donde se actúa sin recordar nada)",
    "Desinhibición conductual paradójica, agresividad o pérdida de juicio",
    "Somnolencia diurna y deterioro cognitivo"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, GHB, GBL, Ketamina y Opioides. La combinación con depresores potencia de forma letal la depresión respiratoria y el coma."
},
{
  slug: "diazepam",
  name: "Diazepam (Valium)",
  chemical: "7-cloro-1-metil-5-fenil-1,3-dihidro-2H-1,4-benzodiazepin-2-ona",
  category: "Depresora",
  subtype: "Benzodiacepina de acción prolongada",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Benzodiacepina clásica de acción prolongada y marcado efecto miorrelajante, ansiolítico y anticonvulsivo. Se utiliza para la ansiedad generalizada, espasmos musculares, abstinencia alcohólica y procedimientos médicos.",
  mechanism: "Se une a los sitios benzodiacepínicos en los receptores GABA-A, facilitando la apertura de los canales de cloro y reduciendo la excitabilidad neuronal en todo el cerebro.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 10 mg",
    medium: "10 - 20 mg (Dosis clínica estándar)",
    high: "20 - 40 mg",
    heavy: "40+ mg (Sedación profunda, letargo y riesgo de depresión del SNC)"
  },
  duration: {
    onset: "15 - 45 minutos (Oral)",
    peak: "1.5 - 2 horas",
    comeDown: "4 - 8 horas",
    total: "20 - 100+ horas (Debido a sus metabolitos activos como el nordiazepam)"
  },
  spainPrice: "Receta médica obligatoria (~2€ - 5€ caja en farmacia)",
  risks: [
    "Acumulación en el organismo por su larga vida media, provocando somnolencia residual prolongada y pérdida de reflejos",
    "Dependencia física y tolerancia con síndrome de abstinencia severo ante la retirada brusca",
    "Mareos, descoordinación motora y riesgo de caídas en personas mayores",
    "Dificultad de concentración y deterioro de la memoria a corto plazo"
  ],
  deadlyMix: "MORTAL: Alcohol, GHB, GBL y Opioides. Multiplica drásticamente el riesgo de depresión respiratoria severa y parada cardiorrespiratoria."
},
{
  slug: "clonazepam",
  name: "Clonazepam (Rivotril)",
  chemical: "5-(2-clorofenil)-7-nitro-1,3-dihidro-2H-1,4-benzodiazepin-2-ona",
  category: "Depresora",
  subtype: "Benzodiacepina de alta potencia / Anticonvulsivo",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Potente benzodiacepina de acción prolongada utilizada principalmente como anticonvulsivo para la epilepsia y para trastornos de pánico y ansiedad severa. Destaca por su alta potencia miligramos por miligramo y su larga duración.",
  mechanism: "Agonista alostérico de los receptores GABA-A, inhibiendo de forma potente y sostenida la descarga neuronal excesiva.",
  doses: {
    threshold: "0.125 - 0.25 mg",
    low: "0.25 - 0.5 mg",
    medium: "0.5 - 2.0 mg (Dosis estándar)",
    high: "2.0 - 4.0 mg",
    heavy: "4.0+ mg (Sedación extrema, letargo prolongado y amnesia)"
  },
  duration: {
    onset: "20 - 60 minutos",
    peak: "1 - 4 horas",
    comeDown: "6 - 12 horas",
    total: "18 - 50 horas"
  },
  spainPrice: "Receta médica obligatoria (~2€ - 6€ caja en farmacia)",
  risks: [
    "Alto potencial de abuso y dependencia física severa con síndrome de abstinencia de larga duración",
    "Amnesia profunda y desinhibición con pérdida de control de impulsos",
    "Somnolencia intensa, fatiga crónica y pérdida de coordinación motora fina",
    "Riesgo elevado de tolerancia cruzada con otros depresores"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, GHB, GBL, Ketamina y Opioides. Induce depresión respiratoria profunda y letal."
},
{
  slug: "pregabalina",
  name: "Pregabalina (Lyrica)",
  chemical: "(3S)-3-(aminometil)-5-metilhexanoico",
  category: "Depresora",
  subtype: "Gabaérgico / Gabapentinoide",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco gabapentinoide recetado para el dolor neuropático, la epilepsia y el trastorno de ansiedad generalizada. A dosis recreativas o elevadas produce una sensación similar a la embriaguez alcohólica combinada con euforia, socarronería, ligera estimulación y pérdida de equilibrio.",
  mechanism: "Se une a la subunidad alfa-2-delta de los canales de calcio voltaje-dependientes en el sistema nervioso central, reduciendo la liberación de neurotransmisores excitatorios como el glutamato, la noradrenalina y la sustancia P.",
  doses: {
    threshold: "50 - 75 mg",
    low: "75 - 150 mg",
    medium: "150 - 300 mg (Dosis estándar clínica)",
    high: "300 - 600 mg",
    heavy: "600+ mg (Riesgo alto de pérdida de coordinación, convulsiones y síncope)"
  },
  duration: {
    onset: "30 - 90 minutos",
    peak: "1 - 3 horas",
    comeDown: "2 - 4 horas",
    total: "6 - 10 horas"
  },
  spainPrice: "Receta médica obligatoria (~10€ - 30€ caja en farmacia / Alta demanda en mercado ilícito)",
  risks: [
    "Desarrollo rápido de tolerancia y dependencia física severa con un síndrome de abstinencia muy agudo (ansiedad extrema, insomnio y temblores)",
    "Riesgo de convulsiones tónico-clónicas generalizadas en bajadas bruscas o sobredosis",
    "Mareos intensos, ataxia (pérdida de equilibrio similar a la borrachera), visión borrosa y confusión",
    "Edoma periférico y aumento de peso"
  ],
  deadlyMix: "MORTAL / PELIGROSO: Opioides (potencia de forma masiva la depresión respiratoria, siendo una de las mezclas más letales en sobredosis en España), Alcohol y Benzodiacepinas."
},
{
  slug: "zolpidem",
  name: "Zolpidem (Stilnox)",
  chemical: "N,N,6-trimetil-2-(4-metilfenil)imidazo[1,2-a]piridina-3-acetamida",
  category: "Depresora",
  subtype: "Fármaco Z / Hipnótico no benzodiacepínico",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco hipnótico de acción corta perteneciente al grupo de los compuestos Z, indicado para el tratamiento a corto plazo del insomnio severo. Induce el sueño con gran rapidez, pero si se lucha contra el efecto de sopor a dosis altas genera alucinaciones visuales oníricas, amnesia y conductas automáticas extrañas.",
  mechanism: "Agonista selectivo en el sitio de unión de las benzodiacepinas en los receptores GABA-A, con especial afinidad por las subunidades alfa-1, lo que le confiere un potente efecto sedante e hipnótico.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 mg",
    medium: "10 mg (Dosis estándar clínica)",
    high: "15 - 20 mg",
    heavy: "20+ mg (Riesgo extremo de amnesia total, delirios y conductas incoherentes sin recuerdo posterior)"
  },
  duration: {
    onset: "15 - 30 minutos",
    peak: "1 - 2 horas",
    comeDown: "2 - 3 horas",
    total: "4 - 6 horas (Acción muy rápida y corta)"
  },
  spainPrice: "Receta médica obligatoria (~3€ - 8€ caja en farmacia)",
  risks: [
    "Amnesia retrógrada e inducida severa ('efecto zombi' o conducción/compras en estado de somnambulismo sin consciencia)",
    "Dependencia psicológica y tolerancia rápida si se usa de forma continuada para dormir",
    "Alucinaciones visuales y distorsiones cognitivas si se evita conciliar el sueño tras la toma",
    "Dependencia física y rebote severo de insomnio al suspenderlo"
  ],
  deadlyMix: "MORTAL: Alcohol, GHB, GBL, Benzodiacepinas y Opioides. Provoca una profunda depresión del sistema nervioso central y riesgo de coma asfixiante."
},
{
  slug: "alcohol",
  name: "Alcohol (Etanol)",
  chemical: "Alcohol etílico",
  category: "Depresora",
  subtype: "Alcohol / Depresor del SNC",
  tier: "S",
  image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80",
  description: "Sustancia psicoactiva legal de consumo masivo en la cultura occidental. A dosis bajas produce desinhibición, euforia social y relajación; a dosis altas provoca descoordinación motora, pérdida de juicio, náuseas, amnesia y depresión respiratoria.",
  mechanism: "Modulador alostérico positivo de los receptores GABA-A (potencia la inhibición) y antagonista de los receptores NMDA de glutamato (reduce la excitación), además de estimular la liberación de dopamina y endorfinas.",
  doses: {
    threshold: "1 unidad de bebida (~10g de etanol / una caña o vino)",
    low: "2 - 3 unidades",
    medium: "4 - 6 unidades (Ebriedad moderada)",
    high: "7 - 10 unidades (Embriaguez severa, pérdida de control y vómitos)",
    heavy: "10+ unidades (Alto riesgo de intoxicación etílica aguda, coma y muerte)"
  },
  duration: {
    onset: "5 - 15 minutos (Estómago vacío)",
    peak: "30 - 90 minutos",
    comeDown: "Varias horas",
    total: "Depende de la cantidad ingerida (metabolización hepática de ~1 unidad por hora)"
  },
  spainPrice: "Variable según producto (Supermercados, bares y locales de ocio)",
  risks: [
    "Adicción física severa (alcoholismo) con un síndrome de abstinencia crónico potencialmente mortal (*delirium tremens*)",
    "Toxicidad orgánica múltiple a largo plazo: cirrosis hepática, daño cerebral irreversible (síndrome de Wernicke-Korsakoff), pancreatitis y cáncer",
    "Accidentes graves, conductas violentas y pérdida total de autocontrol",
    "Resaca intensa ('crater') caracterizada por cefalea, deshidratación, acidez y ansiedad severa"
  ],
  deadlyMix: "MORTAL / EXTREMADAMENTE PELIGROSO: GHB, GBL, Benzodiacepinas, Barbitúricos y Opioides. La combinación de depresores es la causa principal de muertes por sobredosis accidental por asfixia y depresión respiratoria en España."
},
{
  slug: "cafeina",
  name: "Cafeína",
  chemical: "1,3,7-trimetilxantina",
  category: "Estimulante",
  subtype: "Metilxantina",
  tier: "D",
  image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide del grupo de las xantinas presente de forma natural en el café, té, cacao y guaraná. Es el estimulante más consumido del mundo; incrementa la alerta mental, combate la somnolencia, mejora la concentración y acelera levemente el metabolismo.",
  mechanism: "Antagonista competitivo no selectivo de los receptores de adenosina (bloquea la acción de la adenosina, molécula que promueve el sueño y la relajación neuronal), lo que incrementa indirectamente la liberación de dopamina, noradrenalina y glutamato.",
  doses: {
    threshold: "20 - 50 mg (Una taza de té o café ligero)",
    low: "50 - 100 mg",
    medium: "100 - 250 mg (Dosis estándar / 1-2 cafés)",
    high: "250 - 500 mg",
    heavy: "500+ mg (Riesgo de taquicardia, temblores, ansiedad aguda y taquiarritmias)"
  },
  duration: {
    onset: "15 - 45 minutos",
    peak: "1 - 2 horas",
    comeDown: "2 - 3 horas",
    total: "3 - 6 horas (Vida media de eliminación de unas 4-5 horas)"
  },
  spainPrice: "Económico (Supermercados y hostelería / 0.10€ - 2.00€ por consumición)",
  risks: [
    "Tolerancia y dependencia física leve con dolores de cabeza, fatiga e irritabilidad ante la abstinencia",
    "Taquicardia, palpitaciones cardíacas e hipertensión arterial temporal en personas sensibles",
    "Insomnio severo y dificultad para conciliar el sueño si se consume tarde",
    "Ansiedad, nerviosismo, acidez estomacal y temblores musculares a dosis elevadas"
  ],
  deadlyMix: "Precaución con Estimulantes potentes (Anfetaminas, Cocaína, Modafinilo) ya que potencia de forma molesta la ansiedad, la taquicardia y el nerviosismo general."
},
{
  slug: "nicotina",
  name: "Nicotina",
  chemical: "3-(1-metilpirrolidin-2-il)piridina",
  category: "Estimulante",
  subtype: "Alcaloide de piridina / Estimulante menor",
  tier: "A",
  image: "https://images.unsplash.com/photo-1531747118685-ca8fa6e08803?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide encontrado principalmente en la planta del tabaco (Nicotiana tabacum). Produce un estímulo rápido, sensación de lucidez y alivio temporal de la ansiedad o el estrés, seguido de un ciclo de dependencia extremadamente potente debido a su rápida metabolización.",
  mechanism: "Agonista de los receptores nicotínicos de acetilcolina (nAChR) en el sistema nervioso central y periférico, desencadenando una liberación en cascada de dopamina, adrenalina, serotonina y glutamato.",
  doses: {
    threshold: "0.5 - 1 mg (Una calada profunda o cigarrillo comercial)",
    low: "1 - 2 mg",
    medium: "2 - 5 mg (Consumo habitual)",
    high: "5 - 10 mg",
    heavy: "10+ mg (Riesgo de intoxicación nicotínica aguda: náuseas, vómitos, mareos y sudoración fría)"
  },
  duration: {
    onset: "7 - 10 segundos (Fumado/Vapeado - más rápido que la vía intravenosa)",
    peak: "2 - 5 minutos",
    comeDown: "30 - 60 minutos",
    total: "1 - 2 horas (Generando el ciclo constante de 'craving')"
  },
  spainPrice: "Regulado por estancos (~5€ - 12€ por cajetilla de tabaco)",
  risks: [
    "Altísimo nivel de adicción física y psicológica, siendo una de las sustancias más difíciles de abandonar debido a la dependencia conductual y química",
    "Enfermedades cardiovasculares graves a largo plazo (arterioesclerosis, infarto de miocardio, hipertensión)",
    "Daño pulmonar obstructivo crónico (EPOC), enfisema y múltiples tipos de cáncer asociados al humo del tabaco",
    "Envejecimiento prematuro de la piel y problemas dentales"
  ],
  deadlyMix: "No presenta interacciones químicas letales directas con otras sustancias recreativas, pero su combinación crónica con estimulantes multiplica el desgaste cardiovascular."
},
{
  slug: "kratom",
  name: "Kratom (Mitragyna speciosa)",
  chemical: "Mitragynina / 7-hidroximitragynina",
  category: "Depresora",
  subtype: "Opioide atípico / Rubiácea",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Árbol tropical nativo del sudeste asiático cuyas hojas se han consumido tradicionalmente por sus efectos ambivalentes: a dosis bajas actúa como un estimulante suave que aporta energía y concentración; a dosis altas actúa como un analgésico y sedante potente similar a los opiáceos.",
  mechanism: "Agonista parcial de los receptores opioides mu ($\mu$) y modulador de los sistemas adrenérgico y serotoninérgico en el sistema nervioso central.",
  doses: {
    threshold: "1 - 2 gramos (Hoja pulverizada)",
    low: "2 - 4 gramos (Efecto estimulante / similar al café con concentración)",
    medium: "4 - 6 gramos (Dosis estándar / relajación y analgesia moderada)",
    high: "6 - 9 gramos (Efecto fuertemente sedante / opiáceo)",
    heavy: "9+ gramos (Alto riesgo de náuseas, vómitos, letargo extremo y depresión respiratoria leve)"
  },
  duration: {
    onset: "15 - 30 minutos",
    peak: "1 - 2 horas",
    comeDown: "1 - 2 horas",
    total: "4 - 6 horas"
  },
  spainPrice: "10€ - 20€ por 50 gramos de polvo importado",
  risks: [
    "Dependencia física y tolerancia con síndrome de abstinencia similar al de los opiáceos tradicionales en consumos continuados",
    "Náuseas severas, vómitos, mareos y estreñimiento crónico a dosis altas",
    "Sedación excesiva e incapacidad para concentrarse",
    "Riesgo de adulteración en productos adquiridos en el mercado no regulado"
  ],
  deadlyMix: "MORTAL / PELIGROSO: Alcohol, Benzodiacepinas, GHB y Opioides farmacéuticos. La combinación con depresores potencia el riesgo de sedación profunda y depresión respiratoria."
},
{
  slug: "poppers",
  name: "Poppers (Alquil nitritos)",
  chemical: "Nitrito de amilo / isobutilo / alquilo",
  category: "Estimulante",
  subtype: "Vasodilatador / Nitrito volátil",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Líquido volátil con un fuerte olor característico que se inhala por la nariz para producir una vasodilatador instantánea. Genera una oleada repentina de calor corporal, mareo eufórico, relajación de la musculatura lisa (incluyendo esfínteres) y un pulso cardíaco acelerado de muy corta duración.",
  mechanism: "Relaja de forma inmediata la musculatura lisa de los vasos sanguíneos mediante la liberación de óxido nítrico (NO), provocando una caída drástica y transitoria de la presión arterial sistémica y un consiguiente aumento compensatorio de la frecuencia cardíaca (taquicardia refleja).",
  doses: {
    threshold: "1 - 2 inhalaciones suaves desde el bote abierto",
    low: "2 - 3 inhalaciones",
    medium: "3 - 5 inhalaciones (Efecto estándar completo)",
    high: "5+ inhalaciones consecutivas",
    heavy: "Uso continuado en sesión (Riesgo severo de bajada de tensión, cefalea y metahemoglobinemia)"
  },
  duration: {
    onset: "5 - 15 segundos",
    peak: "30 - 60 segundos",
    comeDown: "1 - 2 minutos",
    total: "2 - 5 minutos"
  },
  spainPrice: "8€ - 15€ por bote de 10ml - 24ml (en tiendas especializadas, sex shops y locales de ocio)",
  risks: [
    "Cefalea tensional intensa ('dolor de cabeza por poppers') tras el efecto",
    "Hipotenisón severa, mareos intensos y riesgo de desmayo o síncope al levantarse de golpe",
    "Metahemoglobinemia (alteración en la capacidad de transporte de oxígeno en la sangre) en caso de ingestión accidental o abuso extremo",
    "Irritación cutánea alrededor de la nariz y los labios por contacto directo con el líquido"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Medicamentos para la disfunción eréctil (Sildenafilo / Viagra, Tadalafilo, Vardenafilo). La combinación combinada de vasodilatadores provoca un desplome catastrófico de la presión arterial, infarto de miocardio o muerte súbita."
},
  {
  slug: "heroina",
  name: "Heroína (Diacetilmorfina)",
  chemical: "3,6-diacetilmorfiná",
  category: "Depresora",
  subtype: "Opiáceo mayor / Opiode natural modificado",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Potente opiáceo semisintético derivado de la morfina. Produce una intensa sensación de bienestar físico y emocional ('rush'), disolución absoluta del dolor, calidez y una profunda sedación mental, seguida de un estado de adormecimiento onírico.",
  mechanism: "Se desacetila rápidamente en el cerebro transformándose en morfina, uniéndose de forma agonista con alta afinidad a los receptores opioides mu ($\mu$), delta ($\delta$) y kappa ($\kappa$), inhibiendo la transmisión del dolor y liberando dopamina en el área tegmental ventral.",
  doses: {
    threshold: "5 - 10 mg (Insuflado / Fumado)",
    low: "10 - 25 mg",
    medium: "25 - 50 mg (Dosis estándar)",
    high: "50 - 100 mg",
    heavy: "100+ mg (Riesgo extremo de sobredosis letal, depresión respiratoria y coma)"
  },
  duration: {
    onset: "Insuflado/Fumado: 5 - 10 min | Intravenoso: Segundos",
    peak: "30 - 90 minutos",
    comeDown: "2 - 3 horas",
    total: "4 - 6 horas"
  },
  spainPrice: "30€ - 60€ por gramo (pureza altamente variable en el mercado negro)",
  risks: [
    "Altísimo poder adictivo físico y psicológico con dependencia severa desde pocas semanas de consumo regular",
    "Depresión respiratoria aguda, parada cardiorrespiratoria y muerte por sobredosis (reversible con Naloxona)",
    "Síndrome de abstinencia atroz ('mono') caracterizado por dolores musculares intensos, vómitos, diarrea, fiebre y ansiedad extrema",
    "Riesgo elevado de infecciones sistémicas, VIH y hepatitis por uso de vía intravenosa con material no seguro"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina, GHB, GBL y cualquier otro depresor del sistema nervioso central. La combinación con depresores es la causa principal de muerte por sobredosis de heroína."
},
{
  slug: "fentanilo",
  name: "Fentanilo",
  chemical: "N-fenil-N-[1-(2-feniletil)piperidin-4-il]propanamida",
  category: "Depresora",
  subtype: "Opiáceo sintético mayor",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Potente analgésico opioide sintético, aproximadamente entre 50 y 100 veces más fuerte que la morfina. Empleado en medicina para dolor crónico severo y anestesia quirúrgica. Su potencia extrema y su fácil dosificación errónea lo convierten en una de las sustancias más peligrosas del mundo.",
  mechanism: "Agonista selectivo ultra-potente de los receptores opioides mu ($\mu$), provocando una depresión instantánea de los centros respiratorios del tronco encefálico y una analgesia profunda.",
  doses: {
    threshold: "0.1 - 0.2 mg (100 - 200 microgramos - Uso clínico controlado)",
    low: "0.2 - 0.5 mg",
    medium: "0.5 - 1.0 mg",
    high: "1.0 - 2.0 mg",
    heavy: "2.0+ mg (Margen de error milimétrico; dosis letal extremadamente baja)"
  },
  duration: {
    onset: "Intravenoso: 1 - 2 minutos | Parche transdérmico: 12 - 24 horas",
    peak: "3 - 5 minutos (IV)",
    comeDown: "1 - 2 horas",
    total: "1 - 3 horas (Efecto de corta duración aguda en administración rápida)"
  },
  spainPrice: "Receta médica obligatoria para parches/ampollas hospitalarias / Alta presencia en falsificaciones de pastillas en mercado ilícito internacional",
  risks: [
    "Riesgo inminente de sobredosis mortal instantánea por parálisis respiratoria fulminante ante el menor error de cálculo",
    "Tolerancia y dependencia física extrema desarrollada en un tiempo récord",
    "Rigidez de la pared torácica ('chest rigidity syndrome') que impide la ventilación mecánica pulmonar",
    "Suelen encontrarse adulterando otras sustancias ilícitas (como cocaína o falsos comprimidos de benzodiacepinas) sin conocimiento del usuario"
  ],
  deadlyMix: "MORTAL / LETAL: Alcohol, Benzodiacepinas, Pregabalina, GHB y cualquier depresor. La combinación con cualquier otra sustancia depresora es prácticamente infalible en provocar la muerte por asfixia."
},
{
  slug: "oxicodona",
  name: "Oxicodona (OxyContin / Targin)",
  chemical: "4,5-epoxi-14-hidroxi-3-metoxi-17-metilmorfinan-6-ona",
  category: "Depresora",
  subtype: "Opiáceo semisintético",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Potente analgésico opioide semisintético recetado para el tratamiento del dolor moderado a severo. Produce una euforia cálida, relajación profunda y alivio analgésico intenso. Ha estado en el centro de crisis sanitarias globales por su alto potencial de abuso.",
  mechanism: "Agonista puro de los receptores opioides mu ($\mu$) y kappa ($\kappa$) en el sistema nervioso central y tracto gastrointestinal.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 10 mg",
    medium: "10 - 20 mg (Dosis clínica estándar)",
    high: "20 - 40 mg",
    heavy: "40+ mg (Alto riesgo de sobredosis, náuseas severas y depresión respiratoria)"
  },
  duration: {
    onset: "10 - 30 minutos (Liberación inmediata)",
    peak: "1 - 2 horas",
    comeDown: "2 - 3 horas",
    total: "3 - 6 horas (Liberación prolongada: hasta 12 horas)"
  },
  spainPrice: "Receta médica obligatoria (~15€ - 50€ caja en farmacia / Alta demanda ilegal)",
  risks: [
    "Altísimo potencial de adicción física y psicológica, con una tasa de enganche muy rápida tras pocos días de uso",
    "Depresión respiratoria grave, coma y riesgo de muerte por sobredosis",
    "Estreñimiento severo, náuseas, vómitos, mareos y prurito generalizado",
    "Síndrome de abstinencia agudo ante la interrupción brusca"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina, GHB y otros opiáceos. La mezcla con depresores potencia el riesgo de parada respiratoria letal."
},
{
  slug: "tramadol",
  name: "Tramadol (Adolonta)",
  chemical: "(1R,2R)-2-[(dimethylamino)methyl]-1-(3-methoxyphenyl)cyclohexan-1-ol",
  category: "Depresora",
  subtype: "Opiáceo atípico / Inhibidor mixto",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Analgésico opioide de potencia moderada de acción central, recetado habitualmente para dolores moderados o crónicos. Posee un perfil dual único que combina la actividad opioide con la inhibición de la recaptación de neurotransmisores.",
  mechanism: "Agonista débil de los receptores opioides mu ($\mu$) y, simultáneamente, inhibidor de la recaptación de serotonina y noradrenalina, lo que eleva su complejidad farmacológica.",
  doses: {
    threshold: "25 - 50 mg",
    low: "50 - 100 mg",
    medium: "100 - 200 mg (Dosis clínica estándar)",
    high: "200 - 300 mg",
    heavy: "300+ mg (Alto riesgo de convulsiones tónico-clónicas y síndrome serotoninérgico)"
  },
  duration: {
    onset: "30 - 60 minutos",
    peak: "2 - 3 horas",
    comeDown: "2 - 4 horas",
    total: "6 - 8 horas"
  },
  spainPrice: "Receta médica obligatoria (~5€ - 15€ caja en farmacia)",
  risks: [
    "Riesgo de convulsiones incluso a dosis terapéuticas recomendadas, especialmente en personas con predisposición",
    "Síndrome Serotoninérgico grave si se combina con medicamentos serotoninérgicos (antidepresivos, MDMA, etc.)",
    "Dependencia física y tolerancia con un síndrome de abstinencia que combina síntomas opiáceos y antidepresivos",
    "Náuseas, mareos, vértigos y somnolencia"
  ],
  deadlyMix: "MORTAL / CRÍTICO: IMAOs, ISRS, MDMA, Anfetaminas (Síndrome Serotoninérgico letal) y Depresores como Alcohol o Benzodiacepinas (riesgo de depresión respiratoria)."
},
{
  slug: "2c-i",
  name: "2C-I",
  chemical: "2,5-dimetoxi-4-iodooxifeniletilamina",
  category: "Psicodélica",
  subtype: "Feniletilamina (Familia 2C)",
  tier: "C",
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Compuesto psicodélico sintético de la familia de las feniletilaminas (descubierto por Alexander Shulgin). Produce patrones visuales geométricos muy nítidos, colores hipervívidos, estimulación física moderada y una profunda agudeza mental.",
  mechanism: "Agonista potente y selectivo en los receptores de serotonina 5-HT₂A y 5-HT₂C, alterando la actividad cortical y sensorial.",
  doses: {
    threshold: "2 - 5 mg",
    low: "5 - 10 mg",
    medium: "10 - 20 mg (Dosis estándar oral)",
    high: "20 - 30 mg",
    heavy: "30+ mg (Riesgo elevado de sobreestimulación, ansiedad y sobrecarga sensorial)"
  },
  duration: {
    onset: "45 - 90 minutos",
    peak: "2 - 4 horas",
    comeDown: "2 - 3 horas",
    total: "6 - 8 horas"
  },
  spainPrice: "Sustancia de investigación (Research Chemical) muy poco común en la calle",
  risks: [
    "Náuseas y malestar estomacal pronunciado durante la fase de subida",
    "Vasoconstricción periférica moderada, escalofríos y elevación temporal de la presión arterial",
    "Ansiedad, confusión o bucles mentales ante dosis excesivas o entornos desfavorables"
  ],
  deadlyMix: "Peligroso con otros estimulantes potentes, IMAOs y sustancias que alteren drásticamente la presión arterial o la serotonina."
},
{
  slug: "2c-e",
  name: "2C-E (Aquarium)",
  chemical: "2,5-dimetoxi-4-etilfeniletilamina",
  category: "Psicodélica",
  subtype: "Feniletilamina (Familia 2C)",
  tier: "C",
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Uno de los psicodélicos de la familia 2C más complejos e intensos sintetizados por Shulgin. Destaca por ofrecer alucinaciones geométricas complejas de carácter industrial o arquitectónico, profunda introspección filosófica y una carga corporal considerablemente pesada.",
  mechanism: "Agonista potente en los receptores serotoninérgicos 5-HT₂A y 5-HT₂C, con una afinidad notablemente alta que genera una experiencia psicodélica profunda y analítica.",
  doses: {
    threshold: "2 - 5 mg",
    low: "5 - 10 mg",
    medium: "10 - 20 mg (Dosis estándar - Margen de dosis muy estrecho)",
    high: "20 - 25 mg",
    heavy: "25+ mg (Riesgo alto de sobrecarga corporal, náuseas severas y mal viaje prolongado)"
  },
  duration: {
    onset: "60 - 120 minutos (Lento en empezar)",
    peak: "3 - 5 horas",
    comeDown: "2 - 4 horas",
    total: "8 - 12 horas"
  },
  spainPrice: "Sustancia de investigación (Research Chemical) muy poco común en el mercado negro",
  risks: [
    "Carga corporal muy pesada, con náuseas intensas, vómitos y temblores frecuentes durante la subida",
    "Curva de dosis muy sensible: un pequeño error al alzar miligramos incrementa exponencialmente la intensidad del viaje",
    "Ansiedad, confusión y fatiga mental tras el largo periodo de efectos"
  ],
  deadlyMix: "Peligroso con IMAOs, ISRS, tramadol y estimulantes fuertes debido a la sobrecarga sobre el sistema serotoninérgico y cardiovascular."
},
{
  slug: "dom",
  name: "DOM (STP / Serenity, Tranquility, and Peace)",
  chemical: "2,5-dimetoxi-4-metilanfetamina",
  category: "Psicodélica",
  subtype: "Anfetamina sustituida / Feniletilamina psicodélica",
  tier: "B",
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Potente psicodélico de larga duración perteneciente a la familia de las anfetaminas sustituidas. Combina una estimulación física intensa de tipo anfetamínico con alucinaciones geométricas complejas, colores deslumbrantes y una duración inusualmente prolongada.",
  mechanism: "Agonista de los receptores 5-HT₂A combinada con una fuerte liberación e inhibición de la recaptación de dopamina y noradrenalina.",
  doses: {
    threshold: "0.5 - 1 mg",
    low: "1 - 3 mg",
    medium: "3 - 7 mg (Dosis estándar)",
    high: "7 - 10 mg",
    heavy: "10+ mg (Riesgo de sobreestimulación, ansiedad severa y psicosis psicodélica)"
  },
  duration: {
    onset: "60 - 120 minutos",
    peak: "4 - 8 horas",
    comeDown: "4 - 6 horas",
    total: "14 - 20+ horas (Duración extremadamente larga)"
  },
  spainPrice: "Sustancia sumamente rara en el mercado ilícito actual",
  risks: [
    "Duración extremadamente prolongada (hasta casi un día entero), lo que puede generar agotamiento físico y psicológico severo",
    "Vasoconstricción intensa, aumento de la presión arterial y taquicardia debido a su núcleo anfetamínico",
    "Riesgo elevado de ansiedad, confusión y ataques de pánico ante la incapacidad de conciliar el sueño durante horas"
  ],
  deadlyMix: "MORTAL / CRÍTICO: IMAOs, estimulantes potentes (Cocaína, MDMA) y sustancias que eleven la presión arterial. Riesgo de crisis hipertensiva y colapso."
},
{
  slug: "25i-nbome",
  name: "25I-NBOMe (Smiles)",
  chemical: "2-(4-iodo-2,5-dimetoxifenil)-N-(2-metoxibencil)etanamina",
  category: "Psicodélica",
  subtype: "Feniletilamina sustituida (Derivado NBOMe)",
  tier: "A",
  image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=800&q=80",
  description: "Potentísimo psicodélico sintético derivado de la familia 2C (específicamente del 2C-I). A menudo se comercializa fraudulentamente en cartones (blotters) imitando al LSD, a pesar de tener un sabor amargo metálico muy característico. Posee un margen de seguridad alarmantemente estrecho.",
  mechanism: "Agonista superpotente y altamente selectivo de los receptores de serotonina 5-HT₂A, con una afinidad muy superior a la de los psicodélicos clásicos.",
  doses: {
    threshold: "100 - 200 microgramos (0.1 - 0.2 mg)",
    low: "200 - 500 mcg",
    medium: "500 - 800 mcg (Dosis estándar sublingual / bucal)",
    high: "800 - 1200 mcg",
    heavy: "1200+ mcg (Riesgo extremo de sobredosis letal, convulsiones y fallo multiorgánico)"
  },
  duration: {
    onset: "15 - 45 minutos (Vía sublingual/bucal - No es activo tragado de golpe)",
    peak: "2 - 4 horas",
    comeDown: "2 - 3 horas",
    total: "6 - 10 horas"
  },
  spainPrice: "Económico en el mercado negro (frecuentemente vendido de forma fraudulenta como 'LSD')",
  risks: [
    "Altísimo riesgo de sobredosis mortal incluso a dosis pequeñas debido a su estrecho margen terapéutico",
    "Vasoconstricción periférica extrema, coloración azulada en extremidades, taquicardia severa e hipertensión crítica",
    "Convulsiones tónico-clónicas generalizadas, edema cerebral y fallo cardíaco",
    "Brotes psicóticos agudos y terrorífico impacto psicológico"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Cualquier otro estimulante, IMAOs y sustancias vasoactivas. Su combinación o una sobredosis accidental por confusión con LSD conlleva un riesgo de muerte muy elevado."
},
{
  slug: "adderall",
  name: "Adderall",
  chemical: "Sales mixtas de anfetaminas (dextroanfetamina y levoanfetamina)",
  category: "Estimulante",
  subtype: "Feniletilamina (Sales mixtas)",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Fármaco estimulante compuesto por una combinación de sales de anfetamina, recetado principalmente en EE.UU. para el TDAH y la narcolepsia. Muy popular en entornos académicos y laborales por su potente capacidad para elevar la concentración, la energía y eliminar por completo la fatiga.",
  mechanism: "Inhibidor de la recaptación e inductor masivo de la liberación de dopamina y noradrenalina en el sistema nervioso central a través de los transportadores DAT y NET.",
  doses: {
    threshold: "5 - 10 mg",
    low: "10 - 20 mg",
    medium: "20 - 30 mg (Dosis clínica estándar)",
    high: "30 - 60 mg",
    heavy: "60+ mg (Riesgo elevado de taquicardia, ataques de pánico, insomnio y psicosis)"
  },
  duration: {
    onset: "20 - 30 minutos (Liberación inmediata)",
    peak: "1 - 3 horas",
    comeDown: "3 - 5 horas",
    total: "4 - 6 horas (Versiones XR / de acción prolongada: hasta 10-12 horas)"
  },
  spainPrice: "Muy infrecuente en farmacias de España (medicamento no comercializado habitualmente bajo este nombre comercial; predominan otros equivalentes como el metilfenidato o la lisdexanfetamina)",
  risks: [
    "Alto potencial de dependencia psicológica, tolerancia rápida y fuerte impulso de re-dosificar",
    "Cardiotoxicidad: taquicardia, aumento severo de la presión arterial y riesgo de arritmias",
    "Insomnio severo, pérdida drástica de peso, pérdida de apetito y sequedad bucal",
    "Ansiedad aguda, irritabilidad, cambios bruscos de humor y psicosis anfetamínica en consumos prolongados"
  ],
  deadlyMix: "MORTAL: IMAOs (Crisis hipertensiva severa y derrame cerebral letal). Peligroso con otros estimulantes potentes y alcohol (enmascara la embriaguez aumentando el riesgo de intoxicación etílica)."
},
{
  slug: "crack",
  name: "Crack (Cocaína en roca / Base libre)",
  chemical: "Benzoilmetilecgonina clorhidrato convertida a base libre",
  category: "Estimulante",
  subtype: "Tropano / Base libre",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Forma de base libre de la cocaína obtenida al cocinar el clorhidrato de cocaína con bicarbonato sódico y agua, eliminando las sales. Se fuma en pipa, vaporizándose a alta temperatura y llegando al cerebro en cuestión de segundos a través de los pulmones. Produce un 'flash' o subidón eufórico extremadamente intenso, repentino y de muy corta duración, seguido inmediatamente de un vacío y un deseo compulsivo desbocado por repetir la dosis.",
  mechanism: "Inhibidor potentísimo de la recaptación de los neurotransmisores monoaminérgicos (dopamina, serotonina y noradrenalina) al unirse a sus transportadores (DAT, NET, SERT). Al ser fumado, penetra en la barrera hematoencefálica con una velocidad fulminante, provocando una inundación hiperaguda de dopamina en el núcleo accumbens y los circuitos de recompensa.",
  doses: {
    threshold: "10 - 25 mg",
    low: "25 - 50 mg",
    medium: "50 - 100 mg (Dosis estándar por calada/pipa)",
    high: "100 - 200 mg",
    heavy: "200+ mg (Riesgo extremo de infarto fulminante, convulsiones y colapso respiratorio)"
  },
  duration: {
    onset: "Menos de 10 - 15 segundos (Vía pulmonar / fumada)",
    peak: "2 - 5 minutos",
    comeDown: "5 - 10 minutos",
    total: "10 - 20 minutos (Con un 'craving' o bajón inmediato sumamente agresivo que empuja al consumo compulsivo en bucle)"
  },
  spainPrice: "40€ - 60€ por gramo (o en rocas dosificadas de menor cantidad en entornos marginales)",
  risks: [
    "Potencial adictivo físico y psicológico devastador y casi inmediato, generando dependencia severa desde los primeros consumos",
    "Cardiotoxicidad aguda crítica: riesgo altísimo de infarto agudo de miocardio, arritmias ventriculares letales e ictus hemorrágico incluso en personas jóvenes y sanas",
    "Psicosis paranoide aguda, alucinaciones tácticas y visuales, agresividad extrema y desintegración conductual durante las sesiones de consumo intensivo (*binges*)",
    "Deterioro físico acelerado, quemaduras en labios y dedos ('crack thumb/lip') y destrucción rápida de la salud mental"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol (metaboliza en cocaetilena, disparando la cardiotoxicidad y el riesgo de muerte súbita). Igualmente letal con IMAOs, Opioides (riesgo extremo de sobredosis cruzada por el efecto compensatorio de enmascaramiento) y otros Estimulantes mayores."
},
{
  slug: "taurina",
  name: "Taurina (Ácido 2-aminoetanosulfónico)",
  chemical: "Ácido 2-aminoetanosulfónico",
  category: "Estimulante",
  subtype: "Aminoácido orgánico / Suplemento",
  tier: "D",
  image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80",
  description: "Aminoácido sulfónico no esencial presente de forma natural en el cuerpo humano (especialmente en el cerebro, la retina, el tejido cardíaco y los músculos) y en alimentos de origen animal. Es un ingrediente muy común en bebidas energéticas (como Red Bull o Monster) por su papel en la regulación osmótica, la modulación de la actividad de los neurotransmisores y la protección celular, ayudando a mitigar la hiperestimulación o el nerviosismo excesivo provocado por la cafeína.",
  mechanism: "Actúa como un neuromodulador inhibidor y agonista débil de los receptores de glicina y GABA, facilitando la homeostasis del calcio intracelular, reduciendo el estrés oxidativo y estabilizando las membranas celulares sin poseer propiedades psicoactivas estimulantes directas sobre el sistema nervioso central.",
  doses: {
    threshold: "250 - 500 mg",
    low: "500 - 1000 mg",
    medium: "1000 - 3000 mg (Dosis estándar en suplementación o bebidas energéticas)",
    high: "3000 - 5000 mg",
    heavy: "5000+ mg (Generalmente bien tolerada por el organismo; dosis extremadamente altas pueden causar molestias estomacales leves)"
  },
  duration: {
    onset: "30 - 60 minutos (Vía oral)",
    peak: "1.5 - 2 horas",
    comeDown: "No aplica (se metaboliza y excreta de forma natural)",
    total: "4 - 6 horas"
  },
  spainPrice: "Muy económico (Disponible en farmacias, herbolarios y supermercados en formato de suplemento o bebida / ~5€ - 15€ el bote de polvo/cápsulas)",
  risks: [
    "Excepcionalmente segura; carece de toxicidad significativa o potencial de abuso o dependencia",
    "Molestias gastrointestinales leves o diarrea ocasional en caso de ingesta masiva de suplementos puros en ayunas",
    "No presenta riesgos cardiovasculares intrínsecos (por el contrario, estudios sugieren un efecto neutro o ligeramente protector sobre la presión arterial)"
  ],
  deadlyMix: "Ninguna interacción química peligrosa o mortal. Al contrario, suele combinarse de forma segura con cafeína u otros estimulantes para suavizar los picos de ansiedad y palpitaciones."
},
{
  slug: "mecatilona",
  name: "Mecatilona",
  chemical: "Denominación alternativa / variante coloquial de Metilona (3,4-metilendioxin-N-metilcatinona)",
  category: "Estimulante",
  subtype: "Catinona sintética / Entactógeno",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Término coloquial o erróneo utilizado frecuentemente en la calle para referirse a la Metilona (MDMC). Comparte exactamente el mismo perfil farmacológico, estructura y efectos que la metilona: un compuesto entactógeno y estimulante emparentado con el MDMA y las catinonas.",
  mechanism: "Acción dual como inhibidor de la recaptación y agente liberador de serotonina, dopamina y noradrenalina mediante su interacción directa con los transportadores monoaminérgicos.",
  doses: {
    threshold: "30 - 50 mg",
    low: "50 - 100 mg",
    medium: "100 - 180 mg (Dosis estándar oral)",
    high: "180 - 250 mg",
    heavy: "250+ mg (Alto riesgo de sobreestimulación, taquicardia y efectos secundarios adversos)"
  },
  duration: {
    onset: "20 - 40 minutos",
    peak: "1.5 - 2.5 horas",
    comeDown: "1 - 2 horas",
    total: "3 - 5 horas (Con fuerte tendencia a la re-dosificación compulsiva)"
  },
  spainPrice: "25€ - 40€ por gramo en mercados ilícitos o de sustancias de diseño",
  risks: [
    "Fuerte impulso psicológico de 'craving' o deseo de re-dosificar al decaer los efectos",
    "Bajón anímico pronunciado, fatiga y apatía debido al agotamiento temporal de los neurotransmisores",
    "Bruxismo, sudoración, taquicardia e hipertermia",
    "Riesgo de neurotoxicidad y agotamiento del sistema serotoninérgico con el uso frecuente"
  ],
  deadlyMix: "MORTAL / CRÍTICO: IMAOs (Síndrome serotoninérgico fulminante). Peligroso con otros estimulantes potentes (cocaína, anfetaminas, MDMA) y alcohol por la extrema sobrecarga cardiovascular."
},
{
  slug: "morfina",
  name: "Morfina",
  chemical: "(5alpha,6alpha)-7,8-didehidro-4,5-epoxi-17-metilmorfinan-3,6-diol",
  category: "Depresora",
  subtype: "Opiáceo mayor / Alcaloide natural del opio",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "El principal y más potente alcaloide natural presente en el opio (Papaver somniferum). Es el estándar de oro histórico y médico contra el cual se miden todos los demás analgésicos opiáceos. Produce una intensa analgesia, sedación profunda, relajación muscular y un profundo bienestar físico y mental.",
  mechanism: "Agonista potente y de alta afinidad en los receptores opioides mu ($\mu$) en el sistema nervioso central y periférico, inhibiendo la transmisión de las señales nociceptivas (dolor) y reduciendo drásticamente la actividad neuronal en los centros respiratorios y de recompensa.",
  doses: {
    threshold: "5 - 10 mg (Oral) / 2 - 5 mg (Intravenoso)",
    low: "10 - 20 mg (Oral)",
    medium: "20 - 40 mg (Oral - Dosis clínica estándar)",
    high: "40 - 80 mg (Oral)",
    heavy: "80+ mg (Riesgo extremo de depresión respiratoria severa, coma y parada cardiorrespiratoria)"
  },
  duration: {
    onset: "Oral: 30 - 60 min | Intravenoso: 2 - 5 min | Subcutáneo/Intramuscular: 10 - 20 min",
    peak: "20 - 60 minutos (según vía de administración)",
    comeDown: "1 - 2 horas",
    total: "3 - 6 horas (Formulaciones de liberación prolongada: hasta 12 horas)"
  },
  spainPrice: "Receta médica obligatoria / Medicamento financiado en farmacias para dolor severo (~10€ - 30€ según formato)",
  risks: [
    "Altísimo potencial de dependencia física y psicológica, generando síndrome de abstinencia severo ('mono') ante la interrupción brusca",
    "Depresión respiratoria aguda potencialmente mortal, especialmente en caso de sobredosis o mezcla con otros depresores",
    "Estreñimiento crónico grave, náuseas, vómitos, mareos, hipotensión ortostática y retención urinaria",
    "Tolerancia rápida, requiriendo dosis cada vez mayores para lograr el mismo efecto analgésico o eufórico"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina, GHB/GBL y cualquier otro depresor del sistema nervioso central. La combinación con depresores potencia sinérgicamente el riesgo de asfixia letal."
},
{
  slug: "gas-butano",
  name: "Gas Butano (Inhalantes / Disolventes volátiles)",
  chemical: "Butano (C4H10) / Mezclas de hidrocarburos alifáticos licuados",
  category: "Disociativa",
  subtype: "Inhalante volátil / Anestésico gaseoso",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Gas hidrocarburo licuado de uso doméstico e industrial (encendedores, bombonas) empleado ilícitamente como inhalante recreativo. Al ser inhalado directamente, desplaza el oxígeno en los pulmones y produce una intoxicación aguda caracterizada por mareos intensos, euforia breve, distorsiones auditivas y visuales, disociación profunda y pérdida de conciencia. Posee un perfil de neurotoxicidad y letalidad extremadamente elevado.",
  mechanism: "Actúa de forma no selectiva alterando las membranas neuronales y modulando canales iónicos (potenciando la actividad de receptores GABA e inhibiendo receptores NMDA), provocando una depresión generalizada y fulminante del sistema nervioso central.",
  doses: {
    threshold: "Inhalación única directa de baja concentración (Altamente impredecible)",
    low: "Inhalación controlada de bolsa/dosificador (Extremadamente peligroso)",
    medium: "Inhalación repetida",
    high: "Consumo directo prolongado de bombona/carga",
    heavy: "Saturación pulmonar masiva (Riesgo máximo inmediato de muerte súbita)"
  },
  duration: {
    onset: "Segundos tras la inhalación",
    peak: "1 - 3 minutos",
    comeDown: "5 - 15 minutos",
    total: "15 - 30 minutos (Acompañado frecuentemente de resaca intensa, confusión y cefalea severa)"
  },
  spainPrice: "Económico y de libre acceso comercial (Recargas de mechero o bombonas de camping gas / 2€ - 15€)",
  risks: [
    "Síndrome de muerte súbita por inhalación (*Sudden Sniffing Death Syndrome*): parada cardíaca fulminante por arritmias ventriculares fatales o sensibilización del miocardio a la adrenalina, incluso en el primer uso",
    "Asfixia mecánica aguda y anoxia cerebral severa por desplazamiento del oxígeno en sangre",
    "Daño cerebral irreversible, atrofia cortical y destrucción masiva de la sustancia blanca y neuronas tras un uso repetido",
    "Congelaciones graves en labios, boca y vías respiratorias al inhalar gas presurizado directamente del envase"
  ],
  deadlyMix: "MORTAL / LETAL: Cualquier otro depresor del sistema nervioso central (Alcohol, Benzodiacepinas, Opiáceos) o la actividad física intensa inmediatamente posterior a la inhalación (que dispara el riesgo de infarto y muerte súbita por arritmia)."
},
{
  slug: "codeina",
  name: "Codeína (Metilmorfina)",
  chemical: "7,8-didehidro-4,5-epoxi-3-methoxy-17-methylmorphinan-6-ol",
  category: "Depresora",
  subtype: "Opiáceo menor / Alcaloide natural del opio",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide natural presente en el opio, de menor potencia que la morfina, utilizado habitualmente en medicina como antitusígeno y analgésico leve. En el ámbito recreativo, es la base de preparados farmacéuticos para la tos mezclados con refrescos (conocido popularmente como 'lean' o *Purple Drank*). Produce una sedación suave, relajación y bienestar corporal.",
  mechanism: "Actúa como un agonista débil de los receptores opioides mu ($\mu$). En el hígado, una pequeña fracción es desmetilada por la enzima hepática CYP2D6 para convertirse en morfina, que es la responsable principal de su efecto analgésico y eufórico.",
  doses: {
    threshold: "10 - 15 mg",
    low: "30 - 60 mg",
    medium: "60 - 120 mg (Dosis clínica o recreativa estándar)",
    high: "120 - 200 mg",
    heavy: "200+ mg (Aumento drástico de efectos secundarios, pico de náuseas y riesgo de depresión respiratoria)"
  },
  duration: {
    onset: "30 - 45 minutos (Vía oral)",
    peak: "1 - 2 horas",
    comeDown: "2 - 3 horas",
    total: "4 - 6 horas"
  },
  spainPrice: "Receta médica obligatoria para jarabes o comprimidos con codeína (~3€ - 10€ en farmacia)",
  risks: [
    "Potencial de dependencia física y tolerancia con el uso continuado",
    "Estreñimiento severo, mareos, somnolencia profunda, náuseas y picores intensos por liberación de histamina",
    "Depresión respiratoria a dosis elevadas o en metabolizadores ultrarrápidos de la enzima CYP2D6",
    "Riesgo de intoxicación grave si se consume junto a grandes cantidades de antihistamínicos o alcohol"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina y otros depresores del sistema nervioso central. La combinación con antihistamínicos en sobredosis multiplica la depresión respiratoria."
},
{
  slug: "metadona",
  name: "Metadona",
  chemical: "6-(dimetilamino)-4,4-difenilheptan-3-ona",
  category: "Depresora",
  subtype: "Opiáceo mayor sintético",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Opioide sintético de larga duración de acción, empleado principalmente en medicina como tratamiento de sustitución y deshabituación para la dependencia de otros opiáceos (como la heroína) y para el control del dolor crónico severo. Bloquea eficazmente el síndrome de abstinencia y reduce el 'craving', aunque posee un perfil de acumulación y una vida media muy prolongadas.",
  mechanism: "Agonista potente de los receptores opioides mu ($\mu$) y, de forma relevante, antagonista de los receptores NMDA y bloqueador de la recaptación de serotonina y noradrenalina, lo que contribuye a su eficacia analgésica y a su capacidad para mitigar la abstinencia.",
  doses: {
    threshold: "5 - 10 mg (Estrictamente controlado por pauta médica)",
    low: "10 - 20 mg",
    medium: "20 - 40 mg (Dosis de mantenimiento clínica habitual)",
    high: "40 - 80 mg",
    heavy: "80+ mg o primeras tomas en personas sin tolerancia (Riesgo gravísimo de sobredosis letal retardada debido a su acumulación en tejidos)"
  },
  duration: {
    onset: "30 - 60 minutos (Vía oral)",
    peak: "2 - 4 horas",
    comeDown: "Se acumula en el organismo; los efectos disminuyen de forma muy gradual",
    total: "24 - 36 horas (Vida media prolongada, con riesgo de picos acumulativos si se re-dosifica diariamente)"
  },
  spainPrice: "Control médico estricto / Dispensación gratuita o regulada en centros de atención a las drogodependencias (CAD)",
  risks: [
    "Altísimo riesgo de sobredosis accidental por acumulación: su vida media prolongada hace que las dosis se solapen si se toma antes de que el cuerpo elimine la anterior",
    "Fuerte dependencia física y un síndrome de abstinencia extraordinariamente duradero, prolongado e intenso en comparación con otros opiáceos",
    "Prolongación del intervalo QT en el electrocardiograma, arritmias cardíacas graves y muerte súbita a dosis altas",
    "Sedación crónica, estreñimiento severo, sudoración excesiva, ganancia de peso y disminución de la libido"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina y cualquier otro depresor del sistema nervioso central. La combinación con depresores o con fármacos que alteren el ritmo cardíaco multiplica exponencialmente el riesgo de parada cardiorrespiratoria mortal."
},
{
  slug: "hidrocodona",
  name: "Hidrocodona",
  chemical: "(5alpha)-4,5-epoxi-3-methoxy-17-methylmorphinan-6-one",
  category: "Depresora",
  subtype: "Opiáceo mayor / Derivado semisintético",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Opioide semisintético derivado de la codeína (a través de la modificación de la molécula), con una potencia analgésica y eufórica superior a esta y comparable o ligeramente inferior a la morfina. Se utiliza ampliamente en contextos clínicos internacionales como analgésico potente y antitusígeno. Produce una marcada relajación corporal, euforia y sedación profunda.",
  mechanism: "Agonista selectivo de los receptores opioides mu ($\mu$) en el sistema nervioso central, inhibiendo la transmisión de señales nociceptivas y alterando la respuesta emocional al dolor mediante la reducción de la excitabilidad neuronal.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 10 mg",
    medium: "10 - 20 mg (Dosis clínica o recreativa estándar sin tolerancia)",
    high: "20 - 40 mg",
    heavy: "40+ mg (Alto riesgo de depresión respiratoria severa y sobredosis en usuarios no tolerantes)"
  },
  duration: {
    onset: "10 - 20 minutos (Vía oral)",
    peak: "1 - 1.5 horas",
    comeDown: "1 - 2 horas",
    total: "4 - 6 horas (Formulaciones de liberación prolongada: hasta 12 horas)"
  },
  spainPrice: "Restringido / Escasa disponibilidad comercial en España (sujeto a prescripción médica especial o estupefacientes)",
  risks: [
    "Elevado potencial de dependencia física, tolerancia rápida y adicción psicológica severa",
    "Depresión respiratoria aguda, letargo extremo, náuseas, vómitos y estreñimiento crónico",
    "Riesgo crítico de sobredosis mortal si se combina con otros depresores del sistema nervioso central",
    "Daño hepático grave secundario si se consume en preparaciones farmacéuticas combinadas con altas dosis de paracetamol (acetaminofén)"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Pregabalina y otros depresores del sistema nervioso central. Las mezclas con depresores potencian exponencialmente el riesgo de parada cardiorrespiratoria por asfixia."
},
{
  slug: "fenobarbital",
  name: "Fenobarbital",
  chemical: "5-etil-5-fenilbarbitúrico",
  category: "Depresora",
  subtype: "Barbitúrico",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Uno de los barbitúricos más antiguos y duraderos, utilizado históricamente como sedante, hipnótico y anticonvulsivo principal. En la actualidad su uso médico en humanos es muy restringido (principalmente para tipos específicos de epilepsia o protocolos hospitalarios), habiendo sido desplazado por las benzodiazepinas debido al peligro extremo de sobredosis y su estrecho margen terapéutico.",
  mechanism: "Potencia y prolonga la acción del neurotransmisor inhibidor GABA al unirse al receptor GABA-A de forma alostérica, aumentando la duración de la apertura del canal de cloruro. A diferencia de las benzodiazepinas, a altas concentraciones puede abrir directamente los canales de cloruro incluso en ausencia de GABA, lo que explica su altísima capacidad depresora central.",
  doses: {
    threshold: "15 - 30 mg",
    low: "30 - 60 mg",
    medium: "60 - 120 mg (Dosis clínica estándar como anticonvulsivo o sedante)",
    high: "120 - 200 mg",
    heavy: "200+ mg (Riesgo severo de coma, colapso circulatorio y depresión respiratoria mortal)"
  },
  duration: {
    onset: "20 - 60 minutos (Oral) / Inmediato vía intravenosa hospitalaria",
    peak: "2 - 4 horas",
    comeDown: "Varios horas de letargo residual",
    total: "10 - 24 horas (Vida media muy prolongada con fuerte tendencia a la acumulación tisular)"
  },
  spainPrice: "Receta médica de estupefacientes / Uso mayoritariamente hospitalario y neurológico estricto",
  risks: [
    "Estrecho margen terapéutico: la diferencia entre una dosis efectiva y una dosis letal por depresión respiratoria es peligrosamente pequeña",
    "Alto potencial de dependencia física y tolerancia, con un síndrome de abstinencia extremadamente peligroso (delirium, convulsiones potencialmente mortales, similar al del alcohol)",
    "Sedación profunda, ataxia, confusión mental severa, deterioro cognitivo y letargo prolongado",
    "Potente inductor enzimático hepático (CYP450), alterando drásticamente el metabolismo de numerosos medicamentos"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Opiáceos, Benzodiacepinas y cualquier otro depresor del sistema nervioso central. La combinación con alcohol o narcóticos produce una depresión respiratoria fulminante y colapso cardiovascular letal."
},
{
  slug: "pentobarbital",
  name: "Pentobarbital",
  chemical: "5-etil-5-(1-metilbutil)barbitúrico",
  category: "Depresora",
  subtype: "Barbitúrico de acción corta/intermedia",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Barbitúrico potente de acción corta e inicio rápido, utilizado históricamente como sedante, hipnótico para el insomnio grave y anestésico quirúrgico. Debido a su extremada toxicidad, su estrechísimo margen terapéutico y su elevado uso histórico en suicidios y sobredosis accidentales, su uso clínico en humanos ha sido prácticamente abandonado en favor de fármacos más seguros (como las benzodiazepinas), siendo empleado hoy en día casi exclusivamente en medicina veterinaria para eutanasia y en protocolos de asistencia médica para el bien morir en jurisdicciones específicas.",
  mechanism: "Modulador alostérico positivo del receptor GABA-A. Prolonga notablemente el tiempo de apertura de los canales de cloruro mediados por GABA e imita su acción a altas concentraciones, provocando una inhibición masiva, rápida y profunda de la actividad del sistema nervioso central.",
  doses: {
    threshold: "30 - 50 mg",
    low: "50 - 100 mg",
    medium: "100 - 200 mg (Dosis clínica histórica como hipnótico)",
    high: "200 - 400 mg",
    heavy: "400+ mg (Riesgo crítico e inmediato de coma profundo, colapso cardiovascular y parada cardiorrespiratoria letal)"
  },
  duration: {
    onset: "15 - 30 minutos (Oral) / 1-3 minutos (Intravenoso)",
    peak: "1 - 2 horas",
    comeDown: "4 - 8 horas de letargo residual severo",
    total: "6 - 12 horas"
  },
  spainPrice: "No disponible comercialmente para uso humano en España (restringido a uso veterinario y protocolos eutanásicos autorizados)",
  risks: [
    "Margen terapéutico extremadamente estrecho: la dosis necesaria para inducir el sueño o la sedación está peligrosamente cerca de la dosis que causa la muerte por asfixia",
    "Alto potencial de dependencia física y tolerancia rápida, con un síndrome de abstinencia severo, agudo y potencialmente mortal (convulsiones, psicosis y delirium similar al del alcohol)",
    "Depresión respiratoria fulminante, hipotensión severa, shock y pérdida total de reflejos protectores de la vía aérea",
    "Fuerte amnesia retrógrada y confusión profunda en caso de intoxicación no letal"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Opiáceos, Benzodiacepinas y cualquier otro depresor del sistema nervioso central. La combinación con alcohol multiplica sinérgicamente la depresión central, provocando la muerte súbita por parada respiratoria."
},
{
  slug: "escopolamina",
  name: "Escopolamina (Burundanga / Hioscina)",
  chemical: "(1S,2R,4S,5R,7s)-9-metil-3-oxa-9-azatriciclo[3.3.1.02,4]nonan-7-il (2S)-3-hidroxi-2-fenilpropanoato",
  category: "Disociativa",
  subtype: "Anticolinérgico / Alcaloide tropánico (Delirante)",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide natural derivado de plantas de la familia de las solanáceas (como el beleño, la mandrágora o la *Brugmansia* / floripondio). A diferencia de los disociativos clásicos (como la ketamina o el DXM), la escopolamina actúa como un potente delirante anticolinérgico. Produce un estado de amnesia anterógrada profunda, confusión delirante, pérdida de voluntad, alucinaciones vívidas y una desconexión total de la realidad, siendo tristemente célebre en el ámbito criminal bajo el nombre popular de 'burundanga' para la sumisión química.",
  mechanism: "Antagonista competitivo no selectivo de los receptores muscarínicos de acetilcolina (bloqueando principalmente los subtipos M1 a M5) tanto en el sistema nervioso central como en el periférico, interrumpiendo drásticamente la memoria, la cognición y las funciones parasimpáticas.",
  doses: {
    threshold: "0.1 - 0.2 mg (Uso médico clínico como antiemético o antiespasmódico)",
    low: "0.2 - 0.5 mg",
    medium: "0.5 - 1.0 mg (Aparición de efectos delirantes y amnésicos marcados)",
    high: "1.0 - 2.0 mg",
    heavy: "2.0+ mg (Riesgo extremo de intoxicación anticolinérgica aguda, coma, hipertermia severa y colapso cardiovascular)"
  },
  duration: {
    onset: "15 - 30 minutos (Vía oral / mucosa) / Inmediato (Intravenoso)",
    peak: "1 - 3 horas",
    comeDown: "Varios horas de confusión residual",
    total: "6 - 12 horas (Con amnesia y efectos cognitivos residuales que pueden extenderse durante días)"
  },
  spainPrice: "Restringido a prescripción médica en formulaciones específicas (como parches transdérmicos para el mareo o uso hospitalario); nulo valor comercial recreativo voluntario por su extrema toxicidad y desagradabilidad.",
  risks: [
    "Inducción de amnesia anterógrada total: incapacidad absoluta para recordar los eventos sucedidos bajo sus efectos, facilitando la vulnerabilidad extrema y la sumisión química",
    "Síndrome anticolinérgico central y periférico grave: sequedad extrema en mucosas, midriasis acentuada (visión borrosa incapacitante), retención urinaria, taquicardia extrema e hipertermia maligna (golpe de calor por cese de la sudoración)",
    "Delirio agudo, terror paralizante, alucinaciones aterradoras e incapacidad total para discernir la realidad de la fantasía",
    "Riesgo de sobredosis mortal por fallo respiratorio, colapso circulatorio o accidentes derivados del estado de delirio y desorientación profunda"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol y cualquier otro fármaco con actividad anticolinérgica o depresora del sistema nervioso central. La combinación con depresores o sustancias estimulantes agrava drásticamente la taquicardia, la hipertensión y el riesgo de fallo sistémico."
},
{
  slug: "atropina",
  name: "Atropina",
  chemical: "(8-methyl-8-azabicyclo[3.2.1]oct-3-yl) 3-hydroxy-2-phenylpropanoate (Racemato de hiosciamina)",
  category: "Disociativa",
  subtype: "Anticolinérgico / Alcaloide tropánico (Delirante)",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Alcaloide natural tropánico extraído de plantas de la familia de las solanáceas (como *Atropa belladonna*, beleño y estramonio). Al igual que la escopolamina, actúa como un potente agente anticolinérgico y delirante. Produce una alteración radical de la percepción, alucinaciones aterradoras, visión borrosa extrema, taquicardia severa y un bloqueo general de las funciones del sistema nervioso parasimpático. Su uso recreativo es extremadamente peligroso debido a su amplísimo perfil de toxicidad.",
  mechanism: "Antagonista competitivo no selectivo de los receptores muscarínicos de acetilcolina (bloqueando los subtipos M1 a M5). Inhibe la transmisión colinérgica tanto en el sistema nervioso central como en el periférico (órganos efectores autonómicos), alterando drásticamente la cognición, la memoria y bloqueando las secreciones corporales.",
  doses: {
    threshold: "0.2 - 0.5 mg (Uso clínico estricto en bradicardias o como antídoto)",
    low: "0.5 - 1.0 mg (Sequedad de boca intensa, midriasis y taquicardia inicial)",
    medium: "1.0 - 2.0 mg (Alteración del pensamiento, confusión y visión marcadamente borrosa)",
    high: "2.0 - 5.0 mg",
    heavy: "5.0+ mg (Intoxicación anticolinérgica aguda grave: delirio florido, incapacidad para orinar, hipertermia maligna y colapso circulatorio)"
  },
  duration: {
    onset: "15 - 30 minutos (Vía oral / intramuscular)",
    peak: "1 - 2 horas",
    comeDown: "Varios horas de confusión y midriasis residual",
    total: "4 - 8 horas (Con efectos periféricos visuales y sequedad que pueden prolongarse más de 24 horas)"
  },
  spainPrice: "Restringido a uso hospitalario y de emergencias médicas (medicamento sujeto a prescripción estricta; sin valor recreativo seguro)",
  risks: [
    "Síndrome anticolinérgico central y periférico severo ('ciego como un murciélago, loco como un sombrerero, rojo como una remolacha, seco como un hueso, caliente como una liebre')",
    "Midriasis acentuada con fotofobia y parálisis temporal de la acomodación visual (incapacidad total para enfocar)",
    "Taquicardia extrema, arritmias ventriculares e hipertensión arterial con riesgo de infarto",
    "Hipertermia severa por cese absoluto de la sudoración, lo que puede provocar daño cerebral o golpe de calor mortal"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Antihistamínicos de primera generación, antipsicóticos y cualquier fármaco con propiedades anticolinérgicas o depresoras, ya que potencian exponencialmente la toxicidad sistémica, el delirio y el colapso cardiovascular."
},
{
  slug: "amanita-muscaria-muscimol",
  name: "Amanita muscaria / Muscimol",
  chemical: "5-(aminometil)isoxazol-3-ol (Muscimol, principal principio activo psicoactivo)",
  category: "Disociativa",
  subtype: "Alcaloide isoxazólico / Delirante / Sedante-hipnótico atípico",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Hongo psicodélico e histórico (*Amanita muscaria*, característico por su sombrero rojo con topos blancos) y su principal compuesto psicoactivo aislado, el muscimol (convertido a partir del ácido iboténico mediante desecación o decarboxilación). A diferencia de los hongos psilocibios, no actúa sobre la serotonina, sino que produce un estado único de embriaguez profunda, sedación, alteraciones espaciales, micro/macropsias, sueños lúcidos y delirio onírico.",
  mechanism: "El muscimol actúa como un potente y selectivo agonista ortostérico de los receptores GABA-A, cruzando la barrera hematoencefálica y potenciando potentemente la inhibición neuronal en el sistema nervioso central. (Nota: el precursor natural, ácido iboténico, es un agonista excitotóxico de los receptores NMDA que se descarboxila a muscimol al secar el hongo).",
  doses: {
    threshold: "1 - 3 g de hongo seco (aprox. 1 - 3 mg de muscimol aislado)",
    low: "3 - 5 g de hongo seco (3 - 5 mg)",
    medium: "5 - 10 g de hongo seco / Dosis estándar recreativa (5 - 10 mg de muscimol)",
    high: "10 - 15 g de hongo seco (10 - 15 mg)",
    heavy: "15+ g de hongo seco (Riesgo elevado de letargo profundo, confusión extrema, espasmos y coma temporal)"
  },
  duration: {
    onset: "30 - 90 minutos (Vía oral)",
    peak: "3 - 5 horas",
    comeDown: "2 - 3 horas",
    total: "6 - 10 horas (Con posterior propensión a un sueño profundo y reparador)"
  },
  spainPrice: "Legalidad alegal / Venta comercial libre en algunos establecimientos especializados como producto ornamental o extracto (~15€ - 30€ por porción o envase)",
  risks: [
    "Náuseas intensas, salivación profusa, sudoración y espasmos musculares leves durante la fase de subida (principalmente si el hongo no ha sido correctamente descarboxilado y contiene ácido iboténico)",
    "Confusión mental profunda, pérdida de la coordinación motora (ataxia similar a la embriaguez alcohólica) y desorientación espacial",
    "SUEÑO COMATOSO: Propensión a inducir un sueño extremadamente profundo o soplado del que la persona puede ser difícil de despertar temporalmente",
    "Riesgo de intoxicación grave por confusión de la especie con setas tóxicas reales del género *Amanita* (como *Amanita phalloides*), lo cual sí resulta mortal para el hígado"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, Benzodiacepinas, Barbitúricos y otros depresores clásicos del sistema nervioso central. La combinación con agonistas o moduladores directos del GABA potencia de forma drástica y peligrosa la depresión respiratoria y el letargo profundo."
},
{
  slug: "marihuana",
  name: "Marihuana (Cogollos / Inflorescencias de Cannabis)",
  chemical: "Mezcla compleja de fitocannabinoides, destacando el Delta-9-tetrahidrocannabinol (THC) y cannabidiol (CBD)",
  category: "Psicodélica",
  subtype: "Cannabinoide natural / Perturbador suave",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Inflorescencias secas de la planta *Cannabis sativa* o *Cannabis indica*. Es una de las sustancias psicoactivas más consumidas del mundo. Produce una alteración sensorial moderada, relajación corporal, euforia leve, risa espontánea, aumento del apetito y cambios en la percepción del tiempo y el espacio.",
  mechanism: "Agonista parcial de los receptores cannabinoides CB1 (en el sistema nervioso central) y CB2 (en el sistema periférico e inmunológico) del sistema endocannabinoide, modulando la liberación de diversos neurotransmisores como dopamina, glutamato y GABA.",
  doses: {
    threshold: "2.5 - 5 mg de THC (Vía oral) / 1-2 inhalaciones (Fumada)",
    low: "5 - 10 mg de THC",
    medium: "10 - 20 mg de THC (Dosis recreativa estándar)",
    high: "20 - 40 mg de THC",
    heavy: "40+ mg de THC (Alto riesgo de ataques de pánico, taquicardia, paranoia y desorientación aguda)"
  },
  duration: {
    onset: "Inmediato (Fumada/Vaporizada) | 30 - 90 minutos (Vía oral / Edibles)",
    peak: "15 - 30 minutos (Fumada) | 2 - 3 horas (Vía oral)",
    comeDown: "1 - 2 horas",
    total: "2 - 4 horas (Fumada) | 6 - 12 horas (Vía oral, con efectos prolongados)"
  },
  spainPrice: "6€ - 10€ por gramo (en mercado ilícito / Asociaciones Cannábicas autorizadas)",
  risks: [
    "Aparición de episodios de ansiedad aguda, ataques de pánico y paranoia transitoria, especialmente en usuarios noveles o con cepas de THC muy elevado",
    "Déficit temporal de memoria a corto plazo, alteración de la coordinación motora y de los reflejos (incompatibilidad absoluta con la conducción)",
    "Síndrome amotivacional y tolerancia con el uso crónico y diario",
    "Desencadenamiento o aceleración de brotes psicóticos latentes en personas con predisposición genética"
  ],
  deadlyMix: "Precaución moderada: Alcohol (potencia drásticamente las náuseas, el mareo y la 'pálida' o hipotensión ortostática). No suele ser mortal por sí sola, pero combinada con grandes cantidades de depresores incrementa el riesgo de síncope."
},
{
  slug: "hachis",
  name: "Hachís (Resina de Cannabis)",
  chemical: "Concentrado de resina rica en Delta-9-tetrahidrocannabinol (THC) y otros cannabinoides",
  category: "Psicodélica",
  subtype: "Concentrado cannabinoide natural",
  tier: "C",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Producto derivado del cannabis que se elabora compactando y procesando los tricomas glandulares (resina) extraídos de la planta hembra. Al concentrar las glándulas de resina, suele poseer una potencia de THC considerablemente superior a la de la flor o cogollo tradicional, produciendo un efecto más físico, pesado, narcótico y profundamente introspectivo.",
  mechanism: "Activación directa y de alta densidad de los receptores cannabinoides CB1 y CB2 en el sistema nervioso central y periférico a través de sus altas concentraciones de fitocannabinoides.",
  doses: {
    threshold: "Fracción muy pequeña (aprox. 0.05 g o 5-10 mg de THC equivalente)",
    low: "0.1 g",
    medium: "0.2 - 0.3 g (Dosis estándar fumada / vaporizada)",
    high: "0.4 - 0.5 g",
    heavy: "0.5+ g (Riesgo elevado de sedación extrema, confusión, taquicardia y bajón tensional severo)"
  },
  duration: {
    onset: "Inmediato (Fumado mezclado con tabaco o puro) / 30 - 90 min si se ingiere",
    peak: "20 - 45 minutos",
    comeDown: "1 - 2 horas",
    total: "3 - 5 horas (Efecto corporal más prolongado y 'pesado' que la flor convencional)"
  },
  spainPrice: "5€ - 8€ por gramo en el mercado ilícito",
  risks: [
    "Potencia superior a la media de los cogollos convencionales, incrementando el riesgo de saturación cannabinoide, mareos intensos y bajadas de tensión ('pálidas')",
    "Riesgo añadido de dependencia y tolerancia debido a la concentración de principios activos",
    "Alteración cognitiva profunda, apatía temporal y pérdida de reflejos motores",
    "En muchos mercados ilegales, el hachís adulterado puede contener contaminantes físicos o cortes sintéticos de baja calidad"
  ],
  deadlyMix: "Precaución moderada: Alcohol. La mezcla con alcohol multiplica los efectos de mareo, vómitos, vértigo y la incapacidad motora."
},
{
  slug: "extracciones-concentradas",
  name: "Extracciones Concentradas de Cannabis (BHO, Rosin, Wax, Shatter)",
  chemical: "Concentrados de alta pureza de fitocannabinoides (THC superior al 60-90%) y terpenos",
  category: "Psicodélica",
  subtype: "Concentrado cannabinoide de alta potencia",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Concentrados cannábicos de altísima potencia obtenidos mediante procesos físicos de presión y calor (Rosin) o mediante solventes químicos (Butane Hash Oil - BHO, dando lugar a texturas como Wax, Shatter o Live Resin). Presentan concentraciones de THC radicalmente superiores a las de la flor o el hachís convencional, generando una experiencia psicoactiva instantánea, de enorme intensidad cerebral y profunda relajación corporal.",
  mechanism: "Saturación masiva e inmediata de los receptores cannabinoides CB1 y CB2 en el sistema nervioso central debido a la gran biodisponibilidad y concentración de cannabinoides y terpenos.",
  doses: {
    threshold: "Mini-gota / calada muy leve (aprox. 5 - 10 mg de THC concentrado)",
    low: "10 - 25 mg de THC",
    medium: "25 - 50 mg de THC (Dosis estándar experimentada para vaporización / dab)",
    high: "50 - 100 mg de THC",
    heavy: "100+ mg de THC (Riesgo muy alto de desorientación severa, ataques de pánico agudo, taquicardia extrema y síncope)"
  },
  duration: {
    onset: "Inmediato (Vaporización / Dabbing)",
    peak: "5 - 15 minutos",
    comeDown: "1 - 2 horas",
    total: "2 - 4 horas (Con un residuo de aturdimiento mental y pesadez corporal prolongado)"
  },
  spainPrice: "30€ - 60€ por gramo (según pureza, método de extracción y calidad del material de partida)",
  risks: [
    "Tolerancia extrema y rápida: el consumo habitual de concentrados eleva la tolerancia al cannabis a niveles donde la flor convencional apenas surte efecto",
    "Ataques de pánico, episodios de ansiedad intensa y paranoias agudas mucho más frecuentes e intensos que con el cannabis herbal debido a la potencia desproporcionada",
    "Riesgo físico de quemaduras o accidentes con los sopletes y dispositivos de alta temperatura utilizados para el consumo (*rigs* de dabbing)",
    "En extracciones químicas caseras mal purgadas (BHO), riesgo de toxicidad por residuos de solventes orgánicos"
  ],
  deadlyMix: "Precaución moderada: Alcohol u otros depresores. La combinación multiplica drásticamente los mareos, las náuseas, la pérdida de control motor y el riesgo de hipotensión severa."
},
{
  slug: "spice-k2",
  name: "Spice / K2 (Cannabinoides Sintéticos)",
  chemical: "Mezcla de materia vegetal pulverizada rociada con diversos agonistas sintéticos de los receptores cannabinoides (ej. JWH-018, AM-2201, HU-210, etc.)",
  category: "Psicodélica",
  subtype: "Cannabinoide sintético / NPS (Nueva Sustancia Psicoactiva)",
  tier: "S",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Falsamente comercializadas durante años como alternativas legales a la marihuana bajo nombres llamativos como 'Spice', 'K2' o 'herbal incense'. Se trata de compuestos químicos sintéticos pulverizados sobre hierbas secas. A diferencia del THC natural (que es un agonista parcial), muchos cannabinoides sintéticos son agonistas totales con una afinidad y potencia infinitamente superiores en los receptores del cerebro, provocando efectos impredecibles, extremadamente intensos y potencialmente letales.",
  mechanism: "Agonistas totales y potentes de los receptores cannabinoides CB1 y CB2 en el sistema nervioso central. Su unión hiperactiva y desregulada genera cascadas de señalización neuronal aberrantes y alteraciones masivas de neurotransmisores.",
  doses: {
    threshold: "Imposible de calibrar (concentración heterogénea e irregular en la mezcla vegetal)",
    low: "Inhalación extremadamente leve (Riesgo elevado de sobredosis por 'puntos calientes' de producto)",
    medium: "Consumo estándar de una calada",
    high: "Fumar un porro completo",
    heavy: "Dosis repetidas (Riesgo máximo de psicosis aguda, convulsiones, fallo multiorgánico y parada cardíaca)"
  },
  duration: {
    onset: "Inmediato (Fumado)",
    peak: "5 - 15 minutos",
    comeDown: "30 - 60 minutos",
    total: "1 - 3 horas (Con efectos secundarios neuropsiquiátricos prolongados y resaca muy severa)"
  },
  spainPrice: "10€ - 25€ por gramo (en mercados ilícitos o tiendas en línea de investigación / *headshops* clandestinas)",
  risks: [
    "Toxicidad extrema e impredecible: debido a que la fórmula química cambia constantemente para esquivar la ley y el compuesto no se reparte de forma uniforme en la planta, dos caladas idénticas pueden provocar efectos totalmente dispares",
    "Brotes psicóticos agudos, ataques de pánico aterrorizantes, paranoia severa, pérdida de contacto con la realidad y catatonia temporal",
    "Convulsiones, temblores violentos, hipertensión arterial grave, taquicardia extrema e infarto de miocardio",
    "Alto potencial de dependencia física rápida, síndrome de abstinencia severo y daño renal o neurológico crónico"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, estimulantes y depresores del sistema nervioso central. La alteración cardiovascular extrema que provocan los sintéticos combinada con cualquier otra sustancia multiplica exponencialmente el riesgo de muerte súbita o ictus."
},
{
  slug: "hhc",
  name: "HHC (Hexahidrocannabinol)",
  chemical: "6,6,9-trimethyl-3-pentyl-6a,7,8,10a-tetrahydro-6H-benzo[c]chromen-1-ol (Derivado hidrogenado del THC)",
  category: "Psicodélica",
  subtype: "Cannabinoide semisintético",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Cannabinoide semisintético que se produce comercialmente mediante la hidrogenación del THC (añadiendo átomos de hidrógeno a la molécula). Se hizo muy popular como alternativa legal en numerosos mercados debido a un vacío regulatorio temporal. Produce efectos muy similares al THC tradicional —euforia moderada, relajación corporal y alteración sensorial—, aunque con una duración y perfil de pegada ligeramente distintos y una gran incertidumbre sobre sus impurezas de síntesis.",
  mechanism: "Se une y activa los receptores cannabinoides CB1 y CB2 en el sistema nervioso central y periférico con una afinidad similar o ligeramente inferior a la del Delta-9-THC, modulando de forma análoga la liberación de neurotransmisores.",
  doses: {
    threshold: "2.5 - 5 mg (Vapeo o edibles)",
    low: "5 - 10 mg",
    medium: "10 - 25 mg (Dosis estándar recreativa)",
    high: "25 - 50 mg",
    heavy: "50+ mg (Riesgo elevado de mareos intensos, ansiedad, taquicardia y sopor profundo)"
  },
  duration: {
    onset: "Inmediato (Vapeado) | 30 - 60 minutos (Vía oral)",
    peak: "20 - 45 minutos (Vapeado)",
    comeDown: "1 - 2 horas",
    total: "2 - 4 horas (Vapeado) | 4 - 8 horas (Vía oral)"
  },
  spainPrice: "10€ - 20€ por gramo (en vapers desechables o flores rociadas comercializadas en tiendas especializadas o internet)",
  risks: [
    "Falta de regulación y control de calidad en su fabricación: los procesos de hidrogenación industrial suelen dejar catalizadores metálicos pesados o subproductos químicos desconocidos en el producto final",
    "Tolerancia cruzada muy rápida con el THC convencional, elevando el consumo global de cannabinoides",
    "Posibilidad de desencadenar episodios de ansiedad aguda, paranoias y bajadas de tensión arterial en usuarios sensibles",
    "Efectos a largo plazo completamente inexplorados debido a la escasez de estudios clínicos en humanos"
  ],
  deadlyMix: "Precaución moderada: Alcohol u otros depresores. Al igual que el THC, la mezcla incrementa drásticamente las náuseas, los mareos, el vértigo y el riesgo de síncope por hipotensión."
},
{
  slug: "cbd",
  name: "CBD (Cannabidiol)",
  chemical: "2-[(1R,6R)-3-methyl-6-(1-methylethenyl)-2-cyclohexen-1-yl]-5-pentyl-1,3-benzenediol",
  category: "Psicodélica",
  subtype: "Cannabinoide no psicoactivo / Fitocannabinoide",
  tier: "D",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "El cannabinoide no psicoactivo más estudiado de la planta de cannabis. Carece por completo de efectos euforizantes o de alteración mental. Es altamente valorado y consumido por sus propiedades terapéuticas, destacando su capacidad ansiolítica, antiinflamatoria, analgésica y relajante muscular, sirviendo además como modulador para amortiguar los efectos adversos del THC.",
  mechanism: "Modulador alostérico negativo de los receptores CB1 (lo que atenúa la acción del THC), agonista de los receptores de serotonina 5-HT1A (efecto ansiolítico) y modulador de los canales TRPV1 relacionados con la percepción del dolor y la inflamación.",
  doses: {
    threshold: "5 - 10 mg (Sublingual o vaporizado)",
    low: "10 - 25 mg",
    medium: "25 - 50 mg (Dosis estándar de bienestar)",
    high: "50 - 100 mg",
    heavy: "100+ mg (Perfil de seguridad muy elevado; puede causar somnolencia leve)"
  },
  duration: {
    onset: "Inmediato (Vapeado) | 15 - 45 minutos (Aceite sublingual)",
    peak: "1 - 2 horas",
    comeDown: "1 hora",
    total: "3 - 6 horas"
  },
  spainPrice: "5€ - 12€ por gramo de flor / 20€ - 40€ por frasco de aceite en estancos y tiendas especializadas",
  risks: [
    "Sustancia extremadamente segura, no tóxica y sin potencial de dependencia",
    "Posibles interacciones leves con medicamentos metabolizados por el hígado (inhibición de enzimas CYP450) en dosis muy elevadas",
    "Efectos secundarios muy leves y ocasionales: sequedad bucal, ligera somnolencia o cambios transitorios en el apetito"
  ],
  deadlyMix: "Seguro / Sin interacciones letales. Compatible de forma inocua con prácticamente cualquier sustancia, ayudando a calmar la ansiedad inducida por estimulantes o psicodélicos."
},
{
  slug: "cbg-cbn",
  name: "CBG y CBN (Cannabigerol y Cannabinol)",
  chemical: "Ácido cannabigerólico y derivados (CBG) / 6,6,9-trimethyl-3-pentyl-6H-benzo[c]chromen-1-ol (CBN, producto de la degradación del THC)",
  category: "Psicodélica",
  subtype: "Cannabinoides menores no psicoactivos",
  tier: "D",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Cannabinoides menores presentes en el cannabis. El CBG es considerado el cannabinoide 'madre' o precursor a partir del cual se sintetizan los demás en la planta, destacando por sus propiedades antibacterianas, neuroprotectoras y estimulantes de la claridad mental sin efectos embriagadores. El CBN, por su parte, es un producto secundario de la degradación del THC, famoso por su potente acción sedante, relajante e inductora del sueño profundo.",
  mechanism: "El CBG actúa como agonista parcial de los receptores CB1 y CB2, y antagonista de los receptores TRPM8. El CBN muestra una mayor afinidad agonista por los receptores periféricos CB2 y una ligera unión a CB1, potenciando efectos sedantes sinérgica y sin la euforia del THC.",
  doses: {
    threshold: "2.5 - 5 mg",
    low: "5 - 15 mg",
    medium: "15 - 30 mg (Dosis estándar de uso funcional o nocturno)",
    high: "30 - 60 mg",
    heavy: "60+ mg (Seguro; potencia notablemente la somnolencia en el caso del CBN)"
  },
  duration: {
    onset: "15 - 30 minutos (Sublingual / Oral)",
    peak: "1 - 2 horas",
    comeDown: "1 hora",
    total: "4 - 6 horas"
  },
  spainPrice: "25€ - 50€ por extracto o aceite específico enriquecido en tiendas especializadas",
  risks: [
    "Excelente perfil de seguridad y nulo potencial de abuso o dependencia física",
    "El CBN puede inducir un estado de sopor o somnolencia pronunciada, por lo que no debe combinarse con tareas que requieran total alerta",
    "Escasa disponibilidad de estudios clínicos a gran escala en humanos comparado con el CBD"
  ],
  deadlyMix: "Seguro / Sin interacciones letales. El CBN puede potenciar levemente la somnolencia si se mezcla con otros inductores del sueño naturales o antihistamínicos."
},
{
  slug: "cloretilo",
  name: "Cloretilo (Cloruro de etilo)",
  chemical: "C2H5Cl",
  category: "Anestésico local / Crioanestésico",
  subtype: "Halogenuro de alquilo (Gas/Líquido presurizado)",
  tier: "B",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Agente crioanestésico tópico que actúa mediante un descenso drástico e inmediato de la temperatura de la piel por evaporación rápida. En el ámbito clínico y deportivo se utiliza para adormecer la zona de forma instantánea ante pequeños golpes, contracturas o antes de intervenciones menores. En contextos recreativos no médicos, se inhala a través de tejidos para buscar un efecto disociativo y de euforia rápida ('colocón exprés').",
  mechanism: "Al pulverizarse sobre la piel, se evapora de forma casi instantánea absorbiendo calor y bloqueando de manera transitoria la conducción nerviosa de los receptores del dolor por congelación superficial. Por vía inhalatoria, deprime de forma aguda el sistema nervioso central alterando la actividad eléctrica cerebral.",
  doses: {
    threshold: "N/A (Uso clínico normado por tiempo de pulverización de 2 a 5 segundos)",
    low: "Pulverización corta tópica (1-2 aplicaciones de pocos segundos sobre piel intacta)",
    medium: "Aplicación médica estándar en spray para bloqueo temporal de puntos de dolor o pequeñas cirugías",
    high: "Uso prolongado o excesivo en piel (riesgo alto de quemaduras severas por frío de hasta -200°C)",
    heavy: "Inhalación directa o recreativa descontrolada (riesgo crítico de depresión respiratoria y arritmias)"
  },
  duration: {
    onset: "Inmediato (Segundos tras la aplicación o inhalación)",
    peak: "1 - 2 minutos (Efecto crioanestésico o disociativo inicial)",
    comeDown: "5 - 10 minutos",
    total: "Menos de 15 minutos"
  },
  spainPrice: "De venta en farmacias bajo receta médica (aproximadamente 6€ - 15€ el envase en spray de 100g de marcas como Cloretilo Chemirosa)",
  risks: [
    "Quemaduras graves por congelación en la piel o mucosas si se aplica de forma excesiva o directa sin distancia de seguridad",
    "Irritación de vías respiratorias, mareos intensos, pérdida de coordinación y confusión por inhalación",
    "Depresión del sistema nervioso central y riesgo de síncope o pérdida de consciencia",
    "Sensibilización cardíaca al combinarse con estimulantes, disparando el riesgo de arritmias graves"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Alcohol, estimulantes potentes (riesgo cardíaco severo por sensibilización a catecolaminas) y otros depresores del SNC."
},
{
  slug: "floripondio",
  name: "Floripondio (Brugmansia / Trompeta del Ángel)",
  chemical: "Alcaloides tropánicos (Escopolamina, Hiosciamina, Atropina)",
  category: "Delirante / Planta alcaloidea",
  subtype: "Anticolinérgico natural (Solanácea)",
  tier: "A",
  image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
  description: "Planta arbustiva ornamental de la familia de las solanáceas, célebre por sus grandes flores colgantes en forma de trompeta. Sus tejidos contienen elevadas concentraciones de alcaloides tropánicos tóxicos. No produce un efecto psicodélico o recreativo agradable, sino un cuadro delirante anticolinérgico grave con amnesia, pérdida total del contacto con la realidad e intoxicación física severa.",
  mechanism: "Antagonista competitivo de los receptores muscarínicos de acetilcolina (mAChR) en el sistema nervioso central y periférico. Bloquea la transmisión colinérgica, inhibiendo las secreciones, paralizando la acomodación visual (midriasis) y desencadenando un estado de psicosis o delirio orgánico agudo.",
  doses: {
    threshold: "Variable e impredecible (Sensibilidad alta a infusiones o ingesta directa)",
    low: "Microdosis / Ingesta de partes mínimas (Sequedad de boca intensa, visión borrosa, taquicardia leve)",
    medium: "Infusión ligera o consumo de flores (Delirio activo, alucinaciones auditivas/visuales indistinguibles de la realidad)",
    high: "Consumo de 1 o más flores / Infusiones concentradas (Desorientación total, amnesia profunda, conducta errática peligrosa)",
    heavy: "Dosis elevadas / Sobredosis (Riesgo crítico de paro cardíaco, hipertermia severa, coma y muerte)"
  },
  duration: {
    onset: "15 - 45 minutos (Vía oral/infusión)",
    peak: "4 - 8 horas (Delirio agudo)",
    comeDown: "12 - 24 horas",
    total: "24 - 48 horas (Midriasis, confusión y visión borrosa persistentes hasta por varios días)"
  },
  spainPrice: "Planta de jardín/silvestre sin valor comercial ilegal (Sin mercado recreativo regulado)",
  risks: [
    "Intoxicación grave y paro cardiorrespiratorio por margen de seguridad extremadamente estrecho",
    "Psicosis delirante, conductas autolesivas o accidentes graves bajo la pérdida total del juicio",
    "Midriasis extrema paralizante y fotofobia con alteración visual prolongada durante varios días",
    "Amnesia anterógrada severa (incapacidad de recordar el episodio de intoxicación)"
  ],
  deadlyMix: "MORTAL / CRÍTICO: Antihistamínicos de primera generación, psicofármacos anticolinérgicos, estimulantes y alcohol. La combinación con otros depresores o reguladores cardíacos multiplica el riesgo de paro cardíaco e hipertermia mortal."
}


];