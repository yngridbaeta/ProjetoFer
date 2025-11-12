import { useState, useEffect, useRef } from "react";
import { useNavigate } from 'react-router-dom';  // Importe o useNavigate do React Router
import styles from '../Style/camera.module.css';

export function Camera({ onFotoTirada }) {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);
    const [foto, setFoto] = useState(null);
    const navigate = useNavigate(); // Cria a função de navegação

    // Inicializa a câmera
    useEffect(() => {
        iniciarCamera();
    }, []);

    const iniciarCamera = async () => {
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (error) {
            console.error("Falha de comunicação com a câmera", error);
        }
    };

    const tirarFoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const imagem = canvas.toDataURL("image/png");
        setFoto(imagem);

        if (onFotoTirada) {
            onFotoTirada(imagem); // Permite a comunicação com as props
        }
    };

    const reiniciar = () => {
        setFoto(null);
        iniciarCamera();
    };

    // Função para fechar a câmera e redirecionar
    const fechar = () => {
        navigate('/dsgo');  // Redireciona para a página inicial (ou qualquer outra rota que você queira)
    };

    return (
        <section className={styles.container}>
            <button className={styles.closeButton} onClick={fechar}>X</button>
            <h2>Captura da câmera</h2>
            <div>
                {!foto ? (
                    <video ref={videoRef} autoPlay playsInline aria-label="fluxo de câmera" />
                ) : (
                    <img src={foto} alt="foto capturada" />
                )}
            </div>
            <div>
                {!foto ? (
                    <button onClick={tirarFoto}>Tirar foto</button>
                ) : (
                    <button onClick={reiniciar}>Nova foto</button>
                )}
            </div>

            <canvas ref={canvasRef} style={{ display: "none" }}></canvas>
        </section>
    );
}
