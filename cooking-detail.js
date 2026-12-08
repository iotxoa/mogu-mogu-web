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
      'Si te faltan cuatro tortitas, tritura 50 g de avena con un plátano y un huevo. Haz cuatro montoncitos en una sartén ligeramente aceitada a fuego medio-bajo. Cocina 2–3 minutos por la primera cara y 1–2 por la otra, hasta que el centro esté cuajado. Para ocho, dobla las cantidades.',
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
      'Por la mañana, añade la compota ya descongelada y remueve. La avena estará blanda y cremosa. Si lo preparas el mismo día, puedes mezclarlo todo y comerlo al momento: los copos quedarán más firmes.'
    ],
    ['E']
  );
}

function curry(day, grams) {
  return dish(
    ['2 raciones de curry de lentejas · táper del ' + day, grams + ' g de arroz redondo seco'],
    [
      'Si el curry del ' + day + ' está congelado, pásalo a la nevera la víspera. Si el del batch cooking se quedó en la nevera más de 48 horas, cocina curry nuevo. Si haces cuatro raciones el miércoles, congela las dos del domingo tras enfriarlas rápidamente.',
      rice(grams),
      'Para servir caliente, pon el curry en un cazo a fuego medio-bajo. Añade 1–2 cucharadas de agua si está muy espeso. Remueve desde el fondo hasta que esté bien caliente en todo el cazo.',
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
    overnightJar('martes'),
    dish(
      ['1 ración de verduras guisadas', '90 g de arroz redondo seco', '125 g de tofu firme', 'Aceite y salsa de soja opcional'],
      [
        'Si tienes solo la base de verduras, usa una ración que se haya enfriado y refrigerado pronto y lleve menos de 48 horas en la nevera. Si ya pasó ese plazo, cocina verduras nuevas.',
        rice(90),
        'Escurre y seca el tofu. Córtalo en dados y dóralo en una sartén con un poco de aceite, 2–3 minutos por cada lado. Añade un chorrito de soja si quieres.',
        'Calienta las verduras en un cazo hasta que estén bien calientes. Pon el arroz en un cuenco y añade el tofu y las verduras.',
        'Si lo que guardaste fue el donburi entero con arroz, úsalo solo si enfriaste el arroz en la primera hora y aún no han pasado 24 horas desde que lo cocinaste, o si lo congelaste en esa primera hora y lo has descongelado en la nevera. Recalienta una sola vez, hasta que esté bien caliente.'
      ],
      ['D']
    ),
    dish(
      ['2 raciones de crema de calabaza · táper del martes', '4 huevos', '120 g de pan', '1 cucharadita de aceite de oliva', 'Una pizca de sal'],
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
  // Miércoles
  [
    overnightJar('miércoles'),
    overnightJar('miércoles'),
    curry('miércoles', 160),
    dish(
      ['180 g de arroz redondo seco', '4 huevos', '200 g de espinacas congeladas', '2 cucharaditas de aceite de oliva', 'Salsa de soja opcional'],
      [
        rice(180),
        'Mientras se cuece, cocina las espinacas según el envase. Escúrrelas bien y déjalas unos minutos en una sartén a fuego medio si aún sueltan agua.',
        'Bate los huevos. Calienta el aceite en una sartén a fuego medio-bajo. Añade el huevo y pásalo desde los bordes al centro con una espátula hasta que cuaje del todo.',
        'Reparte el arroz, el huevo y las espinacas en dos porciones. Añade un chorrito de soja si quieres. Para cenar en casa, sírvelo recién hecho.'
      ]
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
    pancakes('jueves', '1 pieza de fruta'),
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
      ['800 ml de caldo vegetal · táper del jueves', '125 g de fideos para sopa secos', '200 g de tofu firme', '150 g de zanahoria'],
      [
        'Usa caldo recién hecho o caldo que congelaste a tiempo y descongelaste en la nevera. Corta la zanahoria en medias lunas finas y el tofu escurrido en dados de 1–2 cm.',
        'Lleva el caldo a ebullición en un cazo. Añade la zanahoria y cocina 5–7 minutos a fuego medio, hasta que empiece a ceder al pincharla.',
        'Echa los fideos y cuécelos el tiempo del paquete. Incorpora el tofu en los últimos dos minutos y espera a que vuelva a salir vapor de toda la sopa.',
        'Prueba un fideo: debe estar tierno y sin un centro duro. Si la sopa ha quedado demasiado espesa, añade un poco de agua caliente. Reparte en dos cuencos.'
      ],
      ['A']
    )
  ],
  // Viernes
  [
    pancakes('viernes', '1 pieza de fruta'),
    pancakes('viernes', '1 pieza de fruta'),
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
      ['180 g de arroz redondo seco', '4 huevos', '2 raciones de verduras guisadas (nimono) · táper del sábado', '1 cucharadita de aceite de oliva', '1 hoja de nori opcional', 'Sal'],
      [
        'Si congelaste las verduras a tiempo, descongélalas en la nevera. Si llevan desde el domingo refrigeradas, cocina verduras nuevas siguiendo la base. Para los onigiri, cuece el arroz redondo por absorción en una olla con tapa, siguiendo la proporción de agua del envase. Cuando esté tierno y no quede agua suelta, apaga el fuego y déjalo tapado 5 minutos.',
        'Deja que el arroz pierda justo el calor suficiente para poder tocarlo. Humedece las manos con agua limpia, pon una pizca de sal en las palmas y divide el arroz en 4–6 porciones.',
        'Aprieta con suavidad para unir los granos. Con una mano sujeta y con la otra da forma a tres lados. Si se pega en las manos, vuelve a humedecerlas. Si un triángulo no aguanta, dale forma redonda.',
        'Bate y cuaja los huevos en una sartén con aceite hasta que no quede líquido. Calienta las verduras guisadas en un cazo hasta que salga vapor. Sirve con los onigiri y pon el nori en el último momento.'
      ],
      ['D']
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
      'Mide el líquido y completa con agua caliente si tienes menos de 2 l. Reparte en cuatro táperes. Etiquétalos «Caldo · reserva» (300 ml), «Caldo · jueves» (800 ml), «Caldo · viernes» (300 ml) y «Caldo · domingo» (600 ml). Enfría rápido en porciones y congela los cuatro táperes.'
    ]
  ),
  B: dish(
    ['1 kg de pulpa de calabaza, pesada sin piel ni semillas', '200 g de patata', 'Toda la zanahoria y el calabacín cocidos que quedaron en el colador al hacer el caldo vegetal', '1 cucharada de aceite de oliva', 'Agua y sal'],
    [
      'Si la calabaza no viene limpia, quítale piel y semillas antes de pesarla. Pela la patata y corta ambas en dados de 2–3 cm.',
      'Pon los dados en un cazo, añade agua casi hasta cubrirlos y una pizca de sal. Cuando hierva, baja a fuego medio y cuece tapado 15–20 minutos. Pincha el dado más grande: el cuchillo debe entrar sin esfuerzo.',
      'Reserva un vaso del agua de cocción antes de escurrir. Añade la zanahoria y el calabacín cocidos que apartaste al colar el caldo, el aceite y un poco del agua reservada. Tritura en el cazo, con la batidora sumergida para evitar salpicaduras.',
      'Si está demasiado espesa, añade agua reservada poco a poco hasta que caiga de la cuchara sin quedarse pegada. Divide en dos recipientes para dos personas cada uno. Etiqueta un táper «Crema de calabaza · lunes» y el otro «Crema de calabaza · martes». Enfríalos y guarda el del lunes en la nevera. Congela el del martes si no lo vais a comer antes de 48 horas.'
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
      'Apaga cuando la patata se pueda pinchar sin resistencia y el calabacín conserve la forma. Divide en tres recipientes de dos raciones con algo de jugo en cada uno. Etiqueta los táperes «Verduras guisadas · lunes», «Verduras guisadas · martes» y «Verduras guisadas · sábado». Enfríalos, guarda el del lunes en la nevera y congela los otros dos.'
    ]
  ),
  E: dish(
    ['4 manzanas', '100 ml de agua', 'Canela al gusto'],
    [
      'Pela las manzanas, quita el corazón y córtalas en dados de 1–2 cm. Ponlas en un cazo con el agua y la canela.',
      'Tapa y cuece a fuego medio-bajo unos 15–20 minutos. Destapa para remover a mitad. Si se seca antes de ablandarse, añade una cucharada de agua.',
      'Cuando los trozos se aplasten sin esfuerzo con un tenedor, apaga y aplasta hasta la textura que prefieras. Enfría la compota y reparte una ración en «Compota · martes», dos en «Compota · miércoles» y una en «Compota · domingo». Congela las que no vayas a tomar enseguida.'
    ]
  ),
  F: dish(
    ['250 g de avena', '5 plátanos', '5 huevos', 'Canela al gusto', 'Aceite de oliva para la sartén'],
    [
      'Tritura la avena con los plátanos pelados, los huevos y la canela. La masa tiene que caer despacio de una cuchara. Si se separa, remueve antes de formar cada tanda.',
      'Pinta una sartén antiadherente con aceite y ponla a fuego medio-bajo. Usa una cucharada colmada para cada tortita y deja espacio entre ellas para poder girarlas.',
      'Cocina unos 2–3 minutos por la primera cara, hasta que el borde se vea firme y puedas meter una espátula debajo sin romperlas. Gira y cocina otros 1–2 minutos. Si se tuestan antes de cuajar, baja el fuego.',
      'Abre la primera y comprueba que el centro esté cuajado, sin masa líquida. Haz 20 en total y deja que se enfríen en una sola capa. Reparte cuatro en cada táper. Etiqueta los táperes «Tortitas · lunes», «Tortitas · jueves», dos como «Tortitas · viernes» y uno como «Tortitas · sábado». Guarda el del lunes en la nevera y congela los demás.'
    ]
  )
};
