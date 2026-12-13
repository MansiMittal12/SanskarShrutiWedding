/*
 * SANSKAR & SHRUTI - WEDDING INVITATION SETTINGS
 * Edit the text between quotation marks, then commit this file on GitHub.
 * Leave unknown details as "" until confirmed.
 * Hindi names/venues are NOT automatically translated from English.
 * Fill *Hi fields for Hindi and English fields for English; blank *Hi values show placeholders.
 * Keep index.html, wedding-config.js, images, and MP3 in the same folder.
 */
window.weddingConfig = {
  groom: {
    nameHi: "संस्कार",
    nameEn: "Sanskar",
    father: "Avneet Bansal", fatherHi: "अवनीत बंसल", // Groom's father's name
    mother: "Neera", motherHi: "नीरा", // Groom's mother's name
    photo: "sanskar.png"
  },
  bride: {
    nameHi: "श्रुति",
    nameEn: "Shruti",
    father: "Goel", fatherHi: "गोयल", // Bride's father's name
    mother: "Ma", motherHi: "मा", // Bride's mother's name
    photo: "shruti.png"
  },
  wedding: {
    displayDate: "24th February 2027",
    dateTime: "2027-02-24T19:00:00+05:30", // Countdown target; update ceremony time when known
    city: "Meerut, Uttar Pradesh",
    address: "Paradise View Resort", addressHi: "पैराडाइज़ व्यू रिज़ॉर्ट", addressEn: "Paradise View Resort",
    venueHeadingHi: "विवाह स्थल", venueHeadingEn: "Wedding Venue",
    mapLink: "https://maps.app.goo.gl/3odoin9YUATwtUqv5"
  },
  eventsResidenceHi: "हमारे निवास स्थान पर",
  eventsResidenceEn: "At Our Residence",
  eventsResidenceMapLink: "https://maps.app.goo.gl/ogiamMcubiq4akz46", // Google Maps link for Haldi, Mehendi and Baraat departure
  events: {
    haldi: {
      headingHi: "हल्दी", headingEn: "Haldi",
      date: "23rd February 2027",
      time: "10:00 AM", dateHi: "२३ फ़रवरी २०२७", dateEn: "23rd February 2027", timeHi: "प्रातः १०:०० बजे", timeEn: "10:00 AM"
    },
    mehendi: {
      headingHi: "मेहंदी एवं संगीत", headingEn: "Mehendi & Sangeet",
      date: "23rd February 2027",
      time: "6:00 PM", dateHi: "२३ फ़रवरी २०२७", dateEn: "23rd February 2027", timeHi: "साँय ६:०० बजे", timeEn: "6:00 PM"
    },
    wedding: {
      headingHi: "बारात प्रस्थान", headingEn: "Departure of Baraat",
      date: "24th February 2027",
      time: "7:00 PM", dateHi: "२४ फ़रवरी २०२७", dateEn: "24th February 2027", timeHi: "साँय ७:०० बजे", timeEn: "7:00 PM"
    }
  },
  rituals: {
    varmala: {
      time: "9:00 PM",
      timeHi: "साँय ९:०० बजे", timeEn: "9:00 PM",
      descriptionHi: "फूलों की वरमाला के संग दो दिलों का मिलन, प्रेम, सम्मान और जीवनभर के साथ का मधुर आरंभ।",
      descriptionEn: "An exchange of floral garlands that celebrates love, mutual respect, and the beautiful beginning of a lifetime together."
    },
    saptapadi: {
      time: "4:00 AM",
      timeHi: "प्रातः ४:०० बजे", timeEn: "4:00 AM",
      descriptionHi: "पवित्र अग्नि के साक्षी में सात पग और सात वचन, हर सुख-दुःख में साथ निभाने का अटूट संकल्प।",
      descriptionEn: "Seven sacred steps and heartfelt vows before the holy fire, promising companionship, trust, and togetherness through every chapter of life."
    }
  },
  music: {
    file: "mangalayam.mp3"
  }
};
