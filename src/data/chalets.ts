// Import chalet images
import uae1 from '@/assets/chalets/uae-1-ritz-carlton-ras-al-khaimah.jpg';
import uae2 from '@/assets/chalets/uae-2-dubai-beachfront.jpg';
import uae3 from '@/assets/chalets/uae-3-abu-dhabi-beach.jpg';
import uae4 from '@/assets/chalets/uae-4-al-wathba.jpg';
import uae5 from '@/assets/chalets/uae-5-fujairah.jpg';
import uae6 from '@/assets/chalets/uae-6-sharjah.jpg';

import kuwait1 from '@/assets/chalets/kuwait-1-pearl-khiran.jpg';
import kuwait2 from '@/assets/chalets/kuwait-2-prestige-khiran.jpg';
import kuwait3 from '@/assets/chalets/kuwait-3-aquamarine.jpg';
import kuwait4 from '@/assets/chalets/kuwait-4-seashell.jpg';
import kuwait5 from '@/assets/chalets/kuwait-5-al-mutlaa.jpg';

import bahrain1 from '@/assets/chalets/bahrain-1-dragon-resort.jpg';
import bahrain2 from '@/assets/chalets/bahrain-2-jumeirah-gulf.jpg';
import bahrain3 from '@/assets/chalets/bahrain-3-hawar-resort.jpg';
import bahrain4 from '@/assets/chalets/bahrain-4-durrat.jpg';
import bahrain5 from '@/assets/chalets/bahrain-5-reef-island.jpg';

import oman1 from '@/assets/chalets/oman-1-muscat-hills.jpg';
import oman2 from '@/assets/chalets/oman-2-alila-hinu-bay.jpg';
import oman3 from '@/assets/chalets/oman-3-golden-palm.jpg';
import oman4 from '@/assets/chalets/oman-4-musandam.jpg';

export interface Chalet {
  id: string;
  name: string;
  location: string;
  country: 'uae' | 'kuwait' | 'bahrain' | 'oman';
  image: string;
  description: string;
  features: string[];
  pricePerNight: number;
  rating: number;
}

export const CHALETS: Chalet[] = [
  // UAE Chalets
  {
    id: 'uae-ritz-carlton',
    name: 'ريتز كارلتون راس الخيمة',
    location: 'راس الخيمة، الإمارات',
    country: 'uae',
    image: uae1,
    description: 'منتجع فاخر على البحر مع إطلالات خلابة على الخليج العربي',
    features: ['مسبح خاص', 'شاطئ خاص', 'خدمة 5 نجوم', 'مطعم فاخر'],
    pricePerNight: 2500,
    rating: 4.9
  },
  {
    id: 'uae-dubai-beachfront',
    name: 'شاليه دبي الشاطئي',
    location: 'دبي، الإمارات',
    country: 'uae',
    image: uae2,
    description: 'شاليه عصري على الواجهة البحرية مع مسبح لا متناهي',
    features: ['مسبح لا متناهي', 'إطلالة بحرية', 'تصميم معاصر', 'قريب من المول'],
    pricePerNight: 3200,
    rating: 4.8
  },
  {
    id: 'uae-abu-dhabi-beach',
    name: 'شاليه أبوظبي الساحلي',
    location: 'أبوظبي، الإمارات',
    country: 'uae',
    image: uae3,
    description: 'شاليه فاخر مع شاطئ خاص وخدمات راقية',
    features: ['شاطئ خاص', 'أثاث فاخر', 'خدمة الغرف', 'منطقة شواء'],
    pricePerNight: 2800,
    rating: 4.7
  },
  {
    id: 'uae-al-wathba',
    name: 'شاليه الوثبة الصحراوي',
    location: 'الوثبة، أبوظبي',
    country: 'uae',
    image: uae4,
    description: 'تجربة صحراوية فاخرة مع وسائل راحة حديثة',
    features: ['إطلالة صحراوية', 'مسبح ساخن', 'تجربة تخييم فاخر', 'مراقبة النجوم'],
    pricePerNight: 1900,
    rating: 4.6
  },
  {
    id: 'uae-fujairah',
    name: 'فيلا الفجيرة الجبلية',
    location: 'الفجيرة، الإمارات',
    country: 'uae',
    image: uae5,
    description: 'فيلا راقية بين الجبال والبحر',
    features: ['إطلالة جبلية وبحرية', 'مسبح خاص', 'حديقة استوائية', 'هدوء تام'],
    pricePerNight: 2200,
    rating: 4.8
  },
  {
    id: 'uae-sharjah',
    name: 'مجمع شاليهات الشارقة',
    location: 'الشارقة، الإمارات',
    country: 'uae',
    image: uae6,
    description: 'مجمع عائلي فاخر مع مرافق متعددة',
    features: ['مناسب للعائلات', 'مسابح متعددة', 'حدائق واسعة', 'ملاعب أطفال'],
    pricePerNight: 1700,
    rating: 4.5
  },

  // Kuwait Chalets
  {
    id: 'kuwait-pearl-khiran',
    name: 'شاليهات لؤلؤة الخيران',
    location: 'الخيران، الكويت',
    country: 'kuwait',
    image: kuwait1,
    description: 'شاليهات فاخرة على البحر مع مرافق حديثة',
    features: ['إطلالة بحرية', 'مرسى خاص', 'مسبح كبير', 'منطقة ترفيهية'],
    pricePerNight: 450,
    rating: 4.7
  },
  {
    id: 'kuwait-prestige-khiran',
    name: 'شاليهات برستيج الخيران',
    location: 'الخيران، الكويت',
    country: 'kuwait',
    image: kuwait2,
    description: 'تصميم عصري مع مرسى خاص وإطلالات خلابة',
    features: ['مرسى لليخوت', 'تصميم معاصر', 'منطقة طعام خارجية', 'أمان 24/7'],
    pricePerNight: 520,
    rating: 4.8
  },
  {
    id: 'kuwait-aquamarine',
    name: 'منتجع أكوامارين',
    location: 'الخيران، الكويت',
    country: 'kuwait',
    image: kuwait3,
    description: 'منتجع شاطئي متكامل مع خدمات ممتازة',
    features: ['شاطئ خاص', 'مطاعم متنوعة', 'أنشطة مائية', 'سبا ومركز لياقة'],
    pricePerNight: 580,
    rating: 4.9
  },
  {
    id: 'kuwait-seashell',
    name: 'منتجع سيشل الكويت',
    location: 'الخيران، الكويت',
    country: 'kuwait',
    image: kuwait4,
    description: 'فندق ومنتجع شاليهات على البحر',
    features: ['غرف وشاليهات', 'حمامات سباحة', 'مرافق رياضية', 'خدمة فاخرة'],
    pricePerNight: 480,
    rating: 4.6
  },
  {
    id: 'kuwait-al-mutlaa',
    name: 'شاليهات المطلاع الحديثة',
    location: 'المطلاع، الكويت',
    country: 'kuwait',
    image: kuwait5,
    description: 'تصميم عصري بواجهة بحرية ورصيف خاص',
    features: ['تصميم مينيماليست', 'نوافذ زجاجية كبيرة', 'رصيف خاص', 'حديقة مائية'],
    pricePerNight: 550,
    rating: 4.7
  },

  // Bahrain Chalets
  {
    id: 'bahrain-dragon',
    name: 'منتجع دراجون البحرين',
    location: 'جزر أمواج، البحرين',
    country: 'bahrain',
    image: bahrain1,
    description: 'منتجع فاخر على الجزيرة مع فيلات وشاليهات',
    features: ['مسبح لا متناهي', 'إطلالة على البحر', 'فيلات فاخرة', 'مطاعم راقية'],
    pricePerNight: 380,
    rating: 4.8
  },
  {
    id: 'bahrain-jumeirah',
    name: 'جميرا خليج البحرين',
    location: 'خليج البحرين',
    country: 'bahrain',
    image: bahrain2,
    description: 'فيلات فوق الماء مع تصميم عربي معاصر',
    features: ['فيلات مائية', 'سبا عالمي', 'شاطئ خاص', 'خدمة 5 نجوم'],
    pricePerNight: 750,
    rating: 4.9
  },
  {
    id: 'bahrain-hawar',
    name: 'منتجع هوار باي مانتس',
    location: 'جزيرة هوار، البحرين',
    country: 'bahrain',
    image: bahrain3,
    description: 'منتجع صديق للبيئة في محمية طبيعية',
    features: ['تصميم بيئي', 'محمية حياة برية', 'شاطئ نقي', 'مغامرات طبيعية'],
    pricePerNight: 420,
    rating: 4.7
  },
  {
    id: 'bahrain-durrat',
    name: 'منتجع الدرة البحرين',
    location: 'الدرة، البحرين',
    country: 'bahrain',
    image: bahrain4,
    description: 'شاليهات فاخرة على الخليج العربي',
    features: ['مسبح خاص', 'حديقة خاصة', 'إطلالة بحرية', 'تصميم حديث'],
    pricePerNight: 350,
    rating: 4.6
  },
  {
    id: 'bahrain-reef',
    name: 'شاليهات جزيرة الريف',
    location: 'جزيرة الريف، البحرين',
    country: 'bahrain',
    image: bahrain5,
    description: 'شاليهات عصرية على الجزيرة مع سطح علوي',
    features: ['سطح علوي', 'إطلالة بحرية 360', 'تصميم معاصر', 'قريب من المرافق'],
    pricePerNight: 400,
    rating: 4.7
  },

  // Oman Chalets
  {
    id: 'oman-muscat-hills',
    name: 'منتجع مسقط هيلز',
    location: 'مسقط، عمان',
    country: 'oman',
    image: oman1,
    description: 'منتجع شاطئي مع خلفية جبلية خلابة',
    features: ['شاطئ خاص', 'أكواخ شاطئية', 'إطلالة جبلية', 'مطاعم على البحر'],
    pricePerNight: 320,
    rating: 4.7
  },
  {
    id: 'oman-alila-hinu',
    name: 'منتجع أليلا هينو باي',
    location: 'صلالة، عمان',
    country: 'oman',
    image: oman2,
    description: 'منتجع ساحلي فاخر على جرف صخري',
    features: ['مسبح لا متناهي', 'إطلالة درامية', 'سبا فاخر', 'شاطئ خاص'],
    pricePerNight: 680,
    rating: 4.9
  },
  {
    id: 'oman-golden-palm',
    name: 'واحة النخيل الذهبية',
    location: 'الشرقية، عمان',
    country: 'oman',
    image: oman3,
    description: 'منتجع صحراوي بين النخيل والجبال',
    features: ['واحة صحراوية', 'تصميم تقليدي', 'فناء خاص', 'هدوء وعزلة'],
    pricePerNight: 280,
    rating: 4.5
  },
  {
    id: 'oman-musandam',
    name: 'شاليه مسندم الفريد',
    location: 'مسندم، عمان',
    country: 'oman',
    image: oman4,
    description: 'شاليه فاخر في منطقة المضايق البحرية',
    features: ['إطلالة على المضيق', 'ديك خارجي فاخر', 'مياه كريستالية', 'رحلات قوارب'],
    pricePerNight: 420,
    rating: 4.8
  },
];

export const getChaletsByCountry = (country: string) => {
  return CHALETS.filter(chalet => chalet.country === country);
};

export const getChaletById = (id: string) => {
  return CHALETS.find(chalet => chalet.id === id);
};

export const COUNTRIES = {
  uae: { name: 'الإمارات العربية المتحدة', color: 'hsl(var(--uae-primary))' },
  kuwait: { name: 'الكويت', color: 'hsl(var(--kuwait-primary))' },
  bahrain: { name: 'البحرين', color: 'hsl(var(--bahrain-primary))' },
  oman: { name: 'سلطنة عمان', color: 'hsl(var(--oman-primary))' },
};
