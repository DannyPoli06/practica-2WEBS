async function enviarIA() {

    const input = document.getElementById("mensaje")
    const chat = document.getElementById("chat")

    const texto = input.value.trim()

    if (!texto) return

    chat.innerHTML = `<p><b>Tú:</b> ${texto}</p>` // el texto q el usuario pregunto
    input.value = "" // me devuelve la inforamcion q carga el chat

    try { // desde aqui inyectamos el token
        const res = await fetch("https://api.groq.com/openai/v1/chat/completions", { //Colocamos "metainformacion"
            method: "POST",

            headers: {
                "Authorization": "Bearer --tu API KEY va aqui",
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                model: "llama-3.3-70b-versatile",
                messages: [
                    {
                        role: "user",
                        content: texto
                    }
                ]
            })
        });

        const data = await res.json()
        const respuesta = data.choices[0].message.content;

        chat.innerHTML = `<p><b>IA:</b> ${respuesta}</p>`
        chat.scrollTop = chat.scrollHeight

    } catch (error) {
        chat.innerHTML = `<p style="color:red;"><b>Error:</b> ${error.message}</p>`
    }

    
}

enviarIA()