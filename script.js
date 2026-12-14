// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener("click", executarTasca1);

function executarTasca1() {
  let peso = Number(inT1Pes.value);
  let alcada = Number(inT1Alcada.value);
  let imc = peso / (alcada * alcada);
  outT1.textContent = imc.toFixed(2);
  if (imc < 18.5 || imc > 25) {
    outT1.classList.add("alerta-activa");
  } else {
    outT1.classList.remove("alerta-activa");
  }
}

// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)

let personas = 0;

btnT2Entrar.addEventListener("click", entrarTasca2);
btnT2Sortir.addEventListener("click", sortirTasca2);

function entrarTasca2() {
  if (personas < 5) {
    personas++;
  }

  actualizarTasca2();
}

function sortirTasca2() {
  if (personas > 0) {
    personas--;
  }

  actualizarTasca2();
}

function actualizarTasca2() {
  if (personas == 5) {
    outT2.textContent = "AFORAMENT COMPLET";
    outT2.classList.add("alerta-activa");
  } else {
    outT2.textContent = "Persones dins: " + personas + " / 5";
    outT2.classList.remove("alerta-activa");
  }
}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener("click", executarTasca3);
function executarTasca3() {
  let contrasenya = inT3Pass.value;
  let longitud = inT3Pass.value.length;
  if (longitud < 6) {
    outT3.textContent = "Dèbil";
    outT3.style.backgroundColor = "#fee2e2";
  }

  if (longitud < 10 && longitud > 6) {
    outT3.textContent = "Mitjana";
    outT3.style.backgroundColor = "#fef08a";
  }

  if (longitud > 10) {
    outT3.textContent = "Forta";
    outT3.style.backgroundColor = "#dcfce7";
  }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener("click", executarTasca4);

function executarTasca4() {
  let preu = Number(inT4Preu.value);
  let codi = inT4Codi.value.toLowerCase();
  let discount;

  if (preu > 50 && codi == "promo10") {
    discount = 0.2;
    outT4.textContent = preu - preu * discount;
  } else if (preu > 50 || codi == "promo10") {
    discount = 0.1;
    outT4.textContent = preu - preu * discount;
  } else {
    outT4.textContent = preu;
  }
}

// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener("click", executarTasca5);

function executarTasca5() {
    let number= Number(inT5Max.value)
    let i;
    let suma=0;
    for (i=0;i<=number;i++)
        if (i%2==0)
           { suma=suma + i}
   outT5.textContent = suma         
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener("click", executarTasca6);

function executarTasca6() {
    let a = Number(inT6Num.value)
    let multiplicacion;
    let text="";
    for (let i=0;i<=10;i++) 
    {
        multiplicacion = i * a
         if (multiplicacion % 5 === 0) {
            text += a + " x " + i + " = " + multiplicacion + " ⭐<br>";
        } else {
            text +=  a + " x " + i + " = " + multiplicacion + "<br>";
        } 
    } outT6.innerHTML = text

}

// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener("click", executarTasca7);

let oportunidades = 3;

function executarTasca7() {
    const NumFixed = 7;
    let b = Number(inT7Intent.value);

    oportunidades--;

    if (b < NumFixed) {
        outT7.textContent = "El numero secret es mes alt";
    }
    else if (b > NumFixed) {
        outT7.textContent = "El numero secret es mes baix";
    }
    else {
        outT7.textContent = "Has encertat!";
        btnT7.disabled = true;
    }

    if (oportunidades == 0 && b != NumFixed) {
        outT7.textContent = "Se te han acabado las oportunidades";
        btnT7.disabled = true;
    }
}
