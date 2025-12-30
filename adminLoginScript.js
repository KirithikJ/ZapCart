document.addEventListener('DOMContentLoaded', function () {
    document.getElementById("adminLoginForm").addEventListener("submit", function (e) {
        e.preventDefault();  // Prevent default form submission

        const formData = new FormData(e.target);
        const email = formData.get("email");
        const password = formData.get("password");

        // Make sure to use the correct backend URL (localhost:8080)
        fetch("http://localhost:8080/admin/login", {  // Changed from localhost:5500 to localhost:8080
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, password })  // Sending email and password as JSON
        })
        .then(async response => {
            if (response.ok) {
                const data = await response.json();  // Parse JSON response
                if (data.status === "success") {
                    window.location.href = "/adminDashboard.html";  // Redirect to addProduct page on success
                }
            } else {
                const data = await response.json();
                document.getElementById("errorMsg").innerText = data.message;
                document.getElementById("errorMsg").style.display = "block";  // Show error message
            }
        })
        .catch(err => {
            console.error("Login error:", err);  // Handle any errors
        });
    });
});
