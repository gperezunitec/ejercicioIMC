import React, {useEffect, useState} from 'react';
import {IIMC} from "../Models/IIMC.tsx";
import {Button, Text} from 'react-native';

function ImcComponent() {

    const [peso, setPeso] = useState<number>(0)
    const [altura, setAltura] = useState<number>(1)
    const [imc, setImc] = useState(0)
    const [clasificacion, setClasificacion] = useState("Nada")

    function aumentarPeso(){
        setPeso(peso+1);
    }

    function disminuirPeso(){
        setPeso(peso-1);
    }

    function aumentarAltura(){
        setAltura(altura+1);
    }

    function disminuirAltura(){
        setAltura(altura-1);
    }


    function calcularIMC(){
        setImc(peso/(altura*altura));
    }

    useEffect(() => {
        calcularIMC();
    })

    function clasificar(imcValor: number){
        if(imcValor <18.4){
            setClasificacion("Bajo Peso")
        } else if(imcValor < 24.9) {
            setClasificacion("Peso Normal");
        }else if (imcValor < 29.9) {
            setClasificacion("Sobrepeso");
        } else {
            setClasificacion("Obesidad");
        }
    }

    useEffect(() => {
        clasificar(imc)
    }, [imc]);


    return (
        <>
        <Text>Peso:{peso} </Text>
        <Button title="Aumentar Peso" onPress={aumentarPeso}></Button>
        <Button title="Disminuir Peso" onPress={disminuirPeso}></Button>

        <Text>Altura:{altura} </Text>
        <Button title="Aumentar Peso" onPress={aumentarAltura}></Button>
         <Button title="Disminuir Peso" onPress={disminuirAltura}></Button>

         <Text>IMC: {imc}</Text>
         <Text>Clasificacion: {clasificacion}</Text>

        </>
    );
}

export default ImcComponent;