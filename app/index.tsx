
import useSWR from 'swr';


import FipeScreen from '@/components/FipeScreen';
import { Marca } from '@/models';
import fetcher from '@/services/fetcher';


export default function Index() {

  const { data, error, isLoading } = useSWR<Marca[]>('/carros/marcas', fetcher)


  return <FipeScreen data={data} />


}
