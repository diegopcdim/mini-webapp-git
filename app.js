console.log("App iniciada...");
// Lógica para imprimir los datos del JSON
fetch('./data.json')
    .then(response => response.json())
    .then(data => console.log("Datos cargados:", data));