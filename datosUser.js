const url = "https://jsonplaceholder.typicode.com/users" // url de donde se extraen los datos

const obtenerUsuarios = async () => {

  try {
    //pedir
    const response = await fetch(url) //agara el auto(response) ,pon gasolina(fetch) y apunto a la url q quiero ir


    // traer
    const data = await response.json() //definimos el formato en le q queremos q llegue


    const filas = data.map(user => 
      `
      <tr>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
      </tr>
      
      `).join("")

    document.getElementById("data").innerHTML = filas

  } catch (error) {
    console.error(error.message)
  }
}

obtenerUsuarios()