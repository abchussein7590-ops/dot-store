// متجر DOT (دوت) — جميع البيانات منقولة بالكامل من https://sdf.cartiify.store/
// يحتوي على: 95 منتج، 393 صورة محلية، 6 أقسام، 27 محافظة بكل مناطقها وأسعار شحنها، العروض، الأسئلة الشائعة، والسياسات.

const STORE_CONFIG = {
  "name": "DOT",
  "nameAr": "دوت",
  "tagline": "Your Daily Care Ritual",
  "announcement": "مرحباً بك في DOT — اكتشف تجربة جديدة للعناية الشخصية",
  "heroEyebrow": "DOT PERSONAL CARE",
  "heroTitle": "العناية تبدأ من التفاصيل",
  "heroSubtitle": "منتجات مختارة للعناية الشخصية للرجال والسيدات، تجمع بين الجودة والتصميم الأنيق.",
  "heroImage": "assets/media/eec4b7a6b890.webp",
  "logo": "assets/media/96502918c4c7.webp",
  "currency": "ج.م",
  "currencyCode": "EGP",
  "freeShippingThreshold": 800,
  "shippingFee": 85,
  "whatsappNumber": "201559552505",
  "phone": "01559552505",
  "supportEmail": "abchussein7590@gmail.com",
  "facebookUrl": "https://www.facebook.com/share/1Cxq6bKMAF/",
  "storeUrl": "https://sdf.cartiify.store",
  "primaryColor": "#315B49",
  "brands": [
    "Yes",
    "الترا سونيك",
    "فلاويس",
    "كيمى",
    "موهير"
  ],
  "coupon": {
    "code": "WELCOME10",
    "title": "خصم خاص لزوار المتجر",
    "text": "استخدم الكود عند إتمام الطلب"
  },
  "banners": [
    {
      "title": "العناية بالسيدات",
      "text": "تفاصيل صغيرة تصنع فرقاً",
      "image": "assets/media/67b5740c120e.webp",
      "categoryId": "2"
    },
    {
      "title": "العناية بالرجال",
      "text": "أناقة تبدأ من العناية",
      "image": "assets/media/05c412773659.webp",
      "categoryId": "13"
    }
  ],
  "bannersTitle": "اختيارات تستحق التجربة",
  "bannersSubtitle": "اكتشف مجموعاتنا المميزة.",
  "governorates": [
    {
      "id": "cairo",
      "name": "القاهرة",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "مدينة نصر",
          "cost": null
        },
        {
          "name": "مصر الجديدة",
          "cost": null
        },
        {
          "name": "التجمع الخامس",
          "cost": null
        },
        {
          "name": "الرحاب",
          "cost": null
        },
        {
          "name": "مدينتي",
          "cost": null
        },
        {
          "name": "الشروق",
          "cost": null
        },
        {
          "name": "العبور",
          "cost": null
        },
        {
          "name": "بدر",
          "cost": null
        },
        {
          "name": "المعادي",
          "cost": null
        },
        {
          "name": "حلوان",
          "cost": null
        },
        {
          "name": "المقطم",
          "cost": null
        },
        {
          "name": "شبرا",
          "cost": null
        },
        {
          "name": "عين شمس",
          "cost": null
        },
        {
          "name": "المطرية",
          "cost": null
        },
        {
          "name": "الزيتون",
          "cost": null
        },
        {
          "name": "وسط البلد",
          "cost": null
        },
        {
          "name": "الزمالك",
          "cost": null
        },
        {
          "name": "السيدة زينب",
          "cost": null
        },
        {
          "name": "القاهرة الجديدة",
          "cost": null
        },
        {
          "name": "العاصمة الإدارية",
          "cost": null
        }
      ]
    },
    {
      "id": "giza",
      "name": "الجيزة",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الدقي",
          "cost": null
        },
        {
          "name": "المهندسين",
          "cost": null
        },
        {
          "name": "العجوزة",
          "cost": null
        },
        {
          "name": "الهرم",
          "cost": null
        },
        {
          "name": "فيصل",
          "cost": null
        },
        {
          "name": "الشيخ زايد",
          "cost": null
        },
        {
          "name": "6 أكتوبر",
          "cost": null
        },
        {
          "name": "حدائق الأهرام",
          "cost": null
        },
        {
          "name": "إمبابة",
          "cost": null
        },
        {
          "name": "بولاق الدكرور",
          "cost": null
        },
        {
          "name": "العياط",
          "cost": null
        },
        {
          "name": "الصف",
          "cost": null
        },
        {
          "name": "أطفيح",
          "cost": null
        },
        {
          "name": "الواحات البحرية",
          "cost": null
        }
      ]
    },
    {
      "id": "alexandria",
      "name": "الإسكندرية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "سموحة",
          "cost": null
        },
        {
          "name": "سيدي جابر",
          "cost": null
        },
        {
          "name": "ميامي",
          "cost": null
        },
        {
          "name": "المنتزه",
          "cost": null
        },
        {
          "name": "العجمي",
          "cost": null
        },
        {
          "name": "برج العرب",
          "cost": null
        },
        {
          "name": "العطارين",
          "cost": null
        },
        {
          "name": "محرم بك",
          "cost": null
        },
        {
          "name": "كرموز",
          "cost": null
        },
        {
          "name": "الجمرك",
          "cost": null
        },
        {
          "name": "اللبان",
          "cost": null
        },
        {
          "name": "العامرية",
          "cost": null
        },
        {
          "name": "أبو قير",
          "cost": null
        }
      ]
    },
    {
      "id": "qalyubia",
      "name": "القليوبية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "بنها",
          "cost": null
        },
        {
          "name": "شبرا الخيمة",
          "cost": null
        },
        {
          "name": "القناطر الخيرية",
          "cost": null
        },
        {
          "name": "قليوب",
          "cost": null
        },
        {
          "name": "الخانكة",
          "cost": null
        },
        {
          "name": "كفر شكر",
          "cost": null
        },
        {
          "name": "طوخ",
          "cost": null
        },
        {
          "name": "شبين القناطر",
          "cost": null
        },
        {
          "name": "العبور",
          "cost": null
        },
        {
          "name": "الخصوص",
          "cost": null
        }
      ]
    },
    {
      "id": "sharqia",
      "name": "الشرقية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الزقازيق",
          "cost": null
        },
        {
          "name": "العاشر من رمضان",
          "cost": null
        },
        {
          "name": "بلبيس",
          "cost": null
        },
        {
          "name": "منيا القمح",
          "cost": null
        },
        {
          "name": "أبو حماد",
          "cost": null
        },
        {
          "name": "فاقوس",
          "cost": null
        },
        {
          "name": "ههيا",
          "cost": null
        },
        {
          "name": "الحسينية",
          "cost": null
        },
        {
          "name": "أبو كبير",
          "cost": null
        },
        {
          "name": "ديرب نجم",
          "cost": null
        },
        {
          "name": "مشتول السوق",
          "cost": null
        },
        {
          "name": "كفر صقر",
          "cost": null
        },
        {
          "name": "الإبراهيمية",
          "cost": null
        }
      ]
    },
    {
      "id": "dakahlia",
      "name": "الدقهلية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "المنصورة",
          "cost": null
        },
        {
          "name": "طلخا",
          "cost": null
        },
        {
          "name": "ميت غمر",
          "cost": null
        },
        {
          "name": "دكرنس",
          "cost": null
        },
        {
          "name": "أجا",
          "cost": null
        },
        {
          "name": "السنبلاوين",
          "cost": null
        },
        {
          "name": "المطرية",
          "cost": null
        },
        {
          "name": "بلقاس",
          "cost": null
        },
        {
          "name": "شربين",
          "cost": null
        },
        {
          "name": "بني عبيد",
          "cost": null
        },
        {
          "name": "المنزلة",
          "cost": null
        },
        {
          "name": "تمي الأمديد",
          "cost": null
        }
      ]
    },
    {
      "id": "gharbia",
      "name": "الغربية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "طنطا",
          "cost": null
        },
        {
          "name": "المحلة الكبرى",
          "cost": null
        },
        {
          "name": "كفر الزيات",
          "cost": null
        },
        {
          "name": "زفتى",
          "cost": null
        },
        {
          "name": "السنطة",
          "cost": null
        },
        {
          "name": "بسيون",
          "cost": null
        },
        {
          "name": "قطور",
          "cost": null
        },
        {
          "name": "سمنود",
          "cost": null
        }
      ]
    },
    {
      "id": "monufia",
      "name": "المنوفية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "شبين الكوم",
          "cost": null
        },
        {
          "name": "مدينة السادات",
          "cost": null
        },
        {
          "name": "منوف",
          "cost": null
        },
        {
          "name": "أشمون",
          "cost": null
        },
        {
          "name": "الباجور",
          "cost": null
        },
        {
          "name": "قويسنا",
          "cost": null
        },
        {
          "name": "بركة السبع",
          "cost": null
        },
        {
          "name": "تلا",
          "cost": null
        },
        {
          "name": "الشهداء",
          "cost": null
        },
        {
          "name": "سرس الليان",
          "cost": null
        }
      ]
    },
    {
      "id": "beheira",
      "name": "البحيرة",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "دمنهور",
          "cost": null
        },
        {
          "name": "كفر الدوار",
          "cost": null
        },
        {
          "name": "رشيد",
          "cost": null
        },
        {
          "name": "إيتاي البارود",
          "cost": null
        },
        {
          "name": "أبو حمص",
          "cost": null
        },
        {
          "name": "حوش عيسى",
          "cost": null
        },
        {
          "name": "شبراخيت",
          "cost": null
        },
        {
          "name": "كوم حمادة",
          "cost": null
        },
        {
          "name": "الدلنجات",
          "cost": null
        },
        {
          "name": "وادي النطرون",
          "cost": null
        },
        {
          "name": "النوبارية",
          "cost": null
        }
      ]
    },
    {
      "id": "kafr-el-sheikh",
      "name": "كفر الشيخ",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "كفر الشيخ",
          "cost": null
        },
        {
          "name": "دسوق",
          "cost": null
        },
        {
          "name": "فوه",
          "cost": null
        },
        {
          "name": "بلطيم",
          "cost": null
        },
        {
          "name": "سيدي سالم",
          "cost": null
        },
        {
          "name": "مطوبس",
          "cost": null
        },
        {
          "name": "بيلا",
          "cost": null
        },
        {
          "name": "الحامول",
          "cost": null
        },
        {
          "name": "الرياض",
          "cost": null
        },
        {
          "name": "قلين",
          "cost": null
        }
      ]
    },
    {
      "id": "damietta",
      "name": "دمياط",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "دمياط",
          "cost": null
        },
        {
          "name": "دمياط الجديدة",
          "cost": null
        },
        {
          "name": "رأس البر",
          "cost": null
        },
        {
          "name": "فارسكور",
          "cost": null
        },
        {
          "name": "كفر سعد",
          "cost": null
        },
        {
          "name": "الزرقا",
          "cost": null
        },
        {
          "name": "كفر البطيخ",
          "cost": null
        }
      ]
    },
    {
      "id": "port-said",
      "name": "بورسعيد",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "بورسعيد",
          "cost": null
        },
        {
          "name": "بورفؤاد",
          "cost": null
        },
        {
          "name": "حي الشرق",
          "cost": null
        },
        {
          "name": "حي العرب",
          "cost": null
        },
        {
          "name": "حي الضواحي",
          "cost": null
        },
        {
          "name": "حي المناخ",
          "cost": null
        }
      ]
    },
    {
      "id": "ismailia",
      "name": "الإسماعيلية",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الإسماعيلية",
          "cost": null
        },
        {
          "name": "فايد",
          "cost": null
        },
        {
          "name": "القنطرة شرق",
          "cost": null
        },
        {
          "name": "القنطرة غرب",
          "cost": null
        },
        {
          "name": "التل الكبير",
          "cost": null
        },
        {
          "name": "أبو صوير",
          "cost": null
        },
        {
          "name": "القصاصين",
          "cost": null
        }
      ]
    },
    {
      "id": "suez",
      "name": "السويس",
      "cost": 85,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "السويس",
          "cost": null
        },
        {
          "name": "الأربعين",
          "cost": null
        },
        {
          "name": "فيصل",
          "cost": null
        },
        {
          "name": "الجناين",
          "cost": null
        },
        {
          "name": "عتاقة",
          "cost": null
        },
        {
          "name": "العين السخنة",
          "cost": null
        }
      ]
    },
    {
      "id": "fayoum",
      "name": "الفيوم",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الفيوم",
          "cost": null
        },
        {
          "name": "سنورس",
          "cost": null
        },
        {
          "name": "إطسا",
          "cost": null
        },
        {
          "name": "طامية",
          "cost": null
        },
        {
          "name": "إبشواي",
          "cost": null
        },
        {
          "name": "يوسف الصديق",
          "cost": null
        },
        {
          "name": "الفيوم الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "beni-suef",
      "name": "بني سويف",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "بني سويف",
          "cost": null
        },
        {
          "name": "الواسطى",
          "cost": null
        },
        {
          "name": "ناصر",
          "cost": null
        },
        {
          "name": "ببا",
          "cost": null
        },
        {
          "name": "إهناسيا",
          "cost": null
        },
        {
          "name": "سمسطا",
          "cost": null
        },
        {
          "name": "الفشن",
          "cost": null
        },
        {
          "name": "بني سويف الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "minya",
      "name": "المنيا",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "المنيا",
          "cost": null
        },
        {
          "name": "ملوي",
          "cost": null
        },
        {
          "name": "سمالوط",
          "cost": null
        },
        {
          "name": "مغاغة",
          "cost": null
        },
        {
          "name": "بني مزار",
          "cost": null
        },
        {
          "name": "مطاي",
          "cost": null
        },
        {
          "name": "العدوة",
          "cost": null
        },
        {
          "name": "أبو قرقاص",
          "cost": null
        },
        {
          "name": "دير مواس",
          "cost": null
        },
        {
          "name": "المنيا الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "asyut",
      "name": "أسيوط",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "أسيوط",
          "cost": null
        },
        {
          "name": "ديروط",
          "cost": null
        },
        {
          "name": "القوصية",
          "cost": null
        },
        {
          "name": "أبنوب",
          "cost": null
        },
        {
          "name": "منفلوط",
          "cost": null
        },
        {
          "name": "أبو تيج",
          "cost": null
        },
        {
          "name": "الغنايم",
          "cost": null
        },
        {
          "name": "صدفا",
          "cost": null
        },
        {
          "name": "الفتح",
          "cost": null
        },
        {
          "name": "أسيوط الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "sohag",
      "name": "سوهاج",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "سوهاج",
          "cost": null
        },
        {
          "name": "أخميم",
          "cost": null
        },
        {
          "name": "جرجا",
          "cost": null
        },
        {
          "name": "طهطا",
          "cost": null
        },
        {
          "name": "المراغة",
          "cost": null
        },
        {
          "name": "طما",
          "cost": null
        },
        {
          "name": "البلينا",
          "cost": null
        },
        {
          "name": "دار السلام",
          "cost": null
        },
        {
          "name": "جهينة",
          "cost": null
        },
        {
          "name": "سوهاج الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "qena",
      "name": "قنا",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "قنا",
          "cost": null
        },
        {
          "name": "نجع حمادي",
          "cost": null
        },
        {
          "name": "دشنا",
          "cost": null
        },
        {
          "name": "قوص",
          "cost": null
        },
        {
          "name": "أبو تشت",
          "cost": null
        },
        {
          "name": "فرشوط",
          "cost": null
        },
        {
          "name": "نقادة",
          "cost": null
        },
        {
          "name": "الوقف",
          "cost": null
        },
        {
          "name": "قفط",
          "cost": null
        }
      ]
    },
    {
      "id": "luxor",
      "name": "الأقصر",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الأقصر",
          "cost": null
        },
        {
          "name": "إسنا",
          "cost": null
        },
        {
          "name": "أرمنت",
          "cost": null
        },
        {
          "name": "الطود",
          "cost": null
        },
        {
          "name": "البياضية",
          "cost": null
        },
        {
          "name": "القرنة",
          "cost": null
        }
      ]
    },
    {
      "id": "aswan",
      "name": "أسوان",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "أسوان",
          "cost": null
        },
        {
          "name": "كوم أمبو",
          "cost": null
        },
        {
          "name": "إدفو",
          "cost": null
        },
        {
          "name": "دراو",
          "cost": null
        },
        {
          "name": "نصر النوبة",
          "cost": null
        },
        {
          "name": "أبو سمبل",
          "cost": null
        },
        {
          "name": "أسوان الجديدة",
          "cost": null
        }
      ]
    },
    {
      "id": "red-sea",
      "name": "البحر الأحمر",
      "cost": 95,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الغردقة",
          "cost": null
        },
        {
          "name": "سفاجا",
          "cost": null
        },
        {
          "name": "القصير",
          "cost": null
        },
        {
          "name": "مرسى علم",
          "cost": null
        },
        {
          "name": "رأس غارب",
          "cost": null
        },
        {
          "name": "الجونة",
          "cost": null
        },
        {
          "name": "الشلاتين",
          "cost": null
        }
      ]
    },
    {
      "id": "matrouh",
      "name": "مطروح",
      "cost": 110,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "مرسى مطروح",
          "cost": null
        },
        {
          "name": "العلمين",
          "cost": null
        },
        {
          "name": "الحمام",
          "cost": null
        },
        {
          "name": "الضبعة",
          "cost": null
        },
        {
          "name": "سيوة",
          "cost": null
        },
        {
          "name": "سيدي براني",
          "cost": null
        },
        {
          "name": "السلوم",
          "cost": null
        },
        {
          "name": "النجيلة",
          "cost": null
        }
      ]
    },
    {
      "id": "new-valley",
      "name": "الوادي الجديد",
      "cost": 110,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "الخارجة",
          "cost": null
        },
        {
          "name": "الداخلة",
          "cost": null
        },
        {
          "name": "الفرافرة",
          "cost": null
        },
        {
          "name": "باريس",
          "cost": null
        },
        {
          "name": "بلاط",
          "cost": null
        }
      ]
    },
    {
      "id": "north-sinai",
      "name": "شمال سيناء",
      "cost": 110,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "العريش",
          "cost": null
        },
        {
          "name": "الشيخ زويد",
          "cost": null
        },
        {
          "name": "رفح",
          "cost": null
        },
        {
          "name": "بئر العبد",
          "cost": null
        },
        {
          "name": "الحسنة",
          "cost": null
        },
        {
          "name": "نخل",
          "cost": null
        }
      ]
    },
    {
      "id": "south-sinai",
      "name": "جنوب سيناء",
      "cost": 110,
      "freeOver": 800,
      "eta": "2-4 أيام",
      "areas": [
        {
          "name": "شرم الشيخ",
          "cost": null
        },
        {
          "name": "دهب",
          "cost": null
        },
        {
          "name": "نويبع",
          "cost": null
        },
        {
          "name": "طابا",
          "cost": null
        },
        {
          "name": "سانت كاترين",
          "cost": null
        },
        {
          "name": "رأس سدر",
          "cost": null
        },
        {
          "name": "أبو رديس",
          "cost": null
        },
        {
          "name": "أبو زنيمة",
          "cost": null
        }
      ]
    }
  ]
};

const CATEGORIES = [
  {
    "id": "12",
    "name": "العناية بالشعر",
    "shortName": "العناية بالشعر",
    "slug": "العناية-بالبشرة",
    "description": "فرش ومكواة تصفيف ومنتجات عناية بالشعر",
    "accent": "#315B49",
    "productCount": 17,
    "image": "assets/media/9c825b84ac4c.webp"
  },
  {
    "id": "2",
    "name": "العناية بالسيدات",
    "shortName": "العناية بالسيدات",
    "slug": "العناية-الشخصية",
    "description": "أجهزة عناية بالبشرة وإزالة الشعر للسيدات",
    "accent": "#8F4A5B",
    "productCount": 33,
    "image": "assets/media/eb1282095dae.webp"
  },
  {
    "id": "13",
    "name": "العناية بالرجال",
    "shortName": "العناية بالرجال",
    "slug": "العناية-بالرجال",
    "description": "ماكينات حلاقة وتنعيم وعناية يومية للرجال",
    "accent": "#2E4A5B",
    "productCount": 12,
    "image": "assets/media/2f155a685eb6.webp"
  },
  {
    "id": "3",
    "name": "منتجات متنوعة",
    "shortName": "منتجات متنوعة",
    "slug": "منتجات-متنوعة",
    "description": "منتجات عملية وأدوات منزلية ويومية مختارة",
    "accent": "#6E5B3A",
    "productCount": 9,
    "image": "assets/media/993b7f155a83.webp"
  },
  {
    "id": "10",
    "name": "هدايا لحبايبنا",
    "shortName": "هدايا لحبايبنا",
    "slug": "إكسسوارات-لا-غنى-عنها",
    "description": "أطقم ومنتجات مميزة مناسبة للهدايا",
    "accent": "#7A4C6B",
    "productCount": 11,
    "image": "assets/media/5a35b0ca5c4e.webp"
  },
  {
    "id": "11",
    "name": "أجهزة مساج وعلاج طبيعى",
    "shortName": "أجهزة مساج وعلاج طبيعى",
    "slug": "أجهزة-يثق-بها-العملاء",
    "description": "أجهزة مساج واسترخاء وعناية صحية منزلية",
    "accent": "#2F665E",
    "productCount": 25,
    "image": "assets/media/76cb3693e83b.webp"
  }
];

const STORE_PAGES = {
  "philosophy": {
    "eyebrow": "THE DOT PHILOSOPHY",
    "title": "لأن العناية أسلوب حياة",
    "body": "نؤمن أن الاهتمام بالتفاصيل اليومية يصنع تجربة مختلفة. لذلك نختار منتجات عملية وأنيقة تناسب احتياجات الرجال والسيدات.",
    "image": "assets/media/538aa2781893.webp"
  },
  "about": [
    {
      "eyebrow": "ABOUT DOT",
      "title": "العناية تبدأ من التفاصيل",
      "body": "DOT متجر متخصص في منتجات العناية الشخصية للرجال والسيدات. نهدف إلى تقديم تجربة تسوق بسيطة وأنيقة، مع منتجات مختارة تناسب احتياجات الحياة اليومية."
    },
    {
      "eyebrow": "",
      "title": "اختيارات بعناية",
      "body": "نبحث عن المنتجات العملية التي تضيف قيمة حقيقية إلى روتين العناية الشخصية."
    }
  ],
  "features": {
    "eyebrow": "WHY DOT",
    "title": "تجربة تسوق أكثر سهولة",
    "subtitle": "كل ما تحتاجه لاختيار المنتج المناسب.",
    "items": [
      {
        "icon": "✦",
        "title": "اختيارات متنوعة",
        "text": "منتجات تناسب احتياجات مختلفة."
      },
      {
        "icon": "◇",
        "title": "تفاصيل واضحة",
        "text": "معلومات تساعدك على الاختيار."
      },
      {
        "icon": "♡",
        "title": "للجميع",
        "text": "عناية شخصية للرجال والسيدات."
      },
      {
        "icon": "✓",
        "title": "سهولة الطلب",
        "text": "تصفح المنتجات واطلب بسهولة."
      }
    ]
  },
  "faq": [
    {
      "q": "كيف أطلب منتجاً من DOT؟",
      "a": "اختر المنتج المناسب، ثم أضفه إلى سلة التسوق واتبع خطوات إتمام الطلب."
    },
    {
      "q": "هل المنتجات مناسبة للرجال والسيدات؟",
      "a": "نعم، نوفر تصنيفات متنوعة للعناية الشخصية للرجال والسيدات."
    },
    {
      "q": "كيف أعرف تفاصيل المنتج؟",
      "a": "يمكنك الاطلاع على وصف المنتج وصوره وتفاصيله في صفحة المنتج."
    },
    {
      "q": "كيف أعرف سياسة الشحن والاستبدال؟",
      "a": "تظهر تفاصيل الشحن والاستبدال وفق السياسة المعتمدة للمتجر قبل إتمام الطلب."
    },
    {
      "q": "كم تستغرق مدة الشحن؟",
      "a": "من 2 إلى 4 أيام عمل حسب المحافظة، وسنعرّفك بالموعد المتوقع قبل تأكيد الطلب."
    },
    {
      "q": "ما طرق الدفع المتاحة؟",
      "a": "الدفع عند الاستلام متاح لكل المحافظات، فتدفع بعد ما تستلم وتفحص طلبك."
    },
    {
      "q": "هل يمكنني استبدال المنتج؟",
      "a": "نعم، يمكنك طلب الاستبدال أو الاسترجاع خلال 14 يومًا من الاستلام."
    },
    {
      "q": "هل الأسعار شاملة الضريبة؟",
      "a": "نعم، السعر المعروض هو السعر النهائي، بدون رسوم مخفية."
    },
    {
      "q": "كيف أتتبّع طلبي؟",
      "a": "بعد تأكيد الطلب سنتواصل معك برقم التتبع، ويمكنك أيضًا مراسلتنا على واتساب."
    }
  ],
  "returns": {
    "title": "الاستبدال والاسترجاع",
    "intro": "يمكن طلب الاستبدال أو الاسترجاع خلال 14 يومًا من الاستلام.",
    "steps": [
      {
        "title": "قدّم الطلب",
        "text": "تواصل معنا واذكر رقم الطلب وسبب الاستبدال."
      },
      {
        "title": "جهّز المنتج",
        "text": "أعد المنتج بعبوته الأصلية وبكامل ملحقاته."
      },
      {
        "title": "الاستلام",
        "text": "يمر مندوب الشحن لاستلام المنتج من عنوانك."
      },
      {
        "title": "المراجعة والاسترداد",
        "text": "نراجع المنتج ونعيد المبلغ خلال 3 - 7 أيام عمل."
      }
    ],
    "conditions": [
      "المنتج بحالته الأصلية وغير مستخدم.",
      "وجود الفاتورة أو رقم الطلب.",
      "تقديم الطلب خلال 14 يومًا من الاستلام.",
      "لا يشمل المنتجات المخفّضة بأكثر من 50%."
    ]
  },
  "contact": {
    "title": "تواصل معنا",
    "intro": "فريق خدمة العملاء متاح يوميًا. أرسل استفسارك وسنرد في أقرب وقت.",
    "whatsapp": "201559552505",
    "phone": "01559552505",
    "email": "abchussein7590@gmail.com",
    "facebook": "https://www.facebook.com/share/1Cxq6bKMAF/"
  }
};

const PRODUCTS = [
  {
    "id": "235",
    "name": "فرشاة موهير الأصلية الجديدة مع البوكس",
    "slug": "فرشاة-موهير-الأصلية-الجديدة-مع-البوكس",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D9%85%D9%88%D9%87%D9%8A%D8%B1-%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9-%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%D8%A9-%D9%85%D8%B9-%D8%A7%D9%84%D8%A8%D9%88%D9%83%D8%B3",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 899,
    "oldPrice": 1200,
    "image": "assets/media/873b00e9b143.webp",
    "images": [
      "assets/media/873b00e9b143.webp",
      "assets/media/cdeae69137e6.webp",
      "assets/media/48931f754627.webp"
    ],
    "brand": "موهير",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "فرشاة تصفيف وتجفيف الشعر موهير احصلي على شعر ناعم ومصفف باحترافية من أول استخدام مع فرشاة موهير متعددة الوظائف. المواصفات الفنية: المود...",
    "descriptionText": "فرشاة تصفيف وتجفيف الشعر موهير \n\nاحصلي على شعر ناعم ومصفف باحترافية من أول استخدام مع فرشاة موهير متعددة الوظائف. المواصفات الفنية: الموديل: CR-5280 الوظائف: تجفيف، تمليس، تمويج (3 في 1) تصميم بيضاوي لتوزيع الحرارة بشكل مثالي إعدادات متعددة للحرارة والسرعة رأس فرشاة عريض لتغطية أكبر جزء من الشعر محرك قوي لتجفيف سريع وفعال مقبض مريح وسلك دوّار 360 درجة لسهولة الاستخدام مميزات إضافية: مناسبة لجميع أنواع الشعر سهلة الاستخدام في المنزل أو أثناء السفر تصميم أنيق وجودة عالية مثالية للإطلالة اليومية أو المناسبات",
    "descriptionHtml": "<strong>فرشاة تصفيف وتجفيف الشعر موهير </strong><br><br><strong>احصلي على شعر ناعم ومصفف باحترافية من أول استخدام مع فرشاة موهير متعددة الوظائف. المواصفات الفنية: الموديل: CR-5280 الوظائف: تجفيف، تمليس، تمويج (3 في 1) تصميم بيضاوي لتوزيع الحرارة بشكل مثالي إعدادات متعددة للحرارة والسرعة رأس فرشاة عريض لتغطية أكبر جزء من الشعر محرك قوي لتجفيف سريع وفعال مقبض مريح وسلك دوّار 360 درجة لسهولة الاستخدام مميزات إضافية: مناسبة لجميع أنواع الشعر سهلة الاستخدام في المنزل أو أثناء السفر تصميم أنيق وجودة عالية مثالية للإطلالة اليومية أو المناسبات</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "تفاصيل الفرشاة.",
        "aHtml": "220v<br>60Hz<br>Power2400max"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "228",
    "name": "مكنة تنعيم كيمي 2026",
    "slug": "مكنة-تنعيم-كيمي-2026",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%83%D9%86%D8%A9-%D8%AA%D9%86%D8%B9%D9%8A%D9%85-%D9%83%D9%8A%D9%85%D9%8A-2026",
    "category": "2",
    "categoryIds": [
      "2",
      "13"
    ],
    "price": 1250,
    "oldPrice": 1500,
    "image": "assets/media/1d500710f98f.webp",
    "images": [
      "assets/media/1d500710f98f.webp",
      "assets/media/d826e13bdfbd.webp",
      "assets/media/b32c761ad358.webp",
      "assets/media/3b6de6d19ded.webp",
      "assets/media/b5de9498aa40.webp"
    ],
    "brand": "الاكثر مبيعا",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "👈كيمي KM-2026 تعمل مع رطب و جاف للرجال والنساء 🙍‍♂️ ماكنه حلاقه ماركة KEMEI الاصليه..👉 لا حاجه الان لاستخدام موس الحلاقه تخلص من الموس...",
    "descriptionText": "👈كيمي KM-2026 تعمل مع رطب و جاف للرجال والنساء 🙍‍♂️ ماكنه حلاقه ماركة KEMEI الاصليه..👉 لا حاجه الان لاستخدام موس الحلاقه تخلص من الموس وشفرات الحلاقه التى تسبب التحسس وتلف البشره. امينة على البشرة ولا تسبب اي تهيج او خدوش.. تصميم انيق ومريح لليد.. تستعمل لازالة الشعر من كل مناطق الجسم..👉 كما يمكن استخدامها لقص شعر الراس..👉 تحتوي امشاط مختلف القياس ..👉 صغيرة الحجم ..👉 يمكن استعمالها من قبل النساء ايظا لازالة الشعر من كل مناطق الجسم..👉 تعمل على الشحن 👉 سهولة تنظيفها بالماء..👉 تدوم حتى 50 دقيقة 👉 موديل 2026👌 تستخدم للرجال والنساء 👍🏻",
    "descriptionHtml": "👈كيمي KM-2026 تعمل مع رطب و جاف للرجال والنساء 🙍‍♂️ ماكنه حلاقه ماركة KEMEI الاصليه..👉 لا حاجه الان لاستخدام موس الحلاقه تخلص من الموس وشفرات الحلاقه التى تسبب التحسس وتلف البشره. امينة على البشرة ولا تسبب اي تهيج او خدوش.. تصميم انيق ومريح لليد.. تستعمل لازالة الشعر من كل مناطق الجسم..👉 كما يمكن استخدامها لقص شعر الراس..👉 تحتوي امشاط مختلف القياس ..👉 صغيرة الحجم ..👉 يمكن استعمالها من قبل النساء ايظا لازالة الشعر من كل مناطق الجسم..👉 تعمل على الشحن 👉 سهولة تنظيفها بالماء..👉 تدوم حتى 50 دقيقة 👉 موديل 2026👌 تستخدم للرجال والنساء 👍🏻",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "225",
    "name": "مكواة الشعر الثلاثية",
    "slug": "مكواة-الشعر-الثلاثية",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%83%D9%88%D8%A7%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D9%8A%D8%A9",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 790,
    "oldPrice": null,
    "image": "assets/media/944c3dc541a2.webp",
    "images": [
      "assets/media/944c3dc541a2.webp",
      "assets/media/83748cba40fc.webp",
      "assets/media/025a5bed4555.webp",
      "assets/media/121de075e90d.webp",
      "assets/media/a692eab243bd.webp",
      "assets/media/9de855e2d920.webp",
      "assets/media/664706b6332c.webp",
      "assets/media/9fc32bc9af3d.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مكواة الشعر الثلاثية مكواة شعر بـ 3 بارات مخصوصة علشان تعملي ويفي عريض وثابت زي الكوافير من غير مجهود 💃🔥 – بتسخن بسرعة وتوزع الحرارة با...",
    "descriptionText": "مكواة الشعر الثلاثية\n\n مكواة شعر بـ 3 بارات مخصوصة علشان تعملي ويفي عريض وثابت زي الكوافير من غير مجهود 💃🔥\n\n – بتسخن بسرعة وتوزع الحرارة بالتساوي علشان تحافظي على شعرك من التلف.\n – تديكي ستايل أنيق في دقائق سواء خروجة، مناسبة أو حتى للشغل.\n – سهلة الاستخدام، مسكتها مريحة وتقدري تتحكمي في درجة الحرارة.\n – مناسبة لكل أطوال وأنواع الشعر.\n\nيعني من الآخر: جمالك ولوكك دايمًا on point من غير ما تضيعي وقت أو فلوس عند الكوافير 💕",
    "descriptionHtml": "<strong>مكواة الشعر الثلاثية</strong><br><br><strong> مكواة شعر بـ 3 بارات مخصوصة علشان تعملي ويفي عريض وثابت زي الكوافير من غير مجهود 💃🔥</strong><br><br> – بتسخن بسرعة وتوزع الحرارة بالتساوي علشان تحافظي على شعرك من التلف.<br> – تديكي ستايل أنيق في دقائق سواء خروجة، مناسبة أو حتى للشغل.<br> – سهلة الاستخدام، مسكتها مريحة وتقدري تتحكمي في درجة الحرارة.<br> – مناسبة لكل أطوال وأنواع الشعر.<br><br>يعني من الآخر: <strong>جمالك ولوكك دايمًا on point من غير ما تضيعي وقت أو فلوس عند الكوافير</strong> 💕",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "220",
    "name": "جهاز العناية الشخصية النسائي المتكامل 4 في 1",
    "slug": "جهاز-العناية-الشخصية-النسائي-المتكامل-4-في-1",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9-%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A6%D9%8A-%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%A7%D9%85%D9%84-4-%D9%81%D9%8A-1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 750,
    "oldPrice": null,
    "image": "assets/media/e99dd98a27c4.webp",
    "images": [
      "assets/media/e99dd98a27c4.webp",
      "assets/media/0b8d75c9c4d8.webp",
      "assets/media/8c1ab561208d.webp",
      "assets/media/4c575b074030.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "الـ 5 أدوات اللي بتحتاجيهم كل يوم.. بقوا في جهاز واحد! 💅✨ ​كام جهاز، مكنة، ومقص مكركبين عندك في درج التسريحة؟ 🤦‍♀️ نسينا كل الكركبة دي...",
    "descriptionText": "الـ 5 أدوات اللي بتحتاجيهم كل يوم.. بقوا في جهاز واحد! 💅✨\n​كام جهاز، مكنة، ومقص مكركبين عندك في درج التسريحة؟ 🤦‍♀️\nنسينا كل الكركبة دي وجمعنالك كل اللي بتحتاجيه في جهاز واحد متكامل (4 في 1) عشان ينقذك في أي وقت وبأعلى دقة!\n​ليه الجهاز ده هيبقى صديقك الصدوق؟ 🤔\n​4 رؤوس متكاملة ومخصصة: رأس للوجه والحواجب، رأس للمناطق الحساسة (البكيني والإبط)، رأس للجسم والذراعين/الساقين، ورأس دقيق للأنف والرتوش السريعة.\n​حنية على البشرة: شفرات من الفولاذ المقاوم للصدأ بتتحرك بنعومة من غير ما تسبب أي تهيج أو احمرار، ومناسبة جداً للبشرة الحساسة.\n​جاهز معاكي في السفر: تصميمه خفيف وشيك، وبيتشحن بوصلة USB-C سريعة (زي شاحن موبايلك) يعني مش هتحتاري في بطاريات.\n​نظافة وسهولة: الرؤوس بتتفصل وتتغسل بالماية بكل سهولة لأعلى مستوى من النظافة والخصوصية.\n​شاش ذكية: عشان توضحلك نسبة الشحن وماتتفاجئيش بيه بيفصل وقت اللزوم.\n​ارتاحي من المشاوير والكركبة.. واشتري راحة بالك! 🌸\n​💡 الراحة والنظافة بقوا في جيبك.. اطلبي جهازك دلوقتي واكتشفي النعومة اللي تستاهليها! 🛍️",
    "descriptionHtml": "<strong>الـ 5 أدوات اللي بتحتاجيهم كل يوم.. بقوا في جهاز واحد! 💅✨</strong><br><strong>​كام جهاز، مكنة، ومقص مكركبين عندك في درج التسريحة؟ 🤦‍♀️</strong><br><strong>نسينا كل الكركبة دي وجمعنالك كل اللي بتحتاجيه في جهاز واحد متكامل (4 في 1) عشان ينقذك في أي وقت وبأعلى دقة!</strong><br><strong>​ليه الجهاز ده هيبقى صديقك الصدوق؟ 🤔</strong><br><strong>​4 رؤوس متكاملة ومخصصة: رأس للوجه والحواجب، رأس للمناطق الحساسة (البكيني والإبط)، رأس للجسم والذراعين/الساقين، ورأس دقيق للأنف والرتوش السريعة.</strong><br><strong>​حنية على البشرة: شفرات من الفولاذ المقاوم للصدأ بتتحرك بنعومة من غير ما تسبب أي تهيج أو احمرار، ومناسبة جداً للبشرة الحساسة.</strong><br><strong>​جاهز معاكي في السفر: تصميمه خفيف وشيك، وبيتشحن بوصلة USB-C سريعة (زي شاحن موبايلك) يعني مش هتحتاري في بطاريات.</strong><br><strong>​نظافة وسهولة: الرؤوس بتتفصل وتتغسل بالماية بكل سهولة لأعلى مستوى من النظافة والخصوصية.</strong><br><strong>​شاش ذكية: عشان توضحلك نسبة الشحن وماتتفاجئيش بيه بيفصل وقت اللزوم.</strong><br><strong>​ارتاحي من المشاوير والكركبة.. واشتري راحة بالك! 🌸</strong><br><strong>​💡 الراحة والنظافة بقوا في جيبك.. اطلبي جهازك دلوقتي واكتشفي النعومة اللي تستاهليها! 🛍️</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "تفاصيل المجموعة؟",
        "aHtml": "الرأس الكبيرة (المسطحة): لإزالة الشعر من الجسم زي اليدين والرجلين<br>الرأس الصغيرة الرفيعة: لتحديد الحواجب أو شعر الوجه الخفيف<br>الرأس المدورة: غالبًا لإزالة الشعر من الجذور (زي الملاقيط بس كهربا)<br>وفيه كابل شحن عشان الجهاز بيتشحن<br>يعني باختصار:<br>👉 بتجمع بين حلاقة (زي الشفرة) + إزالة من الجذور (زي الملقاط/السويت) حسب الرأس اللي بتستخدميه"
      }
    ],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "213",
    "name": "منظم المكياج والإكسسوارات الفاخر بـ6 أدراج",
    "slug": "منظم-المكياج-والإكسسوارات-الفاخر-بـ6-أدراج",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%86%D8%B8%D9%85-%D8%A7%D9%84%D9%85%D9%83%D9%8A%D8%A7%D8%AC-%D9%88%D8%A7%D9%84%D8%A5%D9%83%D8%B3%D8%B3%D9%88%D8%A7%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%81%D8%A7%D8%AE%D8%B1-%D8%A8%D9%806-%D8%A3%D8%AF%D8%B1%D8%A7%D8%AC",
    "category": "3",
    "categoryIds": [
      "2",
      "3"
    ],
    "price": 899,
    "oldPrice": null,
    "image": "assets/media/024e8fcaa298.webp",
    "images": [
      "assets/media/024e8fcaa298.webp",
      "assets/media/18ef8b660066.webp",
      "assets/media/8a37f0f44fc1.webp",
      "assets/media/2685b62f21ad.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان ٣سنوات",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "منظم المكياج والإكسسوارات الفاخر بـ6 أدراج كل أدوات جمالك في مكان واحد… تنظيم مثالي ولمسة من الأناقة على تسريحتك! استمتعي بتجربة تنظيم...",
    "descriptionText": "منظم المكياج والإكسسوارات الفاخر بـ6 أدراج\n\nكل أدوات جمالك في مكان واحد… تنظيم مثالي ولمسة من الأناقة على تسريحتك!\n\nاستمتعي بتجربة تنظيم متكاملة مع منظم المكياج والإكسسوارات الفاخر، المصمم بعناية ليجمع مستحضرات التجميل والعطور ومنتجات العناية بالبشرة والإكسسوارات في مكان واحد، بفضل تصميمه العصري وسعته التخزينية الكبيرة وتقسيماته العملية، لتتمكني من الوصول إلى جميع أغراضك بسهولة دون فوضى.\n\n⭐ أهم المميزات\n6 أدراج شفافة: لتنظيم مستحضرات التجميل والإكسسوارات والمجوهرات بشكل مرتب وسهولة رؤية المحتويات.\n\nمساحة تخزين علوية واسعة: مناسبة للعطور والكريمات ومنتجات العناية بالبشرة.\n\nغطاء أكريليك شفاف: يساعد على حماية المحتويات من الأتربة والغبار والرطوبة.\n\nتقسيمات داخلية متعددة: أماكن مخصصة لأحمر الشفاه وفرش المكياج وأدوات التجميل المختلفة.\n\nسعة تخزينية كبيرة: يجمع أغراضك اليومية في مكان واحد ويوفر مساحة على التسريحة.\n\nخامات عالية الجودة: مصنوع من بلاستيك PS المتين وسهل التنظيف.\n\nمقابض عملية: لفتح وإغلاق الأدراج بسهولة.\n\nقاعدة ثابتة: مزودة بأقدام تساعد على منع الانزلاق.\n\nتصميم عصري وفاخر: يضيف لمسة جمالية أنيقة لغرفة نومك.\n\nمتعدد الاستخدامات: مناسب للاستخدام المنزلي وصالونات التجميل.\n\nصناعة مصرية.\n\nاستخدامات المنتج\n✓ تنظيم المكياج وفرش التجميل.\n\n✓ تخزين العطور ومنتجات العناية بالبشرة.\n\n✓ حفظ المجوهرات والساعات والإكسسوارات.\n\n✓ ترتيب الكريمات وأدوات العناية الشخصية.\n\nمحتويات العبوة\nمنظم مكياج متكامل مزود بـ6 أدراج شفافة، وقسم تخزين علوي متعدد التقسيمات بغطاء شفاف قابل للفتح.\n\nودّعي فوضى التسريحة واستمتعي بتنظيم يدوم وأناقة تليق بجمالك كل يوم.",
    "descriptionHtml": "<strong>منظم المكياج والإكسسوارات الفاخر بـ6 أدراج</strong><br><br><strong>كل أدوات جمالك في مكان واحد… تنظيم مثالي ولمسة من الأناقة على تسريحتك!</strong><br><br><strong>استمتعي بتجربة تنظيم متكاملة مع منظم المكياج والإكسسوارات الفاخر، المصمم بعناية ليجمع مستحضرات التجميل والعطور ومنتجات العناية بالبشرة والإكسسوارات في مكان واحد، بفضل تصميمه العصري وسعته التخزينية الكبيرة وتقسيماته العملية، لتتمكني من الوصول إلى جميع أغراضك بسهولة دون فوضى.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>6 أدراج شفافة: لتنظيم مستحضرات التجميل والإكسسوارات والمجوهرات بشكل مرتب وسهولة رؤية المحتويات.</strong><br><ul><li><br></li></ul><strong>مساحة تخزين علوية واسعة: مناسبة للعطور والكريمات ومنتجات العناية بالبشرة.</strong><br><ul><li><br></li></ul><strong>غطاء أكريليك شفاف: يساعد على حماية المحتويات من الأتربة والغبار والرطوبة.</strong><br><ul><li><br></li></ul><strong>تقسيمات داخلية متعددة: أماكن مخصصة لأحمر الشفاه وفرش المكياج وأدوات التجميل المختلفة.</strong><br><ul><li><br></li></ul><strong>سعة تخزينية كبيرة: يجمع أغراضك اليومية في مكان واحد ويوفر مساحة على التسريحة.</strong><br><ul><li><br></li></ul><strong>خامات عالية الجودة: مصنوع من بلاستيك PS المتين وسهل التنظيف.</strong><br><ul><li><br></li></ul><strong>مقابض عملية: لفتح وإغلاق الأدراج بسهولة.</strong><br><ul><li><br></li></ul><strong>قاعدة ثابتة: مزودة بأقدام تساعد على منع الانزلاق.</strong><br><ul><li><br></li></ul><strong>تصميم عصري وفاخر: يضيف لمسة جمالية أنيقة لغرفة نومك.</strong><br><ul><li><br></li></ul><strong>متعدد الاستخدامات: مناسب للاستخدام المنزلي وصالونات التجميل.</strong><br><ul><li><br></li></ul><strong>صناعة مصرية.</strong><br><ul><li><br></li></ul><strong>استخدامات المنتج</strong><br><strong>✓ تنظيم المكياج وفرش التجميل.</strong><br><br><strong>✓ تخزين العطور ومنتجات العناية بالبشرة.</strong><br><br><strong>✓ حفظ المجوهرات والساعات والإكسسوارات.</strong><br><br><strong>✓ ترتيب الكريمات وأدوات العناية الشخصية.</strong><br><br><strong>محتويات العبوة</strong><br><strong>منظم مكياج متكامل مزود بـ6 أدراج شفافة، وقسم تخزين علوي متعدد التقسيمات بغطاء شفاف قابل للفتح.</strong><br><br><strong>ودّعي فوضى التسريحة واستمتعي بتنظيم يدوم وأناقة تليق بجمالك كل يوم.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "20",
      "107",
      "97",
      "132"
    ]
  },
  {
    "id": "206",
    "name": "جهاز إزالة الشعر الكهربائي 3 في 1",
    "slug": "جهاز-إزالة-الشعر-الكهربائي-3-في-1",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A-3-%D9%81%D9%8A-1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 999,
    "oldPrice": 1200,
    "image": "assets/media/dc8aee11ceef.webp",
    "images": [
      "assets/media/dc8aee11ceef.webp",
      "assets/media/fa17bcd58a95.webp",
      "assets/media/03fac9aaf149.webp",
      "assets/media/a96b290fecc8.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ ودّعي إزالة الشعر التقليدية مع جهاز إزالة الشعر الكهربائي 3 في 1 لو تعبتي من الشفرات اللي بتجرح أو السويت اللي بياخد وقت ومجهود، فجها...",
    "descriptionText": "✨ ودّعي إزالة الشعر التقليدية مع جهاز إزالة الشعر الكهربائي 3 في 1\n\nلو تعبتي من الشفرات اللي بتجرح أو السويت اللي بياخد وقت ومجهود، فجهاز إزالة الشعر ده هيكون الحل العملي والسريع ليكي 💖\nتصميم شيك وعصري، سهل الاستخدام، وبيساعدك تزيلي الشعر من الجذور علشان بشرة أنعم لفترة أطول.\n🔥 مميزات الجهاز\n\nإزالة فعالة للشعر من الجذور لنعومة تدوم فترة أطول\n\nتصميم مريح وسهل المسك والاستخدام\n\nشاشة ديجيتال بتوضح مستوى البطارية\n\nشحن USB عملي وسهل في أي مكان\n\nمناسب لمناطق مختلفة من الجسم\n\nفيه رؤوس مختلفة حسب نوع الاستخدام\n\nحجم خفيف وسهل يتاخد في الشنطة أو السفر\n\nتنظيف سهل مع فرشة التنظيف المرفقة\n\nبطارية قابلة للشحن توفر استخدام مريح بدون سلك\n\n📦 محتويات العبوة\n\nجهاز إزالة الشعر الكهربائي\n\n2 رأس إضافي للحماية والاستخدام المختلف\n\nكابل شحن USB\n\nفرشة تنظيف صغيرة\n\n💎 الخلاصة\n\nلو بتدوري على جهاز عملي يوفر وقتك ويخلي بشرتك ناعمة ونضيفة بسهولة، فجهاز إزالة الشعر ده اختيار ممتاز للاستخدام اليومي 💕\nأداء قوي، شكل أنيق، وسهل الاستخدام… كل اللي تحتاجيه في جهاز واحد.",
    "descriptionHtml": "✨ ودّعي إزالة الشعر التقليدية مع جهاز إزالة الشعر الكهربائي 3 في 1<br>لو تعبتي من الشفرات اللي بتجرح أو السويت اللي بياخد وقت ومجهود، فجهاز إزالة الشعر ده هيكون الحل العملي والسريع ليكي 💖<br>تصميم شيك وعصري، سهل الاستخدام، وبيساعدك تزيلي الشعر من الجذور علشان بشرة أنعم لفترة أطول.<br>🔥 مميزات الجهاز<br>إزالة فعالة للشعر من الجذور لنعومة تدوم فترة أطول<br><ul><li><br></li></ul>تصميم مريح وسهل المسك والاستخدام<br><ul><li><br></li></ul>شاشة ديجيتال بتوضح مستوى البطارية<br><ul><li><br></li></ul>شحن USB عملي وسهل في أي مكان<br><ul><li><br></li></ul>مناسب لمناطق مختلفة من الجسم<br><ul><li><br></li></ul>فيه رؤوس مختلفة حسب نوع الاستخدام<br><ul><li><br></li></ul>حجم خفيف وسهل يتاخد في الشنطة أو السفر<br><ul><li><br></li></ul>تنظيف سهل مع فرشة التنظيف المرفقة<br><ul><li><br></li></ul>بطارية قابلة للشحن توفر استخدام مريح بدون سلك<br><ul><li><br></li></ul>📦 محتويات العبوة<br>جهاز إزالة الشعر الكهربائي<br><ul><li><br></li></ul>2 رأس إضافي للحماية والاستخدام المختلف<br><ul><li><br></li></ul>كابل شحن USB<br><ul><li><br></li></ul>فرشة تنظيف صغيرة<br><ul><li><br></li></ul>💎 الخلاصة<br>لو بتدوري على جهاز عملي يوفر وقتك ويخلي بشرتك ناعمة ونضيفة بسهولة، فجهاز إزالة الشعر ده اختيار ممتاز للاستخدام اليومي 💕<br>أداء قوي، شكل أنيق، وسهل الاستخدام… كل اللي تحتاجيه في جهاز واحد.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "205",
    "name": "جهاز مساج العنكبوت",
    "slug": "جهاز-مساج-العنكبوت",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D8%B9%D9%86%D9%83%D8%A8%D9%88%D8%AA",
    "category": "2",
    "categoryIds": [
      "2",
      "11"
    ],
    "price": 999,
    "oldPrice": 1500,
    "image": "assets/media/044ccbfb1e14.webp",
    "images": [
      "assets/media/044ccbfb1e14.webp",
      "assets/media/a783883b1d07.webp",
      "assets/media/21ae9abeb510.webp",
      "assets/media/ed2d3cc5c48b.webp",
      "assets/media/6cc3ab87a01a.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "💆‍♂️ جهاز مساج العنكبوت – راحة واسترخاء في أي وقت! لو بتعاني من شد عضلي في الرقبة أو ألم في الكتفين بعد يوم طويل من الشغل أو المذاكرة،...",
    "descriptionText": "💆‍♂️ جهاز مساج العنكبوت – راحة واسترخاء في أي وقت!\n\nلو بتعاني من شد عضلي في الرقبة أو ألم في الكتفين بعد يوم طويل من الشغل أو المذاكرة، فجهاز مساج الرقبة والكتفين الذكي هو الحل المثالي ليك. مصمم بتقنية تحاكي حركة التدليك الاحترافية، علشان يساعدك تسترخي وتخفف التوتر والإجهاد من غير ما تحتاج تروح لمراكز المساج. خفيف وسهل الاستخدام وتقدر تستمتع بجلسة راحة في البيت أو المكتب أو حتى أثناء السفر.\n\n⭐ المميزات\n\n✅ تدليك عميق للرقبة والكتفين يساعد على تخفيف الشد العضلي والتعب.\n✅ خاصية التسخين الحراري لزيادة الاسترخاء وتحسين الشعور بالراحة أثناء الاستخدام.\n✅ أوضاع مساج متعددة تناسب احتياجاتك المختلفة وتديك تجربة مريحة ومخصصة.\n✅ تصميم مريح على شكل U يثبت حول الرقبة بشكل مثالي ويوزع الضغط بالتساوي.\n✅ أزرار تحكم سهلة لتغيير وضع التشغيل والسرعة بكل سهولة.\n✅ خامات ناعمة ومريحة على البشرة ومناسبة للاستخدام لفترات طويلة.\n✅ قابل للحمل والتنقل تقدر تستخدمه في البيت أو المكتب أو أثناء السفر.\n✅ شحن USB عملي للاستخدام بسهولة في أي مكان.\n✅ يساعد على الاسترخاء وتقليل التوتر بعد يوم شاق أو مجهود بدني.\n\n📦 محتويات العبوة\n\nجهاز مساج العنكبوت\n\nكابل شحن USB.\n\nدليل الاستخدام.\n\n💖 الخلاصة\n\nلو نفسك في وسيلة سريعة ومريحة للتخلص من إجهاد الرقبة والكتفين، فجهاز المساج الذكي ده هيكون اختيار ممتاز. بيجمع بين التدليك العميق والتسخين المريح في تصميم عملي وسهل الاستخدام، علشان تستمتع بإحساس الراحة والاسترخاء في أي وقت وأي مكان. ✨🧘‍♀️💆‍♂️",
    "descriptionHtml": "💆‍♂️ <strong>جهاز مساج العنكبوت </strong>– راحة واسترخاء في أي وقت!<br>لو بتعاني من شد عضلي في الرقبة أو ألم في الكتفين بعد يوم طويل من الشغل أو المذاكرة، فجهاز مساج الرقبة والكتفين الذكي هو الحل المثالي ليك. مصمم بتقنية تحاكي حركة التدليك الاحترافية، علشان يساعدك تسترخي وتخفف التوتر والإجهاد من غير ما تحتاج تروح لمراكز المساج. خفيف وسهل الاستخدام وتقدر تستمتع بجلسة راحة في البيت أو المكتب أو حتى أثناء السفر.<br>⭐ المميزات<br>✅ <strong>تدليك عميق للرقبة والكتفين</strong> يساعد على تخفيف الشد العضلي والتعب.<br>✅ <strong>خاصية التسخين الحراري</strong> لزيادة الاسترخاء وتحسين الشعور بالراحة أثناء الاستخدام.<br>✅ <strong>أوضاع مساج متعددة</strong> تناسب احتياجاتك المختلفة وتديك تجربة مريحة ومخصصة.<br>✅ <strong>تصميم مريح على شكل U</strong> يثبت حول الرقبة بشكل مثالي ويوزع الضغط بالتساوي.<br>✅ <strong>أزرار تحكم سهلة</strong> لتغيير وضع التشغيل والسرعة بكل سهولة.<br>✅ <strong>خامات ناعمة ومريحة</strong> على البشرة ومناسبة للاستخدام لفترات طويلة.<br>✅ <strong>قابل للحمل والتنقل</strong> تقدر تستخدمه في البيت أو المكتب أو أثناء السفر.<br>✅ <strong>شحن USB عملي</strong> للاستخدام بسهولة في أي مكان.<br>✅ <strong>يساعد على الاسترخاء وتقليل التوتر</strong> بعد يوم شاق أو مجهود بدني.<br>📦 <strong>محتويات العبوة</strong><br>جهاز مساج العنكبوت<br><ul><li><br><br></li></ul>كابل شحن USB.<br><ul><li><br></li></ul>دليل الاستخدام.<br><ul><li><br></li></ul>💖 الخلاصة<br>لو نفسك في وسيلة سريعة ومريحة للتخلص من إجهاد الرقبة والكتفين، فجهاز المساج الذكي ده هيكون اختيار ممتاز. بيجمع بين التدليك العميق والتسخين المريح في تصميم عملي وسهل الاستخدام، علشان تستمتع بإحساس الراحة والاسترخاء في أي وقت وأي مكان. ✨🧘‍♀️💆‍♂️",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "200",
    "name": "جهاز العناية الشامل للأسنان الاوتوماتيكي",
    "slug": "جهاز-العناية-الشامل-للأسنان-الاوتوماتيكي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84-%D9%84%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A7%D9%84%D8%A7%D9%88%D8%AA%D9%88%D9%85%D8%A7%D8%AA%D9%8A%D9%83%D9%8A",
    "category": "11",
    "categoryIds": [
      "10",
      "11"
    ],
    "price": 900,
    "oldPrice": 1100,
    "image": "assets/media/ef01b73d136d.webp",
    "images": [
      "assets/media/ef01b73d136d.webp",
      "assets/media/6c2525bd3840.webp",
      "assets/media/6c06730b46dc.webp",
      "assets/media/b55005e0663c.webp",
      "assets/media/d2bec884c909.webp",
      "assets/media/c76918e1d9be.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🦷 جهاز تنظيف الأسنان الكهربائي Electric Teeth Cleaner ✨ الوصف الشامل للمنتج حافظ على صحة أسنانك ولمعان ابتسامتك مع جهاز تنظيف الأسنان ا...",
    "descriptionText": "🦷 جهاز تنظيف الأسنان الكهربائي\n\nElectric Teeth Cleaner\n\n✨ الوصف الشامل للمنتج\n\nحافظ على صحة أسنانك ولمعان ابتسامتك مع جهاز تنظيف الأسنان الكهربائي المصمم لإزالة الجير والبلاك والترسبات السطحية بطريقة فعالة وسهلة. يعتمد الجهاز على تقنية الاهتزازات عالية التردد التي تساعد على تنظيف الأسنان والوصول إلى المناطق الضيقة التي يصعب تنظيفها بالفرشاة التقليدية، مما يمنحك شعورًا بالنظافة والانتعاش في كل استخدام.\n\nيعد هذا الجهاز خيارًا مثاليًا للأشخاص الذين يهتمون بالعناية اليومية بالفم والأسنان، حيث يجمع بين الأداء القوي والتصميم العملي وسهولة الاستخدام، ليمنحك تجربة تنظيف أقرب إلى العناية الاحترافية من المنزل.\n\n---\n\n📦 محتويات العبوة\n\n✔️ جهاز تنظيف الأسنان الكهربائي الرئيسي\n✔️ عدد 2 رأس مخصص لإزالة الجير والترسبات\n✔️ عدد 3 رأس فرشاة لتنظيف الأسنان اليومي\n✔️ كابل شحن USB\n✔️ دليل الاستخدام\n\n---\n\n🌟 المميزات الرئيسية\n\n⚡ اهتزازات عالية الكفاءة\n\nيعمل الجهاز بسرعة تصل إلى 31000 اهتزازة في الدقيقة للمساعدة على إزالة البلاك والجير والترسبات السطحية بكفاءة أعلى.\n\n🦷 تنظيف عميق للأسنان\n\nيساعد على الوصول إلى المسافات الضيقة وبين الأسنان للحصول على تنظيف أكثر دقة مقارنة بوسائل التنظيف التقليدية.\n\n🎚️ مستويات متعددة للقوة\n\nمزود بعدة مستويات تشغيل مختلفة لتناسب احتياجات المستخدم ودرجة حساسية الأسنان واللثة.\n\n🔋 بطارية قابلة للشحن\n\nبطارية قوية توفر استخدامًا طويلًا بعد الشحن مع إمكانية إعادة الشحن بسهولة عبر USB.\n\n💧 تصميم قابل للغسل\n\nتصميم مقاوم للماء يساعد على سهولة التنظيف والاستخدام اليومي.\n\n✨ تحسين مظهر الأسنان\n\nيساعد في إزالة بعض التصبغات والترسبات السطحية الناتجة عن القهوة والشاي والتدخين.\n\n🤲 تصميم مريح\n\nهيكل خفيف الوزن ومقبض مريح يمنحك تحكمًا أفضل أثناء الاستخدام.\n\n⏱️ إيقاف تلقائي ذكي\n\nمزود بخاصية الإيقاف التلقائي للمساعدة على الاستخدام الآمن وتوفير الطاقة.\n\n---\n\n🎯 الاستخدامات\n\n🔹 إزالة الجير والبلاك المتراكم على الأسنان.\n🔹 تنظيف المناطق الضيقة وبين الأسنان.\n🔹 المساعدة في تحسين مظهر الأسنان وإزالة الترسبات السطحية.\n🔹 العناية اليومية بصحة الفم واللثة.\n🔹 دعم روتين النظافة الشخصية للأسنان.\n🔹 مناسب للاستخدام المنزلي والسفر.\n\n---\n\n💎 لماذا تختار هذا الجهاز؟\n\nلأنه يجمع بين القوة والسهولة والعملية في جهاز واحد، مما يساعدك على الحفاظ على أسنان نظيفة وابتسامة مشرقة دون الحاجة إلى مجهود كبير. تصميمه العصري وملحقاته المتعددة يجعلان منه أداة مثالية للعناية اليومية بالفم والأسنان.\n\n🛒✨ استثمر في صحة أسنانك اليوم واستمتع بابتسامة أكثر إشراقًا وثقة مع جهاز تنظيف الأسنان الكهربائي! 🦷💙",
    "descriptionHtml": "🦷 جهاز تنظيف الأسنان الكهربائي<br><br>Electric Teeth Cleaner<br><br>✨ الوصف الشامل للمنتج<br><br>حافظ على صحة أسنانك ولمعان ابتسامتك مع جهاز تنظيف الأسنان الكهربائي المصمم لإزالة الجير والبلاك والترسبات السطحية بطريقة فعالة وسهلة. يعتمد الجهاز على تقنية الاهتزازات عالية التردد التي تساعد على تنظيف الأسنان والوصول إلى المناطق الضيقة التي يصعب تنظيفها بالفرشاة التقليدية، مما يمنحك شعورًا بالنظافة والانتعاش في كل استخدام.<br><br>يعد هذا الجهاز خيارًا مثاليًا للأشخاص الذين يهتمون بالعناية اليومية بالفم والأسنان، حيث يجمع بين الأداء القوي والتصميم العملي وسهولة الاستخدام، ليمنحك تجربة تنظيف أقرب إلى العناية الاحترافية من المنزل.<br><br>---<br><br>📦 محتويات العبوة<br><br>✔️ جهاز تنظيف الأسنان الكهربائي الرئيسي<br>✔️ عدد 2 رأس مخصص لإزالة الجير والترسبات<br>✔️ عدد 3 رأس فرشاة لتنظيف الأسنان اليومي<br>✔️ كابل شحن USB<br>✔️ دليل الاستخدام<br><br>---<br><br>🌟 المميزات الرئيسية<br><br>⚡ اهتزازات عالية الكفاءة<br><br>يعمل الجهاز بسرعة تصل إلى 31000 اهتزازة في الدقيقة للمساعدة على إزالة البلاك والجير والترسبات السطحية بكفاءة أعلى.<br><br>🦷 تنظيف عميق للأسنان<br><br>يساعد على الوصول إلى المسافات الضيقة وبين الأسنان للحصول على تنظيف أكثر دقة مقارنة بوسائل التنظيف التقليدية.<br><br>🎚️ مستويات متعددة للقوة<br><br>مزود بعدة مستويات تشغيل مختلفة لتناسب احتياجات المستخدم ودرجة حساسية الأسنان واللثة.<br><br>🔋 بطارية قابلة للشحن<br><br>بطارية قوية توفر استخدامًا طويلًا بعد الشحن مع إمكانية إعادة الشحن بسهولة عبر USB.<br><br>💧 تصميم قابل للغسل<br><br>تصميم مقاوم للماء يساعد على سهولة التنظيف والاستخدام اليومي.<br><br>✨ تحسين مظهر الأسنان<br><br>يساعد في إزالة بعض التصبغات والترسبات السطحية الناتجة عن القهوة والشاي والتدخين.<br><br>🤲 تصميم مريح<br><br>هيكل خفيف الوزن ومقبض مريح يمنحك تحكمًا أفضل أثناء الاستخدام.<br><br>⏱️ إيقاف تلقائي ذكي<br><br>مزود بخاصية الإيقاف التلقائي للمساعدة على الاستخدام الآمن وتوفير الطاقة.<br><br>---<br><br>🎯 الاستخدامات<br><br>🔹 إزالة الجير والبلاك المتراكم على الأسنان.<br>🔹 تنظيف المناطق الضيقة وبين الأسنان.<br>🔹 المساعدة في تحسين مظهر الأسنان وإزالة الترسبات السطحية.<br>🔹 العناية اليومية بصحة الفم واللثة.<br>🔹 دعم روتين النظافة الشخصية للأسنان.<br>🔹 مناسب للاستخدام المنزلي والسفر.<br><br>---<br><br>💎 لماذا تختار هذا الجهاز؟<br><br>لأنه يجمع بين القوة والسهولة والعملية في جهاز واحد، مما يساعدك على الحفاظ على أسنان نظيفة وابتسامة مشرقة دون الحاجة إلى مجهود كبير. تصميمه العصري وملحقاته المتعددة يجعلان منه أداة مثالية للعناية اليومية بالفم والأسنان.<br><br>🛒✨ استثمر في صحة أسنانك اليوم واستمتع بابتسامة أكثر إشراقًا وثقة مع جهاز تنظيف الأسنان الكهربائي! 🦷💙",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "192",
    "name": "glowlift pro | جهاز شد الوجة وازالة التجاعيد",
    "slug": "glowlift-pro-جهاز-شد-الوجة-وازالة-التجاعيد",
    "url": "https://sdf.cartiify.store/products/glowlift-pro-%D8%AC%D9%87%D8%A7%D8%B2-%D8%B4%D8%AF-%D8%A7%D9%84%D9%88%D8%AC%D8%A9-%D9%88%D8%A7%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B9%D9%8A%D8%AF",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 950,
    "oldPrice": 1200,
    "image": "assets/media/0698d6c0734e.webp",
    "images": [
      "assets/media/0698d6c0734e.webp",
      "assets/media/bd9ca983bcc5.webp",
      "assets/media/26cff23a2dae.webp",
      "assets/media/39d698493a0b.webp",
      "assets/media/dddf7b253792.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "glowlift pro | جهاز شد الوجة وازالة التجاعيد ⚡ مميزات الجهاز (لماذا يعتبر Skin Lift اختيارك الأفضل؟) تقنية العلاج بالضوء (LED Therapy):...",
    "descriptionText": "glowlift pro | جهاز شد الوجة وازالة التجاعيد \n\n⚡ مميزات الجهاز (لماذا يعتبر Skin Lift اختيارك الأفضل؟)\nتقنية العلاج بالضوء (LED Therapy): يحتوي على إضاءة LED الذكية التي تحفز إنتاج الكولاجين الطبيعي في خلايا البشرة، مما يساعد على شد الجلد وتقليل الخطوط التعبيرية.\nالاهتزاز الصوتي ومساج الوجه (Sonic Vibration): يوفر مساجاً احترافياً لعضلات الوجه، ينشط الدورة الدموية، ويقضي على مظهر التعب والانتفاخات ليمنحكِ مظهراً مشدوداً وحيوياً.\nالتأثير الحراري لفتح المسام: يطلق حرارة لطيفة وذكية تساعد على فتح مسام البشرة بعمق، مما يضمن امتصاصاً كاملاً وبنسبة 100% لجميع السيرومات وكريمات المرطب التي تستخدمينها بدلاً من ضياعها على السطح.\n3 مستويات للتحكم بالسرعة: يتيح لكِ حرية الاختيار والتحكم الكامل في قوة الاهتزاز والشد بما يتناسب تماماً مع حساسية بشرتكِ.\nوضعين مختلفين للتشغيل (2 Modes): صُمم بنظامين ذكيين يسهل التنقل بينهما بضغطة زر واحدة لتخصيص جلستكِ اليومية (مساج لطيف أو شد عميق).\nتصميم عصري ومريح: خفيف الوزن، بطلاء متدرج فاخر، وسهل الاستخدام والتحكم بفضل زري التشغيل المحددين.\nمناسب لجميع أنواع البشرة: يعمل بأمان وفاعلية تامة مع البشرة الجافة، المختلطة، والدهنية.\n📦 محتويات العلبة:\nعند طلب المنتج، ستحصلين على علبة أنيقة ومجهزة بالكامل تحتوي على:\nجهاز Skin Lift التجميلي (باللون المتدرج المميز ورأس التدليك المعدني وحلقة الـ LED).\nكابل شحن سريع من نوع Type-C (لشحن واستخدام مريح في أي وقت وأي مكان دون الحاجة لبطاريات تقليدية).\nقاعدة تثبيت وحماية بلاستيكية داخلية للحفاظ على سلامة الجهاز من الصدمات.\nكتيب التعليمات والإرشادات لشرح كيفية التشغيل والتنقل بين الأنظمة المختلفة.\n💡 نصيحة سريعة للحصول على أفضل نتيجة:\nللحصول على أقصى استفادة، اغسلي وجهكِ جيداً وضعي السيروم المفضل لديكِ (يفضل استخدام سيروم خفيف يعتمد على الماء لو كانت بشرتكِ دهنية)، ثم مرري الجهاز بلطف بحركات دائرية من الأسفل إلى الأعلى (عكس اتجاه الجاذبية) لشد الوجه بفاعلية.",
    "descriptionHtml": "<strong> glowlift pro | جهاز شد الوجة وازالة التجاعيد </strong><br><br><strong>⚡ مميزات الجهاز (لماذا يعتبر Skin Lift اختيارك الأفضل؟)</strong><br><strong>تقنية العلاج بالضوء (LED Therapy): يحتوي على إضاءة LED الذكية التي تحفز إنتاج الكولاجين الطبيعي في خلايا البشرة، مما يساعد على شد الجلد وتقليل الخطوط التعبيرية.</strong><br><strong>الاهتزاز الصوتي ومساج الوجه (Sonic Vibration): يوفر مساجاً احترافياً لعضلات الوجه، ينشط الدورة الدموية، ويقضي على مظهر التعب والانتفاخات ليمنحكِ مظهراً مشدوداً وحيوياً.</strong><br><strong>التأثير الحراري لفتح المسام: يطلق حرارة لطيفة وذكية تساعد على فتح مسام البشرة بعمق، مما يضمن امتصاصاً كاملاً وبنسبة 100% لجميع السيرومات وكريمات المرطب التي تستخدمينها بدلاً من ضياعها على السطح.</strong><br><strong>3 مستويات للتحكم بالسرعة: يتيح لكِ حرية الاختيار والتحكم الكامل في قوة الاهتزاز والشد بما يتناسب تماماً مع حساسية بشرتكِ.</strong><br><strong>وضعين مختلفين للتشغيل (2 Modes): صُمم بنظامين ذكيين يسهل التنقل بينهما بضغطة زر واحدة لتخصيص جلستكِ اليومية (مساج لطيف أو شد عميق).</strong><br><strong>تصميم عصري ومريح: خفيف الوزن، بطلاء متدرج فاخر، وسهل الاستخدام والتحكم بفضل زري التشغيل المحددين.</strong><br><strong>مناسب لجميع أنواع البشرة: يعمل بأمان وفاعلية تامة مع البشرة الجافة، المختلطة، والدهنية.</strong><br><strong>📦 محتويات العلبة:</strong><br><strong>عند طلب المنتج، ستحصلين على علبة أنيقة ومجهزة بالكامل تحتوي على:</strong><br><strong>جهاز Skin Lift التجميلي (باللون المتدرج المميز ورأس التدليك المعدني وحلقة الـ LED).</strong><br><strong>كابل شحن سريع من نوع Type-C (لشحن واستخدام مريح في أي وقت وأي مكان دون الحاجة لبطاريات تقليدية).</strong><br><strong>قاعدة تثبيت وحماية بلاستيكية داخلية للحفاظ على سلامة الجهاز من الصدمات.</strong><br><strong>كتيب التعليمات والإرشادات لشرح كيفية التشغيل والتنقل بين الأنظمة المختلفة.</strong><br><strong>💡 نصيحة سريعة للحصول على أفضل نتيجة:</strong><br><strong>للحصول على أقصى استفادة، اغسلي وجهكِ جيداً وضعي السيروم المفضل لديكِ (يفضل استخدام سيروم خفيف يعتمد على الماء لو كانت بشرتكِ دهنية)، ثم مرري الجهاز بلطف بحركات دائرية من الأسفل إلى الأعلى (عكس اتجاه الجاذبية) لشد الوجه بفاعلية.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "170",
    "name": "جهاز مساج وتدفئة الركبة",
    "slug": "جهاز-مساج-وتدفئة-الركبة",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D9%88%D8%AA%D8%AF%D9%81%D8%A6%D8%A9-%D8%A7%D9%84%D8%B1%D9%83%D8%A8%D8%A9",
    "category": "11",
    "categoryIds": [
      "10",
      "11"
    ],
    "price": 1500,
    "oldPrice": 1900,
    "image": "assets/media/64fd3de835f2.webp",
    "images": [
      "assets/media/64fd3de835f2.webp",
      "assets/media/f74b2d45d4e9.webp",
      "assets/media/171513ca1c9f.webp",
      "assets/media/12c5783b5958.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🦵 جهاز مساج وتدفئة الركبة راحة ودفء ومساج للركبة في جهاز واحد لو بتعاني من الإحساس بالإجهاد بعد يوم طويل أو بتحتاج جلسة راحة للركبة، جه...",
    "descriptionText": "🦵 جهاز مساج وتدفئة الركبة\n\nراحة ودفء ومساج للركبة في جهاز واحد\nلو بتعاني من الإحساس بالإجهاد بعد يوم طويل أو بتحتاج جلسة راحة للركبة، جهاز مساج وتدفئة الركبة بيوفر لك تجربة مريحة في البيت بسهولة.\n\nالجهاز مصمم بشكل يلتف حول الركبة ويجمع بين المساج بالاهتزاز والتدفئة، مع إمكانية التحكم في مستويات التشغيل ودرجة الحرارة حسب احتياجك.\n\n🔥 أهم مميزات الجهاز:\n💆 مساج بالاهتزاز مع 4 مستويات مختلفة:\n\n1 – 2 – 3 – 4\n\n🌡️ تدفئة قابلة للتحكم على 4 درجات:\n\n45° – 50° – 55° – 60°\n\n🔴 إضاءة حمراء داخلية مدمجة في منطقة التلامس.\n\n☀️ يحتوي على وظائف Infrared وLaser يمكن التحكم فيها من لوحة الجهاز.\n\n🎛️ لوحة تحكم مدمجة في الجهاز لسهولة تغيير الإعدادات.\n\n🔋 قابل لإعادة الشحن ويعمل بشكل لاسلكي أثناء الاستخدام.\n\n🔌 يتم الشحن من خلال منفذ USB-C.\n\n🦵 تصميم يلتف حول الركبة مع أحزمة تثبيت لضمان ثبات الجهاز أثناء الاستخدام.\n\n🧸 من الداخل مزود بوسادات مبطنة تساعد على جعل الجهاز أكثر راحة أثناء ارتدائه.\n\n✨ تصميم عصري وخفيف وسهل الاستخدام في المنزل.\n\n🏠 مناسب للاستخدام أثناء الجلوس والاسترخاء أو بعد يوم من المجهود.\n\n🎛️ التحكم في الجهاز\nمن خلال لوحة التحكم الموجودة أعلى الجهاز تقدر تتحكم في:\n\nHeating:\n45° / 50° / 55° / 60°\nVibration:\n4 مستويات من 1 إلى 4\nInfrared:\nتشغيل وإيقاف وظيفة الأشعة تحت الحمراء.\nLaser:\nتشغيل وإيقاف وظيفة الليزر.\nكما يحتوي على زر تشغيل/إيقاف وأزرار منفصلة للتحكم في وظائف الجهاز.\n\n🧩 تصميم الجهاز من الداخل\nالجزء الداخلي مصمم ليكون ملاصقًا لمنطقة الركبة، ويحتوي على:\n\n🔴 مجموعة من وحدات الإضاءة الحمراء.\n\n🖤 وسادات مبطنة لتوفير تلامس مريح.\n\n🦵 منطقة تثبيت للركبة.\n\n🔒 أحزمة قابلة للتثبيت حول الركبة.\n\n📦 محتويات العلبة:\n1️⃣ جهاز مساج وتدفئة الركبة.\n\n🔌 كابل شحن USB.\n\n📖 كتيب التعليمات.\n\n🦵 أحزمة التثبيت المدمجة بالجهاز.\n\n⭐ ليه هتحبه؟\nلأنه بيجمع لك المساج + التدفئة + التحكم في شدة الاهتزاز في جهاز واحد، وتصميمه اللاسلكي يخليك تستخدمه بسهولة وأنت في البيت من غير الحاجة للجلوس بجوار مصدر كهرباء",
    "descriptionHtml": "<strong>🦵 جهاز مساج وتدفئة الركبة</strong><br><br><strong>راحة ودفء ومساج للركبة في جهاز واحد</strong><br><strong>لو بتعاني من الإحساس بالإجهاد بعد يوم طويل أو بتحتاج جلسة راحة للركبة، جهاز مساج وتدفئة الركبة بيوفر لك تجربة مريحة في البيت بسهولة.</strong><br><br><strong>الجهاز مصمم بشكل يلتف حول الركبة ويجمع بين المساج بالاهتزاز والتدفئة، مع إمكانية التحكم في مستويات التشغيل ودرجة الحرارة حسب احتياجك.</strong><br><br><strong>🔥 أهم مميزات الجهاز:</strong><br><strong>💆 مساج بالاهتزاز مع 4 مستويات مختلفة:</strong><br><ul><li><br></li></ul><strong>1 – 2 – 3 – 4</strong><br><ul><li><br></li></ul><strong>🌡️ تدفئة قابلة للتحكم على 4 درجات:</strong><br><ul><li><br></li></ul><strong>45° – 50° – 55° – 60°</strong><br><ul><li><br></li></ul><strong>🔴 إضاءة حمراء داخلية مدمجة في منطقة التلامس.</strong><br><ul><li><br></li></ul><strong>☀️ يحتوي على وظائف Infrared وLaser يمكن التحكم فيها من لوحة الجهاز.</strong><br><ul><li><br></li></ul><strong>🎛️ لوحة تحكم مدمجة في الجهاز لسهولة تغيير الإعدادات.</strong><br><ul><li><br></li></ul><strong>🔋 قابل لإعادة الشحن ويعمل بشكل لاسلكي أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>🔌 يتم الشحن من خلال منفذ USB-C.</strong><br><ul><li><br></li></ul><strong>🦵 تصميم يلتف حول الركبة مع أحزمة تثبيت لضمان ثبات الجهاز أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>🧸 من الداخل مزود بوسادات مبطنة تساعد على جعل الجهاز أكثر راحة أثناء ارتدائه.</strong><br><ul><li><br></li></ul><strong>✨ تصميم عصري وخفيف وسهل الاستخدام في المنزل.</strong><br><ul><li><br></li></ul><strong>🏠 مناسب للاستخدام أثناء الجلوس والاسترخاء أو بعد يوم من المجهود.</strong><br><ul><li><br></li></ul><strong>🎛️ التحكم في الجهاز</strong><br><strong>من خلال لوحة التحكم الموجودة أعلى الجهاز تقدر تتحكم في:</strong><br><br><strong>Heating:</strong><br><strong>45° / 50° / 55° / 60°</strong><br><strong>Vibration:</strong><br><strong>4 مستويات من 1 إلى 4</strong><br><strong>Infrared:</strong><br><strong>تشغيل وإيقاف وظيفة الأشعة تحت الحمراء.</strong><br><strong>Laser:</strong><br><strong>تشغيل وإيقاف وظيفة الليزر.</strong><br><strong>كما يحتوي على زر تشغيل/إيقاف وأزرار منفصلة للتحكم في وظائف الجهاز.</strong><br><br><strong>🧩 تصميم الجهاز من الداخل</strong><br><strong>الجزء الداخلي مصمم ليكون ملاصقًا لمنطقة الركبة، ويحتوي على:</strong><br><br><strong>🔴 مجموعة من وحدات الإضاءة الحمراء.</strong><br><ul><li><br></li></ul><strong>🖤 وسادات مبطنة لتوفير تلامس مريح.</strong><br><ul><li><br></li></ul><strong>🦵 منطقة تثبيت للركبة.</strong><br><ul><li><br></li></ul><strong>🔒 أحزمة قابلة للتثبيت حول الركبة.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العلبة:</strong><br><strong>1️⃣ جهاز مساج وتدفئة الركبة.</strong><br><ul><li><br></li></ul><strong>🔌 كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>📖 كتيب التعليمات.</strong><br><ul><li><br></li></ul><strong>🦵 أحزمة التثبيت المدمجة بالجهاز.</strong><br><ul><li><br></li></ul><strong>⭐ ليه هتحبه؟</strong><br><strong>لأنه بيجمع لك المساج + التدفئة + التحكم في شدة الاهتزاز في جهاز واحد، وتصميمه اللاسلكي يخليك تستخدمه بسهولة وأنت في البيت من غير الحاجة للجلوس بجوار مصدر كهرباء</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "133",
    "name": "جهاز مساج وتدليك العين",
    "slug": "جهاز-مساج-وتدليك-العين",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D9%88%D8%AA%D8%AF%D9%84%D9%8A%D9%83-%D8%A7%D9%84%D8%B9%D9%8A%D9%86",
    "category": "11",
    "categoryIds": [
      "10",
      "11"
    ],
    "price": 950,
    "oldPrice": 1200,
    "image": "assets/media/33e10fecce31.webp",
    "images": [
      "assets/media/33e10fecce31.webp",
      "assets/media/ded3798b1ea5.webp",
      "assets/media/78a8e933d72f.webp",
      "assets/media/6c135fc01bfb.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز مساج وتدليك العين راحة للعين بعد يوم طويل من الشغل، الموبايل والشاشات. جهاز مساج العين مصمم ليحيط بمنطقة العين ويقدم تدليكًا لطيفً...",
    "descriptionText": "جهاز مساج وتدليك العين\n\nراحة للعين بعد يوم طويل من الشغل، الموبايل والشاشات. جهاز مساج العين مصمم ليحيط بمنطقة العين ويقدم تدليكًا لطيفًا من خلال نقاط التدليك الموزعة من الداخل، للمساعدة على الاسترخاء وتقليل الإحساس بالإجهاد حول العين.\n\nتصميمه على شكل نظارة مع حزام قابل للتعديل يساعد على تثبيته بشكل مريح أثناء الاستخدام، كما أنه قابل لإعادة الشحن، فتقدر تستخدمه بسهولة في البيت أو أثناء الراحة.\n\nأهم المميزات:\n\nتدليك لمنطقة محيط العين بنقاط متعددة.\n\nيساعد على الاسترخاء بعد فترات العمل أو استخدام الشاشات.\n\nتصميم يغطي منطقة العين بشكل مريح.\n\nحزام خلفي قابل للتعديل ليناسب مقاسات مختلفة.\n\nزر تشغيل بسيط وسهل الاستخدام.\n\nقابل لإعادة الشحن عن طريق USB.\n\nتصميم خفيف وعملي للاستخدام اليومي.\n\nمناسب للراحة في المنزل أو المكتب.\n\nمحتويات المنتج\nجهاز مساج وتدليك العين.\n\nحزام تثبيت قابل للتعديل.\n\nكابل شحن USB.\n\nدليل الاستخدام.\n\nالعبوة الأصلية.\n\nاختيار عملي لأي شخص بيقضي وقت طويل قدام الكمبيوتر أو الموبايل وعايز وقت هدوء واسترخاء لمنطقة العين.",
    "descriptionHtml": "<strong>جهاز مساج وتدليك العين</strong><br><br><strong>راحة للعين بعد يوم طويل من الشغل، الموبايل والشاشات. جهاز مساج العين مصمم ليحيط بمنطقة العين ويقدم تدليكًا لطيفًا من خلال نقاط التدليك الموزعة من الداخل، للمساعدة على الاسترخاء وتقليل الإحساس بالإجهاد حول العين.</strong><br><br><strong>تصميمه على شكل نظارة مع حزام قابل للتعديل يساعد على تثبيته بشكل مريح أثناء الاستخدام، كما أنه قابل لإعادة الشحن، فتقدر تستخدمه بسهولة في البيت أو أثناء الراحة.</strong><br><br><strong>أهم المميزات:</strong><br><br><strong>تدليك لمنطقة محيط العين بنقاط متعددة.</strong><br><ul><li><br></li></ul><strong>يساعد على الاسترخاء بعد فترات العمل أو استخدام الشاشات.</strong><br><ul><li><br></li></ul><strong>تصميم يغطي منطقة العين بشكل مريح.</strong><br><ul><li><br></li></ul><strong>حزام خلفي قابل للتعديل ليناسب مقاسات مختلفة.</strong><br><ul><li><br></li></ul><strong>زر تشغيل بسيط وسهل الاستخدام.</strong><br><ul><li><br></li></ul><strong>قابل لإعادة الشحن عن طريق USB.</strong><br><ul><li><br></li></ul><strong>تصميم خفيف وعملي للاستخدام اليومي.</strong><br><ul><li><br></li></ul><strong>مناسب للراحة في المنزل أو المكتب.</strong><br><ul><li><br></li></ul><strong>محتويات المنتج</strong><br><strong>جهاز مساج وتدليك العين.</strong><br><ul><li><br></li></ul><strong>حزام تثبيت قابل للتعديل.</strong><br><ul><li><br></li></ul><strong>كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>العبوة الأصلية.</strong><br><ul><li><br></li></ul><strong>اختيار عملي لأي شخص بيقضي وقت طويل قدام الكمبيوتر أو الموبايل وعايز وقت هدوء واسترخاء لمنطقة العين.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "131",
    "name": "مصفف الشعر بالهواء الساخن 5 في 1",
    "slug": "مصفف-الشعر-بالهواء-الساخن-5-في-1",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B5%D9%81%D9%81-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A8%D8%A7%D9%84%D9%87%D9%88%D8%A7%D8%A1-%D8%A7%D9%84%D8%B3%D8%A7%D8%AE%D9%86-5-%D9%81%D9%8A-1",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 1050,
    "oldPrice": 1500,
    "image": "assets/media/e2bd9c0e7c30.webp",
    "images": [
      "assets/media/e2bd9c0e7c30.webp",
      "assets/media/caa4f420a204.webp",
      "assets/media/7008d8513b99.webp",
      "assets/media/3f70a351ac1f.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مصفف الشعر بالهواء الساخن 5 في 1 ودّعي زحمة أجهزة تصفيف الشعر، وخلي كل اللي تحتاجيه في جهاز واحد متعدد الاستخدامات. مصفف الشعر بالهواء...",
    "descriptionText": "مصفف الشعر بالهواء الساخن 5 في 1\n\nودّعي زحمة أجهزة تصفيف الشعر، وخلي كل اللي تحتاجيه في جهاز واحد متعدد الاستخدامات. مصفف الشعر بالهواء الساخن 5 في 1 يجمع بين التجفيف والتصفيف والفرد وعمل التموجات وإضافة الحجم، مع رؤوس مختلفة تقدري تبدّلي بينها حسب الستايل اللي عايزاه.\n\nيعمل بقوة 1000 وات مع تدفق هواء ساخن يساعد على تجفيف الشعر وتصفيفه في نفس الوقت، ويوفر عليكِ وقت ومجهود الروتين اليومي.\n\nأهم المميزات:\n\n5 وظائف في جهاز واحد.\n\nقوة تصل إلى 1000 وات.\n\nمناسب للتجفيف والتصفيف والفرد والتموجات.\n\nرؤوس قابلة للتبديل لعمل أكثر من ستايل.\n\nسلك دوّار لسهولة الحركة أثناء الاستخدام.\n\nمناسب للاستخدام اليومي في المنزل.\n\nمحتويات المنتج:\n\nالجهاز الرئيسي + 5 رؤوس وملحقات للتصفيف + دليل الاستخدام.\n\nاختاري الرأس المناسب، ثبتيه في الجهاز وابدئي تصفيف شعرك بالطريقة اللي تناسبك — من التجفيف لحد اللمسة النهائية.",
    "descriptionHtml": "<strong>مصفف الشعر بالهواء الساخن 5 في 1</strong><br><br><strong>ودّعي زحمة أجهزة تصفيف الشعر، وخلي كل اللي تحتاجيه في جهاز واحد متعدد الاستخدامات. مصفف الشعر بالهواء الساخن 5 في 1 يجمع بين التجفيف والتصفيف والفرد وعمل التموجات وإضافة الحجم، مع رؤوس مختلفة تقدري تبدّلي بينها حسب الستايل اللي عايزاه.</strong><br><br><strong>يعمل بقوة 1000 وات مع تدفق هواء ساخن يساعد على تجفيف الشعر وتصفيفه في نفس الوقت، ويوفر عليكِ وقت ومجهود الروتين اليومي.</strong><br><br><strong>أهم المميزات:</strong><br><br><strong>5 وظائف في جهاز واحد.</strong><br><ul><li><br></li></ul><strong>قوة تصل إلى 1000 وات.</strong><br><ul><li><br></li></ul><strong>مناسب للتجفيف والتصفيف والفرد والتموجات.</strong><br><ul><li><br></li></ul><strong>رؤوس قابلة للتبديل لعمل أكثر من ستايل.</strong><br><ul><li><br></li></ul><strong>سلك دوّار لسهولة الحركة أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>مناسب للاستخدام اليومي في المنزل.</strong><br><ul><li><br></li></ul><strong>محتويات المنتج:</strong><br><br><strong>الجهاز الرئيسي + 5 رؤوس وملحقات للتصفيف + دليل الاستخدام.</strong><br><br><strong>اختاري الرأس المناسب، ثبتيه في الجهاز وابدئي تصفيف شعرك بالطريقة اللي تناسبك — من التجفيف لحد اللمسة النهائية.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "128",
    "name": "لوحة القرآن الكريم المغناطيسية",
    "slug": "لوحة-القرآن-الكريم-المغناطيسية",
    "url": "https://sdf.cartiify.store/products/%D9%84%D9%88%D8%AD%D8%A9-%D8%A7%D9%84%D9%82%D8%B1%D8%A2%D9%86-%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D9%85-%D8%A7%D9%84%D9%85%D8%BA%D9%86%D8%A7%D8%B7%D9%8A%D8%B3%D9%8A%D8%A9",
    "category": "10",
    "categoryIds": [
      "10"
    ],
    "price": 799,
    "oldPrice": null,
    "image": "assets/media/68586fa2f53a.webp",
    "images": [
      "assets/media/68586fa2f53a.webp",
      "assets/media/7ea857ba8743.webp",
      "assets/media/2aed19710b4b.webp",
      "assets/media/6b1a052107cb.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🕋 لوحة القرآن الكريم الصوتية خلي صوت القرآن الكريم يملأ بيتك بالسكينة والطمأنينة، واستمتع بالتلاوات القرآنية في أي وقت. لوحة القرآن الك...",
    "descriptionText": "🕋 لوحة القرآن الكريم الصوتية\n\nخلي صوت القرآن الكريم يملأ بيتك بالسكينة والطمأنينة، واستمتع بالتلاوات القرآنية في أي وقت.\nلوحة القرآن الكريم الصوتية بتجمع بين التصميم الإسلامي الأنيق وسهولة الاستخدام، علشان تقدر تسمع سور القرآن الكريم بضغطة زر، من غير ما تحتاج تستخدم موبايلك.\nبتصميمها المميز المستوحى من الكعبة المشرفة وحجمها الصغير، تقدر تحطها على المكتب أو أي سطح مستوٍ مناسب وتستمتع بسماع القرآن أثناء يومك.\n⭐ أهم المميزات\n🕋 تصميم إسلامي أنيق: بصورة مميزة للكعبة المشرفة تضيف لمسة جمالية وروحانية للمكان.\n\n🎧 تلاوات قرآنية متنوعة: تحتوي على 10 سور قرآنية، منها الفاتحة والرحمن ويس والملك والواقعة.\n\n🎛️ سهولة التشغيل: زر واحد للتحكم في تشغيل التلاوات والتنقل بين السور وإعادة تشغيل السورة.\n\n🔋 قابلة لإعادة الشحن: مزودة بمنفذ شحن USB-C لسهولة شحن الجهاز.\n\n🔊 سماعة صوت مدمجة: للاستماع إلى التلاوات القرآنية مباشرة من الجهاز.\n\n✨ تصميم صغير وعملي: حجم مدمج وسهل الحمل، ومزودة بمسند خلفي لوضعها على الأسطح المناسبة.\n\n🎁 هدية مميزة: اختيار جميل للأهل والأحباب، ومناسبة لرمضان والمناسبات الدينية.\n\n📦 محتويات المنتج\nلوحة القرآن الكريم الصوتية.\n\nسماعة مدمجة.\n\nزر للتحكم في التشغيل.\n\nمسند خلفي لتثبيت اللوحة على سطح مستوٍ.\n\n💚 ليه تختار لوحة القرآن الكريم الصوتية؟\nلأنها مش مجرد قطعة ديكور، دي وسيلة بسيطة وعملية تساعدك تخلي سماع القرآن الكريم جزء من يومك، سواء في البيت أو المكتب، من غير ما تحتاج تفتح موبايلك كل مرة.\n🛒 اطلب لوحة القرآن الكريم الصوتية دلوقتي، وخلي صوت القرآن الكريم يملأ بيتك بالراحة والسكينة",
    "descriptionHtml": "<strong>🕋 لوحة القرآن الكريم الصوتية</strong><br><br><strong>خلي صوت القرآن الكريم يملأ بيتك بالسكينة والطمأنينة، واستمتع بالتلاوات القرآنية في أي وقت.</strong><br><strong>لوحة القرآن الكريم الصوتية بتجمع بين التصميم الإسلامي الأنيق وسهولة الاستخدام، علشان تقدر تسمع سور القرآن الكريم بضغطة زر، من غير ما تحتاج تستخدم موبايلك.</strong><br><strong>بتصميمها المميز المستوحى من الكعبة المشرفة وحجمها الصغير، تقدر تحطها على المكتب أو أي سطح مستوٍ مناسب وتستمتع بسماع القرآن أثناء يومك.</strong><br><strong>⭐ أهم المميزات</strong><br><strong>🕋 تصميم إسلامي أنيق: بصورة مميزة للكعبة المشرفة تضيف لمسة جمالية وروحانية للمكان.</strong><br><ul><li><br></li></ul><strong>🎧 تلاوات قرآنية متنوعة: تحتوي على 10 سور قرآنية، منها الفاتحة والرحمن ويس والملك والواقعة.</strong><br><ul><li><br></li></ul><strong>🎛️ سهولة التشغيل: زر واحد للتحكم في تشغيل التلاوات والتنقل بين السور وإعادة تشغيل السورة.</strong><br><ul><li><br></li></ul><strong>🔋 قابلة لإعادة الشحن: مزودة بمنفذ شحن USB-C لسهولة شحن الجهاز.</strong><br><ul><li><br></li></ul><strong>🔊 سماعة صوت مدمجة: للاستماع إلى التلاوات القرآنية مباشرة من الجهاز.</strong><br><ul><li><br></li></ul><strong>✨ تصميم صغير وعملي: حجم مدمج وسهل الحمل، ومزودة بمسند خلفي لوضعها على الأسطح المناسبة.</strong><br><ul><li><br></li></ul><strong>🎁 هدية مميزة: اختيار جميل للأهل والأحباب، ومناسبة لرمضان والمناسبات الدينية.</strong><br><ul><li><br></li></ul><strong>📦 محتويات المنتج</strong><br><strong>لوحة القرآن الكريم الصوتية.</strong><br><ul><li><br></li></ul><strong>سماعة مدمجة.</strong><br><ul><li><br></li></ul><strong>زر للتحكم في التشغيل.</strong><br><ul><li><br></li></ul><strong>مسند خلفي لتثبيت اللوحة على سطح مستوٍ.</strong><br><ul><li><br></li></ul><strong>💚 ليه تختار لوحة القرآن الكريم الصوتية؟</strong><br><strong>لأنها مش مجرد قطعة ديكور، دي وسيلة بسيطة وعملية تساعدك تخلي سماع القرآن الكريم جزء من يومك، سواء في البيت أو المكتب، من غير ما تحتاج تفتح موبايلك كل مرة.</strong><br><strong>🛒 اطلب لوحة القرآن الكريم الصوتية دلوقتي، وخلي صوت القرآن الكريم يملأ بيتك بالراحة والسكينة</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "لوحه القران بتقعد قد ايه مشحونه لو شغاله متواصل؟",
        "aHtml": "حوالي من 4 إلى 6 ساعات تشغيل متواصل"
      }
    ],
    "bump": null,
    "relatedIds": [
      "107",
      "109",
      "113",
      "133"
    ]
  },
  {
    "id": "122",
    "name": "جهاز شفط الرؤوس السوداء وتنظيف البشرة بالماء",
    "slug": "جهاز-شفط-الرؤوس-السوداء-وتنظيف-البشرة-بالماء",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%B4%D9%81%D8%B7-%D8%A7%D9%84%D8%B1%D8%A4%D9%88%D8%B3-%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D8%A1-%D9%88%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%D8%A9-%D8%A8%D8%A7%D9%84%D9%85%D8%A7%D8%A1",
    "category": "2",
    "categoryIds": [
      "2",
      "11"
    ],
    "price": 600,
    "oldPrice": 750,
    "image": "assets/media/f81aa4e92ea5.webp",
    "images": [
      "assets/media/f81aa4e92ea5.webp",
      "assets/media/038d24e45ef1.webp",
      "assets/media/9d59768475b4.webp",
      "assets/media/aaf05398399c.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🫧 جهاز إزالة الرؤوس السوداء Small Bubble – نظافة ونعومة لبشرتك في دقائق! ✨ لو بتعاني من الرؤوس السوداء، الدهون الزيادة، أو حتى مسام واس...",
    "descriptionText": "🫧 جهاز إزالة الرؤوس السوداء Small Bubble – نظافة ونعومة لبشرتك في دقائق! ✨ لو بتعاني من الرؤوس السوداء، الدهون الزيادة، أو حتى مسام واسعة، جهاز Small Bubble Blackhead Tester هو الحل السهل والعملي لبشرة أنضف وأنعم من غير ما تحتاجي تروحي صالون تجميل! الجهاز بيستخدم تقنية الشفط القوي مع فقاعات المياه لتنضيف المسام من العمق، ويشيل الأوساخ والدهون والرؤوس السوداء بكل سهولة من غير ما يهيّج بشرتك. كمان بيساعد في تنشيط الدورة الدموية وشد الجلد علشان تحصلي على بشرة نضرة ومشرقة. 💧 مميزاته: ✔ شفط قوي بـ3 مستويات تناسب كل أنواع البشرة ✔ خزان مياه بفقاعات للتنظيف العميق والترطيب في نفس الوقت ✔ سهل الاستخدام والتشغيل بزر واحد ✔ شحن USB وتشغيل لاسلكي ✔ تصميم عملي وخفيف تقدري تاخديه معاكي في أي مكان خلي بشرتك دايمًا نظيفة ومنتعشة من غير تعب أو تكاليف عاليه 💙 دلوقتي تقدري تعملي جلسة تنظيف في البيت وانتي مرتاحة!",
    "descriptionHtml": "🫧 جهاز إزالة الرؤوس السوداء Small Bubble – نظافة ونعومة لبشرتك في دقائق! ✨ لو بتعاني من الرؤوس السوداء، الدهون الزيادة، أو حتى مسام واسعة، جهاز Small Bubble Blackhead Tester هو الحل السهل والعملي لبشرة أنضف وأنعم من غير ما تحتاجي تروحي صالون تجميل! الجهاز بيستخدم تقنية الشفط القوي مع فقاعات المياه لتنضيف المسام من العمق، ويشيل الأوساخ والدهون والرؤوس السوداء بكل سهولة من غير ما يهيّج بشرتك. كمان بيساعد في تنشيط الدورة الدموية وشد الجلد علشان تحصلي على بشرة نضرة ومشرقة. 💧 مميزاته: ✔ شفط قوي بـ3 مستويات تناسب كل أنواع البشرة ✔ خزان مياه بفقاعات للتنظيف العميق والترطيب في نفس الوقت ✔ سهل الاستخدام والتشغيل بزر واحد ✔ شحن USB وتشغيل لاسلكي ✔ تصميم عملي وخفيف تقدري تاخديه معاكي في أي مكان خلي بشرتك دايمًا نظيفة ومنتعشة من غير تعب أو تكاليف عاليه 💙 دلوقتي تقدري تعملي جلسة تنظيف في البيت وانتي مرتاحة!",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "113",
    "name": "ساعة ومنبه خشبي لعرض الوقت والتاريخ ودرجة الحرارة بإضاءة led",
    "slug": "ساعة-ومنبه-خشبي-لعرض-الوقت-والتاريخ-ودرجة-الحرارة-بإضاءة-led",
    "url": "https://sdf.cartiify.store/products/%D8%B3%D8%A7%D8%B9%D8%A9-%D9%88%D9%85%D9%86%D8%A8%D9%87-%D8%AE%D8%B4%D8%A8%D9%8A-%D9%84%D8%B9%D8%B1%D8%B6-%D8%A7%D9%84%D9%88%D9%82%D8%AA-%D9%88%D8%A7%D9%84%D8%AA%D8%A7%D8%B1%D9%8A%D8%AE-%D9%88%D8%AF%D8%B1%D8%AC%D8%A9-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D8%A9-%D8%A8%D8%A5%D8%B6%D8%A7%D8%A1%D8%A9-led",
    "category": "10",
    "categoryIds": [
      "10"
    ],
    "price": 750,
    "oldPrice": 1000,
    "image": "assets/media/87a63551ab9e.webp",
    "images": [
      "assets/media/87a63551ab9e.webp",
      "assets/media/1efcad6be5b5.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ساعة ومنبه خشبي لعرض الوقت والتاريخ ودرجة الحرارة بإضاءة LED أناقة الخشب مع وظائف عملية تخليك دايمًا منظم وقتك! ساعة خشبية بتصميم عصري...",
    "descriptionText": "ساعة ومنبه خشبي لعرض الوقت والتاريخ ودرجة الحرارة بإضاءة LED\n\nأناقة الخشب مع وظائف عملية تخليك دايمًا منظم وقتك!\n\nساعة خشبية بتصميم عصري وأنيق، بتجمع بين عرض الوقت والتاريخ ودرجة حرارة الغرفة والمنبه في جهاز واحد، مع شاشة LED واضحة وإضاءة قابلة للتعديل، علشان تكون إضافة عملية وديكورية مميزة لأي مكتب أو غرفة نوم.\n\nالمميزات:\nعرض الوقت: شاشة LED واضحة مع إمكانية اختيار نظام 12 أو 24 ساعة.\n\nعرض التاريخ: لمعرفة اليوم والتاريخ بسهولة.\n\nقياس درجة الحرارة: عرض درجة حرارة الغرفة بالدرجة المئوية.\n\n3 منبهات: إمكانية ضبط 3 مواعيد تنبيه مختلفة.\n\nالتحكم بالصوت: إمكانية تفعيل الشاشة عن طريق الصوت أو التصفيق عند تشغيل وضع التحكم الصوتي.\n\nوضعان للعرض: عرض الوقت فقط أو التبديل التلقائي بين الوقت والتاريخ والحرارة.\n\nإضاءة مريحة: ضبط السطوع مع خفض الإضاءة تلقائيًا خلال ساعات الليل.\n\nتصميم خشبي أنيق: مناسب لديكور غرف النوم والمكاتب.\n\nتشغيل USB: تعمل من خلال كابل USB، مع إمكانية استخدام بطاريات AAA حسب طريقة التشغيل.\n\nالاستخدامات:\nمعرفة الوقت والتاريخ ودرجة حرارة الغرفة.\n\nضبط مواعيد الاستيقاظ والتنبيهات اليومية.\n\nمناسبة للمكاتب وغرف النوم.\n\nإضافة ديكورية أنيقة للمكتب أو الكومودينو.\n\nهدية عملية ومميزة لمختلف المناسبات.\n\nمحتويات العبوة:\n1 × ساعة ومنبه خشبي بإضاءة LED.\n\n1 × كابل توصيل USB.\n\n1 × دليل الاستخدام.\n\nخلي الوقت قدامك دايمًا، واستمتع بتصميم خشبي شيك يجمع الأناقة والعملية في قطعة واحدة!",
    "descriptionHtml": "<strong>ساعة ومنبه خشبي لعرض الوقت والتاريخ ودرجة الحرارة بإضاءة LED</strong><br><br><strong>أناقة الخشب مع وظائف عملية تخليك دايمًا منظم وقتك!</strong><br><br><strong>ساعة خشبية بتصميم عصري وأنيق، بتجمع بين عرض الوقت والتاريخ ودرجة حرارة الغرفة والمنبه في جهاز واحد، مع شاشة LED واضحة وإضاءة قابلة للتعديل، علشان تكون إضافة عملية وديكورية مميزة لأي مكتب أو غرفة نوم.</strong><br><br><strong>المميزات:</strong><br><strong>عرض الوقت: شاشة LED واضحة مع إمكانية اختيار نظام 12 أو 24 ساعة.</strong><br><ul><li><br></li></ul><strong>عرض التاريخ: لمعرفة اليوم والتاريخ بسهولة.</strong><br><ul><li><br></li></ul><strong>قياس درجة الحرارة: عرض درجة حرارة الغرفة بالدرجة المئوية.</strong><br><ul><li><br></li></ul><strong>3 منبهات: إمكانية ضبط 3 مواعيد تنبيه مختلفة.</strong><br><ul><li><br></li></ul><strong>التحكم بالصوت: إمكانية تفعيل الشاشة عن طريق الصوت أو التصفيق عند تشغيل وضع التحكم الصوتي.</strong><br><ul><li><br></li></ul><strong>وضعان للعرض: عرض الوقت فقط أو التبديل التلقائي بين الوقت والتاريخ والحرارة.</strong><br><ul><li><br></li></ul><strong>إضاءة مريحة: ضبط السطوع مع خفض الإضاءة تلقائيًا خلال ساعات الليل.</strong><br><ul><li><br></li></ul><strong>تصميم خشبي أنيق: مناسب لديكور غرف النوم والمكاتب.</strong><br><ul><li><br></li></ul><strong>تشغيل USB: تعمل من خلال كابل USB، مع إمكانية استخدام بطاريات AAA حسب طريقة التشغيل.</strong><br><ul><li><br></li></ul><strong>الاستخدامات:</strong><br><strong>معرفة الوقت والتاريخ ودرجة حرارة الغرفة.</strong><br><ul><li><br></li></ul><strong>ضبط مواعيد الاستيقاظ والتنبيهات اليومية.</strong><br><ul><li><br></li></ul><strong>مناسبة للمكاتب وغرف النوم.</strong><br><ul><li><br></li></ul><strong>إضافة ديكورية أنيقة للمكتب أو الكومودينو.</strong><br><ul><li><br></li></ul><strong>هدية عملية ومميزة لمختلف المناسبات.</strong><br><ul><li><br></li></ul><strong>محتويات العبوة:</strong><br><strong>1 × ساعة ومنبه خشبي بإضاءة LED.</strong><br><ul><li><br></li></ul><strong>1 × كابل توصيل USB.</strong><br><ul><li><br></li></ul><strong>1 × دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>خلي الوقت قدامك دايمًا، واستمتع بتصميم خشبي شيك يجمع الأناقة والعملية في قطعة واحدة!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "107",
      "109",
      "128",
      "133"
    ]
  },
  {
    "id": "109",
    "name": "فرشاة الأسنان الاوتوماتيكية",
    "slug": "فرشاة-الأسنان-الاوتوماتيكية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D8%A7%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A7%D9%84%D8%A7%D9%88%D8%AA%D9%88%D9%85%D8%A7%D8%AA%D9%8A%D9%83%D9%8A%D8%A9",
    "category": "10",
    "categoryIds": [
      "10",
      "11"
    ],
    "price": 550,
    "oldPrice": 700,
    "image": "assets/media/4e8d8569f728.webp",
    "images": [
      "assets/media/4e8d8569f728.webp",
      "assets/media/ad9d8ed90468.webp",
      "assets/media/4f1aaeb4257f.webp",
      "assets/media/494f8de3f6ce.webp",
      "assets/media/158534a05a58.webp",
      "assets/media/25680fcfca27.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو لسه بتستخدم الفرشة العادية… فإنت حرفيًا بتفوّت نص النظافة! الفرشة الكهربائية دي هتنقلك لمستوى تاني خالص من العناية بأسنانك 💥 تنضيف أ...",
    "descriptionText": "لو لسه بتستخدم الفرشة العادية… فإنت حرفيًا بتفوّت نص النظافة!\n الفرشة الكهربائية دي هتنقلك لمستوى تاني خالص من العناية بأسنانك 💥\n تنضيف أعمق – بياض أوضح – ولثة صحية من غير مجهود!\n✨ المميزات\n\n✔️ 6 أوضاع تنظيف مختلفة\n تنضيف عادي – تبييض – تدليك اللثة – تنظيف عميق… كل اللي انت محتاجه في جهاز واحد \n✔️ تقنية اهتزاز سونيك قوية\n بتوصل لأعماق الأسنان وتشيل البلاك بسهولة أحسن من الفرشة العادية \n✔️ مؤقت ذكي 2 دقيقة\n بيفكرك كل 30 ثانية تغيّر الجزء اللي بتنضفه عشان نتيجة مثالية \n✔️ شحن USB سهل\n تشحنها من أي مكان (شاحن موبايل / باور بانك / لابتوب) ومش محتاج بطاريات \n✔️ بطارية بتقعد فترة طويلة\n ممكن تشتغل لأسابيع بعد شحنة واحدة 👌 \n✔️ مقاومة للمياه\n تستخدمها عادي في الحمام أو تحت المية من غير قلق \n✔️ رؤوس إضافية\n بتيجي بأكتر من رأس علشان تعيش معاك فترة طويلة وتوفر فلوسك\n📦 المحتويات\n\nفرشة أسنان كهربائية\n\n3 رؤوس إضافية \n\nكابل شحن USB\n\nدليل استخدام\n\n💡 الخلاصة\n\nلو عايز أسنان نضيفة بجد من غير مجهود كبير + تحافظ على لثتك + توفر وقتك…\n الفرشة دي هتبقى أحسن استثمار يومي ليك 💯",
    "descriptionHtml": "لو لسه بتستخدم الفرشة العادية… فإنت حرفيًا بتفوّت نص النظافة!<br> الفرشة الكهربائية دي هتنقلك لمستوى تاني خالص من العناية بأسنانك 💥<br> تنضيف أعمق – بياض أوضح – ولثة صحية من غير مجهود!<br>✨ المميزات<br>✔️ <strong>6 أوضاع تنظيف مختلفة</strong><br> تنضيف عادي – تبييض – تدليك اللثة – تنظيف عميق… كل اللي انت محتاجه في جهاز واحد <br>✔️ <strong>تقنية اهتزاز سونيك قوية</strong><br> بتوصل لأعماق الأسنان وتشيل البلاك بسهولة أحسن من الفرشة العادية <br>✔️ <strong>مؤقت ذكي 2 دقيقة</strong><br> بيفكرك كل 30 ثانية تغيّر الجزء اللي بتنضفه عشان نتيجة مثالية <br>✔️ <strong>شحن USB سهل</strong><br> تشحنها من أي مكان (شاحن موبايل / باور بانك / لابتوب) ومش محتاج بطاريات <br>✔️ <strong>بطارية بتقعد فترة طويلة</strong><br> ممكن تشتغل لأسابيع بعد شحنة واحدة 👌 <br>✔️ <strong>مقاومة للمياه</strong><br> تستخدمها عادي في الحمام أو تحت المية من غير قلق <br>✔️ <strong>رؤوس إضافية</strong><br> بتيجي بأكتر من رأس علشان تعيش معاك فترة طويلة وتوفر فلوسك<br>📦 المحتويات<br>فرشة أسنان كهربائية<br><ul><li><br></li></ul>3 رؤوس إضافية <br><ul><li><br></li></ul>كابل شحن USB<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul>💡 الخلاصة<br>لو عايز أسنان نضيفة بجد من غير مجهود كبير + تحافظ على لثتك + توفر وقتك…<br> الفرشة دي هتبقى أحسن استثمار يومي ليك 💯",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "107",
      "133",
      "113",
      "214"
    ]
  },
  {
    "id": "108",
    "name": "فرشاة شعر موهير الأصلية بمشط",
    "slug": "فرشاة-شعر-موهير-الأصلية-بمشط",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D8%B4%D8%B9%D8%B1-%D9%85%D9%88%D9%87%D9%8A%D8%B1-%D8%A7%D9%84%D8%A3%D8%B5%D9%84%D9%8A%D8%A9-%D8%A8%D9%85%D8%B4%D8%B7",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 799,
    "oldPrice": 1000,
    "image": "assets/media/b38d227e05c0.webp",
    "images": [
      "assets/media/b38d227e05c0.webp",
      "assets/media/fbdd7186421e.webp",
      "assets/media/34c41cbcf1a1.webp",
      "assets/media/4b769b798064.webp",
      "assets/media/76ed54c20e72.webp"
    ],
    "brand": "موهير",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو تعبتي من السيشوار والمكواة اللي بياخدوا وقت وبيبوظوا الشعر… الحل هنا! فرشة الشعر الكهربائية MOEHAIR هتديكي شعر ناعم ومرتب في دقايق،...",
    "descriptionText": "لو تعبتي من السيشوار والمكواة اللي بياخدوا وقت وبيبوظوا الشعر… الحل هنا!\n فرشة الشعر الكهربائية MOEHAIR هتديكي شعر ناعم ومرتب في دقايق، من غير مجهود ومن غير ما تأذي شعرك 💁‍♀️✨\n دلوقتي تقدري تعملي ستايل احترافي وإنتي في البيت بكل سهولة!\n💎 المميزات\n\n🔥 2 في 1: بتفرد الشعر وبتعمل استايل في نفس الوقت\n\n💧 مناسبة للشعر المبلول والجاف (Wet & Dry Mode)\n\n⚡ تسخين سريع يوفّرلك وقتك\n\n🧴 بتقلل الهيشان وبتدي نعومة ولمعان\n\n🌡️ توزيع حرارة متساوي لحماية الشعر من التلف\n\n🖐️ تصميم مريح وسهل الاستخدام\n\n🎒 معاها شنطة شيك للحفظ والتنقل\n\n📦 المحتويات\n\nفرشة فرد الشعر الكهربائية\n\nشنطة تخزين أنيقة\n\nكابل/وصلة (حسب الموديل)\n\nدليل استخدام\n\n✅ الخلاصة\n\nلو عايزة شعر ناعم ومرتب بسرعة ومن غير مجهود… الفرشة دي هتبقى صاحبِتك اليومية 👌\n هتوفر وقتك وتخلي شكلك دايمًا مظبوط سواء في البيت أو قبل الخروج 💃✨",
    "descriptionHtml": "لو تعبتي من السيشوار والمكواة اللي بياخدوا وقت وبيبوظوا الشعر… الحل هنا!<br> فرشة الشعر الكهربائية MOEHAIR هتديكي شعر ناعم ومرتب في دقايق، من غير مجهود ومن غير ما تأذي شعرك 💁‍♀️✨<br> دلوقتي تقدري تعملي ستايل احترافي وإنتي في البيت بكل سهولة!<br>💎 المميزات<br>🔥 2 في 1: بتفرد الشعر وبتعمل استايل في نفس الوقت<br><ul><li><br></li></ul>💧 مناسبة للشعر المبلول والجاف (Wet &amp; Dry Mode)<br><ul><li><br></li></ul>⚡ تسخين سريع يوفّرلك وقتك<br><ul><li><br></li></ul>🧴 بتقلل الهيشان وبتدي نعومة ولمعان<br><ul><li><br></li></ul>🌡️ توزيع حرارة متساوي لحماية الشعر من التلف<br><ul><li><br></li></ul>🖐️ تصميم مريح وسهل الاستخدام<br><ul><li><br></li></ul>🎒 معاها شنطة شيك للحفظ والتنقل<br><ul><li><br></li></ul>📦 المحتويات<br>فرشة فرد الشعر الكهربائية<br><ul><li><br></li></ul>شنطة تخزين أنيقة<br><ul><li><br></li></ul>كابل/وصلة (حسب الموديل)<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul>✅ الخلاصة<br>لو عايزة شعر ناعم ومرتب بسرعة ومن غير مجهود… الفرشة دي هتبقى صاحبِتك اليومية 👌<br> هتوفر وقتك وتخلي شكلك دايمًا مظبوط سواء في البيت أو قبل الخروج 💃✨",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "131"
    ]
  },
  {
    "id": "95",
    "name": "مسدس المساج الشامل الذكي",
    "slug": "مسدس-المساج-الشامل-الذكي",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B3%D8%AF%D8%B3-%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84-%D8%A7%D9%84%D8%B0%D9%83%D9%8A",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 790,
    "oldPrice": null,
    "image": "assets/media/003538ac1735.webp",
    "images": [
      "assets/media/003538ac1735.webp",
      "assets/media/b193704ae688.webp",
      "assets/media/1f7a1b51290e.webp",
      "assets/media/580708c3bc9f.webp",
      "assets/media/80d2374929a4.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان ٣سنوات",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "MusclePulse Pro | جهاز المساج الشامل الذكي ✨ راحة واسترخاء... في أي وقت وأي مكان! استمتع بجلسات مساج احترافية من منزلك مع MusclePulse P...",
    "descriptionText": "MusclePulse Pro | جهاز المساج الشامل الذكي\n\n✨ راحة واسترخاء... في أي وقت وأي مكان!\n\nاستمتع بجلسات مساج احترافية من منزلك مع MusclePulse Pro، جهاز المساج الشامل الذكي المصمم لتخفيف إجهاد العضلات، والمساعدة على الاسترخاء بعد يوم عمل طويل أو بعد التمارين الرياضية. بفضل تصميمه اللاسلكي وملحقاته المتعددة، يمكنك الوصول إلى مختلف مناطق الجسم والاستمتاع بتجربة تدليك مريحة وفعالة.\n\n---\n\n🌟 المميزات:\n\n✅ 8 رؤوس مساج مختلفة لتناسب جميع مناطق الجسم وأنواع التدليك.\n\n✅ اهتزازات قوية تساعد على استرخاء العضلات وتقليل الشعور بالإجهاد.\n\n✅ عدة مستويات للسرعة لتخصيص قوة التدليك حسب احتياجك.\n\n✅ تصميم لاسلكي وخفيف الوزن لسهولة الاستخدام في أي مكان.\n\n✅ مقبض مريح يمنحك تحكمًا أفضل أثناء الاستخدام.\n\n✅ بطارية قابلة لإعادة الشحن تدوم لفترات استخدام طويلة.\n\n✅ تشغيل هادئ يمنحك تجربة مساج مريحة بدون ضوضاء.\n\n✅ مناسب للرقبة، الكتفين، الظهر، الذراعين، الساقين، الفخذين، والقدمين.\n\n✅ خامات عالية الجودة تضمن المتانة والاستخدام اليومي.\n\n---\n\n📦 محتويات العبوة:\n\nجهاز MusclePulse Pro.\n\n8 رؤوس مساج متعددة الاستخدامات.\n\nكابل شحن USB.\n\nدليل الاستخدام.\n\n---\n\n🎯 استخدامات رؤوس المساج:\n\nالرأس الكروي لتدليك العضلات الكبيرة.\n\nالرأس الثلاثي لتدليك الرقبة والكتفين.\n\nالرأس على شكل U للمناطق المحيطة بالعمود الفقري.\n\nالرأس المسطح للمساج العام.\n\nالرأس المدبب للوصول إلى نقاط العضلات العميقة.\n\nرؤوس إضافية مخصصة لمختلف أجزاء الجسم وأنواع التدليك.\n\n---\n\n💚 لماذا تختار MusclePulse Pro؟\n\nيوفر تجربة مساج احترافية في المنزل.\n\nيساعد على استرخاء العضلات بعد التمارين أو ساعات العمل الطويلة.\n\nمناسب للاستخدام اليومي ولجميع أفراد الأسرة.\n\nتصميم عملي وخفيف يسهل حمله واستخدامه.\n\nيأتي مع 8 رؤوس مختلفة لتمنحك تجربة تدليك تناسب كل جزء من الجسم.",
    "descriptionHtml": "<strong>MusclePulse Pro | جهاز المساج الشامل الذكي</strong><br><br><strong>✨ راحة واسترخاء... في أي وقت وأي مكان!</strong><br><br><strong>استمتع بجلسات مساج احترافية من منزلك مع MusclePulse Pro، جهاز المساج الشامل الذكي المصمم لتخفيف إجهاد العضلات، والمساعدة على الاسترخاء بعد يوم عمل طويل أو بعد التمارين الرياضية. بفضل تصميمه اللاسلكي وملحقاته المتعددة، يمكنك الوصول إلى مختلف مناطق الجسم والاستمتاع بتجربة تدليك مريحة وفعالة.</strong><br><br><strong>---</strong><br><br><strong>🌟 المميزات:</strong><br><br><strong>✅ 8 رؤوس مساج مختلفة لتناسب جميع مناطق الجسم وأنواع التدليك.</strong><br><br><strong>✅ اهتزازات قوية تساعد على استرخاء العضلات وتقليل الشعور بالإجهاد.</strong><br><br><strong>✅ عدة مستويات للسرعة لتخصيص قوة التدليك حسب احتياجك.</strong><br><br><strong>✅ تصميم لاسلكي وخفيف الوزن لسهولة الاستخدام في أي مكان.</strong><br><br><strong>✅ مقبض مريح يمنحك تحكمًا أفضل أثناء الاستخدام.</strong><br><br><strong>✅ بطارية قابلة لإعادة الشحن تدوم لفترات استخدام طويلة.</strong><br><br><strong>✅ تشغيل هادئ يمنحك تجربة مساج مريحة بدون ضوضاء.</strong><br><br><strong>✅ مناسب للرقبة، الكتفين، الظهر، الذراعين، الساقين، الفخذين، والقدمين.</strong><br><br><strong>✅ خامات عالية الجودة تضمن المتانة والاستخدام اليومي.</strong><br><br><strong>---</strong><br><br><strong>📦 محتويات العبوة:</strong><br><br><strong>جهاز MusclePulse Pro.</strong><br><br><strong>8 رؤوس مساج متعددة الاستخدامات.</strong><br><br><strong>كابل شحن USB.</strong><br><br><strong>دليل الاستخدام.</strong><br><br><strong>---</strong><br><br><strong>🎯 استخدامات رؤوس المساج:</strong><br><br><strong>الرأس الكروي لتدليك العضلات الكبيرة.</strong><br><br><strong>الرأس الثلاثي لتدليك الرقبة والكتفين.</strong><br><br><strong>الرأس على شكل U للمناطق المحيطة بالعمود الفقري.</strong><br><br><strong>الرأس المسطح للمساج العام.</strong><br><br><strong>الرأس المدبب للوصول إلى نقاط العضلات العميقة.</strong><br><br><strong>رؤوس إضافية مخصصة لمختلف أجزاء الجسم وأنواع التدليك.</strong><br><br><strong>---</strong><br><br><strong>💚 لماذا تختار MusclePulse Pro؟</strong><br><br><strong>يوفر تجربة مساج احترافية في المنزل.</strong><br><br><strong>يساعد على استرخاء العضلات بعد التمارين أو ساعات العمل الطويلة.</strong><br><br><strong>مناسب للاستخدام اليومي ولجميع أفراد الأسرة.</strong><br><br><strong>تصميم عملي وخفيف يسهل حمله واستخدامه.</strong><br><br><strong>يأتي مع 8 رؤوس مختلفة لتمنحك تجربة تدليك تناسب كل جزء من الجسم.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "خامه المسدس؟",
        "aHtml": "بلاستيك مقوي"
      },
      {
        "q": "البطاريه كم امبير",
        "aHtml": "1800"
      }
    ],
    "bump": null,
    "relatedIds": [
      "97",
      "99",
      "109",
      "120"
    ]
  },
  {
    "id": "88",
    "name": "جهاز تنظيف المسام وإزالة الرؤوس السوداء بالشفط والحرارة",
    "slug": "جهاز-تنظيف-المسام-وإزالة-الرؤوس-السوداء-بالشفط-والحرارة",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D9%85-%D9%88%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B1%D8%A4%D9%88%D8%B3-%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D8%A1-%D8%A8%D8%A7%D9%84%D8%B4%D9%81%D8%B7-%D9%88%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D8%A9",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 899,
    "oldPrice": 1100,
    "image": "assets/media/88f857821476.webp",
    "images": [
      "assets/media/88f857821476.webp",
      "assets/media/ca4cc57dc610.webp",
      "assets/media/922d75a959ad.webp",
      "assets/media/782df0194ef3.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز إزالة الرؤوس السوداء بالشفط والحرارة 2 في 1 بشرة أنضف، مسام أنقى، وعناية متكاملة من غير ما تروحي لصالون تجميل! ✨ ودّعي الطرق التقل...",
    "descriptionText": "جهاز إزالة الرؤوس السوداء بالشفط والحرارة 2 في 1\n\nبشرة أنضف، مسام أنقى، وعناية متكاملة من غير ما تروحي لصالون تجميل! ✨\n\nودّعي الطرق التقليدية في تنظيف البشرة، واستمتعي بروتين عناية أسهل مع جهاز إزالة الرؤوس السوداء بالشفط والحرارة 2 في 1، المصمم للمساعدة في تنظيف المسام وإزالة الشوائب والدهون المتراكمة على سطح البشرة.\n\nالجهاز بيجمع بين التدفئة والشفط في جهاز واحد، مع مستويات شفط متعددة ورؤوس قابلة للتغيير، علشان تختاري الإعداد المناسب لاحتياجات بشرتك.\n\n⭐ أهم المميزات\nتقنية 2 في 1: بيجمع بين التدفئة والشفط للمساعدة في تنظيف البشرة والعناية بالمسام.\n\nخاصية التدفئة حتى 40 درجة مئوية: بتوفر دفئًا لطيفًا للبشرة قبل التنظيف.\n\n5 مستويات شفط مختلفة: للتحكم في قوة الشفط حسب المنطقة ونوع البشرة.\n\n4 رؤوس قابلة للتغيير: بأشكال وأحجام مختلفة لتناسب مناطق الاستخدام المتنوعة.\n\nيساعد على إزالة الرؤوس السوداء: من خلال شفط الدهون والشوائب السطحية المتراكمة داخل المسام.\n\nشاشة عرض ديجيتال: لمتابعة إعدادات الجهاز بسهولة.\n\nتصميم لاسلكي قابل للشحن: لحرية الحركة والاستخدام من غير توصيل مستمر بالكهرباء.\n\nتصميم عملي ومريح: سهل المسك والتحكم أثناء الاستخدام.\n\n💎 ليه تختاري الجهاز ده؟\nلأنه بيوفرلك أكتر من ميزة في جهاز واحد، وبيساعدك تهتمي بنظافة بشرتك في البيت بسهولة، مع إمكانية التحكم في قوة الشفط وتغيير الرؤوس حسب احتياجك.\n\n📦 محتويات العبوة\nجهاز إزالة الرؤوس السوداء بالشفط والحرارة.\n\n4 رؤوس شفط قابلة للتبديل.\n\nكابل شحن USB.\n\nإسفنجات وفلاتر إضافية.\n\nحلقات مطاطية إضافية.\n\nدليل الاستخدام.\n\n⚙️ المواصفات الفنية\nالوظائف: شفط + تدفئة.\n\nدرجة التدفئة المعلنة: حوالي 40°C.\n\nمستويات الشفط: 5 مستويات.\n\nعدد الرؤوس: 4 رؤوس.\n\nجهد التشغيل: 3.7 فولت.\n\nجهد الشحن: 5 فولت.\n\nالقدرة: 2 وات.\n\nاللون: أبيض.",
    "descriptionHtml": "<strong>جهاز إزالة الرؤوس السوداء بالشفط والحرارة 2 في 1</strong><br><br><strong>بشرة أنضف، مسام أنقى، وعناية متكاملة من غير ما تروحي لصالون تجميل! ✨</strong><br><br><strong>ودّعي الطرق التقليدية في تنظيف البشرة، واستمتعي بروتين عناية أسهل مع جهاز إزالة الرؤوس السوداء بالشفط والحرارة 2 في 1، المصمم للمساعدة في تنظيف المسام وإزالة الشوائب والدهون المتراكمة على سطح البشرة.</strong><br><br><strong>الجهاز بيجمع بين التدفئة والشفط في جهاز واحد، مع مستويات شفط متعددة ورؤوس قابلة للتغيير، علشان تختاري الإعداد المناسب لاحتياجات بشرتك.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>تقنية 2 في 1: بيجمع بين التدفئة والشفط للمساعدة في تنظيف البشرة والعناية بالمسام.</strong><br><ul><li><br></li></ul><strong>خاصية التدفئة حتى 40 درجة مئوية: بتوفر دفئًا لطيفًا للبشرة قبل التنظيف.</strong><br><ul><li><br></li></ul><strong>5 مستويات شفط مختلفة: للتحكم في قوة الشفط حسب المنطقة ونوع البشرة.</strong><br><ul><li><br></li></ul><strong>4 رؤوس قابلة للتغيير: بأشكال وأحجام مختلفة لتناسب مناطق الاستخدام المتنوعة.</strong><br><ul><li><br></li></ul><strong>يساعد على إزالة الرؤوس السوداء: من خلال شفط الدهون والشوائب السطحية المتراكمة داخل المسام.</strong><br><ul><li><br></li></ul><strong>شاشة عرض ديجيتال: لمتابعة إعدادات الجهاز بسهولة.</strong><br><ul><li><br></li></ul><strong>تصميم لاسلكي قابل للشحن: لحرية الحركة والاستخدام من غير توصيل مستمر بالكهرباء.</strong><br><ul><li><br></li></ul><strong>تصميم عملي ومريح: سهل المسك والتحكم أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>💎 ليه تختاري الجهاز ده؟</strong><br><strong>لأنه بيوفرلك أكتر من ميزة في جهاز واحد، وبيساعدك تهتمي بنظافة بشرتك في البيت بسهولة، مع إمكانية التحكم في قوة الشفط وتغيير الرؤوس حسب احتياجك.</strong><br><br><strong>📦 محتويات العبوة</strong><br><strong>جهاز إزالة الرؤوس السوداء بالشفط والحرارة.</strong><br><ul><li><br></li></ul><strong>4 رؤوس شفط قابلة للتبديل.</strong><br><ul><li><br></li></ul><strong>كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>إسفنجات وفلاتر إضافية.</strong><br><ul><li><br></li></ul><strong>حلقات مطاطية إضافية.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>⚙️ المواصفات الفنية</strong><br><strong>الوظائف: شفط + تدفئة.</strong><br><ul><li><br></li></ul><strong>درجة التدفئة المعلنة: حوالي 40°C.</strong><br><ul><li><br></li></ul><strong>مستويات الشفط: 5 مستويات.</strong><br><ul><li><br></li></ul><strong>عدد الرؤوس: 4 رؤوس.</strong><br><ul><li><br></li></ul><strong>جهد التشغيل: 3.7 فولت.</strong><br><ul><li><br></li></ul><strong>جهد الشحن: 5 فولت.</strong><br><ul><li><br></li></ul><strong>القدرة: 2 وات.</strong><br><ul><li><br></li></ul><strong>اللون: أبيض.</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "83",
    "name": "جهاز العناية بالبشرة بالشفط والضوء الملون",
    "slug": "جهاز-العناية-بالبشرة-بالشفط-والضوء-الملون",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%D8%A9-%D8%A8%D8%A7%D9%84%D8%B4%D9%81%D8%B7-%D9%88%D8%A7%D9%84%D8%B6%D9%88%D8%A1-%D8%A7%D9%84%D9%85%D9%84%D9%88%D9%86",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 950,
    "oldPrice": 1200,
    "image": "assets/media/e4985d227bf3.webp",
    "images": [
      "assets/media/e4985d227bf3.webp",
      "assets/media/5759ea728c7f.webp",
      "assets/media/47589ce21385.webp",
      "assets/media/2b2cd0b9241d.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز العناية بالبشرة بالشفط والضوء الملون دلّعي بشرتك بجلسة مساج مريحة في البيت، واستمتعي بروتين عناية مختلف يجمع بين الشفط والتدليك وا...",
    "descriptionText": "جهاز العناية بالبشرة بالشفط والضوء الملون\n\nدلّعي بشرتك بجلسة مساج مريحة في البيت، واستمتعي بروتين عناية مختلف يجمع بين الشفط والتدليك والضوء الملون!\n\nمع جهاز العناية بالبشرة بالشفط والضوء الملون XYT-0812، تقدري تضيفي خطوة مميزة لروتين العناية بنفسك من غير ما تحتاجي تروحي مركز تجميل كل مرة.\n\nالجهاز بيجمع بين تقنية الضغط السلبي (الشفط) والإضاءة الملونة، علشان يوفر تجربة مساج للبشرة تساعد على الاسترخاء وتنشيط الدورة الدموية السطحية بشكل مؤقت، بتصميم عملي وسهل الاستخدام.\n\n⭐ أهم المميزات\n✅ تقنية الشفط بالضغط السلبي: بتعمل مساج للجلد عن طريق الشفط، وبتساعد على تحريك الأنسجة السطحية أثناء الاستخدام.\n✅ إضاءة ملونة مدمجة: مزود بإضاءة داخل رأس الجهاز لإضافة تجربة مختلفة لجلسة العناية بالبشرة.\n✅ مساج للوجه والجسم: مصمم للعناية بمناطق مختلفة من الجسم، مع مراعاة ملاءمة قوة الشفط لكل منطقة.\n✅ تدليك واسترخاء: بيساعد على تخفيف الإحساس بالتوتر العضلي السطحي والاستمتاع بجلسة مساج مريحة.\n✅ رأس شفط شفاف: بيسمحلك تشوفي المنطقة أثناء الاستخدام ويسهّل التحكم في وضع الجهاز على البشرة.\n✅ تصميم مريح لليد: جسم انسيابي خفيف وسهل المسك والتحريك أثناء جلسة المساج.\n✅ أزرار تحكم عملية: مزود بأزرار للتحكم في تشغيل الجهاز ووظائفه.\n✅ بطارية قابلة للشحن: تقدري تستخدميه لاسلكيًا من غير الحاجة لتوصيله بالكهرباء طول الوقت.\n✅ شحن Type-C: منفذ شحن عملي لسهولة إعادة شحن الجهاز.\n⚙️ المواصفات الفنية\nاسم المنتج: جهاز العناية بالبشرة بالشفط والضوء الملون\n\nالموديل: XYT-0812\n\nالتقنية: الضغط السلبي (Negative Pressure)\n\nالإضاءة: ضوء ملون مدمج\n\nسعة البطارية: 1500 مللي أمبير\n\nالقدرة الكهربائية: 2.5 وات\n\nمدخل الشحن: 5V / 1A\n\nنوع الشحن: USB Type-C\n\nاللون: أحمر\n\nالتصميم: لاسلكي ومحمول\n\n📦 محتويات العبوة\nجهاز العناية بالبشرة بالشفط والضوء الملون XYT-0812\n\nرأس الشفط الشفاف المدمج بالجهاز\n\nغطاء شفاف إضافي\n\nكابل شحن USB\n\nدليل الاستخدام\n\nعلبة المنتج الأصلية\n\n✨ ليه تختاري الجهاز ده؟\nلأن العناية بنفسك تستاهل وقت خاص ليكي! بدل ما يكون روتينك اليومي مجرد كريمات ومنتجات، تقدري تضيفي جلسة مساج بسيطة تساعدك على الاسترخاء والاهتمام ببشرتك وإنتِ في راحة بيتك.\n\nجهاز العناية بالبشرة بالشفط والضوء الملون – لمسة عناية واسترخاء في كل جلسة!",
    "descriptionHtml": "<strong>جهاز العناية بالبشرة بالشفط والضوء الملون</strong><br><br><strong>دلّعي بشرتك بجلسة مساج مريحة في البيت، واستمتعي بروتين عناية مختلف يجمع بين الشفط والتدليك والضوء الملون!</strong><br><br><strong>مع جهاز العناية بالبشرة بالشفط والضوء الملون XYT-0812، تقدري تضيفي خطوة مميزة لروتين العناية بنفسك من غير ما تحتاجي تروحي مركز تجميل كل مرة.</strong><br><br><strong>الجهاز بيجمع بين تقنية الضغط السلبي (الشفط) والإضاءة الملونة، علشان يوفر تجربة مساج للبشرة تساعد على الاسترخاء وتنشيط الدورة الدموية السطحية بشكل مؤقت، بتصميم عملي وسهل الاستخدام.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>✅ تقنية الشفط بالضغط السلبي: بتعمل مساج للجلد عن طريق الشفط، وبتساعد على تحريك الأنسجة السطحية أثناء الاستخدام.</strong><br><strong>✅ إضاءة ملونة مدمجة: مزود بإضاءة داخل رأس الجهاز لإضافة تجربة مختلفة لجلسة العناية بالبشرة.</strong><br><strong>✅ مساج للوجه والجسم: مصمم للعناية بمناطق مختلفة من الجسم، مع مراعاة ملاءمة قوة الشفط لكل منطقة.</strong><br><strong>✅ تدليك واسترخاء: بيساعد على تخفيف الإحساس بالتوتر العضلي السطحي والاستمتاع بجلسة مساج مريحة.</strong><br><strong>✅ رأس شفط شفاف: بيسمحلك تشوفي المنطقة أثناء الاستخدام ويسهّل التحكم في وضع الجهاز على البشرة.</strong><br><strong>✅ تصميم مريح لليد: جسم انسيابي خفيف وسهل المسك والتحريك أثناء جلسة المساج.</strong><br><strong>✅ أزرار تحكم عملية: مزود بأزرار للتحكم في تشغيل الجهاز ووظائفه.</strong><br><strong>✅ بطارية قابلة للشحن: تقدري تستخدميه لاسلكيًا من غير الحاجة لتوصيله بالكهرباء طول الوقت.</strong><br><strong>✅ شحن Type-C: منفذ شحن عملي لسهولة إعادة شحن الجهاز.</strong><br><strong>⚙️ المواصفات الفنية</strong><br><strong>اسم المنتج: جهاز العناية بالبشرة بالشفط والضوء الملون</strong><br><ul><li><br></li></ul><strong>الموديل: XYT-0812</strong><br><ul><li><br></li></ul><strong>التقنية: الضغط السلبي (Negative Pressure)</strong><br><ul><li><br></li></ul><strong>الإضاءة: ضوء ملون مدمج</strong><br><ul><li><br></li></ul><strong>سعة البطارية: 1500 مللي أمبير</strong><br><ul><li><br></li></ul><strong>القدرة الكهربائية: 2.5 وات</strong><br><ul><li><br></li></ul><strong>مدخل الشحن: 5V / 1A</strong><br><ul><li><br></li></ul><strong>نوع الشحن: USB Type-C</strong><br><ul><li><br></li></ul><strong>اللون: أحمر</strong><br><ul><li><br></li></ul><strong>التصميم: لاسلكي ومحمول</strong><br><ul><li><br></li></ul><strong>📦 محتويات العبوة</strong><br><strong>جهاز العناية بالبشرة بالشفط والضوء الملون XYT-0812</strong><br><ul><li><br></li></ul><strong>رأس الشفط الشفاف المدمج بالجهاز</strong><br><ul><li><br></li></ul><strong>غطاء شفاف إضافي</strong><br><ul><li><br></li></ul><strong>كابل شحن USB</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام</strong><br><ul><li><br></li></ul><strong>علبة المنتج الأصلية</strong><br><ul><li><br></li></ul><strong>✨ ليه تختاري الجهاز ده؟</strong><br><strong>لأن العناية بنفسك تستاهل وقت خاص ليكي! بدل ما يكون روتينك اليومي مجرد كريمات ومنتجات، تقدري تضيفي جلسة مساج بسيطة تساعدك على الاسترخاء والاهتمام ببشرتك وإنتِ في راحة بيتك.</strong><br><br><strong>جهاز العناية بالبشرة بالشفط والضوء الملون – لمسة عناية واسترخاء في كل جلسة!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "79",
    "name": "طقم إزالة الجلد الميت وتنعيم الكعبين",
    "slug": "طقم-إزالة-الجلد-الميت-وتنعيم-الكعبين",
    "url": "https://sdf.cartiify.store/products/%D8%B7%D9%82%D9%85-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%AC%D9%84%D8%AF-%D8%A7%D9%84%D9%85%D9%8A%D8%AA-%D9%88%D8%AA%D9%86%D8%B9%D9%8A%D9%85-%D8%A7%D9%84%D9%83%D8%B9%D8%A8%D9%8A%D9%86",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 290,
    "oldPrice": null,
    "image": "assets/media/abe8706b5153.webp",
    "images": [
      "assets/media/abe8706b5153.webp",
      "assets/media/52566e02de28.webp",
      "assets/media/ba73ebd3571c.webp",
      "assets/media/b4da309dfa11.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "طقم إزالة الجلد الميت وتنعيم الكعبين ودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أكثر نعومة وجمالًا! دلّلي قدميكِ واحصلي على تجربة...",
    "descriptionText": "طقم إزالة الجلد الميت وتنعيم الكعبين\n\nودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أكثر نعومة وجمالًا!\n\nدلّلي قدميكِ واحصلي على تجربة باديكير في المنزل مع طقم إزالة الجلد الميت وتنعيم الكعبين، المصمم للعناية بالمناطق الخشنة والتخلص من تراكمات الجلد الميت، ليمنح قدميكِ ملمسًا أكثر نعومة ومظهرًا أكثر جمالًا.\n\n⭐ أهم المميزات\nإزالة الجلد الميت: يساعد على التخلص من طبقات الجلد المتراكم والخشن بالكعبين.\n\nتنعيم الكعبين: يساعد على تحسين ملمس القدمين وتقليل الخشونة السطحية.\n\nمبرد معدني متعدد الأوجه: لتقشير وتنعيم المناطق الخشنة بالقدمين.\n\nأداة إزالة الجلد المتراكم: مزودة بشفرات قابلة للاستبدال.\n\nخامات معدنية مقاومة للصدأ: وفقًا للمواصفات المدونة على العبوة.\n\nمقابض مريحة: تصميم عملي يوفر سهولة الإمساك والتحكم أثناء الاستخدام.\n\nسهل التنظيف: يمكن تنظيف الأدوات بعد الاستخدام.\n\nباديكير في المنزل: يوفر عليكِ الوقت وتكرار الذهاب إلى صالونات التجميل.\n\nلا يحتاج إلى كهرباء أو بطاريات.\n\n📦 محتويات العبوة\nمبرد معدني متعدد الأوجه للقدمين.\n\nأداة إزالة الجلد الميت.\n\nعلبة شفرات بديلة.\n\nطريقة الاستخدام\nيُفضل نقع القدمين في ماء دافئ ثم تجفيفهما، واستخدام المبرد برفق على المناطق الخشنة، وبعد الانتهاء يُستخدم كريم مرطب للحفاظ على نعومة القدمين.\n\nخلي العناية بقدميكِ جزء من روتين جمالك واستمتعي بنعومة تستاهليها.",
    "descriptionHtml": "<strong>طقم إزالة الجلد الميت وتنعيم الكعبين</strong><br><br><strong>ودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أكثر نعومة وجمالًا!</strong><br><br><strong>دلّلي قدميكِ واحصلي على تجربة باديكير في المنزل مع طقم إزالة الجلد الميت وتنعيم الكعبين، المصمم للعناية بالمناطق الخشنة والتخلص من تراكمات الجلد الميت، ليمنح قدميكِ ملمسًا أكثر نعومة ومظهرًا أكثر جمالًا.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>إزالة الجلد الميت: يساعد على التخلص من طبقات الجلد المتراكم والخشن بالكعبين.</strong><br><ul><li><br></li></ul><strong>تنعيم الكعبين: يساعد على تحسين ملمس القدمين وتقليل الخشونة السطحية.</strong><br><ul><li><br></li></ul><strong>مبرد معدني متعدد الأوجه: لتقشير وتنعيم المناطق الخشنة بالقدمين.</strong><br><ul><li><br></li></ul><strong>أداة إزالة الجلد المتراكم: مزودة بشفرات قابلة للاستبدال.</strong><br><ul><li><br></li></ul><strong>خامات معدنية مقاومة للصدأ: وفقًا للمواصفات المدونة على العبوة.</strong><br><ul><li><br></li></ul><strong>مقابض مريحة: تصميم عملي يوفر سهولة الإمساك والتحكم أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>سهل التنظيف: يمكن تنظيف الأدوات بعد الاستخدام.</strong><br><ul><li><br></li></ul><strong>باديكير في المنزل: يوفر عليكِ الوقت وتكرار الذهاب إلى صالونات التجميل.</strong><br><ul><li><br></li></ul><strong>لا يحتاج إلى كهرباء أو بطاريات.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العبوة</strong><br><strong>مبرد معدني متعدد الأوجه للقدمين.</strong><br><ul><li><br></li></ul><strong>أداة إزالة الجلد الميت.</strong><br><ul><li><br></li></ul><strong>علبة شفرات بديلة.</strong><br><ul><li><br></li></ul><strong>طريقة الاستخدام</strong><br><strong>يُفضل نقع القدمين في ماء دافئ ثم تجفيفهما، واستخدام المبرد برفق على المناطق الخشنة، وبعد الانتهاء يُستخدم كريم مرطب للحفاظ على نعومة القدمين.</strong><br><br><strong>خلي العناية بقدميكِ جزء من روتين جمالك واستمتعي بنعومة تستاهليها.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "80",
      "114"
    ]
  },
  {
    "id": "78",
    "name": "ماكينة حلاقة الذقن وإزالة شعر الجسم والأنف والأذن vgr v-625",
    "slug": "ماكينة-إزالة-شعر-الجسم-والأنف-والأذن-vgr-v-625",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AC%D8%B3%D9%85-%D9%88%D8%A7%D9%84%D8%A3%D9%86%D9%81-%D9%88%D8%A7%D9%84%D8%A3%D8%B0%D9%86-vgr-v-625",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 1190,
    "oldPrice": 1500,
    "image": "assets/media/09b1ca53178a.webp",
    "images": [
      "assets/media/09b1ca53178a.webp",
      "assets/media/a0c47d9bc4ec.webp",
      "assets/media/ee1111e870d9.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة حلاقة الذقن وإزالة شعر الجسم والأنف والأذن VGR V-625 عناية شخصية متكاملة بـ 3 رؤوس متعددة الاستخدامات في جهاز واحد… لمظهر نظيف و...",
    "descriptionText": "ماكينة حلاقة الذقن وإزالة شعر الجسم والأنف والأذن VGR V-625\n\nعناية شخصية متكاملة بـ 3 رؤوس متعددة الاستخدامات في جهاز واحد… لمظهر نظيف وأنيق بكل سهولة!\nاستمتع بتجربة حلاقة وتشذيب احترافية مع ماكينة VGR V-625، المصممة لتلبية جميع احتياجات العناية الشخصية للرجال، بداية من حلاقة الذقن وتنعيمها، وإزالة شعر الجسم، وحتى تشذيب شعر الأنف والأذن وتهذيب الحواجب، بفضل رؤوسها القابلة للتبديل وشفراتها الدقيقة وتصميمها العصري والمريح في الاستخدام.\n⭐ أهم المميزات\n3 رؤوس متعددة الاستخدامات: رأس لحلاقة الذقن وإزالة شعر الجسم، ورأس لتشذيب شعر الأنف والأذن، ورأس دقيق لتهذيب الحواجب.\n\nحلاقة وتنعيم الذقن: للحصول على مظهر نظيف وأنيق بكل سهولة.\n\nشفرات احترافية: مصممة لحلاقة وإزالة الشعر بدقة وسهولة.\n\nمقاومة للماء بمعيار IPX5: تتحمل رذاذ المياه وتسهّل عملية التنظيف، دون غمرها في الماء.\n\nبطارية ليثيوم بسعة 350 مللي أمبير/ساعة: توفر استخدامًا لاسلكيًا دون الحاجة إلى توصيل الكهرباء أثناء التشغيل.\n\n60 دقيقة تشغيل: بعد الشحن الكامل.\n\nشحن سريع خلال ساعة واحدة: باستخدام كابل USB.\n\nمؤشر LED: لمتابعة حالة الجهاز.\n\nمشطان للتحكم في طول الشعر: للحصول على نتيجة تناسب احتياجاتك.\n\nتصميم خفيف ومريح: سهل التحكم والاستخدام والحمل أثناء السفر.\n\nقاعدة تخزين عملية: لتنظيم الماكينة والرؤوس الإضافية في مكان واحد.\n\n📋 المواصفات الفنية\nالمواصفات\nالتفاصيل\nالعلامة التجارية\nVGR\nالموديل\nV-625\nعدد الرؤوس\n3 رؤوس\nسعة البطارية\n350mAh\nنوع البطارية\nليثيوم\nمدة التشغيل\n60 دقيقة\nمدة الشحن\nساعة واحدة\nطريقة الشحن\nUSB\nمدخل الشحن\n5V/1A\nمقاومة الماء\nIPX5\nطريقة التشغيل\nلاسلكية\n📦 محتويات العبوة\nماكينة VGR V-625.\n\nرأس حلاقة الذقن وإزالة شعر الجسم.\n\nرأس تشذيب شعر الأنف والأذن.\n\nرأس تهذيب الحواجب.\n\nمشطان للتحكم في طول الشعر.\n\nقاعدة تخزين وتنظيم.\n\nفرشاة تنظيف.\n\nكابل شحن USB.\n\nدليل الاستخدام.\n\nودّع تعدد أدوات الحلاقة، واجمع كل احتياجات العناية الشخصية في جهاز واحد عملي وأنيق، يوفر عليك الوقت والمجهود.\nاطلب الآن واستمتع بحلاقة وعناية شخصية متكاملة في أي وقت!",
    "descriptionHtml": "<strong>ماكينة حلاقة الذقن وإزالة شعر الجسم والأنف والأذن VGR V-625</strong><br><br><strong>عناية شخصية متكاملة بـ 3 رؤوس متعددة الاستخدامات في جهاز واحد… لمظهر نظيف وأنيق بكل سهولة!</strong><br><strong>استمتع بتجربة حلاقة وتشذيب احترافية مع ماكينة VGR V-625، المصممة لتلبية جميع احتياجات العناية الشخصية للرجال، بداية من حلاقة الذقن وتنعيمها، وإزالة شعر الجسم، وحتى تشذيب شعر الأنف والأذن وتهذيب الحواجب، بفضل رؤوسها القابلة للتبديل وشفراتها الدقيقة وتصميمها العصري والمريح في الاستخدام.</strong><br><strong>⭐ أهم المميزات</strong><br><strong>3 رؤوس متعددة الاستخدامات: رأس لحلاقة الذقن وإزالة شعر الجسم، ورأس لتشذيب شعر الأنف والأذن، ورأس دقيق لتهذيب الحواجب.</strong><ul><li><br></li></ul><strong>حلاقة وتنعيم الذقن: للحصول على مظهر نظيف وأنيق بكل سهولة.</strong><ul><li><br></li></ul><strong>شفرات احترافية: مصممة لحلاقة وإزالة الشعر بدقة وسهولة.</strong><ul><li><br></li></ul><strong>مقاومة للماء بمعيار IPX5: تتحمل رذاذ المياه وتسهّل عملية التنظيف، دون غمرها في الماء.</strong><ul><li><br></li></ul><strong>بطارية ليثيوم بسعة 350 مللي أمبير/ساعة: توفر استخدامًا لاسلكيًا دون الحاجة إلى توصيل الكهرباء أثناء التشغيل.</strong><ul><li><br></li></ul><strong>60 دقيقة تشغيل: بعد الشحن الكامل.</strong><ul><li><br></li></ul><strong>شحن سريع خلال ساعة واحدة: باستخدام كابل USB.</strong><ul><li><br></li></ul><strong>مؤشر LED: لمتابعة حالة الجهاز.</strong><ul><li><br></li></ul><strong>مشطان للتحكم في طول الشعر: للحصول على نتيجة تناسب احتياجاتك.</strong><ul><li><br></li></ul><strong>تصميم خفيف ومريح: سهل التحكم والاستخدام والحمل أثناء السفر.</strong><ul><li><br></li></ul><strong>قاعدة تخزين عملية: لتنظيم الماكينة والرؤوس الإضافية في مكان واحد.</strong><ul><li><br></li></ul><strong>📋 المواصفات الفنية</strong><br><strong>المواصفات</strong><br><strong>التفاصيل</strong><br><strong>العلامة التجارية</strong><br><strong>VGR</strong><br><strong>الموديل</strong><br><strong>V-625</strong><br><strong>عدد الرؤوس</strong><br><strong>3 رؤوس</strong><br><strong>سعة البطارية</strong><br><strong>350mAh</strong><br><strong>نوع البطارية</strong><br><strong>ليثيوم</strong><br><strong>مدة التشغيل</strong><br><strong>60 دقيقة</strong><br><strong>مدة الشحن</strong><br><strong>ساعة واحدة</strong><br><strong>طريقة الشحن</strong><br><strong>USB</strong><br><strong>مدخل الشحن</strong><br><strong>5V/1A</strong><br><strong>مقاومة الماء</strong><br><strong>IPX5</strong><br><strong>طريقة التشغيل</strong><br><strong>لاسلكية</strong><br><strong>📦 محتويات العبوة</strong><br><strong>ماكينة VGR V-625.</strong><ul><li><br></li></ul><strong>رأس حلاقة الذقن وإزالة شعر الجسم.</strong><ul><li><br></li></ul><strong>رأس تشذيب شعر الأنف والأذن.</strong><ul><li><br></li></ul><strong>رأس تهذيب الحواجب.</strong><ul><li><br></li></ul><strong>مشطان للتحكم في طول الشعر.</strong><ul><li><br></li></ul><strong>قاعدة تخزين وتنظيم.</strong><ul><li><br></li></ul><strong>فرشاة تنظيف.</strong><ul><li><br></li></ul><strong>كابل شحن USB.</strong><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><ul><li><br></li></ul><strong>ودّع تعدد أدوات الحلاقة، واجمع كل احتياجات العناية الشخصية في جهاز واحد عملي وأنيق، يوفر عليك الوقت والمجهود.</strong><br><strong>اطلب الآن واستمتع بحلاقة وعناية شخصية متكاملة في أي وقت!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "80",
      "116",
      "85",
      "89"
    ]
  },
  {
    "id": "244",
    "name": "مخدة الرقبه الهوائية",
    "slug": "مخدة-الرقبه-الهوائية",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%AE%D8%AF%D8%A9-%D8%A7%D9%84%D8%B1%D9%82%D8%A8%D9%87-%D8%A7%D9%84%D9%87%D9%88%D8%A7%D8%A6%D9%8A%D8%A9",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 490,
    "oldPrice": null,
    "image": "assets/media/b52ddfd83491.webp",
    "images": [
      "assets/media/b52ddfd83491.webp",
      "assets/media/c40d6e42a45d.webp",
      "assets/media/97ed0f127087.webp",
      "assets/media/17df89337353.webp",
      "assets/media/f4460b3f78c3.webp",
      "assets/media/7f7a20084f5b.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مخدة مساج 3 طوابق 💆‍♂️ دعامة رقبة هوائية قابلة للنفخ – راحة فورية للرقبة والكتف ✅ المقدمة: لو رقبتك بتوجعك من الشغل، المذاكرة، أو القعد...",
    "descriptionText": "مخدة مساج 3 طوابق \n\n💆‍♂️ دعامة رقبة هوائية قابلة للنفخ – راحة فورية للرقبة والكتف\n\n✅ المقدمة:\n\nلو رقبتك بتوجعك من الشغل، المذاكرة، أو القعدة قدام الكمبيوتر لفترات طويلة، المنتج ده هيبقى المنقذ بتاعك! دعامة الرقبة الهوائية بتديك راحة سريعة وبتفك الشد في عضلات الرقبة والكتف كأنك عملت جلسة علاج طبيعي في البيت.\n\n🌟 المميزات:\n\n✔️ قابلة للنفخ: تقدر تتحكم في درجة النفخ اللي تريحك عن طريق المضخة المرفقة.\n\n✔️ تصميم مريح ومتين: معمول بخامات ناعمة ومريحة على الجلد، ومناسب لكل الأعمار.\n\n✔️ تخفيف الألم فورًا: بترفع الرقبة بلُطف وبتقلل الضغط على الفقرات العنقية.\n\n✔️ قابلة للتعديل: تقدر تزبط المقاس حسب حجم رقبتك بسهولة.\n\n✔️ مناسبة للسفر: خفيفة، سهلة الطي، وتقدر تاخدها معاك في أي مكان.\n\n✔️ تحسين الوضعية: بتساعدك تقعد أو تقف بطريقة صحية من غير ما تحس بوجع أو إجهاد.\n\n🎯 الخلاصة:\n\nسواء بتشتغل على اللابتوب، بتسوق، أو حتى بتريح في البيت — الدعامة دي هتخليك دايمًا مرتاح ورقبتك في أمان 💪\n منتج عملي، خفيف، وسهل الاستخدام لأي حد بيعاني من ألم الرقبة أو الكتف.",
    "descriptionHtml": "<strong>مخدة مساج 3 طوابق </strong><br>💆‍♂️ <strong>دعامة رقبة هوائية قابلة للنفخ – راحة فورية للرقبة والكتف</strong><br><br>✅ <strong>المقدمة:</strong><br>لو رقبتك بتوجعك من الشغل، المذاكرة، أو القعدة قدام الكمبيوتر لفترات طويلة، المنتج ده هيبقى المنقذ بتاعك! دعامة الرقبة الهوائية بتديك راحة سريعة وبتفك الشد في عضلات الرقبة والكتف كأنك عملت جلسة علاج طبيعي في البيت.<br><br>🌟 <strong>المميزات:</strong><br>✔️ <strong>قابلة للنفخ:</strong> تقدر تتحكم في درجة النفخ اللي تريحك عن طريق المضخة المرفقة.<br><ul><li><br></li></ul>✔️ <strong>تصميم مريح ومتين:</strong> معمول بخامات ناعمة ومريحة على الجلد، ومناسب لكل الأعمار.<br><ul><li><br></li></ul>✔️ <strong>تخفيف الألم فورًا:</strong> بترفع الرقبة بلُطف وبتقلل الضغط على الفقرات العنقية.<br><ul><li><br></li></ul>✔️ <strong>قابلة للتعديل:</strong> تقدر تزبط المقاس حسب حجم رقبتك بسهولة.<br><ul><li><br></li></ul>✔️ <strong>مناسبة للسفر:</strong> خفيفة، سهلة الطي، وتقدر تاخدها معاك في أي مكان.<br><ul><li><br></li></ul>✔️ <strong>تحسين الوضعية:</strong> بتساعدك تقعد أو تقف بطريقة صحية من غير ما تحس بوجع أو إجهاد.<br><ul><li><br></li></ul><br><strong>🎯 الخلاصة:</strong><br>سواء بتشتغل على اللابتوب، بتسوق، أو حتى بتريح في البيت — الدعامة دي هتخليك دايمًا مرتاح ورقبتك في أمان 💪<br> منتج عملي، خفيف، وسهل الاستخدام لأي حد بيعاني من ألم الرقبة أو الكتف.",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "مخدة الرقبه الهوائية خامتها ايه ؟",
        "aHtml": "الغطاء الخارجي (السطح الملامس للجلد): مصنوع من قماش الشامواه الناعم<br>الطبقات الداخلية النفخ: مصنوعة من المطاط"
      }
    ],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "243",
    "name": "جهاز التمدد واللياقة المتكامل",
    "slug": "جهاز-التمدد-واللياقة-المتكامل",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%AA%D9%85%D8%AF%D8%AF-%D9%88%D8%A7%D9%84%D9%84%D9%8A%D8%A7%D9%82%D8%A9-%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%A7%D9%85%D9%84",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 950,
    "oldPrice": 1200,
    "image": "assets/media/fb9afc5cd8ab.webp",
    "images": [
      "assets/media/fb9afc5cd8ab.webp",
      "assets/media/6d21c58350b7.webp",
      "assets/media/fa0c504d6335.webp",
      "assets/media/f36776a1ac4f.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🏋️ جهاز التمدد واللياقة المتكامل حوّل أي مكان في بيتك لمساحة تمرين متكاملة مع جهاز التمدد واللياقة المتكامل، المصمم لمساعدتك على تمارين...",
    "descriptionText": "🏋️ جهاز التمدد واللياقة المتكامل\n\nحوّل أي مكان في بيتك لمساحة تمرين متكاملة مع جهاز التمدد واللياقة المتكامل، المصمم لمساعدتك على تمارين التمدد، تقوية العضلات، تحسين المرونة وتنشيط عضلات الجسم بالكامل.\n\nبفضل تصميمه المتعدد الاستخدامات، يمكنك أداء مجموعة متنوعة من التمارين باستخدام جهاز واحد، بدون الحاجة إلى عدة أجهزة رياضية تشغل مساحة كبيرة.\n\n💪 تمارين متنوعة في جهاز واحد\nتمارين التمدد وتحسين المرونة.\n\nتمارين تساعد على تنشيط عضلات البطن.\n\nتمارين مقاومة للذراعين والجزء العلوي من الجسم.\n\nتمارين شد وتقوية باستخدام حبال المقاومة.\n\nإمكانية تنويع التمارين بما يناسب مستوى لياقتك وهدفك.\n\n⭐ تصميم عملي ومتعدد الاستخدامات\nيأتي الجهاز بمنصة مخصصة للقدمين مع مقبض تمدد أمامي يساعدك أثناء أداء تمارين التمدد المختلفة، بالإضافة إلى حبال مقاومة بمقابض مريحة لتمارين الجزء العلوي من الجسم.\n\nكما يأتي الجهاز مع عداد رقمي منفصل قابل للتركيب لمتابعة التمرين بشكل أكثر تنظيمًا.\n\n🏠 مثالي للتمرين في المنزل\nبدلًا من شراء عدة أجهزة مختلفة، يجمع لك الجهاز أكثر من نوع من التمارين في تصميم واحد عملي، مما يجعله مناسبًا للتمرين في المنزل دون الحاجة إلى مساحة كبيرة.\n\n📦 محتويات العلبة\nجهاز التمدد واللياقة المتكامل.\n\nمقبض التمدد الأمامي.\n\nحبال مقاومة.\n\nعدد 2 مقبض للتمارين.\n\nعداد رقمي منفصل قابل للتركيب.\n\nدليل الاستخدام.\n\nجهاز واحد… تمارين متعددة لبناء جسم أكثر نشاطًا ومرونة.",
    "descriptionHtml": "<strong>🏋️ جهاز التمدد واللياقة المتكامل</strong><br><br><strong>حوّل أي مكان في بيتك لمساحة تمرين متكاملة مع جهاز التمدد واللياقة المتكامل، المصمم لمساعدتك على تمارين التمدد، تقوية العضلات، تحسين المرونة وتنشيط عضلات الجسم بالكامل.</strong><br><br><strong>بفضل تصميمه المتعدد الاستخدامات، يمكنك أداء مجموعة متنوعة من التمارين باستخدام جهاز واحد، بدون الحاجة إلى عدة أجهزة رياضية تشغل مساحة كبيرة.</strong><br><br><strong>💪 تمارين متنوعة في جهاز واحد</strong><br><strong>تمارين التمدد وتحسين المرونة.</strong><br><ul><li><br></li></ul><strong>تمارين تساعد على تنشيط عضلات البطن.</strong><br><ul><li><br></li></ul><strong>تمارين مقاومة للذراعين والجزء العلوي من الجسم.</strong><br><ul><li><br></li></ul><strong>تمارين شد وتقوية باستخدام حبال المقاومة.</strong><br><ul><li><br></li></ul><strong>إمكانية تنويع التمارين بما يناسب مستوى لياقتك وهدفك.</strong><br><ul><li><br></li></ul><strong>⭐ تصميم عملي ومتعدد الاستخدامات</strong><br><strong>يأتي الجهاز بمنصة مخصصة للقدمين مع مقبض تمدد أمامي يساعدك أثناء أداء تمارين التمدد المختلفة، بالإضافة إلى حبال مقاومة بمقابض مريحة لتمارين الجزء العلوي من الجسم.</strong><br><br><strong>كما يأتي الجهاز مع عداد رقمي منفصل قابل للتركيب لمتابعة التمرين بشكل أكثر تنظيمًا.</strong><br><br><strong>🏠 مثالي للتمرين في المنزل</strong><br><strong>بدلًا من شراء عدة أجهزة مختلفة، يجمع لك الجهاز أكثر من نوع من التمارين في تصميم واحد عملي، مما يجعله مناسبًا للتمرين في المنزل دون الحاجة إلى مساحة كبيرة.</strong><br><br><strong>📦 محتويات العلبة</strong><br><strong>جهاز التمدد واللياقة المتكامل.</strong><br><ul><li><br></li></ul><strong>مقبض التمدد الأمامي.</strong><br><ul><li><br></li></ul><strong>حبال مقاومة.</strong><br><ul><li><br></li></ul><strong>عدد 2 مقبض للتمارين.</strong><br><ul><li><br></li></ul><strong>عداد رقمي منفصل قابل للتركيب.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>جهاز واحد… تمارين متعددة لبناء جسم أكثر نشاطًا ومرونة.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "242",
    "name": "ماكينة التنعيم 3x1",
    "slug": "ماكينة-التنعيم-3x1",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D8%AA%D9%86%D8%B9%D9%8A%D9%85-3x1",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 396,
    "oldPrice": 800,
    "image": "assets/media/2babbf5d4ce3.webp",
    "images": [
      "assets/media/2babbf5d4ce3.webp",
      "assets/media/2f208db27027.webp"
    ],
    "brand": "كيمى",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🌴🌴🌴🌴ماكينة حلاقة 3x1 🌴🌴🌴 الموس و الشفرات بتسببلك تهيج للجلد وإحمرار؟! بتدفع فلوس كتير عند الحلاق ماكينة حلاقة 🔥 3 في 1 K ، هتساعدك تحلق...",
    "descriptionText": "🌴🌴🌴🌴ماكينة حلاقة 3x1 🌴🌴🌴 الموس و الشفرات بتسببلك تهيج للجلد وإحمرار؟! بتدفع فلوس كتير عند الحلاق ماكينة حلاقة 🔥 3 في 1 K ، هتساعدك تحلق بسهولة من غير حساسية للبشرة ولا احمرار للجلد. 🌴المميزات 💥الماكينة 3×1 لان معاها 3 رؤوس ( تدريج - تنعيم - الأنف و الأذن) 💥الماكينة معاها الزيت بتاع الرؤوس. 💥الماكينة معاها فرشة لتنضيف الرؤوس. 💥الماكينة بتشتغل ببطارية قابلة للشحن. 💥الماكينة خفيفة الوزن مش هتوجع أيدك. 🌴الوصف الموتور : 3 واط. الماركة:- \nVgr -210 \nكيمي رقم الموديل: Kemei KM-6558 🌴\n\nمحتوى العبوة 1× ماكينة 1× رأس تدريج 1× رأس تنعيم 1× رأس الأنف و الأذن 1×زجاجة زيت 1× فرشة للتنضيف. 🌴كيفية الأستخدام : بتغير رأس الماكينة عن طريق لف الرأس بحركة دائرية و ركب الرأس اللي عاوزها عن طريق الحركة الدائرية.",
    "descriptionHtml": "🌴🌴🌴🌴ماكينة حلاقة 3x1 🌴🌴🌴 الموس و الشفرات بتسببلك تهيج للجلد وإحمرار؟! بتدفع فلوس كتير عند الحلاق ماكينة حلاقة 🔥 3 في 1 K ، هتساعدك تحلق بسهولة من غير حساسية للبشرة ولا احمرار للجلد. 🌴المميزات 💥الماكينة 3×1 لان معاها 3 رؤوس ( تدريج - تنعيم - الأنف و الأذن) 💥الماكينة معاها الزيت بتاع الرؤوس. 💥الماكينة معاها فرشة لتنضيف الرؤوس. 💥الماكينة بتشتغل ببطارية قابلة للشحن. 💥الماكينة خفيفة الوزن مش هتوجع أيدك. 🌴الوصف الموتور : 3 واط. <strong>الماركة</strong>:- <br><strong>Vgr -210 </strong><br><strong>كيمي رقم الموديل: Kemei KM-6558 🌴</strong><br><br>محتوى العبوة 1× ماكينة 1× رأس تدريج 1× رأس تنعيم 1× رأس الأنف و الأذن 1×زجاجة زيت 1× فرشة للتنضيف. 🌴كيفية الأستخدام : بتغير رأس الماكينة عن طريق لف الرأس بحركة دائرية و ركب الرأس اللي عاوزها عن طريق الحركة الدائرية.",
    "variants": [
      {
        "label": "كيمي",
        "price": 396,
        "available": true,
        "sku": "66ae540a10520799a922fa01"
      },
      {
        "label": "Vgr",
        "price": 414,
        "available": true,
        "sku": "68b60f156422f463ee70df9c"
      }
    ],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "241",
    "name": "ماكينة التنعيم النسائيه كيمي 3024",
    "slug": "ماكينة-التنعيم-النسائيه-كيمي-3024",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D8%AA%D9%86%D8%B9%D9%8A%D9%85-%D8%A7%D9%84%D9%86%D8%B3%D8%A7%D8%A6%D9%8A%D9%87-%D9%83%D9%8A%D9%85%D9%8A-3024",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 610,
    "oldPrice": null,
    "image": "assets/media/5fdf89b2bf8a.webp",
    "images": [
      "assets/media/5fdf89b2bf8a.webp",
      "assets/media/da3ed4452e24.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة الحلاقة 4 في 1 من كيمي KM-3024 الحل السحري لكل احتياجاتك: مزيل الشعر بسهولة للجسم. تشذيب الحواجب بدقة. قص الشعر الزائد في الأنف...",
    "descriptionText": "ماكينة الحلاقة 4 في 1 من كيمي KM-3024\n\nالحل السحري لكل احتياجاتك: مزيل الشعر بسهولة للجسم. \nتشذيب الحواجب بدقة.\n قص الشعر الزائد في الأنف بكل أمان\n. حلاقة مريحة وسلسة للبشرة.\n بتصميم عملي وشيك،\n سهل الاستخدام ومناسب لكل ست بتحب تهتم بنفسها.\n الماكينة دي مش بس عملية، لكن كمان توفرلك نتيجة احترافية من غير تعب.\n دلوقتي مفيش أعذار، جمالك يستاهل العناية دي!",
    "descriptionHtml": "<strong>ماكينة الحلاقة 4 في 1 من كيمي KM-3024</strong><br><br><strong>الحل السحري لكل احتياجاتك: مزيل الشعر بسهولة للجسم. </strong><br><strong>تشذيب الحواجب بدقة.</strong><br><strong> قص الشعر الزائد في الأنف بكل أمان</strong><br><strong>. حلاقة مريحة وسلسة للبشرة.</strong><br><strong> بتصميم عملي وشيك،</strong><br><strong> سهل الاستخدام ومناسب لكل ست بتحب تهتم بنفسها.</strong><br><strong> الماكينة دي مش بس عملية، لكن كمان توفرلك نتيجة احترافية من غير تعب.</strong><br><strong> دلوقتي مفيش أعذار، جمالك يستاهل العناية دي! </strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "240",
    "name": "جهاز تنعيم القدم الكهربائي",
    "slug": "جهاز-تنعيم-القدم-الكهربائي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D9%86%D8%B9%D9%8A%D9%85-%D8%A7%D9%84%D9%82%D8%AF%D9%85-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 450,
    "oldPrice": null,
    "image": "assets/media/7ef894ea9533.webp",
    "images": [
      "assets/media/7ef894ea9533.webp",
      "assets/media/182d30447ef3.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز تنعيم القدم الأصلي 🌟 لأن قدميكِ تستحقان الأفضل 🌟 تألقي بأقدام ناعمة ومثالية مع جهاز تقشير الجلد الميت الفاخر. نحن نقدم لكِ أداة تج...",
    "descriptionText": "جهاز تنعيم القدم الأصلي 🌟 لأن قدميكِ تستحقان الأفضل 🌟 تألقي بأقدام ناعمة ومثالية مع جهاز تقشير الجلد الميت الفاخر. نحن نقدم لكِ أداة تجمع بين الأناقة والفعالية، لتنعمي بتجربة عناية لا مثيل لها. ✨ تصميم راقٍ ومتميز ✨ نتائج فورية واحترافية ✨ مثالي للعناية الفاخرة بالقدمين امنحي نفسكِ تجربة العناية التي تستحقينها واكتشفي سر الأقدام الناعمة والمخملية.",
    "descriptionHtml": "جهاز تنعيم القدم الأصلي 🌟 لأن قدميكِ تستحقان الأفضل 🌟 تألقي بأقدام ناعمة ومثالية مع جهاز تقشير الجلد الميت الفاخر. نحن نقدم لكِ أداة تجمع بين الأناقة والفعالية، لتنعمي بتجربة عناية لا مثيل لها. ✨ تصميم راقٍ ومتميز ✨ نتائج فورية واحترافية ✨ مثالي للعناية الفاخرة بالقدمين امنحي نفسكِ تجربة العناية التي تستحقينها واكتشفي سر الأقدام الناعمة والمخملية.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "239",
    "name": "جهاز إزالة الشعر فلاوليس",
    "slug": "جهاز-إزالة-الشعر-فلاوليس",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D9%81%D9%84%D8%A7%D9%88%D9%84%D9%8A%D8%B3",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 450,
    "oldPrice": null,
    "image": "assets/media/527efbb4854b.webp",
    "images": [
      "assets/media/527efbb4854b.webp",
      "assets/media/608d7f4e0fee.webp"
    ],
    "brand": "فلاويس",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز فلاوليس برونز 2×1🙈💜💜 لإزالة شعر الوجه والحواجب ✨💃 قلم علي شكل روج انيق سهل الاستخدام ولا تعب ولا مجهود ❤️ ازاله الشعر فى ثوانى و ب...",
    "descriptionText": "جهاز فلاوليس برونز 2×1🙈💜💜 لإزالة شعر الوجه والحواجب ✨💃 قلم علي شكل روج انيق سهل الاستخدام ولا تعب ولا مجهود ❤️ ازاله الشعر فى ثوانى و بأ الجهاز بيضعف جذور الشعر ف الحاجب وكل مره الشعر بيطلع اضعف من اللي قبله.❤️ بدون استعمال وسائل مؤلمة لازالة الشعر الزائد وبدون تهيج الجلد يمكنكم التخلص من الشعر الزائد بشكل نهائي 100% الجهاز بحجم احمر الشفاه ينظف الشعر الزائد بدون لمس الطبقة الحساسة للجلد يمكنكم من الحصول على مظهر رائع بدون تهيج للجلد ❤️ ❤️يعنى لا حساسية ولا حبوب ❤️ محتوي العلبة:- قلم فلاوليس الوجه😍 وصلة يو اس بي ❤️ فرشاة للتنظيف❤️",
    "descriptionHtml": "جهاز فلاوليس برونز 2×1🙈💜💜 لإزالة شعر الوجه والحواجب ✨💃 قلم علي شكل روج انيق سهل الاستخدام ولا تعب ولا مجهود ❤️ ازاله الشعر فى ثوانى و بأ الجهاز بيضعف جذور الشعر ف الحاجب وكل مره الشعر بيطلع اضعف من اللي قبله.❤️ بدون استعمال وسائل مؤلمة لازالة الشعر الزائد وبدون تهيج الجلد يمكنكم التخلص من الشعر الزائد بشكل نهائي 100% الجهاز بحجم احمر الشفاه ينظف الشعر الزائد بدون لمس الطبقة الحساسة للجلد يمكنكم من الحصول على مظهر رائع بدون تهيج للجلد ❤️ ❤️يعنى لا حساسية ولا حبوب ❤️ �محتوي العلبة:- �قلم فلاوليس الوجه😍 �وصلة يو اس بي ❤️ �فرشاة للتنظيف❤️",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "الجهاز شغال بنظام؟",
        "aHtml": "ملاقيط"
      }
    ],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "238",
    "name": "جهاز تنظيف وإزالة دهون البشرة",
    "slug": "جهاز-تنظيف-وإزالة-دهون-البشرة",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D9%88%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%AF%D9%87%D9%88%D9%86-%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%D8%A9",
    "category": "",
    "categoryIds": [],
    "price": 499,
    "oldPrice": null,
    "image": "assets/media/42ca51e15e93.webp",
    "images": [
      "assets/media/42ca51e15e93.webp",
      "assets/media/3191ea5f291f.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز تنظيف وإزالة دهون البشرة بتقنية الاهتزاز: سهولة الاستخدام والتنظيف: احصلي على بشرة نظيفة ومشرقة بفضل هذا الجهاز، الذي يساعدك في ال...",
    "descriptionText": "جهاز تنظيف وإزالة دهون البشرة بتقنية الاهتزاز: سهولة الاستخدام والتنظيف: احصلي على بشرة نظيفة ومشرقة بفضل هذا الجهاز، الذي يساعدك في التخلص من الدهون المتراكمة على البشرة بسهولة. توفير الوقت والمال: استمتعي بتجربة تنظيف احترافية في منزلك بدلاً من الذهاب إلى صالونات التجميل، مما يضمن توفير المال والوقت. وظائف متعددة: تنظيف البشرة بعمق. تغذية وترطيب البشرة. رفع وشد الجلد لتحسين مظهره. نتائج فعّالة: مناسب لجميع أنواع البشرة ويعمل على إزالة الجلد الميت والدهون، مما يترك بشرتك ناعمة ونضرة.",
    "descriptionHtml": "جهاز تنظيف وإزالة دهون البشرة بتقنية الاهتزاز: سهولة الاستخدام والتنظيف: احصلي على بشرة نظيفة ومشرقة بفضل هذا الجهاز، الذي يساعدك في التخلص من الدهون المتراكمة على البشرة بسهولة. توفير الوقت والمال: استمتعي بتجربة تنظيف احترافية في منزلك بدلاً من الذهاب إلى صالونات التجميل، مما يضمن توفير المال والوقت. وظائف متعددة: تنظيف البشرة بعمق. تغذية وترطيب البشرة. رفع وشد الجلد لتحسين مظهره. نتائج فعّالة: مناسب لجميع أنواع البشرة ويعمل على إزالة الجلد الميت والدهون، مما يترك بشرتك ناعمة ونضرة.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "89",
      "244",
      "243",
      "242"
    ]
  },
  {
    "id": "237",
    "name": "أداة تصفيف الشعر متعددة الوظائف 5 في 1",
    "slug": "أداة-تصفيف-الشعر-متعددة-الوظائف-5-في-1",
    "url": "https://sdf.cartiify.store/products/%D8%A3%D8%AF%D8%A7%D8%A9-%D8%AA%D8%B5%D9%81%D9%8A%D9%81-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D9%85%D8%AA%D8%B9%D8%AF%D8%AF%D8%A9-%D8%A7%D9%84%D9%88%D8%B8%D8%A7%D8%A6%D9%81-5-%D9%81%D9%8A-1",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 900,
    "oldPrice": null,
    "image": "assets/media/289ac5a350f9.webp",
    "images": [
      "assets/media/289ac5a350f9.webp",
      "assets/media/6e4d91a3d2b7.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "احصلي على تصفيفة الشعر المثالية مع جهاز تصفيف الشعر الاحترافي 5 في 1! ✨ مزايا الجهاز: ✔️ تصميم متعدد الوظائف: يجمع بين التصفيف والتجفيف...",
    "descriptionText": "احصلي على تصفيفة الشعر المثالية مع جهاز تصفيف الشعر الاحترافي 5 في 1! ✨ مزايا الجهاز: ✔️ تصميم متعدد الوظائف: يجمع بين التصفيف والتجفيف والتمويج والتمليس في جهاز واحد. ✔️ قوة تدفق هواء قوية لتجفيف سريع وفعال. ✔️ رؤوس قابلة للتبديل: استمتعي بتموجات ناعمة، شعر أملس، أو حجم إضافي بكل سهولة. ✔️ تقنية حماية الشعر: يحافظ على صحة الشعر ولمعانه دون تلف. ✔️ تصميم أنيق وخفيف الوزن لسهولة الاستخدام. ✨ اجعلي كل يوم يبدو كأنه موعد في صالون التجميل! اطلبي الآن للحصول على إطلالة مميزة وشعر صحي في كل مرة. ✨ مناسبة لكل أنواع الشعر: بفضل ثلاث سرعات تحكم، يمكنكِ تخصيص الإعدادات لتناسب نوع شعركِ، سواء كان ناعماً، مجعداً، أو كثيفاً. ✨ آمنة للاستخدام: مزودة بتقنية الأيونات السالبة التي تحمي شعركِ من التجعد والكهرباء الساكنة، مما يمنحكِ تصفيفاً آمناً ونتائج مبهرة دون أي ضرر. اختاري الأداة المثالية لشعر صحي ومتألق!",
    "descriptionHtml": "احصلي على تصفيفة الشعر المثالية مع جهاز تصفيف الشعر الاحترافي 5 في 1! ✨ مزايا الجهاز: ✔️ تصميم متعدد الوظائف: يجمع بين التصفيف والتجفيف والتمويج والتمليس في جهاز واحد. ✔️ قوة تدفق هواء قوية لتجفيف سريع وفعال. ✔️ رؤوس قابلة للتبديل: استمتعي بتموجات ناعمة، شعر أملس، أو حجم إضافي بكل سهولة. ✔️ تقنية حماية الشعر: يحافظ على صحة الشعر ولمعانه دون تلف. ✔️ تصميم أنيق وخفيف الوزن لسهولة الاستخدام. ✨ اجعلي كل يوم يبدو كأنه موعد في صالون التجميل! اطلبي الآن للحصول على إطلالة مميزة وشعر صحي في كل مرة. ✨ مناسبة لكل أنواع الشعر: بفضل ثلاث سرعات تحكم، يمكنكِ تخصيص الإعدادات لتناسب نوع شعركِ، سواء كان ناعماً، مجعداً، أو كثيفاً. ✨ آمنة للاستخدام: مزودة بتقنية الأيونات السالبة التي تحمي شعركِ من التجعد والكهرباء الساكنة، مما يمنحكِ تصفيفاً آمناً ونتائج مبهرة دون أي ضرر. اختاري الأداة المثالية لشعر صحي ومتألق!",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "الجهاز كام وات؟",
        "aHtml": "1000w"
      },
      {
        "q": "الحرارة",
        "aHtml": "<strong>1. المستوى المنخفض (1): حرارة هادئة (حوالي 40°C - 50°C) لتثبيت التسريحة.</strong><br><strong>2. المستوى المتوسط (2): حرارة متوسطة (70°C - 80°C) لتجفيف الشعر المبلل.</strong><br><strong>3. المستوى العالي (3): أعلى حرارة (90°C - 100°C) للفرد السريع وتشكيل \"الكيرلي\".</strong>"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "236",
    "name": "(باندل 3 قطع ) حزام جلد طبيعي",
    "slug": "باندل-3-قطع-حزام-جلد-طبيعي",
    "url": "https://sdf.cartiify.store/products/%D8%A8%D8%A7%D9%86%D8%AF%D9%84-3-%D9%82%D8%B7%D8%B9-%D8%AD%D8%B2%D8%A7%D9%85-%D8%AC%D9%84%D8%AF-%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 750,
    "oldPrice": 900,
    "image": "assets/media/9c9311921fc1.webp",
    "images": [
      "assets/media/9c9311921fc1.webp",
      "assets/media/6bd480e7dd64.webp",
      "assets/media/5867eeaed87b.webp",
      "assets/media/1b0efe1814c0.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "عرض ثلاثة قطع حزام جلد طبيعى ( جملي - اسود - بني ) حزام رجالي طبيعي مُصنع يدويا عالي الجوده، من الجلد البقري، مقاس 135 سم حزام 130 سم و...",
    "descriptionText": "عرض ثلاثة قطع حزام جلد طبيعى \n\n ( جملي - اسود - بني ) حزام رجالي طبيعي مُصنع يدويا عالي الجوده، من الجلد البقري، \n\n مقاس 135 سم حزام 130 سم وتوكه 5 سم الحزام إجمالي 135 سم حواف ليزر، عرض 3.5 سم\n\n مميز يناسب الكلاسيك والكاچوال، توكه متينة معدن مصممه خصيصا ضد التآكل والصدأ",
    "descriptionHtml": "<strong>عرض ثلاثة قطع حزام جلد طبيعى </strong><br><br><strong> ( جملي - اسود - بني ) حزام رجالي طبيعي مُصنع يدويا عالي الجوده، من الجلد البقري، </strong><br><ul><li><br><br></li></ul><strong> مقاس 135 سم حزام 130 سم وتوكه 5 سم الحزام إجمالي 135 سم حواف ليزر، عرض 3.5 سم</strong><br><ul><li><br></li></ul><br><strong> مميز يناسب الكلاسيك والكاچوال، توكه متينة معدن مصممه خصيصا ضد التآكل والصدأ </strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "234",
    "name": "جهاز العناية بالأظافر",
    "slug": "جهاز-العناية-بالأظافر",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%A3%D8%B8%D8%A7%D9%81%D8%B1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 350,
    "oldPrice": null,
    "image": "assets/media/58b94b856fa4.webp",
    "images": [
      "assets/media/58b94b856fa4.webp",
      "assets/media/8b2c8c696bd9.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتدور على طريقة سهلة وآمنة تهتم بيها بأظافرك في البيت، الجهاز ده هيبقى الحل الأمثل ليك! ✅ المميزات: فيه إضاءة LED عشان تشوف كويس أثن...",
    "descriptionText": "لو بتدور على طريقة سهلة وآمنة تهتم بيها بأظافرك في البيت، الجهاز ده هيبقى الحل الأمثل ليك! ✅ المميزات: فيه إضاءة LED عشان تشوف كويس أثناء الاستخدام بيجي مع 4 رؤوس مختلفة قابلة للتبديل حسب الحاجة (برد – تلميع – تنظيف) تصميم مريح وسهل الاستخدام مناسب للباديكير والمناكير آمن وناعم حتى على الأظافر الحساسة بيشتغل بالكهربا 📦 محتوى العلبة: الجهاز الكهربائي للعناية بالأظافر 4 رؤوس مختلفة دليل استخدام العلبة شيك وبتنفع كهدية",
    "descriptionHtml": "لو بتدور على طريقة سهلة وآمنة تهتم بيها بأظافرك في البيت، الجهاز ده هيبقى الحل الأمثل ليك! ✅ المميزات: فيه إضاءة LED عشان تشوف كويس أثناء الاستخدام بيجي مع 4 رؤوس مختلفة قابلة للتبديل حسب الحاجة (برد – تلميع – تنظيف) تصميم مريح وسهل الاستخدام مناسب للباديكير والمناكير آمن وناعم حتى على الأظافر الحساسة بيشتغل بالكهربا 📦 محتوى العلبة: الجهاز الكهربائي للعناية بالأظافر 4 رؤوس مختلفة دليل استخدام العلبة شيك وبتنفع كهدية",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "233",
    "name": "مشط تصفيف الشعر الحراري",
    "slug": "مشط-تصفيف-الشعر-الحراري",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%B7-%D8%AA%D8%B5%D9%81%D9%8A%D9%81-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D9%8A",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 450,
    "oldPrice": null,
    "image": "assets/media/5ce8965067ac.webp",
    "images": [
      "assets/media/5ce8965067ac.webp",
      "assets/media/00767f303c85.webp",
      "assets/media/187e6d770771.webp",
      "assets/media/df970223831e.webp",
      "assets/media/cbde752a36a3.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتدوري على جهاز يوفرلك وقتك ومجهودك في تصفيف شعرك، يبقى المشط الكهربا ده هو الحل! بيجمع بين فرد الشعر وكمان عمل كيرلي ناعم، في جهاز...",
    "descriptionText": "لو بتدوري على جهاز يوفرلك وقتك ومجهودك في تصفيف شعرك، يبقى المشط الكهربا ده هو الحل! بيجمع بين فرد الشعر وكمان عمل كيرلي ناعم، في جهاز واحد سهل الاستخدام وسريع السخونة. شكله شيك وخفيف، وهيبقى رفيقك في البيت والسفر. ✅ \n\nالمواصفات: القدرة: 30 وات الجهد: 110-240 فولت درجة الحرارة: قابلة للتعديل حسب نوع شعرك السلك: بيلف 360 درجة علشان السهولة المادة: سيراميك لتوزيع الحرارة بالتساوي مفيهوش بطارية – بيشتغل على الكهربا على طول 🌟\n\n المميزات: 2 في 1: فرد وكيرلي في نفس الوقت بيسخن بسرعة فهيوفرلك وقت مناسب لكل أنواع الشعر حتى الشعر الإفريقي سهل الحمل والتنقل آمن على الشعر ومبيحرقوش تصميم مريح وعملي جداً 📦 \n\nمحتوى العبوة: مشط كهربائي 2 في 1 دليل استخدام بسيط وسهل",
    "descriptionHtml": "لو بتدوري على جهاز يوفرلك وقتك ومجهودك في تصفيف شعرك، يبقى المشط الكهربا ده هو الحل! بيجمع بين فرد الشعر وكمان عمل كيرلي ناعم، في جهاز واحد سهل الاستخدام وسريع السخونة. شكله شيك وخفيف، وهيبقى رفيقك في البيت والسفر. ✅ <br><br>المواصفات: القدرة: 30 وات الجهد: 110-240 فولت درجة الحرارة: قابلة للتعديل حسب نوع شعرك السلك: بيلف 360 درجة علشان السهولة المادة: سيراميك لتوزيع الحرارة بالتساوي مفيهوش بطارية – بيشتغل على الكهربا على طول 🌟<br><br> المميزات: 2 في 1: فرد وكيرلي في نفس الوقت بيسخن بسرعة فهيوفرلك وقت مناسب لكل أنواع الشعر حتى الشعر الإفريقي سهل الحمل والتنقل آمن على الشعر ومبيحرقوش تصميم مريح وعملي جداً 📦 <br><br>محتوى العبوة: مشط كهربائي 2 في 1 دليل استخدام بسيط وسهل",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "الحراره.",
        "aHtml": "Temperature: about 120°C ±10°C<br><br>🔹 بمعنى أن المشط يسخن إلى حوالي 120 درجة مئوية (زائد أو ناقص 10 درجات)"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "232",
    "name": "جهاز تسخين الشمع wax pro",
    "slug": "جهاز-تسخين-الشمع-wax-pro",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D8%B3%D8%AE%D9%8A%D9%86-%D8%A7%D9%84%D8%B4%D9%85%D8%B9-wax-pro",
    "category": "2",
    "categoryIds": [
      "2",
      "3"
    ],
    "price": 480,
    "oldPrice": 600,
    "image": "assets/media/650a1d465194.webp",
    "images": [
      "assets/media/650a1d465194.webp",
      "assets/media/3884974ad1c0.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "سنه",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ جهاز تسخين الشمع New Pro-Wax100 – لمسة احترافية في العناية بجمالك! ✨ احصلي على تجربة إزالة شعر ناعمة ومريحة مع جهاز تسخين الشمع New P...",
    "descriptionText": "✨ جهاز تسخين الشمع New Pro-Wax100 – لمسة احترافية في العناية بجمالك! ✨ احصلي على تجربة إزالة شعر ناعمة ومريحة مع جهاز تسخين الشمع New Pro-Wax100 المصمم خصيصًا للاستخدام الاحترافي والمنزلي. مثالي لجميع أنواع الشمع (الشمع الصلب، الشمع الكريمي، حبيبات الشمع)، ليمنحك نتائج صالونات التجميل وأنتِ في راحة منزلك. 💡 المميزات: 🔥 تسخين سريع وفعال: يتحكم بدرجات الحرارة (من منخفضة إلى عالية) لتناسب جميع أنواع الشمع. 🪙 حاوية ألمنيوم إضافية: سهلة التنظيف ومناسبة للاستخدام المتكرر. 👀 غطاء شفاف: لمراقبة ذوبان الشمع دون فتح الغطاء، ما يمنع التلوث ويوفر الوقت. ✅ سهل الاستخدام: زر تشغيل وإيقاف وتحكم بدرجة الحرارة بلمسة واحدة. 💼 مناسب للاستخدام المهني والمنزلي. اختاري New Pro-Wax100 لتحصلي على بشرة ناعمة كالحرير وراحة لا تضاهى. مثالي لجلسات إزالة الشعر في المنزل أو في صالون التجميل!",
    "descriptionHtml": "✨ جهاز تسخين الشمع New Pro-Wax100 – لمسة احترافية في العناية بجمالك! ✨ احصلي على تجربة إزالة شعر ناعمة ومريحة مع جهاز تسخين الشمع New Pro-Wax100 المصمم خصيصًا للاستخدام الاحترافي والمنزلي. مثالي لجميع أنواع الشمع (الشمع الصلب، الشمع الكريمي، حبيبات الشمع)، ليمنحك نتائج صالونات التجميل وأنتِ في راحة منزلك. 💡 المميزات: 🔥 تسخين سريع وفعال: يتحكم بدرجات الحرارة (من منخفضة إلى عالية) لتناسب جميع أنواع الشمع. 🪙 حاوية ألمنيوم إضافية: سهلة التنظيف ومناسبة للاستخدام المتكرر. 👀 غطاء شفاف: لمراقبة ذوبان الشمع دون فتح الغطاء، ما يمنع التلوث ويوفر الوقت. ✅ سهل الاستخدام: زر تشغيل وإيقاف وتحكم بدرجة الحرارة بلمسة واحدة. 💼 مناسب للاستخدام المهني والمنزلي. اختاري New Pro-Wax100 لتحصلي على بشرة ناعمة كالحرير وراحة لا تضاهى. مثالي لجلسات إزالة الشعر في المنزل أو في صالون التجميل!",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "231",
    "name": "جهاز العناية بالبشرة وشد الوجه hifu",
    "slug": "جهاز-العناية-بالبشرة-وشد-الوجه-hifu",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%A8%D8%B4%D8%B1%D8%A9-%D9%88%D8%B4%D8%AF-%D8%A7%D9%84%D9%88%D8%AC%D9%87-hifu",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 600,
    "oldPrice": null,
    "image": "assets/media/dc703b8420d8.webp",
    "images": [
      "assets/media/dc703b8420d8.webp",
      "assets/media/236b549f293e.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "استعيدي نضارة بشرتك في دقايق كل يوم! 🌸 ​لو بتدوري على حل عملي وسريع للتجاعيد وخطوط الرقبة، الجهاز ده هو الحل المثالي ليكي. بيجمع بين أح...",
    "descriptionText": "استعيدي نضارة بشرتك في دقايق كل يوم! 🌸\n​لو بتدوري على حل عملي وسريع للتجاعيد وخطوط الرقبة، الجهاز ده هو الحل المثالي ليكي. بيجمع بين أحدث تقنيات العناية بالبشرة في جهاز واحد وبأقل مجهود:\n​شد ونضارة (EMS): نبضات دقيقة بتعمل مساج لطبقات الجلد العميقة وتشد الترهلات.\n​تجديد الخلايا: إضاءة ملونة مخصصة لتقليل التجاعيد وتوحيد لون البشرة.\n​تقنية الحرارة الذكية: بتفتح المسام وتضاعف استفادتك من منتجات العناية اليومية.\n​عملي ومريح: خفيف جداً، شحنه بيدوم، ومناسب للاستخدام اليومي بدون أي تعقيد.\n​وفري وقتك ومجهودك في جلسات العناية، واطلبيه فوراً! 🛍️",
    "descriptionHtml": "استعيدي نضارة بشرتك في دقايق كل يوم! 🌸<br>​لو بتدوري على حل عملي وسريع للتجاعيد وخطوط الرقبة، الجهاز ده هو الحل المثالي ليكي. بيجمع بين أحدث تقنيات العناية بالبشرة في جهاز واحد وبأقل مجهود:<br>​شد ونضارة (EMS): نبضات دقيقة بتعمل مساج لطبقات الجلد العميقة وتشد الترهلات.<br>​تجديد الخلايا: إضاءة ملونة مخصصة لتقليل التجاعيد وتوحيد لون البشرة.<br>​تقنية الحرارة الذكية: بتفتح المسام وتضاعف استفادتك من منتجات العناية اليومية.<br>​عملي ومريح: خفيف جداً، شحنه بيدوم، ومناسب للاستخدام اليومي بدون أي تعقيد.<br>​وفري وقتك ومجهودك في جلسات العناية، واطلبيه فوراً! 🛍️",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "كم مرحلة",
        "aHtml": "<strong>حسب المكتوب على صورة العلبة، الجهاز فيه ٧ أوضاع تشغيل، من Mode 1 لحد Mode 7</strong>"
      }
    ],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "230",
    "name": "فرشاة فرد الشعر الاحترافية",
    "slug": "فرشاة-فرد-الشعر-الاحترافية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D9%81%D8%B1%D8%AF-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D8%B1%D8%A7%D9%81%D9%8A%D8%A9",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 600,
    "oldPrice": null,
    "image": "assets/media/ba2122f0b1df.webp",
    "images": [
      "assets/media/ba2122f0b1df.webp",
      "assets/media/2306c3dca102.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🔥 فرشاة فرد الشعر الاحترافية – نعومة وانسيابية في دقائق! 🔥 ودّعي السيشوار والمكواة، وجربي الحل الأسرع والأكثر أمانًا لشعر ناعم ولامع! ف...",
    "descriptionText": "🔥 فرشاة فرد الشعر الاحترافية – نعومة وانسيابية في دقائق! 🔥 ودّعي السيشوار والمكواة، وجربي الحل الأسرع والأكثر أمانًا لشعر ناعم ولامع! فرشاة فرد الشعر Hair Straightener Brush بقدرة تسخين تصل حتى 950°F Max، هتفرد شعرك بكفاءة عالية مهما كانت كثافته أو نوعه. 💥 المميزات: 💨 سخونة فائقة لفرد مثالي وسريع. 🌡️ تحكم ذكي في درجة الحرارة لتناسب كل أنواع الشعر. 🧴 تصميم مريح بمشط داخلي يحمي فروة الرأس من الحرارة. 🕒 تسخين سريع – جاهزة للاستخدام في ثواني! 🖐️ أزرار سهلة الاستخدام لتعديل الحرارة بكل سهولة. 👜 خفيفة وسهلة الحمل – مثالية للسفر أو الاستخدام اليومي. ✨ مثالية للشعر المجعد، المموج أو حتى الشعر العادي اللي محتاج لمسة نعومة إضافية. خلي شعرك يلمع بالنعومة... واحصلي على لمسة صالون وأنتِ في البيت 💇‍♀️💖",
    "descriptionHtml": "🔥 فرشاة فرد الشعر الاحترافية – نعومة وانسيابية في دقائق! 🔥 ودّعي السيشوار والمكواة، وجربي الحل الأسرع والأكثر أمانًا لشعر ناعم ولامع! فرشاة فرد الشعر Hair Straightener Brush بقدرة تسخين تصل حتى 950°F Max، هتفرد شعرك بكفاءة عالية مهما كانت كثافته أو نوعه. 💥 المميزات: 💨 سخونة فائقة لفرد مثالي وسريع. 🌡️ تحكم ذكي في درجة الحرارة لتناسب كل أنواع الشعر. 🧴 تصميم مريح بمشط داخلي يحمي فروة الرأس من الحرارة. 🕒 تسخين سريع – جاهزة للاستخدام في ثواني! 🖐️ أزرار سهلة الاستخدام لتعديل الحرارة بكل سهولة. 👜 خفيفة وسهلة الحمل – مثالية للسفر أو الاستخدام اليومي. ✨ مثالية للشعر المجعد، المموج أو حتى الشعر العادي اللي محتاج لمسة نعومة إضافية. خلي شعرك يلمع بالنعومة... واحصلي على لمسة صالون وأنتِ في البيت 💇‍♀️💖",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "تفاصيل المنتج",
        "aHtml": "45w<br>220-240v"
      },
      {
        "q": "أسنان الفرشاة المسؤولة عن تسخين وفرد الشعر مصنوعه من ايه ؟",
        "aHtml": "ألواح سيراميك التورمالين"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "229",
    "name": "جهاز إزالة الشعر الترا سونيك برو",
    "slug": "جهاز-إزالة-الشعر-الترا-سونيك-برو",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AA%D8%B1%D8%A7-%D8%B3%D9%88%D9%86%D9%8A%D9%83-%D8%A8%D8%B1%D9%88",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 650,
    "oldPrice": null,
    "image": "assets/media/4f1ab3a14ce0.webp",
    "images": [
      "assets/media/4f1ab3a14ce0.webp",
      "assets/media/5bb3c2070bcd.webp",
      "assets/media/668f26d49c6b.webp",
      "assets/media/9ad7b9f1dad4.webp",
      "assets/media/09aec8ed89d7.webp"
    ],
    "brand": "الترا سونيك",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز الترا سونيك برو+ ✨ ودّعي الشعر الزايد بكل أمان ✨ دلوقتي مع أداة إزالة الشعر الذكية Skin Protect، هتقدري تخلصي من الشعر الزغير بسهو...",
    "descriptionText": "جهاز الترا سونيك برو+\n\n ✨ ودّعي الشعر الزايد بكل أمان ✨ \n\nدلوقتي مع أداة إزالة الشعر الذكية Skin Protect، هتقدري تخلصي من الشعر الزغير بسهولة ومن غير ما تجرحي بشرتك، بفضل الحماية المدمجة والشفرة اللطيفة. 💗 مميزات هتحبيها: آمنة على البشرة وحماية كاملة من الخدوش. درجتين تحكّمي فيهم حسب راحتك وحساسية بشرتك. تصميم أنيق وخفيف، تقدري تاخديه معاكي في أي مكان. 💆‍♀️ نضارة، نعومة، وأمان… في أداة واحدة! ------------------- عملية وخفيفة، هتديكي حلاقة ناعمة وسريعة من غير مجهود، وكمان سهلة الاستخدام في أي وقت وأي مكان. المواصفات: موديل: Y-T01A لون: بينك أنيق شحن USB تصميم مدمج وخفيف الوزن المميزات: مستويين للتحكم في شدة الحلاقة حلاقة ناعمة وسلسة رأس قابل للتغيير شفرة قابلة للغسل تقنية الحلاقة بالألترا سونيك مسكة مريحة لليد محتوى العبوة: ماكينة الحلاقة الترا سونيك برو+ 2 رؤوس حلاقة بديلة كابل شحن USB دليل استخدام",
    "descriptionHtml": "<strong>جهاز الترا سونيك برو+</strong><br><br> <strong>✨ ودّعي الشعر الزايد بكل أمان ✨ </strong><br><br><strong>دلوقتي مع أداة إزالة الشعر الذكية Skin Protect، هتقدري تخلصي من الشعر الزغير بسهولة ومن غير ما تجرحي بشرتك، بفضل الحماية المدمجة والشفرة اللطيفة. 💗 مميزات هتحبيها: آمنة على البشرة وحماية كاملة من الخدوش. درجتين تحكّمي فيهم حسب راحتك وحساسية بشرتك. تصميم أنيق وخفيف، تقدري تاخديه معاكي في أي مكان. 💆‍♀️ نضارة، نعومة، وأمان… في أداة واحدة! ------------------- عملية وخفيفة، هتديكي حلاقة ناعمة وسريعة من غير مجهود، وكمان سهلة الاستخدام في أي وقت وأي مكان. المواصفات: موديل: Y-T01A لون: بينك أنيق شحن USB تصميم مدمج وخفيف الوزن المميزات: مستويين للتحكم في شدة الحلاقة حلاقة ناعمة وسلسة رأس قابل للتغيير شفرة قابلة للغسل تقنية الحلاقة بالألترا سونيك مسكة مريحة لليد محتوى العبوة: ماكينة الحلاقة الترا سونيك برو+ 2 رؤوس حلاقة بديلة كابل شحن USB دليل استخدام</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "227",
    "name": "جهاز إزالة شعر الوجه والحواجب فلاوليس n1 الملكي",
    "slug": "جهاز-إزالة-شعر-الوجه-والحواجب-فلاوليس-n1-الملكي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D9%88%D8%A7%D9%84%D8%AD%D9%88%D8%A7%D8%AC%D8%A8-%D9%81%D9%84%D8%A7%D9%88%D9%84%D9%8A%D8%B3-n1-%D8%A7%D9%84%D9%85%D9%84%D9%83%D9%8A",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 450,
    "oldPrice": null,
    "image": "assets/media/76afbc24f316.webp",
    "images": [
      "assets/media/76afbc24f316.webp",
      "assets/media/8f8fcf062e26.webp",
      "assets/media/c020ff79b8d0.webp",
      "assets/media/b00fa2129776.webp",
      "assets/media/f58d7b705985.webp",
      "assets/media/78d51864e923.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖 مناسب لكل المناطق: الحواجب،...",
    "descriptionText": "✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖\n\n مناسب لكل المناطق: الحواجب، الوش، الدقن، الدراع، الرجلين، حتى المناخير والأذن 👌\n\n💎 مميزات الجهاز:\n\nصغير وأنيق زي قلم تقدر تحطيه في الشنطة وتستخدميه في أي وقت.\n\nآمن على البشرة الحساسة ومش بيسيب أي أثر أو احمرار.\n\nشحن USB عملي وسهل.\n\nتصميم شيك بالدهبي يدي إحساس بالفخامة.\n\nسهل التنضيف والاستخدام في ثواني.\n\n📌 جهاز واحد هيغنيكي عن أدوات كتير ويخليكي دايمًا جاهزة وشيك في أي وقت ✨",
    "descriptionHtml": "<strong>✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖</strong><br><br><strong> مناسب لكل المناطق: الحواجب، الوش، الدقن، الدراع، الرجلين، حتى المناخير والأذن 👌</strong><br><br><strong>💎 مميزات الجهاز:</strong><br><br>صغير وأنيق زي قلم تقدر تحطيه في الشنطة وتستخدميه في أي وقت.<br><ul><li><br></li></ul>آمن على البشرة الحساسة ومش بيسيب أي أثر أو احمرار.<br><ul><li><br></li></ul>شحن USB عملي وسهل.<br><ul><li><br></li></ul>تصميم شيك بالدهبي يدي إحساس بالفخامة.<br><ul><li><br></li></ul>سهل التنضيف والاستخدام في ثواني.<br><ul><li><br></li></ul><br><strong>📌 جهاز واحد هيغنيكي عن أدوات كتير ويخليكي دايمًا جاهزة وشيك في أي وقت ✨</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "226",
    "name": "طقم المانكير البادكير 16 قطعة",
    "slug": "طقم-المانكير-البادكير-16-قطعة",
    "url": "https://sdf.cartiify.store/products/%D8%B7%D9%82%D9%85-%D8%A7%D9%84%D9%85%D8%A7%D9%86%D9%83%D9%8A%D8%B1-%D8%A7%D9%84%D8%A8%D8%A7%D8%AF%D9%83%D9%8A%D8%B1-16-%D9%82%D8%B7%D8%B9%D8%A9",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 299,
    "oldPrice": null,
    "image": "assets/media/1a4e37d2868b.webp",
    "images": [
      "assets/media/1a4e37d2868b.webp",
      "assets/media/7b7de2690d82.webp",
      "assets/media/347ebd7db33f.webp",
      "assets/media/5bba46c26798.webp",
      "assets/media/25f6d7766779.webp",
      "assets/media/cb65af3e0d15.webp",
      "assets/media/7833e249afd9.webp",
      "assets/media/afd561c743b7.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ طقم العناية بالأظافر 16 في 1 ✨ لو بتحب تهتم بنفسك وتكون شيك على طول، الطقم ده هيبقى رفيقك المثالي 👌 🔹 الطقم فيه كل الأدوات اللي هتحتا...",
    "descriptionText": "✨ طقم العناية بالأظافر 16 في 1 ✨\n\n لو بتحب تهتم بنفسك وتكون شيك على طول، الطقم ده هيبقى رفيقك المثالي 👌\n\n🔹 الطقم فيه كل الأدوات اللي هتحتاجها عشان تهتم بأظافرك سواء لليدين أو الرجلين.\n 🔹 مصنوع من ستانلس ستيل قوي ضد الصدأ، يعيش معاك سنين.\n 🔹 شكله أنيق جدًا وكيس سفر فاخر تقدر تاخده معاك في أي مكان.\n 🔹 مناسب للرجالة والستات، يعني ينفع هدية شيك وعملي في نفس الوقت.\n\n💼 الطقم يحتوي على: مقصات أظافر بأنواع مختلفة، أداة تنظيف، مقص حواجب، قصافة للزوائد، وأدوات كتير للعناية الكاملة.\n\nيعني مش هتحتاج تروح صالون تاني.. كل اللي محتاجه للعناية بنفسك موجود في طقم واحد! 🌟",
    "descriptionHtml": "<strong>✨ طقم العناية بالأظافر 16 في 1 ✨</strong><br><br><strong> لو بتحب تهتم بنفسك وتكون شيك على طول، الطقم ده هيبقى رفيقك المثالي 👌</strong><br><br>🔹 الطقم فيه كل الأدوات اللي هتحتاجها عشان تهتم بأظافرك سواء لليدين أو الرجلين.<br> 🔹 مصنوع من ستانلس ستيل قوي ضد الصدأ، يعيش معاك سنين.<br> 🔹 شكله أنيق جدًا وكيس سفر فاخر تقدر تاخده معاك في أي مكان.<br> 🔹 مناسب للرجالة والستات، يعني ينفع هدية شيك وعملي في نفس الوقت.<br><br><strong>💼 الطقم يحتوي على: مقصات أظافر بأنواع مختلفة، أداة تنظيف، مقص حواجب، قصافة للزوائد، وأدوات كتير للعناية الكاملة.</strong><br><br><strong>يعني مش هتحتاج تروح صالون تاني.. كل اللي محتاجه للعناية بنفسك موجود في طقم واحد! 🌟</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "224",
    "name": "جهاز إزالة شعر الوجه -face hair remover",
    "slug": "جهاز-إزالة-شعر-الوجه-face-hair-remover",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%88%D8%AC%D9%87-face-hair-remover",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 399,
    "oldPrice": null,
    "image": "assets/media/9a18af6d8969.webp",
    "images": [
      "assets/media/9a18af6d8969.webp",
      "assets/media/189339a86a03.webp",
      "assets/media/65b2f730ddc4.webp",
      "assets/media/837228317596.webp",
      "assets/media/9fcb7c312820.webp",
      "assets/media/2d731fac0b49.webp",
      "assets/media/b2f1333d93ba.webp",
      "assets/media/16beb6cf0dfb.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖 مناسب لكل انواع البشره 👌 💎 م...",
    "descriptionText": "✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖\n\n مناسب لكل انواع البشره 👌\n\n💎 مميزات الجهاز:\n\nصغير وأنيق زي قلم تقدر تحطيه في الشنطة وتستخدميه في أي وقت.\n\nآمن على البشرة الحساسة ومش بيسيب أي أثر أو احمرار.\n\nشحن USB عملي وسهل.\n\nتصميم شيك يدي إحساس بالفخامة.\n\nسهل التنضيف والاستخدام في ثواني.\n\n📌 جهاز واحد هيغنيكي عن أدوات كتير ويخليكي دايمًا جاهزة وشيك في أي وقت ✨",
    "descriptionHtml": "<strong>✨ دلوقتي تقدري تعملي إزالة شعر سريعة وفعّالة من غير وجع ولا فوضى مع جهاز إزالة الشعر المتعدد الاستخدامات 💖</strong><br><br><strong> مناسب لكل انواع البشره 👌</strong><br><br><strong>💎 مميزات الجهاز:</strong><br><br>صغير وأنيق زي قلم تقدر تحطيه في الشنطة وتستخدميه في أي وقت.<br><ul><li><br></li></ul>آمن على البشرة الحساسة ومش بيسيب أي أثر أو احمرار.<br><ul><li><br></li></ul>شحن USB عملي وسهل.<br><ul><li><br></li></ul>تصميم شيك يدي إحساس بالفخامة.<br><ul><li><br></li></ul>سهل التنضيف والاستخدام في ثواني.<br><ul><li><br></li></ul><br><strong>📌 جهاز واحد هيغنيكي عن أدوات كتير ويخليكي دايمًا جاهزة وشيك في أي وقت ✨</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "223",
    "name": "مكواة فرد الشعر من السيراميك ماركة home gold",
    "slug": "مكواة-فرد-الشعر-من-السيراميك-ماركة-home-gold",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%83%D9%88%D8%A7%D8%A9-%D9%81%D8%B1%D8%AF-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D9%85%D9%86-%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D8%A7%D9%85%D9%8A%D9%83-%D9%85%D8%A7%D8%B1%D9%83%D8%A9-home-gold",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 888,
    "oldPrice": 1200,
    "image": "assets/media/ac436b911acf.webp",
    "images": [
      "assets/media/ac436b911acf.webp",
      "assets/media/c120834e04f2.webp",
      "assets/media/a2938bc4b664.webp",
      "assets/media/ceeb89450e6d.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "تألقي بشعر ناعم كالحرير في دقائق مع مكواة Home Gold الأصلية! ✨ ​هل تبحثين عن المظهر المثالي والشعر الانسيابي دون عناء؟ مكواة فرد الشعر...",
    "descriptionText": "تألقي بشعر ناعم كالحرير في دقائق مع مكواة Home Gold الأصلية! ✨\n\n​هل تبحثين عن المظهر المثالي والشعر الانسيابي دون عناء؟ مكواة فرد الشعر من Home Gold (موديل HG-380) هي رفيقتكِ المثالية للحصول على نتائج صالونات التجميل وأنتِ في منزلك.\n\n​لماذا تختارين مكواة Home Gold HG-380؟\n\n​درجة حرارة احترافية: تصل إلى 750°F، مما يجعلها مثالية لجميع أنواع الشعر، حتى الخشن والمجعد جداً.\n\n​تقنية السيراميك المتقدمة: ألواح سيراميك عالية الجودة تضمن توزيعاً متساوياً للحرارة وتحمي شعرك من التلف والتقصف.\n\n​سرعة لا تضاهى: تسخين فوري في غضون 30 ثانية فقط، لتوفر عليكِ الوقت في صباحاتك المزدحمة.\n\n​تصميم ذكي وعصري:​سلك دوار 360 درجة يمنحكِ حرية الحركة أثناء التصفيف دون تشابك.\n\n​تصميم أنيق باللون الأسود والذهبي يضيف لمسة فخامة لأدواتك.\n\n​أمان تام: مزودة بنظام حماية ذكي لضمان أفضل تجربة استخدام آمنة.\n\n​المواصفات الفنية:\n\n​الماركة: Home Gold\n\n​الموديل: HG-380\n\n​الحرارة القصوى: 750 فهرنهايت.\n\n​الاستخدام: مناسبة للفرد، الكيرلي، وعلاجات البروتين والكيراتين.\n\n​💡 نصيحة الخبراء: استخدمي سيروم واقٍ من الحرارة قبل البدء للحصول على لمعان إضافي وحماية قصوى.\n\n​احصلي عليها الآن واستمتعي بشعر أحلامكِ كل يوم!",
    "descriptionHtml": "تألقي بشعر ناعم كالحرير في دقائق مع مكواة Home Gold الأصلية! ✨<br>​هل تبحثين عن المظهر المثالي والشعر الانسيابي دون عناء؟ مكواة فرد الشعر من <strong>Home Gold</strong> (موديل HG-380) هي رفيقتكِ المثالية للحصول على نتائج صالونات التجميل وأنتِ في منزلك.<br><br>​<strong>لماذا تختارين مكواة Home Gold HG-380؟</strong><br>​<strong>درجة حرارة احترافية:</strong> تصل إلى <strong>750°F</strong>، مما يجعلها مثالية لجميع أنواع الشعر، حتى الخشن والمجعد جداً.<br><ul><li><br></li></ul>​<strong>تقنية السيراميك المتقدمة:</strong> ألواح سيراميك عالية الجودة تضمن توزيعاً متساوياً للحرارة وتحمي شعرك من التلف والتقصف.<br><ul><li><br></li></ul>​<strong>سرعة لا تضاهى:</strong> تسخين فوري في غضون <strong>30 ثانية</strong> فقط، لتوفر عليكِ الوقت في صباحاتك المزدحمة.<br><ul><li><br></li></ul>​<strong>تصميم ذكي وعصري:</strong>​سلك دوار <strong>360 درجة</strong> يمنحكِ حرية الحركة أثناء التصفيف دون تشابك.<br><ul><li><br></li></ul>​تصميم أنيق باللون الأسود والذهبي يضيف لمسة فخامة لأدواتك.<br><ul><li><br></li></ul>​<strong>أمان تام:</strong> مزودة بنظام حماية ذكي لضمان أفضل تجربة استخدام آمنة.<br><ul><li><br></li></ul>​<strong>المواصفات الفنية:</strong><br>​<strong>الماركة:</strong> Home Gold<br><ul><li><br></li></ul>​<strong>الموديل:</strong> HG-380<br><ul><li><br></li></ul>​<strong>الحرارة القصوى:</strong> 750 فهرنهايت.<br><ul><li><br></li></ul>​<strong>الاستخدام:</strong> مناسبة للفرد، الكيرلي، وعلاجات البروتين والكيراتين.<br><ul><li><br></li></ul>​💡 <strong>نصيحة الخبراء:</strong> استخدمي سيروم واقٍ من الحرارة قبل البدء للحصول على لمعان إضافي وحماية قصوى.<br><br><ul><li><br></li></ul>​<strong>احصلي عليها الآن واستمتعي بشعر أحلامكِ كل يوم!</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "تفاصيل المنتج",
        "aHtml": "<strong>مكواة تصفيف الشعر السيراميك home gold</strong><br><strong>220-240v</strong><br><strong>50w</strong><br><strong>50/60Hz</strong>"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "222",
    "name": "ماكينة حلاقة كيمي 2299",
    "slug": "ماكينة-حلاقة-كيمي-2299",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%AD%D9%84%D8%A7%D9%82%D8%A9-%D9%83%D9%8A%D9%85%D9%8A-2299",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 950,
    "oldPrice": 1200,
    "image": "assets/media/4e60739f141b.webp",
    "images": [
      "assets/media/4e60739f141b.webp",
      "assets/media/4d92982fa494.webp",
      "assets/media/59a9eca342ec.webp",
      "assets/media/32ed682eaf55.webp",
      "assets/media/5af576084509.webp",
      "assets/media/d749cfaab6a0.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتدور على ماكينة حلاقة عملية، قوية، وتنفع للبيت وللحلاقين كمان، يبقى Kemei 2299 اختيارك الصح 💪 ماكينة احترافية بتديك حلاقة مظبوطة عل...",
    "descriptionText": "لو بتدور على ماكينة حلاقة عملية، قوية، وتنفع للبيت وللحلاقين كمان، يبقى Kemei 2299 اختيارك الصح 💪\n ماكينة احترافية بتديك حلاقة مظبوطة على الزيرو، وتظبيط دقن وشعر بكل سهولة ومن غير تعب.\n\n🔹 المميزات\n\n🔥 شفرة T-Blade حادة بتديك حلاقة زيرو مظبوطة ودقيقة\n\n🔋 شحن USB – تشحنها في أي وقت ومن أي مكان\n\n⚡ لاسلكية وسهلة الاستخدام من غير قيود\n\n🤫 صوتها هادي ومش بتزعج\n\n💈 مناسبة للحلاقين والاستخدام الشخصي\n\n✂️ مثالية لتحديد اللحية، الشعر، الجوانب، والرسومات\n\n🧠 تصميم خفيف ومريح في الإيد\n\n🔹 المحتويات\n\nماكينة حلاقة Kemei 2299\n\nأمشاط بأطوال مختلفة\n\nكابل شحن USB\n\nفرشة تنظيف\n\nزيت للشفرة\n\n🔹 الخلاصة\n\nKemei 2299 ماكينة عملية واقتصادية، هتوفر عليك وقت ومجهود، وتديك نتيجة احترافية من غير ما تروح الحلاق ✨\n اختيار ممتاز لأي حد عايز حلاقة نضيفة وسهلة في البيت أو في الشغل 💯",
    "descriptionHtml": "لو بتدور على ماكينة حلاقة عملية، قوية، وتنفع للبيت وللحلاقين كمان، يبقى <strong>Kemei 2299</strong> اختيارك الصح 💪<br> ماكينة احترافية بتديك حلاقة مظبوطة على الزيرو، وتظبيط دقن وشعر بكل سهولة ومن غير تعب.<br><br>🔹 المميزات<br>🔥 <strong>شفرة T-Blade حادة</strong> بتديك حلاقة زيرو مظبوطة ودقيقة<br><ul><li><br></li></ul>🔋 <strong>شحن USB</strong> – تشحنها في أي وقت ومن أي مكان<br><ul><li><br></li></ul>⚡ <strong>لاسلكية</strong> وسهلة الاستخدام من غير قيود<br><ul><li><br></li></ul>🤫 <strong>صوتها هادي</strong> ومش بتزعج<br><ul><li><br></li></ul>💈 <strong>مناسبة للحلاقين والاستخدام الشخصي</strong><br><ul><li><br></li></ul>✂️ مثالية لتحديد اللحية، الشعر، الجوانب، والرسومات<br><ul><li><br></li></ul>🧠 تصميم خفيف ومريح في الإيد<br><ul><li><br></li></ul><br>🔹 المحتويات<br>ماكينة حلاقة <strong>Kemei 2299</strong><br><ul><li><br></li></ul>أمشاط بأطوال مختلفة<br><ul><li><br></li></ul>كابل شحن USB<br><ul><li><br></li></ul>فرشة تنظيف<br><ul><li><br></li></ul>زيت للشفرة<br><ul><li><br></li></ul><br>🔹 الخلاصة<br><strong>Kemei 2299</strong> ماكينة عملية واقتصادية، هتوفر عليك وقت ومجهود، وتديك نتيجة احترافية من غير ما تروح الحلاق ✨<br> اختيار ممتاز لأي حد عايز حلاقة نضيفة وسهلة في البيت أو في الشغل 💯",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "221",
    "name": "شفاط مخاط كهربائي للأطفال",
    "slug": "شفاط-مخاط-كهربائي-للأطفال",
    "url": "https://sdf.cartiify.store/products/%D8%B4%D9%81%D8%A7%D8%B7-%D9%85%D8%AE%D8%A7%D8%B7-%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A-%D9%84%D9%84%D8%A3%D8%B7%D9%81%D8%A7%D9%84",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 750,
    "oldPrice": null,
    "image": "assets/media/07dd717737fb.webp",
    "images": [
      "assets/media/07dd717737fb.webp",
      "assets/media/692655e34de3.webp",
      "assets/media/d6ea405384af.webp",
      "assets/media/336f6d800920.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو ابنك أو بنتك بيعانوا من انسداد أو زكام وعايز تحل الموضوع بسرعة وبطريقة آمنة وسهلة، جهاز شفاط الأنف الكهربائي للأطفال هو الحل. ✨ المم...",
    "descriptionText": "لو ابنك أو بنتك بيعانوا من انسداد أو زكام وعايز تحل الموضوع بسرعة وبطريقة آمنة وسهلة، جهاز شفاط الأنف الكهربائي للأطفال هو الحل.\n\n✨ المميزات:\n\nمناسب للأطفال من أول يوم لحد 12 سنة.\n\nبيشفط الانسداد من غير أي تعب وبلطف جدًا.\n\nفيه 3 مستويات شفط تقدر تختار اللي يناسب حالة ابنك.\n\nسهل جدًا في التنضيف علشان تضمن النظافة والراحة.\n\nبيشتغل بالشحن، يعني مش محتاج بطاريات دايمًا.\n\n💡 هيخلي ابنك يتنفس براحة وينام من غير قلق، ومعاه كذا قطعة إضافية تقدر تبدل بينهم.\n\nالشفاط ده هيكون المساعد الأول ليك في أي وقت طفلك محتاج يتنفس بسهولة.",
    "descriptionHtml": "<strong>لو ابنك أو بنتك بيعانوا من انسداد أو زكام وعايز تحل الموضوع بسرعة وبطريقة آمنة وسهلة، جهاز شفاط الأنف الكهربائي للأطفال هو الحل.</strong><br><br><strong>✨ المميزات:</strong><br><br>مناسب للأطفال من أول يوم لحد 12 سنة.<br><ul><li><br></li></ul>بيشفط الانسداد من غير أي تعب وبلطف جدًا.<br><ul><li><br></li></ul>فيه <strong>3 مستويات شفط</strong> تقدر تختار اللي يناسب حالة ابنك.<br><ul><li><br></li></ul>سهل جدًا في التنضيف علشان تضمن النظافة والراحة.<br><ul><li><br></li></ul>بيشتغل بالشحن، يعني مش محتاج بطاريات دايمًا.<br><ul><li><br></li></ul><br><strong>💡 هيخلي ابنك يتنفس براحة وينام من غير قلق، ومعاه كذا قطعة إضافية تقدر تبدل بينهم.</strong><br><br><strong>الشفاط ده هيكون المساعد الأول ليك في أي وقت طفلك محتاج يتنفس بسهولة.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "219",
    "name": "جهاز تدليك ومساج الرقبة ديجيتال",
    "slug": "جهاز-تدليك-ومساج-الرقبة-ديجيتال",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D8%AF%D9%84%D9%8A%D9%83-%D9%88%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D8%B1%D9%82%D8%A8%D8%A9-%D8%AF%D9%8A%D8%AC%D9%8A%D8%AA%D8%A7%D9%84",
    "category": "",
    "categoryIds": [],
    "price": 1200,
    "oldPrice": 1500,
    "image": "assets/media/c120f0132801.webp",
    "images": [
      "assets/media/c120f0132801.webp",
      "assets/media/e08213b0aa7d.webp",
      "assets/media/3fe674900194.webp",
      "assets/media/9b798247851b.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "وسادة تدليك ومساج الرقبة استمتع بلحظات من الراحة والاسترخاء بعد يوم طويل مع وسادة تدليك ومساج الرقبة، المصممة لتوفر تدليكًا مريحًا لمنط...",
    "descriptionText": "وسادة تدليك ومساج الرقبة\n\nاستمتع بلحظات من الراحة والاسترخاء بعد يوم طويل مع وسادة تدليك ومساج الرقبة، المصممة لتوفر تدليكًا مريحًا لمنطقة الرقبة وتساعدك على الاسترخاء أثناء الجلوس أو الاستلقاء.\n\nتصميمها المريح بيدعم الرقبة أثناء الاستخدام، ومع خاصية التدفئة تقدر تجمع بين المساج والدفء لتجربة أكثر راحة. حجمها العملي يخليها مناسبة للاستخدام في البيت أو المكتب وفي أوقات الراحة.\n\nأهم المميزات:\nتدليك مريح للرقبة يساعد على الاسترخاء بعد يوم مجهد.\n\nخاصية تدفئة لتجربة مساج أكثر راحة.\n\nأكثر من مستوى للتحكم لتختار الإعداد المناسب ليك.\n\nتصميم مريح يدعم منطقة الرقبة أثناء الاستخدام.\n\nسهلة الاستخدام والتحكم من خلال الأزرار المدمجة.\n\nمناسبة للاستخدام أثناء الجلوس أو الاستلقاء.\n\nحجم عملي وسهل التخزين والحمل.\n\nمحتويات المنتج:\nوسادة تدليك ومساج الرقبة.\n\nكابل الشحن/التوصيل.\n\nدليل الاستخدام.",
    "descriptionHtml": "<strong>وسادة تدليك ومساج الرقبة</strong><br><br><strong>استمتع بلحظات من الراحة والاسترخاء بعد يوم طويل مع وسادة تدليك ومساج الرقبة، المصممة لتوفر تدليكًا مريحًا لمنطقة الرقبة وتساعدك على الاسترخاء أثناء الجلوس أو الاستلقاء.</strong><br><br><strong>تصميمها المريح بيدعم الرقبة أثناء الاستخدام، ومع خاصية التدفئة تقدر تجمع بين المساج والدفء لتجربة أكثر راحة. حجمها العملي يخليها مناسبة للاستخدام في البيت أو المكتب وفي أوقات الراحة.</strong><br><br><strong>أهم المميزات:</strong><br><strong>تدليك مريح للرقبة يساعد على الاسترخاء بعد يوم مجهد.</strong><br><ul><li><br></li></ul><strong>خاصية تدفئة لتجربة مساج أكثر راحة.</strong><br><ul><li><br></li></ul><strong>أكثر من مستوى للتحكم لتختار الإعداد المناسب ليك.</strong><br><ul><li><br></li></ul><strong>تصميم مريح يدعم منطقة الرقبة أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>سهلة الاستخدام والتحكم من خلال الأزرار المدمجة.</strong><br><ul><li><br></li></ul><strong>مناسبة للاستخدام أثناء الجلوس أو الاستلقاء.</strong><br><ul><li><br></li></ul><strong>حجم عملي وسهل التخزين والحمل.</strong><br><ul><li><br></li></ul><strong>محتويات المنتج:</strong><br><strong>وسادة تدليك ومساج الرقبة.</strong><br><ul><li><br></li></ul><strong>كابل الشحن/التوصيل.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "89",
      "244",
      "243",
      "242"
    ]
  },
  {
    "id": "218",
    "name": "لاصقات كنوكي لإزالة السموم",
    "slug": "لاصقات-كنوكي-لإزالة-السموم",
    "url": "https://sdf.cartiify.store/products/%D9%84%D8%A7%D8%B5%D9%82%D8%A7%D8%AA-%D9%83%D9%86%D9%88%D9%83%D9%8A-%D9%84%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B3%D9%85%D9%88%D9%85",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 290,
    "oldPrice": null,
    "image": "assets/media/e039ba7b316a.webp",
    "images": [
      "assets/media/e039ba7b316a.webp",
      "assets/media/5e7573ff5552.webp",
      "assets/media/7ce16f38e8bf.webp",
      "assets/media/b026da1ff74b.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "👣 لاصقات كنوكي لإزالة السموم امنح قدميك العناية التي تستحقها مع لاصقات كنوكي لإزالة السموم، الحل العملي والمريح للاستخدام اليومي أثناء...",
    "descriptionText": "👣 لاصقات كنوكي لإزالة السموم\n\nامنح قدميك العناية التي تستحقها مع لاصقات كنوكي لإزالة السموم، الحل العملي والمريح للاستخدام اليومي أثناء النوم. صُممت هذه اللاصقات لتوفر تجربة مريحة وسهلة، حيث يتم تثبيتها أسفل القدم قبل النوم لتساعدك على الاستيقاظ وأنت تشعر بمزيد من الراحة والانتعاش.\n\nتتميز لاصقات كنوكي بتصميم عملي ومكونات مستوحاة من الوصفات الطبيعية التقليدية، مما يجعلها خيارًا شائعًا لمن يبحثون عن العناية بالقدمين بعد يوم طويل من العمل أو الوقوف أو الحركة المستمرة. كما أنها سهلة الاستخدام ولا تحتاج إلى أي مجهود أو خطوات معقدة.\n\n✨ مميزات المنتج:\n✔ سهلة الاستخدام وتثبت بإحكام على القدم.\n✔ تمنح إحساسًا بالراحة والاسترخاء أثناء النوم.\n✔ مناسبة للرجال والنساء.\n✔ تصميم مريح وخفيف لا يعيق الحركة.\n✔ مناسبة للاستخدام اليومي.\n✔ تساعد في العناية بالقدمين بعد الإرهاق والمجهود اليومي.\n✔ مصنوعة من مكونات مختارة بعناية.\n\n📦 محتويات العبوة:\n• لاصقات كنوكي لإزالة السموم.\n• أوراق تثبيت لاصقة لسهولة الاستخدام.\n\n📝 طريقة الاستخدام:\n1️⃣ نظف وجفف القدمين جيدًا قبل الاستخدام.\n2️⃣ ضع اللاصقة على ورقة التثبيت.\n3️⃣ ثبتها أسفل القدم قبل النوم مباشرة.\n4️⃣ اتركها طوال الليل من 6 إلى 8 ساعات.\n5️⃣ قم بإزالتها صباحًا واستمتع بتجربة مريحة ومنعشة.\n\nاجعل الراحة جزءًا من روتينك اليومي مع لاصقات كنوكي لإزالة السموم، واستمتع بتجربة عناية سهلة ومريحة تمنح قدميك الاهتمام الذي تحتاجه بعد يوم طويل.",
    "descriptionHtml": "<strong>👣 لاصقات كنوكي لإزالة السموم</strong><br><br><strong>امنح قدميك العناية التي تستحقها مع لاصقات كنوكي لإزالة السموم، الحل العملي والمريح للاستخدام اليومي أثناء النوم. صُممت هذه اللاصقات لتوفر تجربة مريحة وسهلة، حيث يتم تثبيتها أسفل القدم قبل النوم لتساعدك على الاستيقاظ وأنت تشعر بمزيد من الراحة والانتعاش.</strong><br><br><strong>تتميز لاصقات كنوكي بتصميم عملي ومكونات مستوحاة من الوصفات الطبيعية التقليدية، مما يجعلها خيارًا شائعًا لمن يبحثون عن العناية بالقدمين بعد يوم طويل من العمل أو الوقوف أو الحركة المستمرة. كما أنها سهلة الاستخدام ولا تحتاج إلى أي مجهود أو خطوات معقدة.</strong><br><br><strong>✨ مميزات المنتج:</strong><br><strong>✔ سهلة الاستخدام وتثبت بإحكام على القدم.</strong><br><strong>✔ تمنح إحساسًا بالراحة والاسترخاء أثناء النوم.</strong><br><strong>✔ مناسبة للرجال والنساء.</strong><br><strong>✔ تصميم مريح وخفيف لا يعيق الحركة.</strong><br><strong>✔ مناسبة للاستخدام اليومي.</strong><br><strong>✔ تساعد في العناية بالقدمين بعد الإرهاق والمجهود اليومي.</strong><br><strong>✔ مصنوعة من مكونات مختارة بعناية.</strong><br><br><strong>📦 محتويات العبوة:</strong><br><strong>• لاصقات كنوكي لإزالة السموم.</strong><br><strong>• أوراق تثبيت لاصقة لسهولة الاستخدام.</strong><br><br><strong>📝 طريقة الاستخدام:</strong><br><strong>1️⃣ نظف وجفف القدمين جيدًا قبل الاستخدام.</strong><br><strong>2️⃣ ضع اللاصقة على ورقة التثبيت.</strong><br><strong>3️⃣ ثبتها أسفل القدم قبل النوم مباشرة.</strong><br><strong>4️⃣ اتركها طوال الليل من 6 إلى 8 ساعات.</strong><br><strong>5️⃣ قم بإزالتها صباحًا واستمتع بتجربة مريحة ومنعشة.</strong><br><br><strong>اجعل الراحة جزءًا من روتينك اليومي مع لاصقات كنوكي لإزالة السموم، واستمتع بتجربة عناية سهلة ومريحة تمنح قدميك الاهتمام الذي تحتاجه بعد يوم طويل.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "217",
    "name": "جهاز الركبة الحراري الذكي",
    "slug": "جهاز-الركبة-الحراري-الذكي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B1%D9%83%D8%A8%D8%A9-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D9%8A-%D8%A7%D9%84%D8%B0%D9%83%D9%8A",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 550,
    "oldPrice": null,
    "image": "assets/media/8bf61f4eaab1.webp",
    "images": [
      "assets/media/8bf61f4eaab1.webp",
      "assets/media/77cd7d13ab1d.webp",
      "assets/media/0b0a0620590c.webp",
      "assets/media/21263fa9f962.webp",
      "assets/media/679d363ac9e2.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "*جهاز الركبة الحراري الذكي* أكتر من مجرد تخفيف للألم.. وسيلة للعلاج والحماية الكاملة. بيشتغل على شد الركبة واستقامتها وتقليل الضغط على...",
    "descriptionText": "*جهاز الركبة الحراري الذكي*\n\nأكتر من مجرد تخفيف للألم.. وسيلة للعلاج والحماية الكاملة.\n\nبيشتغل على شد الركبة واستقامتها وتقليل الضغط على الغضاريف، وبيساعد في علاج الألم الناتج عن خشونة الركبة.\n\n*ركبة المساج الحرارية بتساعدك في:*\n✅ علاج خشونة الركبة\n✅ علاج غضروف الركبة\n✅ دعم الرباط الصليبي وتقويته\n✅ تخفيف التمزق في الأربطة\n✅ علاج الدوالي للرجال والسيدات\n\n*3 مستويات للحرارة حسب احتياجك:*\nحرارة عالية (اللون الأحمر) لتخفيف الألم الشديد.\nحرارة متوسطة (اللون الأزرق) للراحة اليومية.\nحرارة منخفضة (اللون الأخضر) للاسترخاء والدفء.\n\n*طريقة الاستخدام:*\nثبّت الركبة على ركبتك بالأشرطة القابلة للتعديل، ووصلها بالـ USB أو بالمحول الكهربائي، واختار مستوى الحرارة اللي يناسبك.",
    "descriptionHtml": "<strong>*جهاز الركبة الحراري الذكي*</strong><br><br><strong>أكتر من مجرد تخفيف للألم.. وسيلة للعلاج والحماية الكاملة.</strong><br><br><strong>بيشتغل على شد الركبة واستقامتها وتقليل الضغط على الغضاريف، وبيساعد في علاج الألم الناتج عن خشونة الركبة.</strong><br><br><strong>*ركبة المساج الحرارية بتساعدك في:*</strong><br><strong>✅ علاج خشونة الركبة</strong><br><strong>✅ علاج غضروف الركبة</strong><br><strong>✅ دعم الرباط الصليبي وتقويته</strong><br><strong>✅ تخفيف التمزق في الأربطة</strong><br><strong>✅ علاج الدوالي للرجال والسيدات</strong><br><br><strong>*3 مستويات للحرارة حسب احتياجك:*</strong><br><strong>حرارة عالية (اللون الأحمر) لتخفيف الألم الشديد.</strong><br><strong>حرارة متوسطة (اللون الأزرق) للراحة اليومية.</strong><br><strong>حرارة منخفضة (اللون الأخضر) للاسترخاء والدفء.</strong><br><br><strong>*طريقة الاستخدام:*</strong><br><strong>ثبّت الركبة على ركبتك بالأشرطة القابلة للتعديل، ووصلها بالـ USB أو بالمحول الكهربائي، واختار مستوى الحرارة اللي يناسبك.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "الماتريل",
        "aHtml": "<strong>• مصنوع من النيوبرين (Neoprene) المرن والداعم، وهو قماش طبي يحافظ على الحرارة ويسمح للجلد بالتنفس.</strong><br><strong>• يحتوي على أحزمة سكوتش (Velcro) قوية لسهولة التعديل والتثبيت على أي مقاس (ركبة، فخذ، ذراع، أو سمانة).</strong>"
      }
    ],
    "bump": {
      "id": "219",
      "name": "جهاز تدليك ومساج الرقبة ديجيتال",
      "image": "assets/media/c120f0132801.webp",
      "original": 1200,
      "discount": 15.0,
      "price": 1020
    },
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "215",
    "name": "فواحة اللهب المضيئة",
    "slug": "فواحة-اللهب-المضيئة",
    "url": "https://sdf.cartiify.store/products/%D9%81%D9%88%D8%A7%D8%AD%D8%A9-%D8%A7%D9%84%D9%84%D9%87%D8%A8-%D8%A7%D9%84%D9%85%D8%B6%D9%8A%D8%A6%D8%A9",
    "category": "10",
    "categoryIds": [
      "10"
    ],
    "price": 850,
    "oldPrice": null,
    "image": "assets/media/5bf94e94a690.webp",
    "images": [
      "assets/media/5bf94e94a690.webp",
      "assets/media/8f9e186102c3.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "فواحة Shein الأصلية بالريموت ✅ ديكور شيك بتغغير جو بيتك وبتديك ريحى منعشة وراحة نفسية متتوصفش ✅ تقدر تستخدمها في كل مكان ( غرفة النوم -...",
    "descriptionText": "فواحة Shein الأصلية بالريموت ✅ ديكور شيك بتغغير جو بيتك وبتديك ريحى منعشة وراحة نفسية متتوصفش ✅ تقدر تستخدمها في كل مكان ( غرفة النوم - غرفة المعيشة - الشغل - وحتى وانت بتقرأ ) ✅ مناسبة للجميع: مثالية للعرايس لتجديد البيت او كهدية مميزة ✅ سهلة الاستخدام",
    "descriptionHtml": "فواحة Shein الأصلية بالريموت ✅ ديكور شيك بتغغير جو بيتك وبتديك ريحى منعشة وراحة نفسية متتوصفش ✅ تقدر تستخدمها في كل مكان ( غرفة النوم - غرفة المعيشة - الشغل - وحتى وانت بتقرأ ) ✅ مناسبة للجميع: مثالية للعرايس لتجديد البيت او كهدية مميزة ✅ سهلة الاستخدام",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "107",
      "109",
      "113",
      "133"
    ]
  },
  {
    "id": "214",
    "name": "طقم الصلاه القطيفه المبطن",
    "slug": "طقم-الصلاه-القطيفه-المبطن",
    "url": "https://sdf.cartiify.store/products/%D8%B7%D9%82%D9%85-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D9%87-%D8%A7%D9%84%D9%82%D8%B7%D9%8A%D9%81%D9%87-%D8%A7%D9%84%D9%85%D8%A8%D8%B7%D9%86",
    "category": "10",
    "categoryIds": [
      "10"
    ],
    "price": 342,
    "oldPrice": null,
    "image": "assets/media/cff55ed2230f.webp",
    "images": [
      "assets/media/cff55ed2230f.webp",
      "assets/media/a58c6db027ec.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🎁 طقم الصلاة القطيفة: الهدية المثالية لأحبابك! محتويات الطقم: 1. مصحف كبير فاخر: مبطّن بالقطيفة، بتصميم راقٍ بالرسم العثماني (رواية حفص...",
    "descriptionText": "🎁 طقم الصلاة القطيفة: الهدية المثالية لأحبابك! محتويات الطقم: 1. مصحف كبير فاخر: مبطّن بالقطيفة، بتصميم راقٍ بالرسم العثماني (رواية حفص عن عاصم). 2. سجادة صلاة مريحة جدًا: مصنوعة من القطيفة الفاخرة ومبطّنة بالإسفنج الطبي عالي الجودة، بتصميم أنيق ومميز. 3. سبحة كريستال فاخرة: مرصّعة باللون الذهبي، تضيف لمسة من الفخامة والجمال. متوفر بخمسة ألوان أنيقة: الأسود النبيتي الرمادي البيج الكشمير مميزات سجادة الصلاة: إسفنج طبي عالي الجودة: يمنحك راحة أثناء الصلاة. خامة قطيفة ناعمة للغاية: ملمس فاخر يناسب ذوقك الراقي. شراشيب يدوية الصنع: تضيف لمسة فنية وجمالية. تصميم عملي ضد الانزلاق: لمزيد من الثبات أثناء الاستخدام. أبعاد مثالية: الطول: 115 سم العرض: 68 سم السماكة: 1 سم ألوان الطباعة زاهية جدًا لتدوم معك طويلاً. 💝 اطلب الآن وقدم هدية مميزة تعبّر عن حبك واهتمامك!",
    "descriptionHtml": "🎁 طقم الصلاة القطيفة: الهدية المثالية لأحبابك! محتويات الطقم: 1. مصحف كبير فاخر: مبطّن بالقطيفة، بتصميم راقٍ بالرسم العثماني (رواية حفص عن عاصم). 2. سجادة صلاة مريحة جدًا: مصنوعة من القطيفة الفاخرة ومبطّنة بالإسفنج الطبي عالي الجودة، بتصميم أنيق ومميز. 3. سبحة كريستال فاخرة: مرصّعة باللون الذهبي، تضيف لمسة من الفخامة والجمال. متوفر بخمسة ألوان أنيقة: الأسود النبيتي الرمادي البيج الكشمير مميزات سجادة الصلاة: إسفنج طبي عالي الجودة: يمنحك راحة أثناء الصلاة. خامة قطيفة ناعمة للغاية: ملمس فاخر يناسب ذوقك الراقي. شراشيب يدوية الصنع: تضيف لمسة فنية وجمالية. تصميم عملي ضد الانزلاق: لمزيد من الثبات أثناء الاستخدام. أبعاد مثالية: الطول: 115 سم العرض: 68 سم السماكة: 1 سم ألوان الطباعة زاهية جدًا لتدوم معك طويلاً. 💝 اطلب الآن وقدم هدية مميزة تعبّر عن حبك واهتمامك!",
    "variants": [
      {
        "label": "لون أسود",
        "price": 342,
        "available": true,
        "sku": "678b96bd85e034a4c2a0b73d"
      },
      {
        "label": "لون نبيتي",
        "price": 342,
        "available": true,
        "sku": "678b96bd85e034a4c2a0b73e"
      },
      {
        "label": "لون بيج",
        "price": 342,
        "available": true,
        "sku": "678b96bd85e034a4c2a0b73f"
      },
      {
        "label": "لون رصاصي",
        "price": 342,
        "available": true,
        "sku": "678b96bd85e034a4c2a0b740"
      },
      {
        "label": "لون كشمير",
        "price": 342,
        "available": true,
        "sku": "678b96bd85e034a4c2a0b741"
      }
    ],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "107",
      "109",
      "113",
      "133"
    ]
  },
  {
    "id": "208",
    "name": "فرشاة تصفيف الشعر one step",
    "slug": "فرشاة-تصفيف-الشعر-one-step",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D8%AA%D8%B5%D9%81%D9%8A%D9%81-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-one-step",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 640,
    "oldPrice": null,
    "image": "assets/media/1e4184ff563a.webp",
    "images": [
      "assets/media/1e4184ff563a.webp",
      "assets/media/c6cc56c5a660.webp",
      "assets/media/abc44a167dd1.webp",
      "assets/media/f7d844da15e6.webp",
      "assets/media/70e9e7dbb641.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "✨ شعرك محتاج عناية وستايل احترافي من البيت؟ مع فرشاة ومجفف الشعر 4×1 هتقدري تعملي شعرك بكل سهولة وفي وقت قليل 👌💖 🔥 جهاز واحد يجمعلك: ✔️...",
    "descriptionText": "✨ شعرك محتاج عناية وستايل احترافي من البيت؟\nمع فرشاة ومجفف الشعر 4×1 هتقدري تعملي شعرك بكل سهولة وفي وقت قليل 👌💖\n🔥 جهاز واحد يجمعلك:\n✔️ سيشوار سريع\n✔️ فرشة لفرد الشعر\n✔️ تصفيف وتمويج\n✔️ تقليل الهيشان والتقصف\n💨 بقوة 1000 وات علشان تجفيف أسرع ونتيجة ناعمة ولامعة\n💖 تصميم مريح وخفيف في الاستخدام\n🌸 مناسبة لكل أنواع الشعر سواء ناعم أو كيرلي أو هايش\n✨ بتديكي لوك صالونات التجميل وإنتِ في البيت\n📦 محتويات العبوة:\nجهاز تصفيف وتجفيف الشعر 4×1\n\nفرشة بيضاوية 60 مم\n\nدليل استخدام\n\n💡 الخلاصة:\nلو عايزة جهاز عملي يوفر وقتك ومجهودك ويخلي شعرك ناعم ومرتب كل يوم، فالسيشوار 4×1 هو الحل المثالي ليكي ✨",
    "descriptionHtml": "✨ شعرك محتاج عناية وستايل احترافي من البيت؟<br>مع فرشاة ومجفف الشعر 4×1 هتقدري تعملي شعرك بكل سهولة وفي وقت قليل 👌💖<br>🔥 جهاز واحد يجمعلك:<br>✔️ سيشوار سريع<br>✔️ فرشة لفرد الشعر<br>✔️ تصفيف وتمويج<br>✔️ تقليل الهيشان والتقصف<br>💨 بقوة 1000 وات علشان تجفيف أسرع ونتيجة ناعمة ولامعة<br>💖 تصميم مريح وخفيف في الاستخدام<br>🌸 مناسبة لكل أنواع الشعر سواء ناعم أو كيرلي أو هايش<br>✨ بتديكي لوك صالونات التجميل وإنتِ في البيت<br>📦 محتويات العبوة:<br>جهاز تصفيف وتجفيف الشعر 4×1<br><ul><li><br></li></ul>فرشة بيضاوية 60 مم<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul>💡 الخلاصة:<br>لو عايزة جهاز عملي يوفر وقتك ومجهودك ويخلي شعرك ناعم ومرتب كل يوم، فالسيشوار 4×1 هو الحل المثالي ليكي ✨",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "الحراره",
        "aHtml": "أقصى درجة حرارة تصل إليها: تتراوح عادةً بين 80°C إلى 120°C (حوالي 176°F إلى 248°F)."
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "196",
    "name": "جهاز تمويج الشعر الدوار (شيكلام)",
    "slug": "جهاز-تمويج-الشعر-الدوار-شيكلام",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D9%85%D9%88%D9%8A%D8%AC-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AF%D9%88%D8%A7%D8%B1-%D8%B4%D9%8A%D9%83%D9%84%D8%A7%D9%85",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 999,
    "oldPrice": 1250,
    "image": "assets/media/a11d39b26d75.webp",
    "images": [
      "assets/media/a11d39b26d75.webp",
      "assets/media/fd0368eabc4e.webp",
      "assets/media/de2e23dc1d17.webp",
      "assets/media/7aa550e8bbe6.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز تمويج الشعر الدوار استمتعي بإطلالة جذابة كل يوم مع جهاز تمويج الشعر الدوار، الحل العملي للحصول على تموجات وكيرلي طبيعي بسهولة وسرع...",
    "descriptionText": "جهاز تمويج الشعر الدوار\n\nاستمتعي بإطلالة جذابة كل يوم مع جهاز تمويج الشعر الدوار، الحل العملي للحصول على تموجات وكيرلي طبيعي بسهولة وسرعة. بفضل تقنية الدوران الذكية، يساعدك الجهاز على لف خصلات الشعر بشكل متناسق للحصول على نتائج احترافية دون الحاجة إلى خبرة في التصفيف.\n\nتم تصميم الجهاز ليمنحك تجربة استخدام أكثر راحة وأمانًا، مع توزيع متوازن للحرارة يساعد في الحصول على تموجات ثابتة مع تقليل تعرض الشعر للحرارة المباشرة، ليصبح خيارًا مثاليًا للاستخدام اليومي أو للمناسبات.\n\n---\n\nالمميزات\n\n✨ نظام دوران أوتوماتيكي لتمويج الشعر بسهولة.\n\n💇 يمنح تموجات وكيرلي متناسق بمظهر طبيعي.\n\n🔥 تسخين سريع لتوفير الوقت.\n\n🌡️ درجات حرارة متعددة تناسب مختلف أنواع الشعر.\n\n🛡️ تصميم يساعد على تقليل خطر الحروق أثناء الاستخدام.\n\n💨 يقلل من تشابك الشعر أثناء التصفيف.\n\n💎 مناسب للشعر القصير والمتوسط والطويل.\n\n🎯 نتائج احترافية من المنزل دون الحاجة لصالونات التجميل.\n\n🤍 تصميم عصري مريح وسهل الإمساك.\n\n⏳ يساعد في تثبيت التموجات لفترة أطول مع الاستخدام الصحيح.\n\n---\n\nالمواصفات\n\nاسم المنتج: جهاز تمويج الشعر الدوار\n\nنوع المنتج: جهاز تمويج وتجعيد الشعر\n\nآلية العمل: دوران أوتوماتيكي\n\nدرجات الحرارة: متعددة\n\nالاستخدام: لجميع أنواع الشعر\n\nزمن التسخين: سريع\n\nالتصميم: مريح وسهل الاستخدام\n\n---\n\nمناسب لـ\n\nالمبتدئات والمحترفات.\n\nالاستخدام اليومي.\n\nالمناسبات والحفلات.\n\nتجهيز الإطلالة في وقت قصير.\n\nالحصول على تموجات ناعمة أو كيرلي أكثر تحديدًا حسب طريقة الاستخدام.\n\n---\n\nمحتويات العبوة\n\nجهاز تمويج الشعر الدوار.\n\nدليل الاستخدام.\n\n---\n\nلماذا تختاره؟\n\nإذا كنتِ تبحثين عن جهاز يساعدك على الحصول على شعر مموج بشكل أنيق واحترافي بسهولة، فإن جهاز تمويج الشعر الدوار يوفر تجربة تصفيف عملية مع نتائج متناسقة، ليمنحك إطلالة جذابة في دقائق دون الحاجة إلى مجهود كبير.",
    "descriptionHtml": "<strong>جهاز تمويج الشعر الدوار</strong><br><br><strong>استمتعي بإطلالة جذابة كل يوم مع جهاز تمويج الشعر الدوار، الحل العملي للحصول على تموجات وكيرلي طبيعي بسهولة وسرعة. بفضل تقنية الدوران الذكية، يساعدك الجهاز على لف خصلات الشعر بشكل متناسق للحصول على نتائج احترافية دون الحاجة إلى خبرة في التصفيف.</strong><br><br><strong>تم تصميم الجهاز ليمنحك تجربة استخدام أكثر راحة وأمانًا، مع توزيع متوازن للحرارة يساعد في الحصول على تموجات ثابتة مع تقليل تعرض الشعر للحرارة المباشرة، ليصبح خيارًا مثاليًا للاستخدام اليومي أو للمناسبات.</strong><br><br><strong>---</strong><br><br><strong>المميزات</strong><br><br><strong>✨ نظام دوران أوتوماتيكي لتمويج الشعر بسهولة.</strong><br><br><strong>💇 يمنح تموجات وكيرلي متناسق بمظهر طبيعي.</strong><br><br><strong>🔥 تسخين سريع لتوفير الوقت.</strong><br><br><strong>🌡️ درجات حرارة متعددة تناسب مختلف أنواع الشعر.</strong><br><br><strong>🛡️ تصميم يساعد على تقليل خطر الحروق أثناء الاستخدام.</strong><br><br><strong>💨 يقلل من تشابك الشعر أثناء التصفيف.</strong><br><br><strong>💎 مناسب للشعر القصير والمتوسط والطويل.</strong><br><br><strong>🎯 نتائج احترافية من المنزل دون الحاجة لصالونات التجميل.</strong><br><br><strong>🤍 تصميم عصري مريح وسهل الإمساك.</strong><br><br><strong>⏳ يساعد في تثبيت التموجات لفترة أطول مع الاستخدام الصحيح.</strong><br><br><strong>---</strong><br><br><strong>المواصفات</strong><br><br><strong>اسم المنتج: جهاز تمويج الشعر الدوار</strong><br><br><strong>نوع المنتج: جهاز تمويج وتجعيد الشعر</strong><br><br><strong>آلية العمل: دوران أوتوماتيكي</strong><br><br><strong>درجات الحرارة: متعددة</strong><br><br><strong>الاستخدام: لجميع أنواع الشعر</strong><br><br><strong>زمن التسخين: سريع</strong><br><br><strong>التصميم: مريح وسهل الاستخدام</strong><br><br><strong>---</strong><br><br><strong>مناسب لـ</strong><br><br><strong>المبتدئات والمحترفات.</strong><br><br><strong>الاستخدام اليومي.</strong><br><br><strong>المناسبات والحفلات.</strong><br><br><strong>تجهيز الإطلالة في وقت قصير.</strong><br><br><strong>الحصول على تموجات ناعمة أو كيرلي أكثر تحديدًا حسب طريقة الاستخدام.</strong><br><br><strong>---</strong><br><br><strong>محتويات العبوة</strong><br><br><strong>جهاز تمويج الشعر الدوار.</strong><br><br><strong>دليل الاستخدام.</strong><br><br><strong>---</strong><br><br><strong>لماذا تختاره؟</strong><br><br><strong>إذا كنتِ تبحثين عن جهاز يساعدك على الحصول على شعر مموج بشكل أنيق واحترافي بسهولة، فإن جهاز تمويج الشعر الدوار يوفر تجربة تصفيف عملية مع نتائج متناسقة، ليمنحك إطلالة جذابة في دقائق دون الحاجة إلى مجهود كبير.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "190",
    "name": "جهاز مساچ واسترخاء الرقبة 2026",
    "slug": "جهاز-مساچ-واسترخاء-الرقبة-2026",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%DA%86-%D9%88%D8%A7%D8%B3%D8%AA%D8%B1%D8%AE%D8%A7%D8%A1-%D8%A7%D9%84%D8%B1%D9%82%D8%A8%D8%A9-2026",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 600,
    "oldPrice": null,
    "image": "assets/media/d8699d214169.webp",
    "images": [
      "assets/media/d8699d214169.webp",
      "assets/media/db74d67ef36b.webp",
      "assets/media/2b95a9b9f596.webp",
      "assets/media/706c499b46b8.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز مساچ واسترخاء الرقبة 2026 استمتع بتجربة استرخاء متطورة مع جهاز مساچ واسترخاء الرقبة 2026، المصمم لتوفير تدليك مريح يساعد على تخفيف...",
    "descriptionText": "جهاز مساچ واسترخاء الرقبة 2026\n\nاستمتع بتجربة استرخاء متطورة مع جهاز مساچ واسترخاء الرقبة 2026، المصمم لتوفير تدليك مريح يساعد على تخفيف الشعور بالإجهاد اليومي بعد ساعات العمل أو القيادة أو استخدام الهاتف والكمبيوتر. بفضل تصميمه الخفيف والأنيق وتقنيات التدليك الذكية، يمكنك الاستمتاع بلحظات من الراحة في أي وقت وأي مكان.\n\nالمميزات:\n\n✅ أوضاع تدليك متعددة لمحاكاة التدليك الطبيعي.\n✅ مستويات مختلفة من شدة التدليك لتناسب احتياجك.\n✅ تصميم مريح وخفيف للاستخدام لفترات طويلة.\n✅ يعمل بتقنية النبضات الذكية للمساعدة على استرخاء عضلات الرقبة.\n✅ سهل الاستخدام بضغطة زر.\n✅ قابل لإعادة الشحن عبر USB.\n✅ مناسب للاستخدام في المنزل، المكتب أو أثناء السفر.\n\nامنح رقبتك الراحة التي تستحقها مع جهاز مساچ واسترخاء الرقبة 2026، واستمتع بإحساس بالاسترخاء بعد يوم طويل.",
    "descriptionHtml": "<strong>جهاز مساچ واسترخاء الرقبة 2026</strong><br><br><strong>استمتع بتجربة استرخاء متطورة مع جهاز مساچ واسترخاء الرقبة 2026، المصمم لتوفير تدليك مريح يساعد على تخفيف الشعور بالإجهاد اليومي بعد ساعات العمل أو القيادة أو استخدام الهاتف والكمبيوتر. بفضل تصميمه الخفيف والأنيق وتقنيات التدليك الذكية، يمكنك الاستمتاع بلحظات من الراحة في أي وقت وأي مكان.</strong><br><br><strong>المميزات:</strong><br><br><strong>✅ أوضاع تدليك متعددة لمحاكاة التدليك الطبيعي.</strong><br><strong>✅ مستويات مختلفة من شدة التدليك لتناسب احتياجك.</strong><br><strong>✅ تصميم مريح وخفيف للاستخدام لفترات طويلة.</strong><br><strong>✅ يعمل بتقنية النبضات الذكية للمساعدة على استرخاء عضلات الرقبة.</strong><br><strong>✅ سهل الاستخدام بضغطة زر.</strong><br><strong>✅ قابل لإعادة الشحن عبر USB.</strong><br><strong>✅ مناسب للاستخدام في المنزل، المكتب أو أثناء السفر.</strong><br><br><strong>امنح رقبتك الراحة التي تستحقها مع جهاز مساچ واسترخاء الرقبة 2026، واستمتع بإحساس بالاسترخاء بعد يوم طويل.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "189",
    "name": "جهاز استقامة الظهر الذكي",
    "slug": "جهاز-استقامة-الظهر-الذكي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D8%B3%D8%AA%D9%82%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D8%B8%D9%87%D8%B1-%D8%A7%D9%84%D8%B0%D9%83%D9%8A",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 490,
    "oldPrice": null,
    "image": "assets/media/3f8b6b6b4653.webp",
    "images": [
      "assets/media/3f8b6b6b4653.webp",
      "assets/media/39f1c8d6e486.webp",
      "assets/media/92d5c2d6ccdb.webp",
      "assets/media/fa492401f49a.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز استقامة الظهر الذكي استمتع براحة أكبر وحافظ على صحة ظهرك مع جهاز استقامة الظهر الذكي، المصمم لدعم الانحناء الطبيعي للعمود الفقري و...",
    "descriptionText": "جهاز استقامة الظهر الذكي\n\nاستمتع براحة أكبر وحافظ على صحة ظهرك مع جهاز استقامة الظهر الذكي، المصمم لدعم الانحناء الطبيعي للعمود الفقري والمساعدة على تمديد عضلات أسفل الظهر بلطف، مما يمنحك شعورًا بالاسترخاء ويخفف الإجهاد الناتج عن الجلوس أو الوقوف لفترات طويلة.\n\nبفضل تصميمه المريح ومستويات الارتفاع القابلة للتعديل، يمكنك تخصيص درجة التمدد بما يناسب احتياجك، سواء في المنزل أو المكتب أو حتى بعد التمارين الرياضية.\n\nالمميزات\n\n✅ يساعد على تحسين وضعية الظهر ودعم الانحناء الطبيعي للعمود الفقري.\n✅ يساهم في تمديد عضلات أسفل الظهر ومنحها شعورًا بالاسترخاء.\n✅ 3 مستويات ارتفاع قابلة للتعديل لتناسب مختلف المستخدمين.\n✅ وسادة إسفنجية ناعمة لراحة أكبر أثناء الاستخدام.\n✅ تصميم متين وخفيف الوزن وسهل الحمل والتخزين.\n✅ مناسب للاستخدام اليومي في المنزل أو المكتب أو الجيم.\n✅ سهل التركيب والاستخدام خلال دقائق.\n\nمناسب لـ\n\nموظفي المكاتب.\n\nالسائقين.\n\nالطلاب.\n\nالرياضيين.\n\nالأشخاص الذين يقضون ساعات طويلة في الجلوس أو الوقوف.\n\nمحتويات العبوة\n\nجهاز استقامة الظهر الذكي.\n\nوسادة إسفنجية مريحة.\n\nدليل الاستخدام.\n\nابدأ يومك براحة وثقة، واستمتع بظهر أكثر استقامة ومرونة مع جهاز استقامة الظهر الذكي.\n\n> ملاحظة: يساعد الجهاز على تحسين وضعية الجسم وتخفيف الشعور بالإجهاد العضلي، لكنه ليس بديلاً عن التشخيص أو العلاج الطبي للحالات المرضية.",
    "descriptionHtml": "<strong>جهاز استقامة الظهر الذكي</strong><br><br><strong>استمتع براحة أكبر وحافظ على صحة ظهرك مع جهاز استقامة الظهر الذكي، المصمم لدعم الانحناء الطبيعي للعمود الفقري والمساعدة على تمديد عضلات أسفل الظهر بلطف، مما يمنحك شعورًا بالاسترخاء ويخفف الإجهاد الناتج عن الجلوس أو الوقوف لفترات طويلة.</strong><br><br><strong>بفضل تصميمه المريح ومستويات الارتفاع القابلة للتعديل، يمكنك تخصيص درجة التمدد بما يناسب احتياجك، سواء في المنزل أو المكتب أو حتى بعد التمارين الرياضية.</strong><br><br><strong>المميزات</strong><br><br><strong>✅ يساعد على تحسين وضعية الظهر ودعم الانحناء الطبيعي للعمود الفقري.</strong><br><strong>✅ يساهم في تمديد عضلات أسفل الظهر ومنحها شعورًا بالاسترخاء.</strong><br><strong>✅ 3 مستويات ارتفاع قابلة للتعديل لتناسب مختلف المستخدمين.</strong><br><strong>✅ وسادة إسفنجية ناعمة لراحة أكبر أثناء الاستخدام.</strong><br><strong>✅ تصميم متين وخفيف الوزن وسهل الحمل والتخزين.</strong><br><strong>✅ مناسب للاستخدام اليومي في المنزل أو المكتب أو الجيم.</strong><br><strong>✅ سهل التركيب والاستخدام خلال دقائق.</strong><br><br><strong>مناسب لـ</strong><br><br><strong>موظفي المكاتب.</strong><br><br><strong>السائقين.</strong><br><br><strong>الطلاب.</strong><br><br><strong>الرياضيين.</strong><br><br><strong>الأشخاص الذين يقضون ساعات طويلة في الجلوس أو الوقوف.</strong><br><br><strong>محتويات العبوة</strong><br><br><strong>جهاز استقامة الظهر الذكي.</strong><br><br><strong>وسادة إسفنجية مريحة.</strong><br><br><strong>دليل الاستخدام.</strong><br><br><strong>ابدأ يومك براحة وثقة، واستمتع بظهر أكثر استقامة ومرونة مع جهاز استقامة الظهر الذكي.</strong><br><br><strong>&gt; ملاحظة: يساعد الجهاز على تحسين وضعية الجسم وتخفيف الشعور بالإجهاد العضلي، لكنه ليس بديلاً عن التشخيص أو العلاج الطبي للحالات المرضية.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "186",
    "name": "منبه الأدوية والجرعات",
    "slug": "منبه-الأدوية-والجرعات",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%86%D8%A8%D9%87-%D8%A7%D9%84%D8%A3%D8%AF%D9%88%D9%8A%D8%A9-%D9%88%D8%A7%D9%84%D8%AC%D8%B1%D8%B9%D8%A7%D8%AA",
    "category": "10",
    "categoryIds": [
      "10",
      "3"
    ],
    "price": 800,
    "oldPrice": 1000,
    "image": "assets/media/d5c51215be21.webp",
    "images": [
      "assets/media/d5c51215be21.webp",
      "assets/media/a0ba5fc3332b.webp",
      "assets/media/90835b881038.webp",
      "assets/media/728357bb3a19.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "Dose Reminder Pro | منبه الأدوية والجرعات حافظ على انتظام أدويتك بسهولة مع Dose Reminder Pro | منبه الأدوية والجرعات، الحل الذكي الذي ي...",
    "descriptionText": "Dose Reminder Pro | منبه الأدوية والجرعات\n\nحافظ على انتظام أدويتك بسهولة مع Dose Reminder Pro | منبه الأدوية والجرعات، الحل الذكي الذي يساعدك على الالتزام بمواعيد العلاج دون نسيان أي جرعة. صُمم ليكون رفيقك اليومي، حيث يجمع بين تنظيم الأدوية الأسبوعي والمنبه الإلكتروني الذكي في جهاز واحد، ليمنحك راحة البال ويحافظ على صحتك.\n\nيحتوي على 7 خانات منفصلة لتنظيم أدوية الأسبوع، مع شاشة LCD واضحة ومنبه قابل للبرمجة لتذكيرك بمواعيد الجرعات في الوقت المحدد. كما يتميز بخاصية حفظ الإعدادات، ليبقى جاهزًا للاستخدام دون الحاجة إلى إعادة ضبطه باستمرار.\n\nبفضل تصميمه العملي وحجمه الصغير، يمكنك استخدامه في المنزل أو المكتب أو أثناء السفر، مما يجعله الخيار المثالي لكبار السن، ومرضى الأمراض المزمنة، وكل من يحتاج إلى الالتزام بجدول دوائي منتظم.\n\nالمميزات\n\nمنبه إلكتروني ذكي لتذكيرك بمواعيد الدواء.\n\nإمكانية ضبط عدة تنبيهات يوميًا.\n\nشاشة LCD واضحة وسهلة القراءة.\n\n7 خانات منفصلة لتنظيم أدوية الأسبوع.\n\nيحفظ إعدادات المنبه لسهولة الاستخدام.\n\nتصميم صغير وخفيف سهل الحمل.\n\nأغطية محكمة للحفاظ على الأدوية.\n\nمناسب للاستخدام اليومي والسفر.\n\nيساعد على الالتزام بخطة العلاج وتقليل نسيان الجرعات.\n\nمناسب لـ\n\nكبار السن.\n\nمرضى الضغط والسكر والأمراض المزمنة.\n\nالأشخاص الذين يتناولون عدة أدوية يوميًا.\n\nالمسافرين وأصحاب الأعمال.\n\nكل من يرغب في تنظيم أدويته بطريقة ذكية.\n\nDose Reminder Pro | منبه الأدوية والجرعات هو الحل العملي الذي يساعدك على الالتزام بمواعيد العلاج، لتبقى مطمئنًا وتحافظ على صحتك كل يوم.",
    "descriptionHtml": "<strong>Dose Reminder Pro | منبه الأدوية والجرعات</strong><br><br><strong>حافظ على انتظام أدويتك بسهولة مع Dose Reminder Pro | منبه الأدوية والجرعات، الحل الذكي الذي يساعدك على الالتزام بمواعيد العلاج دون نسيان أي جرعة. صُمم ليكون رفيقك اليومي، حيث يجمع بين تنظيم الأدوية الأسبوعي والمنبه الإلكتروني الذكي في جهاز واحد، ليمنحك راحة البال ويحافظ على صحتك.</strong><br><br><strong>يحتوي على 7 خانات منفصلة لتنظيم أدوية الأسبوع، مع شاشة LCD واضحة ومنبه قابل للبرمجة لتذكيرك بمواعيد الجرعات في الوقت المحدد. كما يتميز بخاصية حفظ الإعدادات، ليبقى جاهزًا للاستخدام دون الحاجة إلى إعادة ضبطه باستمرار.</strong><br><br><strong>بفضل تصميمه العملي وحجمه الصغير، يمكنك استخدامه في المنزل أو المكتب أو أثناء السفر، مما يجعله الخيار المثالي لكبار السن، ومرضى الأمراض المزمنة، وكل من يحتاج إلى الالتزام بجدول دوائي منتظم.</strong><br><br><strong>المميزات</strong><br><br><strong>منبه إلكتروني ذكي لتذكيرك بمواعيد الدواء.</strong><br><br><strong>إمكانية ضبط عدة تنبيهات يوميًا.</strong><br><br><strong>شاشة LCD واضحة وسهلة القراءة.</strong><br><br><strong>7 خانات منفصلة لتنظيم أدوية الأسبوع.</strong><br><br><strong>يحفظ إعدادات المنبه لسهولة الاستخدام.</strong><br><br><strong>تصميم صغير وخفيف سهل الحمل.</strong><br><br><strong>أغطية محكمة للحفاظ على الأدوية.</strong><br><br><strong>مناسب للاستخدام اليومي والسفر.</strong><br><br><strong>يساعد على الالتزام بخطة العلاج وتقليل نسيان الجرعات.</strong><br><br><strong>مناسب لـ</strong><br><br><strong>كبار السن.</strong><br><br><strong>مرضى الضغط والسكر والأمراض المزمنة.</strong><br><br><strong>الأشخاص الذين يتناولون عدة أدوية يوميًا.</strong><br><br><strong>المسافرين وأصحاب الأعمال.</strong><br><br><strong>كل من يرغب في تنظيم أدويته بطريقة ذكية.</strong><br><br><strong>Dose Reminder Pro | منبه الأدوية والجرعات هو الحل العملي الذي يساعدك على الالتزام بمواعيد العلاج، لتبقى مطمئنًا وتحافظ على صحتك</strong> كل يوم.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "107",
      "109",
      "113",
      "133"
    ]
  },
  {
    "id": "184",
    "name": "فرشاة الشعر بالبخار اللاسلكية",
    "slug": "فرشاة-الشعر-بالبخار-اللاسلكية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A8%D8%A7%D9%84%D8%A8%D8%AE%D8%A7%D8%B1-%D8%A7%D9%84%D9%84%D8%A7%D8%B3%D9%84%D9%83%D9%8A%D8%A9",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 599,
    "oldPrice": null,
    "image": "assets/media/d9eda62744b2.webp",
    "images": [
      "assets/media/d9eda62744b2.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "فرشاة المساج والرذاذ الكهربائية الذكية – العناية اليومية لشعر صحي وبدون تشابك! 🌸✨ تعبتِ من تشابك الشعر وهيجانه أثناء التصفيف؟ الفرشاة ا...",
    "descriptionText": "فرشاة المساج والرذاذ الكهربائية الذكية – العناية اليومية لشعر صحي وبدون تشابك! 🌸✨\nتعبتِ من تشابك الشعر وهيجانه أثناء التصفيف؟ الفرشاة الذكية المجهزة بوسادة هوائية وتقنية الرش الكهربائي تجمع لكِ بين المساج المريح والعناية الفائقة في جهاز واحد!\n💡 كيف تستفيدين منها؟ (الفوائد والاستخدامات)\nتسليك الشعر بدون ألم أو تقطّع: بفضل الوسادة الهوائية المرنة (Air Cushion) وأسنان الفرشاة المصممة خصيصًا، تنساب بين الخصلات وتفك التشابك بلطف شديد دون أن تشابك الشعر أو تسبب تساقطه.\nترطيب عميق وتقليل الهيشان: يمكنكِ وضع الماء أو السيروم المفضل في خزان الرش، لتوزع الفرشاة رذاذًا ناعمًا جدًا أثناء التصفيف لترطيب الشعر الشارد والقضاء على الكهرباء الساكنة فورًا.\nمساج وتحفيز لفروة الرأس: يعمل خيار المساج والترطيب على تنشيط الدورة الدموية في فروة الرأس، مما يعزز صحة الشعر ويمنحكِ إحساسًا استرخائيًا رائعًا.\nتصميم ذكي وسهل التنظيف: الوسادة الهوائية قابلة للسحب والضغط (Retractable)، مما يجعل إزالة الشعر المتساقط وتنظيف الفرشاة عملية سهلة وسريعة للغاية.\n🛠️ طريقة الاستخدام في خطوات بسيطة:\nافتحي الخزان المخصص وعبّئيه بالماء أو معطر/سيروم الشعر الخفيف.\nشغلي زر الرش والمساج بنقرة واحدة.\nمرري الفرشاة على شعرك من الجذور حتى الأطراف واستمتعي بسهولة التصفيف والانتعاش!",
    "descriptionHtml": "فرشاة المساج والرذاذ الكهربائية الذكية – العناية اليومية لشعر صحي وبدون تشابك! 🌸✨<br>تعبتِ من تشابك الشعر وهيجانه أثناء التصفيف؟ الفرشاة الذكية المجهزة بوسادة هوائية وتقنية الرش الكهربائي تجمع لكِ بين المساج المريح والعناية الفائقة في جهاز واحد!<br>💡 كيف تستفيدين منها؟ (الفوائد والاستخدامات)<br>تسليك الشعر بدون ألم أو تقطّع: بفضل الوسادة الهوائية المرنة (Air Cushion) وأسنان الفرشاة المصممة خصيصًا، تنساب بين الخصلات وتفك التشابك بلطف شديد دون أن تشابك الشعر أو تسبب تساقطه.<br>ترطيب عميق وتقليل الهيشان: يمكنكِ وضع الماء أو السيروم المفضل في خزان الرش، لتوزع الفرشاة رذاذًا ناعمًا جدًا أثناء التصفيف لترطيب الشعر الشارد والقضاء على الكهرباء الساكنة فورًا.<br>مساج وتحفيز لفروة الرأس: يعمل خيار المساج والترطيب على تنشيط الدورة الدموية في فروة الرأس، مما يعزز صحة الشعر ويمنحكِ إحساسًا استرخائيًا رائعًا.<br>تصميم ذكي وسهل التنظيف: الوسادة الهوائية قابلة للسحب والضغط (Retractable)، مما يجعل إزالة الشعر المتساقط وتنظيف الفرشاة عملية سهلة وسريعة للغاية.<br>🛠️ طريقة الاستخدام في خطوات بسيطة:<br>افتحي الخزان المخصص وعبّئيه بالماء أو معطر/سيروم الشعر الخفيف.<br>شغلي زر الرش والمساج بنقرة واحدة.<br>مرري الفرشاة على شعرك من الجذور حتى الأطراف واستمتعي بسهولة التصفيف والانتعاش!",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "حراره او بتفرد الشعر زي المكوه والاستشوار؟",
        "aHtml": "لا"
      },
      {
        "q": "الماتريل؟",
        "aHtml": "الهيكل الخارجي والمقبض: بلاستيك مقوى ومقاوم للصدمات (ABS).<br> سنون الفرشاة: بلاستيك ملساء بنهايات دائرية محمية عشان متجرحش فروة الرأس أثناء المساج والتمشيط.<br> الوسادة الهوائية (Air Cushion): سيليكون/مطاط مرن بيمتص الضغط وبيديك حركة مرنة مع الفروة.<br> خزان البخاخ والأجزاء الداخلية: بلاستيك أكرليك مقاوم للماء والسوائل (عشان يتملي مية أو سيروم مغذ ي)."
      },
      {
        "q": "كم وات",
        "aHtml": "١w ومكتوب ع الكرتونه من الجنب في الصور ال علي الطبيعه"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "183",
    "name": "movarelief | جهاز المساج متعدد المناطق",
    "slug": "movarelief-جهاز-المساج-متعدد-المناطق",
    "url": "https://sdf.cartiify.store/products/movarelief-%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%AC-%D9%85%D8%AA%D8%B9%D8%AF%D8%AF-%D8%A7%D9%84%D9%85%D9%86%D8%A7%D8%B7%D9%82",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 650,
    "oldPrice": null,
    "image": "assets/media/174cbcd03c2d.webp",
    "images": [
      "assets/media/174cbcd03c2d.webp",
      "assets/media/b1c4a7d028b3.webp",
      "assets/media/8f09da0648b9.webp",
      "assets/media/5731e071928f.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "MovaRelief | جهاز المساج متعدد المناطق 💆‍♀️✨ راحة أكتر لجسمك… بجهاز واحد تقدر تستخدمه على أكتر من منطقة! بعد يوم طويل من الشغل، الوقوف...",
    "descriptionText": "MovaRelief | جهاز المساج متعدد المناطق 💆‍♀️✨\n\nراحة أكتر لجسمك… بجهاز واحد تقدر تستخدمه على أكتر من منطقة!\n\nبعد يوم طويل من الشغل، الوقوف أو المجهود، MovaRelief بيوفر لك تجربة مساج عملية ومريحة في البيت. تصميمه متعدد الاستخدامات يسمح باستخدامه على مناطق مختلفة من الجسم، سواء بالإمساك بالجهاز مباشرة أو باستخدام الأحزمة لتثبيته حسب المنطقة.\n\n✨ المميزات:\n\n✅ متعدد المناطق – جهاز واحد لاستخدامات مختلفة\n✅ مناسب لمساج الكتفين والظهر والخصر والفخذين والذراعين\n✅ تصميم عملي يساعدك على الوصول لمناطق مختلفة بسهولة\n✅ يمكن استخدامه باليد مباشرة في مناطق مثل الكتف\n✅ مزود بأحزمة لتسهيل تثبيته أثناء الاستخدام على مناطق مختلفة\n✅ مناسب للاسترخاء بعد يوم طويل أو مجهود بدني\n✅ سهل الاستخدام في المنزل\n✅ تصميم مدمج وسهل الحمل والتخزين\n✅ مناسب للرجال والسيدات\n\n💆‍♀️ جهاز واحد لمناطق مختلفة\n\nبدل ما تحتاج جهاز لكل جزء من الجسم، تصميم MovaRelief المرن يخليك تغيّر طريقة استخدامه حسب المنطقة اللي عايز تعمل لها مساج.\n\nالكتف: امسك الجهاز ومرره على المنطقة بسهولة.\nالظهر والخصر: استخدم الأحزمة لتثبيته في المكان المناسب.\nالذراع والفخذ: ثبّته حول المنطقة للحصول على تجربة استخدام أكثر راحة.\n\n🏠 جلسة مساج في الوقت اللي يناسبك\n\nمش لازم تستنى لحد ما يكون عندك وقت تخرج. استخدم MovaRelief وأنت في البيت بعد الشغل، بعد التمرين أو أثناء وقت الاسترخاء.\n\n🏃 مناسب بعد النشاط اليومي\n\nبعد ساعات من الحركة أو الجلوس والعمل، جلسة المساج تساعدك على الاستمتاع بإحساس مريح والاسترخاء، وميزة MovaRelief إنك تقدر توجهه للمنطقة اللي محتاجة اهتمام.\n\n🎒 عملي وسهل الحمل\n\nتصميمه المدمج يخليه سهل التخزين، وكمان تقدر تاخده معاك أثناء السفر أو التنقل بدل أجهزة المساج الكبيرة.\n\n🎁 هدية عملية ومختلفة\n\nاختيار مناسب كهدية للأشخاص اللي بيقضوا وقت طويل في الشغل، بيتمرنوا، أو ببساطة بيحبوا الاسترخاء في البيت.\n\nMovaRelief | جهاز المساج متعدد المناطق 💆‍♀️\nمن الكتف للظهر والرجلين… راحتك في جهاز واحد.",
    "descriptionHtml": "<strong>MovaRelief | جهاز المساج متعدد المناطق 💆‍♀️✨</strong><br><br><strong>راحة أكتر لجسمك… بجهاز واحد تقدر تستخدمه على أكتر من منطقة!</strong><br><br><strong>بعد يوم طويل من الشغل، الوقوف أو المجهود، MovaRelief بيوفر لك تجربة مساج عملية ومريحة في البيت. تصميمه متعدد الاستخدامات يسمح باستخدامه على مناطق مختلفة من الجسم، سواء بالإمساك بالجهاز مباشرة أو باستخدام الأحزمة لتثبيته حسب المنطقة.</strong><br><br><strong>✨ المميزات:</strong><br><br><strong>✅ متعدد المناطق – جهاز واحد لاستخدامات مختلفة</strong><br><strong>✅ مناسب لمساج الكتفين والظهر والخصر والفخذين والذراعين</strong><br><strong>✅ تصميم عملي يساعدك على الوصول لمناطق مختلفة بسهولة</strong><br><strong>✅ يمكن استخدامه باليد مباشرة في مناطق مثل الكتف</strong><br><strong>✅ مزود بأحزمة لتسهيل تثبيته أثناء الاستخدام على مناطق مختلفة</strong><br><strong>✅ مناسب للاسترخاء بعد يوم طويل أو مجهود بدني</strong><br><strong>✅ سهل الاستخدام في المنزل</strong><br><strong>✅ تصميم مدمج وسهل الحمل والتخزين</strong><br><strong>✅ مناسب للرجال والسيدات</strong><br><br><strong>💆‍♀️ جهاز واحد لمناطق مختلفة</strong><br><br><strong>بدل ما تحتاج جهاز لكل جزء من الجسم، تصميم MovaRelief المرن يخليك تغيّر طريقة استخدامه حسب المنطقة اللي عايز تعمل لها مساج.</strong><br><br><strong>الكتف: امسك الجهاز ومرره على المنطقة بسهولة.</strong><br><strong>الظهر والخصر: استخدم الأحزمة لتثبيته في المكان المناسب.</strong><br><strong>الذراع والفخذ: ثبّته حول المنطقة للحصول على تجربة استخدام أكثر راحة.</strong><br><br><strong>🏠 جلسة مساج في الوقت اللي يناسبك</strong><br><br><strong>مش لازم تستنى لحد ما يكون عندك وقت تخرج. استخدم MovaRelief وأنت في البيت بعد الشغل، بعد التمرين أو أثناء وقت الاسترخاء.</strong><br><br><strong>🏃 مناسب بعد النشاط اليومي</strong><br><br><strong>بعد ساعات من الحركة أو الجلوس والعمل، جلسة المساج تساعدك على الاستمتاع بإحساس مريح والاسترخاء، وميزة MovaRelief إنك تقدر توجهه للمنطقة اللي محتاجة اهتمام.</strong><br><br><strong>🎒 عملي وسهل الحمل</strong><br><br><strong>تصميمه المدمج يخليه سهل التخزين، وكمان تقدر تاخده معاك أثناء السفر أو التنقل بدل أجهزة المساج الكبيرة.</strong><br><br><strong>🎁 هدية عملية ومختلفة</strong><br><br><strong>اختيار مناسب كهدية للأشخاص اللي بيقضوا وقت طويل في الشغل، بيتمرنوا، أو ببساطة بيحبوا الاسترخاء في البيت.</strong><br><br><strong>MovaRelief | جهاز المساج متعدد المناطق 💆‍♀️</strong><br><strong>من الكتف للظهر والرجلين… راحتك في جهاز واحد.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "مقاساتو؟",
        "aHtml": "الجهاز ١٥ في ١٦ سم ارتفاع ٥سم<br>طول الحزام متر ونص <br>عرض٨سم<br><span>لبس لحد ١٢٠</span>"
      },
      {
        "q": "كم وات؟",
        "aHtml": "30w"
      },
      {
        "q": "سرعته قد ايه ؟",
        "aHtml": "8 مستويات وأوضاع مختلفة تتحكمي فيها براحتك:<br>5 مستويات سرعة ثابتة (L1 - L5) من الهادي للقوي.<br>3 أنظمة اهتزاز متغيرة (P1 - P3) للمساج العميق وتنشيط العضلات."
      }
    ],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "181",
    "name": "المشط الحراري للشعر والدقن",
    "slug": "المشط-الحراري-للشعر-والدقن",
    "url": "https://sdf.cartiify.store/products/%D8%A7%D9%84%D9%85%D8%B4%D8%B7-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D9%8A-%D9%84%D9%84%D8%B4%D8%B9%D8%B1-%D9%88%D8%A7%D9%84%D8%AF%D9%82%D9%86",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 450,
    "oldPrice": 600,
    "image": "assets/media/367e00f3b52b.webp",
    "images": [
      "assets/media/367e00f3b52b.webp",
      "assets/media/d270a1efd9fe.webp",
      "assets/media/c436fc416a0a.webp",
      "assets/media/8704a712f9d5.webp",
      "assets/media/668b4ffa354f.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "المشط الحراري للشعر والدقن مشط حراري عملي ومتعدد الاستخدامات للرجال والنساء، يساعدك على ترتيب وتصفيف الشعر والدقن بسهولة في المنزل، للح...",
    "descriptionText": "المشط الحراري للشعر والدقن\n\nمشط حراري عملي ومتعدد الاستخدامات للرجال والنساء، يساعدك على ترتيب وتصفيف الشعر والدقن بسهولة في المنزل، للحصول على مظهر أنيق ومرتب في دقائق بدون الحاجة لوقت طويل أمام المرآة.\n\n✨ ليه هتحبه؟\n\n🔥 تصفيف حراري سريع يساعد على ترتيب الشعر وتنعيم مظهره.\n\n💇‍♂️ مناسب للشعر والدقن للرجال، ويساعد على التحكم في الشعر وتصفيفه بشكل أنيق.\n\n💇‍♀️ مناسب للنساء أيضًا لتصفيف الشعر وتقليل الهيشان ومنح الشعر مظهرًا أكثر ترتيبًا.\n\n🪮 تصميم المشط بالأسنان المتباعدة يساعد على تمرير الشعر بسهولة أثناء التصفيف.\n\n🌡️ أسنان حرارية مدمجة تساعد على توزيع الحرارة أثناء التمشيط.\n\n✨ يساعد على الحصول على مظهر أكثر نعومة وترتيبًا بدل الشعر المنفوش والعشوائي.\n\n🤲 تصميم مريح في الاستخدام يسمح بالتحكم في المشط أثناء التصفيف.\n\n⚡ تشغيل سريع وسهل للاستخدام اليومي قبل الخروج أو المناسبات.\n\n🏠 مناسب للاستخدام في المنزل ويوفر عليك وقت الذهاب لمصفف الشعر في كل مرة.\n\n👨 للرجال\n\nاستخدمه لتصفيف شعر الرأس والدقن وترتيب الشعر المبعثر والهيشان، والحصول على لوك أكثر أناقة وترتيبًا في وقت قصير.\n\n👩 للنساء\n\nيساعدك في ترتيب الشعر وتصفيفه وتقليل مظهر الهيشان، سواء قبل الخروج أو أثناء تجهيزك لمناسبة، مع الحفاظ على شكل الشعر مرتبًا وأنيقًا.\n\n💡 بدل ما تستخدم أدوات كتير...\n\nمشط واحد لتصفيف الشعر والدقن، عملي وسهل الاستخدام ومناسب للاستخدام اليومي للرجال والنساء.\n\n📦 مناسب لـ\n\n✔️ الشعر القصير والطويل\n✔️ الشعر المبعثر والمنفوش\n✔️ تصفيف الدقن للرجال\n✔️ الاستخدام اليومي\n✔️ الرجال والنساء\n✔️ المنزل والسفر\n\n🔥 النتيجة؟\n\nشعر مرتب + دقن منظمة + مظهر أنيق في دقائق.\n\nالمشط الحراري للشعر والدقن — لأن التصفيفة المرتبة بتفرق في شكل يومك كله.",
    "descriptionHtml": "<strong>المشط الحراري للشعر والدقن</strong><br><br><strong>مشط حراري عملي ومتعدد الاستخدامات للرجال والنساء، يساعدك على ترتيب وتصفيف الشعر والدقن بسهولة في المنزل، للحصول على مظهر أنيق ومرتب في دقائق بدون الحاجة لوقت طويل أمام المرآة.</strong><br><br><strong>✨ ليه هتحبه؟</strong><br><br><strong>🔥 تصفيف حراري سريع يساعد على ترتيب الشعر وتنعيم مظهره.</strong><br><br><strong>💇‍♂️ مناسب للشعر والدقن للرجال، ويساعد على التحكم في الشعر وتصفيفه بشكل أنيق.</strong><br><br><strong>💇‍♀️ مناسب للنساء أيضًا لتصفيف الشعر وتقليل الهيشان ومنح الشعر مظهرًا أكثر ترتيبًا.</strong><br><br><strong>🪮 تصميم المشط بالأسنان المتباعدة يساعد على تمرير الشعر بسهولة أثناء التصفيف.</strong><br><br><strong>🌡️ أسنان حرارية مدمجة تساعد على توزيع الحرارة أثناء التمشيط.</strong><br><br><strong>✨ يساعد على الحصول على مظهر أكثر نعومة وترتيبًا بدل الشعر المنفوش والعشوائي.</strong><br><br><strong>🤲 تصميم مريح في الاستخدام يسمح بالتحكم في المشط أثناء التصفيف.</strong><br><br><strong>⚡ تشغيل سريع وسهل للاستخدام اليومي قبل الخروج أو المناسبات.</strong><br><br><strong>🏠 مناسب للاستخدام في المنزل ويوفر عليك وقت الذهاب لمصفف الشعر في كل مرة.</strong><br><br><strong>👨 للرجال</strong><br><br><strong>استخدمه لتصفيف شعر الرأس والدقن وترتيب الشعر المبعثر والهيشان، والحصول على لوك أكثر أناقة وترتيبًا في وقت قصير.</strong><br><br><strong>👩 للنساء</strong><br><br><strong>يساعدك في ترتيب الشعر وتصفيفه وتقليل مظهر الهيشان، سواء قبل الخروج أو أثناء تجهيزك لمناسبة، مع الحفاظ على شكل الشعر مرتبًا وأنيقًا.</strong><br><br><strong>💡 بدل ما تستخدم أدوات كتير...</strong><br><br><strong>مشط واحد لتصفيف الشعر والدقن، عملي وسهل الاستخدام ومناسب للاستخدام اليومي للرجال والنساء.</strong><br><br><strong>📦 مناسب لـ</strong><br><br><strong>✔️ الشعر القصير والطويل</strong><br><strong>✔️ الشعر المبعثر والمنفوش</strong><br><strong>✔️ تصفيف الدقن للرجال</strong><br><strong>✔️ الاستخدام اليومي</strong><br><strong>✔️ الرجال والنساء</strong><br><strong>✔️ المنزل والسفر</strong><br><br><strong>🔥 النتيجة؟</strong><br><br><strong>شعر مرتب + دقن منظمة + مظهر أنيق في دقائق.</strong><br><br><strong>المشط الحراري للشعر والدقن — لأن التصفيفة المرتبة بتفرق في شكل يومك كله.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "179",
    "name": "جهاز المساج الكهربائي المتحرك 3d 💆‍♂️⚡",
    "slug": "جهاز-المساج-الكهربائي-المتحرك-3d",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A-%D8%A7%D9%84%D9%85%D8%AA%D8%AD%D8%B1%D9%83-3d",
    "category": "",
    "categoryIds": [],
    "price": 950,
    "oldPrice": null,
    "image": "assets/media/34fc92435c45.webp",
    "images": [
      "assets/media/34fc92435c45.webp",
      "assets/media/664a8a11aed4.webp",
      "assets/media/82220391a454.webp",
      "assets/media/261ab3e3270c.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز المساج الكهربائي المتحرك 3D 💆‍♂️⚡ استمتع بتجربة مساج مريحة في أي وقت ومن غير ما تحتاج تروح لمركز مساج! جهاز المساج الكهربائي المتح...",
    "descriptionText": "جهاز المساج الكهربائي المتحرك 3D 💆‍♂️⚡\n\nاستمتع بتجربة مساج مريحة في أي وقت ومن غير ما تحتاج تروح لمركز مساج!\n\nجهاز المساج الكهربائي المتحرك 3D مصمم عشان يمنحك تدليك مريح وعميق يساعدك على الاسترخاء بعد يوم طويل، بفضل حركة الرؤوس الدوّارة اللي بتعمل مساج ديناميكي وتخليك تتحكم في مستوى التدليك حسب احتياجك.\n\n✨ أهم المميزات:\n🔄 حركة رولينج 3D لمحاكاة إحساس المساج اليدوي.\n\n⚡ 3 سرعات للتدليك تقدر تختار منها المستوى المناسب ليك.\n\n💆‍♂️ مناسب لتدليك كل مناطق الجسم حسب احتياجك.\n\n🔋 بطارية قابلة لإعادة الشحن للاستخدام بسهولة ومن غير أسلاك.\n\n⏱️ بطارية تدوم لفترة طويلة وتسمح لك باستخدام الجهاز وقت ما تحتاجه.\n\n🤲 تصميم عملي ومريح في الإمساك والاستخدام.\n\n🏠 مناسب للاستخدام في البيت أو المكتب أو بعد يوم طويل.\n\n💯 ليه هتحبه؟\nبدل ما تستنى حد يعملك مساج، خلي جهاز المساج الكهربائي المتحرك 3D معاك دايمًا واستمتع بلحظات من الراحة والاسترخاء وقت ما تحتاجها.\n\nراحة أكتر… واسترخاء أسهل… في أي وقت! 💆‍♂️",
    "descriptionHtml": "<strong>جهاز المساج الكهربائي المتحرك 3D 💆‍♂️⚡</strong><br><strong>استمتع بتجربة مساج مريحة في أي وقت ومن غير ما تحتاج تروح لمركز مساج!</strong><br><br><strong>جهاز المساج الكهربائي المتحرك 3D مصمم عشان يمنحك تدليك مريح وعميق يساعدك على الاسترخاء بعد يوم طويل، بفضل حركة الرؤوس الدوّارة اللي بتعمل مساج ديناميكي وتخليك تتحكم في مستوى التدليك حسب احتياجك.</strong><br><br><strong>✨ أهم المميزات:</strong><br><strong>🔄 حركة رولينج 3D لمحاكاة إحساس المساج اليدوي.</strong><br><ul><li><br></li></ul><strong>⚡ 3 سرعات للتدليك تقدر تختار منها المستوى المناسب ليك.</strong><br><ul><li><br></li></ul><strong>💆‍♂️ مناسب لتدليك كل مناطق الجسم حسب احتياجك.</strong><br><ul><li><br></li></ul><strong>🔋 بطارية قابلة لإعادة الشحن للاستخدام بسهولة ومن غير أسلاك.</strong><br><ul><li><br></li></ul><strong>⏱️ بطارية تدوم لفترة طويلة وتسمح لك باستخدام الجهاز وقت ما تحتاجه.</strong><br><ul><li><br></li></ul><strong>🤲 تصميم عملي ومريح في الإمساك والاستخدام.</strong><br><ul><li><br></li></ul><strong>🏠 مناسب للاستخدام في البيت أو المكتب أو بعد يوم طويل.</strong><br><ul><li><br></li></ul><strong>💯 ليه هتحبه؟</strong><br><strong>بدل ما تستنى حد يعملك مساج، خلي جهاز المساج الكهربائي المتحرك 3D معاك دايمًا واستمتع بلحظات من الراحة والاسترخاء وقت ما تحتاجها.</strong><br><br><strong>راحة أكتر… واسترخاء أسهل… في أي وقت! 💆‍♂️</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "89",
      "244",
      "243",
      "242"
    ]
  },
  {
    "id": "176",
    "name": "جهاز قياس الضغط الناطق",
    "slug": "جهاز-قياس-الضغط-الناطق",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%82%D9%8A%D8%A7%D8%B3-%D8%A7%D9%84%D8%B6%D8%BA%D8%B7-%D8%A7%D9%84%D9%86%D8%A7%D8%B7%D9%82",
    "category": "11",
    "categoryIds": [
      "10",
      "3",
      "11"
    ],
    "price": 990,
    "oldPrice": null,
    "image": "assets/media/2bf1d73fc881.webp",
    "images": [
      "assets/media/2bf1d73fc881.webp",
      "assets/media/1b7081517102.webp",
      "assets/media/7acb149c8ae0.webp",
      "assets/media/6642cea163b2.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز قياس ضغط الدم الإلكتروني الناطق تابع ضغطك واطمّن على صحتك بسهولة من بيتك! مع جهاز قياس ضغط الدم الإلكتروني الناطق، تقدر تتابع ضغط...",
    "descriptionText": "جهاز قياس ضغط الدم الإلكتروني الناطق\n\nتابع ضغطك واطمّن على صحتك بسهولة من بيتك!\nمع جهاز قياس ضغط الدم الإلكتروني الناطق، تقدر تتابع ضغط الدم ومعدل ضربات القلب بكل سهولة وراحة، من غير خطوات معقدة أو الحاجة لمساعدة من حد.\nالجهاز بيجمع بين القياس الأوتوماتيكي، والنطق الصوتي، والشاشة الكبيرة الواضحة، وكمان بيوفرلك مرونة في التشغيل سواء بالحجارة أو بالكهرباء المباشرة، علشان تستخدمه بالطريقة الأنسب ليك.\nأهم المميزات:\nخاصية النطق الصوتي: بتساعدك تعرف نتائج القياس بسهولة من خلال الإرشادات والتنبيهات الصوتية.\n\nتشغيل بطريقتين: بيشتغل بـ 4 حجارة AA أو بالكهرباء المباشرة عن طريق مصدر طاقة مناسب.\n\nقياس أوتوماتيكي بضغطة زر: سهل الاستخدام ومش محتاج خطوات معقدة.\n\nشاشة LCD كبيرة 4.4 بوصة: بتعرض النتائج بأرقام واضحة وسهلة القراءة.\n\nقياس الضغط والنبض: بيقيس الضغط الانقباضي والانبساطي ومعدل ضربات القلب.\n\nمؤشر عدم انتظام ضربات القلب: بينبهك عند رصد عدم انتظام النبض أثناء القياس.\n\nذاكرة لحفظ القراءات: بيحفظ لحد 99 قراءة لكل مستخدم من مستخدمين، علشان تقدر تتابع قراءاتك السابقة.\n\nتنبيه لحركة الذراع: بيساعدك تتجنب الحركة اللي ممكن تأثر على نتيجة القياس.\n\nتصميم عملي وخفيف: سهل الحمل والتخزين ومناسب للاستخدام اليومي في البيت.\n\nليه تختار جهاز قياس الضغط الناطق؟\nلأنه بيجمع أهم المميزات اللي محتاجها في جهاز واحد: سهولة الاستخدام، ووضوح النتائج، والنطق الصوتي، ومرونة التشغيل بالحجارة أو الكهرباء.\nاختيار عملي لكبار السن ولكل شخص محتاج يتابع ضغطه بانتظام من راحة بيته.\nخلي متابعة ضغطك أسهل كل يوم مع جهاز قياس ضغط الدم الإلكتروني الناطق!",
    "descriptionHtml": "<strong>جهاز قياس ضغط الدم الإلكتروني الناطق</strong><br><br><strong>تابع ضغطك واطمّن على صحتك بسهولة من بيتك!</strong><br>مع جهاز قياس ضغط الدم الإلكتروني الناطق، تقدر تتابع ضغط الدم ومعدل ضربات القلب بكل سهولة وراحة، من غير خطوات معقدة أو الحاجة لمساعدة من حد.<br>الجهاز بيجمع بين <strong>القياس الأوتوماتيكي، والنطق الصوتي، والشاشة الكبيرة الواضحة</strong>، وكمان بيوفرلك مرونة في التشغيل سواء بالحجارة أو بالكهرباء المباشرة، علشان تستخدمه بالطريقة الأنسب ليك.<br><strong>أهم المميزات:</strong><br><strong>خاصية النطق الصوتي:</strong> بتساعدك تعرف نتائج القياس بسهولة من خلال الإرشادات والتنبيهات الصوتية.<br><ul><li><br></li></ul><strong>تشغيل بطريقتين:</strong> بيشتغل بـ 4 حجارة AA أو بالكهرباء المباشرة عن طريق مصدر طاقة مناسب.<br><ul><li><br></li></ul><strong>قياس أوتوماتيكي بضغطة زر:</strong> سهل الاستخدام ومش محتاج خطوات معقدة.<br><ul><li><br></li></ul><strong>شاشة LCD كبيرة 4.4 بوصة:</strong> بتعرض النتائج بأرقام واضحة وسهلة القراءة.<br><ul><li><br></li></ul><strong>قياس الضغط والنبض:</strong> بيقيس الضغط الانقباضي والانبساطي ومعدل ضربات القلب.<br><ul><li><br></li></ul><strong>مؤشر عدم انتظام ضربات القلب:</strong> بينبهك عند رصد عدم انتظام النبض أثناء القياس.<br><ul><li><br></li></ul><strong>ذاكرة لحفظ القراءات:</strong> بيحفظ لحد 99 قراءة لكل مستخدم من مستخدمين، علشان تقدر تتابع قراءاتك السابقة.<br><ul><li><br></li></ul><strong>تنبيه لحركة الذراع:</strong> بيساعدك تتجنب الحركة اللي ممكن تأثر على نتيجة القياس.<br><ul><li><br></li></ul><strong>تصميم عملي وخفيف:</strong> سهل الحمل والتخزين ومناسب للاستخدام اليومي في البيت.<br><ul><li><br></li></ul><strong>ليه تختار جهاز قياس الضغط الناطق؟</strong><br>لأنه بيجمع أهم المميزات اللي محتاجها في جهاز واحد: <strong>سهولة الاستخدام، ووضوح النتائج، والنطق الصوتي، ومرونة التشغيل بالحجارة أو الكهرباء.</strong><br>اختيار عملي لكبار السن ولكل شخص محتاج يتابع ضغطه بانتظام من راحة بيته.<br><strong>خلي متابعة ضغطك أسهل كل يوم مع جهاز قياس ضغط الدم الإلكتروني الناطق!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "175",
    "name": "مجموعة إزالة الشعر المتكاملة 5x1",
    "slug": "مجموعة-إزالة-الشعر-المتكاملة-5x1",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%85%D8%AA%D9%83%D8%A7%D9%85%D9%84%D8%A9-5x1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 850,
    "oldPrice": null,
    "image": "assets/media/3560a1bac20f.webp",
    "images": [
      "assets/media/3560a1bac20f.webp",
      "assets/media/06672d491852.webp",
      "assets/media/347ac4f769e5.webp",
      "assets/media/b82ce197add5.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مجموعة إزالة الشعر المتكاملة 5x1 ✨ كل احتياجات العناية الشخصية في جهاز واحد! ودّعي فوضى الأجهزة الكتير وخلي روتين العناية أسهل مع مجموع...",
    "descriptionText": "مجموعة إزالة الشعر المتكاملة 5x1\n\n✨ \nكل احتياجات العناية الشخصية في جهاز واحد!\nودّعي فوضى الأجهزة الكتير وخلي روتين العناية أسهل مع مجموعة إزالة الشعر المتكاملة 5x1، المصممة لتوفر لكِ أكثر من وظيفة في جهاز واحد، مع مجموعة من الرؤوس القابلة للتبديل للاستخدام حسب احتياجك.\n\n💗 مميزات مجموعة 5x1\n🔄 5 استخدامات في جهاز واحد لتسهيل روتين العناية الشخصية.\n\n✂️ رؤوس متعددة قابلة للتبديل للاستخدامات المختلفة.\n\n⚡ قابلة لإعادة الشحن للاستخدام بسهولة بدون الحاجة للبطاريات.\n\n🔌 شحن USB لسهولة الشحن في المنزل أو أثناء السفر.\n\n🎯 تصميم عملي يساعدك على العناية بالمناطق المختلفة بسهولة.\n\n🧳 حجم عملي ومناسب للسفر بدل حمل أجهزة متعددة.\n\n💎 تصميم أنيق وخفيف للاستخدام اليومي.\n\n📦 محتويات العلبة\n1 × ماكينة إزالة الشعر الرئيسية.\n\n1 × رأس تشذيب وإزالة الشعر.\n\n1 × رأس دقيق للمناطق الصغيرة.\n\n1 × رأس إزالة الشعر للمناطق الحساسة.\n\n1 × رأس حلاقة دائري.\n\n1 × مشط تحديد/تشذيب.\n\n1 × فرشاة تنظيف.\n\n1 × كابل شحن USB.\n\n🪒 عناية متكاملة في جهاز واحد\nالمجموعة بتوفر لكِ مجموعة من الرؤوس والملحقات المختلفة، بحيث تقدري تختاري الرأس المناسب حسب المنطقة والاستخدام، وتحافظي على مظهر مرتب ونظيف بسهولة وفي وقت أقل.\n\nمجموعة واحدة = عناية أسهل + أجهزة أقل + استخدامات أكتر ❤️\n\nمناسبة للاستخدام الشخصي في البيت، وكمان اختيار عملي للسفر والرحلات.\n\n🛒 اطلبي مجموعة إزالة الشعر المتكاملة 5x1 وخلي العناية الشخصية أسهل وأسرع!",
    "descriptionHtml": "<strong>مجموعة إزالة الشعر المتكاملة 5x1</strong><br><strong>✨ </strong><br><strong>كل احتياجات العناية الشخصية في جهاز واحد!</strong><br><strong>ودّعي فوضى الأجهزة الكتير وخلي روتين العناية أسهل مع مجموعة إزالة الشعر المتكاملة 5x1، المصممة لتوفر لكِ أكثر من وظيفة في جهاز واحد، مع مجموعة من الرؤوس القابلة للتبديل للاستخدام حسب احتياجك.</strong><br><br><strong>💗 مميزات مجموعة 5x1</strong><br><strong>🔄 5 استخدامات في جهاز واحد لتسهيل روتين العناية الشخصية.</strong><br><ul><li><br></li></ul><strong>✂️ رؤوس متعددة قابلة للتبديل للاستخدامات المختلفة.</strong><br><ul><li><br></li></ul><strong>⚡ قابلة لإعادة الشحن للاستخدام بسهولة بدون الحاجة للبطاريات.</strong><br><ul><li><br></li></ul><strong>🔌 شحن USB لسهولة الشحن في المنزل أو أثناء السفر.</strong><br><ul><li><br></li></ul><strong>🎯 تصميم عملي يساعدك على العناية بالمناطق المختلفة بسهولة.</strong><br><ul><li><br></li></ul><strong>🧳 حجم عملي ومناسب للسفر بدل حمل أجهزة متعددة.</strong><br><ul><li><br></li></ul><strong>💎 تصميم أنيق وخفيف للاستخدام اليومي.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العلبة</strong><br><strong>1 × ماكينة إزالة الشعر الرئيسية.</strong><br><ul><li><br></li></ul><strong>1 × رأس تشذيب وإزالة الشعر.</strong><br><ul><li><br></li></ul><strong>1 × رأس دقيق للمناطق الصغيرة.</strong><br><ul><li><br></li></ul><strong>1 × رأس إزالة الشعر للمناطق الحساسة.</strong><br><ul><li><br></li></ul><strong>1 × رأس حلاقة دائري.</strong><br><ul><li><br></li></ul><strong>1 × مشط تحديد/تشذيب.</strong><br><ul><li><br></li></ul><strong>1 × فرشاة تنظيف.</strong><br><ul><li><br></li></ul><strong>1 × كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>🪒 عناية متكاملة في جهاز واحد</strong><br><strong>المجموعة بتوفر لكِ مجموعة من الرؤوس والملحقات المختلفة، بحيث تقدري تختاري الرأس المناسب حسب المنطقة والاستخدام، وتحافظي على مظهر مرتب ونظيف بسهولة وفي وقت أقل.</strong><br><br><strong>مجموعة واحدة = عناية أسهل + أجهزة أقل + استخدامات أكتر ❤️</strong><br><br><strong>مناسبة للاستخدام الشخصي في البيت، وكمان اختيار عملي للسفر والرحلات.</strong><br><br><strong>🛒 اطلبي مجموعة إزالة الشعر المتكاملة 5x1 وخلي العناية الشخصية أسهل وأسرع!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "تفاصيل الشفرات",
        "aHtml": "* 🪒 الرأس الكبير المسطّح: إزالة شعر الجسم/الساقين، وبيشيل الشعر من سطح الجلد مش من الجذور.<br>* 👃 الرأس الرفيع: للمناطق الصغيرة والدقيقة، زي الأنف أو حول الحواجب.<br>* 👩 رأس الوجه: لإزالة شعر الوجه الخفيف.<br>* 💆‍♀️ رأس التدليك/التقشير الدائري: للعناية بالبشرة وتنشيطها، مش لإزالة الشعر من الجذور.<br>* 🔄 الرأس الدائري الصغير: غالبًا للتفاصيل والمناطق الحساسة حسب تصميم الموديل.<br><br>يعني لو سؤالك الأساسي: هل بتنتف الشعر من الجذور؟ → لأ، دي أقرب لماكينة تشذيب/حلاقة كهربائية، مش ماكينة نزع من الجذور زي الإبيلاتور"
      }
    ],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "174",
    "name": "جهاز تدليك الساقين والاسترخاء العضلي",
    "slug": "جهاز-تدليك-الساقين-والاسترخاء-العضلي",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%AA%D8%AF%D9%84%D9%8A%D9%83-%D8%A7%D9%84%D8%B3%D8%A7%D9%82%D9%8A%D9%86-%D9%88%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%B1%D8%AE%D8%A7%D8%A1-%D8%A7%D9%84%D8%B9%D8%B6%D9%84%D9%8A",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 650,
    "oldPrice": 900,
    "image": "assets/media/a3651085ada5.webp",
    "images": [
      "assets/media/a3651085ada5.webp",
      "assets/media/dc17394d6399.webp",
      "assets/media/b621bccd6e91.webp",
      "assets/media/a74bd87430fc.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز تدليك الساقين والاسترخاء العضلي خلي جلسة التدليك أسهل وأريح في البيت مع جهاز تدليك الساقين والاسترخاء العضلي 🦵✨ مصمم بتوزيع مميز م...",
    "descriptionText": "جهاز تدليك الساقين والاسترخاء العضلي\n\nخلي جلسة التدليك أسهل وأريح في البيت مع جهاز تدليك الساقين والاسترخاء العضلي 🦵✨\n\nمصمم بتوزيع مميز من 20 كرة تدليك متحركة، تساعد على تدليك عضلات الساقين أثناء تمرير الجهاز عليها، مع تصميم دائري عملي ومقابض جانبية تمنحك تحكم أفضل في حركة الجهاز.\n\n✨ أهم المميزات:\n20 كرة تدليك موزعة على الجهاز لتوفير نقاط تدليك متعددة.\n\nكرات تدليك بسطح مُحزّز لتعزيز الإحساس أثناء الاستخدام.\n\nالكرات تتحرك وتدور مع تمرير الجهاز على الساق.\n\nتصميم دائري يساعد على الوصول لمساحات مختلفة من الساق.\n\nمقابض جانبية لسهولة الإمساك والتحكم.\n\nاستخدام يدوي بسيط بدون الحاجة إلى كهرباء أو شحن.\n\nمناسب للاستخدام بعد التمارين والمجهود أو بعد يوم طويل من الوقوف.\n\nخفيف وعملي ويمكن استخدامه في المنزل بسهولة.\n\n📦 محتويات العلبة:\n1 × جهاز تدليك الساقين والاسترخاء العضلي 20 كرة.",
    "descriptionHtml": "<strong>جهاز تدليك الساقين والاسترخاء العضلي</strong><br><strong>خلي جلسة التدليك أسهل وأريح في البيت مع جهاز تدليك الساقين والاسترخاء العضلي 🦵✨</strong><br><br><strong>مصمم بتوزيع مميز من 20 كرة تدليك متحركة، تساعد على تدليك عضلات الساقين أثناء تمرير الجهاز عليها، مع تصميم دائري عملي ومقابض جانبية تمنحك تحكم أفضل في حركة الجهاز.</strong><br><br><strong>✨ أهم المميزات:</strong><br><strong>20 كرة تدليك موزعة على الجهاز لتوفير نقاط تدليك متعددة.</strong><br><ul><li><br></li></ul><strong>كرات تدليك بسطح مُحزّز لتعزيز الإحساس أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>الكرات تتحرك وتدور مع تمرير الجهاز على الساق.</strong><br><ul><li><br></li></ul><strong>تصميم دائري يساعد على الوصول لمساحات مختلفة من الساق.</strong><br><ul><li><br></li></ul><strong>مقابض جانبية لسهولة الإمساك والتحكم.</strong><br><ul><li><br></li></ul><strong>استخدام يدوي بسيط بدون الحاجة إلى كهرباء أو شحن.</strong><br><ul><li><br></li></ul><strong>مناسب للاستخدام بعد التمارين والمجهود أو بعد يوم طويل من الوقوف.</strong><br><ul><li><br></li></ul><strong>خفيف وعملي ويمكن استخدامه في المنزل بسهولة.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العلبة:</strong><br><strong>1 × جهاز تدليك الساقين والاسترخاء العضلي 20 كرة.</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "173",
    "name": "مكواة لفّ الشعر الاحترافية – موهير c606",
    "slug": "مكواة-لف-الشعر-الاحترافية-موهير-c606",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%83%D9%88%D8%A7%D8%A9-%D9%84%D9%81-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%A7%D8%AD%D8%AA%D8%B1%D8%A7%D9%81%D9%8A%D8%A9-%D9%85%D9%88%D9%87%D9%8A%D8%B1-c606",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 900,
    "oldPrice": 1200,
    "image": "assets/media/bb5e16f8ee0d.webp",
    "images": [
      "assets/media/bb5e16f8ee0d.webp",
      "assets/media/0b2b6af1f05b.webp",
      "assets/media/3cecaf376d93.webp",
      "assets/media/12a3c0e2e28d.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنه",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مكواة لفّ الشعر الاحترافية – موهير C606 حوّلي شعرك لإطلالة كيرلي أنيقة ومتناسقة في المنزل بسهولة مع مكواة لفّ الشعر الاحترافية من موهير...",
    "descriptionText": "مكواة لفّ الشعر الاحترافية – موهير C606\n\nحوّلي شعرك لإطلالة كيرلي أنيقة ومتناسقة في المنزل بسهولة مع مكواة لفّ الشعر الاحترافية من موهير C606.\n\nتصميمها العملي يساعدك على لفّ الخصلات وتصفيفها بشكل احترافي، مع أسطوانة سيراميكية ومقبض مريح وتحكم سهل أثناء الاستخدام، لتقدري تعملي ستايلات مختلفة تناسب كل مناسبة.\n\n✨ أهم المميزات:\n🔥 تسخين سريع لتوفير وقت التصفيف.\n\n💎 أسطوانة سيراميكية تساعد على توزيع الحرارة بشكل متناسق.\n\n🌡️ مستويات حرارة قابلة للتحكم.\n\n📺 مؤشر LED لمتابعة إعدادات الجهاز.\n\n🖐️ مقبض مريح وسهل الإمساك.\n\n🔄 سلك دوّار لحرية أكبر أثناء الاستخدام.\n\n🛡️ طرف حماية من الحرارة.\n\n💇‍♀️ مناسبة لعمل الكيرلي والتموجات بأشكال مختلفة.\n\n🏠 مناسبة للاستخدام المنزلي والاحترافي.\n\n💕 النتيجة:\nكيرلي مرتب، تموجات جذابة، وإطلالة تشبه تصفيف الصالونات وأنتِ في بيتك.\n\n📦 محتويات العلبة:\nمكواة لفّ الشعر موهير C606\n\nدليل الاستخدام\n\nالملحقات والتغليف المرفق مع المنتج",
    "descriptionHtml": "<em><strong> مكواة لفّ الشعر الاحترافية – موهير C606</strong></em><br><br><em>حوّلي شعرك لإطلالة </em><em><strong>كيرلي أنيقة ومتناسقة في المنزل</strong></em><em> بسهولة مع مكواة لفّ الشعر الاحترافية من </em><em><strong>موهير C606</strong></em><em>.</em><br><br><em>تصميمها العملي يساعدك على لفّ الخصلات وتصفيفها بشكل احترافي، مع أسطوانة سيراميكية ومقبض مريح وتحكم سهل أثناء الاستخدام، لتقدري تعملي ستايلات مختلفة تناسب كل مناسبة.</em><br><br><em><strong>✨ أهم المميزات:</strong></em><br><em>🔥 تسخين سريع لتوفير وقت التصفيف.</em><br><ul><li><br></li></ul><em>💎 أسطوانة سيراميكية تساعد على توزيع الحرارة بشكل متناسق.</em><br><ul><li><br></li></ul><em>🌡️ مستويات حرارة قابلة للتحكم.</em><br><ul><li><br></li></ul><em>📺 مؤشر LED لمتابعة إعدادات الجهاز.</em><br><ul><li><br></li></ul><em>🖐️ مقبض مريح وسهل الإمساك.</em><br><ul><li><br></li></ul><em>🔄 سلك دوّار لحرية أكبر أثناء الاستخدام.</em><br><ul><li><br></li></ul><em>🛡️ طرف حماية من الحرارة.</em><br><ul><li><br></li></ul><em>💇‍♀️ مناسبة لعمل الكيرلي والتموجات بأشكال مختلفة.</em><br><ul><li><br></li></ul><em>🏠 مناسبة للاستخدام المنزلي والاحترافي.</em><br><ul><li><br></li></ul><em><strong>💕 النتيجة:</strong></em><br><em><strong>كيرلي مرتب، تموجات جذابة، وإطلالة تشبه تصفيف الصالونات وأنتِ في بيتك.</strong></em><br><br><em><strong>📦 محتويات العلبة:</strong></em><br><em>مكواة لفّ الشعر </em><em><strong>موهير C606</strong></em><br><ul><li><br></li></ul><em>دليل الاستخدام</em><br><ul><li><br></li></ul><em>الملحقات والتغليف المرفق مع المنتج</em><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "مقاساتها؟",
        "aHtml": "طولها٤٠<br>عرض٤سم"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "172",
    "name": "مكواة تمويج وكثافة الشعر المثالية",
    "slug": "مكواة-تمويج-وكثافة-الشعر-المثالية",
    "url": "https://sdf.cartiify.store/products/%D9%85%D9%83%D9%88%D8%A7%D8%A9-%D8%AA%D9%85%D9%88%D9%8A%D8%AC-%D9%88%D9%83%D8%AB%D8%A7%D9%81%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%85%D8%AB%D8%A7%D9%84%D9%8A%D8%A9",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 890,
    "oldPrice": null,
    "image": "assets/media/d2a5df399146.webp",
    "images": [
      "assets/media/d2a5df399146.webp",
      "assets/media/908f2c788489.webp",
      "assets/media/45be96d8cc79.webp",
      "assets/media/1bb0a6e4c0b6.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🔥 مكواة تمويج وكثافة الشعر الاحترافية احصلي على تموجات جذابة وكثافة أوضح لشعرك في دقائق مع مكواة التمويج الاحترافية، المصممة لعمل تموجا...",
    "descriptionText": "🔥 مكواة تمويج وكثافة الشعر الاحترافية\n\nاحصلي على تموجات جذابة وكثافة أوضح لشعرك في دقائق مع مكواة التمويج الاحترافية، المصممة لعمل تموجات متناسقة وإضافة حجم وحيوية للشعر بسهولة في المنزل.\n\n✨ أهم المميزات:\n🌊 تمنح الشعر تموجات واضحة ومتناسقة.\n\n💇‍♀️ تساعد على إضافة كثافة وحجم للشعر.\n\n⚡ تسخين سريع لتوفير وقت التصفيف.\n\n🔥 تقنية تسخين تساعد على الوصول للحرارة بسرعة.\n\n🖐️ مقبض مريح لسهولة التحكم أثناء الاستخدام.\n\n🎀 تصميم عملي وأنيق وسهل الاستخدام.\n\n🏠 مناسبة للاستخدام المنزلي والصالونات.\n\n✨ مثالية لتغيير شكل الشعر وعمل إطلالة ويف جذابة.\n\n💕 النتيجة:\nشعر مموج، أكثر كثافة وحيوية، وإطلالة مرتبة كأنها من الصالون.\n\n📦 محتويات العلبة:\nمكواة تمويج وكثافة الشعر الاحترافية.\n\nدليل الاستخدام والملحقات المرفقة مع المنتج.",
    "descriptionHtml": "<strong>🔥 مكواة تمويج وكثافة الشعر الاحترافية</strong><br><br><strong>احصلي على تموجات جذابة وكثافة أوضح لشعرك في دقائق مع مكواة التمويج الاحترافية، المصممة لعمل تموجات متناسقة وإضافة حجم وحيوية للشعر بسهولة في المنزل.</strong><br><br><strong>✨ أهم المميزات:</strong><br><strong>🌊 تمنح الشعر تموجات واضحة ومتناسقة.</strong><br><ul><li><br></li></ul><strong>💇‍♀️ تساعد على إضافة كثافة وحجم للشعر.</strong><br><ul><li><br></li></ul><strong>⚡ تسخين سريع لتوفير وقت التصفيف.</strong><br><ul><li><br></li></ul><strong>🔥 تقنية تسخين تساعد على الوصول للحرارة بسرعة.</strong><br><ul><li><br></li></ul><strong>🖐️ مقبض مريح لسهولة التحكم أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>🎀 تصميم عملي وأنيق وسهل الاستخدام.</strong><br><ul><li><br></li></ul><strong>🏠 مناسبة للاستخدام المنزلي والصالونات.</strong><br><ul><li><br></li></ul><strong>✨ مثالية لتغيير شكل الشعر وعمل إطلالة ويف جذابة.</strong><br><ul><li><br></li></ul><strong>💕 النتيجة:</strong><br><strong>شعر مموج، أكثر كثافة وحيوية، وإطلالة مرتبة كأنها من الصالون.</strong><br><br><strong>📦 محتويات العلبة:</strong><br><strong>مكواة تمويج وكثافة الشعر الاحترافية.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام والملحقات المرفقة مع المنتج.</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "168",
    "name": "قناع نضارة الوجه المغناطيسي",
    "slug": "قناع-نضارة-الوجه-المغناطيسي",
    "url": "https://sdf.cartiify.store/products/%D9%82%D9%86%D8%A7%D8%B9-%D9%86%D8%B6%D8%A7%D8%B1%D8%A9-%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D8%A7%D9%84%D9%85%D8%BA%D9%86%D8%A7%D8%B7%D9%8A%D8%B3%D9%8A",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 390,
    "oldPrice": null,
    "image": "assets/media/7674da7c6c78.webp",
    "images": [
      "assets/media/7674da7c6c78.webp",
      "assets/media/99a65a9a09b4.webp",
      "assets/media/16f885421a02.webp",
      "assets/media/5d49692abbec.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "❤️ قناع الوجه المغناطيسي الجديد ماسك الوجه للعناية بالبشرة والعيون دلّعي بشرتك بعد يوم طويل مع قناع الوجه المغناطيسي الجديد، المصمم ليغ...",
    "descriptionText": "❤️ قناع الوجه المغناطيسي الجديد\n\nماسك الوجه للعناية بالبشرة والعيون\nدلّعي بشرتك بعد يوم طويل مع قناع الوجه المغناطيسي الجديد، المصمم ليغطي الوجه بالكامل ويوفر إحساسًا مريحًا ومنعشًا يساعدك على الاسترخاء والعناية بمنطقة الوجه والعينين بسهولة في المنزل.\n\nالقناع مصنوع من جل مرن يتكيف مع ملامح الوجه، ويمكن استخدامه باردًا أو دافئًا حسب احتياجك، مع فتحات للعينين والأنف والفم لراحة أكبر أثناء الاستخدام.\n\n✨ المميزات\n❄️ استخدام بارد: يمنح البشرة إحساسًا بالانتعاش والتهدئة ويساعد على تقليل مظهر الانتفاخ حول العينين مؤقتًا.\n\n🔥 استخدام دافئ: يمنح الوجه إحساسًا مريحًا بالدفء ويساعد على الاسترخاء بعد يوم طويل.\n\n👁️ عناية بمنطقة العين: مناسب للاسترخاء عند الشعور بإجهاد العينين.\n\n🧊 جل مرن: يظل مرنًا بعد التبريد ليساعد القناع على التكيف مع ملامح الوجه.\n\n🧲 تصميم بأيونات/نقاط مغناطيسية: موزعة على القناع ضمن تصميمه المميز.\n\n😌 تغطية كاملة للوجه: مصمم ليمنحك جلسة عناية واسترخاء متكاملة.\n\n🏠 سهل الاستخدام: استمتعي بجلسة عناية للوجه في منزلك وقت ما تحبي.\n\n♻️ قابل لإعادة الاستخدام: استخدميه مرارًا بدلًا من الماسكات ذات الاستخدام الواحد.\n\n💆‍♀️ مناسب لـ\nالاسترخاء بعد يوم مرهق، إنعاش الوجه، العناية بمنطقة حول العينين، وتقليل مظهر الانتفاخ المؤقت مع الاستخدام البارد.\n\n📦 محتويات العلبة\n1 × قناع الوجه المغناطيسي الجديد\n\n❤️ خلي وقت العناية ببشرتك لحظة راحة واسترخاء كل يوم.\n👇 اطلبي قناع الوجه المغناطيسي الجديد الآن",
    "descriptionHtml": "<strong>❤️ قناع الوجه المغناطيسي الجديد</strong><br><br><strong>ماسك الوجه للعناية بالبشرة والعيون</strong><br><strong>دلّعي بشرتك بعد يوم طويل مع قناع الوجه المغناطيسي الجديد، المصمم ليغطي الوجه بالكامل ويوفر إحساسًا مريحًا ومنعشًا يساعدك على الاسترخاء والعناية بمنطقة الوجه والعينين بسهولة في المنزل.</strong><br><br><strong>القناع مصنوع من جل مرن يتكيف مع ملامح الوجه، ويمكن استخدامه باردًا أو دافئًا حسب احتياجك، مع فتحات للعينين والأنف والفم لراحة أكبر أثناء الاستخدام.</strong><br><br><strong>✨ المميزات</strong><br><strong>❄️ استخدام بارد: يمنح البشرة إحساسًا بالانتعاش والتهدئة ويساعد على تقليل مظهر الانتفاخ حول العينين مؤقتًا.</strong><br><ul><li><br></li></ul><strong>🔥 استخدام دافئ: يمنح الوجه إحساسًا مريحًا بالدفء ويساعد على الاسترخاء بعد يوم طويل.</strong><br><ul><li><br></li></ul><strong>👁️ عناية بمنطقة العين: مناسب للاسترخاء عند الشعور بإجهاد العينين.</strong><br><ul><li><br></li></ul><strong>🧊 جل مرن: يظل مرنًا بعد التبريد ليساعد القناع على التكيف مع ملامح الوجه.</strong><br><ul><li><br></li></ul><strong>🧲 تصميم بأيونات/نقاط مغناطيسية: موزعة على القناع ضمن تصميمه المميز.</strong><br><ul><li><br></li></ul><strong>😌 تغطية كاملة للوجه: مصمم ليمنحك جلسة عناية واسترخاء متكاملة.</strong><br><ul><li><br></li></ul><strong>🏠 سهل الاستخدام: استمتعي بجلسة عناية للوجه في منزلك وقت ما تحبي.</strong><br><ul><li><br></li></ul><strong>♻️ قابل لإعادة الاستخدام: استخدميه مرارًا بدلًا من الماسكات ذات الاستخدام الواحد.</strong><br><ul><li><br></li></ul><strong>💆‍♀️ مناسب لـ</strong><br><strong>الاسترخاء بعد يوم مرهق، إنعاش الوجه، العناية بمنطقة حول العينين، وتقليل مظهر الانتفاخ المؤقت مع الاستخدام البارد.</strong><br><br><strong>📦 محتويات العلبة</strong><br><strong>1 × قناع الوجه المغناطيسي الجديد</strong><br><br><strong>❤️ خلي وقت العناية ببشرتك لحظة راحة واسترخاء كل يوم.</strong><br><strong>👇 اطلبي قناع الوجه المغناطيسي الجديد الآن</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "167",
    "name": "ماكينة إزالة الشعر بالخيط الأوتوماتيكة",
    "slug": "ماكينة-إزالة-الشعر-بالخيط-الأوتوماتيكة",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A8%D8%A7%D9%84%D8%AE%D9%8A%D8%B7-%D8%A7%D9%84%D8%A3%D9%88%D8%AA%D9%88%D9%85%D8%A7%D8%AA%D9%8A%D9%83%D8%A9",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 790,
    "oldPrice": null,
    "image": "assets/media/f3c654e5d78e.webp",
    "images": [
      "assets/media/f3c654e5d78e.webp",
      "assets/media/7ca0ecfc32d8.webp",
      "assets/media/1979b87afa00.webp",
      "assets/media/344c32c078b8.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز إزالة الشعر بالخيط الأوتوماتيكي ودّعي تعب الفتلة اليدوية واستمتعي بطريقة أسهل وأسرع لإزالة الشعر الزائد! ✨ جهاز إزالة الشعر بالخيط...",
    "descriptionText": "جهاز إزالة الشعر بالخيط الأوتوماتيكي\n\nودّعي تعب الفتلة اليدوية واستمتعي بطريقة أسهل وأسرع لإزالة الشعر الزائد! ✨\n\nجهاز إزالة الشعر بالخيط الأوتوماتيكي يعتمد على حركة الخيط المستمرة لالتقاط الشعر وإزالته من الجذور، بدون الحاجة للتحكم في الخيط بإيدك بالطريقة التقليدية. تصميمه المريح بيساعدك على التحكم أثناء الاستخدام والوصول للمناطق المختلفة بسهولة.\n\nأهم المميزات:\n✨ إزالة الشعر من الجذور باستخدام تقنية الخيط.\n\n🧵 حركة أوتوماتيكية للخيط بدل لف وتحريك الفتلة يدويًا.\n\n⚡ سريع وسهل الاستخدام ويوفر وقت ومجهود إزالة الشعر بالطريقة التقليدية.\n\n🎯 مناسب لإزالة الشعيرات الصغيرة والدقيقة.\n\n🤲 تصميم مريح لسهولة الإمساك والتحكم أثناء الاستخدام.\n\n🏠 مناسب للعناية الشخصية في المنزل بدون الحاجة لصالون تجميل.\n\n🔄 إمكانية تغيير الخيط وتجهيزه للاستخدام مرة أخرى.\n\nمناسب للاستخدام على:\nالوجه – الذقن – منطقة فوق الشفاه – وبعض مناطق الجسم المناسبة لاستخدام الخيط.\n\nمحتويات العلبة:\nجهاز إزالة الشعر بالخيط الأوتوماتيكي\n\nخيط إزالة الشعر\n\nملحقات الخيط\n\nمحول كهرباء\n\nكتيب تعليمات\n\nعناية أسهل ونتيجة مرتبة بالخيط… لكن بدون تعب الفتلة التقليدية.",
    "descriptionHtml": "<strong>جهاز إزالة الشعر بالخيط الأوتوماتيكي</strong><br><br><strong>ودّعي تعب الفتلة اليدوية واستمتعي بطريقة أسهل وأسرع لإزالة الشعر الزائد! ✨</strong><br><br><strong>جهاز إزالة الشعر بالخيط الأوتوماتيكي يعتمد على حركة الخيط المستمرة لالتقاط الشعر وإزالته من الجذور، بدون الحاجة للتحكم في الخيط بإيدك بالطريقة التقليدية. تصميمه المريح بيساعدك على التحكم أثناء الاستخدام والوصول للمناطق المختلفة بسهولة.</strong><br><br><strong>أهم المميزات:</strong><br><strong>✨ إزالة الشعر من الجذور باستخدام تقنية الخيط.</strong><br><ul><li><br></li></ul><strong>🧵 حركة أوتوماتيكية للخيط بدل لف وتحريك الفتلة يدويًا.</strong><br><ul><li><br></li></ul><strong>⚡ سريع وسهل الاستخدام ويوفر وقت ومجهود إزالة الشعر بالطريقة التقليدية.</strong><br><ul><li><br></li></ul><strong>🎯 مناسب لإزالة الشعيرات الصغيرة والدقيقة.</strong><br><ul><li><br></li></ul><strong>🤲 تصميم مريح لسهولة الإمساك والتحكم أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>🏠 مناسب للعناية الشخصية في المنزل بدون الحاجة لصالون تجميل.</strong><br><ul><li><br></li></ul><strong>🔄 إمكانية تغيير الخيط وتجهيزه للاستخدام مرة أخرى.</strong><br><ul><li><br></li></ul><strong>مناسب للاستخدام على:</strong><br><strong>الوجه – الذقن – منطقة فوق الشفاه – وبعض مناطق الجسم المناسبة لاستخدام الخيط.</strong><br><br><strong>محتويات العلبة:</strong><br><strong>جهاز إزالة الشعر بالخيط الأوتوماتيكي</strong><br><ul><li><br></li></ul><strong>خيط إزالة الشعر</strong><br><ul><li><br></li></ul><strong>ملحقات الخيط</strong><br><ul><li><br></li></ul><strong>محول كهرباء</strong><br><ul><li><br></li></ul><strong>كتيب تعليمات</strong><br><ul><li><br></li></ul><strong>عناية أسهل ونتيجة مرتبة بالخيط… لكن بدون تعب الفتلة التقليدية.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "166",
    "name": "ماكينة التنعيم kemei ثلاثية الرؤوس",
    "slug": "ماكينة-التنعيم-kemei-ثلاثية-الرؤوس",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D8%AA%D9%86%D8%B9%D9%8A%D9%85-kemei-%D8%AB%D9%84%D8%A7%D8%AB%D9%8A%D8%A9-%D8%A7%D9%84%D8%B1%D8%A4%D9%88%D8%B3",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 900,
    "oldPrice": 1250,
    "image": "assets/media/f57258852028.webp",
    "images": [
      "assets/media/f57258852028.webp",
      "assets/media/911ddaf50660.webp",
      "assets/media/59b2f15e10ad.webp",
      "assets/media/a650a47b9454.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة التنعيم Kemei ثلاثية الرؤوس استمتع بحلاقة سريعة وتنعيم مريح مع ماكينة Kemei ثلاثية الرؤوس، المصممة برؤوس دائرية مرنة تساعد على ا...",
    "descriptionText": "ماكينة التنعيم Kemei ثلاثية الرؤوس\n\nاستمتع بحلاقة سريعة وتنعيم مريح مع ماكينة Kemei ثلاثية الرؤوس، المصممة برؤوس دائرية مرنة تساعد على التحرك مع منحنيات الرأس والوجه للوصول للشعر من اتجاهات مختلفة وتمنحك نتيجة متساوية بأقل مجهود.\n\nمناسبة لتنعيم الرأس والوجه، وتصميمها العملي يخليها اختيار ممتاز للاستخدام اليومي في البيت أو أثناء السفر.\n\n⭐ أهم المميزات\n🔄 3 رؤوس حلاقة دوّارة لتغطية مساحة أكبر أثناء التنعيم.\n\n✨ تساعد على الوصول لحلاقة ناعمة ومتساوية.\n\n🖐️ تصميم مريح وسهل الإمساك والتحكم أثناء الاستخدام.\n\n🔋 بطارية قابلة للشحن للاستخدام بدون أسلاك.\n\n🔌 شحن USB عملي وسهل.\n\n📟 شاشة رقمية لمتابعة حالة الماكينة.\n\n💦 تصميم مقاوم للمياه IPX7 حسب بيانات العبوة.\n\n🧼 سهلة التنظيف والعناية بعد الاستخدام.\n\n🧳 حجم عملي مناسب للبيت والسفر.\n\n📦 محتويات العلبة\nماكينة التنعيم Kemei ثلاثية الرؤوس\n\nوحدة الرؤوس الثلاثية\n\nكابل شحن USB\n\nفرشاة تنظيف\n\nدليل الاستخدام\n\nعلبة المنتج\n\nتنعيم أسرع وتحكم أسهل في ماكينة واحدة 👌\n\n🛒 اطلب ماكينة التنعيم Kemei ثلاثية الرؤوس الآن.",
    "descriptionHtml": "<strong>ماكينة التنعيم Kemei ثلاثية الرؤوس</strong><br><strong>استمتع بحلاقة سريعة وتنعيم مريح مع ماكينة Kemei ثلاثية الرؤوس، المصممة برؤوس دائرية مرنة تساعد على التحرك مع منحنيات الرأس والوجه للوصول للشعر من اتجاهات مختلفة وتمنحك نتيجة متساوية بأقل مجهود.</strong><br><br><strong>مناسبة لتنعيم الرأس والوجه، وتصميمها العملي يخليها اختيار ممتاز للاستخدام اليومي في البيت أو أثناء السفر.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>🔄 3 رؤوس حلاقة دوّارة لتغطية مساحة أكبر أثناء التنعيم.</strong><br><ul><li><br></li></ul><strong>✨ تساعد على الوصول لحلاقة ناعمة ومتساوية.</strong><br><ul><li><br></li></ul><strong>🖐️ تصميم مريح وسهل الإمساك والتحكم أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>🔋 بطارية قابلة للشحن للاستخدام بدون أسلاك.</strong><br><ul><li><br></li></ul><strong>🔌 شحن USB عملي وسهل.</strong><br><ul><li><br></li></ul><strong>📟 شاشة رقمية لمتابعة حالة الماكينة.</strong><br><ul><li><br></li></ul><strong>💦 تصميم مقاوم للمياه IPX7 حسب بيانات العبوة.</strong><br><ul><li><br></li></ul><strong>🧼 سهلة التنظيف والعناية بعد الاستخدام.</strong><br><ul><li><br></li></ul><strong>🧳 حجم عملي مناسب للبيت والسفر.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العلبة</strong><br><strong>ماكينة التنعيم Kemei ثلاثية الرؤوس</strong><br><ul><li><br></li></ul><strong>وحدة الرؤوس الثلاثية</strong><br><ul><li><br></li></ul><strong>كابل شحن USB</strong><br><ul><li><br></li></ul><strong>فرشاة تنظيف</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام</strong><br><ul><li><br></li></ul><strong>علبة المنتج</strong><br><ul><li><br></li></ul><strong>تنعيم أسرع وتحكم أسهل في ماكينة واحدة 👌</strong><br><br><strong>🛒 اطلب ماكينة التنعيم Kemei ثلاثية الرؤوس الآن.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "165",
    "name": "كرات الكريستال الباردة لمساج الوجه وتقليل التجاعيد",
    "slug": "كرات-الكريستال-الباردة-لمساج-الوجه-وتقليل-التجاعيد",
    "url": "https://sdf.cartiify.store/products/%D9%83%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D9%83%D8%B1%D9%8A%D8%B3%D8%AA%D8%A7%D9%84-%D8%A7%D9%84%D8%A8%D8%A7%D8%B1%D8%AF%D8%A9-%D9%84%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D9%88%D8%AA%D9%82%D9%84%D9%8A%D9%84-%D8%A7%D9%84%D8%AA%D8%AC%D8%A7%D8%B9%D9%8A%D8%AF",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 400,
    "oldPrice": null,
    "image": "assets/media/12538032ef8b.webp",
    "images": [
      "assets/media/12538032ef8b.webp",
      "assets/media/5be468559675.webp",
      "assets/media/3bf7529a138f.webp",
      "assets/media/253f442c2b60.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "❄️ كرات الكريستال الباردة لمساج الوجه وتقليل التجاعيد خلي روتين العناية ببشرتك أكثر انتعاشًا وراحة مع كرات الكريستال الباردة، المصممة ل...",
    "descriptionText": "❄️ كرات الكريستال الباردة لمساج الوجه وتقليل التجاعيد\n\nخلي روتين العناية ببشرتك أكثر انتعاشًا وراحة مع كرات الكريستال الباردة، المصممة لتدليك الوجه بلطف والاستفادة من تأثير البرودة للمساعدة على تهدئة البشرة وتقليل مظهر الانتفاخ ومنح الوجه إحساسًا بالانتعاش والحيوية.\n\n✨ المميزات\n❄️ تأثير بارد ومنعش يساعد على تهدئة البشرة.\n\n💆‍♀️ مثالية لـ مساج الوجه والرقبة بطريقة سهلة ومريحة.\n\n✨ تساعد مع التدليك المنتظم على تحسين المظهر المؤقت للخطوط الدقيقة والتجاعيد.\n\n👀 تساعد على تقليل مظهر الانتفاخ خصوصًا حول منطقة العين.\n\n🌸 تمنح البشرة إحساسًا بالانتعاش وتساعدها على الظهور بمظهر أكثر حيوية.\n\n🔄 تصميم كروي يدور 360° لسهولة تمريره على مناطق الوجه المختلفة.\n\n🤲 مقابض مريحة تساعد على التحكم أثناء جلسة المساج.\n\n🧴 مناسبة للاستخدام ضمن روتين العناية بالبشرة ومع منتجات العناية المناسبة.\n\n📦 محتويات العبوة\n2 كرة كريستال باردة لمساج الوجه.\n\nعلبة حفظ وتغليف.\n\n💗 مناسبة للاستخدام على\nالخدين – الجبهة – منطقة حول العين – الفك – الرقبة.\n\nجلسة مساج باردة في البيت تساعدك على الاسترخاء وتمنح بشرتك إحساسًا بالانتعاش ومظهرًا أكثر حيوية وراحة.",
    "descriptionHtml": "<strong>❄️ كرات الكريستال الباردة لمساج الوجه وتقليل التجاعيد</strong><br><br><strong>خلي روتين العناية ببشرتك أكثر انتعاشًا وراحة مع كرات الكريستال الباردة، المصممة لتدليك الوجه بلطف والاستفادة من تأثير البرودة للمساعدة على تهدئة البشرة وتقليل مظهر الانتفاخ ومنح الوجه إحساسًا بالانتعاش والحيوية.</strong><br><br><strong>✨ المميزات</strong><br><strong>❄️ تأثير بارد ومنعش يساعد على تهدئة البشرة.</strong><br><ul><li><br></li></ul><strong>💆‍♀️ مثالية لـ مساج الوجه والرقبة بطريقة سهلة ومريحة.</strong><br><ul><li><br></li></ul><strong>✨ تساعد مع التدليك المنتظم على تحسين المظهر المؤقت للخطوط الدقيقة والتجاعيد.</strong><br><ul><li><br></li></ul><strong>👀 تساعد على تقليل مظهر الانتفاخ خصوصًا حول منطقة العين.</strong><br><ul><li><br></li></ul><strong>🌸 تمنح البشرة إحساسًا بالانتعاش وتساعدها على الظهور بمظهر أكثر حيوية.</strong><br><ul><li><br></li></ul><strong>🔄 تصميم كروي يدور 360° لسهولة تمريره على مناطق الوجه المختلفة.</strong><br><ul><li><br></li></ul><strong>🤲 مقابض مريحة تساعد على التحكم أثناء جلسة المساج.</strong><br><ul><li><br></li></ul><strong>🧴 مناسبة للاستخدام ضمن روتين العناية بالبشرة ومع منتجات العناية المناسبة.</strong><br><ul><li><br></li></ul><strong>📦 محتويات العبوة</strong><br><strong>2 كرة كريستال باردة لمساج الوجه.</strong><br><ul><li><br></li></ul><strong>علبة حفظ وتغليف.</strong><br><ul><li><br></li></ul><strong>💗 مناسبة للاستخدام على</strong><br><strong>الخدين – الجبهة – منطقة حول العين – الفك – الرقبة.</strong><br><br><strong>جلسة مساج باردة في البيت تساعدك على الاسترخاء وتمنح بشرتك إحساسًا بالانتعاش ومظهرًا أكثر حيوية وراحة.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "164",
    "name": "معقم وحافظة فرش الأسنان الذكية بالأشعة uv",
    "slug": "معقم-وحافظة-فرش-الأسنان-الذكية-بالأشعة-uv",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B9%D9%82%D9%85-%D9%88%D8%AD%D8%A7%D9%81%D8%B8%D8%A9-%D9%81%D8%B1%D8%B4-%D8%A7%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A7%D9%84%D8%B0%D9%83%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D8%A3%D8%B4%D8%B9%D8%A9-uv",
    "category": "3",
    "categoryIds": [
      "3",
      "11"
    ],
    "price": 700,
    "oldPrice": null,
    "image": "assets/media/fef3e5f98b6a.webp",
    "images": [
      "assets/media/fef3e5f98b6a.webp",
      "assets/media/6be044690a39.webp",
      "assets/media/55ace1060066.webp",
      "assets/media/e6365299473a.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "معقم وحافظة فرش الأسنان بالأشعة UV 🪥 فرش أنضف، حماية أفضل، وراحة أكتر ليك ولعيلتك! فرشة أسنانك بتستخدمها كل يوم، لكن هل فكرت إزاي تحافظ...",
    "descriptionText": "معقم وحافظة فرش الأسنان بالأشعة UV 🪥\n\nفرش أنضف، حماية أفضل، وراحة أكتر ليك ولعيلتك!\n\nفرشة أسنانك بتستخدمها كل يوم، لكن هل فكرت إزاي تحافظ عليها نظيفة وبعيدة عن الرطوبة؟\n\nمع معقم وحافظة فرش الأسنان بالأشعة UV هتقدر تحافظ على فرش أسنانك بطريقة عملية وصحية، بفضل تقنية التعقيم بالأشعة فوق البنفسجية ونظام التجفيف، في جهاز واحد بتصميم عصري وأنيق يناسب أي حمام.\n\n⭐ أهم المميزات\n\n✅ تعقيم بالأشعة UV: يساعد على تقليل الميكروبات الموجودة على فرش الأسنان باستخدام الأشعة فوق البنفسجية.\n\n✅ نظام تجفيف مدمج: يساعد على تقليل الرطوبة وتجفيف الفرش بعد الاستخدام.\n\n✅ تعقيم الفرش والكوب: مصمم لدعم تعقيم فرش الأسنان والكوب في نفس الوقت.\n\n✅ تشغيل بلمسة واحدة: زر تشغيل أمامي مضيء لسهولة الاستخدام والتحكم.\n\n✅ تشغيل بدون سلك مستمر: مش محتاج يفضل متوصل بالكهرباء أثناء الاستخدام.\n\n✅ تركيب سهل بدون تخريم: تقدر تثبته على حائط الحمام من غير الحاجة لاستخدام شنيور.\n\n✅ تصميم صغير وأنيق: بيوفر مساحة على الحوض وبيخلي فرش الأسنان منظمة في مكانها.\n\n✅ مناسب للاستخدام اليومي: اختيار عملي للعيلة يساعد على الحفاظ على نظافة الفرش وترتيب الحمام.\n\n📦 محتويات العبوة\n\n* جهاز معقم وحافظة فرش الأسنان بالأشعة UV.\n* ملحقات التثبيت حسب العبوة.\n\n💙 ليه تختار معقم فرش الأسنان UV؟\n\nلأن فرشة الأسنان النظيفة جزء مهم من روتين العناية اليومية، والجهاز بيساعدك تجمع بين التعقيم والتجفيف والتنظيم في مكان واحد، من غير زحمة أو مجهود.\n\n🛒 اطلبه دلوقتي وخلي العناية بفرش أسنان عيلتك أسهل كل يوم!",
    "descriptionHtml": "<strong>معقم وحافظة فرش الأسنان بالأشعة UV 🪥</strong><br><br><strong>فرش أنضف، حماية أفضل، وراحة أكتر ليك ولعيلتك!</strong><br><br><strong>فرشة أسنانك بتستخدمها كل يوم، لكن هل فكرت إزاي تحافظ عليها نظيفة وبعيدة عن الرطوبة؟</strong><br><br><strong>مع معقم وحافظة فرش الأسنان بالأشعة UV هتقدر تحافظ على فرش أسنانك بطريقة عملية وصحية، بفضل تقنية التعقيم بالأشعة فوق البنفسجية ونظام التجفيف، في جهاز واحد بتصميم عصري وأنيق يناسب أي حمام.</strong><br><br><strong>⭐ أهم المميزات</strong><br><br><strong>✅ تعقيم بالأشعة UV: يساعد على تقليل الميكروبات الموجودة على فرش الأسنان باستخدام الأشعة فوق البنفسجية.</strong><br><br><strong>✅ نظام تجفيف مدمج: يساعد على تقليل الرطوبة وتجفيف الفرش بعد الاستخدام.</strong><br><br><strong>✅ تعقيم الفرش والكوب: مصمم لدعم تعقيم فرش الأسنان والكوب في نفس الوقت.</strong><br><br><strong>✅ تشغيل بلمسة واحدة: زر تشغيل أمامي مضيء لسهولة الاستخدام والتحكم.</strong><br><br><strong>✅ تشغيل بدون سلك مستمر: مش محتاج يفضل متوصل بالكهرباء أثناء الاستخدام.</strong><br><br><strong>✅ تركيب سهل بدون تخريم: تقدر تثبته على حائط الحمام من غير الحاجة لاستخدام شنيور.</strong><br><br><strong>✅ تصميم صغير وأنيق: بيوفر مساحة على الحوض وبيخلي فرش الأسنان منظمة في مكانها.</strong><br><br><strong>✅ مناسب للاستخدام اليومي: اختيار عملي للعيلة يساعد على الحفاظ على نظافة الفرش وترتيب الحمام.</strong><br><br><strong>📦 محتويات العبوة</strong><br><br><strong>* جهاز معقم وحافظة فرش الأسنان بالأشعة UV.</strong><br><strong>* ملحقات التثبيت حسب العبوة.</strong><br><br><strong>💙 ليه تختار معقم فرش الأسنان UV؟</strong><br><br><strong>لأن فرشة الأسنان النظيفة جزء مهم من روتين العناية اليومية، والجهاز بيساعدك تجمع بين التعقيم والتجفيف والتنظيم في مكان واحد، من غير زحمة أو مجهود.</strong><br><br><strong>🛒 اطلبه دلوقتي وخلي العناية بفرش أسنان عيلتك أسهل كل يوم!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "20",
      "107",
      "97",
      "132"
    ]
  },
  {
    "id": "163",
    "name": "مشط تبخير الشعر",
    "slug": "مشط-تبخير-الشعر",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%B7-%D8%AA%D8%A8%D8%AE%D9%8A%D8%B1-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 690,
    "oldPrice": null,
    "image": "assets/media/a37ea4d5f108.webp",
    "images": [
      "assets/media/a37ea4d5f108.webp",
      "assets/media/84757b90876b.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مشط ومبخرة للشعر مش بس بيصفف شعرك، لأ كمان بيحرق البخور أوتوماتيك! يعني تقدري تعطري شعرك وانتي بتسرحيه، وفي نفس الوقت تاخدي ريحة بخور ج...",
    "descriptionText": "مشط ومبخرة للشعر مش بس بيصفف شعرك، لأ كمان بيحرق البخور أوتوماتيك! يعني تقدري تعطري شعرك وانتي بتسرحيه، وفي نفس الوقت تاخدي ريحة بخور جميلة ومنعشة. شكله شيك وسهل الاستخدام، وبيشتغل بالشحن، فمش هتحتاجي بطاريات ولا حاجة.\r\n\r\nالمميزات:\r\n\r\n💨 بخور أوتوماتيك: بيحرق البخور تلقائي ويديكي ريحة حلوة وانتِ بتستخدميه.\r\n🔋 قابل للشحن: فيه بطارية داخلية، يعني مفيش وجع دماغ بطاريات.\r\n💁‍♀️ 2 في 1: مشط + مبخرة في جهاز واحد.\r\n🎁 هداية حلوة: شكله أنيق وشيك، وفعلاً ينفع كهدية مميزة.\r\n🌬️ رائحة ثابتة: بينشر الريحة في الشعر بطريقة متساوية وسهلة.\r\n👜 محمول وسهل التنقل: حجمه صغير تقدري تاخديه معاكي في الشنطة.",
    "descriptionHtml": "مشط ومبخرة للشعر مش بس بيصفف شعرك، لأ كمان بيحرق البخور أوتوماتيك! يعني تقدري تعطري شعرك وانتي بتسرحيه، وفي نفس الوقت تاخدي ريحة بخور جميلة ومنعشة. شكله شيك وسهل الاستخدام، وبيشتغل بالشحن، فمش هتحتاجي بطاريات ولا حاجة.\r\n\r\nالمميزات:\r\n\r\n💨 بخور أوتوماتيك: بيحرق البخور تلقائي ويديكي ريحة حلوة وانتِ بتستخدميه.\r\n🔋 قابل للشحن: فيه بطارية داخلية، يعني مفيش وجع دماغ بطاريات.\r\n💁‍♀️ 2 في 1: مشط + مبخرة في جهاز واحد.\r\n🎁 هداية حلوة: شكله أنيق وشيك، وفعلاً ينفع كهدية مميزة.\r\n🌬️ رائحة ثابتة: بينشر الريحة في الشعر بطريقة متساوية وسهلة.\r\n👜 محمول وسهل التنقل: حجمه صغير تقدري تاخديه معاكي في الشنطة.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "19",
      "98",
      "106",
      "108"
    ]
  },
  {
    "id": "162",
    "name": "فرشاة تنظيف ومساج الوجه الذكية",
    "slug": "فرشاة-تنظيف-ومساج-الوجه-الذكية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A7%D8%A9-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D9%88%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D8%A7%D9%84%D8%B0%D9%83%D9%8A%D8%A9",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 650,
    "oldPrice": null,
    "image": "assets/media/99de6725613f.webp",
    "images": [
      "assets/media/99de6725613f.webp",
      "assets/media/c8da8fa229b8.webp",
      "assets/media/d58226ae3be5.webp",
      "assets/media/521cd6d29e8b.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "فرشاة تنظيف ومساج الوجه الذكية خلي روتين العناية ببشرتك أسهل مع فرشاة تنظيف ومساج الوجه الذكية، المصممة لتنظيف البشرة وتدليكها بلطف في...",
    "descriptionText": "فرشاة تنظيف ومساج الوجه الذكية\n\nخلي روتين العناية ببشرتك أسهل مع فرشاة تنظيف ومساج الوجه الذكية، المصممة لتنظيف البشرة وتدليكها بلطف في جهاز عملي وسهل الاستخدام، مع خاصية المساج الحراري لتجربة عناية أكثر راحة في البيت.\n✨ أهم المميزات:\n🫧 تساعد على تنظيف البشرة بعمق من الأوساخ والدهون المتراكمة.\n\n💜 سطح مزود بشعيرات سيليكون ناعمة لتنظيف وتدليك البشرة بلطف.\n\n🔥 مساج حراري دافئ يمنحك إحساسًا مريحًا أثناء الاستخدام.\n\n💆‍♀️ تجمع بين التنظيف والمساج والعناية الحرارية في جهاز واحد.\n\n🎚️ أزرار + و– للتحكم في مستوى التشغيل.\n\n👃 تصميم يساعد على الوصول للمناطق الدقيقة مثل جوانب الأنف.\n\n✨ مناسبة للاستخدام على الجبهة والخدود والذقن والرقبة.\n\n👜 تصميم يدوي مريح وسهل الاستخدام ضمن روتين العناية اليومي.\n\nتنظيف ومساج وعناية ببشرتك… بخطوة واحدة في البيت.",
    "descriptionHtml": "<strong>فرشاة تنظيف ومساج الوجه الذكية</strong><strong>خلي روتين العناية ببشرتك أسهل مع فرشاة تنظيف ومساج الوجه الذكية، المصممة لتنظيف البشرة وتدليكها بلطف في جهاز عملي وسهل الاستخدام، مع خاصية المساج الحراري لتجربة عناية أكثر راحة في البيت.</strong><br><strong>✨ أهم المميزات:</strong><br><strong>🫧 تساعد على تنظيف البشرة بعمق من الأوساخ والدهون المتراكمة.</strong><ul><li><br></li></ul><strong>💜 سطح مزود بشعيرات سيليكون ناعمة لتنظيف وتدليك البشرة بلطف.</strong><ul><li><br></li></ul><strong>🔥 مساج حراري دافئ يمنحك إحساسًا مريحًا أثناء الاستخدام.</strong><ul><li><br></li></ul><strong>💆‍♀️ تجمع بين التنظيف والمساج والعناية الحرارية في جهاز واحد.</strong><ul><li><br></li></ul><strong>🎚️ أزرار + و– للتحكم في مستوى التشغيل.</strong><ul><li><br></li></ul><strong>👃 تصميم يساعد على الوصول للمناطق الدقيقة مثل جوانب الأنف.</strong><ul><li><br></li></ul><strong>✨ مناسبة للاستخدام على الجبهة والخدود والذقن والرقبة.</strong><ul><li><br></li></ul><strong>👜 تصميم يدوي مريح وسهل الاستخدام ضمن روتين العناية اليومي.</strong><ul><li><br></li></ul><strong>تنظيف ومساج وعناية ببشرتك… بخطوة واحدة في البيت.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "154",
    "name": "جهاز مساج الرأس الكهربائي متعدد الأوضاع",
    "slug": "جهاز-مساج-الرأس-الكهربائي-متعدد-الأوضاع",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D8%B1%D8%A3%D8%B3-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A-%D9%85%D8%AA%D8%B9%D8%AF%D8%AF-%D8%A7%D9%84%D8%A3%D9%88%D8%B6%D8%A7%D8%B9",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 750,
    "oldPrice": null,
    "image": "assets/media/9b48007404c2.webp",
    "images": [
      "assets/media/9b48007404c2.webp",
      "assets/media/9350e41487c9.webp",
      "assets/media/a775323b6a39.webp",
      "assets/media/c713c8340f06.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز مساج الرأس الكهربائي متعدد الأوضاع استمتع بتجربة تدليك مريحة واسترخاء بعد يوم طويل من العمل والإجهاد، مع جهاز مساج الرأس الكهربائي...",
    "descriptionText": "جهاز مساج الرأس الكهربائي متعدد الأوضاع\n\nاستمتع بتجربة تدليك مريحة واسترخاء بعد يوم طويل من العمل والإجهاد، مع جهاز مساج الرأس الكهربائي متعدد الأوضاع، المصمم بـ8 أذرع تدليك تحيط بالرأس وتحاكي حركات التدليك اليدوي، لتمنحك إحساسًا بالراحة وتساعدك على تخفيف التوتر والاسترخاء دون الحاجة إلى استخدام اليدين.\n\nمميزات المنتج:\n\n8 أذرع للتدليك: لتوزيع المساج على مناطق متعددة من فروة الرأس.\n\nأوضاع تدليك متعددة: لاختيار الوضع المناسب لراحتك.\n\nمحاكاة التدليك اليدوي: لتجربة مساج مريحة وممتعة.\n\nيساعد على الاسترخاء: مثالي بعد يوم طويل من العمل والمجهود.\n\nتصميم مرن وخفيف الوزن: لسهولة ارتدائه واستخدامه.\n\nبطارية قابلة لإعادة الشحن: للاستخدام اللاسلكي دون التقيد بالأسلاك.\n\nمنفذ شحن Type-C: لسهولة إعادة الشحن.\n\nتحكم سهل: من خلال زر التشغيل ومؤشرات LED.\n\nمناسب للرجال والنساء وللاستخدام في المنزل أو المكتب.\n\nالمواصفات الفنية:\n\nالموديل: B02.\n\nالقدرة الكهربائية: 5 وات.\n\nجهد البطارية: 3.7 فولت.\n\nالأبعاد: 15 × 15 × 14 سم.\n\nمحتويات العبوة:\n\nجهاز مساج الرأس الكهربائي.\n\nكابل شحن USB.\n\nدليل الاستخدام.\n\nامنح نفسك لحظات من الراحة والاسترخاء بلمسة زر، واستمتع بتجربة مساج الرأس أينما كنت.",
    "descriptionHtml": "<strong>جهاز مساج الرأس الكهربائي متعدد الأوضاع</strong><br><br><strong>استمتع بتجربة تدليك مريحة واسترخاء بعد يوم طويل من العمل والإجهاد، مع جهاز مساج الرأس الكهربائي متعدد الأوضاع، المصمم بـ8 أذرع تدليك تحيط بالرأس وتحاكي حركات التدليك اليدوي، لتمنحك إحساسًا بالراحة وتساعدك على تخفيف التوتر والاسترخاء دون الحاجة إلى استخدام اليدين.</strong><br><br><strong>مميزات المنتج:</strong><br><br><strong>8 أذرع للتدليك: لتوزيع المساج على مناطق متعددة من فروة الرأس.</strong><br><ul><li><br></li></ul><strong>أوضاع تدليك متعددة: لاختيار الوضع المناسب لراحتك.</strong><br><ul><li><br></li></ul><strong>محاكاة التدليك اليدوي: لتجربة مساج مريحة وممتعة.</strong><br><ul><li><br></li></ul><strong>يساعد على الاسترخاء: مثالي بعد يوم طويل من العمل والمجهود.</strong><br><ul><li><br></li></ul><strong>تصميم مرن وخفيف الوزن: لسهولة ارتدائه واستخدامه.</strong><br><ul><li><br></li></ul><strong>بطارية قابلة لإعادة الشحن: للاستخدام اللاسلكي دون التقيد بالأسلاك.</strong><br><ul><li><br></li></ul><strong>منفذ شحن Type-C: لسهولة إعادة الشحن.</strong><br><ul><li><br></li></ul><strong>تحكم سهل: من خلال زر التشغيل ومؤشرات LED.</strong><br><ul><li><br></li></ul><strong>مناسب للرجال والنساء وللاستخدام في المنزل أو المكتب.</strong><br><ul><li><br></li></ul><strong>المواصفات الفنية:</strong><br><br><strong>الموديل: B02.</strong><br><ul><li><br></li></ul><strong>القدرة الكهربائية: 5 وات.</strong><br><ul><li><br></li></ul><strong>جهد البطارية: 3.7 فولت.</strong><br><ul><li><br></li></ul><strong>الأبعاد: 15 × 15 × 14 سم.</strong><br><ul><li><br></li></ul><strong>محتويات العبوة:</strong><br><br><strong>جهاز مساج الرأس الكهربائي.</strong><br><ul><li><br></li></ul><strong>كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>امنح نفسك لحظات من الراحة والاسترخاء بلمسة زر، واستمتع بتجربة مساج الرأس أينما كنت.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "153",
    "name": "مشد الخصر والبطن الحراري بتقنية الضغط الثلاثي",
    "slug": "مشد-الخصر-والبطن-الحراري-بتقنية-الضغط-الثلاثي",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%AF-%D8%A7%D9%84%D8%AE%D8%B5%D8%B1-%D9%88%D8%A7%D9%84%D8%A8%D8%B7%D9%86-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D9%8A-%D8%A8%D8%AA%D9%82%D9%86%D9%8A%D8%A9-%D8%A7%D9%84%D8%B6%D8%BA%D8%B7-%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D9%8A",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 460,
    "oldPrice": null,
    "image": "assets/media/893e57d492b6.webp",
    "images": [
      "assets/media/893e57d492b6.webp",
      "assets/media/48fe6baa3f49.webp",
      "assets/media/09b9ec4a61ef.webp",
      "assets/media/0b3b3df11611.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مشد الخصر والبطن الحراري بتقنية الضغط الثلاثي استمتعي بإطلالة أكثر تناسقًا مع مشد الخصر والبطن الحراري، المصمم بعناية لشد منطقة البطن و...",
    "descriptionText": "مشد الخصر والبطن الحراري بتقنية الضغط الثلاثي\n\nاستمتعي بإطلالة أكثر تناسقًا مع مشد الخصر والبطن الحراري، المصمم بعناية لشد منطقة البطن وتحديد الخصر أثناء ارتدائه، بفضل تصميمه المتكامل الذي يجمع بين الخامة الحرارية، والدعامات المرنة، وثلاثة مستويات للتحكم في الضغط، لتحصلي على درجة الشد المناسبة لكِ.\n\nمميزات المنتج:\n\nتقنية الضغط الثلاثي: ثلاثة صفوف من المشابك للتحكم في درجة الشد حسب احتياجك.\n\nخامة حرارية: تساعد على الاحتفاظ بحرارة الجسم وزيادة التعرق أثناء الارتداء.\n\n6 دعامات فولاذية مرنة: تساعد على دعم الظهر والحفاظ على ثبات المشد.\n\nأحزمة ضغط جانبية: تمنح منطقة البطن والخصر دعمًا إضافيًا.\n\nحمالات كتف قابلة للتعديل: لملاءمة أفضل وثبات أثناء الحركة.\n\nتصميم متكامل: يغطي منطقة البطن والخصر والظهر.\n\nسهولة الارتداء والخلع: بفضل المشابك الأمامية العملية.\n\nتصميم أنيق: يمكن ارتداؤه أسفل الملابس المناسبة للحصول على مظهر أكثر تناسقًا.\n\nمقاس 1 ( تحت وزن 90 كيلو)\n\nمقاس 2 ( فوق وزن 90 كيلو )\n\nمحتويات العبوة:\n\n- 1 × مشد الخصر والبطن الحراري باللون الأسود.\n\nتحكم في درجة الشد، دعم متكامل وإطلالة أكثر تناسقًا.",
    "descriptionHtml": "<strong>مشد الخصر والبطن الحراري بتقنية الضغط الثلاثي</strong><br><br><strong>استمتعي بإطلالة أكثر تناسقًا مع مشد الخصر والبطن الحراري، المصمم بعناية لشد منطقة البطن وتحديد الخصر أثناء ارتدائه، بفضل تصميمه المتكامل الذي يجمع بين الخامة الحرارية، والدعامات المرنة، وثلاثة مستويات للتحكم في الضغط، لتحصلي على درجة الشد المناسبة لكِ.</strong><br><br><strong>مميزات المنتج:</strong><br><br><strong>تقنية الضغط الثلاثي: ثلاثة صفوف من المشابك للتحكم في درجة الشد حسب احتياجك.</strong><br><ul><li><br></li></ul><strong>خامة حرارية: تساعد على الاحتفاظ بحرارة الجسم وزيادة التعرق أثناء الارتداء.</strong><br><ul><li><br></li></ul><strong>6 دعامات فولاذية مرنة: تساعد على دعم الظهر والحفاظ على ثبات المشد.</strong><br><ul><li><br></li></ul><strong>أحزمة ضغط جانبية: تمنح منطقة البطن والخصر دعمًا إضافيًا.</strong><br><ul><li><br></li></ul><strong>حمالات كتف قابلة للتعديل: لملاءمة أفضل وثبات أثناء الحركة.</strong><br><ul><li><br></li></ul><strong>تصميم متكامل: يغطي منطقة البطن والخصر والظهر.</strong><br><ul><li><br></li></ul><strong>سهولة الارتداء والخلع: بفضل المشابك الأمامية العملية.</strong><br><ul><li><br></li></ul><strong>تصميم أنيق: يمكن ارتداؤه أسفل الملابس المناسبة للحصول على مظهر أكثر تناسقًا.</strong><br><ul><li><br></li></ul><br><br>مقاس 1 ( تحت وزن 90 كيلو)<br><br>مقاس 2 ( فوق وزن 90 كيلو )<br><br><strong>محتويات العبوة:</strong><br><br><strong>- 1 × مشد الخصر والبطن الحراري باللون الأسود.</strong><br><br><strong>تحكم في درجة الشد، دعم متكامل وإطلالة أكثر تناسقًا.</strong>",
    "variants": [
      {
        "label": "مقاس 1 ( تحت وزن 90 كيلو)",
        "price": 460,
        "available": true,
        "sku": "6b100cfb7dfcc4203a828e49"
      },
      {
        "label": "مقاس 2(فوق وزن 90 كيلو)",
        "price": 460,
        "available": true,
        "sku": "6b13f28f67ba098d8fb916a8"
      }
    ],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "152",
    "name": "مثبت الركبة بنظام التحكم في الضغط",
    "slug": "مثبت-الركبة-بنظام-التحكم-في-الضغط",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%AB%D8%A8%D8%AA-%D8%A7%D9%84%D8%B1%D9%83%D8%A8%D8%A9-%D8%A8%D9%86%D8%B8%D8%A7%D9%85-%D8%A7%D9%84%D8%AA%D8%AD%D9%83%D9%85-%D9%81%D9%8A-%D8%A7%D9%84%D8%B6%D8%BA%D8%B7",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 550,
    "oldPrice": 600,
    "image": "assets/media/96cb82cfce95.webp",
    "images": [
      "assets/media/96cb82cfce95.webp",
      "assets/media/9e511aca64a0.webp",
      "assets/media/057f6edd23c4.webp",
      "assets/media/49da749b4639.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنه",
    "isDeal": true,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مثبت الركبة بنظام التحكم في الضغط استمتع بدعم أفضل وثبات أكبر أثناء الحركة مع مثبت الركبة بنظام التحكم في الضغط، المصمم بتقنية الشد الد...",
    "descriptionText": "مثبت الركبة بنظام التحكم في الضغط\n\nاستمتع بدعم أفضل وثبات أكبر أثناء الحركة مع مثبت الركبة بنظام التحكم في الضغط، المصمم بتقنية الشد الدوّار التي تتيح لك ضبط درجة الإحكام بسهولة حسب احتياجك.\n\nيتميز بتصميم مرن ومريح يحيط بالركبة، ويوفر ضغطًا قابلًا للتعديل يساعد على دعم المفصل أثناء المشي والتمارين الرياضية والأنشطة اليومية.\n\nالمميزات:\n\nنظام شد دوّار للتحكم بسهولة في درجة الضغط والإحكام.\n\nيساعد على دعم وثبات مفصل الركبة أثناء الحركة.\n\nضغط محيطي بزاوية 360 درجة.\n\nتصميم مرن يتناسب مع حركة الركبة الطبيعية.\n\nيساعد على تخفيف الشعور بالإجهاد أثناء الأنشطة اليومية.\n\nنسيج يسمح بمرور الهواء ويقلل تراكم الرطوبة.\n\nتصميم محكم يساعد على تقليل الانزلاق أثناء الاستخدام.\n\nسهل الارتداء والخلع وضبط درجة الشد.\n\nمناسب للمشي والتمارين الرياضية والأنشطة اليومية.\n\nمناسب للرجال والنساء عند اختيار المقاس المناسب.\n\nالخامات:\n\nمزيج من النايلون والإسباندكس والمطاط، يجمع بين المرونة والمتانة والراحة.\n\nطريقة الاستخدام:\n\nارتدِ المثبت حول الركبة، ثم أدر مفتاح التحكم تدريجيًا حتى تصل إلى درجة الإحكام المريحة دون ضغط مفرط.\n\nدعم متوازن، ضغط قابل للتحكم، وحركة بثقة أكبر.",
    "descriptionHtml": "<strong>مثبت الركبة بنظام التحكم في الضغط</strong><br><br><strong>استمتع بدعم أفضل وثبات أكبر أثناء الحركة مع مثبت الركبة بنظام التحكم في الضغط، المصمم بتقنية الشد الدوّار التي تتيح لك ضبط درجة الإحكام بسهولة حسب احتياجك.</strong><br><br><strong>يتميز بتصميم مرن ومريح يحيط بالركبة، ويوفر ضغطًا قابلًا للتعديل يساعد على دعم المفصل أثناء المشي والتمارين الرياضية والأنشطة اليومية.</strong><br><br><strong>المميزات:</strong><br><br><strong>نظام شد دوّار للتحكم بسهولة في درجة الضغط والإحكام.</strong><br><ul><li><br></li></ul><strong>يساعد على دعم وثبات مفصل الركبة أثناء الحركة.</strong><br><ul><li><br></li></ul><strong>ضغط محيطي بزاوية 360 درجة.</strong><br><ul><li><br></li></ul><strong>تصميم مرن يتناسب مع حركة الركبة الطبيعية.</strong><br><ul><li><br></li></ul><strong>يساعد على تخفيف الشعور بالإجهاد أثناء الأنشطة اليومية.</strong><br><ul><li><br></li></ul><strong>نسيج يسمح بمرور الهواء ويقلل تراكم الرطوبة.</strong><br><ul><li><br></li></ul><strong>تصميم محكم يساعد على تقليل الانزلاق أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>سهل الارتداء والخلع وضبط درجة الشد.</strong><br><ul><li><br></li></ul><strong>مناسب للمشي والتمارين الرياضية والأنشطة اليومية.</strong><br><ul><li><br></li></ul><strong>مناسب للرجال والنساء عند اختيار المقاس المناسب.</strong><br><ul><li><br></li></ul><strong>الخامات:</strong><br><br><strong>مزيج من النايلون والإسباندكس والمطاط، يجمع بين المرونة والمتانة والراحة.</strong><br><br><strong>طريقة الاستخدام:</strong><br><br><strong>ارتدِ المثبت حول الركبة، ثم أدر مفتاح التحكم تدريجيًا حتى تصل إلى درجة الإحكام المريحة دون ضغط مفرط.</strong><br><br><strong>دعم متوازن، ضغط قابل للتحكم، وحركة بثقة أكبر.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "139",
    "name": "جهاز قياس الأكسجين والنبض بالإصبع",
    "slug": "جهاز-قياس-الأكسجين-والنبض-بالإصبع",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%82%D9%8A%D8%A7%D8%B3-%D8%A7%D9%84%D8%A3%D9%83%D8%B3%D8%AC%D9%8A%D9%86-%D9%88%D8%A7%D9%84%D9%86%D8%A8%D8%B6-%D8%A8%D8%A7%D9%84%D8%A5%D8%B5%D8%A8%D8%B9",
    "category": "",
    "categoryIds": [],
    "price": 499,
    "oldPrice": null,
    "image": "assets/media/acea1a6aa93f.webp",
    "images": [
      "assets/media/acea1a6aa93f.webp",
      "assets/media/19f0e4074e6b.webp",
      "assets/media/d524d3ae3742.webp",
      "assets/media/62bf689b49f4.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز قياس الأكسجين والنبض بالإصبع تابع نسبة تشبع الأكسجين في الدم ومعدل النبض بسهولة وفي ثواني من خلال جهاز صغير وعملي للاستخدام المنزل...",
    "descriptionText": "جهاز قياس الأكسجين والنبض بالإصبع\n\nتابع نسبة تشبع الأكسجين في الدم ومعدل النبض بسهولة وفي ثواني من خلال جهاز صغير وعملي للاستخدام المنزلي. كل اللي عليك تحط إصبعك داخل الجهاز، وتظهر القراءات على الشاشة الرقمية بشكل واضح وسريع.\n\nحجمه المدمج وخفة وزنه يخلوه سهل الاستخدام والحمل، ومناسب للاحتفاظ به في البيت أو أخذه معك أثناء التنقل.\n\nأهم المميزات:\nقياس نسبة تشبع الأكسجين SpO₂ في الدم.\n\nقياس معدل النبض وعرضه على الشاشة.\n\nتشغيل بسيط وسريع عن طريق الإصبع.\n\nشاشة رقمية واضحة وملونة لسهولة قراءة النتائج.\n\nتصميم صغير وخفيف وسهل الحمل والتخزين.\n\nمناسب للاستخدام المنزلي ومتابعة القراءات بشكل دوري.\n\nلا يحتاج تجهيزات معقدة للاستخدام.\n\nطريقة الاستخدام:\nضع إصبعك داخل الجهاز، ثم شغّله وانتظر لبضع ثوانٍ مع إبقاء اليد ثابتة حتى تظهر القراءة على الشاشة.\n\nمحتويات المنتج:\nجهاز قياس الأكسجين والنبض بالإصبع.\n\nعبوة المنتج.",
    "descriptionHtml": "<strong>جهاز قياس الأكسجين والنبض بالإصبع</strong><br><strong>تابع نسبة تشبع الأكسجين في الدم ومعدل النبض بسهولة وفي ثواني من خلال جهاز صغير وعملي للاستخدام المنزلي. كل اللي عليك تحط إصبعك داخل الجهاز، وتظهر القراءات على الشاشة الرقمية بشكل واضح وسريع.</strong><br><br><strong>حجمه المدمج وخفة وزنه يخلوه سهل الاستخدام والحمل، ومناسب للاحتفاظ به في البيت أو أخذه معك أثناء التنقل.</strong><br><br><strong>أهم المميزات:</strong><br><strong>قياس نسبة تشبع الأكسجين SpO₂ في الدم.</strong><br><ul><li><br></li></ul><strong>قياس معدل النبض وعرضه على الشاشة.</strong><br><ul><li><br></li></ul><strong>تشغيل بسيط وسريع عن طريق الإصبع.</strong><br><ul><li><br></li></ul><strong>شاشة رقمية واضحة وملونة لسهولة قراءة النتائج.</strong><br><ul><li><br></li></ul><strong>تصميم صغير وخفيف وسهل الحمل والتخزين.</strong><br><ul><li><br></li></ul><strong>مناسب للاستخدام المنزلي ومتابعة القراءات بشكل دوري.</strong><br><ul><li><br></li></ul><strong>لا يحتاج تجهيزات معقدة للاستخدام.</strong><br><ul><li><br></li></ul><strong>طريقة الاستخدام:</strong><br><strong>ضع إصبعك داخل الجهاز، ثم شغّله وانتظر لبضع ثوانٍ مع إبقاء اليد ثابتة حتى تظهر القراءة على الشاشة.</strong><br><br><strong>محتويات المنتج:</strong><br><strong>جهاز قياس الأكسجين والنبض بالإصبع.</strong><br><ul><li><br></li></ul><strong>عبوة المنتج.</strong><br><ul><li><br></li></ul>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "هل الجهاز بيقيس السكر ؟",
        "aHtml": "لا مش بيقيس"
      }
    ],
    "bump": null,
    "relatedIds": [
      "89",
      "244",
      "243",
      "242"
    ]
  },
  {
    "id": "135",
    "name": "جهاز مساج القدم بالرول الدوّار",
    "slug": "جهاز-مساج-القدم-بالرول-الدوار",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D9%82%D8%AF%D9%85-%D8%A8%D8%A7%D9%84%D8%B1%D9%88%D9%84-%D8%A7%D9%84%D8%AF%D9%88%D8%A7%D8%B1",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 600,
    "oldPrice": null,
    "image": "assets/media/e6484f835709.webp",
    "images": [
      "assets/media/e6484f835709.webp",
      "assets/media/cbc9f7ef6917.webp",
      "assets/media/7c83ffc59e05.webp",
      "assets/media/a17b1531ba79.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز مساج القدم بالرول الدوّار بعد يوم طويل من الوقوف أو الحركة، دلّع رجلك بمساج مريح وإنت قاعد في البيت. جهاز مساج القدم بالرول الدوّا...",
    "descriptionText": "جهاز مساج القدم بالرول الدوّار\n\nبعد يوم طويل من الوقوف أو الحركة، دلّع رجلك بمساج مريح وإنت قاعد في البيت. جهاز مساج القدم بالرول الدوّار مصمم برولات متعددة تتحرك مع تمرير القدم عليها، علشان توفر تدليكًا ميكانيكيًا لباطن القدم بطريقة سهلة ومن غير كهرباء أو شحن.\n\nتصميمه بيسمح لك تتحكم في قوة المساج بنفسك عن طريق مقدار الضغط وحركة القدم، ومع وجود الرولات البارزة والكرات المعدنية تقدر تمرر قدمك على مناطق مختلفة للحصول على تجربة تدليك متنوعة.\n\nأهم المميزات:\nرولات دوّارة متعددة لتدليك باطن القدم.\n\nكرات بارزة تساعد على توفير نقاط ضغط مختلفة أثناء التدليك.\n\n6 كرات معدنية إضافية للمساج.\n\nتستخدمه وإنت قاعد على الكرسي أو الكنبة.\n\nبدون كهرباء، بطاريات أو شحن.\n\nسهل الاستخدام في البيت أو المكتب.\n\nتصميم مسطح وسهل التخزين.\n\nحواف مستديرة لراحة أكبر أثناء الاستخدام.\n\nطريقة الاستخدام:\nضع الجهاز على أرض ثابتة، وحط قدميك على الرولات، وبعدها حرّك القدمين للأمام والخلف مع الضغط بالدرجة المريحة ليك.\n\nمحتويات المنتج:\n1 × جهاز مساج القدم بالرول الدوّار.",
    "descriptionHtml": "<strong>جهاز مساج القدم بالرول الدوّار</strong><br><strong>بعد يوم طويل من الوقوف أو الحركة، دلّع رجلك بمساج مريح وإنت قاعد في البيت. جهاز مساج القدم بالرول الدوّار مصمم برولات متعددة تتحرك مع تمرير القدم عليها، علشان توفر تدليكًا ميكانيكيًا لباطن القدم بطريقة سهلة ومن غير كهرباء أو شحن.</strong><br><strong>تصميمه بيسمح لك تتحكم في قوة المساج بنفسك عن طريق مقدار الضغط وحركة القدم، ومع وجود الرولات البارزة والكرات المعدنية تقدر تمرر قدمك على مناطق مختلفة للحصول على تجربة تدليك متنوعة.</strong><br><br><strong>أهم المميزات:</strong><br><strong>رولات دوّارة متعددة لتدليك باطن القدم.</strong><br><ul><li><br></li></ul><strong>كرات بارزة تساعد على توفير نقاط ضغط مختلفة أثناء التدليك.</strong><br><ul><li><br></li></ul><strong>6 كرات معدنية إضافية للمساج.</strong><br><ul><li><br></li></ul><strong>تستخدمه وإنت قاعد على الكرسي أو الكنبة.</strong><br><ul><li><br></li></ul><strong>بدون كهرباء، بطاريات أو شحن.</strong><br><ul><li><br></li></ul><strong>سهل الاستخدام في البيت أو المكتب.</strong><br><ul><li><br></li></ul><strong>تصميم مسطح وسهل التخزين.</strong><br><ul><li><br></li></ul><strong>حواف مستديرة لراحة أكبر أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>طريقة الاستخدام:</strong><br><strong>ضع الجهاز على أرض ثابتة، وحط قدميك على الرولات، وبعدها حرّك القدمين للأمام والخلف مع الضغط بالدرجة المريحة ليك.</strong><br><br><strong>محتويات المنتج:</strong><br><strong>1 × جهاز مساج القدم بالرول الدوّار.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "132",
    "name": "جهاز غسيل فرشة المكياج",
    "slug": "جهاز-غسيل-فرشة-المكياج",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%BA%D8%B3%D9%8A%D9%84-%D9%81%D8%B1%D8%B4%D8%A9-%D8%A7%D9%84%D9%85%D9%83%D9%8A%D8%A7%D8%AC",
    "category": "3",
    "categoryIds": [
      "3"
    ],
    "price": 390,
    "oldPrice": null,
    "image": "assets/media/3de188d9effc.webp",
    "images": [
      "assets/media/3de188d9effc.webp",
      "assets/media/fe90c6f4b4d5.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنه",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "🧼 ماكينة تنظيف فرش الميكب الكهربا - بتشتغل بالـ USB لو بتزهقي من تنظيف فرش الميكب على إيدك، يبقى الجهاز ده هينقذك بجد! ده جهاز صغير وخف...",
    "descriptionText": "🧼 ماكينة تنظيف فرش الميكب الكهربا - بتشتغل بالـ USB لو بتزهقي من تنظيف فرش الميكب على إيدك، يبقى الجهاز ده هينقذك بجد! ده جهاز صغير وخفيف تقدر تشيليه معاكي في أي حتة، بيشتغل بالبطارية وكمان بيتشحن USB، يعني ولا أسلاك ولا بهدلة. ✅ مميزاته: 🔋 بطارية قوية: فيها بطارية ليثيوم 1300mAh، يعني تشتغل معاكي وقت طويل من غير ما تفصل. 🌀 تنضيف عميق وسريع: بتدور الفرشة بسرعة وبتنضفها من غير ما تبهدلي الدنيا حواليكي. 🧳 محمولة وخفيفة: حجمها صغير وسهل تتنقلي بيها، تنفع للبيت والسفر. 💧 تنضيف كل أنواع الفرش: سواء فرشة فونديشن، بودر أو آي شادو، بتنضفهم كلهم. 🔇 شغالة بهدوء: صوتها هادي ومش هتزعجك وإنتي بتستخدميها. 💡 سهل الاستخدام: بضغطة زر بتشتغل، ومش محتاجة شحن كل شوية.",
    "descriptionHtml": "🧼 ماكينة تنظيف فرش الميكب الكهربا - بتشتغل بالـ USB لو بتزهقي من تنظيف فرش الميكب على إيدك، يبقى الجهاز ده هينقذك بجد! ده جهاز صغير وخفيف تقدر تشيليه معاكي في أي حتة، بيشتغل بالبطارية وكمان بيتشحن USB، يعني ولا أسلاك ولا بهدلة. ✅ مميزاته: 🔋 بطارية قوية: فيها بطارية ليثيوم 1300mAh، يعني تشتغل معاكي وقت طويل من غير ما تفصل. 🌀 تنضيف عميق وسريع: بتدور الفرشة بسرعة وبتنضفها من غير ما تبهدلي الدنيا حواليكي. 🧳 محمولة وخفيفة: حجمها صغير وسهل تتنقلي بيها، تنفع للبيت والسفر. 💧 تنضيف كل أنواع الفرش: سواء فرشة فونديشن، بودر أو آي شادو، بتنضفهم كلهم. 🔇 شغالة بهدوء: صوتها هادي ومش هتزعجك وإنتي بتستخدميها. 💡 سهل الاستخدام: بضغطة زر بتشتغل، ومش محتاجة شحن كل شوية.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "20",
      "107",
      "97",
      "232"
    ]
  },
  {
    "id": "129",
    "name": "جهاز yes لإزالة الشعر",
    "slug": "جهاز-yes-لإزالة-الشعر",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-yes-%D9%84%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 499,
    "oldPrice": 600,
    "image": "assets/media/c496d7f88770.webp",
    "images": [
      "assets/media/c496d7f88770.webp",
      "assets/media/cb3f923ef613.webp"
    ],
    "brand": "Yes",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز ياس الازاله الشعر yes hair Remover إزالة الشعر بدون الم بقي في البيت اسهل. • *المميزات* • الماكينة فيها سينسور يعني مش هتشتغل غير...",
    "descriptionText": "جهاز ياس الازاله الشعر yes hair Remover إزالة الشعر بدون الم بقي في البيت اسهل. • *المميزات* • الماكينة فيها سينسور يعني مش هتشتغل غير لما تحطيها على جسمك. • الماكينة معاها 2 شفرة (حلاقة- تنعيم)علشان تختاري اللي يريحك و ينفع مع جسمك.. • هتقدري تستخدمي علي كل جسمك حتى الأماكن الحساسة و وشك و أيد و رجلك. • معاها غطاء علشان يحافظ علي الجهاز و الشفرة. • الماكينة صغيرة وحجمها خفيف يعني هتعرفي تاخديها معاكي في شنطتك. • الجهاز بيتشحن ومعاه الشاحن كامل الرأس و الوصلة",
    "descriptionHtml": "جهاز ياس الازاله الشعر yes hair Remover إزالة الشعر بدون الم بقي في البيت اسهل. • *المميزات* • الماكينة فيها سينسور يعني مش هتشتغل غير لما تحطيها على جسمك. • الماكينة معاها 2 شفرة (حلاقة- تنعيم)علشان تختاري اللي يريحك و ينفع مع جسمك.. • هتقدري تستخدمي علي كل جسمك حتى الأماكن الحساسة و وشك و أيد و رجلك. • معاها غطاء علشان يحافظ علي الجهاز و الشفرة. • الماكينة صغيرة وحجمها خفيف يعني هتعرفي تاخديها معاكي في شنطتك. • الجهاز بيتشحن ومعاه الشاحن كامل الرأس و الوصلة",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "121",
    "name": "جهاز مساج الجسم بتقنية ems",
    "slug": "جهاز-مساج-الجسم-بتقنية-ems",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D9%85%D8%B3%D8%A7%D8%AC-%D8%A7%D9%84%D8%AC%D8%B3%D9%85-%D8%A8%D8%AA%D9%82%D9%86%D9%8A%D8%A9-ems",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 650,
    "oldPrice": 790,
    "image": "assets/media/fd153892965c.webp",
    "images": [
      "assets/media/fd153892965c.webp",
      "assets/media/51b6a77a89c4.webp",
      "assets/media/a8d897123f63.webp",
      "assets/media/cb257bfad380.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز مساج الجسم بتقنية EMS راحة واسترخاء لعضلات جسمك في أي وقت ومن غير ما تحتاج تروح لمراكز المساج! بعد يوم طويل من الشغل أو التمرين، ج...",
    "descriptionText": "جهاز مساج الجسم بتقنية EMS\n\nراحة واسترخاء لعضلات جسمك في أي وقت ومن غير ما تحتاج تروح لمراكز المساج!\n\nبعد يوم طويل من الشغل أو التمرين، جسمك محتاج شوية راحة. مع جهاز مساج الجسم بتقنية EMS، استمتع بتجربة تدليك عملية ومريحة تساعدك على استرخاء العضلات وتقليل الإحساس بالإجهاد، وأنت في بيتك.\n\nالجهاز بيعتمد على تقنية EMS اللي بتستخدم نبضات كهربائية خفيفة لتحفيز العضلات، علشان يوفرلك تجربة مساج مريحة وسهلة الاستخدام.\n\nأهم مميزات الجهاز\nتقنية EMS: بتساعد على تحفيز العضلات باستخدام نبضات كهربائية خفيفة.\n\nالتحكم في شدة المساج: تقدر تختار مستوى النبضات المناسب لراحتك.\n\nاستخدامات متعددة: مناسب لمناطق مختلفة من الجسم زي البطن والخصر والظهر، حسب تعليمات الجهاز.\n\nتصميم عملي ومريح: سهل التثبيت والاستخدام من غير مجهود.\n\nسهل التحكم: تشغيل بسيط لتجربة مساج عملية.\n\nخفيف وسهل الحمل: تقدر تستخدمه في البيت أو تاخده معاك أثناء السفر.\n\nموفر للوقت والمجهود: استمتع بجلسة مساج في الوقت اللي يناسبك.\n\nمحتويات المنتج\nجهاز مساج الجسم بتقنية EMS.\n\nوحدة التحكم.\n\nملحقات التشغيل والتثبيت المرفقة.\n\nليه تختار جهاز مساج الجسم بتقنية EMS؟\nلأنه بيجمع بين سهولة الاستخدام وتقنية تحفيز العضلات في تصميم عملي، علشان تستمتع بتجربة مساج مريحة من غير أجهزة كبيرة أو خطوات معقدة.\n\nخلي راحة عضلاتك جزء من روتينك اليومي!\n\nاطلب جهاز مساج الجسم بتقنية EMS دلوقتي واستمتع بتجربة تدليك مريحة في بيتك.",
    "descriptionHtml": "<strong>جهاز مساج الجسم بتقنية EMS</strong><br><br><strong>راحة واسترخاء لعضلات جسمك في أي وقت ومن غير ما تحتاج تروح لمراكز المساج!</strong><br><br><strong>بعد يوم طويل من الشغل أو التمرين، جسمك محتاج شوية راحة. مع جهاز مساج الجسم بتقنية EMS، استمتع بتجربة تدليك عملية ومريحة تساعدك على استرخاء العضلات وتقليل الإحساس بالإجهاد، وأنت في بيتك.</strong><br><br><strong>الجهاز بيعتمد على تقنية EMS اللي بتستخدم نبضات كهربائية خفيفة لتحفيز العضلات، علشان يوفرلك تجربة مساج مريحة وسهلة الاستخدام.</strong><br><br><strong>أهم مميزات الجهاز</strong><br><strong>تقنية EMS: بتساعد على تحفيز العضلات باستخدام نبضات كهربائية خفيفة.</strong><br><ul><li><br></li></ul><strong>التحكم في شدة المساج: تقدر تختار مستوى النبضات المناسب لراحتك.</strong><br><ul><li><br></li></ul><strong>استخدامات متعددة: مناسب لمناطق مختلفة من الجسم زي البطن والخصر والظهر، حسب تعليمات الجهاز.</strong><br><ul><li><br></li></ul><strong>تصميم عملي ومريح: سهل التثبيت والاستخدام من غير مجهود.</strong><br><ul><li><br></li></ul><strong>سهل التحكم: تشغيل بسيط لتجربة مساج عملية.</strong><br><ul><li><br></li></ul><strong>خفيف وسهل الحمل: تقدر تستخدمه في البيت أو تاخده معاك أثناء السفر.</strong><br><ul><li><br></li></ul><strong>موفر للوقت والمجهود: استمتع بجلسة مساج في الوقت اللي يناسبك.</strong><br><ul><li><br></li></ul><strong>محتويات المنتج</strong><br><strong>جهاز مساج الجسم بتقنية EMS.</strong><br><ul><li><br></li></ul><strong>وحدة التحكم.</strong><br><ul><li><br></li></ul><strong>ملحقات التشغيل والتثبيت المرفقة.</strong><br><ul><li><br></li></ul><strong>ليه تختار جهاز مساج الجسم بتقنية EMS؟</strong><br><strong>لأنه بيجمع بين سهولة الاستخدام وتقنية تحفيز العضلات في تصميم عملي، علشان تستمتع بتجربة مساج مريحة من غير أجهزة كبيرة أو خطوات معقدة.</strong><br><br><strong>خلي راحة عضلاتك جزء من روتينك اليومي!</strong><br><br><strong>اطلب جهاز مساج الجسم بتقنية EMS دلوقتي واستمتع بتجربة تدليك مريحة في بيتك.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "120",
    "name": "دعامة الركبة الذكية",
    "slug": "دعامة-الركبة-الذكية",
    "url": "https://sdf.cartiify.store/products/%D8%AF%D8%B9%D8%A7%D9%85%D8%A9-%D8%A7%D9%84%D8%B1%D9%83%D8%A8%D8%A9-%D8%A7%D9%84%D8%B0%D9%83%D9%8A%D8%A9",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 350,
    "oldPrice": null,
    "image": "assets/media/d53f80ae51bc.webp",
    "images": [
      "assets/media/d53f80ae51bc.webp",
      "assets/media/9bf40e229e1e.webp",
      "assets/media/b8f485553e52.webp",
      "assets/media/41be9ed34f36.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ودّع ألم الركبة وارجع تركض بثقة! 🔥 دعامة الركبة الذكية هتكون صديقك الجديد في التمرين، الجري، أو حتى في يومك العادي. مصممة بتكنولوجيا ال...",
    "descriptionText": "ودّع ألم الركبة وارجع تركض بثقة!\n\n🔥 دعامة الركبة الذكية هتكون صديقك الجديد في التمرين، الجري، أو حتى في يومك العادي.\nمصممة بتكنولوجيا الضغط التدريجي اللي بتحسن الدورة الدموية وتحافظ على ثبات المفصل 👌\n(المنتج قطعه واحده)\n💪 المميزات:\n\nخامة مرنة ومسامية تسمح بمرور الهواء – مريحة حتى مع الاستخدام الطويل.\n\nضغط متوازن بيقلل التورم ويدعم الركبة أثناء الحركة.\n\nمقاومة للانزلاق بفضل حزام التثبيت العلوي.\n\nمثالية للرياضيين، كبار السن، أو أي حد بيعاني من التهاب المفاصل أو إجهاد الركبة.\n\nشكل أنيق باللون الأسود وخطوط نيون خضراء ولون الاسود وخطوط برتقاني.\n\n🎯 الاستخدام:\nللجري، التمرين، صعود السلالم، المشي الطويل أو بعد الإصابات لتقليل الألم وتسريع التعافي.",
    "descriptionHtml": "<strong>ودّع ألم الركبة وارجع تركض بثقة!</strong><br><br><strong>🔥 دعامة الركبة الذكية هتكون صديقك الجديد في التمرين، الجري، أو حتى في يومك العادي.</strong><br><strong>مصممة بتكنولوجيا الضغط التدريجي اللي بتحسن الدورة الدموية وتحافظ على ثبات المفصل 👌</strong><br>(<strong>المنتج قطعه واحده</strong>)<br><strong>💪 المميزات:</strong><br><br><strong>خامة مرنة ومسامية تسمح بمرور الهواء – مريحة حتى مع الاستخدام الطويل.</strong><br><br><strong>ضغط متوازن بيقلل التورم ويدعم الركبة أثناء الحركة.</strong><br><br><strong>مقاومة للانزلاق بفضل حزام التثبيت العلوي.</strong><br><br><strong>مثالية للرياضيين، كبار السن، أو أي حد بيعاني من التهاب المفاصل أو إجهاد الركبة.</strong><br><br><strong>شكل أنيق باللون الأسود وخطوط نيون خضراء ولون الاسود وخطوط برتقاني.</strong><br><br><strong>🎯 الاستخدام:</strong><br><strong>للجري، التمرين، صعود السلالم، المشي الطويل أو بعد الإصابات لتقليل الألم وتسريع التعافي.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "مقاس",
        "aHtml": "طول٢٧<br>عرض١٧سم"
      },
      {
        "q": "الماتريل",
        "aHtml": "<strong>قماش مطاطي (نايلون + سباندكس أو بوليستر + سباندكس)، مع جزء داخلي سميك من فوم داعم (EVA أو إسفنج) لامتصاص الصدمات</strong>"
      }
    ],
    "bump": null,
    "relatedIds": [
      "95",
      "99",
      "97",
      "109"
    ]
  },
  {
    "id": "116",
    "name": "مشط فرد وتسريح الشعر الكهربائي",
    "slug": "مشط-فرد-وتسريح-الشعر-الكهربائي",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%B7-%D9%81%D8%B1%D8%AF-%D9%88%D8%AA%D8%B3%D8%B1%D9%8A%D8%AD-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 390,
    "oldPrice": null,
    "image": "assets/media/2575a9252c38.webp",
    "images": [
      "assets/media/2575a9252c38.webp",
      "assets/media/d5162e98ce4a.webp",
      "assets/media/dd28e52acc68.webp",
      "assets/media/27a52b990b56.webp",
      "assets/media/a5a7cfe6507c.webp",
      "assets/media/b5cfd39aed83.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ده مشط فرد وتسريح الشعر الكهربائي الجيل التاني، عملي جدًا وسهل الاستخدام 🔥 لو نفسك تصفف شعرك بسرعة وتديّه ستايل مظبوط من غير ما تروح ال...",
    "descriptionText": "ده مشط فرد وتسريح الشعر الكهربائي الجيل التاني، عملي جدًا وسهل الاستخدام 🔥\n\nلو نفسك تصفف شعرك بسرعة وتديّه ستايل مظبوط من غير ما تروح الكوافير كل يوم، المشط ده هيبقى صاحبك الجديد 💪\nدرجه حراره بتوصل لحد١٢٠درجة مئوية\n✨ \nالمميزات:\n\nبيعمل على تسريح وفرد الشعر في نفس الوقت من غير تعب.\n\nفيه سيراميك مطلي بالحرارة بيوزع السخونة بالتساوي علشان يحافظ على شعرك من التقصف.\n\nفيه لمبة مؤشر بتوضحلك وهو شغال ولا لأ.\n\nبزرار تشغيل سهل الوصول ليه وتشغيل سريع جدًا.\n\nمناسب للرجالة والسيدات، وسهل جدًا في الاستخدام اليومي.\n\n💈 خفيف، عملي، وسعره على قد الإيد – يخليك دايمًا ستايل من غير مجهود 👌",
    "descriptionHtml": "<strong>ده مشط فرد وتسريح الشعر الكهربائي الجيل التاني، عملي جدًا وسهل الاستخدام 🔥</strong><br><br><strong>لو نفسك تصفف شعرك بسرعة وتديّه ستايل مظبوط من غير ما تروح الكوافير كل يوم، المشط ده هيبقى صاحبك الجديد 💪</strong><br>درجه حراره بتوصل لحد١٢٠درجة مئوية<br>✨ <br><strong>المميزات:</strong><br>بيعمل على تسريح وفرد الشعر في نفس الوقت من غير تعب.<br><ul><li><br></li></ul>فيه <strong>سيراميك مطلي بالحرارة</strong> بيوزع السخونة بالتساوي علشان يحافظ على شعرك من التقصف.<br><ul><li><br></li></ul>فيه <strong>لمبة مؤشر</strong> بتوضحلك وهو شغال ولا لأ.<br><ul><li><br></li></ul>بزرار تشغيل سهل الوصول ليه وتشغيل سريع جدًا.<br><ul><li><br></li></ul>مناسب للرجالة والسيدات، وسهل جدًا في الاستخدام اليومي.<br><ul><li><br></li></ul><br><strong>💈 خفيف، عملي، وسعره على قد الإيد – يخليك دايمًا ستايل من غير مجهود 👌</strong>",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "كام وات؟",
        "aHtml": "10w"
      }
    ],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "222",
      "85"
    ]
  },
  {
    "id": "114",
    "name": "قصافة الأظافر المكبرة بإضاءة led",
    "slug": "قصافة-الأظافر-المكبرة-بإضاءة-led",
    "url": "https://sdf.cartiify.store/products/%D9%82%D8%B5%D8%A7%D9%81%D8%A9-%D8%A7%D9%84%D8%A3%D8%B8%D8%A7%D9%81%D8%B1-%D8%A7%D9%84%D9%85%D9%83%D8%A8%D8%B1%D8%A9-%D8%A8%D8%A5%D8%B6%D8%A7%D8%A1%D8%A9-led",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 490,
    "oldPrice": null,
    "image": "assets/media/539da423df3c.webp",
    "images": [
      "assets/media/539da423df3c.webp",
      "assets/media/4acbce4b605c.webp",
      "assets/media/28a384b6a08d.webp",
      "assets/media/bbdbc8e7828f.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "قصافة الأظافر المكبرة بإضاءة LED 💅 عناية أسهل وأدق بأظافرك من راحة بيتك، بتصميم عملي يجمع بين القصافة والعدسة المكبرة والكشاف في أداة و...",
    "descriptionText": "قصافة الأظافر المكبرة بإضاءة LED\n\n💅 عناية أسهل وأدق بأظافرك من راحة بيتك، بتصميم عملي يجمع بين القصافة والعدسة المكبرة والكشاف في أداة واحدة.\n\n🔎 عدسة مكبرة مدمجة تساعدك على رؤية تفاصيل الظفر ومنطقة القص بشكل أوضح.\n\n💡 كشاف LED مدمج ينور مكان القص، ويساعدك على رؤية التفاصيل بشكل أفضل حتى مع الإضاءة الضعيفة.\n\n✂️ قصافة عملية تساعدك على قص أظافر اليدين والقدمين بسهولة وتحكم أفضل.\n\n🤲 تصميم مريح وسهل الاستخدام مناسب لروتين العناية اليومي بالأظافر.\n\n🧳 حجم صغير وقابل للطي لسهولة التخزين والحمل في الشنطة أو أثناء السفر.\n\n✨ 3 وظائف في أداة واحدة:\n🔎 رؤية أوضح • 💡 إضاءة أفضل • ✂️ قص أسهل",
    "descriptionHtml": "<strong>قصافة الأظافر المكبرة بإضاءة LED</strong><br><br>💅 <strong>عناية أسهل وأدق بأظافرك من راحة بيتك، بتصميم عملي يجمع بين القصافة والعدسة المكبرة والكشاف في أداة واحدة.</strong><br><br><strong>🔎 عدسة مكبرة مدمجة تساعدك على رؤية تفاصيل الظفر ومنطقة القص بشكل أوضح.</strong><br><br><strong>💡 كشاف LED مدمج ينور مكان القص، ويساعدك على رؤية التفاصيل بشكل أفضل حتى مع الإضاءة الضعيفة.</strong><br><br><strong>✂️ قصافة عملية تساعدك على قص أظافر اليدين والقدمين بسهولة وتحكم أفضل.</strong><br><br><strong>🤲 تصميم مريح وسهل الاستخدام مناسب لروتين العناية اليومي بالأظافر.</strong><br><br><strong>🧳 حجم صغير وقابل للطي لسهولة التخزين والحمل في الشنطة أو أثناء السفر.</strong><br><br><strong>✨ 3 وظائف في أداة واحدة:</strong><br><strong>🔎 رؤية أوضح • 💡 إضاءة أفضل • ✂️ قص أسهل</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "122"
    ]
  },
  {
    "id": "107",
    "name": "قلم تنظيف الأذن بكاميرا",
    "slug": "قلم-تنظيف-الأذن-بكاميرا",
    "url": "https://sdf.cartiify.store/products/%D9%82%D9%84%D9%85-%D8%AA%D9%86%D8%B8%D9%8A%D9%81-%D8%A7%D9%84%D8%A3%D8%B0%D9%86-%D8%A8%D9%83%D8%A7%D9%85%D9%8A%D8%B1%D8%A7",
    "category": "10",
    "categoryIds": [
      "10",
      "3"
    ],
    "price": 750,
    "oldPrice": null,
    "image": "assets/media/01b55e1a896a.webp",
    "images": [
      "assets/media/01b55e1a896a.webp",
      "assets/media/91a95326ab52.webp",
      "assets/media/cfd63cbbf441.webp",
      "assets/media/ffb4854b187a.webp",
      "assets/media/01b56344fba0.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتعاني من تنظيف ودنك بالطريقة التقليدية ومش شايف بتعمل إيه، الجهاز ده هيغيّرلك التجربة تمامًا! جهاز تنظيف الأذن الذكي بالكاميرا بيدي...",
    "descriptionText": "لو بتعاني من تنظيف ودنك بالطريقة التقليدية ومش شايف بتعمل إيه، الجهاز ده هيغيّرلك التجربة تمامًا! جهاز تنظيف الأذن الذكي بالكاميرا بيديك رؤية واضحة من جوه ودنك على الموبايل، عشان تنظف بأمان ومن غير أي قلق.\n✨ المميزات:\n📸 كاميرا HD بتخليك تشوف جوه الأذن بوضوح مباشر على الموبايل\n\n📶 اتصال واي فاي سريع وسهل مع الموبايل\n\n🔋 شحن Type-C سريع وعملي\n\n🎥 تقدر تصور صور وفيديو أثناء التنضيف\n\n🛡️ رأس سيليكون ناعم وآمن على الأذن\n\n🔄 تصميم مريح وسهل الاستخدام لأي حد\n\n💡 إضاءة LED بتوضح كل التفاصيل\n\n📦 محتويات العبوة:\nجهاز تنظيف الأذن الذكي\n\nرؤوس سيليكون إضافية\n\nكابل شحن Type-C\n\nدليل استخدام\n\n✅ الخلاصة:\n لو عايز طريقة آمنة وحديثة لتنظيف الأذن من غير تخمين أو خطر، الجهاز ده هو الحل المثالي ليك ولعيلتك. رؤية واضحة + أمان + سهولة استخدام = تجربة مختلفة تمامًا 👌",
    "descriptionHtml": "لو بتعاني من تنظيف ودنك بالطريقة التقليدية ومش شايف بتعمل إيه، الجهاز ده هيغيّرلك التجربة تمامًا! جهاز تنظيف الأذن الذكي بالكاميرا بيديك رؤية واضحة من جوه ودنك على الموبايل، عشان تنظف بأمان ومن غير أي قلق.<br><strong>✨ المميزات:</strong><br>📸 كاميرا HD بتخليك تشوف جوه الأذن بوضوح مباشر على الموبايل<br><ul><li><br></li></ul>📶 اتصال واي فاي سريع وسهل مع الموبايل<br><ul><li><br></li></ul>🔋 شحن Type-C سريع وعملي<br><ul><li><br></li></ul>🎥 تقدر تصور صور وفيديو أثناء التنضيف<br><ul><li><br></li></ul>🛡️ رأس سيليكون ناعم وآمن على الأذن<br><ul><li><br></li></ul>🔄 تصميم مريح وسهل الاستخدام لأي حد<br><ul><li><br></li></ul>💡 إضاءة LED بتوضح كل التفاصيل<br><ul><li><br></li></ul><strong>📦 محتويات العبوة:</strong><br>جهاز تنظيف الأذن الذكي<br><ul><li><br></li></ul>رؤوس سيليكون إضافية<br><ul><li><br></li></ul>كابل شحن Type-C<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul><strong>✅ الخلاصة:</strong><br> لو عايز طريقة آمنة وحديثة لتنظيف الأذن من غير تخمين أو خطر، الجهاز ده هو الحل المثالي ليك ولعيلتك. رؤية واضحة + أمان + سهولة استخدام = تجربة مختلفة تمامًا 👌",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "109",
      "133",
      "113",
      "214"
    ]
  },
  {
    "id": "106",
    "name": "صابونة أوزمان الطبيعية لكثافة الشعر",
    "slug": "صابونة-أوزمان-الطبيعية-لكثافة-الشعر",
    "url": "https://sdf.cartiify.store/products/%D8%B5%D8%A7%D8%A8%D9%88%D9%86%D8%A9-%D8%A3%D9%88%D8%B2%D9%85%D8%A7%D9%86-%D8%A7%D9%84%D8%B7%D8%A8%D9%8A%D8%B9%D9%8A%D8%A9-%D9%84%D9%83%D8%AB%D8%A7%D9%81%D8%A9-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 350,
    "oldPrice": null,
    "image": "assets/media/01580e2b6054.webp",
    "images": [
      "assets/media/01580e2b6054.webp",
      "assets/media/fa670af80551.webp",
      "assets/media/64b0ea983507.webp",
      "assets/media/713bf127cd22.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar احصل على تجربة عناية متكاملة مع صابونة أوزمان الطبيعية لكثافة الشعر | Usman...",
    "descriptionText": "صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar\n\nاحصل على تجربة عناية متكاملة مع صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar، المصممة خصيصًا لتنظيف فروة الرأس والعناية بالشعر بتركيبة نباتية غنية تساعد على منح الشعر مظهرًا أكثر كثافة، نعومة وحيوية.\nتعمل الصابونة على تنظيف فروة الرأس بعمق وإزالة الزيوت والشوائب المتراكمة دون التسبب في جفاف الشعر، مع الحفاظ على ترطيبه الطبيعي. كما تمنح الشعر مظهرًا أكثر امتلاءً ولمعانًا، وتساعد في تقليل الهيشان والتقصف، ليبدو أكثر صحة وحيوية مع الاستخدام المنتظم.\nبفضل تصميمها العملي وتركيبتها الطبيعية، تعد الخيار المثالي لكل من يبحث عن روتين يومي بسيط وفعال للعناية بالشعر، سواء للرجال أو النساء.\nالمميزات\nتركيبة طبيعية للعناية اليومية بالشعر.\nتنظف فروة الرأس بعمق ولطف.\nتساعد على منح الشعر مظهرًا أكثر كثافة وامتلاءً.\nتمنح الشعر نعومة ولمعانًا طبيعيًا.\nتساعد على تقليل الهيشان وتحسين مظهر الشعر.\nتزيل الدهون والشوائب المتراكمة بفاعلية.\nمناسبة لمعظم أنواع الشعر.\nسهلة الاستخدام وتدوم لفترة طويلة.\nمناسبة للرجال والنساء.\nتمنح الشعر إحساسًا بالانتعاش والنظافة بعد كل استخدام.\nالمواصفات\nاسم المنتج: صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar\nالنوع: صابونة شامبو طبيعية للعناية بالشعر.\nالفئة: العناية بالشعر وفروة الرأس.\nالاستخدام: تنظيف الشعر والعناية اليومية.\nالمناسبة: للرجال والنساء.\nالقوام: قالب صلب سهل الاستخدام.\nالاستخدام: للاستخدام الخارجي فقط.\nطريقة الاستخدام\nبلل الشعر وفروة الرأس جيدًا بالماء.\nمرر الصابونة مباشرة على الشعر أو اصنع رغوة بين يديك.\nدلك فروة الرأس بلطف لمدة 2 إلى 3 دقائق.\nوزع الرغوة على كامل الشعر.\nاشطف الشعر جيدًا بالماء.\nللحصول على أفضل النتائج، استخدمها بانتظام ضمن روتين العناية بالشعر.\nلماذا تختار صابونة أوزمان الطبيعية لكثافة الشعر؟\nلأنها تجمع بين التنظيف الفعال والعناية اليومية في منتج واحد، لتمنح شعرك مظهرًا أكثر كثافة، ونعومة، وحيوية، مع إحساس دائم بالنظافة والانتعاش، لتستمتع بشعر يبدو أكثر صحة وتألقًا مع الاستخدام المنتظم.\nمحتويات العبوة\nصابونة أوزمان الطبيعية لكثافة الشعر × 1.",
    "descriptionHtml": "<strong>صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar</strong><br><br><strong>احصل على تجربة عناية متكاملة مع صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar، المصممة خصيصًا لتنظيف فروة الرأس والعناية بالشعر بتركيبة نباتية غنية تساعد على منح الشعر مظهرًا أكثر كثافة، نعومة وحيوية.</strong><br><strong>تعمل الصابونة على تنظيف فروة الرأس بعمق وإزالة الزيوت والشوائب المتراكمة دون التسبب في جفاف الشعر، مع الحفاظ على ترطيبه الطبيعي. كما تمنح الشعر مظهرًا أكثر امتلاءً ولمعانًا، وتساعد في تقليل الهيشان والتقصف، ليبدو أكثر صحة وحيوية مع الاستخدام المنتظم.</strong><br><strong>بفضل تصميمها العملي وتركيبتها الطبيعية، تعد الخيار المثالي لكل من يبحث عن روتين يومي بسيط وفعال للعناية بالشعر، سواء للرجال أو النساء.</strong><br><strong>المميزات</strong><br><strong>تركيبة طبيعية للعناية اليومية بالشعر.</strong><br><strong>تنظف فروة الرأس بعمق ولطف.</strong><br><strong>تساعد على منح الشعر مظهرًا أكثر كثافة وامتلاءً.</strong><br><strong>تمنح الشعر نعومة ولمعانًا طبيعيًا.</strong><br><strong>تساعد على تقليل الهيشان وتحسين مظهر الشعر.</strong><br><strong>تزيل الدهون والشوائب المتراكمة بفاعلية.</strong><br><strong>مناسبة لمعظم أنواع الشعر.</strong><br><strong>سهلة الاستخدام وتدوم لفترة طويلة.</strong><br><strong>مناسبة للرجال والنساء.</strong><br><strong>تمنح الشعر إحساسًا بالانتعاش والنظافة بعد كل استخدام.</strong><br><strong>المواصفات</strong><br><strong>اسم المنتج: صابونة أوزمان الطبيعية لكثافة الشعر | Usman Nature Hair Bar</strong><br><strong>النوع: صابونة شامبو طبيعية للعناية بالشعر.</strong><br><strong>الفئة: العناية بالشعر وفروة الرأس.</strong><br><strong>الاستخدام: تنظيف الشعر والعناية اليومية.</strong><br><strong>المناسبة: للرجال والنساء.</strong><br><strong>القوام: قالب صلب سهل الاستخدام.</strong><br><strong>الاستخدام: للاستخدام الخارجي فقط.</strong><br><strong>طريقة الاستخدام</strong><br><strong>بلل الشعر وفروة الرأس جيدًا بالماء.</strong><br><strong>مرر الصابونة مباشرة على الشعر أو اصنع رغوة بين يديك.</strong><br><strong>دلك فروة الرأس بلطف لمدة 2 إلى 3 دقائق.</strong><br><strong>وزع الرغوة على كامل الشعر.</strong><br><strong>اشطف الشعر جيدًا بالماء.</strong><br><strong>للحصول على أفضل النتائج، استخدمها بانتظام ضمن روتين العناية بالشعر.</strong><br><strong>لماذا تختار صابونة أوزمان الطبيعية لكثافة الشعر؟</strong><br><strong>لأنها تجمع بين التنظيف الفعال والعناية اليومية في منتج واحد، لتمنح شعرك مظهرًا أكثر كثافة، ونعومة، وحيوية، مع إحساس دائم بالنظافة والانتعاش، لتستمتع بشعر يبدو أكثر صحة وتألقًا مع الاستخدام المنتظم.</strong><br><strong>محتويات العبوة</strong><br><strong>صابونة أوزمان الطبيعية لكثافة الشعر × 1.</strong>",
    "variants": [],
    "offers": [
      {
        "qty": 3,
        "total": 599,
        "pct": 0.0,
        "label": "اشتري 2 + 1 هدية 🎁"
      }
    ],
    "faqs": [
      {
        "q": "وزنها؟",
        "aHtml": "١٢٠جرام"
      },
      {
        "q": "طول وعرض ؟",
        "aHtml": "10 سم طول وعرض <br><br>نص المثلث 8 سم"
      }
    ],
    "bump": {
      "id": "19",
      "name": "مشط توزيع الزيوت والسيرم للشعر",
      "image": "assets/media/b7652cd5780b.webp",
      "original": 380,
      "discount": 0.0,
      "price": 380
    },
    "relatedIds": [
      "90",
      "19",
      "98",
      "108"
    ]
  },
  {
    "id": "99",
    "name": "كعب التسخين الحراري الذكي",
    "slug": "كعب-التسخين-الحراري-الذكي",
    "url": "https://sdf.cartiify.store/products/%D9%83%D8%B9%D8%A8-%D8%A7%D9%84%D8%AA%D8%B3%D8%AE%D9%8A%D9%86-%D8%A7%D9%84%D8%AD%D8%B1%D8%A7%D8%B1%D9%8A-%D8%A7%D9%84%D8%B0%D9%83%D9%8A",
    "category": "11",
    "categoryIds": [
      "11"
    ],
    "price": 490,
    "oldPrice": null,
    "image": "assets/media/35d89e4a8d9b.webp",
    "images": [
      "assets/media/35d89e4a8d9b.webp",
      "assets/media/5074c9a92a2f.webp",
      "assets/media/b75160da13e4.webp",
      "assets/media/91b9cf58b524.webp",
      "assets/media/625b98b41a36.webp",
      "assets/media/fe5f99d47808.webp",
      "assets/media/6fc6a67c3617.webp",
      "assets/media/92324a4363fc.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "بتعاني من آلام الكعب والمفاصل؟ أو تعبك الوقوف الطويل والحركة الكتير؟ .الحل المثالي بين إيديك... كعب المساج الحراري بخاصية التسخين الحل...",
    "descriptionText": "بتعاني من آلام الكعب والمفاصل؟ أو تعبك الوقوف الطويل والحركة الكتير؟ .الحل المثالي بين إيديك... كعب المساج الحراري بخاصية التسخين الحل الأمثل لكل اللي بيعانوا من آلام الكعب والمفاصل! .تسخين مُريح.. بيوفر حرارة تساعد على تنشيط الدورة الدموية وتخفيف آلام الكعب والتهابات الأوتار الناتجة عن الوقوف أو الحركة الكتير. تقلل التورم وتهدئ الالتهابات بعد يوم طويل أو تمرين شاق. تشغيل سهل بالكهرباء ⚡ زر تحكم بسيط... تختار بين مستويات التدفئة حسب احتياجك - تصميم عملي ومريح - مصنوع من خامات ناعمة بتاخد شكل القدم. خفيف الوزن وسهل الاستخدام في البيت أو الشغل. متعدد الاستخدامات 🎯 مثالي للرياضيين بعد التمرين. مناسب للي بيقفوا لفترات طويلة. حل فعال لكل اللي بيعانوا من آلام الكعب والمفاصل. طريقة الاستخدام وصّل الجهاز بالكهرباء. اختر درجة التدفئة بزر التحكم. لفّ الجهاز حول كعبك... واستمتع براحة سريعة وفعّالة. 🛒 كعب المساج الحراري بخاصية التسخين هو راحتك اللي تستاهلها! 🚚 اطلبه الآن... وارتاح من الألم والتعب!",
    "descriptionHtml": "بتعاني من آلام الكعب والمفاصل؟ أو تعبك الوقوف الطويل والحركة الكتير؟ .الحل المثالي بين إيديك... كعب المساج الحراري بخاصية التسخين الحل الأمثل لكل اللي بيعانوا من آلام الكعب والمفاصل! .تسخين مُريح.. بيوفر حرارة تساعد على تنشيط الدورة الدموية وتخفيف آلام الكعب والتهابات الأوتار الناتجة عن الوقوف أو الحركة الكتير. تقلل التورم وتهدئ الالتهابات بعد يوم طويل أو تمرين شاق. تشغيل سهل بالكهرباء ⚡ زر تحكم بسيط... تختار بين مستويات التدفئة حسب احتياجك - تصميم عملي ومريح - مصنوع من خامات ناعمة بتاخد شكل القدم. خفيف الوزن وسهل الاستخدام في البيت أو الشغل. متعدد الاستخدامات 🎯 مثالي للرياضيين بعد التمرين. مناسب للي بيقفوا لفترات طويلة. حل فعال لكل اللي بيعانوا من آلام الكعب والمفاصل. طريقة الاستخدام وصّل الجهاز بالكهرباء. اختر درجة التدفئة بزر التحكم. لفّ الجهاز حول كعبك... واستمتع براحة سريعة وفعّالة. 🛒 كعب المساج الحراري بخاصية التسخين هو راحتك اللي تستاهلها! 🚚 اطلبه الآن... وارتاح من الألم والتعب!",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "95",
      "109",
      "97",
      "120"
    ]
  },
  {
    "id": "98",
    "name": "فرشة الليزر العلاجية",
    "slug": "فرشة-الليزر-العلاجية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A9-%D8%A7%D9%84%D9%84%D9%8A%D8%B2%D8%B1-%D8%A7%D9%84%D8%B9%D9%84%D8%A7%D8%AC%D9%8A%D8%A9",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 555,
    "oldPrice": null,
    "image": "assets/media/51b266ecfd98.webp",
    "images": [
      "assets/media/51b266ecfd98.webp",
      "assets/media/351f12b0b95b.webp"
    ],
    "brand": "",
    "badge": "جديد",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": true,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "فرشاة علاج الشعر 4 في 1 الوظائف الأساسية: 1. العلاج بالضوء الأحمر: لتحفيز بصيلات الشعر وتعزيز نموه. 2. العلاج بالضوء الأزرق: لتقليل الت...",
    "descriptionText": "فرشاة علاج الشعر 4 في 1 الوظائف الأساسية: 1. العلاج بالضوء الأحمر: لتحفيز بصيلات الشعر وتعزيز نموه. 2. العلاج بالضوء الأزرق: لتقليل التهيج وتنقية فروة الرأس. 3. العلاج بالزيوت الأساسية (Diffusion Therapy): توزيع متساوٍ للزيوت أو السيروم على فروة الرأس. 4. العلاج بالتدليك: لتحسين الدورة الدموية وتقليل التوتر. --- المواصفات: تصميم أنيق وعصري تقنية LED مزدوجة (أحمر وأزرق) سهل الاستخدام ومناسب لجميع أنواع الشعر بطارية قابلة لإعادة الشحن مثالي للاستخدام المنزلي اليومي -------------------------------------------------- مشط ليزر لتكثيف الشعر وعلاج التساقط، بيشتغل بتقنية الضوء الأحمر والأزرق عشان ينشط الدورة الدموية في فروة الرأس ويقوي بصيلات الشعر. سهل الاستخدام، وبيساعد في تقليل الفراغات وتكثيف الشعر مع الاستمرار. ✨ مميزاته: بيستخدم ضوء ليزر منخفض الطاقة (Red + Blue Light) لتحفيز نمو الشعر. مناسب للرجالة والستات. بيساعد على تقليل تساقط الشعر وتحسين كثافته. خفيف وسهل الاستخدام في أي وقت. آمن وبيشتغل بالشحن. فيه زرار تشغيل بسيط وتصميم أنيق. ----------------------------",
    "descriptionHtml": "فرشاة علاج الشعر 4 في 1 الوظائف الأساسية: 1. العلاج بالضوء الأحمر: لتحفيز بصيلات الشعر وتعزيز نموه. 2. العلاج بالضوء الأزرق: لتقليل التهيج وتنقية فروة الرأس. 3. العلاج بالزيوت الأساسية (Diffusion Therapy): توزيع متساوٍ للزيوت أو السيروم على فروة الرأس. 4. العلاج بالتدليك: لتحسين الدورة الدموية وتقليل التوتر. --- المواصفات: تصميم أنيق وعصري تقنية LED مزدوجة (أحمر وأزرق) سهل الاستخدام ومناسب لجميع أنواع الشعر بطارية قابلة لإعادة الشحن مثالي للاستخدام المنزلي اليومي -------------------------------------------------- مشط ليزر لتكثيف الشعر وعلاج التساقط، بيشتغل بتقنية الضوء الأحمر والأزرق عشان ينشط الدورة الدموية في فروة الرأس ويقوي بصيلات الشعر. سهل الاستخدام، وبيساعد في تقليل الفراغات وتكثيف الشعر مع الاستمرار. ✨ مميزاته: بيستخدم ضوء ليزر منخفض الطاقة (Red + Blue Light) لتحفيز نمو الشعر. مناسب للرجالة والستات. بيساعد على تقليل تساقط الشعر وتحسين كثافته. خفيف وسهل الاستخدام في أي وقت. آمن وبيشتغل بالشحن. فيه زرار تشغيل بسيط وتصميم أنيق. ----------------------------",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "كم وات؟",
        "aHtml": "3"
      }
    ],
    "bump": null,
    "relatedIds": [
      "19",
      "108",
      "106",
      "131"
    ]
  },
  {
    "id": "97",
    "name": "فرشة غسيل الأسنان الكهربائية",
    "slug": "فرشة-غسيل-الأسنان-الكهربائية",
    "url": "https://sdf.cartiify.store/products/%D9%81%D8%B1%D8%B4%D8%A9-%D8%BA%D8%B3%D9%8A%D9%84-%D8%A7%D9%84%D8%A3%D8%B3%D9%86%D8%A7%D9%86-%D8%A7%D9%84%D9%83%D9%87%D8%B1%D8%A8%D8%A7%D8%A6%D9%8A%D8%A9",
    "category": "3",
    "categoryIds": [
      "3",
      "11"
    ],
    "price": 899,
    "oldPrice": 1200,
    "image": "assets/media/11ce4e56076d.webp",
    "images": [
      "assets/media/11ce4e56076d.webp",
      "assets/media/b0f2bed97e33.webp",
      "assets/media/b95effb8f9db.webp",
      "assets/media/ca4c5dd88773.webp",
      "assets/media/be0bfaf1b109.webp",
      "assets/media/bb50c93c2e00.webp",
      "assets/media/f696ff30f122.webp",
      "assets/media/c70076c54551.webp"
    ],
    "brand": "",
    "badge": "الاكثر مبيعا",
    "warranty": "ضمان سنتين",
    "isDeal": true,
    "isNew": false,
    "isBestseller": true,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتدور على طريقة أسهل وأسرع لتنضيف سنانك من غير تعب ولا فرك كتير، فرشة الأسنان الكهربائية U-Shape هي الحل العملي ليك. تصميم ذكي بيلف...",
    "descriptionText": "لو بتدور على طريقة أسهل وأسرع لتنضيف سنانك من غير تعب ولا فرك كتير، فرشة الأسنان الكهربائية U-Shape هي الحل العملي ليك. تصميم ذكي بيلف على السنان كلها مرة واحدة، وتنضيف أوتوماتيك 360° يخليك تخلص في ثواني وبإحساس نضافة مختلف.\n\n⭐ المميزات\n\n✔ تنضيف 360° أوتوماتيك\n التصميم على شكل حرف U بيوصل لكل السنان في نفس الوقت، قدام وورا، من غير ما تركز على كل سن لوحده.\n✔ اهتزازات كهربائية/فوق صوتية (Ultrasonic Technology)\n بتساعد على إزالة البلاك وبقايا الأكل بكفاءة أعلى من الفرش اليدوي العادي.\n✔ شعيرات ناعمة وآمنة على اللثة\n مناسبة للي عندهم لثة حساسة وبتقلل خطر التهيّج أو النزيف.\n✔ وقت أقل – نتيجة أحسن\n حسب دراسات طب الأسنان، الفرش الكهربائية بتشيل بلاك أكتر من الفرش اليدوي مع استخدام صحيح.\n✔ شحن USB وبطارية قابلة لإعادة الشحن\n عملية في السفر والاستخدام اليومي، من غير تغيير بطاريات.\n✔ مقاومة للمياه (IPX7)\n تقدر تستخدمها وتغسلها بأمان من غير قلق.\n✔ تصميم مريح وخفيف\n مناسب للكبار، وسهل الاستخدام حتى للي مش بيحبوا الفرش التقليدية.\n\n📦 محتويات العبوة\n\nفرشة أسنان كهربائية U-Shape\n\nرأس سيليكون بشعيرات ناعمة\n\nكابل شحن USB\n\nدليل استخدام\n\n✅ الخلاصة\n\nلو عايز تنضيف أسرع، أسهل، وأريح من غير مجهود، فرشة الأسنان الكهربائية U-Shape اختيار عملي وعصري. مناسبة للاستخدام اليومي، للسفر، ولأي حد بيحب التكنولوجيا في روتين العناية بأسنانه.",
    "descriptionHtml": "لو بتدور على طريقة أسهل وأسرع لتنضيف سنانك من غير تعب ولا فرك كتير، فرشة الأسنان الكهربائية <strong>U-Shape</strong> هي الحل العملي ليك. تصميم ذكي بيلف على السنان كلها مرة واحدة، وتنضيف أوتوماتيك 360° يخليك تخلص في ثواني وبإحساس نضافة مختلف.<br>⭐ المميزات<br>✔ <strong>تنضيف 360° أوتوماتيك</strong><br> التصميم على شكل حرف U بيوصل لكل السنان في نفس الوقت، قدام وورا، من غير ما تركز على كل سن لوحده.<br>✔ <strong>اهتزازات كهربائية/فوق صوتية (Ultrasonic Technology)</strong><br> بتساعد على إزالة البلاك وبقايا الأكل بكفاءة أعلى من الفرش اليدوي العادي.<br>✔ <strong>شعيرات ناعمة وآمنة على اللثة</strong><br> مناسبة للي عندهم لثة حساسة وبتقلل خطر التهيّج أو النزيف.<br>✔ <strong>وقت أقل – نتيجة أحسن</strong><br> حسب دراسات طب الأسنان، الفرش الكهربائية بتشيل بلاك أكتر من الفرش اليدوي مع استخدام صحيح.<br>✔ <strong>شحن USB وبطارية قابلة لإعادة الشحن</strong><br> عملية في السفر والاستخدام اليومي، من غير تغيير بطاريات.<br>✔ <strong>مقاومة للمياه (IPX7)</strong><br> تقدر تستخدمها وتغسلها بأمان من غير قلق.<br>✔ <strong>تصميم مريح وخفيف</strong><br> مناسب للكبار، وسهل الاستخدام حتى للي مش بيحبوا الفرش التقليدية.<br>📦 محتويات العبوة<br>فرشة أسنان كهربائية U-Shape<br><ul><li><br></li></ul>رأس سيليكون بشعيرات ناعمة<br><ul><li><br></li></ul>كابل شحن USB<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul>✅ الخلاصة<br>لو عايز تنضيف أسرع، أسهل، وأريح من غير مجهود، فرشة الأسنان الكهربائية <strong>U-Shape</strong> اختيار عملي وعصري. مناسبة للاستخدام اليومي، للسفر، ولأي حد بيحب التكنولوجيا في روتين العناية بأسنانه.",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "20",
      "107",
      "132",
      "164"
    ]
  },
  {
    "id": "93",
    "name": "ماكينة حلاقة وتحديد الشعر vgr v-932",
    "slug": "ماكينة-حلاقة-وتحديد-الشعر-vgr-v-932",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%AD%D9%84%D8%A7%D9%82%D8%A9-%D9%88%D8%AA%D8%AD%D8%AF%D9%8A%D8%AF-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-vgr-v-932",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 850,
    "oldPrice": null,
    "image": "assets/media/b4ff0bf214b4.webp",
    "images": [
      "assets/media/b4ff0bf214b4.webp",
      "assets/media/76d52899a6c8.webp",
      "assets/media/efeb5ed05c45.webp",
      "assets/media/0ce4a5e75c6c.webp",
      "assets/media/7f4a7d72cecc.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة حلاقة وتحديد الشعر VGR V-932 حلاقة دقيقة، تحديد مظبوط، وشكل مرتب في كل مرة! خليك دايمًا جاهز بإطلالة مرتبة مع ماكينة حلاقة وتحدي...",
    "descriptionText": "ماكينة حلاقة وتحديد الشعر VGR V-932\n\nحلاقة دقيقة، تحديد مظبوط، وشكل مرتب في كل مرة!\n\nخليك دايمًا جاهز بإطلالة مرتبة مع ماكينة حلاقة وتحديد الشعر VGR V-932، المصممة لتساعدك على تحديد الذقن، تهذيب الشعر، وضبط الحواف بسهولة ودقة.\n\nبفضل تصميمها العملي وشفرة الـ T-Blade، تقدر تتحكم في تفاصيل الحلاقة وتعمل تحديدات دقيقة بكل راحة، سواء في البيت أو أثناء السفر.\n\nأهم المميزات\nشفرة T-Blade دقيقة: تساعدك على تحديد الذقن والسوالف وخطوط الشعر بدقة وتحكم أكبر.\n\nاستخدام سلكي ولاسلكي: مرونة في الاستخدام سواء أثناء توصيلها بالكهرباء أو بدون سلك.\n\nبطارية قابلة للشحن: توفر وقت تشغيل يصل إلى 120 دقيقة بعد الشحن الكامل.\n\nشحن USB عملي: تقدر تشحن الماكينة بسهولة باستخدام كابل USB المرفق.\n\nشحن خلال ساعتين: وقت الشحن الكامل حوالي ساعتين.\n\n3 أمشاط تحديد: تساعدك على التحكم في طول الشعر للحصول على الشكل المناسب.\n\nزر تشغيل سهل: تصميم بسيط وعملي للاستخدام اليومي.\n\nتصميم مريح وأنيق: حجم مناسب ومقبض سهل التحكم أثناء الحلاقة والتحديد.\n\nالاستخدامات\nتحديد ورسم الذقن والشارب.\n\nتهذيب السوالف وحواف الشعر.\n\nتنظيف وتحديد منطقة الرقبة.\n\nتشذيب الشعر وضبط التفاصيل.\n\nمناسبة للاستخدام الشخصي في البيت أو أثناء السفر.\n\nمحتويات العبوة\nماكينة حلاقة وتحديد الشعر VGR V-932.\n\n3 أمشاط لتحديد أطوال القص.\n\nكابل شحن USB.\n\nفرشاة تنظيف.\n\nزيت للعناية بالشفرة.\n\nغطاء حماية لرأس الماكينة.\n\nدليل الاستخدام.\n\nVGR V-932 — دقة في التحديد، سهولة في الاستخدام، وأناقة في كل تفصيلة.",
    "descriptionHtml": "<strong>ماكينة حلاقة وتحديد الشعر VGR V-932</strong><br><br><strong>حلاقة دقيقة، تحديد مظبوط، وشكل مرتب في كل مرة!</strong><br><br><strong>خليك دايمًا جاهز بإطلالة مرتبة مع ماكينة حلاقة وتحديد الشعر VGR V-932، المصممة لتساعدك على تحديد الذقن، تهذيب الشعر، وضبط الحواف بسهولة ودقة.</strong><br><br><strong>بفضل تصميمها العملي وشفرة الـ T-Blade، تقدر تتحكم في تفاصيل الحلاقة وتعمل تحديدات دقيقة بكل راحة، سواء في البيت أو أثناء السفر.</strong><br><br><strong>أهم المميزات</strong><br><strong>شفرة T-Blade دقيقة: تساعدك على تحديد الذقن والسوالف وخطوط الشعر بدقة وتحكم أكبر.</strong><br><ul><li><br></li></ul><strong>استخدام سلكي ولاسلكي: مرونة في الاستخدام سواء أثناء توصيلها بالكهرباء أو بدون سلك.</strong><br><ul><li><br></li></ul><strong>بطارية قابلة للشحن: توفر وقت تشغيل يصل إلى 120 دقيقة بعد الشحن الكامل.</strong><br><ul><li><br></li></ul><strong>شحن USB عملي: تقدر تشحن الماكينة بسهولة باستخدام كابل USB المرفق.</strong><br><ul><li><br></li></ul><strong>شحن خلال ساعتين: وقت الشحن الكامل حوالي ساعتين.</strong><br><ul><li><br></li></ul><strong>3 أمشاط تحديد: تساعدك على التحكم في طول الشعر للحصول على الشكل المناسب.</strong><br><ul><li><br></li></ul><strong>زر تشغيل سهل: تصميم بسيط وعملي للاستخدام اليومي.</strong><br><ul><li><br></li></ul><strong>تصميم مريح وأنيق: حجم مناسب ومقبض سهل التحكم أثناء الحلاقة والتحديد.</strong><br><ul><li><br></li></ul><strong>الاستخدامات</strong><br><strong>تحديد ورسم الذقن والشارب.</strong><br><ul><li><br></li></ul><strong>تهذيب السوالف وحواف الشعر.</strong><br><ul><li><br></li></ul><strong>تنظيف وتحديد منطقة الرقبة.</strong><br><ul><li><br></li></ul><strong>تشذيب الشعر وضبط التفاصيل.</strong><br><ul><li><br></li></ul><strong>مناسبة للاستخدام الشخصي في البيت أو أثناء السفر.</strong><br><ul><li><br></li></ul><strong>محتويات العبوة</strong><br><strong>ماكينة حلاقة وتحديد الشعر VGR V-932.</strong><br><ul><li><br></li></ul><strong>3 أمشاط لتحديد أطوال القص.</strong><br><ul><li><br></li></ul><strong>كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>فرشاة تنظيف.</strong><br><ul><li><br></li></ul><strong>زيت للعناية بالشفرة.</strong><br><ul><li><br></li></ul><strong>غطاء حماية لرأس الماكينة.</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام.</strong><br><ul><li><br></li></ul><strong>VGR V-932 — دقة في التحديد، سهولة في الاستخدام، وأناقة في كل تفصيلة.</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "92",
    "name": "ماكينة إزالة شعر الجسم الشاملة 4×1",
    "slug": "ماكينة-إزالة-شعر-الجسم-الشاملة-41",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%AC%D8%B3%D9%85-%D8%A7%D9%84%D8%B4%D8%A7%D9%85%D9%84%D8%A9-41",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 680,
    "oldPrice": null,
    "image": "assets/media/77dce6d0c3e0.webp",
    "images": [
      "assets/media/77dce6d0c3e0.webp",
      "assets/media/3468ef6beebf.webp",
      "assets/media/26ec79201b1b.webp",
      "assets/media/5f6b35d3228f.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة إزالة شعر الجسم الشاملة 4×1 ✨ كل احتياجات العناية وإزالة الشعر في جهاز واحد عملي وسهل الاستخدام! ماكينة إزالة شعر الجسم الشاملة...",
    "descriptionText": "ماكينة إزالة شعر الجسم الشاملة 4×1 ✨\n\nكل احتياجات العناية وإزالة الشعر في جهاز واحد عملي وسهل الاستخدام!\n\nماكينة إزالة شعر الجسم الشاملة 4×1 بتصميم أنيق وقابل للشحن، ومعاها 4 رؤوس مختلفة تساعدك على التعامل مع مناطق مختلفة من الوجه والجسم بدقة وسهولة، بدل ما تحتاجي أكتر من جهاز.\n\n✨ المميزات\n✔️ 4 وظائف في جهاز واحد للعناية المتكاملة بالوجه والجسم.\n✔️ رأس حلاقة للجسم مناسبة للمناطق الأكبر وإزالة الشعر بسهولة.\n✔️ رأس دائرية للوجه للحصول على ملمس أنعم والتعامل مع الشعر الخفيف.\n✔️ رأس تشذيب دقيقة للمناطق الصغيرة والتفاصيل.\n✔️ رأس لتحديد وتهذيب الحواجب لمزيد من الدقة أثناء العناية بالوجه.\n✔️ مناسبة للاستخدام على الوجه، الذراعين، الساقين وتحت الإبط.\n✔️ تعمل بالشحن بدون الحاجة لاستخدامها موصلة بالكهرباء طوال الوقت.\n✔️ تغيير الرؤوس بسهولة حسب المنطقة والاستخدام.\n✔️ تصميم خفيف ومريح في اليد، مناسب للاستخدام في البيت أو أثناء السفر.\n✔️ فرشاة صغيرة تساعد على تنظيف الرؤوس بعد الاستخدام.\n📦 محتويات العبوة\nماكينة 4×1 + 4 رؤوس متعددة الاستخدام + كابل شحن USB + فرشاة تنظيف + دليل الاستخدام.\n\nجهاز واحد بدل عدة أدوات… للعناية وإزالة الشعر من مناطق مختلفة بسهولة وخصوصية أكبر في البيت. ✨",
    "descriptionHtml": "<strong>ماكينة إزالة شعر الجسم الشاملة 4×1 ✨</strong><br><strong>كل احتياجات العناية وإزالة الشعر في جهاز واحد عملي وسهل الاستخدام!</strong><br><br><strong>ماكينة إزالة شعر الجسم الشاملة 4×1 بتصميم أنيق وقابل للشحن، ومعاها 4 رؤوس مختلفة تساعدك على التعامل مع مناطق مختلفة من الوجه والجسم بدقة وسهولة، بدل ما تحتاجي أكتر من جهاز.</strong><br><br><strong>✨ المميزات</strong><br><strong>✔️ 4 وظائف في جهاز واحد للعناية المتكاملة بالوجه والجسم.</strong><br><strong>✔️ رأس حلاقة للجسم مناسبة للمناطق الأكبر وإزالة الشعر بسهولة.</strong><br><strong>✔️ رأس دائرية للوجه للحصول على ملمس أنعم والتعامل مع الشعر الخفيف.</strong><br><strong>✔️ رأس تشذيب دقيقة للمناطق الصغيرة والتفاصيل.</strong><br><strong>✔️ رأس لتحديد وتهذيب الحواجب لمزيد من الدقة أثناء العناية بالوجه.</strong><br><strong>✔️ مناسبة للاستخدام على الوجه، الذراعين، الساقين وتحت الإبط.</strong><br><strong>✔️ تعمل بالشحن بدون الحاجة لاستخدامها موصلة بالكهرباء طوال الوقت.</strong><br><strong>✔️ تغيير الرؤوس بسهولة حسب المنطقة والاستخدام.</strong><br><strong>✔️ تصميم خفيف ومريح في اليد، مناسب للاستخدام في البيت أو أثناء السفر.</strong><br><strong>✔️ فرشاة صغيرة تساعد على تنظيف الرؤوس بعد الاستخدام.</strong><br><strong>📦 محتويات العبوة</strong><br><strong>ماكينة 4×1 + 4 رؤوس متعددة الاستخدام + كابل شحن USB + فرشاة تنظيف + دليل الاستخدام.</strong><br><br><strong>جهاز واحد بدل عدة أدوات… للعناية وإزالة الشعر من مناطق مختلفة بسهولة وخصوصية أكبر في البيت. ✨</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "114",
      "79",
      "122"
    ]
  },
  {
    "id": "90",
    "name": "جهاز العناية بالوجه وفروة الرأس 4 في 1",
    "slug": "جهاز-العناية-بالوجه-وفروة-الرأس-4-في-1",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D9%88%D9%81%D8%B1%D9%88%D8%A9-%D8%A7%D9%84%D8%B1%D8%A3%D8%B3-4-%D9%81%D9%8A-1",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 850,
    "oldPrice": null,
    "image": "assets/media/efc9c789a793.webp",
    "images": [
      "assets/media/efc9c789a793.webp",
      "assets/media/825595dc3ca3.webp",
      "assets/media/ebd6cc4f7748.webp",
      "assets/media/79a02beb66a7.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز العناية بالوجه وفروة الرأس 4 في 1 عناية متكاملة لبشرتك وشعرك بجهاز واحد! ✨ دلّعي بشرتك واهتمي بفروة رأسك من البيت مع جهاز العناية...",
    "descriptionText": "جهاز العناية بالوجه وفروة الرأس 4 في 1\n\nعناية متكاملة لبشرتك وشعرك بجهاز واحد! ✨\n\nدلّعي بشرتك واهتمي بفروة رأسك من البيت مع جهاز العناية بالوجه وفروة الرأس 4 في 1، المصمم بتقنية الترددات العالية (High Frequency) للمساعدة في تحسين مظهر البشرة ودعم روتين العناية بالوجه والشعر بسهولة.\n\nالجهاز بييجي مع 4 رؤوس زجاجية مختلفة، كل رأس مصممة لاستخدام معين، علشان تستمتعي بروتين عناية متكامل من غير ما تحتاجي لأجهزة متعددة.\n\n⭐ أهم المميزات\n\n● تقنية الترددات العالية: بتستخدم نبضات كهربائية عالية التردد للمساعدة في العناية بالبشرة وفروة الرأس.\n\n● 4 رؤوس متعددة الاستخدامات: للعناية بمناطق مختلفة من الوجه وفروة الرأس.\n\n● العناية بالبشرة المعرضة للحبوب: بيساعد في دعم روتين العناية بالبشرة الدهنية والمعرضة للشوائب.\n\n● تحسين مظهر البشرة: بيساعد على تنشيط البشرة بشكل مؤقت ومنحها مظهر أكثر حيوية ونضارة.\n\n● العناية بفروة الرأس: رأس مخصصة للاستخدام على فروة الرأس ضمن روتين العناية بالشعر.\n\n● تصميم عملي ومريح: سهل المسك والتحكم أثناء الاستخدام.\n\n● مستويات قابلة للتعديل: للتحكم في شدة الجهاز حسب احتياجك وتعليمات الاستخدام.\n\n● استخدام منزلي: مناسب لإضافة جلسات عناية بسيطة لروتينك الشخصي.\n\n💎 الرؤوس الأربعة واستخداماتها\n\n1. رأس المشط: مخصصة لفروة الرأس والعناية بالشعر.\n\n2. الرأس الدائرية: مناسبة للعناية بمناطق الوجه الواسعة زي الخدين والجبهة.\n\n3. الرأس المنحنية: مصممة للوصول لمناطق محددة من الوجه بسهولة.\n\n4. الرأس المدببة: للاستخدام الموضعي على مناطق صغيرة من البشرة.\n\n📦 محتويات العبوة\n\n● جهاز العناية بالوجه وفروة الرأس بالترددات العالية.\n\n● 4 رؤوس زجاجية مختلفة.\n\n● سلك توصيل الكهرباء.\n\n● دليل تعليمات الاستخدام.\n\n● علبة لحفظ الجهاز وملحقاته.\n\n❤️ ليه تختاري جهاز العناية بالوجه وفروة الرأس 4 في 1؟\n\nلأنه بيوفرلك 4 استخدامات مختلفة في جهاز واحد، وبيساعدك تهتمي ببشرتك وفروة رأسك من البيت بطريقة عملية وسهلة، من غير تعقيد أو أجهزة كتير.\n\n✨ خلي العناية بنفسك جزء من روتينك اليومي!",
    "descriptionHtml": "<strong>جهاز العناية بالوجه وفروة الرأس 4 في 1</strong><br><br><strong>عناية متكاملة لبشرتك وشعرك بجهاز واحد! ✨</strong><br><br><strong>دلّعي بشرتك واهتمي بفروة رأسك من البيت مع جهاز العناية بالوجه وفروة الرأس 4 في 1، المصمم بتقنية الترددات العالية (High Frequency) للمساعدة في تحسين مظهر البشرة ودعم روتين العناية بالوجه والشعر بسهولة.</strong><br><br><strong>الجهاز بييجي مع 4 رؤوس زجاجية مختلفة، كل رأس مصممة لاستخدام معين، علشان تستمتعي بروتين عناية متكامل من غير ما تحتاجي لأجهزة متعددة.</strong><br><br><strong>⭐ أهم المميزات</strong><br><br><strong>● تقنية الترددات العالية: بتستخدم نبضات كهربائية عالية التردد للمساعدة في العناية بالبشرة وفروة الرأس.</strong><br><br><strong>● 4 رؤوس متعددة الاستخدامات: للعناية بمناطق مختلفة من الوجه وفروة الرأس.</strong><br><br><strong>● العناية بالبشرة المعرضة للحبوب: بيساعد في دعم روتين العناية بالبشرة الدهنية والمعرضة للشوائب.</strong><br><br><strong>● تحسين مظهر البشرة: بيساعد على تنشيط البشرة بشكل مؤقت ومنحها مظهر أكثر حيوية ونضارة.</strong><br><br><strong>● العناية بفروة الرأس: رأس مخصصة للاستخدام على فروة الرأس ضمن روتين العناية بالشعر.</strong><br><br><strong>● تصميم عملي ومريح: سهل المسك والتحكم أثناء الاستخدام.</strong><br><br><strong>● مستويات قابلة للتعديل: للتحكم في شدة الجهاز حسب احتياجك وتعليمات الاستخدام.</strong><br><br><strong>● استخدام منزلي: مناسب لإضافة جلسات عناية بسيطة لروتينك الشخصي.</strong><br><br><strong>💎 الرؤوس الأربعة واستخداماتها</strong><br><br><strong>1. رأس المشط: مخصصة لفروة الرأس والعناية بالشعر.</strong><br><br><strong>2. الرأس الدائرية: مناسبة للعناية بمناطق الوجه الواسعة زي الخدين والجبهة.</strong><br><br><strong>3. الرأس المنحنية: مصممة للوصول لمناطق محددة من الوجه بسهولة.</strong><br><br><strong>4. الرأس المدببة: للاستخدام الموضعي على مناطق صغيرة من البشرة.</strong><br><br><strong>📦 محتويات العبوة</strong><br><br><strong>● جهاز العناية بالوجه وفروة الرأس بالترددات العالية.</strong><br><br><strong>● 4 رؤوس زجاجية مختلفة.</strong><br><br><strong>● سلك توصيل الكهرباء.</strong><br><br><strong>● دليل تعليمات الاستخدام.</strong><br><br><strong>● علبة لحفظ الجهاز وملحقاته.</strong><br><br><strong>❤️ ليه تختاري جهاز العناية بالوجه وفروة الرأس 4 في 1؟</strong><br><br><strong>لأنه بيوفرلك 4 استخدامات مختلفة في جهاز واحد، وبيساعدك تهتمي ببشرتك وفروة رأسك من البيت بطريقة عملية وسهلة، من غير تعقيد أو أجهزة كتير.</strong><br><br><strong>✨ خلي العناية بنفسك جزء من روتينك اليومي!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "89",
    "name": "ماكينة حلاقة لاسلكية vgr v-071",
    "slug": "ماكينة-حلاقة-لاسلكية-vgr-v-071",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%AD%D9%84%D8%A7%D9%82%D8%A9-%D9%84%D8%A7%D8%B3%D9%84%D9%83%D9%8A%D8%A9-vgr-v-071",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 699,
    "oldPrice": null,
    "image": "assets/media/cbf24932b118.webp",
    "images": [
      "assets/media/cbf24932b118.webp",
      "assets/media/854dbb3772d5.webp",
      "assets/media/cefc52ee822f.webp",
      "assets/media/31370143337b.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان ٣سنوات",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة حلاقة لاسلكية VGR V-071 حلاقة دقيقة، تحديد مثالي، وتحكم كامل في كل حركة! استمتع بتجربة حلاقة سهلة ومريحة مع ماكينة الحلاقة اللاس...",
    "descriptionText": "ماكينة حلاقة لاسلكية VGR V-071\n\nحلاقة دقيقة، تحديد مثالي، وتحكم كامل في كل حركة!\n\nاستمتع بتجربة حلاقة سهلة ومريحة مع ماكينة الحلاقة اللاسلكية VGR V-071، المصممة لتمنحك دقة عالية في تحديد الشعر واللحية، سواء للاستخدام الشخصي في المنزل أو للاستخدام في صالونات الحلاقة.\n\nبفضل تصميمها الأنيق وشفرة التحديد العريضة، تقدر تظبط اللحية والسوالف وحدود الشعر بسهولة وتحكم، من غير ما تحتاج تروح للحلاق كل مرة.\n\nأهم المميزات:\nتصميم لاسلكي عملي: حرية كاملة في الحركة أثناء الحلاقة من غير أسلاك تعيق استخدامك.\n\nتحديد دقيق: شفرة على شكل حرف T تساعدك على رسم وتحديد اللحية والسوالف وحواف الشعر.\n\nاستخدام بالسلك أو بدون سلك: مرونة في التشغيل حسب احتياجك.\n\nقابلة لإعادة الشحن: مزودة بخاصية الشحن عبر USB لسهولة الاستخدام.\n\nتصميم مريح لليد: يساعدك على التحكم في الماكينة أثناء الحلاقة والتحديد.\n\nمتعددة الاستخدامات: مناسبة لتحديد اللحية والشارب والسوالف وتشذيب شعر الرأس.\n\nحجم عملي: سهلة الحمل والتخزين ومناسبة للاستخدام في المنزل أو أثناء السفر.\n\nتصميم أنيق: شكل عصري يمنحك تجربة استخدام مميزة.\n\nاستخدامات الماكينة:\nتحديد ورسم اللحية والذقن.\n\nتهذيب الشارب والسوالف.\n\nتحديد حواف الشعر والرقبة.\n\nتشذيب الشعر القصير.\n\nالاستخدام الشخصي أو في صالونات الحلاقة.\n\nمحتويات العبوة:\nماكينة حلاقة VGR V-071.\n\nملحقات وأمشاط التحديد حسب النسخة.\n\nكابل شحن USB.\n\nملحقات التنظيف والصيانة حسب العبوة.\n\nVGR V-071 — دقة في التحديد، سهولة في الاستخدام، وأناقة في كل تفصيلة.\nاطلبها الآن واستمتع بحلاقة وتحديد على مزاجك في أي وقت!",
    "descriptionHtml": "<strong>ماكينة حلاقة لاسلكية VGR V-071</strong><br><br><strong>حلاقة دقيقة، تحديد مثالي، وتحكم كامل في كل حركة!</strong><br><br><strong>استمتع بتجربة حلاقة سهلة ومريحة مع ماكينة الحلاقة اللاسلكية VGR V-071، المصممة لتمنحك دقة عالية في تحديد الشعر واللحية، سواء للاستخدام الشخصي في المنزل أو للاستخدام في صالونات الحلاقة.</strong><br><br><strong>بفضل تصميمها الأنيق وشفرة التحديد العريضة، تقدر تظبط اللحية والسوالف وحدود الشعر بسهولة وتحكم، من غير ما تحتاج تروح للحلاق كل مرة.</strong><br><br><strong>أهم المميزات:</strong><br><strong>تصميم لاسلكي عملي: حرية كاملة في الحركة أثناء الحلاقة من غير أسلاك تعيق استخدامك.</strong><br><ul><li><br></li></ul><strong>تحديد دقيق: شفرة على شكل حرف T تساعدك على رسم وتحديد اللحية والسوالف وحواف الشعر.</strong><br><ul><li><br></li></ul><strong>استخدام بالسلك أو بدون سلك: مرونة في التشغيل حسب احتياجك.</strong><br><ul><li><br></li></ul><strong>قابلة لإعادة الشحن: مزودة بخاصية الشحن عبر USB لسهولة الاستخدام.</strong><br><ul><li><br></li></ul><strong>تصميم مريح لليد: يساعدك على التحكم في الماكينة أثناء الحلاقة والتحديد.</strong><br><ul><li><br></li></ul><strong>متعددة الاستخدامات: مناسبة لتحديد اللحية والشارب والسوالف وتشذيب شعر الرأس.</strong><br><ul><li><br></li></ul><strong>حجم عملي: سهلة الحمل والتخزين ومناسبة للاستخدام في المنزل أو أثناء السفر.</strong><br><ul><li><br></li></ul><strong>تصميم أنيق: شكل عصري يمنحك تجربة استخدام مميزة.</strong><br><ul><li><br></li></ul><strong>استخدامات الماكينة:</strong><br><strong>تحديد ورسم اللحية والذقن.</strong><br><ul><li><br></li></ul><strong>تهذيب الشارب والسوالف.</strong><br><ul><li><br></li></ul><strong>تحديد حواف الشعر والرقبة.</strong><br><ul><li><br></li></ul><strong>تشذيب الشعر القصير.</strong><br><ul><li><br></li></ul><strong>الاستخدام الشخصي أو في صالونات الحلاقة.</strong><br><ul><li><br></li></ul><strong>محتويات العبوة:</strong><br><strong>ماكينة حلاقة VGR V-071.</strong><br><ul><li><br></li></ul><strong>ملحقات وأمشاط التحديد حسب النسخة.</strong><br><ul><li><br></li></ul><strong>كابل شحن USB.</strong><br><ul><li><br></li></ul><strong>ملحقات التنظيف والصيانة حسب العبوة.</strong><br><ul><li><br></li></ul><strong>VGR V-071 — دقة في التحديد، سهولة في الاستخدام، وأناقة في كل تفصيلة.</strong><br><strong>اطلبها الآن واستمتع بحلاقة وتحديد على مزاجك في أي وقت!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "85"
    ]
  },
  {
    "id": "86",
    "name": "جهاز العناية بالقدمين وإزالة الجلد الميت",
    "slug": "جهاز-العناية-بالقدمين-وإزالة-الجلد-الميت",
    "url": "https://sdf.cartiify.store/products/%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D8%B9%D9%86%D8%A7%D9%8A%D8%A9-%D8%A8%D8%A7%D9%84%D9%82%D8%AF%D9%85%D9%8A%D9%86-%D9%88%D8%A5%D8%B2%D8%A7%D9%84%D8%A9-%D8%A7%D9%84%D8%AC%D9%84%D8%AF-%D8%A7%D9%84%D9%85%D9%8A%D8%AA",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 600,
    "oldPrice": null,
    "image": "assets/media/9fc3025fd8fa.webp",
    "images": [
      "assets/media/9fc3025fd8fa.webp",
      "assets/media/e5974ffe9f16.webp",
      "assets/media/3669150dbeba.webp",
      "assets/media/3781b84e1e22.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "جهاز العناية بالقدمين وإزالة الجلد الميت ودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أنعم من غير ما تروحي صالون تجميل! 💗 لو بتعاني...",
    "descriptionText": "جهاز العناية بالقدمين وإزالة الجلد الميت\n\nودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أنعم من غير ما تروحي صالون تجميل! 💗\nلو بتعاني من خشونة القدمين وتراكم الجلد الميت، دلوقتي تقدري تهتمي برجلك بكل سهولة وإنتِ في البيت مع جهاز العناية بالقدمين وإزالة الجلد الميت، اللي بيساعدك تتخلصي من الجلد الخشن والمتراكم وتستعيدي نعومة قدمك بخطوات بسيطة ومن غير مجهود كبير.\n⭐ أهم المميزات\n✅ إزالة الجلد الميت والخشن: بيساعد على إزالة الجلد الميت المتراكم على الكعبين وباطن القدمين، وبيخلي ملمس البشرة أنعم.\n✅ 4 رؤوس صنفرة قابلة للتغيير: رؤوس مختلفة للعناية بالقدمين، تناسب مستويات متنوعة من الخشونة وتساعدك تحصلي على النعومة المطلوبة.\n✅ سرعتين للتحكم: مزود بسرعتين مختلفتين علشان تختاري السرعة المناسبة حسب درجة الخشونة واحتياج قدمك.\n✅ شاشة رقمية LED: بتوضحلك مستوى السرعة ونسبة شحن البطارية، علشان تستخدمي الجهاز بسهولة وتتابعي الشحن.\n✅ قابل للشحن عن طريق USB: مش محتاجة تغيري بطاريات، اشحنيه واستخدميه في أي وقت ومن غير سلك أثناء التشغيل.\n✅ تصميم مريح وسهل الاستخدام: خفيف وعملي، ومصمم علشان تمسكيه بسهولة وتتحكمي في حركة الجهاز على الكعبين والقدمين.\n✅ قفل أمان للتشغيل: بيساعد على منع تشغيل الجهاز بالخطأ.\n✅ عناية بالقدمين في البيت: مش محتاجة تضيعي وقتك في جلسات الباديكير المتكررة، تقدري تعملي روتين العناية بقدمك بنفسك.\n⚙️ المواصفات الفنية\nالموديل: JY-8825\n\nالقدرة الكهربائية: 6 وات\n\nجهد الشحن: 5 فولت USB\n\nمدة الشحن: حوالي ساعتين ونصف\n\nعدد السرعات: سرعتان مختلفتان\n\nعدد رؤوس الصنفرة: 4 رؤوس\n\nالشاشة: شاشة رقمية لعرض السرعة ونسبة البطارية\n\nاللون: أبيض مع تفاصيل روز جولد\n\nالتشغيل: بطارية قابلة لإعادة الشحن\n\n📦 محتويات العبوة\nجهاز العناية بالقدمين وإزالة الجلد الميت\n\n4 رؤوس صنفرة قابلة للتغيير\n\nكابل شحن USB\n\nعلبة المنتج\n\n💗 ليه الجهاز ده اختيار مناسب ليكي؟\nلأن نعومة رجلك مش محتاجة وقت طويل ولا مصاريف كتير!\nمع جهاز العناية بالقدمين وإزالة الجلد الميت، هتقدري تعتني بكعب رجلك بسهولة وتتخلصي من الخشونة السطحية، ومع وجود 4 رؤوس صنفرة وسرعتين مختلفتين، تقدري تختاري اللي يناسب احتياجك وتستمتعي بقدمين أنعم وأكثر راحة.\nسواء بتجهزي لخروجة أو مناسبة، أو بتحبي تهتمي بنفسك في البيت، الجهاز ده هيكون إضافة عملية لروتين العناية الشخصي بتاعك.\nخلي العناية بقدمك أسهل، واستمتعي بإحساس النعومة والاهتمام بنفسك في أي وقت.\nاطلبي الآن وخلي قدمك دايمًا ناعمة وجميلة! 💗",
    "descriptionHtml": "<strong>جهاز العناية بالقدمين وإزالة الجلد الميت</strong><br><br><strong>ودّعي خشونة الكعبين والجلد الميت واستمتعي بقدمين أنعم من غير ما تروحي صالون تجميل! 💗</strong><br><strong>لو بتعاني من خشونة القدمين وتراكم الجلد الميت، دلوقتي تقدري تهتمي برجلك بكل سهولة وإنتِ في البيت مع جهاز العناية بالقدمين وإزالة الجلد الميت، اللي بيساعدك تتخلصي من الجلد الخشن والمتراكم وتستعيدي نعومة قدمك بخطوات بسيطة ومن غير مجهود كبير.</strong><br><strong>⭐ أهم المميزات</strong><br><strong>✅ إزالة الجلد الميت والخشن: بيساعد على إزالة الجلد الميت المتراكم على الكعبين وباطن القدمين، وبيخلي ملمس البشرة أنعم.</strong><br><strong>✅ 4 رؤوس صنفرة قابلة للتغيير: رؤوس مختلفة للعناية بالقدمين، تناسب مستويات متنوعة من الخشونة وتساعدك تحصلي على النعومة المطلوبة.</strong><br><strong>✅ سرعتين للتحكم: مزود بسرعتين مختلفتين علشان تختاري السرعة المناسبة حسب درجة الخشونة واحتياج قدمك.</strong><br><strong>✅ شاشة رقمية LED: بتوضحلك مستوى السرعة ونسبة شحن البطارية، علشان تستخدمي الجهاز بسهولة وتتابعي الشحن.</strong><br><strong>✅ قابل للشحن عن طريق USB: مش محتاجة تغيري بطاريات، اشحنيه واستخدميه في أي وقت ومن غير سلك أثناء التشغيل.</strong><br><strong>✅ تصميم مريح وسهل الاستخدام: خفيف وعملي، ومصمم علشان تمسكيه بسهولة وتتحكمي في حركة الجهاز على الكعبين والقدمين.</strong><br><strong>✅ قفل أمان للتشغيل: بيساعد على منع تشغيل الجهاز بالخطأ.</strong><br><strong>✅ عناية بالقدمين في البيت: مش محتاجة تضيعي وقتك في جلسات الباديكير المتكررة، تقدري تعملي روتين العناية بقدمك بنفسك.</strong><br><strong>⚙️ المواصفات الفنية</strong><br><strong>الموديل: JY-8825</strong><ul><li><br></li></ul><strong>القدرة الكهربائية: 6 وات</strong><ul><li><br></li></ul><strong>جهد الشحن: 5 فولت USB</strong><ul><li><br></li></ul><strong>مدة الشحن: حوالي ساعتين ونصف</strong><ul><li><br></li></ul><strong>عدد السرعات: سرعتان مختلفتان</strong><ul><li><br></li></ul><strong>عدد رؤوس الصنفرة: 4 رؤوس</strong><ul><li><br></li></ul><strong>الشاشة: شاشة رقمية لعرض السرعة ونسبة البطارية</strong><ul><li><br></li></ul><strong>اللون: أبيض مع تفاصيل روز جولد</strong><ul><li><br></li></ul><strong>التشغيل: بطارية قابلة لإعادة الشحن</strong><ul><li><br></li></ul><strong>📦 محتويات العبوة</strong><br><strong>جهاز العناية بالقدمين وإزالة الجلد الميت</strong><ul><li><br></li></ul><strong>4 رؤوس صنفرة قابلة للتغيير</strong><ul><li><br></li></ul><strong>كابل شحن USB</strong><ul><li><br></li></ul><strong>علبة المنتج</strong><ul><li><br></li></ul><strong>💗 ليه الجهاز ده اختيار مناسب ليكي؟</strong><br><strong>لأن نعومة رجلك مش محتاجة وقت طويل ولا مصاريف كتير!</strong><br><strong>مع جهاز العناية بالقدمين وإزالة الجلد الميت، هتقدري تعتني بكعب رجلك بسهولة وتتخلصي من الخشونة السطحية، ومع وجود 4 رؤوس صنفرة وسرعتين مختلفتين، تقدري تختاري اللي يناسب احتياجك وتستمتعي بقدمين أنعم وأكثر راحة.</strong><br><strong>سواء بتجهزي لخروجة أو مناسبة، أو بتحبي تهتمي بنفسك في البيت، الجهاز ده هيكون إضافة عملية لروتين العناية الشخصي بتاعك.</strong><br><strong>خلي العناية بقدمك أسهل، واستمتعي بإحساس النعومة والاهتمام بنفسك في أي وقت.</strong><br><strong>اطلبي الآن وخلي قدمك دايمًا ناعمة وجميلة! 💗</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "85",
    "name": "ماكينة تنعيم الوجه والذقن kemei km-t76",
    "slug": "ماكينة-تنعيم-الوجه-والذقن-kemei-km-t76",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%AA%D9%86%D8%B9%D9%8A%D9%85-%D8%A7%D9%84%D9%88%D8%AC%D9%87-%D9%88%D8%A7%D9%84%D8%B0%D9%82%D9%86-kemei-km-t76",
    "category": "13",
    "categoryIds": [
      "13"
    ],
    "price": 650,
    "oldPrice": null,
    "image": "assets/media/e9cda32ae9e0.webp",
    "images": [
      "assets/media/e9cda32ae9e0.webp",
      "assets/media/dd15c7205e4d.webp",
      "assets/media/96e949e22b48.webp",
      "assets/media/1cd32dc5a802.webp",
      "assets/media/e737a1d9d48f.webp",
      "assets/media/73dab5864074.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "ماكينة تنعيم الوجه والذقن Kemei KM-T76 تنعيم دقيق، مظهر أنيق، وراحة في كل استخدام! خليك دايمًا مهتم بمظهرك مع ماكينة تنعيم الوجه والذقن...",
    "descriptionText": "ماكينة تنعيم الوجه والذقن Kemei KM-T76\n\nتنعيم دقيق، مظهر أنيق، وراحة في كل استخدام!\n\nخليك دايمًا مهتم بمظهرك مع ماكينة تنعيم الوجه والذقن Kemei KM-T76، المصممة علشان تساعدك تحصل على ذقن ناعمة ومظهر مرتب بكل سهولة، من غير ما تحتاج تروح للحلاق كل مرة.\n\nبفضل تصميمها العملي ورأسي التنعيم الدوّارين، تقدر تتعامل مع شعر الذقن القصير وتنعّم وجهك بسهولة، سواء في البيت أو أثناء السفر.\n\n⭐ أهم المميزات\n✅ رأسان دوّاران للتنعيم: مزودة برأسين مرنين بيتحركوا بشكل مستقل علشان يساعدوا على متابعة انحناءات الوجه وتنعيم شعر الذقن القصير.\n✅ تنعيم دقيق للوجه والذقن: مصممة لتنعيم الشعر القصير والحصول على مظهر مرتب ومتناسق.\n✅ موتور بسرعة 7500 لفة/دقيقة: بيوفر حركة سريعة لرؤوس التنعيم لأداء عملي أثناء الاستخدام.\n✅ بطارية قابلة للشحن: بطارية بسعة 600 مللي أمبير بتخليك تستخدم الماكينة من غير توصيلها بالكهرباء أثناء التشغيل.\n✅ شحن USB: تقدر تشحنها بسهولة باستخدام كابل الشحن المرفق.\n✅ تصميم صغير وخفيف: سهلة المسك والتحكم، ومناسبة للاستخدام اليومي والسفر.\n✅ مؤشر ضوئي: لمبة مدمجة لمتابعة حالة تشغيل الماكينة أو الشحن.\n✅ سهولة التنظيف: معاها فرشاة تنظيف صغيرة للمساعدة في إزالة الشعر المتراكم بعد الاستخدام.\n⚙️ المواصفات الفنية\nالعلامة التجارية: Kemei\n\nالموديل: KM-T76\n\nالنوع: ماكينة تنعيم كهربائية للوجه والذقن\n\nعدد رؤوس التنعيم: 2 رأس دوّار\n\nسرعة الموتور: 7500 لفة/دقيقة\n\nسعة البطارية: 600mAh\n\nمدة التشغيل: حوالي 45 دقيقة\n\nمدة الشحن: حوالي 8 ساعات\n\nالقدرة: 2 وات\n\nالشحن: USB بمدخل 5V/1A\n\nاللون: أسود مع أزرق داكن\n\n📦 محتويات العبوة\nماكينة تنعيم Kemei KM-T76\n\nكابل شحن USB\n\nفرشاة تنظيف\n\nغطاء حماية لرؤوس التنعيم\n\nدليل الاستخدام\n\n💈 ليه تختار Kemei KM-T76؟\nلأن الاهتمام بمظهرك مش لازم يكون صعب أو ياخد وقت طويل. مع ماكينة كيمي، تقدر تنعّم ذقنك وتحافظ على مظهر مرتب في أي وقت، بتصميم مريح وحجم عملي يخليها معاك في البيت أو السفر.\n\nKemei KM-T76 – لمسة تنعيم تكمّل أناقتك كل يوم!",
    "descriptionHtml": "<strong>ماكينة تنعيم الوجه والذقن Kemei KM-T76</strong><br><br><strong>تنعيم دقيق، مظهر أنيق، وراحة في كل استخدام!</strong><br><br><strong>خليك دايمًا مهتم بمظهرك مع ماكينة تنعيم الوجه والذقن Kemei KM-T76، المصممة علشان تساعدك تحصل على ذقن ناعمة ومظهر مرتب بكل سهولة، من غير ما تحتاج تروح للحلاق كل مرة.</strong><br><br><strong>بفضل تصميمها العملي ورأسي التنعيم الدوّارين، تقدر تتعامل مع شعر الذقن القصير وتنعّم وجهك بسهولة، سواء في البيت أو أثناء السفر.</strong><br><br><strong>⭐ أهم المميزات</strong><br><strong>✅ رأسان دوّاران للتنعيم: مزودة برأسين مرنين بيتحركوا بشكل مستقل علشان يساعدوا على متابعة انحناءات الوجه وتنعيم شعر الذقن القصير.</strong><br><strong>✅ تنعيم دقيق للوجه والذقن: مصممة لتنعيم الشعر القصير والحصول على مظهر مرتب ومتناسق.</strong><br><strong>✅ موتور بسرعة 7500 لفة/دقيقة: بيوفر حركة سريعة لرؤوس التنعيم لأداء عملي أثناء الاستخدام.</strong><br><strong>✅ بطارية قابلة للشحن: بطارية بسعة 600 مللي أمبير بتخليك تستخدم الماكينة من غير توصيلها بالكهرباء أثناء التشغيل.</strong><br><strong>✅ شحن USB: تقدر تشحنها بسهولة باستخدام كابل الشحن المرفق.</strong><br><strong>✅ تصميم صغير وخفيف: سهلة المسك والتحكم، ومناسبة للاستخدام اليومي والسفر.</strong><br><strong>✅ مؤشر ضوئي: لمبة مدمجة لمتابعة حالة تشغيل الماكينة أو الشحن.</strong><br><strong>✅ سهولة التنظيف: معاها فرشاة تنظيف صغيرة للمساعدة في إزالة الشعر المتراكم بعد الاستخدام.</strong><br><strong>⚙️ المواصفات الفنية</strong><br><strong>العلامة التجارية: Kemei</strong><br><ul><li><br></li></ul><strong>الموديل: KM-T76</strong><br><ul><li><br></li></ul><strong>النوع: ماكينة تنعيم كهربائية للوجه والذقن</strong><br><ul><li><br></li></ul><strong>عدد رؤوس التنعيم: 2 رأس دوّار</strong><br><ul><li><br></li></ul><strong>سرعة الموتور: 7500 لفة/دقيقة</strong><br><ul><li><br></li></ul><strong>سعة البطارية: 600mAh</strong><br><ul><li><br></li></ul><strong>مدة التشغيل: حوالي 45 دقيقة</strong><br><ul><li><br></li></ul><strong>مدة الشحن: حوالي 8 ساعات</strong><br><ul><li><br></li></ul><strong>القدرة: 2 وات</strong><br><ul><li><br></li></ul><strong>الشحن: USB بمدخل 5V/1A</strong><br><ul><li><br></li></ul><strong>اللون: أسود مع أزرق داكن</strong><br><ul><li><br></li></ul><strong>📦 محتويات العبوة</strong><br><strong>ماكينة تنعيم Kemei KM-T76</strong><br><ul><li><br></li></ul><strong>كابل شحن USB</strong><br><ul><li><br></li></ul><strong>فرشاة تنظيف</strong><br><ul><li><br></li></ul><strong>غطاء حماية لرؤوس التنعيم</strong><br><ul><li><br></li></ul><strong>دليل الاستخدام</strong><br><ul><li><br></li></ul><strong>💈 ليه تختار Kemei KM-T76؟</strong><br><strong>لأن الاهتمام بمظهرك مش لازم يكون صعب أو ياخد وقت طويل. مع ماكينة كيمي، تقدر تنعّم ذقنك وتحافظ على مظهر مرتب في أي وقت، بتصميم مريح وحجم عملي يخليها معاك في البيت أو السفر.</strong><br><br><strong>Kemei KM-T76 – لمسة تنعيم تكمّل أناقتك كل يوم!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "78",
      "80",
      "116",
      "89"
    ]
  },
  {
    "id": "80",
    "name": "مشط إخفاء الشعر الأبيض بلمسة واحدة",
    "slug": "مشط-إخفاء-الشعر-الأبيض-بلمسة-واحدة",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%B7-%D8%A5%D8%AE%D9%81%D8%A7%D8%A1-%D8%A7%D9%84%D8%B4%D8%B9%D8%B1-%D8%A7%D9%84%D8%A3%D8%A8%D9%8A%D8%B6-%D8%A8%D9%84%D9%85%D8%B3%D8%A9-%D9%88%D8%A7%D8%AD%D8%AF%D8%A9",
    "category": "2",
    "categoryIds": [
      "2",
      "13"
    ],
    "price": 399,
    "oldPrice": null,
    "image": "assets/media/5ca20453237d.webp",
    "images": [
      "assets/media/5ca20453237d.webp",
      "assets/media/20c39bf60d90.webp",
      "assets/media/8d768a4e9756.webp",
      "assets/media/061fa50cd701.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مشط إخفاء الشعر الأبيض بلمسة واحدة ودّع مظهر الشعر الأبيض واستمتع بإطلالة أنيقة ولون أسود طبيعي في لحظات! احصل على مظهر شعر متناسق مع م...",
    "descriptionText": "مشط إخفاء الشعر الأبيض بلمسة واحدة\n\nودّع مظهر الشعر الأبيض واستمتع بإطلالة أنيقة ولون أسود طبيعي في لحظات!\n\nاحصل على مظهر شعر متناسق مع مشط إخفاء الشعر الأبيض من GINBI، المصمم لتغطية الشيب والجذور البيضاء بسهولة، بفضل تصميمه المبتكر الذي يجمع بين ستيك التلوين والمشط المدمج، لتوزيع اللون بدقة على المناطق المطلوبة دون الحاجة إلى خطوات الصبغة التقليدية.\n\nالمميزات\nتغطية فورية للشيب: يساعد على إخفاء الشعر الأبيض والجذور الظاهرة بمجرد تمريره على الشعر.\n\nلون أسود طبيعي: يمنح الشعر مظهرًا متناسقًا وأنيقًا.\n\nمشط مدمج: يساعد على توزيع اللون بسهولة ودقة بين خصلات الشعر.\n\nسهولة الاستخدام: لا يحتاج إلى خلط أو تحضير مسبق.\n\nتغطية موضعية: مثالي للجذور وجانبي الرأس ومقدمة الشعر.\n\nحجم صغير وعملي: سهل الحمل في الحقيبة أثناء السفر والخروج.\n\nمناسب للرجال والنساء: مثالي لتجديد مظهر الشعر قبل المناسبات والاجتماعات والخروجات.\n\nطريقة الاستخدام\nتأكد من أن الشعر نظيف وجاف.\n\nافتح الغطاء وأخرج ستيك التلوين.\n\nمرر المشط برفق على المناطق التي يظهر بها الشعر الأبيض حتى تحصل على التغطية المطلوبة.\n\nمواصفات المنتج\nالعلامة التجارية: GINBI.\n\nاللون: أسود طبيعي.\n\nالوزن الصافي: 20 جرام.\n\nالتصميم: ستيك تلوين بمشط مدمج.\n\nنوع التغطية: تجميلية مؤقتة.\n\nلمسة واحدة تكفي لتجديد إطلالتك وإخفاء مظهر الشيب بسهولة، من غير تعقيدات الصبغة التقليدية!",
    "descriptionHtml": "<strong>مشط إخفاء الشعر الأبيض بلمسة واحدة</strong><br><br><strong>ودّع مظهر الشعر الأبيض واستمتع بإطلالة أنيقة ولون أسود طبيعي في لحظات!</strong><br><br><strong>احصل على مظهر شعر متناسق مع مشط إخفاء الشعر الأبيض من GINBI، المصمم لتغطية الشيب والجذور البيضاء بسهولة، بفضل تصميمه المبتكر الذي يجمع بين ستيك التلوين والمشط المدمج، لتوزيع اللون بدقة على المناطق المطلوبة دون الحاجة إلى خطوات الصبغة التقليدية.</strong><br><br><strong>المميزات</strong><br><strong>تغطية فورية للشيب: يساعد على إخفاء الشعر الأبيض والجذور الظاهرة بمجرد تمريره على الشعر.</strong><br><ul><li><br></li></ul><strong>لون أسود طبيعي: يمنح الشعر مظهرًا متناسقًا وأنيقًا.</strong><br><ul><li><br></li></ul><strong>مشط مدمج: يساعد على توزيع اللون بسهولة ودقة بين خصلات الشعر.</strong><br><ul><li><br></li></ul><strong>سهولة الاستخدام: لا يحتاج إلى خلط أو تحضير مسبق.</strong><br><ul><li><br></li></ul><strong>تغطية موضعية: مثالي للجذور وجانبي الرأس ومقدمة الشعر.</strong><br><ul><li><br></li></ul><strong>حجم صغير وعملي: سهل الحمل في الحقيبة أثناء السفر والخروج.</strong><br><ul><li><br></li></ul><strong>مناسب للرجال والنساء: مثالي لتجديد مظهر الشعر قبل المناسبات والاجتماعات والخروجات.</strong><br><ul><li><br></li></ul><strong>طريقة الاستخدام</strong><br><strong>تأكد من أن الشعر نظيف وجاف.</strong><br><ul><li><br></li></ul><strong>افتح الغطاء وأخرج ستيك التلوين.</strong><br><ul><li><br></li></ul><strong>مرر المشط برفق على المناطق التي يظهر بها الشعر الأبيض حتى تحصل على التغطية المطلوبة.</strong><br><ul><li><br></li></ul><strong>مواصفات المنتج</strong><br><strong>العلامة التجارية: GINBI.</strong><br><ul><li><br></li></ul><strong>اللون: أسود طبيعي.</strong><br><ul><li><br></li></ul><strong>الوزن الصافي: 20 جرام.</strong><br><ul><li><br></li></ul><strong>التصميم: ستيك تلوين بمشط مدمج.</strong><br><ul><li><br></li></ul><strong>نوع التغطية: تجميلية مؤقتة.</strong><br><ul><li><br></li></ul><strong>لمسة واحدة تكفي لتجديد إطلالتك وإخفاء مظهر الشيب بسهولة، من غير تعقيدات الصبغة التقليدية!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "18",
      "92",
      "79",
      "114"
    ]
  },
  {
    "id": "20",
    "name": "مرآة المكياج للسيارة بإضاءة led",
    "slug": "مرآة-المكياج-للسيارة-بإضاءة-led",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B1%D8%A2%D8%A9-%D8%A7%D9%84%D9%85%D9%83%D9%8A%D8%A7%D8%AC-%D9%84%D9%84%D8%B3%D9%8A%D8%A7%D8%B1%D8%A9-%D8%A8%D8%A5%D8%B6%D8%A7%D8%A1%D8%A9-led",
    "category": "3",
    "categoryIds": [
      "3"
    ],
    "price": 550,
    "oldPrice": null,
    "image": "assets/media/124aecc43b83.webp",
    "images": [
      "assets/media/124aecc43b83.webp",
      "assets/media/c3b02fb679c2.webp",
      "assets/media/374230434dab.webp",
      "assets/media/2ea8364c9a02.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مرآة المكياج للسيارة بإضاءة LED ✨ خلي إطلالتك دايمًا كاملة.. حتى وإنتِ في الطريق 💄🚗 لو بتحبي تظبطي مكياجك وتظهري بأفضل شكل في أي وقت، م...",
    "descriptionText": "مرآة المكياج للسيارة بإضاءة LED ✨\n\nخلي إطلالتك دايمًا كاملة.. حتى وإنتِ في الطريق 💄🚗\nلو بتحبي تظبطي مكياجك وتظهري بأفضل شكل في أي وقت، مرآة المكياج للسيارة بإضاءة LED هتكون رفيقتك المثالية في كل مشوار.\nمرآة عملية وأنيقة بتتركب على حاجب الشمس داخل العربية، وبتوفرلك إضاءة واضحة تساعدك تشوفي كل تفاصيل وشك بسهولة، حتى أثناء السفر أو في الإضاءة الضعيفة.\n✨ أهم المميزات:\n💡 إضاءة LED مدمجة\nإضاءة واضحة تساعدك تشوفي تفاصيل المكياج بشكل أفضل.\n👆 تحكم باللمس Touch\nشغّلي الإضاءة وتحكمي فيها بسهولة بلمسة واحدة.\n🌈 3 ألوان مختلفة للإضاءة\nاختاري الإضاءة المناسبة حسب الوقت والمكان واحتياجك.\n🚗 مصممة للاستخدام داخل السيارة\nتتركب بسهولة على حاجب الشمس وتكون قدامك وقت الحاجة.\n💄 مناسبة للمكياج والعناية بالبشرة\nمثالية لوضع المكياج، تحديد الحواجب، ترتيب اللمسات الأخيرة والعناية بالبشرة.\n🔍 رؤية أوضح للتفاصيل\nتساعدك تلاحظي التفاصيل الصغيرة وتحافظي على إطلالتك مرتبة.\n👜 عملية وسهلة الاستخدام\nمناسبة للتنقل والسفر والاستخدام اليومي.\n✨ تصميم أنيق وعصري\nشكلها يضيف لمسة مميزة داخل عربيتك.\n💕 ليه هتحبيها؟\nبدل ما تستني توصلي البيت أو تدوري على إضاءة مناسبة، خلي مرآة المكياج بإضاءة LED معاكي في العربية.\nسواء قبل خروجة، بعد الشغل، في مشوار سريع أو قبل مقابلة مهمة… هتقدري تراجعي مكياجك وتظبطي إطلالتك بسهولة وفي أي وقت.\nخلي إطلالتك دايمًا كاملة.. حتى وإنتِ في الطريق ✨\n📦 محتويات العلبة:\nمرآة مكياج بإضاءة LED\n\nملحقات التثبيت على حاجب الشمس\n\n🔥 اطلبي مرآة المكياج للسيارة بإضاءة LED دلوقتي وخلي جمالك دايمًا جاهز في كل مشوار!",
    "descriptionHtml": "<strong>مرآة المكياج للسيارة بإضاءة LED ✨</strong><br><strong>خلي إطلالتك دايمًا كاملة.. حتى وإنتِ في الطريق 💄🚗</strong><br><strong>لو بتحبي تظبطي مكياجك وتظهري بأفضل شكل في أي وقت، مرآة المكياج للسيارة بإضاءة LED هتكون رفيقتك المثالية في كل مشوار.</strong><br><strong>مرآة عملية وأنيقة بتتركب على حاجب الشمس داخل العربية، وبتوفرلك إضاءة واضحة تساعدك تشوفي كل تفاصيل وشك بسهولة، حتى أثناء السفر أو في الإضاءة الضعيفة.</strong><br><strong>✨ أهم المميزات:</strong><br><strong>💡 إضاءة LED مدمجة</strong><br><strong>إضاءة واضحة تساعدك تشوفي تفاصيل المكياج بشكل أفضل.</strong><br><strong>👆 تحكم باللمس Touch</strong><br><strong>شغّلي الإضاءة وتحكمي فيها بسهولة بلمسة واحدة.</strong><br><strong>🌈 3 ألوان مختلفة للإضاءة</strong><br><strong>اختاري الإضاءة المناسبة حسب الوقت والمكان واحتياجك.</strong><br><strong>🚗 مصممة للاستخدام داخل السيارة</strong><br><strong>تتركب بسهولة على حاجب الشمس وتكون قدامك وقت الحاجة.</strong><br><strong>💄 مناسبة للمكياج والعناية بالبشرة</strong><br><strong>مثالية لوضع المكياج، تحديد الحواجب، ترتيب اللمسات الأخيرة والعناية بالبشرة.</strong><br><strong>🔍 رؤية أوضح للتفاصيل</strong><br><strong>تساعدك تلاحظي التفاصيل الصغيرة وتحافظي على إطلالتك مرتبة.</strong><br><strong>👜 عملية وسهلة الاستخدام</strong><br><strong>مناسبة للتنقل والسفر والاستخدام اليومي.</strong><br><strong>✨ تصميم أنيق وعصري</strong><br><strong>شكلها يضيف لمسة مميزة داخل عربيتك.</strong><br><strong>💕 ليه هتحبيها؟</strong><br><strong>بدل ما تستني توصلي البيت أو تدوري على إضاءة مناسبة، خلي مرآة المكياج بإضاءة LED معاكي في العربية.</strong><br><strong>سواء قبل خروجة، بعد الشغل، في مشوار سريع أو قبل مقابلة مهمة… هتقدري تراجعي مكياجك وتظبطي إطلالتك بسهولة وفي أي وقت.</strong><br><strong>خلي إطلالتك دايمًا كاملة.. حتى وإنتِ في الطريق ✨</strong><br><strong>📦 محتويات العلبة:</strong><br><strong>مرآة مكياج بإضاءة LED</strong><br><ul><li><br></li></ul><strong>ملحقات التثبيت على حاجب الشمس</strong><br><ul><li><br></li></ul><strong>🔥 اطلبي مرآة المكياج للسيارة بإضاءة LED دلوقتي وخلي جمالك دايمًا جاهز في كل مشوار!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "97",
      "107",
      "132",
      "164"
    ]
  },
  {
    "id": "19",
    "name": "مشط توزيع الزيوت والسيرم للشعر",
    "slug": "مشط-توزيع-الزيوت-والسيرم-للشعر",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%B4%D8%B7-%D8%AA%D9%88%D8%B2%D9%8A%D8%B9-%D8%A7%D9%84%D8%B2%D9%8A%D9%88%D8%AA-%D9%88%D8%A7%D9%84%D8%B3%D9%8A%D8%B1%D9%85-%D9%84%D9%84%D8%B4%D8%B9%D8%B1",
    "category": "12",
    "categoryIds": [
      "12"
    ],
    "price": 380,
    "oldPrice": null,
    "image": "assets/media/b7652cd5780b.webp",
    "images": [
      "assets/media/b7652cd5780b.webp",
      "assets/media/dc9b2e26cf96.webp",
      "assets/media/68e02d14b218.webp",
      "assets/media/4d7b00edbe96.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "مشط توزيع الزيوت والسيرم للشعر العناية بشعرك بقت أسهل وأسرع من أي وقت! بتستخدمي زيوت وسيرم لشعرك ومش بتعرفي توزعيهم كويس على فروة الرأس...",
    "descriptionText": "مشط توزيع الزيوت والسيرم للشعر\n\nالعناية بشعرك بقت أسهل وأسرع من أي وقت!\n\nبتستخدمي زيوت وسيرم لشعرك ومش بتعرفي توزعيهم كويس على فروة الرأس؟\n\nمع مشط توزيع الزيوت والسيرم للشعر هتقدري توزعي منتجات العناية بسهولة وبشكل متساوي، مع تدليك لطيف لفروة الرأس يساعدك تستمتعي بروتين عناية مريح وعملي.\n\nمميزات المنتج\nتوزيع متساوي للزيوت والسيرم: يساعد على توصيل منتجات العناية لمناطق مختلفة من فروة الرأس بسهولة.\n\nرؤوس تدليك معدنية: مصممة لتدليك فروة الرأس بلطف أثناء الاستخدام.\n\nتوفير في كمية الزيت: يساعدك تتحكمي في توزيع المنتج وتقللي الهدر.\n\nاستخدام سهل وعملي: تصميم مريح لليد وسهل التحكم أثناء التمشيط.\n\nمناسب لروتين العناية بالشعر: يمكن استخدامه مع زيوت الشعر والسيرم المناسب لفروة الرأس.\n\nسهل التنظيف: تصميم عملي يساعد على تنظيف المشط بعد الاستخدام.\n\nحجم خفيف ومناسب: سهل التخزين والحمل في شنطتك أثناء السفر.\n\nمحتويات المنتج\nمشط توزيع الزيوت والسيرم.\n\nأداة صغيرة للمساعدة في تعبئة الزيت أو السيرم.\n\nقطعة إغلاق لحماية فتحات التوزيع.\n\nليه تختاري المشط ده؟\nلأنه بيجمع بين توزيع الزيوت والسيرم وتدليك فروة الرأس في أداة واحدة، وبيخلي روتين العناية بشعرك أسهل وأنضف وأكثر تنظيمًا.\n\nخلي كل نقطة زيت في مكانها الصح، واهتمي بشعرك بسهولة!\n\nاطلبي مشط توزيع الزيوت والسيرم للشعر دلوقتي!",
    "descriptionHtml": "<strong>مشط توزيع الزيوت والسيرم للشعر</strong><br><br><strong>العناية بشعرك بقت أسهل وأسرع من أي وقت!</strong><br><br><strong>بتستخدمي زيوت وسيرم لشعرك ومش بتعرفي توزعيهم كويس على فروة الرأس؟</strong><br><br><strong>مع مشط توزيع الزيوت والسيرم للشعر هتقدري توزعي منتجات العناية بسهولة وبشكل متساوي، مع تدليك لطيف لفروة الرأس يساعدك تستمتعي بروتين عناية مريح وعملي.</strong><br><br><strong>مميزات المنتج</strong><br><strong>توزيع متساوي للزيوت والسيرم: يساعد على توصيل منتجات العناية لمناطق مختلفة من فروة الرأس بسهولة.</strong><br><ul><li><br></li></ul><strong>رؤوس تدليك معدنية: مصممة لتدليك فروة الرأس بلطف أثناء الاستخدام.</strong><br><ul><li><br></li></ul><strong>توفير في كمية الزيت: يساعدك تتحكمي في توزيع المنتج وتقللي الهدر.</strong><br><ul><li><br></li></ul><strong>استخدام سهل وعملي: تصميم مريح لليد وسهل التحكم أثناء التمشيط.</strong><br><ul><li><br></li></ul><strong>مناسب لروتين العناية بالشعر: يمكن استخدامه مع زيوت الشعر والسيرم المناسب لفروة الرأس.</strong><br><ul><li><br></li></ul><strong>سهل التنظيف: تصميم عملي يساعد على تنظيف المشط بعد الاستخدام.</strong><br><ul><li><br></li></ul><strong>حجم خفيف ومناسب: سهل التخزين والحمل في شنطتك أثناء السفر.</strong><br><ul><li><br></li></ul><strong>محتويات المنتج</strong><br><strong>مشط توزيع الزيوت والسيرم.</strong><br><ul><li><br></li></ul><strong>أداة صغيرة للمساعدة في تعبئة الزيت أو السيرم.</strong><br><ul><li><br></li></ul><strong>قطعة إغلاق لحماية فتحات التوزيع.</strong><br><ul><li><br></li></ul><strong>ليه تختاري المشط ده؟</strong><br><strong>لأنه بيجمع بين توزيع الزيوت والسيرم وتدليك فروة الرأس في أداة واحدة، وبيخلي روتين العناية بشعرك أسهل وأنضف وأكثر تنظيمًا.</strong><br><br><strong>خلي كل نقطة زيت في مكانها الصح، واهتمي بشعرك بسهولة!</strong><br><br><strong>اطلبي مشط توزيع الزيوت والسيرم للشعر دلوقتي!</strong>",
    "variants": [],
    "offers": [],
    "faqs": [],
    "bump": null,
    "relatedIds": [
      "98",
      "106",
      "108",
      "131"
    ]
  },
  {
    "id": "18",
    "name": "ماكينة الحلاقة الأمنه دابل هيد للسيدات",
    "slug": "ماكينة-الحلاقة-الأمنه-دابل-هيد-للسيدات",
    "url": "https://sdf.cartiify.store/products/%D9%85%D8%A7%D9%83%D9%8A%D9%86%D8%A9-%D8%A7%D9%84%D8%AD%D9%84%D8%A7%D9%82%D8%A9-%D8%A7%D9%84%D8%A3%D9%85%D9%86%D9%87-%D8%AF%D8%A7%D8%A8%D9%84-%D9%87%D9%8A%D8%AF-%D9%84%D9%84%D8%B3%D9%8A%D8%AF%D8%A7%D8%AA",
    "category": "2",
    "categoryIds": [
      "2"
    ],
    "price": 650,
    "oldPrice": null,
    "image": "assets/media/878e067d3931.webp",
    "images": [
      "assets/media/878e067d3931.webp",
      "assets/media/6bf5f16bc652.webp",
      "assets/media/13d72de3419c.webp",
      "assets/media/1f4046666ef8.webp",
      "assets/media/57fff45c4aae.webp",
      "assets/media/c26cb23ce8ed.webp",
      "assets/media/591ed11b4ee1.webp"
    ],
    "brand": "",
    "badge": "",
    "warranty": "ضمان سنتين",
    "isDeal": false,
    "isNew": false,
    "isBestseller": false,
    "inStock": true,
    "freeShipping": true,
    "minQty": 1,
    "maxQty": 10,
    "shortDesc": "لو بتدوري على ماكينة حلاقة ناعمة وآمنة لبشرتك، فـ ماكينة الحلاقة الدابل هيد للسيدات هي الحل العملي والشيك. بتشيل الشعر بسهولة ومن غير أ...",
    "descriptionText": "لو بتدوري على ماكينة حلاقة ناعمة وآمنة لبشرتك، فـ ماكينة الحلاقة الدابل هيد للسيدات هي الحل العملي والشيك. بتشيل الشعر بسهولة ومن غير ألم أو تهيّج، وتنفع للاستخدام اليومي وفي أي وقت.\n\n💎 المميزات\n\n🌸 مصممة خصيصًا للسيدات: آمنة على البشرة الحساسة.\n\n🔄 دابل هيد (رأسين حلاقة): واحدة للحلاقة الدقيقة وواحدة لإزالة الشعر الخفيف بكل نعومة.\n\n💧 مقاومة للمية IPX7: تقدري تستخدميها في الشاور وتغسليها بسهولة.\n\n✋ خفيفة وسهلة المسك: تتحكمّي فيها بسهولة ومن غير مجهود.\n\n🔋 بطارية عملية: استخدام مريح من غير شحن متكرر.\n\n🌷 من غير جروح أو تهيّج: مثالية للمناطق الحساسة.\n\n🎀 تصميم أنيق وناعم: شكلها شيك يناسب كل البنات.\n\n📦 محتويات العبوة\n\nماكينة حلاقة دابل هيد للسيدات\n\nغطا حماية\n\nكابل شحن\n\nفرشة تنظيف\n\nدليل استخدام\n\n✅ الخلاصة\n\nماكينة الحلاقة دي هتوفّر عليكي وقت ومجهود، وتديكي حلاقة ناعمة وآمنة في البيت من غير تعب ولا قلق. اختيار مثالي لكل بنت ستايلها شيك وبتحب الراحة 💖✨",
    "descriptionHtml": "لو بتدوري على ماكينة حلاقة ناعمة وآمنة لبشرتك، فـ <strong>ماكينة الحلاقة الدابل هيد للسيدات</strong> هي الحل العملي والشيك. بتشيل الشعر بسهولة ومن غير ألم أو تهيّج، وتنفع للاستخدام اليومي وفي أي وقت.<br>💎 المميزات<br>🌸 <strong>مصممة خصيصًا للسيدات</strong>: آمنة على البشرة الحساسة.<br><ul><li><br></li></ul>🔄 <strong>دابل هيد (رأسين حلاقة)</strong>: واحدة للحلاقة الدقيقة وواحدة لإزالة الشعر الخفيف بكل نعومة.<br><ul><li><br></li></ul>💧 <strong>مقاومة للمية IPX7</strong>: تقدري تستخدميها في الشاور وتغسليها بسهولة.<br><ul><li><br></li></ul>✋ <strong>خفيفة وسهلة المسك</strong>: تتحكمّي فيها بسهولة ومن غير مجهود.<br><ul><li><br></li></ul>🔋 <strong>بطارية عملية</strong>: استخدام مريح من غير شحن متكرر.<br><ul><li><br></li></ul>🌷 <strong>من غير جروح أو تهيّج</strong>: مثالية للمناطق الحساسة.<br><ul><li><br></li></ul>🎀 <strong>تصميم أنيق وناعم</strong>: شكلها شيك يناسب كل البنات.<br><ul><li><br></li></ul>📦 محتويات العبوة<br>ماكينة حلاقة دابل هيد للسيدات<br><ul><li><br></li></ul>غطا حماية<br><ul><li><br></li></ul>كابل شحن<br><ul><li><br></li></ul>فرشة تنظيف<br><ul><li><br></li></ul>دليل استخدام<br><ul><li><br></li></ul>✅ الخلاصة<br>ماكينة الحلاقة دي هتوفّر عليكي وقت ومجهود، وتديكي <strong>حلاقة ناعمة وآمنة في البيت</strong> من غير تعب ولا قلق. اختيار مثالي لكل بنت ستايلها شيك وبتحب الراحة 💖✨",
    "variants": [],
    "offers": [],
    "faqs": [
      {
        "q": "كام وات",
        "aHtml": "1w"
      }
    ],
    "bump": null,
    "relatedIds": [
      "79",
      "92",
      "80",
      "114"
    ]
  }
];
