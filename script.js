// Select the necessary DOM elements
const searchBox = document.getElementById('searchBox');
const courseList = document.querySelectorAll('#courseList li');
const noResults = document.getElementById('noResults');

// Add an event listener to detect typing
searchBox.addEventListener('input', function () {
    const query = searchBox.value.toLowerCase();
    let matchFound = false;

    // Loop through all course items
    courseList.forEach(function (course) {
        const text = course.textContent.toLowerCase();

        // Check if the course matches the search text
        if (text.includes(query)) {
            course.style.display = 'block';
            matchFound = true;
        } else {
            course.style.display = 'none';
        }
    });

    // Show "No results found" only when nothing matches
    if (matchFound) {
        noResults.classList.add('hidden');
    } else {
        noResults.classList.remove('hidden');
    }
});
