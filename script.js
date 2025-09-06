window.onload = function() {
  document.getElementById("btnchange").onclick = function() {
    document.getElementById("myText").innerText = "HALA na bag o ang text!!";
  };

  document.getElementById("btnadd").onclick = function() {
    let myList = document.getElementById("myList");
    let li = myList.querySelector("li");

    if (!li) {
      li = document.createElement("li");
      li.innerText = "SKATEBOARD";
      myList.appendChild(li);
    } else {
      li.innerText = li.innerText === "SKATEBOARD" ? "WOW" : "SKATEBOARD";
    }
  };

  document.getElementById("btnemove").onclick = function() {
    let myList = document.getElementById("myList");
    if (myList) {
      myList.innerHTML = "";
    }
  };
};