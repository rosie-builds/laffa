window.DATA = (function () {
  const F = window.IMGFILES;
  const im = (folder, i) => `imgs/pexels_photo_${folder}/${F[folder][i % F[folder].length]}`;
  const occ = [
    { id: 'birthday', name: 'عيد ميلاد', folder: 'birthday_gift_present' },
    { id: 'wedding', name: 'زفاف', folder: 'wedding_favors_decoration' },
    { id: 'baby', name: 'مولود وسبوع', folder: 'baby_gift_clothes' },
    { id: 'grad', name: 'تخرج', folder: 'graduation_gift' },
    { id: 'romantic', name: 'رومانسي', folder: 'bouquet_flowers_gift' },
    { id: 'thanks', name: 'شكر وتقدير', folder: 'greeting_card_envelope' },
    { id: 'mother', name: 'عيد الأم', folder: 'scented_candle_gift' }
  ];
  const raw = [
    ['بوكس هدية بريميوم بتغليف حرير', 'gift_box_wrapped_ribbon', 850, 0, ['thanks']],
    ['بوكس شوكولاتة بلجيكي 24 قطعة', 'chocolate_box_gift', 620, 750, ['romantic', 'birthday']],
    ['بوكيه ورد جوري أحمر 30 وردة', 'bouquet_flowers_gift', 1450, 0, ['romantic']],
    ['بوكس ورد بلدي بلون بيج', 'bouquet_flowers_gift', 980, 0, ['birthday']],
    ['شمعة معطرة لافندر 200 جم', 'scented_candle_gift', 340, 0, ['thanks']],
    ['بوكس عناية بالبشرة 5 قطع', 'gift_basket_hamper', 1250, 0, ['mother']],
    ['كوب وسخان مطبوع بالاسم', 'mugs_gift_set', 420, 0, ['thanks']],
    ['دبدوب كبير 60 سم', 'teddy_bear_gift', 690, 0, ['baby']],
    ['طقم بالونات عيد ميلاد', 'balloon_party_decoration', 250, 0, ['birthday']],
    ['توزيعة سبوع 50 قطعة', 'baby_gift_clothes', 1800, 0, ['baby']],
    ['توزيعة عقد قران 100 قطعة', 'wedding_favors_decoration', 2400, 0, ['wedding']],
    ['كارت إهداء مطبوع بالاسم', 'greeting_card_envelope', 60, 0, ['thanks']],
    ['بوكس قهوة وموكا مختصة', 'gift_basket_hamper', 890, 0, ['thanks']],
    ['بوكيه ورد أبيض 20 وردة', 'bouquet_flowers_gift', 1100, 0, ['wedding']],
    ['علبة شوكولاتة مع ورد', 'chocolate_box_gift', 740, 0, ['romantic']],
    ['بوكس شموع ثلاثية معطر', 'scented_candle_gift', 520, 0, ['mother']],
    ['سلة فواكه وهدايا', 'gift_basket_hamper', 1650, 0, ['baby']],
    ['توزيعة تخرج 30 قطعة', 'graduation_gift', 1350, 0, ['grad']],
    ['ميدالية تخرج مع كارت', 'graduation_gift', 380, 0, ['grad']],
    ['بوكس ملابس مولود', 'baby_gift_clothes', 950, 0, ['baby']],
    ['بوكيه ورد بنفسجي', 'bouquet_flowers_gift', 1280, 0, ['birthday']],
    ['بوكس شوكولاتة داكن 16 قطعة', 'chocolate_box_gift', 480, 0, ['thanks']],
    ['شمعة عيد ميلاد أرقام', 'scented_candle_gift', 180, 0, ['birthday']],
    ['بوكس هدية رجالي (عطر + إكسسوار)', 'gift_box_wrapped_ribbon', 1950, 0, ['birthday']],
    ['بوكس هدية نسائي (عطر + إكسسوار)', 'gift_box_wrapped_ribbon', 1780, 0, ['birthday']],
    ['ورد مجفف في فازة سيراميك', 'dried_flowers_vase_decor', 720, 0, ['thanks']],
    ['طقم أكواب شاي 6 قطع', 'mugs_gift_set', 560, 0, ['wedding']],
    ['توزيعة عيد ميلاد أطفال', 'balloon_party_decoration', 650, 0, ['birthday']],
    ['بوكس عناية بالشعر', 'gift_basket_hamper', 830, 0, ['mother']],
    ['عطر نسائي 50 مل', 'perfume_bottle_gift', 1600, 0, ['romantic']],
    ['عطر رجالي 100 مل', 'perfume_bottle_gift', 1450, 0, ['birthday']],
    ['بوكس حلوى شرقية', 'chocolate_box_gift', 590, 0, ['thanks']],
    ['دبدوب مع وردة', 'teddy_bear_gift', 450, 0, ['romantic']],
    ['بوكيه ورد جوري 50 وردة', 'bouquet_flowers_gift', 2100, 0, ['wedding']],
    ['توزيعة زفاف 25 قطعة', 'wedding_favors_decoration', 1100, 0, ['wedding']],
    ['بوكس شموع معطرة فاخر', 'scented_candle_gift', 940, 0, ['mother']],
    ['كارت مع شوكولاتة صغيرة', 'greeting_card_envelope', 190, 0, ['thanks']],
    ['بوكس مكياج مصغر', 'gift_basket_hamper', 1380, 0, ['birthday']],
    ['بالونات أرقام ذهبية', 'balloon_party_decoration', 320, 0, ['birthday']],
    ['بوكس فطور في السرير', 'gift_basket_hamper', 780, 0, ['romantic']],
    ['توزيعة مولود بنت', 'baby_gift_clothes', 1250, 0, ['baby']],
    ['بوكيه ورد مشكل مع شوكولاتة', 'bouquet_flowers_gift', 1590, 0, ['romantic']],
    ['ميدالية وبوكس تخرج فاخر', 'graduation_gift', 890, 0, ['grad']],
    ['شمعة معطرة 3 فتيل', 'scented_candle_gift', 610, 0, ['thanks']],
    ['بوكس هدية للمعلمة', 'gift_box_wrapped_ribbon', 720, 0, ['thanks', 'grad']],
    ['بوكيه ورد مجفف صغير', 'dried_flowers_vase_decor', 390, 0, ['thanks']],
    ['كوب سيراميك يدوي', 'mugs_gift_set', 320, 0, ['mother']],
    ['بوكس شوكولاتة مع دبدوب', 'chocolate_box_gift', 860, 0, ['romantic']]
  ];
  const products = raw.map((r, i) => {
    const [name, folder, price, old, occs] = r;
    return {
      id: 'g' + (i + 1), name, price, old, occs,
      img: im(folder, i), folder,
      rating: [4.7, 4.8, 4.9, 4.6][i % 4],
      reviews: 18 + ((i * 29) % 140),
      tag: old ? 'خصم' : (i % 11 === 0 ? 'الأكثر طلباً' : '')
    };
  });
  const budgets = [
    { id: 'b1', label: 'تحت 300 ج.م', min: 0, max: 300 },
    { id: 'b2', label: 'من 300 لـ 600 ج.م', min: 300, max: 600 },
    { id: 'b3', label: 'من 600 لـ 1000 ج.م', min: 600, max: 1000 },
    { id: 'b4', label: 'فوق 1000 ج.م', min: 1000, max: 99999 }
  ];
  const OVR = { 2: 'bouquet_flowers_gift/1233440.jpg', 7: 'teddy_bear_gift/101995.jpg' };
  Object.entries(OVR).forEach(([i, f]) => { products[i].img = 'imgs/pexels_photo_' + f; });
  return { occ, products, budgets, im };
})();
