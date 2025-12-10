let body = document.body;


function toggleDarkMode() {
    if (body.style.backgroundColor == "black"){
        body.style.color = "black";
        body.style.backgroundColor = "white";
    }else{
        body.style.color = "white";
        body.style.backgroundColor = "black";
    }
    
}
