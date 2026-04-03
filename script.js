const shapeButtons = document.querySelectorAll('.shape-btn');
const shapeTitle = document.getElementById('shapeTitle');
const inputsContainer = document.getElementById('inputsContainer');
const areaForm = document.getElementById('areaForm');
const result = document.getElementById('result');

let selectedShape = 'circulo';

const shapeConfig = {
  circulo: {
    title: 'Círculo',
    fields: [{ name: 'radio', label: 'Radio' }],
  },
  cuadrado: {
    title: 'Cuadrado',
    fields: [
      { name: 'lado1', label: 'Lado 1' },
      { name: 'lado2', label: 'Lado 2' },
      { name: 'lado3', label: 'Lado 3' },
      { name: 'lado4', label: 'Lado 4' },
    ],
  },
  triangulo: {
    title: 'Triángulo',
    fields: [
      { name: 'lado1', label: 'Lado 1' },
      { name: 'lado2', label: 'Lado 2' },
      { name: 'lado3', label: 'Lado 3' },
    ],
  },
  rombo: {
    title: 'Rombo',
    fields: [
      { name: 'diagonalMayor', label: 'Diagonal mayor' },
      { name: 'diagonalMenor', label: 'Diagonal menor' },
      { name: 'lado', label: 'Lado' },
      { name: 'altura', label: 'Altura' },
    ],
  },
};

function renderInputs(shape) {
  const config = shapeConfig[shape];
  shapeTitle.textContent = `Figura: ${config.title}`;

  inputsContainer.innerHTML = '';

  config.fields.forEach((field) => {
    const group = document.createElement('div');
    group.className = 'input-group';

    const label = document.createElement('label');
    label.setAttribute('for', field.name);
    label.textContent = field.label;

    const input = document.createElement('input');
    input.type = 'number';
    input.step = 'any';
    input.min = '0';
    input.id = field.name;
    input.name = field.name;
    input.required = true;

    group.appendChild(label);
    group.appendChild(input);
    inputsContainer.appendChild(group);
  });
}

function parseInput(name) {
  return Number(areaForm.elements[name].value);
}

function calculateArea(shape) {
  if (shape === 'circulo') {
    const radio = parseInput('radio');
    return Math.PI * radio * radio;
  }

  if (shape === 'cuadrado') {
    const lados = [
      parseInput('lado1'),
      parseInput('lado2'),
      parseInput('lado3'),
      parseInput('lado4'),
    ];

    const ladoPromedio = lados.reduce((sum, value) => sum + value, 0) / lados.length;
    return ladoPromedio * ladoPromedio;
  }

  if (shape === 'triangulo') {
    const a = parseInput('lado1');
    const b = parseInput('lado2');
    const c = parseInput('lado3');

    const semiperimetro = (a + b + c) / 2;
    const area = Math.sqrt(
      semiperimetro *
        (semiperimetro - a) *
        (semiperimetro - b) *
        (semiperimetro - c)
    );

    if (Number.isNaN(area)) {
      throw new Error('Los lados ingresados no forman un triángulo válido.');
    }

    return area;
  }

  if (shape === 'rombo') {
    const diagonalMayor = parseInput('diagonalMayor');
    const diagonalMenor = parseInput('diagonalMenor');
    return (diagonalMayor * diagonalMenor) / 2;
  }

  throw new Error('Figura no soportada.');
}

shapeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    selectedShape = button.dataset.shape;
    shapeButtons.forEach((btn) => btn.classList.remove('active'));
    button.classList.add('active');
    result.textContent = 'Resultado: --';
    renderInputs(selectedShape);
  });
});

areaForm.addEventListener('submit', (event) => {
  event.preventDefault();

  try {
    const area = calculateArea(selectedShape);
    result.textContent = `Resultado: ${area.toFixed(2)} unidades²`;
  } catch (error) {
    result.textContent = `Error: ${error.message}`;
  }
});

shapeButtons[0].classList.add('active');
renderInputs(selectedShape);
