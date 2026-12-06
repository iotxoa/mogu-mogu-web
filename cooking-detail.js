function dish(ingredients, steps, bases = []) {
  return { ingredients, steps, bases };
}

function rice(grams) {
  return 'Pesa ' + grams + ' g de arroz en seco y enjuágalo en un colador hasta que el agua salga menos turbia. Cuécelo con el agua y el tiempo del envase. Al terminar, pruébalo: debe estar tierno, sin un centro duro.';
}

function pancakes(day, fruit) {
  return dish(
    ['4 tortitas pequeñas preparadas el domingo · ración del ' + day, '125 g de yogur natural', fruit],
    [
      day === 'lunes'
        ? 'Cuando estén hechas las tortitas del domingo, separa cuatro para el desayuno del lunes. Enfríalas y guarda la ración en la nevera.'
        : 'La víspera, pasa las cuatro tortitas del ' + day + ' del congelador a la nevera. Déjalas en el recipiente hasta la mañana siguiente.',
      'Pon el yogur en un bote con tapa y lleva la fruta aparte. Así las tortitas no se empapan.',
      'Para desayunar, moja las tortitas en el yogur o ponlo encima en el último momento. Si las llevas, mantén el yogur y las tortitas en frío.'
    ],
    ['F']
  );
}

function overnightJar(day) {
  return dish(
    ['50 g de copos de avena', '150 g de yogur natural', '50 ml de leche o bebida de soja', '1 ración de compota de manzana · ración del ' + day],
    [
      'La víspera, mezcla la avena, el yogur y la leche en un tarro con tapa. Pasa el táper de compota del congelador a la nevera.',
      'Remueve hasta que no queden copos secos en el fondo. Cierra el tarro y déjalo en la nevera toda la noche.',
      'Por la mañana, añade la compota ya descongelada y remueve. La avena estará blanda y cremosa. Si la quieres más suelta, añade un chorrito de leche.'
    ],
    ['E']
  );
}

function curry(day, grams) {
  return dish(
    ['2 raciones de curry de lentejas · táper del ' + day, grams + ' g de arroz redondo seco'],
    [
      'Pasa el curry del ' + day + ' a la nevera la víspera. Si es grueso, comprueba por la mañana que no quede un bloque de hielo en el centro.',
      rice(grams),
      'Para servir caliente, pon el curry descongelado en un cazo a fuego medio-bajo. Añade 1–2 cucharadas de agua si está muy espeso. Remueve desde el fondo hasta que esté bien caliente en todo el cazo.',
      'Reparte el arroz y el curry en dos raciones, uno al lado del otro. Para llevar, sigue la ficha de víspera: guarda los dos componentes fríos y calienta solo la ración que vayas a comer.'
    ],
    ['C']
  );
}

function cheeseToast(fruit = false) {
  return dish(
    ['80 g de pan', '75 g de queso fresco', ...(fruit ? ['1 pieza de fruta'] : [])],
    [
      'Corta el pan en dos rebanadas. Tuéstalas hasta que estén secas al tacto y ligeramente doradas.',
      'Escurre el queso, córtalo en lonchas y repártelo. Si te lo llevas, guarda el queso frío en un recipiente aparte y monta la tostada al comer.' +
        (fruit ? ' Lleva la fruta por separado.' : '')
    ]
  );
}

export const cookingDetails = [
  // Lunes
  [
    pancakes('lunes', '1 mandarina'),
    cheeseToast(),
    dish(
      ['180 g de arroz redondo seco', '250 g de tofu firme', '2 raciones de verduras guisadas (nimono) · táper del lunes',
        '1 cucharadita de aceite de oliva', '1–2 cucharaditas de salsa de soja opcional', 'Jengibre rallado al gusto'],
      [
        rice(180),
        'Mientras se hace el arroz, escurre el tofu, sécalo con papel de cocina y córtalo en dados de unos 2 cm. Calienta el aceite a fuego medio-alto en una sartén amplia y pon el tofu en una sola capa.',
        'Deja 2–3 minutos sin mover y gira los dados. Dora otra cara 2–3 minutos, hasta que tengan bordes dorados. Baja el fuego, añade soja y jengibre si los usas y remueve unos segundos.',
        'Si vais a comer ahora, calienta las verduras del lunes en un cazo tapado con un poco de agua hasta que salga vapor. Reparte el arroz, el tofu y el nimono en dos cuencos.',
        'Si lo haces la víspera, reparte los componentes en dos táperes poco profundos siguiendo el bloque de arriba. Si las verduras ya están frías de la tanda, puedes añadirlas frías cuando el arroz y el tofu se hayan enfriado.'
      ],
      ['D']
    ),
    dish(
      ['2 raciones de crema de calabaza · táper del lunes', '4 huevos', '120 g de pan', '1 cucharadita de aceite de oliva', 'Una pizca de sal'],
      [
        'Vierte la crema de calabaza en un cazo. Pon a fuego medio-bajo y remueve hasta que la crema esté bien caliente. Si está demasiado espesa, ajusta con una cucharada de agua cada vez.',
        'Bate los huevos con la sal. Calienta una sartén antiadherente pequeña a fuego medio-bajo y extiende una película fina de aceite.',
        'Vierte aproximadamente un tercio del huevo. Cuando la base esté cuajada y la superficie ya no corra al inclinar la sartén, enrolla la capa con una espátula. Desplaza el rollo a un lado.',
        'Añade otra capa fina, dejando que algo de huevo llegue bajo el rollo. Cuando cuaje, enrolla el rollo sobre la capa nueva. Repite con el resto y deja un poco más al fuego hasta que el centro esté firme y sin huevo líquido.',
        'Corta el rollo en rodajas y reparte la crema, el pan y el tamagoyaki. Si el rollo se rompe, termina de cuajar el huevo y sírvelo como tortilla.'
      ],
      ['B']
    )
  ],
  // Martes
  [
    dish(
      ['100 g de pan', '2 huevos', '1 mandarina', '1 cucharadita de aceite de oliva', 'Una pizca de sal'],
      [
        'Bate los huevos con la sal. Calienta una sartén pequeña con el aceite a fuego medio-bajo.',
        'Añade el huevo. Cuando los bordes cuajen, despega la tortilla con una espátula y pliégala por la mitad. Cocina unos minutos más, hasta que esté firme por dentro y no salga huevo líquido al cortarla.',
        'Enfría la tortilla rápidamente en un plato limpio y guárdala en la nevera. Cuando esté fría, monta el bocadillo y refrigéralo envuelto. La mandarina va aparte.'
      ]
    ),
    dish(
      ['200 g de yogur natural', '1 plátano', '30 g de avena'],
      [
        'Pon el yogur en un bol o tarro frío. Pesa la avena y pela y corta el plátano en rodajas justo cuando vayas a comer.',
        'Mezcla la avena con el yogur y pon el plátano encima. Si te lo llevas, guarda la avena seca y el plátano entero por separado hasta el desayuno.'
      ]
    ),
    dish(
      ['180 g de arroz redondo seco', '4 huevos', '200 g de espinacas congeladas', '2 cucharaditas de aceite de oliva', 'Salsa de soja opcional'],
      [
        rice(180),
        'Mientras se cuece, cocina las espinacas según el envase. Escúrrelas bien y déjalas unos minutos en una sartén a fuego medio si aún sueltan agua.',
        'Bate los huevos. Calienta el aceite en una sartén a fuego medio-bajo. Añade el huevo y pásalo desde los bordes al centro con una espátula hasta que cuaje del todo.',
        'Reparte el arroz, el huevo y las espinacas en dos porciones. Añade un chorrito de soja si quieres. Si va en táper, enfría y refrigera como indica el bloque de víspera.'
      ]
    ),
    dish(
      ['800 ml de caldo vegetal · táper del martes', '125 g de fideos para sopa secos', '200 g de tofu firme', '150 g de zanahoria'],
      [
        'Pasa el caldo del martes a la nevera la noche anterior. Corta la zanahoria en medias lunas finas y el tofu escurrido en dados de 1–2 cm.',
        'Lleva el caldo a ebullición en un cazo. Añade la zanahoria y cocina 5–7 minutos a fuego medio, hasta que empiece a ceder al pincharla.',
        'Echa los fideos y cuécelos el tiempo del paquete. Incorpora el tofu en los últimos dos minutos y espera a que vuelva a salir vapor de toda la sopa.',
        'Prueba un fideo: debe estar tierno y sin un centro duro. Si la sopa ha quedado demasiado espesa, añade un poco de agua caliente. Reparte en dos cuencos.'
      ],
      ['A']
    )
  ],
  // Miércoles
  [
    overnightJar('miércoles'),
    dish(
      ['80 g de pan', '2 huevos', '1 pieza de fruta', '1 cucharadita de aceite de oliva', 'Una pizca de sal'],
      [
        'Tuesta el pan. Bate los huevos con una pizca de sal y calienta el aceite a fuego medio-bajo.',
        'Añade los huevos y remueve despacio con una espátula. Apaga el fuego cuando todo esté cuajado y no quede huevo líquido en la sartén.',
        'Reparte el revuelto sobre el pan y sirve la fruta aparte. Si te lo llevas, enfría el huevo y guárdalo refrigerado por separado.'
      ]
    ),
    curry('miércoles', 160),
    dish(
      ['180 g de arroz redondo seco', '4 huevos', '2 raciones de verduras guisadas (nimono) · táper del miércoles', '1 cucharadita de aceite de oliva', '1 hoja de nori opcional', 'Sal'],
      [
        'Pasa las verduras guisadas del miércoles a la nevera la víspera. Para los onigiri, cuece el arroz redondo por absorción en una olla con tapa, siguiendo la proporción de agua del envase. Cuando esté tierno y no quede agua suelta, apaga el fuego y déjalo tapado 5 minutos.',
        'Deja que el arroz pierda justo el calor suficiente para poder tocarlo. Humedece las manos con agua limpia, pon una pizca de sal en las palmas y divide el arroz en 4–6 porciones.',
        'Aprieta con suavidad para unir los granos. Con una mano sujeta y con la otra da forma a tres lados. Si se pega en las manos, vuelve a humedecerlas. Si un triángulo no aguanta, dale forma redonda.',
        'Bate y cuaja los huevos en una sartén con aceite hasta que no quede líquido. Calienta las verduras guisadas en un cazo hasta que salga vapor. Sirve con los onigiri y pon el nori en el último momento.'
      ],
      ['D']
    )
  ],
  // Jueves
  [
    dish(
      ['100 g de pan', '100 g de queso fresco', '1 pieza de fruta'],
      [
        'Abre el pan. Escurre el queso y sécalo por encima con papel de cocina para que no humedezca tanto la miga.',
        'Reparte el queso en lonchas gruesas y envuelve el bocadillo. Guárdalo en la nevera. Deja la fruta apartada y saca el bocadillo al salir.'
      ]
    ),
    dish(
      ['50 g de copos de avena', '250 ml de leche o bebida de soja', '1 plátano', 'Canela al gusto'],
      [
        'Pon la avena y la leche fría en un cazo. Calienta a fuego medio y remueve desde el fondo para que no se pegue.',
        'Cuando aparezcan las primeras burbujas, baja el fuego. Cocina unos 5 minutos removiendo a menudo. Está listo cuando los copos estén tiernos y la mezcla cubra la cuchara.',
        'Añade el plátano en rodajas y la canela. Si se ha espesado más de lo que quieres, aligera con un chorrito de leche. Si lo preparas para llevar, enfríalo rápido y refrigéralo.'
      ]
    ),
    dish(
      ['125 g de fideos secos', '200 g de tofu firme', '200 g de calabacín', '150 g de zanahoria',
        '1 cucharada de aceite de oliva', '1–2 cucharaditas de soja opcional', 'Jengibre rallado al gusto'],
      [
        'Hierve agua y cuece los fideos según su paquete. En cuanto estén tiernos pero aún firmes, escúrrelos.',
        'Mientras hierve el agua, corta la zanahoria en bastoncitos finos, el calabacín en medias lunas y el tofu seco en dados de unos 2 cm.',
        'Calienta el aceite a fuego medio-alto en una sartén grande. Saltea la zanahoria 3–4 minutos. Añade el calabacín y cocina 3–4 minutos más, hasta que la zanahoria se pueda morder con facilidad.',
        'Añade el tofu y déjalo dorar ligeramente por una cara. Incorpora los fideos, la soja y el jengibre si los usas. Mezcla 1–2 minutos hasta que los fideos estén bien calientes.',
        'Si se pega, añade una cucharada de agua. Para llevar, reparte de inmediato en dos recipientes poco profundos, enfría y refrigera.'
      ]
    ),
    dish(
      ['2 raciones de verduras guisadas (nimono) · táper del jueves', '300 ml de caldo vegetal · táper del jueves', '4 huevos', '120 g de pan'],
      [
        'Pasa las verduras guisadas y el caldo del jueves a la nevera la víspera. Pon el caldo y las verduras en un cazo y calienta tapado a fuego medio-bajo. Remueve con cuidado para que la patata no se rompa.',
        'En otra olla, pon agua a hervir. Baja los huevos con una cuchara, reduce a un hervor suave y cuenta 10–11 minutos desde que vuelva a burbujear.',
        'Pasa los huevos a agua fría para poder pelarlos. Córtalos y comprueba que la clara y la yema estén firmes.',
        'Reparte las verduras y el caldo cuando estén bien calientes. Añade dos huevos por persona y sirve el pan aparte.'
      ],
      ['A', 'D']
    )
  ],
  // Viernes
  [
    pancakes('viernes', '1 pieza de fruta'),
    cheeseToast(true),
    dish(
      ['180 g de arroz redondo seco', '200 g de tofu firme', '1 berenjena grande', '1 cucharada de aceite de oliva',
        'Salsa de soja opcional', 'Jengibre rallado al gusto'],
      [
        rice(180),
        'Quita el tallo de la berenjena y córtala en dados de unos 2 cm. Escurre el tofu, sécalo y córtalo en dados parecidos.',
        'Calienta el aceite en una sartén a fuego medio-alto. Dora ligeramente el tofu por dos lados y sácalo a un plato.',
        'Pon la berenjena en la misma sartén, añade 3–4 cucharadas de agua y tapa. Cocina a fuego medio 10–15 minutos, removiendo a mitad. Si se seca antes de ablandarse, añade otra cucharada de agua.',
        'Cuando puedas aplastar un dado de berenjena con la espátula, devuelve el tofu y añade soja o jengibre al gusto. Cocina 2 minutos y reparte sobre el arroz.'
      ]
    ),
    dish(
      ['120 g de arroz redondo seco', '300 ml de caldo vegetal · táper del viernes', '500 ml de agua', '2 huevos', '150 g de zanahoria', '100 g de espinacas congeladas'],
      [
        'Pasa el caldo del viernes a la nevera la víspera. Enjuaga el arroz en un colador y corta la zanahoria en dados de medio centímetro.',
        'Pon el arroz, el caldo y el agua en un cazo. Cuando hierva, baja a fuego suave. Cuece 15 minutos, removiendo de vez en cuando para que no se agarre.',
        'Añade la zanahoria y cuece unos 8–12 minutos más. Incorpora las espinacas siguiendo el tiempo de cocción del envase. Si espesa antes de que el arroz esté tierno, añade un poco de agua caliente.',
        'Cuando el arroz esté blando y la mezcla parezca un porridge suelto, bate los huevos y viértelos en hilo mientras remueves. Cocina a hervor suave hasta que el huevo esté completamente cuajado. Reparte en dos cuencos.'
      ],
      ['A']
    )
  ],
  // Sábado
  [
    pancakes('sábado', '1 pieza de fruta'),
    dish(
      ['Opción tostada · 80 g de pan y 75 g de queso fresco', 'Opción yogur · 150 g de yogur natural'],
      [
        'Si eliges tostadas, tuesta dos rebanadas hasta que estén doradas. Escurre el queso y repártelo encima.',
        'Si eliges yogur, pesa 150 g y sírvelos en un bol. Si te lo llevas, ponlo en un bote con tapa y mantenlo refrigerado.'
      ]
    ),
    dish(
      ['180 g de arroz redondo seco', '150 g de tofu firme', '2 huevos', '150 g de zanahoria', '150 g de calabacín', '1 cucharada de aceite de oliva'],
      [
        rice(180),
        'Corta la zanahoria y el calabacín en dados de medio centímetro. Seca y corta el tofu en dados de 1–2 cm. Bate los huevos en un bol.',
        'Calienta la mitad del aceite en una sartén grande a fuego medio-alto. Saltea la zanahoria 3–4 minutos. Añade el calabacín y el tofu y saltea otros 3–4 minutos, hasta que la verdura esté tierna pero no deshecha.',
        'Aparta las verduras hacia un lado. Pon el aceite restante en el hueco, vierte el huevo y remueve en el hueco hasta que esté cuajado por completo.',
        'Añade el arroz recién cocido y mézclalo con el huevo, las verduras y el tofu 1–2 minutos. Si vas a comerlo mañana, enfría el chahan ya terminado en dos táperes y aplica la pauta del arroz.'
      ]
    ),
    dish(
      ['350 g de calabacín', '150 g de harina de trigo', '2 huevos', '100–150 ml de agua', '2 cucharaditas de aceite de oliva', 'Una pizca de sal'],
      [
        'Ralla el calabacín con el lado grueso de un rallador. Ponlo en un colador y apriétalo con las manos limpias para sacar el exceso de agua.',
        'Bate los huevos con 100 ml de agua y sal. Añade la harina y mezcla hasta que no haya zonas secas. Incorpora el calabacín. Si la masa no se deja repartir con la cuchara, añade el resto del agua poco a poco.',
        'Calienta una cucharadita de aceite a fuego medio en una sartén. Vierte la mitad de la masa y extiéndela en un disco de aproximadamente 1 cm de grosor.',
        'Cocina 5–7 minutos por el primer lado. Cuando los bordes estén firmes y una espátula ancha pueda levantar la base entera, dale la vuelta y cocina 4–6 minutos más.',
        'Abre el centro de la primera tortita para comprobar que la masa está cuajada, sin harina pastosa ni huevo líquido. Si le falta, tapa y cocina un poco más a fuego bajo. Repite con la otra mitad.'
      ]
    )
  ],
  // Domingo
  [
    overnightJar('domingo'),
    dish(
      ['Opción tostada · pan y queso fresco que queden', 'Opción bol · yogur, avena y fruta que queden'],
      [
        'Revisa primero el pan, el queso y el yogur que queden. Elige una de las dos combinaciones.',
        'Para la tostada, dora el pan y reparte el queso escurrido encima. Para el bol, mezcla unas cucharadas de avena con el yogur y añade fruta lavada y cortada justo antes de comer.'
      ]
    ),
    curry('domingo', 180),
    dish(
      ['600 ml de caldo vegetal · táper del domingo', '200 g de tofu firme', '300 g de patatas',
        '150 g de zanahoria', '150 g de espinacas congeladas', '120 g de pan'],
      [
        'Pasa el caldo del domingo a la nevera la víspera. Pela las patatas y córtalas en dados de unos 2 cm. Corta la zanahoria en medias lunas y el tofu escurrido en dados.',
        'Pon el caldo en una olla y, cuando hierva, añade patatas y zanahoria. Cuece a fuego medio unos 12–16 minutos, hasta que el cuchillo entre en una patata sin resistencia.',
        'Añade las espinacas y cocínalas según su envase. Echa el tofu en los últimos dos minutos. Espera a que toda la sopa esté bien caliente.',
        'Si está demasiado concentrada, añade un poco de agua caliente y prueba. Reparte en dos cuencos y sirve con el pan.'
      ],
      ['A']
    )
  ]
];

export const batchDetails = {
  A: dish(
    ['2,5 l de agua', '300 g de zanahoria', '200 g de calabacín', 'Jengibre opcional y una pizca de sal'],
    [
      'Lava las verduras y córtalas en trozos gruesos, de unos 3 cm. Ponlas en una olla grande con el agua, la sal y el jengibre si lo usas.',
      'Lleva a ebullición y reduce a un hervor suave. Cuece 35–40 minutos. El caldo debe tomar color y las verduras deben estar tan blandas que se aplasten con un tenedor.',
      'Cuela el caldo sobre un recipiente resistente al calor. Guarda el líquido como caldo. Quita el jengibre del colador y pasa la zanahoria y el calabacín cocidos a un bol. Usarás todo lo que hay en ese bol para la crema de calabaza.',
      'Mide el líquido y completa con agua caliente si tienes menos de 2 l. Reparte en cuatro táperes. Etiquétalos «Caldo · martes» (800 ml), «Caldo · jueves» (300 ml), «Caldo · viernes» (300 ml) y «Caldo · domingo» (600 ml). Enfría rápido en porciones y congela los cuatro táperes.'
    ]
  ),
  B: dish(
    ['1 kg de pulpa de calabaza, pesada sin piel ni semillas', '200 g de patata', 'Toda la zanahoria y el calabacín cocidos que quedaron en el colador al hacer el caldo vegetal', '1 cucharada de aceite de oliva', 'Agua y sal'],
    [
      'Si la calabaza no viene limpia, quítale piel y semillas antes de pesarla. Pela la patata y corta ambas en dados de 2–3 cm.',
      'Pon los dados en un cazo, añade agua casi hasta cubrirlos y una pizca de sal. Cuando hierva, baja a fuego medio y cuece tapado 15–20 minutos. Pincha el dado más grande: el cuchillo debe entrar sin esfuerzo.',
      'Reserva un vaso del agua de cocción antes de escurrir. Añade la zanahoria y el calabacín cocidos que apartaste al colar el caldo, el aceite y un poco del agua reservada. Tritura en el cazo, con la batidora sumergida para evitar salpicaduras.',
      'Si está demasiado espesa, añade agua reservada poco a poco hasta que caiga de la cuchara sin quedarse pegada. Divide en dos recipientes para dos personas cada uno. Etiqueta un táper «Crema de calabaza · lunes» y el otro «Crema de calabaza · reserva». Enfríalos, guarda el del lunes en la nevera y congela el de reserva.'
    ]
  ),
  C: dish(
    ['300 g de lentejas rojas peladas secas', '600 g de patatas', '400 g de zanahorias',
      '1 cucharada de aceite de oliva', '1 cucharadita rasa de cúrcuma opcional', '½ cucharadita de comino opcional', 'Jengibre, agua y sal'],
    [
      'Aclara las lentejas en un colador. Pela las patatas y las zanahorias y córtalas en dados de 1–1,5 cm para que se cuezan a la vez.',
      'Pon las lentejas en una olla grande con aproximadamente 1 l de agua. Cuando hiervan, baja a fuego suave y remueve a ratos. Cuando estén muy blandas y empiecen a deshacerse, retira momentáneamente del fuego y tritura.',
      'Añade patata, zanahoria, aceite y las especias que quieras usar. Vuelve a fuego medio-bajo y cuece con la tapa entreabierta, removiendo el fondo a menudo. Añade agua caliente poco a poco si ya no puedes remover con facilidad.',
      'Prueba tras unos 15–20 minutos: tanto la patata como la zanahoria deben ceder al pincharlas. Ajusta la sal. Reparte en dos recipientes de dos raciones. Etiqueta uno «Curry · miércoles» y el otro «Curry · domingo». Enfría en porciones poco profundas y congela.'
    ]
  ),
  D: dish(
    ['500 g de zanahoria', '500 g de patata', '600 g de calabacín', '300 ml de agua', '1 cucharada de salsa de soja opcional'],
    [
      'Lava las verduras. Pela las patatas y corta las tres verduras en trozos de tamaño parecido, de unos 2 cm. Deja el calabacín separado.',
      'Pon patata, zanahoria y los 300 ml de agua en una olla. Lleva a ebullición suave, tapa y cocina unos 10 minutos.',
      'Añade el calabacín y la soja opcional. Tapa y cuece unos 8–12 minutos más. Da una vuelta suave. Si desaparece el líquido, añade un chorrito de agua.',
      'Apaga cuando la patata se pueda pinchar sin resistencia y el calabacín conserve la forma. Divide en tres recipientes de dos raciones con algo de jugo en cada uno. Etiqueta los táperes «Verduras guisadas · lunes», «Verduras guisadas · miércoles» y «Verduras guisadas · jueves». Enfríalos, guarda el del lunes en la nevera y congela los otros dos.'
    ]
  ),
  E: dish(
    ['4 manzanas', '100 ml de agua', 'Canela al gusto'],
    [
      'Pela las manzanas, quita el corazón y córtalas en dados de 1–2 cm. Ponlas en un cazo con el agua y la canela.',
      'Tapa y cuece a fuego medio-bajo unos 15–20 minutos. Destapa para remover a mitad. Si se seca antes de ablandarse, añade una cucharada de agua.',
      'Cuando los trozos se aplasten sin esfuerzo con un tenedor, apaga y aplasta hasta la textura que prefieras. Enfría la compota y reparte una ración en «Compota · miércoles», otra en «Compota · domingo» y dos en «Compota · meriendas». Congela las que no vayas a tomar enseguida.'
    ]
  ),
  F: dish(
    ['150 g de avena', '3 plátanos', '3 huevos', 'Canela al gusto', 'Aceite de oliva para la sartén'],
    [
      'Tritura la avena con los plátanos pelados, los huevos y la canela. La masa tiene que caer despacio de una cuchara. Si se separa, remueve antes de formar cada tanda.',
      'Pinta una sartén antiadherente con aceite y ponla a fuego medio-bajo. Usa una cucharada colmada para cada tortita y deja espacio entre ellas para poder girarlas.',
      'Cocina unos 2–3 minutos por la primera cara, hasta que el borde se vea firme y puedas meter una espátula debajo sin romperlas. Gira y cocina otros 1–2 minutos. Si se tuestan antes de cuajar, baja el fuego.',
      'Abre la primera y comprueba que el centro esté cuajado, sin masa líquida. Haz 12 en total y deja que se enfríen en una sola capa. Reparte cuatro en cada táper. Etiqueta los táperes «Tortitas · lunes», «Tortitas · viernes» y «Tortitas · sábado». Guarda el del lunes en la nevera y congela los otros dos.'
    ]
  )
};
