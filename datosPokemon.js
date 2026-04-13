const lista = document.getElementById("listarpokemon") 

//funcion que permite hacer la peticion
const btnSeleccionar = async () => {

  try {
    const pokemon = Math.floor(Math.random() * 151) + 1
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`) //
    const data = await response.json() // la inforamcion que me da la API la guarda en Json

    const item = lista.querySelector("#pok-1")


    // Imagen
    item.querySelector("img").src = data.sprites.front_default //data solo nos suelta la info, pero al usar . minamos lo q necesitamos

    // Nombre
    item.querySelector("p").textContent = data.name 

    // Habilidades
    const habilidades = data.abilities.map(hab => `<li>${hab.ability.name}</li>`).join("")

    item.querySelector("ol").innerHTML = habilidades

  } catch (error) {
    console.error("Error:", error)
  }
};

// Ejecutar al cargar
btnSeleccionar()