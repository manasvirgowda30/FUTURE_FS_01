console.log("contact.js loaded");  // Debug check

document.getElementById("contactForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    console.log("Form submitted");  // Debug check

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    console.log({ name, email, message });  // Debug check

    try {
        const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        const data = await response.json();
        console.log("Server response:", data);

        if (response.ok) {
            alert("Message stored successfully!");
            this.reset();
        } else {
            alert("Error: " + data.error);
        }

    } catch (error) {
        console.error("Fetch error:", error);
        alert("Server error");
    }
});
