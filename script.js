// Minimal interactivity: mobile nav toggle and simple contact form handling
document.addEventListener('DOMContentLoaded', ()=>{
	const navToggle = document.getElementById('nav-toggle');
	const nav = document.getElementById('nav');
	if(navToggle){
		navToggle.addEventListener('click', ()=>{
			nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
		});
	}

	const form = document.getElementById('contactForm');
	const status = document.getElementById('formStatus');
	if(form){
		form.addEventListener('submit', (e)=>{
			e.preventDefault();
			const name = form.name.value.trim();
			const email = form.email.value.trim();
			const message = form.message.value.trim();
			if(!name || !email || !message){
				status.textContent = 'Please fill all fields.';
				status.style.color = 'crimson';
				return;
			}
			status.style.color = 'green';
			status.textContent = 'Thanks! Your message has been sent (demo).';
			form.reset();
		});
	}
});
