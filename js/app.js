let weight = document.getElementById("field1");
let height = document.getElementById("field2");
let weightErr = document.getElementById("field1-err");
let heightErr = document.getElementById("field2-err");
let resBlock = document.getElementById("res");
let resTitle = document.getElementById("res-title");
let descRes = document.getElementById("desc-res");

document.getElementById("calc-btn").addEventListener("click", function () {
    weight.classList.remove("error");
    height.classList.remove("error");
    weightErr.style.display = "none";
    heightErr.style.display = "none";
    resBlock.style.display = "none";

    let w = parseFloat(weight.value.replace(",", "."));
    let h = parseFloat(height.value.replace(",", "."));
    let cor = true;

    if (isNaN(w) || w < 30 || w > 200) {
        weight.classList.add("error");
        weightErr.style.display = "flex";
        cor = false;
    }

    if (isNaN(h) || h < 1.2 || h > 2.2) {
      height.classList.add("error");
      heightErr.style.display = "flex";
      cor = false;
    }

    if (!cor) {
        return;
    }

    let b = w/(h * h);
    let color, text;
    if (b < 18.5) {
        color = "#2a9d8f";
        text = "Subponderal";
    } else if (b < 25) {
        color = "#e9a03b";
        text = "Greutate normală";
    }
    else {
        color = "#c0392b";
        text = "Supraponderal";
    }

    resTitle.textContent = "Indicele de masă corporală: " + b.toFixed(1);
    descRes.textContent = text;
    resBlock.style.backgroundColor = color;
    resBlock.style.display = "flex";
});

document.getElementById("clearBtn").addEventListener("click", function () {
    weight.value = "";
    height.value = "";
    weight.classList.remove("error");
    height.classList.remove("error");
    weightErr.style.display = "none";
    heightErr.style.display = "none";
    resBlock.style.display = "none";
});