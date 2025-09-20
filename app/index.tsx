import { router } from 'expo-router';
import useSWR from 'swr';

import FipeScreen from '@/components/FipeScreen';
import { Marca } from '@/models';
import fetcher from '@/services/fetcher';


export default function Index() {

  const { data, error, isLoading, mutate } = useSWR<Marca[]>('/carros/marcas', fetcher)

  const goNext = (codigo: string) => {
    router.push({
      pathname: '/modelos',
      params: { codigoModelo: codigo }
    })
  }

  return <FipeScreen
    data={data}
    isLoading={isLoading}
    update={mutate}
    goNext={goNext} />
}
