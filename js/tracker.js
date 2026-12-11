// tracker.js
if (!sessionStorage.getItem('visit_registered')) {
  
  fetch('https://visitor-tracker.cabanasbosquemevak.workers.dev/', {
    method: 'POST'
  })
  .then(response => response.json())
  .then(data => {
    console.log('Visita registrada:', data);
  })
  .catch(error => console.error('Error al registrar visita:', error));

  sessionStorage.setItem('visit_registered', 'true');
}
