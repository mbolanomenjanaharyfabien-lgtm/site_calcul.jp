function cal_ab(){
    let a = Number(document.getElementById("val_a").value);
    let b = Number(document.getElementById("val_b").value);
    let signe = document.getElementById("val_s").value;
    let resultats;

    if(a ==="" || b ===""){
        alert("veillez entrer la valeur de a et b ");
    }
    else if(signe === "+"){
        resultats = a + b;
    }
    else if(signe === "-"){
        resultats = a - b;
    }
    else if(signe === "*"){
        resultats = a * b;
    }
    else if(signe === "/"){
        resultats = a / b;
    }
    else if(signe === "^"){
        resultats = a ** b;
    }
    else{
        alert("veillez entrer la valeur de a et b et aussi une signe");
    };

    document.getElementById("resultat").value = resultats;
};

function annuler(){
    document.getElementById("val_a").value = "";
    document.getElementById("val_b").value = "";
    document.getElementById("val_s").value = "";
    document.getElementById("resultat").value = "";
    
};

function prem_deg(){
    let a = Number(document.getElementById("a").value);
    let b = Number(document.getElementById("b").value);
    let x;
    let valeur = document.getElementById("resultat_pd");

    if(a < 0 ){
        alert(" X pas des solutions");
    }
    else if (a === 0 ){
        alert("Imposible de une division par 0");
    }
    else if ( a > 0){
         x = ( -b /a);
    }
    else if(a ==="" || b ===""){
        alert("veillez entrer la valeur de a et b ");
    };

    valeur.value = " x = " + x;

    
};

function annul(){
    document.getElementById("a").value = "";
    document.getElementById("b").value = "";
    document.getElementById("resultat_pd").value ="";
};

function second_deg(){
    let a = Number(document.getElementById("x").value);
    let b = Number(document.getElementById("y").value);
    let c = Number(document.getElementById("c").value);
    let deltat = (b**2 - 4 * a * c);
    let x1;
    let x2;

    if(deltat < 0){
        alert("Deltat < 0 ; alors deltat pas des solutions ");
    }
    else if(deltat === 0){
        x1 = x2 =(-b / (2 * a));
        deltat = "solution unique: x1 = x2 = " + x1;
    }
    else if(deltat > 0){
        x1 = ((-b - Math.sqrt(deltat)) / ( 2 * a));
        x2 = ((-b + Math.sqrt(deltat)) / ( 2 * a));

        deltat = " x1 = " + x1 + " \n x2 = " + x2;
    }

    document.getElementById("resultat_sd").value = deltat;

};

function sup(){
        document.getElementById("x").value = "";
        document.getElementById("y").value = "";
        document.getElementById("c").value = "";
        document.getElementById("resultat_sd").value ="";

};




function sommbre(){
    document.body.style.backgroundColor = "black";
    document.body.style.color = "white";
       alert("mode sombre est activée");
};
function claire(){
    document.body.style.backgroundColor = "white";
    document.body.style.color = "black";
    alert("mode claire  est activée");
};





