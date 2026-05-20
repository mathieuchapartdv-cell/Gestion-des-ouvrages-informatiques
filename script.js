let options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
};

let booksList = new Array();
let authorsList = new Array();
let categoriesList = new Array();

document.addEventListener("DOMContentLoaded", function () {
    jSonOnLoad();

    document.getElementById("listAuthors").addEventListener("change", ChargeByAuthor);
    document.getElementById("listCategories").addEventListener("change", ChargeByCategorie);
    document.getElementById("searchInput").addEventListener("input", SearchBook);


});

function jSonOnLoad() {
    fetch("books.json")
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            createLists(data);
        });
}


function createLists(data) {
    for (let x = 0; x < data.length; x++) {
        let book = data[x];

        booksList.push(book);

        for (let y = 0; y < book.authors.length; y++) {
            let author = book.authors[y];

            if (authorsList.indexOf(author) == -1) {
                authorsList.push(author);
            }
        }

        for (let z = 0; z < book.categories.length; z++) {
            let categorie = book.categories[z];

            if (categoriesList.indexOf(categorie) == -1) {
                categoriesList.push(categorie);
            }
        }
    }
    authorsList.sort();
    booksList.sort();
    categoriesList.sort();

    for (let x = 0; x < authorsList.length; x++) {
        let option = document.createElement("option");
        option.value = authorsList[x];
        option.innerText = authorsList[x];
        document.getElementById("listAuthors").appendChild(option);
    }

    for (let c = 0; c < categoriesList.length; c++) {
        let option = document.createElement("option");
        option.value = categoriesList[c];
        option.innerText = categoriesList[c];
        document.getElementById("listCategories").appendChild(option);
    }

    showBooks(booksList);
}


function showBooks(List) {
    let preview = document.getElementById("booksList");
    preview.innerHTML = "";

    for (let y = 0; y < List.length; y++) {
        let bookDiv = document.createElement("div");
        bookDiv.setAttribute("class", "card");

        if (List[y].thumbnailUrl == undefined || List[y].thumbnailUrl == null) {
            List[y].thumbnailUrl = "https://p1.storage.canalblog.com/14/48/1145642/91330992_o.png";
        }

        let title;
        if (List[y].title.length > 14) {
            title = List[y].title.substring(0, 13) + "(...)";
        } else {
            title = List[y].title;
        }


        let ISBN;
        ISBN = "ISBN : " + List[y].isbn;


        let nbpage
        if (List[y].pageCount == 0 || List[y].pageCount == undefined || List[y].pageCount == null) {
            nbpage = "Nombre de page indisponible";
        } else {
            nbpage = "Nombre de page : " + List[y].pageCount;
        }


        let description;
        let descriptionShort;

        if (
            List[y].shortDescription == undefined || List[y].shortDescription == null) {
            description = "Pas de description"
            descriptionShort = "Pas de description";
        } else {


            if (List[y].shortDescription.length > 30) {
                description = List[y].shortDescription.substring(0, 30) + "(...)";
                shortDescription = List[y].shortDescription;
            } else {
                description = List[y].shortDescription;
                shortDescription = List[y].shortDescription;
            }
        }

        let datePubli;

        try {
            datePubli = new Date(List[y].publishedDate.dt_txt).toLocaleDateString(
                "fr-FR",
                options,
            );
        } catch (error) {
            datePubli = "Pas de date de publication";
        }

        bookDiv.innerHTML =
            '<img src ="' + List[y].thumbnailUrl + '" class="card-img-top" alt="' + List[y].title + '">'
            + '<h4 class="card-title booktitle"> <span class="infobulle" title="' + List[y].title + '">' + title + '</span></h4>'
            + '<h6>' + nbpage + '</h6>'
            + '<h6>' + ISBN + '</h6>'
            + '<p class="card-text small text-muted">' + datePubli + '</p>'
            + '<p class="carousel-text small flex-grow-1"> <span class="infobulle" title="' + List[y].shortDescription + '">' + description + '</span></p>';

        preview.appendChild(bookDiv);
    }
}


function ChargeByAuthor() {
    let e = document.getElementById("listAuthors");
    let strAuthor = e.options[e.selectedIndex].text;
    let authorBooksList = new Array();

    document.getElementById("listCategories").selectedIndex = 0;


    if (strAuthor == "") {
        showBooks(booksList);
    } else {
        for (let x = 0; x < booksList.length; x++) {
            let bookAuthors = booksList[x];

            if (bookAuthors.authors.indexOf(strAuthor) != -1) {
                authorBooksList.push(bookAuthors);
            }
        }
        showBooks(authorBooksList);
    }
}


function ChargeByCategorie() {
    let e = document.getElementById("listCategories");
    let strCategorie = e.options[e.selectedIndex].text;
    let categorieBooksList = new Array();

    document.getElementById("listAuthors").selectedIndex = 0;


    if (strCategorie == "") {
        showBooks(booksList);
    } else {
        for (let x = 0; x < booksList.length; x++) {
            let bookCategories = booksList[x];

            if (bookCategories.categories.indexOf(strCategorie) != -1) {
                categorieBooksList.push(bookCategories)
            }
        }
        showBooks(categorieBooksList);
    }
}

function SearchBook() {
    let e = document.getElementById("searchInput");
    let strBook = e.value.toLowerCase();

    let choiceBookList = new Array();

    if (strBook == "") {
        showBooks(booksList);
    } else {
        for (let x = 0; x < booksList.length; x++) {
            let bookChoice = booksList[x];

            if (bookChoice.title.toLowerCase().indexOf(strBook) != -1) {
                choiceBookList.push(bookChoice)
            }
        }
        showBooks(choiceBookList)
    }

}