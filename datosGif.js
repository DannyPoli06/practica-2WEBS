const obtenerGifs = async () => {
    try {
        const contenedor = document.getElementById('gifs');
        const plantilla = document.getElementById('gif');

        const apiKey = "lerx9FDWD5PH78M207Cj95ac4KTt8G3v";
        const query = "goku";

        // CORRECCIONES: 
        // 1. Cambiamos 'trending' por 'search' para usar la variable query.
        // 2. Ajustamos los parámetros: q=${query} y &limit=20
        const res = await fetch(`https://api.giphy.com/v1/stickers/search?api_key=${apiKey}&q=${encodeURIComponent(query)}&limit=20`);

        if (!res.ok) throw new Error("Error al obtener stickers");

        const { data } = await res.json();

        data.forEach(gif => {
            const tarjeta = plantilla.cloneNode(true);
            tarjeta.querySelector('img').src = gif.images.fixed_height.url;
            contenedor.appendChild(tarjeta);
        });

        plantilla.remove();

    } catch (error) {
        console.error("Error Giphy:", error.message);
    }
}

obtenerGifs();