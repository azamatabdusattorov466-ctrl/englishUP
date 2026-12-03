const grammarTopics = [
  {
    title: "All English Tenses — ingliz tilidagi zamonlar",
    explanation: "Amaliy darslarda uch vaqt (present, past, future) to‘rt ko‘rinish (simple, continuous, perfect, perfect continuous) bilan birga o‘rganilib, 12 shakl hosil qiladi. Ular vaqt bilan birga harakatning odat, davomiylik yoki tugallanganlik jihatini bildiradi.",
    formula: "Simple: V1/V2/will + V1 · Continuous: am/is/are, was/were, will be + V-ing · Perfect: have/has, had, will have + V3 · Perfect Continuous: have/has been, had been, will have been + V-ing",
    examples: [
      ["Present Simple — I work every day.", "Men har kuni ishlayman."],
      ["Present Continuous — I am working now.", "Men hozir ishlayapman."],
      ["Present Perfect — I have finished my work.", "Ishimni tugatdim (natijasi hozir muhim)."],
      ["Present Perfect Continuous — I have been working for two hours.", "Ikki soatdan beri ishlayapman."],
      ["Past Simple — I worked yesterday.", "Kecha ishladim."],
      ["Past Continuous — I was working at six.", "Soat oltida ishlayotgan edim."],
      ["Past Perfect — I had finished before she arrived.", "U kelishidan oldin tugatgan edim."],
      ["Past Perfect Continuous — I had been working for hours before the break.", "Tanaffusdan oldin soatlab ishlayotgan edim."],
      ["Future Simple — I will call you tomorrow.", "Ertaga sizga qo‘ng‘iroq qilaman."],
      ["Future Continuous — I will be travelling at noon.", "Tush payti safarda bo‘laman."],
      ["Future Perfect — I will have finished by Friday.", "Jumagacha tugatgan bo‘laman."],
      ["Future Perfect Continuous — By June, I will have been working here for a year.", "Iyun oyiga kelib, bu yerda bir yildan beri ishlab kelayotgan bo‘laman."]
    ]
  },
  {
    title: "Passive Voice — majhul nisbat",
    explanation: "Ishni kim bajarganidan ko‘ra, ishning o‘zi yoki unga uchragan narsa muhim bo‘lsa passive ishlatiladi. Zarur bo‘lsa bajaruvchini by bilan ko‘rsatish mumkin.",
    formula: "Ega + be (kerakli zamonda) + V3 · Active: They built the bridge. → Passive: The bridge was built.",
    examples: [
      ["The reports are checked every Friday.", "Hisobotlar har juma tekshiriladi."],
      ["The road is being repaired.", "Yo‘l ta’mirlanmoqda."]
    ]
  },
  {
    title: "Conditional Sentences (0–3) — shart gaplar",
    explanation: "Shart gap natijani biror shartga bog‘laydi. Zero umumiy haqiqat, First real kelajak ehtimoli, Second hozirgi/kelajakdagi noreal vaziyat, Third esa o‘tmishdagi amalga oshmagan vaziyat haqida.",
    formula: "0: if + present, present · 1: if + present, will + V1 · 2: if + past, would + V1 · 3: if + past perfect, would have + V3",
    examples: [
      ["If you heat ice, it melts.", "Muzni isitsangiz, eriydi. (Zero)"],
      ["If it rains, we will stay home.", "Yomg‘ir yog‘sa, uyda qolamiz. (First)"],
      ["If I had more time, I would learn Spanish.", "Vaqtim ko‘proq bo‘lsa, ispan tilini o‘rganardim. (Second)"],
      ["If she had left earlier, she would have caught the train.", "U ertaroq ketganida, poyezdga ulgurgan bo‘lardi. (Third)"]
    ]
  },
  {
    title: "Mixed Conditionals — aralash shart gaplar",
    explanation: "Aralash conditional o‘tmishdagi shartni hozirgi natija bilan yoki hozirgi holatni o‘tmishdagi natija bilan bog‘laydi. Zamonlar ma’noga qarab aralashadi.",
    formula: "Past condition → present result: if + past perfect, would + V1 · Present condition → past result: if + past, would have + V3",
    examples: [
      ["If I had studied medicine, I would be a doctor now.", "Tibbiyotni o‘qiganimda, hozir shifokor bo‘lardim."],
      ["If he were more careful, he wouldn't have made that mistake.", "U ehtiyotkorroq bo‘lganida, o‘sha xatoni qilmagan bo‘lardi."]
    ]
  },
  {
    title: "Modal Verbs — modal fe’llar",
    explanation: "Modal fe’llar qobiliyat, ruxsat, maslahat, majburiyat yoki ehtimol kabi ma’nolarni bildiradi. Asosiy modal fe’ldan keyin odatda to qo‘shilmaydigan infinitive keladi; have to va ought to bundan mustasno.",
    formula: "Subject + can/could/may/might/must/should + V1 · have to / ought to + V1",
    examples: [
      ["You should save a copy.", "Nusxasini saqlab qo‘yganingiz ma’qul. (maslahat)"],
      ["She might arrive later.", "U kechroq kelishi mumkin. (ehtimol)"],
      ["We have to wear safety glasses.", "Himoya ko‘zoynagini taqishimiz shart."]
    ]
  },
  {
    title: "Relative Clauses — aniqlovchi ergash gaplar",
    explanation: "Relative clause ot yoki olmosh haqida qo‘shimcha ma’lumot beradi. Odamlar uchun who/that, narsalar uchun which/that, egalik uchun whose, joy uchun where ishlatilishi mumkin. Zarur bo‘lmagan qo‘shimcha ma’lumot vergul bilan ajratiladi.",
    formula: "Noun + who/which/that/whose/where + clause · Non-defining clause vergul bilan ajratiladi va unda that ishlatilmaydi.",
    examples: [
      ["The student who won the prize is my cousin.", "Sovrinni yutgan o‘quvchi mening amakivachcham."],
      ["Samarkand, which I visited last year, is beautiful.", "O‘tgan yili borgan Samarqandim juda chiroyli."]
    ]
  },
  {
    title: "Noun Clauses — ot vazifasidagi ergash gaplar",
    explanation: "Noun clause gap ichida ega, to‘ldiruvchi yoki kesimning bir qismi bo‘lib keladi. Bilvosita savollarda so‘z tartibi oddiy darak gapdagidek bo‘ladi; yordamchi fe’l egadan oldinga chiqmaydi.",
    formula: "that / if / whether / question word + subject + verb",
    examples: [
      ["What she decided surprised us.", "Uning nimaga qaror qilgani bizni hayron qoldirdi."],
      ["I don't know where he lives.", "U qayerda yashashini bilmayman. (where does he live emas)"]
    ]
  },
  {
    title: "Adverbial Clauses — ravish ergash gaplar",
    explanation: "Ravish ergash gaplar asosiy harakatning vaqti, sababi, sharti, maqsadi yoki qarama-qarshi holatini bildiradi. Ergash gap boshida kelsa, undan keyin odatda vergul qo‘yiladi.",
    formula: "Subordinator + subject + verb, main clause · Main clause + subordinator + subject + verb",
    examples: [
      ["Although it was cold, we went for a walk.", "Sovuq bo‘lishiga qaramay, sayrga chiqdik."],
      ["Call me when you arrive.", "Yetib borganingizda menga qo‘ng‘iroq qiling."]
    ]
  },
  {
    title: "Gerunds and Infinitives — gerund va infinitive",
    explanation: "Gerund -ing shaklida bo‘lib, gapda ot vazifasini bajaradi. Infinitive esa to + fe’l shaklidir. Qaysi shakl kelishi ko‘pincha undan oldingi fe’l yoki iboraga bog‘liq; ayrim fe’llarda shakl ma’noni o‘zgartiradi.",
    formula: "enjoy/avoid/finish + V-ing · decide/hope/plan + to + V1 · can’t stand + V-ing",
    examples: [
      ["Mina enjoys painting.", "Mina rasm chizishni yoqtiradi."],
      ["We decided to take the bus.", "Avtobusda borishga qaror qildik."],
      ["He stopped to answer the phone.", "U telefonga javob berish uchun to‘xtadi."]
    ]
  },
  {
    title: "Articles (A, An, The) — artikllar",
    explanation: "A/an birlikdagi sanaladigan, tinglovchiga hali noma’lum narsani birinchi marta tilga olganda ishlatiladi. The esa qaysi narsa ekani aniq bo‘lganda ishlatiladi. Umumiy ma’nodagi ko‘plik va sanalmaydigan otlar oldidan ko‘pincha artikl qo‘yilmaydi.",
    formula: "a + undosh tovush · an + unli tovush · the + aniq ot · zero article + umumiy ko‘plik/sanalmaydigan ot",
    examples: [
      ["I saw a bird. The bird was blue.", "Bir qushni ko‘rdim. O‘sha qush ko‘k edi."],
      ["Water is essential for life.", "Suv hayot uchun zarur."]
    ]
  },
  {
    title: "Prepositions — predloglar",
    explanation: "Predloglar vaqt, joy, yo‘nalish va boshqa munosabatlarni ko‘rsatadi. Vaqt uchun odatda at (aniq vaqt), on (kun/sana), in (oy/yil/uzoq davr); joyda esa at (nuqta), on (sirt), in (ichki makon/keng hudud) qo‘llanadi. Ko‘p predloglar birikma sifatida yodlanadi.",
    formula: "Time: at 7:00 · on Monday · in July/2025 · Place: at the station · on the wall · in the room",
    examples: [
      ["The meeting is at 9 on Tuesday.", "Uchrashuv seshanba kuni soat 9 da."],
      ["Her keys are in the bag.", "Uning kalitlari sumkaning ichida."]
    ]
  },
  {
    title: "Subject-Verb Agreement — ega va kesim mosligi",
    explanation: "Kesim fe’li ega bilan shaxs va sonda moslashadi. Present Simple’da he/she/it bilan fe’lga odatda -s qo‘shiladi. Ega bilan fe’l orasidagi uzun iboralar moslik qoidasini o‘zgartirmaydi.",
    formula: "Singular subject + singular verb · Plural subject + plural verb · Present Simple: he/she/it + V-s",
    examples: [
      ["The list of names is on the desk.", "Ismlar ro‘yxati stol ustida. (Ega — list)"],
      ["My friends live nearby.", "Do‘stlarim yaqin joyda yashaydi."]
    ]
  },
  {
    title: "Comparatives and Superlatives — qiyosiy va orttirma daraja",
    explanation: "Comparative ikki narsa yoki holatni taqqoslaydi; superlative guruhdagi eng yuqori darajani bildiradi. Qisqa sifatlarda ko‘pincha -er/-est, uzun sifatlardan oldin more/most ishlatiladi. Noto‘g‘ri shakllar: good–better–best, bad–worse–worst.",
    formula: "short adjective + -er / the + adjective + -est · more/most + long adjective",
    examples: [
      ["This route is shorter than the old one.", "Bu yo‘l eskisidan qisqaroq."],
      ["That was the most useful lesson.", "Bu eng foydali dars edi."]
    ]
  },
  {
    title: "Participle Clauses — sifatdoshli qisqartma gaplar",
    explanation: "Participle clause vaqt yoki sabab kabi qo‘shimcha ma’lumotni ixcham ifodalaydi. -ing shakli ko‘pincha faol yoki bir vaqtdagi harakatni, V3 esa passive ma’noni beradi. Qisqartirilgan qismning yashirin egasi asosiy gap egasi bilan bir xil bo‘lishi kerak.",
    formula: "V-ing = active · V3 = passive · having + V3 = undan oldin tugagan faol ish",
    examples: [
      ["Walking home, I found a wallet.", "Uyga piyoda ketayotib, hamyon topib oldim."],
      ["Built in the 18th century, the house is now a museum.", "18-asrda qurilgan uy hozir muzey."]
    ]
  },
  {
    title: "Inversion — teskari so‘z tartibi",
    explanation: "Ayrim salbiy yoki cheklovchi iboralar gap boshida kelganda urg‘u uchun yordamchi fe’l egadan oldinga o‘tadi. Oddiy gap tartibida bu inversion ishlatilmaydi.",
    formula: "Negative/limiting phrase + auxiliary + subject + main verb · Never have I ... · Only then did we ...",
    examples: [
      ["Never have I seen such a quiet place.", "Bunday sokin joyni hech qachon ko‘rmaganman."],
      ["Only after the meeting did we understand the plan.", "Faqat yig‘ilishdan keyingina rejani tushundik."]
    ]
  },
  {
    title: "Reported Speech — o‘zlashtirma gap",
    explanation: "O‘zlashtirma gap birovning so‘zini aynan keltirmasdan yetkazadi. O‘tgan zamondagi reporting verb’dan keyin zamon ko‘pincha bir qadam orqaga siljiydi; vaqt va olmoshlar ham vaziyatga mos o‘zgaradi. Hozir ham rost bo‘lgan faktlarda zamonni o‘zgartirmaslik mumkin.",
    formula: "say (that) + clause · tell + person + (that) clause · ask + if/whether / question word + statement word order",
    examples: [
      ["“I am tired.” → She said (that) she was tired.", "“Charchadim.” → U charchaganini aytdi."],
      ["“Where do you work?” → He asked where I worked.", "“Qayerda ishlaysiz?” → U qayerda ishlashimni so‘radi."]
    ]
  },
  {
    title: "Cleft Sentences — urg‘uli ajratma gaplar",
    explanation: "Cleft gap ma’lum bir bo‘lakka urg‘u berish uchun bitta fikrni ikki qismga ajratadi. It-cleft’da urg‘uli bo‘lak it is/was’dan keyin keladi; what-cleft’da esa what bilan boshlangan qism oldin keladi.",
    formula: "It is/was + focus + who/that ... · What + clause + is/was + focus",
    examples: [
      ["It was Sara who found the key.", "Kalitni aynan Sara topgan edi."],
      ["What I need is a little more time.", "Menga kerak bo‘lgani — yana ozgina vaqt."]
    ]
  },
  {
    title: "Conjunctions and Linking Devices — bog‘lovchilar",
    explanation: "Bog‘lovchilar so‘zlar, iboralar va gaplarni mantiqan ulaydi. And/but/or kabi teng bog‘lovchilar teng qismlarni; because/although/while kabi ergashtiruvchilar esa asosiy va ergash gapni bog‘laydi. However/therefore kabi linking adverblar odatda tinish belgisi bilan ajratiladi.",
    formula: "and/but/or + parallel parts · because/although + clause · However, + clause · clause; therefore, clause",
    examples: [
      ["We stayed inside because it was snowing.", "Qor yog‘ayotgani uchun ichkarida qoldik."],
      ["The task was difficult; however, we finished it.", "Vazifa qiyin edi; shunga qaramay, uni tugatdik."]
    ]
  },
  {
    title: "Quantifiers and Determiners — miqdor bildiruvchilar",
    explanation: "Quantifier va determiner otning miqdori yoki qaysi narsa ekanini bildiradi. Many/few sanaladigan ko‘plik otlar bilan, much/little sanalmaydigan otlar bilan ishlatiladi. Some odatda tasdiq gaplarda, any esa savol va inkor gaplarda ko‘p uchraydi.",
    formula: "many/few + plural countable noun · much/little + uncountable noun · each/every + singular noun",
    examples: [
      ["There are a few apples and a little juice.", "Bir nechta olma va ozgina sharbat bor."],
      ["Every student has an ID card.", "Har bir o‘quvchida ID karta bor."]
    ]
  },
  {
    title: "Complex Sentence Structures — murakkab gaplar",
    explanation: "Murakkab gap bitta mustaqil fikrni bir yoki bir nechta ergash gap bilan bog‘laydi. Ergash gap sabab, vaqt, shart, qarama-qarshilik yoki aniqlovchi ma’no qo‘shishi mumkin. Bog‘lovchini tanlash va vergul qo‘yish gap qismlarining tartibiga bog‘liq.",
    formula: "Main clause + subordinate clause · Subordinate clause, + main clause · Relative clause gap ichida otni aniqlaydi",
    examples: [
      ["Although the bus was late, we arrived before the film started.", "Avtobus kechikkan bo‘lsa-da, film boshlanishidan oldin yetib keldik."],
      ["The book that you lent me is on the table.", "Siz menga bergan kitob stol ustida."]
    ]
  }
];

const grammarLessons = document.querySelector("#grammar-lessons");

if (!grammarLessons) {
  throw new Error("Grammar lessons container was not found.");
}

grammarLessons.innerHTML = grammarTopics.map((topic, index) => `
  <details class="grammar-topic"${index === 0 ? " open" : ""}>
    <summary>
      <span class="grammar-number">${String(index + 1).padStart(2, "0")}</span>
      <span>${topic.title}</span>
    </summary>
    <div class="grammar-topic-content">
      <p>${topic.explanation}</p>
      <p class="grammar-formula">${topic.formula}</p>
      <div class="grammar-examples">
        ${topic.examples.map(([example, translation]) => `
          <p class="grammar-example"><strong>${example}</strong> <em>— ${translation}</em></p>
        `).join("")}
      </div>
    </div>
  </details>
`).join("");
