document.addEventListener("DOMContentLoaded", function () {

    console.log("LinkUp Website Loaded Successfully!");

    const buttons = document.querySelectorAll("button");

    buttons.forEach(button => {
        button.addEventListener("click", function () {
            console.log("Button clicked!");
        });
    });

});
