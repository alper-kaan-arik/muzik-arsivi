// Albüm verileri - tüm sayfalar bu diziyi kullanır
const albumler = [
  {
    id: 1,
    ad: "The Dark Side of the Moon",
    sanatci: "Pink Floyd",
    yil: 1973,
    tur: "Progresif Rock",
    renk: "#1f2937",
    aciklama: "Zaman, para ve akıl sağlığı üzerine kurulu, tarihin en çok satan konsept albümlerinden biri.",
    sarkilar: [
      { ad: "Speak to Me", sure: "1:07", youtube: "CDko2ux1bkE" },
      { ad: "Breathe", sure: "2:49", youtube: "_396y7Vk9NA" },
      { ad: "On the Run", sure: "3:45", youtube: "0Qhjiz_Ceu4" },
      { ad: "Time", sure: "6:53", youtube: "80LhtHY_fHw" },
      { ad: "The Great Gig in the Sky", sure: "4:44", youtube: "hOhTDRdcx4o" },
      { ad: "Money", sure: "6:23", youtube: "q9NtWkikVAE" },
      { ad: "Us and Them", sure: "7:49", youtube: "5wth9BScmGY" },
      { ad: "Any Colour You Like", sure: "3:26", youtube: "e3n4fRYTc94" },
      { ad: "Brain Damage", sure: "3:49", youtube: "Rly0qaXeSPg" },
      { ad: "Eclipse", sure: "2:03", youtube: "4wYd-sqzY-k" }
    ]
  },
  {
    id: 2,
    ad: "Thriller",
    sanatci: "Michael Jackson",
    yil: 1982,
    tur: "Pop",
    renk: "#b45309",
    aciklama: "Dünyanın en çok satan albümü. Pop, rock ve funk türlerini bir araya getirir.",
    sarkilar: [
      { ad: "Wanna Be Startin' Somethin'", sure: "6:03", youtube: "8KWf_-ofYgI" },
      { ad: "Baby Be Mine", sure: "4:20", youtube: "COSMzAASQj4" },
      { ad: "The Girl Is Mine", sure: "3:42", youtube: "SX5vM6F57_E" },
      { ad: "Thriller", sure: "5:57", youtube: "Z85lxckrtzg" },
      { ad: "Beat It", sure: "4:18", youtube: "kOn-HdEg6AQ" },
      { ad: "Billie Jean", sure: "4:54", youtube: "Kr4EQDVETuA" },
      { ad: "Human Nature", sure: "4:06", youtube: "oqLpko9Gprs" },
      { ad: "P.Y.T. (Pretty Young Thing)", sure: "3:59", youtube: "y32ejtuxSjM" },
      { ad: "The Lady in My Life", sure: "5:00", youtube: "Eqcw7tLnrd8" }
    ]
  },
  {
    id: 3,
    ad: "Abbey Road",
    sanatci: "The Beatles",
    yil: 1969,
    tur: "Rock",
    renk: "#0f766e",
    aciklama: "Grubun stüdyoda birlikte kaydettiği son albüm. B yüzündeki uzun potpuriyle tanınır.",
    sarkilar: [
      { ad: "Come Together", sure: "4:20", youtube: "oolpPmuK2I8" },
      { ad: "Something", sure: "3:03", youtube: "VWO3nEuWo4k" },
      { ad: "Maxwell's Silver Hammer", sure: "3:27", youtube: "mJag19WoAe0" },
      { ad: "Oh! Darling", sure: "3:26", youtube: "9BznFjbcBVs" },
      { ad: "Octopus's Garden", sure: "2:51", youtube: "De1LCQvbqV4" },
      { ad: "I Want You (She's So Heavy)", sure: "7:47", youtube: "tAe2Q_LhY8g" },
      { ad: "Here Comes the Sun", sure: "3:05", youtube: "xUNqsfFUwhY" },
      { ad: "Because", sure: "2:45", youtube: "hL0tnrl2L_U" },
      { ad: "You Never Give Me Your Money", sure: "4:02", youtube: "BpndGZ71yww" },
      { ad: "Sun King", sure: "2:26", youtube: "6bNMxWGHlTI" },
      { ad: "Mean Mr. Mustard", sure: "1:06", youtube: "oMarHac3VpQ" },
      { ad: "Polythene Pam", sure: "1:12", youtube: "Cb0dTdTeHMU" },
      { ad: "She Came In Through the Bathroom Window", sure: "1:57", youtube: "NVv7IzEVf3M" },
      { ad: "Golden Slumbers", sure: "1:31", youtube: "AcQjM7gV6mI" },
      { ad: "Carry That Weight", sure: "1:36", youtube: "6B224XDJw6g" },
      { ad: "The End", sure: "2:20", youtube: "12R4FzIhdoQ" },
      { ad: "Her Majesty", sure: "0:23", youtube: "Mh1hKt5kQ_4" }
    ]
  },
  {
    id: 4,
    ad: "Nevermind",
    sanatci: "Nirvana",
    yil: 1991,
    tur: "Grunge",
    renk: "#1d4ed8",
    aciklama: "Grunge türünü ana akıma taşıyan, 90'ların en etkili rock albümlerinden biri.",
    sarkilar: [
      { ad: "Smells Like Teen Spirit", sure: "5:01", youtube: "A_OsJwMYegs" },
      { ad: "In Bloom", sure: "4:14", youtube: "dggDUNsvwas" },
      { ad: "Come as You Are", sure: "3:39", youtube: "pSTmfkgoa08" },
      { ad: "Breed", sure: "3:03", youtube: "9_Gd1e-PVm4" },
      { ad: "Lithium", sure: "4:17", youtube: "F9DNDcqRVrw" },
      { ad: "Polly", sure: "2:57", youtube: "oYA3kj0Oh8Q" },
      { ad: "Territorial Pissings", sure: "2:22", youtube: "hl_LbWn9Omk" },
      { ad: "Drain You", sure: "3:43", youtube: "GmTwRhn0zaE" },
      { ad: "Lounge Act", sure: "2:36", youtube: "Sbe1tcj24No" },
      { ad: "Stay Away", sure: "3:32", youtube: "EUJe3Fy_CWg" },
      { ad: "On a Plain", sure: "3:16", youtube: "xZO2_6n1L6s" },
      { ad: "Something in the Way", sure: "3:52", youtube: "v9HrZtWvKuE" }
    ]
  },
  {
    id: 5,
    ad: "A Night at the Opera",
    sanatci: "Queen",
    yil: 1975,
    tur: "Rock",
    renk: "#7e22ce",
    aciklama: "Bohemian Rhapsody'yi içeren, opera ile rock'ı birleştiren iddialı bir albüm.",
    sarkilar: [
      { ad: "Death on Two Legs", sure: "3:43", youtube: "FJNGJZPlkmw" },
      { ad: "Lazing on a Sunday Afternoon", sure: "1:08", youtube: "uLc8MNNxP-s" },
      { ad: "I'm in Love with My Car", sure: "3:05", youtube: "ZKq2DsMZwdo" },
      { ad: "You're My Best Friend", sure: "2:50", youtube: "ir2Wo-jYnL4" },
      { ad: "'39", sure: "3:30", youtube: "59CawSTBUTk" },
      { ad: "Sweet Lady", sure: "4:01", youtube: "GjPJRXpZyIk" },
      { ad: "Seaside Rendezvous", sure: "2:13", youtube: "TsJlVVcuvGQ" },
      { ad: "The Prophet's Song", sure: "8:17", youtube: "4CiYXKo5DJk" },
      { ad: "Love of My Life", sure: "3:38", youtube: "_IL77qFKgRw" },
      { ad: "Good Company", sure: "3:26", youtube: "vzRU8LbCdqA" },
      { ad: "Bohemian Rhapsody", sure: "5:55", youtube: "BSTsnWoslP4" },
      { ad: "God Save the Queen", sure: "1:11", youtube: "UKqccFzRXnc" }
    ]
  },
  {
    id: 6,
    ad: "21",
    sanatci: "Adele",
    yil: 2011,
    tur: "Soul / Pop",
    renk: "#be123c",
    aciklama: "Bir ayrılığın ardından yazılan, 2010'ların en çok satan albümü.",
    sarkilar: [
      { ad: "Rolling in the Deep", sure: "3:48", youtube: "Q1UhfovggZw" },
      { ad: "Rumour Has It", sure: "3:43", youtube: "w9Kid6T7qDk" },
      { ad: "Turning Tables", sure: "4:10", youtube: "Bn2zZ1Lei38" },
      { ad: "Don't You Remember", sure: "4:03", youtube: "7xrFylGvB_A" },
      { ad: "Set Fire to the Rain", sure: "4:02", youtube: "uh1oG_eepjU" },
      { ad: "He Won't Go", sure: "4:37", youtube: "xwoa1GGRspo" },
      { ad: "Take It All", sure: "3:48", youtube: "vAixdvkGibU" },
      { ad: "I'll Be Waiting", sure: "4:01", youtube: "h3w0lC9Sm_E" },
      { ad: "One and Only", sure: "5:48", youtube: "AopzFhu1Suc" },
      { ad: "Lovesong", sure: "5:16", youtube: "aA-QuTbsI-U" },
      { ad: "Someone Like You", sure: "4:45", youtube: "vqzzLo7ghIM" }
    ]
  }
];
