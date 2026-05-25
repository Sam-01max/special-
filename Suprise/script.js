let selectedPageId = null;
let selectedAnswerText = null;

function goToPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });

    // Show the requested page
    const targetPage = document.getElementById(`page-${pageId}`);
    if (targetPage) {
        // Small delay to allow CSS transitions to look smooth
        setTimeout(() => {
            targetPage.classList.add('active');
        }, 100);
    }

    // Handle backgrounds based on the page
    document.body.classList.remove('proposal-bg', 'accepted-bg');

    if (pageId === '5a') {
        // Radha Krishna background ONLY when accepted
        document.body.classList.add('accepted-bg');
    } 
    else if (pageId === 4 || (typeof pageId === 'string' && (pageId.startsWith('5') || pageId.startsWith('6') || pageId.startsWith('7')))) {
        // Hand Peacock background on proposal and all other subsequent pages
        document.body.classList.add('proposal-bg');
    }
}

function selectChoice(pageId, answerText, btnElement) {
    selectedPageId = pageId;
    selectedAnswerText = answerText;

    // Remove selected state from all choice buttons
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => btn.classList.remove('selected'));

    // Add selected state to the clicked button
    btnElement.classList.add('selected');
}

// Handle form submission via AJAX so it doesn't reload the page
document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('proposal-form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault(); // Stop normal form submission

            // Validate that an option was clicked
            if (!selectedPageId) {
                alert("PLEASE CHOOSE AN ANSWER FIRST (CLICK ONE OF THE 3 BUTTONS) 🥰");
                return;
            }

            // Change button text to show it's sending
            const submitBtn = form.querySelector('.submit-btn');
            const originalBtnText = submitBtn.innerText;
            submitBtn.innerText = "SENDING... 💌";
            submitBtn.disabled = true;

            // Prepare the data to send
            const formData = new FormData(form);
            formData.append("Amanat's Choice", selectedAnswerText); // Add her button choice to the email

            // Send via Web3Forms
            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                // Successfully sent email! Now show her the next page
                goToPage(selectedPageId);
            })
            .catch(error => {
                // If there's an error, still show her the next page so the moment isn't ruined
                console.error("Error sending email:", error);
                goToPage(selectedPageId);
            })
            .finally(() => {
                // Reset button just in case she goes back
                submitBtn.innerText = originalBtnText;
                submitBtn.disabled = false;
            });
        });
    }
});
