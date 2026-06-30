function randint(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

const books = document.getElementById('books');
const houses = document.getElementById('houses');
const characters = document.getElementById('characters');

const booksSection = document.querySelector(".books");
const housesSection = document.querySelector(".houses");
const charactersSection = document.querySelector(".characters");

async function getNameFromUrl(url) {
    if (!url) return "Unknown";

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();

        return data.name || "Unknown";
    } catch (error) {
        console.error(error);
        return "Unknown";
    }
}
async function getNamesFromUrls(urls) {
    if (!urls || urls.length === 0) {
        return "None";
    }
    try {
        const names = await Promise.all(
            urls.map(url => getNameFromUrl(url))
        );
        return names.join(", ")
    }
    catch (error) {
        console.error(error);
        return "Unknown";
    }



}

books.addEventListener('click', (event) => {
    let x = randint(1, 12)
    fetch(`https://anapioficeandfire.com/api/books/${x}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            booksSection.innerHTML = "";

            const card = document.createElement("div");
            card.classList.add("book-card");

            card.innerHTML = `
                <h2>${data.name}</h2>
                <p><strong>Author:</strong> ${data.authors.join(", ")}</p>
                <p><strong>ISBN:</strong> ${data.isbn}</p>
                <p><strong>Pages:</strong> ${data.numberOfPages}</p>
                <p><strong>Publisher:</strong> ${data.publisher}</p>
                <p><strong>Country:</strong> ${data.country}</p>
                <p><strong>Media Type:</strong> ${data.mediaType}</p>
                <p><strong>Released:</strong> ${new Date(data.released).toLocaleDateString()}</p>
                
            `;

            booksSection.appendChild(card);


        })
        .catch(error => {
            console.error('Fetch error:', error);
        });
});

houses.addEventListener('click', (event) => {
    let x = randint(1, 444)
    fetch(`https://anapioficeandfire.com/api/houses/${x}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(async (data) => {
            housesSection.innerHTML = "";

            const card = document.createElement("div");
            card.classList.add("house-card");
            const currentLord = await getNameFromUrl(data.currentLord);
            const heir = await getNameFromUrl(data.heir);
            const overlord = await getNameFromUrl(data.overlord);
            const founder = await getNameFromUrl(data.founder);
            const cadetBranches = await getNamesFromUrls(data.cadetBranches);
            const swornMembers = await getNamesFromUrls(data.swornMembers);

            card.innerHTML = `
        <h2>${data.name || "Unknown House"}</h2>
        <p><strong>Region:</strong> ${data.region || "Unknown"}</p>
        <p><strong>Coat of Arms:</strong> ${data.coatOfArms || "None"}</p>
        <p><strong>Words:</strong> ${data.words || "None"}</p>

        <p><strong>Titles:</strong> ${data.titles?.length ? data.titles.join(", ") : "None"
                }</p>

        <p><strong>Seats:</strong> ${data.seats?.length ? data.seats.join(", ") : "None"
                }</p>

        <p><strong>Current Lord:</strong> ${currentLord || "None"}</p>
        <p><strong>Heir:</strong> ${heir || "None"}</p>
        <p><strong>Overlord:</strong> ${overlord || "None"}</p>
        <p><strong>Founded:</strong> ${data.founded || "Unknown"}</p>
        <p><strong>Founder:</strong> ${founder || "Unknown"}</p>
        <p><strong>Died Out:</strong> ${data.diedOut || "No"}</p>

        <p><strong>Ancestral Weapons:</strong> ${data.ancestralWeapons.length
                    ? data.ancestralWeapons.join(", ")
                    : "None"
                }</p>
        <p><strong>Cadet Branches:</strong> ${cadetBranches || "Unknown"}</p>
        <p><strong>Sworn Members:</strong> ${swornMembers || "Unknown"}</p>
    `;

            housesSection.appendChild(card);


        })
        .catch(error => {
            console.error('Fetch error:', error);
        });
});

characters.addEventListener('click', (event) => {
    let x = randint(1, 2134)
    fetch(`https://anapioficeandfire.com/api/characters/${x}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.json();
        })
        .then(async (data) => {
            charactersSection.innerHTML = "";

            const card = document.createElement("div");
            card.classList.add("characters-card");
            const allegiances = await getNamesFromUrls(data.allegiances);
            const books = await getNamesFromUrls(data.books);
            const povBooks = await getNamesFromUrls(data.povBooks);
            const father = await getNameFromUrl(data.father);
            const mother = await getNameFromUrl(data.mother);
            const spouse = await getNameFromUrl(data.spouse);

            card.innerHTML = `
                 <h2>${data.name || "Unknown Character"}</h2>
                <p><strong>Gender:</strong> ${data.gender || "Unknown"}</p>
                <p><strong>Culture:</strong> ${data.culture || "Unknown"}</p>
                <p><strong>Born:</strong> ${data.born || "Unknown"}</p>
                <p><strong>Died:</strong> ${data.died || "Alive"}</p>

                <p><strong>Titles:</strong> ${data.titles?.length ? data.titles.join(", ") : "None"
                }</p>

                <p><strong>Aliases:</strong> ${data.aliases?.length ? data.aliases.join(", ") : "None"
                }</p>

                <p><strong>Father:</strong> ${father || "Unknown"}</p>
                <p><strong>Mother:</strong> ${mother || "Unknown"}</p>
                <p><strong>Spouse:</strong> ${spouse || "Unkown"}</p>

                <p><strong>Allegiances:</strong> ${allegiances}</p>
                <p><strong>Books:</strong> ${books}</p>
                <p><strong>POV Books:</strong> ${povBooks}</p>

                <p><strong>TV Series:</strong> ${data.tvSeries?.length ? data.tvSeries.join(", ") : "None"
                }</p>

                <p><strong>Played By:</strong> ${data.playedBy?.length ? data.playedBy.join(", ") : "None"
                }</p>
            `;

            charactersSection.appendChild(card);


        })
        .catch(error => {
            console.error('Fetch error:', error);
        });
});


const cookieBanner = document.getElementById("cookieBanner");
const acceptBtn = document.getElementById("acceptCookies");

if (localStorage.getItem("cookiesAccepted")) {
    cookieBanner.classList.add("hidden");
}

acceptBtn.addEventListener("click", () => {
    localStorage.setItem("cookiesAccepted", "true");
    cookieBanner.classList.add("hidden");
});


const burger = document.getElementById("burger");
const nav = document.getElementById("nav");

burger.addEventListener("click", () => {
    nav.classList.toggle("active");
});