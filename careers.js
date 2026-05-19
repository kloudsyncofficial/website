function openApplicationForm(jobTitle) {
    document.getElementById('applicationModal').style.display = 'block';
    document.getElementById('jobTitle').textContent = jobTitle;
    document.getElementById('positionInput').value = jobTitle;
}

function closeApplicationForm() {
    document.getElementById('applicationModal').style.display = 'none';
    document.getElementById('applicationForm').reset();
}

function handleApplicationSubmit(event) {
    event.preventDefault();
    const form = document.getElementById('applicationForm');
    
    // Submit to Formspree
    fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
            'Accept': 'application/json'
        }
    }).then(response => {
        if (response.ok) {
            window.location.href = 'thank-you.html';
        }
    }).catch(error => {
        alert('Error submitting form. Please try again.');
    });
}

window.onclick = function(event) {
    const modal = document.getElementById('applicationModal');
    if (event.target == modal) {
        closeApplicationForm();
    }
}
