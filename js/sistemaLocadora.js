class Veiculo {
  #diaria;

  constructor(marca, modelo, diaria) {
    this.marca = marca;
    this.modelo = modelo;
    this.#diaria = diaria;
  }

  descricao() {
    return this.marca + ' ' + this.modelo;
  }

  calcularAluguel(dias) {
    return this.#diaria * dias;
  }

  getDiaria() {
    return this.#diaria;
  }
}

class Carro extends Veiculo {
  constructor(marca, modelo, diaria, portas) {
    super(marca, modelo, diaria);
    this.portas = portas;
  }

  descricao() {
    return super.descricao() + ' - ' + this.portas + ' portas';
  }

  calcularAluguel(dias) {
    return this.getDiaria() * dias + 50;
  }
}

class Moto extends Veiculo {
  constructor(marca, modelo, diaria, cilindradas) {
    super(marca, modelo, diaria);
    this.cilindradas = cilindradas;
  }

  descricao() {
    return super.descricao() + ' - ' + this.cilindradas + ' cilindradas';
  }

  calcularAluguel(dias) {
    return this.getDiaria() * dias * 0.9;
  }
}

class Locadora {
  constructor() {
    this.veiculos = [];
  }

  adicionarVeiculo(veiculo) {
    this.veiculos.push(veiculo);
  }

  listarVeiculos() {
    this.veiculos.forEach((veiculo) => {
      console.log(veiculo.descricao() + ' - Diária: R$ ' + veiculo.getDiaria());
    });
  }

  calcularTotal(dias) {
    let total = 0;
    this.veiculos.forEach((veiculo) => {
      total += veiculo.calcularAluguel(dias);
    });
    return total;
  }

  removerVeiculo(modelo) {
    let novaLista = [];
    this.veiculos.forEach((veiculo) => {
      if (veiculo.modelo !== modelo) {
        novaLista.push(veiculo);
      }
    });
    this.veiculos = novaLista;
  }
}

let locadora = new Locadora();

let carro = new Carro('Honda', 'Civic', 150, 4);
let moto = new Moto('Honda', 'CB 500', 80, 500);

locadora.adicionarVeiculo(carro);
locadora.adicionarVeiculo(moto);

console.log('Veículos cadastrados:');
locadora.listarVeiculos();

console.log('');
console.log('Aluguel do carro por 3 dias: R$ ' + carro.calcularAluguel(3));
console.log('Aluguel da moto por 3 dias: R$ ' + moto.calcularAluguel(3));
console.log('Total da locadora para 3 dias: R$ ' + locadora.calcularTotal(3));

console.log('');
locadora.removerVeiculo('CB 500');
console.log('Veículos após remoção:');
locadora.listarVeiculos();
