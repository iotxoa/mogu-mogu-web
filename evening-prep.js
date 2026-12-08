// One entry per evening. Its index is the following day's menu index.
export const eveningPrep = [
  {
    evening: 'Domingo 6',
    breakfast: 'Una vez hechas las tortitas, guarda las cuatro tortitas del lunes en la nevera. Deja 125 g de yogur en un bote aparte y una mandarina lista para coger.',
    lunch: 'Después de hacer las bases, cuece 180 g de arroz en seco y dora 250 g de tofu con soja y jengibre. Reparte el arroz, el tofu y las verduras guisadas del lunes en dos táperes poco profundos. Enfría y refrigera enseguida.',
    nextLunch: 'Jurgi lleva un táper y la otra ración queda en casa o lista para llevar. Se puede comer frío si se ha mantenido refrigerado.',
    irati: 'Deja medidos 80 g de pan y 75 g de queso fresco. Si vas a salir, lleva el queso en frío, separado del pan.',
    rice: true
  },
  {
    evening: 'Lunes 7',
    breakfast: 'Cuaja del todo una tortilla de 2 huevos, enfríala y monta el bocadillo con 100 g de pan. Envuélvelo, déjalo en la nevera y deja una mandarina junto a la bolsa.',
    lunch: 'Aparta una ración de verduras guisadas para el donburi de Irati. Deja pesados 90 g de arroz seco y prepara 125 g de tofu.',
    nextLunch: 'Cuece el arroz y dora el tofu al preparar el donburi. Para la cena, separa dos raciones de crema de calabaza y haz la tortilla al momento.',
    irati: 'Mezcla 50 g de avena, 150 g de yogur y 50 ml de leche en un tarro. Guárdalo en la nevera y añade una ración de compota de manzana al comer. Si ya es martes, puedes mezclarlo todo al momento.',
    rice: false
  },
  {
    evening: 'Martes 8',
    breakfast: 'Pasa la compota del miércoles a la nevera. Mezcla en un tarro 50 g de avena, 150 g de yogur y 50 ml de leche. Guarda el tarro en frío y añade la compota por la mañana si sigue descongelándose.',
    lunch: 'Aparta dos raciones de curry. Si lo congelaste a tiempo, pásalo a la nevera. Si lleva más de 48 horas refrigerado, cocina curry nuevo. Deja pesados 160 g de arroz seco para mañana o cuécelos esta noche siguiendo la pauta del arroz.',
    nextLunch: 'Sirve el curry caliente con el arroz. Si la comida va en táper, guarda ambos en frío y recalienta una sola vez hasta que estén bien calientes.',
    irati: 'Prepara tu propio tarro con 50 g de avena, 150 g de yogur y 50 ml de leche. Déjalo en la nevera y añade una ración de compota al desayunar. Si solo tienes un táper de compota del miércoles, usa una ración de la de merienda para el segundo tarro.',
    rice: true
  },
  {
    evening: 'Miércoles 9',
    breakfast: 'Prepara el bocadillo con 100 g de pan y 100 g de queso fresco. Envuélvelo, refrigéralo y deja una pieza de fruta a mano.',
    lunch: 'Cocina los 125 g de fideos con 200 g de tofu, 200 g de calabacín y 150 g de zanahoria. Reparte el yakisoba en dos táperes, enfría rápido y guarda en la nevera.',
    nextLunch: 'Se puede llevar y comer frío. Si prefieres calentarlo, remueve para que esté bien caliente en el centro.',
    irati: 'Pasa cuatro tortitas del congelador a la nevera. Si ya habías hecho la tanda original y solo quedan las de viernes y sábado, haz una tanda extra de ocho para cubrir tus dos desayunos. La receta indica las cantidades.',
    rice: false
  },
  {
    evening: 'Jueves 10',
    breakfast: 'Pasa las tortitas del viernes del congelador a la nevera. Deja preparados un bote con 125 g de yogur y una pieza de fruta.',
    lunch: 'Cuece 180 g de arroz en seco, guisa la berenjena hasta que esté tierna y añade 200 g de tofu. Porciona en dos táperes poco profundos, enfría rápido y refrigera.',
    nextLunch: 'Lleva la ración fría para comerla fuera. Si hay microondas, puedes recalentarla una sola vez.',
    irati: 'Pasa tus cuatro tortitas del viernes a la nevera. Deja 125 g de yogur en un bote aparte y una pieza de fruta a mano.',
    rice: true
  },
  {
    evening: 'Viernes 11',
    breakfast: 'Pasa las tortitas del sábado del congelador a la nevera y deja listos 125 g de yogur y una pieza de fruta.',
    lunch: 'Si congelaste las verduras guisadas, pásalas a la nevera. Si se quedaron refrigeradas desde el batch, hazlas de nuevo. Deja pesados 180 g de arroz seco para los onigiri.',
    nextLunch: 'Cuece el arroz, forma los onigiri y cuaja los huevos. Sirve con las verduras guisadas. El chahan de la cena se hace con arroz recién cocido.',
    irati: 'Deja listos el pan y el queso fresco, o separa la ración de yogur.',
    rice: true
  },
  {
    evening: 'Sábado 12',
    breakfast: 'Pasa la compota del domingo a la nevera y prepara el tarro con 50 g de avena, 150 g de yogur y 50 ml de leche. Añade la compota cuando esté descongelada.',
    lunch: 'Si el curry del domingo está congelado, pásalo a la nevera. Si haces curry nuevo el domingo, cuécelo junto con el arroz por separado. Si mañana necesitáis tener la comida lista, cuece 180 g de arroz, enfríalo rápido en dos porciones y refrigéralo aparte.',
    nextLunch: 'Reparte el curry reservado para el domingo. Calienta solo la ración que vais a comer. Si estáis en casa, podéis cocer el arroz justo antes de comer.',
    irati: 'Elige qué aprovechar de la despensa. Deja a mano el pan o la avena y guarda el yogur o el queso en frío.',
    rice: true
  }
];

export const riceCare = 'Si lo cueces la víspera, enfría el arroz en porciones poco profundas y guárdalo en la nevera en la primera hora. Consúmelo en un máximo de 24 horas desde que lo cocinaste. Si no llegas al plazo, enfríalo y congélalo dentro de esa primera hora. Si lo congelas, descongélalo en la nevera y recaliéntalo hasta que esté bien caliente antes de comerlo. Recalienta el arroz como máximo una vez.';
export const carryCare = 'Por la mañana, saca los táperes de la nevera al salir y llévalos en bolsa isotérmica con dos acumuladores fríos. Mételos en la nevera al llegar. Si no hay nevera, mantenlos fríos en la bolsa con los acumuladores hasta comer. Los platos indicados para comer fríos deben haber mantenido la cadena de frío.';
export const riceSource = 'https://www.gov.uk/government/publications/home-food-fact-checker/home-food-fact-checker#rice';
export const carrySource = 'https://www.foodsafety.gov/keep-food-safe/food-safety-by-events-and-seasons';

export function prepForRecipe(day, slot) {
  const plan = eveningPrep[day];
  if (!plan || ![0, 1, 2].includes(slot)) return undefined;
  return {
    evening: plan.evening,
    task: [plan.breakfast, plan.irati, plan.lunch][slot],
    next: slot === 2 ? plan.nextLunch : slot === 0
      ? 'Saca el desayuno de la nevera justo al salir y llévalo en la bolsa isotérmica con los acumuladores fríos.'
      : '',
    rice: slot === 2 && plan.rice
  };
}

export function currentEvening() {
  const date = new Intl.DateTimeFormat('en-CA', {
    year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Europe/Madrid'
  }).formatToParts(new Date());
  const parts = Object.fromEntries(date.map(({ type, value }) => [type, value]));
  const index = Number(parts.day) - 6;
  return parts.year === '2026' && parts.month === '12' && index >= 0 && index < eveningPrep.length ? index : 0;
}
