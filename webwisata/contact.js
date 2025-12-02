const contactForm = document.getElementById('contact-form');
const namaInput = document.getElementById('nama');
const emailInput = document.getElementById('email');
const pesanTextarea = document.getElementById('pesan');

const savedFormData = sessionStorage.getItem('contactFormData');
if (savedFormData) {
    const formData = JSON.parse(savedFormData);
    namaInput.value = formData.nama || '';
    emailInput.value = formData.email || '';
    pesanTextarea.value = formData.pesan || '';
}

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();
    
    const formData = {
        nama: namaInput.value,
        email: emailInput.value,
        pesan: pesanTextarea.value,
        timestamp: new Date().toISOString()
    };
    
    sessionStorage.setItem('contactFormData', JSON.stringify(formData));
    
    window.location.href = 'thankyou.html';
});