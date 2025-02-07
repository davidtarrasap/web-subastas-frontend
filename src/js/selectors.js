
document.addEventListener('DOMContentLoaded', function () {
    const regionSelect = document.getElementById('region');
    const citySelect = document.getElementById('city');

    const citysPerRegion = {
        "madrid": ['madrid', 'las rozas', 'pozuelo', 'majadahonda'],
        "galicia": ['santiago', 'coruña', 'vigo', 'ourense'],
        "navarra": ['pamplona', 'tudela', 'estella', 'alsasua'],
        "valencia": ['valencia', 'paterna', 'torrent', 'sagunto'],
        "andalucia": ['sevilla', 'malaga', 'granada', 'cordoba'],
        "LaRioja": ['logroño', 'calahorra', 'lardero', 'haro'],
    }


    regionSelect.addEventListener("change", function() {
        const selectedRegion = regionSelect.value;

        citySelect.innerHTML = '<option value="">Selecciona una ciudad</option>';

        if (citysPerRegion[selectedRegion])
        {
            citysPerRegion[selectedRegion].forEach(city => 
            {
                const option = document.createElement("option");
                option.textContent = city;
                citySelect.appendChild(option);
            });
        }
    });
});

function validateEmail(email)
{
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(email);
}

function validateEmail(password)
{
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
    return passwordRegex.test(password);
}

function passwordConfirmation(password, passwordConfirmation)
{
    return password === passwordConfirmation;
}
