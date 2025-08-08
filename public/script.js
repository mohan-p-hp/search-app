// ==============================================================================
// public/script.js - Frontend logic
// ==============================================================================

document.addEventListener('DOMContentLoaded', () => {
    const searchButton = document.getElementById('searchButton');
    const userIdInput = document.getElementById('userIdInput');
    const resultsContainer = document.getElementById('resultsContainer');
    const userResultDiv = document.getElementById('userResult');
    const messageBox = document.getElementById('messageBox');

    searchButton.addEventListener('click', async () => {
        const userId = userIdInput.value.trim();

        if (!userId) {
            showMessage("Please enter a user ID.", "bg-red-100 text-red-700");
            return;
        }

        showMessage("Searching...", "bg-blue-100 text-blue-700");
        resultsContainer.classList.add('hidden');

        try {
            // Note: On cloud platforms, you often don't need 'http://localhost:3000'
            // A relative path like '/search' will work as the browser and server are on the same domain
            const response = await fetch(`/search?id=${userId}`);
            
            // Check if the response is successful (status code 200)
            if (response.ok) {
                const user = await response.json();
                displayUser(user);
                hideMessage();
            } else {
                const error = await response.json();
                showMessage(error.message, "bg-yellow-100 text-yellow-700");
                resultsContainer.classList.add('hidden');
            }
        } catch (error) {
            console.error('Fetch error:', error);
            showMessage("Could not connect to the server. Please check the server is running.", "bg-red-100 text-red-700");
        }
    });

    function displayUser(user) {
        // Clear previous results
        userResultDiv.innerHTML = '';
        
        // Build the HTML for the user data
        let userDataHtml = '';
        for (const key in user) {
            // Exclude the MongoDB internal _id field from being displayed
            if (key !== '_id') {
                userDataHtml += `<p class="mb-2"><strong class="capitalize">${key}:</strong> ${user[key]}</p>`;
            }
        }
        
        userResultDiv.innerHTML = userDataHtml;
        resultsContainer.classList.remove('hidden');
    }

    function showMessage(message, classes) {
        messageBox.textContent = message;
        messageBox.className = `mt-4 p-4 rounded-lg text-sm text-center ${classes}`;
        messageBox.classList.remove('hidden');
    }

    function hideMessage() {
        messageBox.classList.add('hidden');
    }
});
