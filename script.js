function converterTemperatura() {
    var valor = document.getElementById("valorTemperatura").value;
    var de = document.getElementById("de").value;
    var para = document.getElementById("para").value;
    var resultado = 0;
  
    valor = Number(valor); // transforma para número
  
    if (de === para) {
      resultado = valor;
    }
  
    // Celsius para...
    if (de === "celsius" && para === "fahrenheit") {
      resultado = (valor * 9/5) + 32;
    }
    if (de === "celsius" && para === "kelvin") {
      resultado = valor + 273.15;
    }
  
    // Fahrenheit para...
    if (de === "fahrenheit" && para === "celsius") {
      resultado = (valor - 32) * 5/9;
    }
    if (de === "fahrenheit" && para === "kelvin") {
      resultado = (valor - 32) * 5/9 + 273.15;
    }
  
    // Kelvin para...
    if (de === "kelvin" && para === "celsius") {
      resultado = valor - 273.15;
    }
    if (de === "kelvin" && para === "fahrenheit") {
      resultado = (valor - 273.15) * 9/5 + 32;
    }
  
    document.getElementById("resultado").innerText =
      valor + " " + de + " = " + resultado.toFixed(2) + " " + para;
  }
  