function handleSubmit(event){
    event.preventDefault();

    const inputs = document.querySelectorAll("input , textarea , select");

    inputs.forEach((input) => {
        console.log(input.value)
    })
    alert("Form submitted successfully!");
}


