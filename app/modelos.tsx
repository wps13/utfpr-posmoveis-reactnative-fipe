import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import useSWR from 'swr';

import FipeScreen from '@/components/FipeScreen';
import { Modelo } from '@/models';
import fetcher from '@/services/fetcher';


export default function ModelosScreen() {


    const { codigoMarca } = useLocalSearchParams()


    const goNext = (codigo: string) => {
        router.push({
            pathname: '/anos',
            params: { codigoModelo: codigo, codigoMarca: codigoMarca }
        })
    }
    const { data, error, isLoading, mutate } = useSWR<{ modelos: Modelo[] }>(`/carros/marcas/${codigoMarca}/modelos`, fetcher)

    if (error) {
        return <Text>Erro ao buscar dados, tente novamente</Text>
    }

    return <FipeScreen
        data={data?.modelos}
        isLoading={isLoading}
        update={mutate}
        goNext={goNext} />
}
