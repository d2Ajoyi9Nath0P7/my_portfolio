emailjs.init("1bYH7KcC4DjnelMHX"); // emailjs user ID key : public key
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit',function(event)
{
    event.preventDefault();//page refresh stop for user experience

    const btn = document.querySelector('.btn-submit');
    const originalText = btn.innerHTML;
    btn.innerHTML = "Sending...";
    btn.disabled = true;

    const templateParams = 
    {
        from_name : document.querySelector('#name').value,
        reply_to : document.querySelector('#email').value,
        message : document.querySelector('#message').value,
        subject : document.querySelector('#subject').value
    };

    emailjs.send("service_hwxjj5s","template_3jssgxa",templateParams)//servie_id,template_id,templateParams

    .then(function(response)
    {
        alert("Message sent successfully!");
        contactForm.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
    },
    function(error)
    {
        alert("Failed to send message. Please try again.");
        btn.innerHTML = originalText;
        btn.disabled = false;
    });   
});