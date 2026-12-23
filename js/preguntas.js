'use strict';
// Banco de preguntas de Science en inglés (2.º de Primaria). Para añadir más basta con editar este archivo.
// PALABRAS: clave: [dibujo (emoji o icono), nombre en inglés, español, dato que se dice al elegirla]
const PALABRAS = {
  // Animales
  whale: ['🐋', 'whale', 'ballena', 'A whale is a mammal. It lives in the sea.'], dolphin: ['🐬', 'dolphin', 'delfín', 'A dolphin is a mammal. It lives in the sea.'],
  shark: ['🦈', 'shark', 'tiburón', 'A shark is a fish. It breathes with gills.'], tropical: ['🐠', 'tropical fish', 'pez tropical', 'A tropical fish lives in warm water. It breathes with gills.'],
  dog: ['🐶', 'dog', 'perro', 'A dog is a mammal. It has got four legs.'], cow: ['🐄', 'cow', 'vaca', 'A cow is a mammal. It eats grass.'], bat: ['🦇', 'bat', 'murciélago', 'A bat is a mammal, and it can fly!'],
  lion: ['🦁', 'lion', 'león', 'A lion is a mammal. It eats meat.'], horse: ['🐴', 'horse', 'caballo', 'A horse is a mammal. It eats grass.'], rabbit: ['🐰', 'rabbit', 'conejo', 'A rabbit is a mammal. It eats plants.'],
  elephant: ['🐘', 'elephant', 'elefante', 'An elephant is a mammal. It eats plants.'], giraffe: ['🦒', 'giraffe', 'jirafa', 'A giraffe is a mammal. It eats leaves.'], bear: ['🐻', 'bear', 'oso', 'A bear is an omnivore. It eats plants and animals.'], pig: ['🐷', 'pig', 'cerdo', 'A pig is an omnivore. It eats plants and animals.'],
  eagle: ['🦅', 'eagle', 'águila', 'An eagle is a bird. It eats meat.'], hen: ['🐔', 'hen', 'gallina', 'A hen is a bird. It lays eggs.'], owl: ['🦉', 'owl', 'búho', 'An owl is a bird. It has got feathers.'], duck: ['🦆', 'duck', 'pato', 'A duck is a bird. It lays eggs.'], penguin: ['🐧', 'penguin', 'pingüino', "A penguin is a bird, but it can't fly."],
  snake: ['🐍', 'snake', 'serpiente', 'A snake is a reptile. It has got no legs.'], lizard: ['🦎', 'lizard', 'lagartija', 'A lizard is a reptile. It has got scales.'], turtle: ['🐢', 'turtle', 'tortuga', 'A turtle is a reptile. It lays eggs.'], crocodile: ['🐊', 'crocodile', 'cocodrilo', 'A crocodile is a reptile. It lays eggs.'],
  frog: ['🐸', 'frog', 'rana', 'A frog is an amphibian. It lives in water and on land.'], bee: ['🐝', 'bee', 'abeja', 'A bee is an insect. It has got six legs.'], butterfly: ['🦋', 'butterfly', 'mariposa', 'A butterfly is an insect. It has got six legs.'], ant: ['🐜', 'ant', 'hormiga', 'An ant is an insect. It has got six legs.'],
  spider: ['🕷️', 'spider', 'araña', 'A spider has got eight legs. It is not an insect.'], snail: ['🐌', 'snail', 'caracol', 'A snail is an invertebrate. It has got no backbone.'], octopus: ['🐙', 'octopus', 'pulpo', 'An octopus is an invertebrate. It lives in the sea.'],
  // Plantas y comida
  root: ['raiz', 'root', 'raíz', 'The roots take water from the soil.'], stem: ['tallo', 'stem', 'tallo', 'The stem carries water to the leaves.'], leaf: ['🍃', 'leaf', 'hoja', 'The leaves make food for the plant.'], flower: ['🌸', 'flower', 'flor', 'Flowers attract bees and other insects.'], fruit: ['🍎', 'fruit', 'fruto', 'The fruit protects the seeds.'], seed: ['semilla', 'seed', 'semilla', 'A seed can grow into a new plant.'],
  tree: ['🌳', 'tree', 'árbol', 'A tree is a big plant.'], cactus: ['🌵', 'cactus', 'cactus', 'A cactus is a plant. It can live in the desert.'], rose: ['🌹', 'rose', 'rosa', 'A rose is a plant with beautiful flowers.'], sunflower: ['🌻', 'sunflower', 'girasol', 'A sunflower is a plant. It is tall and yellow.'], wheat: ['🌾', 'wheat', 'trigo', 'Wheat is a plant. We make bread with it.'], mushroom: ['🍄', 'mushroom', 'seta', 'A mushroom is not a plant. It is a fungus.'],
  apple: ['🍎', 'apple', 'manzana', 'An apple is a fruit. It is healthy.'], banana: ['🍌', 'banana', 'plátano', 'A banana is a fruit. It is healthy.'], strawberry: ['🍓', 'strawberry', 'fresa', 'A strawberry is a fruit. It is healthy.'], orange: ['🍊', 'orange', 'naranja', 'An orange is a fruit. It is healthy.'], carrot: ['🥕', 'carrot', 'zanahoria', 'A carrot is a root, and we can eat it.'], lettuce: ['🥬', 'lettuce', 'lechuga', 'Lettuce leaves are good to eat.'],
  sweets: ['🍬', 'sweets', 'caramelos', 'Sweets have got a lot of sugar.'], cake: ['🍰', 'cake', 'tarta', 'Cake has got a lot of sugar.'], chips: ['🍟', 'chips', 'patatas fritas', 'Chips have got a lot of fat.'], pizza: ['🍕', 'pizza', 'pizza', 'Pizza is food for people, not for plants.'], egg: ['🥚', 'egg', 'huevo', 'An egg has got a lot of protein.'], fizzy: ['🥤', 'fizzy drink', 'refresco', 'Fizzy drinks have got a lot of sugar.'], coffee: ['☕', 'coffee', 'café', 'Coffee is not for children.'],
  // Cuerpo
  heart: ['🫀', 'heart', 'corazón', 'The heart pumps blood around the body.'], lungs: ['🫁', 'lungs', 'pulmones', 'The lungs help us breathe.'], brain: ['🧠', 'brain', 'cerebro', 'The brain helps us think.'], stomach: ['estomago', 'stomach', 'estómago', 'The food goes to the stomach.'], bone: ['🦴', 'bone', 'hueso', 'A bone is hard. Bones are part of the skeleton.'], skull: ['💀', 'skull', 'cráneo', 'The skull protects the brain.'], muscle: ['💪', 'muscle', 'músculo', 'Muscles help us move.'],
  eyes: ['👀', 'eyes', 'ojos', 'We see with our eyes.'], ear: ['👂', 'ear', 'oreja', 'We hear with our ears.'], nose: ['👃', 'nose', 'nariz', 'We smell with our nose.'], tongue: ['👅', 'tongue', 'lengua', 'We taste with our tongue.'], hand: ['✋', 'hand', 'mano', 'We touch things with our hands.'], teeth: ['🦷', 'teeth', 'dientes', 'We chew food with our teeth.'], foot: ['🦶', 'foot', 'pie', 'We stand on our feet.'], soap: ['🧼', 'soap', 'jabón', 'We wash our hands with soap.'],
  // Materia, materiales y máquinas
  ice: ['🧊', 'ice', 'hielo', 'Ice is solid water.'], water: ['💧', 'water', 'agua', 'Water is a liquid. Living things need it.'], milk: ['🥛', 'milk', 'leche', 'Milk is a liquid.'], juice: ['🧃', 'juice', 'zumo', 'Juice is a liquid.'], air: ['💨', 'air', 'aire', 'Air is a mixture of gases.'], steam: ['♨️', 'steam', 'vapor', 'When water boils, it becomes steam.'],
  rock: ['🪨', 'rock', 'roca', 'A rock is a solid. It is hard.'], wood: ['🪵', 'wood', 'madera', 'Wood comes from trees. It can float.'], wool: ['🧶', 'wool', 'lana', 'Wool comes from sheep. It is soft.'], key: ['🔑', 'key', 'llave', 'A key is made of metal.'], anchor: ['⚓', 'anchor', 'ancla', 'An anchor is made of metal. It sinks.'], book: ['📖', 'book', 'libro', 'A book is made of paper.'], window: ['🪟', 'window', 'ventana', 'A window is made of glass. It is transparent.'], screw: ['🔩', 'iron screw', 'tornillo de hierro', 'Magnets attract iron.'], feather: ['🪶', 'feather', 'pluma', 'A feather is very light. It floats.'], ball: ['⚽', 'ball', 'pelota', 'A ball is a solid object.'], sock: ['🧦', 'sock', 'calcetín', 'A sock is made of cloth. It is soft.'],
  sun: ['☀️', 'sun', 'sol', 'The sun gives us light and heat.'], lamp: ['💡', 'light bulb', 'bombilla', 'A light bulb uses electricity to make light.'], torch: ['🔦', 'torch', 'linterna', 'A torch uses batteries to make light.'], candle: ['🕯️', 'candle', 'vela', 'A candle gives us light, but be careful!'], computer: ['💻', 'computer', 'ordenador', 'A computer needs electricity.'], tv: ['📺', 'television', 'televisión', 'A television needs electricity.'], hammer: ['🔨', 'hammer', 'martillo', 'We use our muscles to move a hammer.'], scissors: ['✂️', 'scissors', 'tijeras', 'Scissors are made of metal. They cut.'], bike: ['🚲', 'bike', 'bicicleta', 'A bike has got two wheels.'], car: ['🚗', 'car', 'coche', 'A car has got four wheels.']
};
// Preguntas: [dificultad 0-2, inglés, español, correctas, incorrectas]
const PREGUNTAS = (w => ({
  animales: [
    [0, 'Which animal can fly?', '¿Qué animal puede volar?', w('eagle butterfly bee bat owl'), w('dog snake whale cow shark turtle lion')],
    [0, 'Which animal lives in the sea?', '¿Qué animal vive en el mar?', w('whale dolphin shark octopus tropical'), w('dog cow eagle lion bee rabbit giraffe')],
    [0, 'Which animal has got feathers?', '¿Qué animal tiene plumas?', w('eagle hen owl duck penguin'), w('bat butterfly dog snake shark cow frog')],
    [0, 'Which animal has got four legs?', '¿Qué animal tiene cuatro patas?', w('dog cow lion horse elephant'), w('snake hen bee shark spider owl')],
    [0, 'Which animal lays eggs?', '¿Qué animal pone huevos?', w('hen duck turtle eagle'), w('dog cow lion horse rabbit')],
    [1, 'Which animal is a mammal?', '¿Qué animal es un mamífero?', w('whale dolphin bat dog cow lion'), w('shark eagle snake frog bee turtle hen')],
    [1, 'Which animal is a bird?', '¿Qué animal es un ave?', w('penguin eagle hen owl duck'), w('bat butterfly bee turtle tropical dolphin')],
    [1, 'Which animal is a reptile?', '¿Qué animal es un reptil?', w('snake lizard turtle crocodile'), w('frog dog shark eagle bee whale snail')],
    [1, 'Which animal is a fish?', '¿Qué animal es un pez?', w('shark'), w('whale dolphin octopus turtle penguin crocodile')],
    [1, 'Which animal is an insect?', '¿Qué animal es un insecto?', w('bee butterfly ant'), w('spider snail bat snake hen lizard')],
    [1, 'Which animal is an amphibian?', '¿Qué animal es un anfibio?', w('frog'), w('turtle snake shark duck crocodile whale')],
    [1, 'Which animal is a herbivore?', '¿Qué animal es herbívoro?', w('cow rabbit horse elephant giraffe'), w('lion shark eagle crocodile snake')],
    [1, 'Which animal is a carnivore?', '¿Qué animal es carnívoro?', w('lion shark eagle crocodile snake'), w('cow rabbit horse elephant giraffe')],
    [2, 'Which animal is an invertebrate?', '¿Qué animal es invertebrado?', w('bee snail octopus ant spider butterfly'), w('dog snake shark frog eagle bat')],
    [2, 'Which animal is a vertebrate?', '¿Qué animal es vertebrado?', w('frog snake eagle shark dog'), w('bee snail octopus ant spider')],
    [2, 'Which animal is oviparous?', '¿Qué animal es ovíparo?', w('hen eagle turtle penguin crocodile duck'), w('dog cow whale lion dolphin bat horse')],
    [2, 'Which animal is viviparous?', '¿Qué animal es vivíparo?', w('dog cow whale lion bat dolphin'), w('hen turtle eagle crocodile duck penguin')],
    [2, 'Which animal breathes with gills?', '¿Qué animal respira por branquias?', w('shark tropical'), w('whale dolphin penguin turtle crocodile')],
    [2, 'Which animal is an omnivore?', '¿Qué animal es omnívoro?', w('bear pig'), w('lion cow shark horse eagle giraffe')],
    [2, 'Which mammal lives in the sea?', '¿Qué mamífero vive en el mar?', w('whale dolphin'), w('shark octopus bat cow penguin tropical')],
    [2, 'Which animal has got eight legs?', '¿Qué animal tiene ocho patas?', w('spider'), w('bee ant butterfly dog frog lizard')]
  ],
  plantas: [
    [0, 'Which one is a plant?', '¿Cuál es una planta?', w('tree cactus rose sunflower'), w('dog bee rock car snail sock')],
    [0, 'What do plants need to grow?', '¿Qué necesitan las plantas para crecer?', w('water sun air'), w('pizza sock cake coffee sweets')],
    [0, 'Which one is a fruit?', '¿Cuál es una fruta?', w('apple banana strawberry orange'), w('carrot lettuce cake egg wheat')],
    [0, 'Which one is a flower?', '¿Cuál es una flor?', w('rose sunflower'), w('carrot tree banana cactus mushroom')],
    [1, 'Which part takes water from the soil?', '¿Qué parte toma el agua de la tierra?', w('root'), w('leaf flower fruit seed')],
    [1, 'Which part carries water to the leaves?', '¿Qué parte lleva el agua a las hojas?', w('stem'), w('flower fruit seed')],
    [1, 'Which part makes food for the plant?', '¿Qué parte fabrica el alimento de la planta?', w('leaf'), w('flower root seed fruit')],
    [1, 'Which part can grow into a new plant?', '¿De qué parte puede nacer una planta nueva?', w('seed'), w('leaf flower fruit')],
    [1, 'Which part protects the seeds?', '¿Qué parte protege las semillas?', w('fruit'), w('root stem leaf')],
    [1, 'Which part attracts bees?', '¿Qué parte atrae a las abejas?', w('flower'), w('root stem seed leaf')],
    [2, 'Which food is a root?', '¿Qué alimento es una raíz?', w('carrot'), w('lettuce banana apple strawberry wheat')],
    [2, 'Which food is a leaf?', '¿Qué alimento es una hoja?', w('lettuce'), w('carrot apple banana strawberry')],
    [2, 'Which one is NOT a plant?', '¿Cuál NO es una planta?', w('mushroom'), w('tree cactus rose sunflower wheat')],
    [2, 'Which plant can live in the desert?', '¿Qué planta puede vivir en el desierto?', w('cactus'), w('sunflower rose wheat lettuce')],
    [2, 'Which plant do we use to make bread?', '¿Con qué planta hacemos pan?', w('wheat'), w('cactus rose sunflower lettuce')]
  ],
  cuerpo: [
    [0, 'What do we use to see?', '¿Qué usamos para ver?', w('eyes'), w('ear nose tongue foot')], [0, 'What do we use to hear?', '¿Qué usamos para oír?', w('ear'), w('eyes nose tongue hand')],
    [0, 'What do we use to smell?', '¿Qué usamos para oler?', w('nose'), w('eyes ear hand foot')], [0, 'What do we use to taste?', '¿Qué usamos para saborear?', w('tongue'), w('eyes ear hand foot')],
    [0, 'Which food can we eat every day?', '¿Qué alimento podemos comer todos los días?', w('apple carrot lettuce banana orange'), w('sweets cake chips fizzy')],
    [0, 'What do we wash our hands with?', '¿Con qué nos lavamos las manos?', w('soap'), w('milk cake sock juice')],
    [1, 'Which organ pumps blood?', '¿Qué órgano bombea la sangre?', w('heart'), w('lungs brain stomach')], [1, 'Which organs help us breathe?', '¿Qué órganos nos ayudan a respirar?', w('lungs'), w('heart brain stomach')],
    [1, 'Which organ helps us think?', '¿Qué órgano nos ayuda a pensar?', w('brain'), w('heart lungs stomach')], [1, 'What do we use to chew food?', '¿Qué usamos para masticar?', w('teeth'), w('ear eyes hand lungs')],
    [1, 'What helps us move?', '¿Qué nos ayuda a movernos?', w('muscle'), w('ear teeth stomach tongue')], [1, 'What is the best drink for your body?', '¿Cuál es la mejor bebida para tu cuerpo?', w('water'), w('fizzy coffee')],
    [2, 'What protects the brain?', '¿Qué protege el cerebro?', w('skull'), w('heart lungs stomach muscle')], [2, 'Which one is part of the skeleton?', '¿Cuál es parte del esqueleto?', w('bone skull'), w('heart lungs brain muscle stomach')],
    [2, 'Where does food go when we swallow it?', '¿Adónde va la comida al tragarla?', w('stomach'), w('lungs heart brain')], [2, 'Which organs take oxygen from the air?', '¿Qué órganos toman el oxígeno del aire?', w('lungs'), w('stomach heart brain')],
    [2, 'Which organ controls the body?', '¿Qué órgano controla el cuerpo?', w('brain'), w('stomach lungs heart')], [2, 'Which food has got a lot of protein?', '¿Qué alimento tiene muchas proteínas?', w('egg'), w('apple lettuce sweets orange')]
  ],
  materia: [
    [0, 'Which one is a solid?', '¿Cuál es un sólido?', w('ice rock key ball'), w('water milk juice air')], [0, 'Which one is a liquid?', '¿Cuál es un líquido?', w('water milk juice'), w('rock key ball ice wood')],
    [0, 'Which one is made of metal?', '¿Cuál está hecho de metal?', w('key anchor scissors'), w('wool book sock wood')], [0, 'Which one gives us light?', '¿Cuál nos da luz?', w('sun lamp torch candle'), w('rock sock book key hammer')],
    [0, 'Which one has got wheels?', '¿Cuál tiene ruedas?', w('bike car'), w('hammer book key scissors ball')],
    [1, 'Which one is a gas?', '¿Cuál es un gas?', w('air steam'), w('water ice milk rock')], [1, 'What does water become when it freezes?', '¿En qué se convierte el agua al congelarse?', w('ice'), w('steam milk rock air')],
    [1, 'What do magnets attract?', '¿Qué atraen los imanes?', w('screw'), w('wool wood book feather')], [1, 'Which one needs electricity?', '¿Cuál necesita electricidad?', w('computer tv lamp'), w('hammer bike scissors candle')],
    [1, 'Which material comes from trees?', '¿Qué material viene de los árboles?', w('wood'), w('wool rock ice')], [1, 'Which one is soft?', '¿Cuál es blando?', w('wool sock feather'), w('rock key hammer anchor')],
    [2, 'What does water become when it boils?', '¿En qué se convierte el agua al hervir?', w('steam'), w('ice milk rock juice')], [2, 'Which material comes from sheep?', '¿Qué material viene de las ovejas?', w('wool'), w('wood rock ice')],
    [2, 'Which one is transparent?', '¿Cuál es transparente?', w('window'), w('wood book wool key rock')], [2, 'Which one is natural light?', '¿Cuál es luz natural?', w('sun'), w('lamp torch computer')],
    [2, 'Which one floats on water?', '¿Cuál flota en el agua?', w('feather wood'), w('rock key anchor screw hammer')]
  ]
}))(s => s.split(' '));
// Frase al acertar cuando el dato general de la palabra no contesta bien a la pregunta (# = la respuesta)
const RESPUESTAS = {
  'What do plants need to grow?': 'Plants need # to grow.', 'Which food is a leaf?': '# is a leaf, and we can eat it.', 'Which plant do we use to make bread?': 'We make bread with #.',
  'Which food can we eat every day?': '# is healthy food.', 'What is the best drink for your body?': '# is the best drink.', 'Which one is part of the skeleton?': '# is part of the skeleton.',
  'Which organs take oxygen from the air?': '# take oxygen from the air.', 'Which organ controls the body?': '# controls the body.', 'Which one is a solid?': '# is a solid.', 'Which one is a liquid?': '# is a liquid.', 'Which one is a gas?': '# is a gas.',
  'What does water become when it freezes?': 'When water freezes, it becomes #.', 'Which one is soft?': '# is soft.', 'Which one floats on water?': '# floats on water.', 'Which one is natural light?': '# gives us natural light.'
};
