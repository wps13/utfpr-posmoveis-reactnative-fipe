import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import useSWR from 'swr';

import FipeScreen from '@/components/FipeScreen';
import { Ano } from '@/models';
import fetcher from '@/services/fetcher';


export default function AnosScreen() {


    const { codigoModelo, codigoMarca } = useLocalSearchParams()


    const goNext = (codigo: string) => {
        router.push({
            pathname: '/veiculo',
            params: { codigoModelo, codigoMarca, codigoAno: codigo }
        })
    }

    const { data, error, isLoading, mutate } = useSWR<Ano[]>(`/carros/marcas/${codigoMarca}/modelos/${codigoModelo}/anos`, fetcher)

    if (error) {
        return <Text>Erro ao buscar dados, tente novamente</Text>
    }

    return <FipeScreen
        data={data}
        isLoading={isLoading}
        update={mutate}
        goNext={goNext} />
}
