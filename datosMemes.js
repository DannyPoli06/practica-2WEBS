
/*const url = "https://api.imgflip.com/get_meme"
    La url puede ir afuera de la funcion o dentro en el fetch,
    no necesariamente debe esatr afuera

*/
const obtenerMemes = async () => {
    try {
        const contenedor = document.getElementById('list-memes')
        const plantilla = document.getElementById('meme')

        const res = await fetch("https://api.imgflip.com/get_memes")

        if (!res.ok) throw new Error("Error al obtener memes")

        const { data } = await res.json()

        data.memes.slice(0, 20).forEach(meme => { // slice solo para tarer cierto numero de objetos
            const tarjeta = plantilla.cloneNode(true)
            tarjeta.querySelector('img').src = meme.url
            contenedor.appendChild(tarjeta)
        });

        plantilla.remove()

    } catch (error) {
        console.error(error.message)
    }
}

obtenerMemes()