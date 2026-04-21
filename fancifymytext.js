function makeBigger()
{   
    alert("Hello, world!");
    document.getElementById("userText").style.fontSize = "24pt"
}

function applyStyle()
{
    var textarea = document.getElementById("userText");
    var fancy = document.getElementById("fancyShmancy");

    if (fancy.checked)
    {
        textarea.style.fontWeight = "bold";
        textarea.style.color = "blue";
        textarea.style.textDecoration = "underline";

    }
    else
    {
        textarea.style.fontWeight = "normal";
        textarea.style.color = "";
        textarea.style.textDecoration = "none";
    }
}

function moo()
{
    var textarea = document.getElementById("userText");
    var text = textarea.value.toUpperCase();
    var parts = text.split(".");
    var result = parts.join("-Moo.")
    textarea.value = result.trim();
}