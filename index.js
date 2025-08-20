document.addEventListener("DOMContentLoaded", function() {
    const form = document.querySelector(".card__form");

    form.addEventListener("submit", function(event) {
        event.preventDefault(); // Stop page reload

        const input = form.querySelector("input");
        const userInput = input.value.trim();

        if (userInput === "") {
            alert("Please enter something!");
            return;
        }

        // TEMPORARY: just show the input in an alert
        alert("📬 Hooray! Your details have been sent to the owner ✅\n\n✉️ Entered: " + userInput + "\nThanks for signing up! 🌟");


        // Clear the input
        input.value = "";
    });
});
