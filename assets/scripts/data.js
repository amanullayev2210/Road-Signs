const road_data = [
  {
    id: 0,
    title: "Yo'l bering",
    img: "./assets/images/signs/yol_bering.gif"
  },
  {
    id: 1,
    title: "Turar-joy dahasi",
    img: "./assets/images/signs/aholi_punkti.gif"
  },
  {
    id: 2,
    title: "Asosiy yolning oxiri",
    img: "./assets/images/signs/asosiy_tugash.gif"
  },
  {
    id: 3,
    title: "Asosiy yo’lning yo’nalishi",
    img: "./assets/images/signs/asosiy_yol_sxemasi.gif"
  },
  {
    id: 4,
    title: "Asosiy yol",
    img: "./assets/images/signs/asosiy_yol.gif"
  },
  {
    id: 5,
    title: "Avtomagistral",
    img: "./assets/images/signs/avtomagistral.gif"
  },
  {
    id: 6,
    title: "Avtomagistral oxiri",
    img: "./assets/images/signs/avtomagistral_tugashi.gif"
  },
  {
    id: 7,
    title: "Velosiped yolkasi",
    img: "./assets/images/signs/velosiped_yolkasi.gif"
  },
  {
    id: 8,
    title: "Transport vositalarini yuvish joyi",
    img: "./assets/images/signs/avtomoyka.gif"
  },
  {
    id: 9,
    title: "Texnik xizmat ko’rsatish joyi",
    img: "./assets/images/signs/avtoservis.gif"
  },
  {
    id: 10,
    title: "Aylanma harakatlanish",
    img: "./assets/images/signs/aylanma_yol.gif"
  },
  {
    id: 11,
    title: "Belgilangan yo’nalishli transport vositalari uchun mo’ljallangan bo’lak",
    img: "./assets/images/signs/belgilangan_yonalishli_transport_yolak.gif"
  },
  {
    id: 12,
    title: "Yonilg’i shaxobchasi",
    img: "./assets/images/signs/benzin.gif"
  },
  {
    id: 13,
    title: "Bir izli temir yo’l",
    img: "./assets/images/signs/bir_izli_temir.gif"
  },
  {
    id: 14,
    title: "Bolalar",
    img: "./assets/images/signs/bolalar.gif"
  },
  {
    id: 15,
    title: "Oxiri berk yo’l, ko’cha",
    img: "./assets/images/signs/boshi_berk_kocha.gif"
  },
  {
    id: 16,
    title: "Boshqa xavf-xatar",
    img: "./assets/images/signs/boshqa_xavf.gif"
  },
  {
    id: 17,
    title: "Chapga burilish taqiqlanadi",
    img: "./assets/images/signs/burilish_taqiqlanadi.gif"
  },
  {
    id: 18,
    title: "Eng kam tezlik belgilangan yo’lning oxiri",
    img: "./assets/images/signs/eng_kam_tezlik_oxiri.gif"
  },
  {
    id: 19,
    title: "Avtomobillarni ko’rikdan o’tkazish joyi",
    img: "./assets/images/signs/estakada.gif"
  },
  {
    id: 20,
    title: "Harakatlanish taqiqlangan",
    img: "./assets/images/signs/faqat_odamlaga.gif"
  },
  {
    id: 21,
    title: "Harakatlanish chapga",
    img: "./assets/images/signs/harakatlanish_chapga.gif"
  },
  {
    id: 22,
    title: "Harakatlanish o'nga",
    img: "./assets/images/signs/harakatlanish_onga.gif"
  },
  {
    id: 23,
    title: "Harakatlanish o'nga yoki tog'riga",
    img: "./assets/images/signs/harakatlanish_onga_togriga.gif"
  },
  {
    id: 24,
    title: "Harakatlanish tasviri",
    img: "./assets/images/signs/harakatlanish_tasviri.gif"
  },
  {
    id: 25,
    title: "Harakatlanish tog'riga",
    img: "./assets/images/signs/harakatlanish_togriga.gif"
  },
  {
    id: 26,
    title: "Ichimlik suvi",
    img: "./assets/images/signs/ichimlik_suvi.gif"
  },
  {
    id: 27,
    title: "Ikki tomonlama harakatlanish",
    img: "./assets/images/signs/ikki_tomonlama_xarakatlanish.gif"
  },
  {
    id: 28,
    title: "Dam olish joyi",
    img: "./assets/images/signs/kemping.gif"
  },
  {
    id: 29,
    title: "Kirish taqiqlangan",
    img: "./assets/images/signs/kirish_taqiqlanadi.gif"
  },
  {
    id: 30,
    title: "Mehmonxona",
    img: "./assets/images/signs/kasalxona.gif"
  },
  {
    id: 31,
    title: "Kotarma koprik",
    img: "./assets/images/signs/kotarma_koprik.gif"
  },
  {
    id: 32,
    title: "Cheklangan balandlik",
    img: "./assets/images/signs/maksimal_balandlik.gif"
  },
  {
    id: 33,
    title: "Cheklangan kenglik",
    img: "./assets/images/signs/maksimal_kenglik.gif"
  },
  {
    id: 34,
    title: "Vazn cheklangan",
    img: "./assets/images/signs/maksimal_ogrlik.gif"
  },
  {
    id: 35,
    title: "Cheklangan uzunlik",
    img: "./assets/images/signs/maksimal_uzunlik.gif"
  },
  {
    id: 36,
    title: "Avtobus va trolleybus to’xtash joyi",
    img: "./assets/images/signs/marshrut.gif"
  },
  {
    id: 37,
    title: "Mexanik transport vositalarining harakatlanishi taqiqlangan",
    img: "./assets/images/signs/mexanik_taqiqlangan.gif"
  },
  {
    id: 38,
    title: "Mototsikllar harakatlanishi taqiqlangan",
    img: "./assets/images/signs/motosikl_taqiqlanadi.gif"
  },
  {
    id: 39,
    title: "Eng kam oraliq",
    img: "./assets/images/signs/oraliq_masofa.gif"
  },
  {
    id: 40,
    title: "Oshxona",
    img: "./assets/images/signs/oshxona.gif"
  },
  {
    id: 41,
    title: "Ot-arava harakatlanishi taqiqlangan",
    img: "./assets/images/signs/ot_arava_taqiqlanadi.gif"
  },
  {
    id: 42,
    title: "To’xtab turish joyi",
    img: "./assets/images/signs/parkovka.gif"
  },
  {
    id: 43,
    title: "Pastlab uchuvchi samolyotlar",
    img: "./assets/images/signs/pastlab_uchuvchi_samolyot.gif"
  },
  {
    id: 44,
    title: "Piyodalar o’tish joyi",
    img: "./assets/images/signs/piyodalar_otish_joyi.gif"
  },
  {
    id: 45,
    title: "Piyodalar yo’lkasi",
    img: "./assets/images/signs/piyodalar_yolagi.gif"
  },
  {
    id: 46,
    title: "Shlagbaumsiz temir yo’l kesishmasi",
    img: "./assets/images/signs/poyezd.gif"
  },
  {
    id: 47,
    title: "Qayrilish ta'qiqlanadi",
    img: "./assets/images/signs/qayrilish_taqiqlanadi.gif"
  },
  {
    id: 48,
    title: "Boshqa qatnov qismiga qayta tizilishning boshlang’ich ko’rsatkichi",
    img: "./assets/images/signs/qayta_tizilish_sxemasi.gif"
  },
  {
    id: 49,
    title: "Quvib o’tish taqiqlanadi",
    img: "./assets/images/signs/quvib_otish_taqiqlanadi.gif"
  },
  {
    id: 50,
    title: "Quvib o’tish ta'qiqlangan hududning oxiri",
    img: "./assets/images/signs/quvib_otish_taqiqlanadi_tugadi.gif"
  },
  {
    id: 51,
    title: "Radar",
    img: "./assets/images/signs/radar.jpg"
  },
  {
    id: 52,
    title: "Ro’paradagi harakatlanishga nisbatan imtiyoz",
    img: "./assets/images/signs/ropara_imtiyo.gif"
  },
  {
    id: 53,
    title: "Ro’para harakatlanishning ustunligi",
    img: "./assets/images/signs/ropara_ustunlik.gif"
  },
  {
    id: 54,
    title: "Shlagbaumli temir yo'l kesishmasi",
    img: "./assets/images/signs/shlakbaumli_temiryol.gif"
  },
  {
    id: 55,
    title: "Sirpanchiq yo’l",
    img: "./assets/images/signs/sirpanchiq_yol.gif"
  },
  {
    id: 56,
    title: "Sohilga chiqish",
    img: "./assets/images/signs/soxilga_chiqish.gif"
  },
  {
    id: 57,
    title: "To’xtamasdan harakatlanish taqiqlangan",
    img: "./assets/images/signs/stop.gif"
  },
  {
    id: 58,
    title: "Svetofor tartibga soladi",
    img: "./assets/images/signs/svetofor.gif"
  },
  {
    id: 59,
    title: "Ta’mirlash ishlari",
    img: "./assets/images/signs/tamirlash_ishlari.gif"
  },
  {
    id: 60,
    title: "Ta’sir oralig’i",
    img: "./assets/images/signs/tasir_doirasi.gif"
  },
  {
    id: 61,
    title: "Taksi to’xtab turish joyi",
    img: "./assets/images/signs/taxi.gif"
  },
  {
    id: 62,
    title: "Telefon",
    img: "./assets/images/signs/telefon.gif"
  },
  {
    id: 63,
    title: "Temir yo’l kesishmasining yaqinligi haqida ogohlantirish",
    img: "./assets/images/signs/temiryol_kesishmasining_yaqinligi.gif"
  },
  {
    id: 64,
    title: "Yuqori tezlik cheklangan",
    img: "./assets/images/signs/tezlik-cheklangan.gif"
  },
  {
    id: 65,
    title: "Tik nishablik",
    img: "./assets/images/signs/tik_nishablik.gif"
  },
  {
    id: 66,
    title: "Tik balandlik",
    img: "./assets/images/signs/tik_qiyalik.gif"
  },
  {
    id: 67,
    title: "Tirkama bilan harakatlanish taqiqlangan",
    img: "./assets/images/signs/tirkama_taqiq.gif"
  },
  {
    id: 68,
    title: "Xojatxona",
    img: "./assets/images/signs/toilet.gif"
  },
  {
    id: 69,
    title: "Tonnel",
    img: "./assets/images/signs/tonnel.gif"
  },
  {
    id: 70,
    title: "Tosh otilishi",
    img: "./assets/images/signs/tosh_otilishi.gif"
  },
  {
    id: 71,
    title: "Toshlar tushishi",
    img: "./assets/images/signs/tosh_tushishi.gif"
  },
  {
    id: 72,
    title: "To’siqni o’ngdan yoki chapdan chetlab o’tish",
    img: "./assets/images/signs/tosiq_chap_ili_ong.gif"
  },
  {
    id: 73,
    title: "To’siqni chapdan chetlab o’tish",
    img: "./assets/images/signs/tosiq_chapdan.gif"
  },
  {
    id: 74,
    title: "To’siqni chapdan o'ngdan chetlab o'tish",
    img: "./assets/images/signs/tosiq_ongdan.gif"
  },
  {
    id: 75,
    title: "Tovush moslamalaridan foydalanish ta'qiqlangan",
    img: "./assets/images/signs/tovushli_signal.gif"
  },
  {
    id: 76,
    title: "To’xtab turish ta'qiqlangan",
    img: "./assets/images/signs/toxtab_turish.gif"
  },
  {
    id: 77,
    title: "To’xtash taqiqlangan",
    img: "./assets/images/signs/toxtash_taqiqlanadi.gif"
  },
  {
    id: 78,
    title: "Transport vositasini to’xtab turish joyiga qo’yish usuli",
    img: "./assets/images/signs/toxtash_usuli.gif"
  },
  {
    id: 79,
    title: "Traktorlar harakatlanishi taqiqlangan",
    img: "./assets/images/signs/traktor.gif"
  },
  {
    id: 80,
    title: "Tramvay yo’li bilan kesishuv",
    img: "./assets/images/signs/tramvay_kesishuv.gif"
  },
  {
    id: 81,
    title: "Tramvay to’xtash joyi",
    img: "./assets/images/signs/tramvay.gif"
  },
  {
    id: 82,
    title: "Transport vositasining turi",
    img: "./assets/images/signs/transport_vositasi_turi.gif"
  },
  {
    id: 83,
    title: "Turar-joy dahasining oxiri",
    img: "./assets/images/signs/turar_joy_tugash.gif"
  },
  {
    id: 84,
    title: "Mol haydab o’tish",
    img: "./assets/images/signs/uy_hayvonlari.gif"
  },
  {
    id: 85,
    title: "Velosipedda harakatlanish ta'qiqlangan",
    img: "./assets/images/signs/velik_taqiqlanadi.gif"
  },
  {
    id: 86,
    title: "Velosiped yo’lkasi bilan kesishuv",
    img: "./assets/images/signs/velosiped.gif"
  },
  {
    id: 87,
    title: "Piyodalarning yer ostidan o’tish joyi",
    img: "./assets/images/signs/yer_osti_yoli.gif"
  },
  {
    id: 88,
    title: "Piyodalarning yer ustidan o’tish joyi",
    img: "./assets/images/signs/yer_usti_yoli.gif"
  },
  {
    id: 89,
    title: "Yonlama shamol",
    img: "./assets/images/signs/yonlama_shamol.gif"
  },
  {
    id: 90,
    title: "Yovvoyi hayvonlar",
    img: "./assets/images/signs/yovvoyi_hayvonlar.gif"
  },
  {
    id: 91,
    title: "Yuk avtomobillarida quvib o’tish taqiqlangan",
    img: "./assets/images/signs/yuk_avtomobil_quvish_taqiqlanadi.gif"
  },
  {
    id: 92,
    title: "Yuk avtommobillarida quvib o’tish taqiqlangan hududning oxiri",
    img: "./assets/images/signs/yuk_avtomobil_quvish_taqiqlanadi_oxiri.gif"
  },
  {
    id: 93,
    title: "Tirbandlik",
    img: "./assets/images/signs/tirbandlik.gif"
  },
  {
    id: 94,
    title: "Notekis yo’l",
    img: "./assets/images/signs/notekis_yol.gif"
  },
  {
    id: 95,
    title: "Barcha cheklovlarning oxiri",
    img: "./assets/images/signs/barcha.gif"
  },
  {
    id: 96,
    title: "Tavsiya etilgan tezlik",
    img: "./assets/images/signs/tavsiya_etilgan_tezlik.gif"
  },
  {
    id: 97,
    title: "Surat va video",
    img: "./assets/images/signs/surat_foto.png"
  },
  {
    id: 98,
    title: "Falokatli holatlar uchun kirish yo’li",
    img: "./assets/images/signs/xatar_yol.gif"
  },
  {
    id: 99,
    title: "Shifoxona",
    img: "./assets/images/signs/shifoxona.gif"
  },
  {
    id: 100,
    title: "Yuqori tezlik cheklangan hududning oxiri",
    img: "./assets/images/signs/maksimal_tezlik_tugadi.gif"
  },
]