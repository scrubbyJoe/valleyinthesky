const guestForm = document.getElementById("guestForm");
const signatures = document.getElementById("signatures");

guestForm.addEventListener('submit', function (e) {
	e.preventDefault();

	const signature = document.getElementById('signature').value;

	const entry = document.createElement('p');
	entry.innerHTML = signature;

	signatures.appendChild(entry);

	guestForm.reset();
});
