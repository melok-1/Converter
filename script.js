const celsius = document.getElementById('celsius');
const fahrenheit = document.getElementById('fahrenheit');
const kelvin = document.getElementById('kelvin');

// Prevent recursive updates
let activeField = null;

function round2(num) {
  return Number(num.toFixed(2));
}

function updateFromCelsius(value) {
  fahrenheit.value = round2(value * 9/5 + 32);
  kelvin.value = round2(value + 273.15);
}

function updateFromFahrenheit(value) {
  const c = (value - 32) * 5/9;
  celsius.value = round2(c);
  kelvin.value = round2(c + 273.15);
}

function updateFromKelvin(value) {
  const c = value - 273.15;
  celsius.value = round2(c);
  fahrenheit.value = round2(c * 9/5 + 32);
}

function handleInput(e) {
  if (activeField) return;
  activeField = e.target.id;

  const val = parseFloat(e.target.value);
  if (isNaN(val)) {
    activeField = null;
    return;
  }

  if (activeField === 'celsius') updateFromCelsius(val);
  if (activeField === 'fahrenheit') updateFromFahrenheit(val);
  if (activeField === 'kelvin') updateFromKelvin(val);

  activeField = null;
}

// Attach real-time input events
celsius.addEventListener('input', handleInput);
fahrenheit.addEventListener('input', handleInput);
kelvin.addEventListener('input', handleInput);
