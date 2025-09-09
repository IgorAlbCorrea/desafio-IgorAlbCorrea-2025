class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] },
    };
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const pessoa1 = brinquedosPessoa1.split(',').map(b => b.trim());
    const pessoa2 = brinquedosPessoa2.split(',').map(b => b.trim());
    const animaisOrdem = ordemAnimais.split(',').map(a => a.trim());

    const lista = [];
    const contadorAnimais = { 1: 0, 2: 0 };

    if (new Set(pessoa1).size !== pessoa1.length || new Set(pessoa2).size !== pessoa2.length) {
      return { erro: 'Brinquedo inválido' };
    }

    for (const animal of animaisOrdem) {
      if (!this.animais[animal]) {
        return { erro: 'Animal inválido' };
      }

      const brinquedosAnimal = this.animais[animal].brinquedos;

      const temTodos = (p) => {
        let index = 0;
        for (let b of p) {
          if (b === brinquedosAnimal[index]) index++;
          if (index === brinquedosAnimal.length) break;
        }
        return index === brinquedosAnimal.length;
      };

      let dono = 'abrigo';

      const pessoa1Valida = contadorAnimais[1] < 3 && (animal === 'Loco' ? pessoa1.length > 0 : temTodos(pessoa1));
      const pessoa2Valida = contadorAnimais[2] < 3 && (animal === 'Loco' ? pessoa2.length > 0 : temTodos(pessoa2));

      if (this.animais[animal].tipo === 'gato') {
        if (pessoa1Valida && !pessoa2Valida) dono = 'pessoa 1';
        else if (!pessoa1Valida && pessoa2Valida) dono = 'pessoa 2';
        else dono = 'abrigo';
      } else {
        if (pessoa1Valida && !pessoa2Valida) dono = 'pessoa 1';
        else if (!pessoa1Valida && pessoa2Valida) dono = 'pessoa 2';
        else dono = 'abrigo';
      }

      if (dono === 'pessoa 1') contadorAnimais[1]++;
      if (dono === 'pessoa 2') contadorAnimais[2]++;

      lista.push(`${animal} - ${dono}`);
    }

    return { lista: lista.sort() };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
