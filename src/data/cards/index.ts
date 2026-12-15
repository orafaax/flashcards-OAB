import type { CardBruto } from '../revisao';
import { etica1 } from './etica1';
import { etica2 } from './etica2';
import { etica3 } from './etica3';
import { etica4 } from './etica4';
import { constitucional1 } from './constitucional1';
import { constitucional2 } from './constitucional2';
import { civil1 } from './civil1';
import { civil2 } from './civil2';
import { procCivil1 } from './proccivil1';
import { procCivil2 } from './proccivil2';
import { penal1 } from './penal1';
import { penal2 } from './penal2';
import { procPenal1 } from './procpenal1';
import { procPenal2 } from './procpenal2';
import { trabalho1 } from './trabalho1';
import { trabalho2 } from './trabalho2';
import { procTrabalho1 } from './proctrabalho1';
import { procTrabalho2 } from './proctrabalho2';
import { administrativo1 } from './administrativo1';
import { administrativo2 } from './administrativo2';
import { tributario1 } from './tributario1';
import { tributario2 } from './tributario2';
import { empresarial1 } from './empresarial1';
import { humanos1, eca1, consumidor1, ambiental1, internacional1 } from './menores1';
import { filosofia1, eleitoral1, financeiro1, previdenciario1 } from './menores2';

// Cards acrescentados depois da primeira versão, por disciplina. Mesma regra:
// sempre no fim da lista, sem reordenar (o id vem da posição).
export const EXTRAS: Record<string, CardBruto[]> = {
  etica: [...etica1, ...etica2, ...etica3, ...etica4],
  constitucional: [...constitucional1, ...constitucional2],
  civil: [...civil1, ...civil2],
  'proc-civil': [...procCivil1, ...procCivil2],
  penal: [...penal1, ...penal2],
  'proc-penal': [...procPenal1, ...procPenal2],
  trabalho: [...trabalho1, ...trabalho2],
  'proc-trabalho': [...procTrabalho1, ...procTrabalho2],
  administrativo: [...administrativo1, ...administrativo2],
  tributario: [...tributario1, ...tributario2],
  empresarial: empresarial1,
  humanos: humanos1,
  eca: eca1,
  consumidor: consumidor1,
  ambiental: ambiental1,
  internacional: internacional1,
  filosofia: filosofia1,
  eleitoral: eleitoral1,
  financeiro: financeiro1,
  previdenciario: previdenciario1,
};
