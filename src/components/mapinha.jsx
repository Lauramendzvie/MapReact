import React, { useEffect, useState } from "react"
import L from "leaflet"
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
 
 
import './mapinha.css'
 
export default function mapinha() {
    const centroInicial = [-22.913933, -47.00000]
    const [posicao, setPosicao] = useState(null)
    const [erro, setErro] = useState("")
 
    useEffect(() => {
        if (!("geolocation" in navigator)) {
            setErro("Seu navegador não tem suporte para geolocalização")
            return
        }
 
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setPosicao({
                    lat: pos.coords.latitude,
                    long: pos.coords.longitude,
                })
            },
            () => {
                setErro("Não foi possivel obter localização")
            },
            {
                enableHighAccuracy: true,
                timeout: 8000,
                maximumAge: 0,
 
            }
        )
    }, [])
 
    // zoom do mapa
    const zoomInicial = posicao ? 15 : 13
 
    return (
        <section className="mapa">
            <h1>Mapaa</h1>
            <p>sua localizacao no mapa</p>
 
            {erro && <div>{erro}</div>}
 
            <MapContainer
                center={posicao ? [posicao.lat, posicao.long] : centroInicial}
                zoom={zoomInicial}
                scrollWheelZoom={true}
                className="mapinha"
            >
                <TileLayer
                    attribution="&copy; OpenStreetMap"
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
 
                {posicao && (
                    <Marker
                        position={[posicao.lat, posicao.long]}
                    >
                        <Popup>Você esta aqui!</Popup>
 
                    </Marker>
                )}
            </MapContainer>
        </section>
    )
}

