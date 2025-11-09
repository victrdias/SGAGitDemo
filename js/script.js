console.log("JavaScript is running across all pages!");

// Example: Add a simple alert when a link is clicked
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', (e) => {
        console.log(`Navigating to ${e.target.href}`);
    });
});
