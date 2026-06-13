function checkSearch(){

    let name =
    document.getElementById("searchBox")
    .value
    .toLowerCase();

    if(name === "ayesha"){

        alert(
        "ummm acha ji ❤️\n\nNow search for the person who means the most to Ayesha."
        );

    }

else if(name === "aqheel"){

    window.location.href = "loading.html";

}

    else{

        alert(
        "No results found ❤️"
        );

    }

}