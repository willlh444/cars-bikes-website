document.addEventListener("DOMContentLoaded", function() {
  var form = document.getElementById("choiceForm");
  var output = document.getElementById("output");

  form.addEventListener("submit", function(e) {
    e.preventDefault();
    var choice = document.querySelector("input[name='vehicle']:checked");

    if (choice) {
      if (choice.value === "Cars") {
        output.textContent = "Awesome! cars and safe and practical";
      } else if (choice.value === "Motorbikes") {
        output.textContent = "great! motorbikes are fun and fast";
      }
    } else {
      output.textContent = "Please select one option.";
    }
  });
});
