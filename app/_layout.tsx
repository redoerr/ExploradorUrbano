import * as Location from 'expo-location';
import { Stack } from "expo-router";
import { createContext, useContext, useEffect, useState } from 'react';


interface FotoContextType {
  fotos: string[];
  descricao: string[];
  local: Location.LocationObjectCoords[];
  ULocal: Location.LocationObjectCoords | undefined;
  adicionarFoto: (uri: string) => void;
  salvarDescricaoFoto: (desc: string) => void;
  salvarLocalFoto: (loc: Location.LocationObjectCoords) => void;
}

const FotoContext = createContext<FotoContextType>({
  fotos: [],
  descricao: [],
  local: [],
  ULocal: undefined,
  adicionarFoto: () => {},
  salvarDescricaoFoto: () => {},
  salvarLocalFoto: () => {},
});

export function useFotos() {
  return useContext(FotoContext);
}

export default function RootLayout() {
  const [fotos, setFotos] = useState<string[]>([]);
  const [descricao, setDescricao] = useState<string[]>([]);
  const [local, setLocal] = useState<Location.LocationObjectCoords[]>([]);
  const [ULocal, setULocal] = useState<Location.LocationObjectCoords>();

  const adicionarFoto = (uri: string) => {
    setFotos((prev) => [...prev, uri]);
  };
  const salvarDescricaoFoto = (desc: string) => {
    setDescricao((prev) => [...prev, desc]);
  }
  const salvarLocalFoto = (loc: Location.LocationObjectCoords) => {
    setLocal((prev) => [...prev, loc]);
  }
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let loc = await Location.getCurrentPositionAsync({});
      setULocal(loc.coords);
    })();
  }, []);
  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') return;

      let loc = await Location.getCurrentPositionAsync({});
      setLocal((prev) => [...prev, loc.coords])
    })();
  }, []);
  return <FotoContext.Provider value={{ fotos, adicionarFoto, descricao, salvarDescricaoFoto, local, salvarLocalFoto, ULocal}}>
    <Stack />
  </FotoContext.Provider>;
}
