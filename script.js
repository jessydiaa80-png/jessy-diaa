let result = document.getElementById("result");

function appendValue(value) {
  result.value += value;
}

function clearResult() {
  result.value = "";
}

function deleteLast() {
  result.value = result.value.slice(0, -1);
}

function calculate() {

  if (result.value == "") {
    result.value = "Empty";
  }

  else {
    result.value = eval(result.value);
  }

}