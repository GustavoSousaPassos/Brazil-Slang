const searchBar = document.querySelector('.nav-bar');

searchBar.addEventListener('input', (event) => {
    const valInput = event.target.value;
    console.log(formatText(valInput));
});

function formatText(value)
{
    return value.toLowerCase().trim();
}