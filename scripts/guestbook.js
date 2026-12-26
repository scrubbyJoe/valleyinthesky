const guestForm = document.getElementById("guestForm");
const signatures = document.getElementById("signatures");
const luka = document.getElementById("luka");
const audio = document.getElementById("boom");

guestForm.addEventListener('submit', function (e) {
	e.preventDefault();

	const signature = document.getElementById('signature').value;

	const entry = document.createElement('p');
	entry.innerHTML = signature;

	signatures.appendChild(entry);

	guestForm.reset();

	console.log("water bottle picture");
	
	luka.id = "lukaAnimating";
	audio.volume = 0.1;
	audio.play();

	setTimeout(() => {
		luka.id = "luka";
	}, 1000);
});
