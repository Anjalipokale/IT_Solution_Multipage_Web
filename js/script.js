document.addEventListener("DOMContentLoaded", function () {

  const counters = document.querySelectorAll(".counter-box h2");

  counters.forEach((counter) => {

    const targetText = counter.innerText;

    // skip 24/7

    if(targetText === "24/7"){
      return;
    }

    const target = parseInt(targetText);

    let count = 0;

    const updateCounter = () => {

      count++;

      counter.innerText = count + "+";

      if(count < target){

        setTimeout(updateCounter, 10);

      }

    };

    updateCounter();

  });

});