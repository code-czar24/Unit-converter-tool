const conversionData = {
    length: {
        units: ['meter', 'kilometer', 'centimeter', 'millimeter', 'mile', 'yard', 'foot', 'inch'],
        toBase: {
            meter: 1,
            kilometer: 1000,
            centimeter: 0.01,
            millimeter: 0.001,
            mile: 1609.34,
            yard: 0.9144,
            foot: 0.3048,
            inch: 0.0254
        }
    },
    weight: {
        units: ['kilogram', 'gram', 'milligram', 'pound', 'ounce', 'ton'],
        toBase: {
            kilogram: 1,
            gram: 0.001,
            milligram: 0.000001,
            pound: 0.453592,
            ounce: 0.0283495,
            ton: 1000
        }
    },
    temperature: {
        units: ['celsius', 'fahrenheit', 'kelvin'],
        special: true
    },
    volume: {
        units: ['liter', 'milliliter', 'gallon', 'quart', 'pint', 'cup', 'fluid ounce'],
        toBase: {
            liter: 1,
            milliliter: 0.001,
            gallon: 3.78541,
            quart: 0.946353,
            pint: 0.473176,
            cup: 0.236588,
            'fluid ounce': 0.0295735
        }
    },
    time: {
        units: ['second', 'minute', 'hour', 'day', 'week', 'month', 'year'],
        toBase: {
            second: 1,
            minute: 60,
            hour: 3600,
            day: 86400,
            week: 604800,
            month: 2592000,
            year: 31536000
        }
    }
};

function populateUnits(category) {
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const units = conversionData[category].units;

    fromUnit.innerHTML = '';
    toUnit.innerHTML = '';

    units.forEach(unit => {
        fromUnit.innerHTML += '<option value="' + unit + '">' + unit.charAt(0).toUpperCase() + unit.slice(1) + '</option>';
        toUnit.innerHTML += '<option value="' + unit + '">' + unit.charAt(0).toUpperCase() + unit.slice(1) + '</option>';
    });

    toUnit.selectedIndex = 1;
}

function changeCategory() {
    const category = document.getElementById('category').value;
    populateUnits(category);
    document.getElementById('inputValue').value = '';
    document.getElementById('result').textContent = '-';
}

function swapUnits() {
    const fromUnit = document.getElementById('fromUnit');
    const toUnit = document.getElementById('toUnit');
    const inputValue = document.getElementById('inputValue');
    const result = document.getElementById('result');

    const tempValue = fromUnit.value;
    fromUnit.value = toUnit.value;
    toUnit.value = tempValue;

    if (result.textContent !== '-' && result.textContent !== 'Invalid input') {
        const tempInput = inputValue.value;
        inputValue.value = result.textContent;
        convert();
    }
}

function convertTemperature(value, from, to) {
    let celsius;
    
    if (from === 'celsius') {
        celsius = value;
    } else if (from === 'fahrenheit') {
        celsius = (value - 32) * 5/9;
    } else {
        celsius = value - 273.15;
    }

    if (to === 'celsius') return celsius;
    if (to === 'fahrenheit') return (celsius * 9/5) + 32;
    return celsius + 273.15;
}

function convert() {
    const category = document.getElementById('category').value;
    const fromUnit = document.getElementById('fromUnit').value;
    const toUnit = document.getElementById('toUnit').value;
    const inputValue = parseFloat(document.getElementById('inputValue').value);
    const resultElement = document.getElementById('result');

    if (isNaN(inputValue)) {
        resultElement.textContent = 'Invalid input';
        return;
    }

    let result;

    if (category === 'temperature') {
        result = convertTemperature(inputValue, fromUnit, toUnit);
    } else {
        const data = conversionData[category];
        const baseValue = inputValue * data.toBase[fromUnit];
        result = baseValue / data.toBase[toUnit];
    }

    resultElement.textContent = result.toFixed(6).replace(/\.?0+$/, '');
}

document.getElementById('inputValue').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        convert();
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    populateUnits('length');
});
