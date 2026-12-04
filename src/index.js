let centroPokemon = [
  ["POOCHYENA", 2, "M", 13, 13, false, false],
  ["ZIGZAGOON", 2, "F", 13, 13, false, false],
  ["DRAGONITE", 5, "M", 25, 25, true,  false],
  ["DRAGONITE", 5, "F", 24, 24, true,  true ],
  ["DRAGONITE", 5, "F", 24, 24, true,  false],
  ["POOCHYENA", 3, "F", 15, 15, false, false],
  ["WURMPLE",   2, "M", 7,  14, false, false]
]

for (let i = 0; i < centroPokemon.length; i++) {
  console.log(
    centroPokemon[i][0] +
    " | Nível: " + centroPokemon[i][1] +
    " | Sexo: " + centroPokemon[i][2] +
    " | Vida: " + centroPokemon[i][3] + "/" + centroPokemon[i][4] +
    " - CADASTRADO COM SUCESSO"
  )
}