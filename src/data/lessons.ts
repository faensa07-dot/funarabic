export type ModuleKey = 'mufradat' | 'nahwu' | 'shorof' | 'kalimat'
export type Level = 'Pemula' | 'Menengah' | 'Lanjutan'

export type QuizQuestion = {
  prompt: string
  arabic?: string
  options: string[]
  answer: string
  explanation: string
}

export type MatchPair = {
  id: string
  arabic: string
  meaning: string
  emoji: string
  hint: string
}

export type SentenceTask = {
  prompt: string
  meaning: string
  words: string[]
  answer: string[]
  explanation: string
}

export type Lesson = {
  id: string
  title: string
  description: string
  level: Level
  duration: string
  mode: 'quiz' | 'matching' | 'builder'
  questions?: QuizQuestion[]
  pairs?: MatchPair[]
  sentences?: SentenceTask[]
}

export const moduleInfo: Record<ModuleKey, { title: string; subtitle: string; icon: string; color: string }> = {
  mufradat: { title: 'Mufradat', subtitle: 'Kosakata dan makna', icon: '🧩', color: 'peach' },
  nahwu: { title: 'Nahwu', subtitle: 'Struktur dan fungsi kata', icon: '📚', color: 'green' },
  shorof: { title: 'Shorof', subtitle: 'Perubahan bentuk kata', icon: '🔤', color: 'blue' },
  kalimat: { title: 'Susun Kalimat', subtitle: 'Rangkai kata menjadi kalimat', icon: '✍️', color: 'lavender' },
}

export const lessons: Record<ModuleKey, Lesson[]> = {
  mufradat: [
    {
      id: 'muf-01', title: 'Benda di Sekitar Kita', description: 'Kenali kosakata benda yang sering dijumpai sehari-hari.', level: 'Pemula', duration: '5 menit', mode: 'matching',
      pairs: [
        { id: 'kitab', arabic: 'كِتَابٌ', meaning: 'Buku', emoji: '📚', hint: 'Digunakan untuk membaca dan belajar.' },
        { id: 'qalam', arabic: 'قَلَمٌ', meaning: 'Pulpen', emoji: '🖊️', hint: 'Digunakan untuk menulis.' },
        { id: 'bayt', arabic: 'بَيْتٌ', meaning: 'Rumah', emoji: '🏠', hint: 'Tempat tinggal keluarga.' },
        { id: 'bab', arabic: 'بَابٌ', meaning: 'Pintu', emoji: '🚪', hint: 'Jalan masuk dan keluar ruangan.' },
      ],
    },
    {
      id: 'muf-02', title: 'Hewan dan Lingkungan', description: 'Pelajari nama hewan dalam bahasa Arab.', level: 'Pemula', duration: '5 menit', mode: 'matching',
      pairs: [
        { id: 'qitt', arabic: 'قِطٌّ', meaning: 'Kucing', emoji: '🐈', hint: 'Hewan peliharaan yang suka mengeong.' },
        { id: 'kalb', arabic: 'كَلْبٌ', meaning: 'Anjing', emoji: '🐕', hint: 'Hewan yang dikenal setia.' },
        { id: 'samaka', arabic: 'سَمَكَةٌ', meaning: 'Ikan', emoji: '🐟', hint: 'Hewan yang hidup di air.' },
        { id: 'tair', arabic: 'طَائِرٌ', meaning: 'Burung', emoji: '🐦', hint: 'Hewan yang umumnya dapat terbang.' },
      ],
    },
  ],
  nahwu: [
    {
      id: 'nah-01', title: 'Mengenal Fi’il, Fa’il, dan Maf’ul Bih', description: 'Identifikasi unsur utama dalam jumlah fi’liyah.', level: 'Pemula', duration: '7 menit', mode: 'quiz',
      questions: [
        { prompt: 'Pada kalimat قَرَأَ أَحْمَدُ الْكِتَابَ, kata manakah yang menjadi fi’il?', arabic: 'قَرَأَ أَحْمَدُ الْكِتَابَ', options: ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], answer: 'قَرَأَ', explanation: 'قَرَأَ adalah fi’il madhi yang menunjukkan pekerjaan membaca telah dilakukan.' },
        { prompt: 'Pada kalimat yang sama, manakah fa’il-nya?', arabic: 'قَرَأَ أَحْمَدُ الْكِتَابَ', options: ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], answer: 'أَحْمَدُ', explanation: 'أَحْمَدُ adalah fa’il karena menjadi pelaku pekerjaan membaca. Fa’il berstatus marfu’.' },
        { prompt: 'Pada kalimat yang sama, manakah maf’ul bih-nya?', arabic: 'قَرَأَ أَحْمَدُ الْكِتَابَ', options: ['قَرَأَ', 'أَحْمَدُ', 'الْكِتَابَ'], answer: 'الْكِتَابَ', explanation: 'الْكِتَابَ adalah maf’ul bih, yaitu objek yang dikenai pekerjaan. Maf’ul bih berstatus manshub.' },
      ],
    },
    {
      id: 'nah-02', title: 'Jumlah Ismiyah', description: 'Bedakan mubtada dan khabar dalam kalimat nominal.', level: 'Menengah', duration: '7 menit', mode: 'quiz',
      questions: [
        { prompt: 'Dalam kalimat الْعِلْمُ نَافِعٌ, kata manakah yang menjadi mubtada?', arabic: 'الْعِلْمُ نَافِعٌ', options: ['الْعِلْمُ', 'نَافِعٌ', 'Keduanya khabar'], answer: 'الْعِلْمُ', explanation: 'الْعِلْمُ adalah mubtada, yaitu pokok pembicaraan dalam jumlah ismiyah.' },
        { prompt: 'Apa fungsi kata نَافِعٌ pada kalimat tersebut?', arabic: 'الْعِلْمُ نَافِعٌ', options: ['Mubtada', 'Khabar', 'Fi’il'], answer: 'Khabar', explanation: 'نَافِعٌ adalah khabar yang memberikan informasi tentang mubtada.' },
        { prompt: 'Bagaimana hukum asal mubtada dan khabar?', options: ['Marfu’', 'Manshub', 'Majrur'], answer: 'Marfu’', explanation: 'Hukum asal mubtada dan khabar adalah marfu’, dengan tanda rafa’ sesuai bentuk katanya.' },
      ],
    },
  ],
  shorof: [
    {
      id: 'sho-01', title: 'Mengenal Perubahan Fi’il', description: 'Kenali bentuk madhi, mudhari’, dan amr.', level: 'Pemula', duration: '6 menit', mode: 'quiz',
      questions: [
        { prompt: 'Apa bentuk fi’il mudhari’ dari كَتَبَ?', arabic: 'كَتَبَ', options: ['يَكْتُبُ', 'اُكْتُبْ', 'كَاتِبٌ'], answer: 'يَكْتُبُ', explanation: 'يَكْتُبُ adalah fi’il mudhari’ dari كَتَبَ, yang menunjukkan pekerjaan sedang atau akan dilakukan.' },
        { prompt: 'Apa bentuk fi’il amr dari كَتَبَ?', arabic: 'كَتَبَ', options: ['يَكْتُبُ', 'اُكْتُبْ', 'مَكْتُوبٌ'], answer: 'اُكْتُبْ', explanation: 'اُكْتُبْ merupakan fi’il amr yang bermakna “tulislah!”.' },
        { prompt: 'Kata كَاتِبٌ termasuk bentuk apa?', arabic: 'كَاتِبٌ', options: ['Isim fa’il', 'Isim maf’ul', 'Fi’il amr'], answer: 'Isim fa’il', explanation: 'كَاتِبٌ adalah isim fa’il dari كَتَبَ, bermakna orang yang menulis.' },
      ],
    },
    {
      id: 'sho-02', title: 'Mengenal Wazan فَعَلَ', description: 'Amati pola dasar dan bentuk turunannya.', level: 'Menengah', duration: '7 menit', mode: 'quiz',
      questions: [
        { prompt: 'Kata نَصَرَ mengikuti wazan apa?', arabic: 'نَصَرَ', options: ['فَعَلَ', 'فَعِلَ', 'فَعُلَ'], answer: 'فَعَلَ', explanation: 'نَصَرَ tersusun pada pola فَعَلَ dengan fathah pada fa’ dan ‘ain fi’il.' },
        { prompt: 'Manakah bentuk isim maf’ul dari كَتَبَ?', arabic: 'كَتَبَ', options: ['كَاتِبٌ', 'مَكْتُوبٌ', 'يَكْتُبُ'], answer: 'مَكْتُوبٌ', explanation: 'مَكْتُوبٌ adalah isim maf’ul yang bermakna sesuatu yang ditulis.' },
        { prompt: 'Manakah bentuk isim fa’il dari نَصَرَ?', arabic: 'نَصَرَ', options: ['نَاصِرٌ', 'مَنْصُورٌ', 'يَنْصُرُ'], answer: 'نَاصِرٌ', explanation: 'نَاصِرٌ adalah isim fa’il yang bermakna penolong.' },
      ],
    },
  ],
  kalimat: [
    {
      id: 'kal-01', title: 'Susun Kalimat Sederhana', description: 'Rangkai kata Arab menjadi kalimat yang benar.', level: 'Pemula', duration: '5 menit', mode: 'builder',
      sentences: [
        { prompt: 'Susun kalimat: Ahmad membaca buku.', meaning: 'Ahmad membaca buku.', words: ['الْكِتَابَ', 'أَحْمَدُ', 'يَقْرَأُ'], answer: ['أَحْمَدُ', 'يَقْرَأُ', 'الْكِتَابَ'], explanation: 'أَحْمَدُ menjadi fa’il, يَقْرَأُ adalah fi’il mudhari’, dan الْكِتَابَ adalah maf’ul bih.' },
        { prompt: 'Susun kalimat: Fatimah adalah siswi.', meaning: 'Fatimah adalah siswi.', words: ['طَالِبَةٌ', 'فَاطِمَةُ'], answer: ['فَاطِمَةُ', 'طَالِبَةٌ'], explanation: 'فَاطِمَةُ adalah mubtada dan طَالِبَةٌ adalah khabar dalam jumlah ismiyah.' },
      ],
    },
  ],
}
