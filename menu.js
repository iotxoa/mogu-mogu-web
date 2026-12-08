export const days = ['Lunes 7', 'Martes 8', 'Miércoles 9', 'Jueves 10', 'Viernes 11', 'Sábado 12', 'Domingo 13'];

export const mealLabel = (label, day, slot) => day === 1 && slot === 2 ? 'Comida de Irati · 1 ración' : label;

export const meals = [
  ['Tortitas de avena', 'Tostadas de queso fresco', 'Donburi de tofu y verduras', 'Crema de calabaza y tamagoyaki'],
  ['Bocadillo de tortilla', 'Avena con yogur y compota', 'Donburi de tofu y verduras', 'Crema de calabaza y tamagoyaki'],
  ['Tarro de avena y compota', 'Avena con yogur y compota', 'Curry japonés suave', 'Arroz con huevo y espinacas'],
  ['Bocadillo de queso fresco', 'Tortitas de avena', 'Fideos estilo yakisoba', 'Sopa de fideos y tofu'],
  ['Tortitas de avena', 'Tortitas de avena', 'Donburi de berenjena', 'Okayu de arroz y huevo'],
  ['Tortitas de avena', 'Tostadas o yogur', 'Onigiri con tortilla y verduras', 'Chahan de tofu y huevo'],
  ['Tarro de yogur y compota', 'Desayuno libre de despensa', 'Curry japonés con arroz', 'Sopa de verduras y tofu']
];

export const shop=[['Verduras',[['Patatas','2 kg',3],['Zanahorias','2 kg',2.5],['Calabaza','1 kg sin piel ni semillas',2],['Calabacines','1,5 kg',3],['Berenjena','1 grande',1],['Espinacas congeladas','450 g',1.6]]],['Fruta',[['Plátanos','1,5 kg',2.5],['Manzanas','2 kg',3.2],['Mandarinas','1,5 kg',2.5]]],['Proteínas',[['Tofu firme','1,2 kg',9.5],['Huevos','30',7.5],['Lentejas rojas peladas','500 g',2.5]]],['Lácteos',[['Queso fresco','500 g',3],['Yogur natural','1,5 kg',3.3],['Leche o bebida de soja enriquecida','3 L',3]]],['Cereales',[['Arroz redondo','1,5 kg',3],['Harina','1 kg',1]]],['Condimentos',[['Salsa de soja','1 botella',2.5],['Jengibre','100 g',.8],['Nori opcional','1 paquete',2.5],['Cúrcuma','1 bote',1],['Comino','1 bote',1],['Azúcar opcional','1 paquete',1.2]]]];
export const bases = [
  ['A', 'Caldo vegetal', '40–45 min', '300 ml de reserva, 800 ml para el jueves, 300 ml para el viernes y 600 ml para el domingo.'],
  ['B', 'Crema de calabaza', '25–30 min', 'Dos raciones para el lunes y dos para el martes.'],
  ['C', 'Curry suave', '40–45 min', 'Dos raciones para el miércoles y dos para el domingo.'],
  ['D', 'Verduras guisadas (nimono)', '25–30 min', 'Verduras para el donburi del lunes y el martes, y para los onigiri del sábado.'],
  ['E', 'Compota', '20–25 min', 'Una ración para el martes, dos para el miércoles y una para el domingo. Si ya tienes la compota hecha, usa las dos raciones de merienda para los desayunos adicionales.'],
  ['F', 'Tortitas para llevar', '25–30 min', 'Cuatro tortitas para el lunes, cuatro para el jueves, ocho para el viernes y cuatro para el sábado.']
];
export const tasks=[['00–15','Cortar verduras del caldo y ponerlo a cocer','Pelar patatas y zanahorias del curry'],['15–35','Preparar verduras de la crema','Cocer lentejas y cortar verduras del nimono'],['35–55','Colar caldo y cocinar crema','Terminar curry y cocinar nimono'],['55–75','Triturar crema y cocinar compota','Terminar nimono y etiquetar recipientes'],['75–100','Preparar y cocinar tortitas','Repartir caldo, curry, verduras y crema'],['100–120','Repartir tortitas y compota','Congelar pan en porciones y organizar congelador'],['120–150','Organizar ingredientes frescos','Recoger cocina']];
export const thaw=[['Domingo noche','Deja en la nevera la crema de calabaza, las verduras guisadas y las tortitas del lunes.'],['Lunes noche','Si los congelaste, pasa a la nevera las verduras guisadas y la crema del martes. Prepara el bocadillo de tortilla y el tarro de avena con compota del martes.'],['Martes noche','Pasa a la nevera la compota y, si lo congelaste, el curry del miércoles. Prepara dos tarros de avena, uno para cada persona.'],['Miércoles noche','Pasa a la nevera el caldo congelado del jueves. Prepara el bocadillo de queso y las tortitas del jueves.'],['Jueves noche','Pasa a la nevera el caldo y las ocho tortitas del viernes.'],['Viernes noche','Pasa a la nevera las tortitas y las verduras guisadas congeladas del sábado.'],['Sábado noche','Pasa a la nevera el caldo, la compota y el curry del domingo si estaban congelados. Prepara el tarro de avena.']];
