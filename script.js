// This waits for the HTML to load before running the script.
// Evidently this is commonly used; it didn't cross my mind.
document.addEventListener('DOMContentLoaded', () => {
    
    const dishCards = document.querySelectorAll('.dish-card');
    const favoritesList = document.getElementById('favorites-list');
    const totalPriceElement = document.getElementById('total-price');
    
    // This keeps track of the running total.
    let currentTotal = 0.0;

    // This loops through each dish card to add elements and listeners.
    dishCards.forEach(card => {
        const name = card.dataset.name;
        const price = parseFloat(card.dataset.price);
        const priceTag = document.createElement('p');
        priceTag.textContent = `$${price.toFixed(2)}`;
        priceTag.classList.add('price-tag');
        card.appendChild(priceTag);

        const favBtn = document.createElement('button');
        favBtn.textContent = 'Add to Favorites';
        favBtn.classList.add('fav-btn');
        card.appendChild(favBtn);

        // This removes spaces and special characters from the name.
        const listItemId = `fav-${name.replace(/[^a-zA-Z0-9]/g, '-')}`;

        favBtn.addEventListener('click', () => {
            
            // This checks if the card is already a favorite using classList.
            const isFavorite = card.classList.contains('favorite');

            if (!isFavorite) {

                card.classList.add('favorite');
                favBtn.textContent = 'Remove from Favorites';


                currentTotal += price;

                // This creates the list item element.
                const listItem = document.createElement('li');
                listItem.textContent = `${name} - $${price.toFixed(2)}`;
                listItem.id = listItemId;
                
                favoritesList.appendChild(listItem);

            } else {
                card.classList.remove('favorite');
                favBtn.textContent = 'Add to Favorites';

                currentTotal -= price;

                const itemToRemove = document.getElementById(listItemId);
                if (itemToRemove) {
                    favoritesList.removeChild(itemToRemove);
                }
            }

            /* I think Math.abs is needed for the floats to "act normal." 
            The math kept coming up wrong and this was the solution that worked.
            */
            totalPriceElement.textContent = Math.abs(currentTotal).toFixed(2);
        });
    });
});