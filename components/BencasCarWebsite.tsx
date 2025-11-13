import React, { useState, useEffect } from "react";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Car,
  DollarSign,
  FileCheck,
  Shield,
  ChevronRight,
  Search,
  Filter
} from "lucide-react";

export default function BencasCarWebsite() {
  const [showCar, setShowCar] = useState(true);
  const [activeService, setActiveService] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [openModal, setOpenModal] = useState<string | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowCar(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  const services = [
    { icon: Car, title: "Compra de Veículos", desc: "Compramos seu carro com a melhor avaliação do mercado" },
    { icon: DollarSign, title: "Venda de Veículos", desc: "Carros seminovos selecionados e revisados" },
    { icon: FileCheck, title: "Troca", desc: "Facilitamos a troca do seu veículo" },
    { icon: Shield, title: "Financiamento", desc: "Parcelamento facilitado com as melhores taxas" }
  ];

  const featuredVehicles = [
    {
      name: "2022 Honda City Touring",
      model: "Honda City Touring 2022",
      desc: "Sedan premium com tecnologia de ponta. Motor 1.5 aspirado, câmbio CVT, bancos em couro, central multimídia completa, câmera de ré. O sedan mais completo da categoria!",
      price: "R$ 95.000",
      images: [
        "https://i.ibb.co/yc6nhxSG/image1.jpg",
        "https://i.ibb.co/chZhJ5tv/image2.jpg",
        "https://i.ibb.co/cSWGjxXL/image3.jpg"
      ],
      km: "Com passagem",
      fuel: "Gasolina",
      transmission: "Automático CVT",
      color: "Branco",
      year: "2022",
      features: ["Bancos em Couro", "Central Multimídia", "Câmera de Ré", "Sensor de Estacionamento", "Ar Digital"]
    },
    {
      name: "2024 Hyundai HB20",
      model: "Hyundai HB20 2024",
      desc: "Praticamente zero km! Motor 1.0, ar-condicionado, direção elétrica, vidros e travas elétricas, central multimídia. Perfeito para cidade!",
      price: "R$ 62.000",
      images: [
        "https://i.ibb.co/wr22R8pJ/image1.jpg",
        "https://i.ibb.co/MkybRC4W/image2.jpg"
      ],
      km: "Com passagem",
      fuel: "Flex",
      transmission: "Manual",
      color: "Branco/Amarelo",
      year: "2024",
      features: ["Ar-condicionado", "Direção Elétrica", "Vidros Elétricos", "Central Multimídia", "Bluetooth"]
    },
    {
      name: "2016 Honda Civic LXR",
      model: "Honda Civic LXR 2016 - 5ª Geração com GNV",
      desc: "A lendária 5ª geração do Civic! Motor 2.0, câmbio automático, GNV 5ª geração, completo com bancos em couro, ar digital, multimídia. Muito bem conservado!",
      price: "R$ 75.999",
      images: [
        "https://i.ibb.co/cXy6k8bP/image1.jpg",
        "https://i.ibb.co/d4nwyd4X/image2.jpg"
      ],
      km: "85.000 km",
      fuel: "GNV (Gás + Gasolina)",
      transmission: "Automático",
      color: "Branco",
      year: "2016",
      features: ["Bancos em Couro", "Ar Digital", "Rodas de Liga", "Multimídia", "GNV 5ª Geração"]
    }
  ];

  const allVehicles = [
    ...featuredVehicles,
    {
      name: "2022 Fiat Mobi",
      model: "Fiat Mobi 2022",
      desc: "Compacto perfeito para cidade! Motor 1.0, econômico, direção elétrica, ar-condicionado, vidros e travas elétricas. Ótimo estado de conservação!",
      price: "R$ 49.999",
      images: [
        "https://i.ibb.co/CsWS2gYW/image1.jpg",
        "https://i.ibb.co/Rp8QHrQ8/image2.jpg"
      ],
      km: "18.000 km",
      fuel: "Flex",
      transmission: "Manual",
      color: "Amarelo",
      year: "2022",
      features: ["Ar-condicionado", "Direção Elétrica", "Vidros Elétricos", "Econômico", "IPVA 2024 Pago"]
    },
    {
      name: "2015 Ford Ka SE",
      model: "Ford Ka SE 1.5 Manual 2015",
      desc: "Hatch confiável e econômico! Motor 1.5, ar-condicionado, direção hidráulica, completo. Perfeito para quem busca economia e praticidade!",
      price: "R$ 36.999",
      images: [
        "https://i.ibb.co/TD370wwg/image1.jpg",
        "https://i.ibb.co/CNjbGst/image2.jpg"
      ],
      km: "95.000 km",
      fuel: "Flex",
      transmission: "Manual",
      color: "Branco",
      year: "2015",
      features: ["Ar-condicionado", "Direção Hidráulica", "Vidros Elétricos", "Som Automotivo", "Econômico"]
    },
    {
      name: "2020 Fiat Fiorino",
      model: "Fiat Fiorino 1.4 2020 Completa",
      desc: "Utilitário versátil para trabalho! Motor 1.4, ar-condicionado, direção hidráulica, baú refrigerado. Ideal para entregas e autônomos!",
      price: "R$ 65.000",
      images: [
        "https://i.ibb.co/99wyQRcg/image1.jpg",
        "https://i.ibb.co/5XxnLqc3/image2.jpg",
        "https://i.ibb.co/YFHc4rzj/image3.jpg",
        "https://i.ibb.co/c9zZtTQ/image4.jpg"
      ],
      km: "Com passagem",
      fuel: "Flex",
      transmission: "Manual",
      color: "Branco",
      year: "2020",
      features: ["Baú Refrigerado", "Ar-condicionado", "Direção Hidráulica", "Completa", "Ótimo para Trabalho"]
    }
  ];

  if (showCar) {
    return (
      <div className="fixed inset-0 bg-black overflow-hidden">
        {/* Road Background */}
        <div className="absolute inset-0 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900"></div>

        {/* Road Lines Animation */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="road-lines"></div>
        </div>

        {/* City Lights */}
        <div className="absolute top-20 left-0 right-0 flex justify-around">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-8 bg-yellow-400 animate-pulse"
              style={{
                animationDelay: `${i * 0.1}s`,
                opacity: Math.random() * 0.5 + 0.3
              }}
            ></div>
          ))}
        </div>

        {/* Car Container */}
        <div className="relative h-full flex items-center justify-center">
          <div className="car-container">
            {/* Car Body */}
            <div className="car">
              {/* Headlights */}
              <div className="headlight-left"></div>
              <div className="headlight-right"></div>

              {/* Light Beams */}
              <div className="light-beam-left"></div>
              <div className="light-beam-right"></div>

              {/* Car Main Body */}
              <div className="car-body">
                <div className="car-top"></div>
                <div className="car-window"></div>
                <div className="car-hood"></div>
              </div>

              {/* Wheels */}
              <div className="wheel wheel-front"></div>
              <div className="wheel wheel-back"></div>
            </div>
          </div>

          {/* Speed Lines */}
          <div className="speed-lines">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="speed-line"
                style={{
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>

          {/* Welcome Text */}
          <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-center welcome-text">
            <div className="text-yellow-400 text-6xl font-bold mb-4">BEM-VINDO</div>
            <div className="text-white text-3xl">NOVA IGUAÇU - RJ</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gray-800">
          <div className="progress-bar"></div>
        </div>

        <style jsx>{`
          @keyframes carSlide {
            0% {
              transform: translateX(-200vw) scale(0.5);
              opacity: 0;
            }
            30% {
              transform: translateX(-50vw) scale(0.8);
              opacity: 1;
            }
            60% {
              transform: translateX(0) scale(1);
              opacity: 1;
            }
            80% {
              transform: translateX(20vw) scale(1.1);
              opacity: 1;
            }
            100% {
              transform: translateX(150vw) scale(1.3);
              opacity: 0;
            }
          }

          @keyframes roadLines {
            0% { transform: translateY(0); }
            100% { transform: translateY(100px); }
          }

          @keyframes headlightBlink {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.3; }
          }

          @keyframes lightBeam {
            0%, 100% { opacity: 0.8; }
            50% { opacity: 0.4; }
          }

          @keyframes speedLine {
            0% {
              transform: translateX(100vw);
              opacity: 0;
            }
            50% {
              opacity: 1;
            }
            100% {
              transform: translateX(-100vw);
              opacity: 0;
            }
          }

          @keyframes wheelSpin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(1080deg); }
          }

          @keyframes progressBar {
            0% { width: 0%; }
            100% { width: 100%; }
          }

          @keyframes fadeInUp {
            0% {
              opacity: 0;
              transform: translate(-50%, 20px);
            }
            100% {
              opacity: 1;
              transform: translate(-50%, 0);
            }
          }

          .road-lines {
            position: absolute;
            width: 100%;
            height: 200%;
            background: repeating-linear-gradient(
              to bottom,
              transparent 0px,
              transparent 40px,
              yellow 40px,
              yellow 80px
            );
            animation: roadLines 1s linear infinite;
            opacity: 0.3;
          }

          .car-container {
            animation: carSlide 2.5s ease-in-out;
          }

          .car {
            position: relative;
            width: 200px;
            height: 100px;
          }

          .car-body {
            position: absolute;
            width: 180px;
            height: 60px;
            background: linear-gradient(to bottom, #1a1a1a 0%, #000 100%);
            border-radius: 10px 40px 10px 10px;
            bottom: 20px;
            left: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.5);
          }

          .car-top {
            position: absolute;
            width: 80px;
            height: 40px;
            background: linear-gradient(to bottom, #2a2a2a 0%, #1a1a1a 100%);
            border-radius: 10px 20px 0 0;
            top: -30px;
            left: 50px;
          }

          .car-window {
            position: absolute;
            width: 60px;
            height: 25px;
            background: linear-gradient(to bottom, #1e3a8a 0%, #1e40af 100%);
            border-radius: 5px 10px 0 0;
            top: -25px;
            left: 55px;
            opacity: 0.7;
          }

          .car-hood {
            position: absolute;
            width: 40px;
            height: 10px;
            background: #333;
            right: 5px;
            top: 20px;
            border-radius: 5px;
          }

          .headlight-left, .headlight-right {
            position: absolute;
            width: 15px;
            height: 15px;
            background: radial-gradient(circle, #ffff00 0%, #fbbf24 50%, transparent 70%);
            border-radius: 50%;
            bottom: 30px;
            animation: headlightBlink 0.3s infinite;
            box-shadow: 0 0 20px #ffff00;
          }

          .headlight-left {
            right: 10px;
          }

          .headlight-right {
            right: 30px;
            animation-delay: 0.15s;
          }

          .light-beam-left, .light-beam-right {
            position: absolute;
            width: 150px;
            height: 40px;
            background: linear-gradient(to right, rgba(255,255,0,0.3) 0%, transparent 100%);
            bottom: 20px;
            animation: lightBeam 0.5s infinite;
            filter: blur(5px);
          }

          .light-beam-left {
            right: -145px;
            transform: skewY(-2deg);
          }

          .light-beam-right {
            right: -140px;
            transform: skewY(2deg);
            animation-delay: 0.25s;
          }

          .wheel {
            position: absolute;
            width: 35px;
            height: 35px;
            background: radial-gradient(circle, #1a1a1a 0%, #000 40%, #fbbf24 40%, #fbbf24 50%, #000 50%);
            border-radius: 50%;
            bottom: 5px;
            animation: wheelSpin 0.5s linear infinite;
            box-shadow: 0 5px 10px rgba(0,0,0,0.5);
          }

          .wheel-front {
            right: 20px;
          }

          .wheel-back {
            left: 20px;
          }

          .speed-lines {
            position: absolute;
            inset: 0;
            overflow: hidden;
          }

          .speed-line {
            position: absolute;
            width: 100px;
            height: 3px;
            background: linear-gradient(to right, transparent 0%, #fbbf24 50%, transparent 100%);
            animation: speedLine 0.8s linear infinite;
          }

          .progress-bar {
            height: 100%;
            background: linear-gradient(to right, #fbbf24 0%, #f59e0b 100%);
            animation: progressBar 2.5s ease-in-out;
          }

          .welcome-text {
            animation: fadeInUp 1s ease-out 1.2s both;
          }
        `}</style>

        {/* Engine Sound Effect Simulation */}
        <div className="sr-only">VROOOOM! 🏎️💨</div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header */}
      <header className="bg-black text-white sticky top-0 z-50 shadow-lg">
        <div className="bg-yellow-400 text-black py-2">
          <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center text-sm gap-4">
            <div className="flex items-center gap-2">
              <Phone size={16} />
              <span>(21) 98310-1476 / 97985-4774</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} />
              <span>Nova Iguaçu - RJ</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={16} />
              <span>Seg-Sex: 9h-18h | Sáb: 9h-13h</span>
            </div>
          </div>
        </div>

        <nav className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-3xl font-bold">
              <span className="text-yellow-400">BENÇAS</span> CAR
            </div>
            <div className="hidden md:flex gap-8">
              <a href="#inicio" className="hover:text-yellow-400 transition">Início</a>
              <a href="#servicos" className="hover:text-yellow-400 transition">Serviços</a>
              <a href="#destaque" className="hover:text-yellow-400 transition">Destaques</a>
              <a href="#estoque" className="hover:text-yellow-400 transition">Estoque</a>
              <a href="#contato" className="hover:text-yellow-400 transition">Contato</a>
            </div>
            <div className="flex gap-4 items-center">
              <a href="https://wa.me/5521983101476" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
                <Phone size={24} />
              </a>
              <a href="https://instagram.com/bencascar" target="_blank" rel="noopener noreferrer" className="hover:text-yellow-400 transition">
                <Instagram size={24} />
              </a>
            </div>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1600&h=900&fit=crop"
          alt="Carros"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 max-w-7xl mx-auto px-4 text-white">
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="text-yellow-400">COMPRA</span> e <span className="text-yellow-400">VENDA</span>
            <br />de Veículos
          </h1>
          <p className="text-2xl mb-8 text-gray-300">Há mais de 20 anos em Nova Iguaçu</p>
          <div className="flex flex-wrap gap-4">
            <a href="#estoque" className="bg-yellow-400 text-black px-8 py-4 rounded-full font-bold text-lg hover:bg-yellow-500 transition inline-flex items-center gap-2">
              Ver Estoque <ChevronRight />
            </a>
            <a href="https://wa.me/5521983101476" target="_blank" rel="noopener noreferrer" className="border-2 border-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-black transition">
              Vender Meu Carro
            </a>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">20+</div>
              <div className="text-gray-400">Anos de Experiência</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">1000+</div>
              <div className="text-gray-400">Carros Vendidos</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">100%</div>
              <div className="text-gray-400">Clientes Satisfeitos</div>
            </div>
            <div>
              <div className="text-5xl font-bold text-yellow-400 mb-2">60+</div>
              <div className="text-gray-400">Veículos em Estoque</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicos" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Nossos <span className="text-yellow-400">Serviços</span></h2>
            <p className="text-xl text-gray-600">Tudo que você precisa em um só lugar</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 cursor-pointer"
                onMouseEnter={() => setActiveService(idx)}
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${activeService === idx ? "bg-yellow-400" : "bg-black"} transition-colors`}>
                  <service.icon className="text-white" size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Vehicles Section */}
      <section id="destaque" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Veículos em <span className="text-yellow-400">Destaque</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map((vehicle, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                <div className="w-full h-64 bg-gray-200 overflow-hidden">
                  <img
                    src={vehicle.images[0]}
                    alt={vehicle.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-2xl font-bold">{vehicle.name}</h3>
                    <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">{vehicle.year}</span>
                  </div>
                  <p className="text-gray-600 mb-4 line-clamp-2">{vehicle.desc}</p>

                  <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">📊</span>
                      <span>{vehicle.km}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⛽</span>
                      <span>{vehicle.fuel}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⚙️</span>
                      <span>{vehicle.transmission}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">🎨</span>
                      <span>{vehicle.color}</span>
                    </div>
                  </div>

                  <div className="text-3xl font-bold text-yellow-400 mb-4">{vehicle.price}</div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setOpenModal(`featured-${idx}`)}
                      className="flex-1 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
                    >
                      Ver Detalhes
                    </button>
                    <a
                      href={`https://wa.me/5521983101476?text=Olá! Tenho interesse no ${vehicle.name} de ${vehicle.price}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 bg-yellow-400 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition text-center flex items-center justify-center"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>

                {/* Modal de Detalhes */}
                {openModal === `featured-${idx}` && (
                  <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setOpenModal(null)}>
                    <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                      <div className="relative">
                        {/* Galeria de Fotos */}
                        <div className="grid grid-cols-2 gap-2 p-4 bg-gray-100">
                          {vehicle.images.map((img, i) => (
                            <img
                              key={i}
                              src={img}
                              alt={`${vehicle.name} - Foto ${i + 1}`}
                              className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
                            />
                          ))}
                        </div>
                        <button
                          onClick={() => setOpenModal(null)}
                          className="absolute top-6 right-6 bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 z-10"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="p-8">
                        <h2 className="text-3xl font-bold mb-2">{vehicle.name}</h2>
                        <p className="text-gray-600 mb-6">{vehicle.model}</p>

                        <div className="text-4xl font-bold text-yellow-400 mb-6">{vehicle.price}</div>

                        <p className="text-gray-700 mb-6 leading-relaxed">{vehicle.desc}</p>

                        <div className="grid grid-cols-2 gap-4 mb-6 text-base">
                          <div>
                            <span className="text-gray-500 block mb-1">Quilometragem:</span>
                            <p className="font-semibold">{vehicle.km}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 block mb-1">Combustível:</span>
                            <p className="font-semibold">{vehicle.fuel}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 block mb-1">Transmissão:</span>
                            <p className="font-semibold">{vehicle.transmission}</p>
                          </div>
                          <div>
                            <span className="text-gray-500 block mb-1">Cor:</span>
                            <p className="font-semibold">{vehicle.color}</p>
                          </div>
                        </div>

                        {vehicle.features && (
                          <div className="mb-6">
                            <h3 className="font-bold text-lg mb-3">Equipamentos e Opcionais:</h3>
                            <div className="flex flex-wrap gap-2">
                              {vehicle.features.map((feature, i) => (
                                <span key={i} className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                                  ✓ {feature}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        <a
                          href={`https://wa.me/5521983101476?text=Olá! Vi os detalhes do ${vehicle.name} de ${vehicle.price} e tenho interesse!`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-green-600 transition flex items-center justify-center gap-2 text-lg"
                        >
                          <Phone size={24} />
                          Falar no WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#estoque" className="bg-black text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition inline-flex items-center gap-2">
              Ver Todos os Veículos
            </a>
          </div>
        </div>
      </section>

      {/* All Vehicles Section with Search */}
      <section id="estoque" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-5xl font-bold mb-4">Nosso <span className="text-yellow-400">Estoque</span> Completo</h2>
          </div>

          {/* Search Bar */}
          <div className="mb-12 max-w-4xl mx-auto">
            <div className="flex gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Buscar por marca, modelo..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:border-yellow-400 outline-none"
                />
              </div>
              <button className="bg-black text-white px-8 py-4 rounded-lg hover:bg-gray-900 transition flex items-center gap-2">
                <Filter size={20} />
                Filtrar
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allVehicles
              .filter((vehicle) =>
                vehicle.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                vehicle.model.toLowerCase().includes(searchTerm.toLowerCase())
              )
              .map((vehicle, idx) => (
                <div key={idx} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all">
                  <div className="w-full h-64 bg-gray-200 overflow-hidden">
                    <img
                      src={vehicle.images[0]}
                      alt={vehicle.name}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="text-2xl font-bold">{vehicle.name}</h3>
                      {vehicle.year && <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-bold">{vehicle.year}</span>}
                    </div>
                    <p className="text-gray-500 text-sm mb-3">{vehicle.model}</p>
                    <p className="text-gray-600 mb-4 line-clamp-2">{vehicle.desc}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                      <div>
                        <span className="text-gray-500">Quilometragem:</span>
                        <p className="font-semibold">{vehicle.km}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Combustível:</span>
                        <p className="font-semibold">{vehicle.fuel}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Transmissão:</span>
                        <p className="font-semibold">{vehicle.transmission}</p>
                      </div>
                      <div>
                        <span className="text-gray-500">Cor:</span>
                        <p className="font-semibold">{vehicle.color}</p>
                      </div>
                    </div>

                    <div className="text-3xl font-bold text-yellow-400 mb-4">{vehicle.price}</div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setOpenModal(`all-${idx}`)}
                        className="flex-1 bg-black text-white py-3 rounded-lg font-bold hover:bg-gray-800 transition"
                      >
                        Detalhes
                      </button>
                      <a
                        href={`https://wa.me/5521983101476?text=Olá! Tenho interesse no ${vehicle.name} de ${vehicle.price}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-yellow-400 text-black py-3 rounded-lg font-bold hover:bg-yellow-500 transition text-center flex items-center justify-center"
                      >
                        WhatsApp
                      </a>
                    </div>
                  </div>

                  {/* Modal de Detalhes */}
                  {openModal === `all-${idx}` && (
                    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={() => setOpenModal(null)}>
                      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                        <div className="relative">
                          {/* Galeria de Fotos */}
                          <div className="grid grid-cols-2 gap-2 p-4 bg-gray-100">
                            {vehicle.images.map((img, i) => (
                              <img
                                key={i}
                                src={img}
                                alt={`${vehicle.name} - Foto ${i + 1}`}
                                className="w-full h-48 object-cover rounded-lg cursor-pointer hover:opacity-80 transition"
                              />
                            ))}
                          </div>
                          <button
                            onClick={() => setOpenModal(null)}
                            className="absolute top-6 right-6 bg-black text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-800 z-10"
                          >
                            ✕
                          </button>
                        </div>
                        <div className="p-8">
                          <h2 className="text-3xl font-bold mb-2">{vehicle.name}</h2>
                          <p className="text-gray-600 mb-6">{vehicle.model}</p>

                          <div className="text-4xl font-bold text-yellow-400 mb-6">{vehicle.price}</div>

                          <p className="text-gray-700 mb-6 leading-relaxed">{vehicle.desc}</p>

                          <div className="grid grid-cols-2 gap-4 mb-6 text-base">
                            <div>
                              <span className="text-gray-500 block mb-1">Quilometragem:</span>
                              <p className="font-semibold">{vehicle.km}</p>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">Combustível:</span>
                              <p className="font-semibold">{vehicle.fuel}</p>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">Transmissão:</span>
                              <p className="font-semibold">{vehicle.transmission}</p>
                            </div>
                            <div>
                              <span className="text-gray-500 block mb-1">Cor:</span>
                              <p className="font-semibold">{vehicle.color}</p>
                            </div>
                          </div>

                          {vehicle.features && (
                            <div className="mb-6">
                              <h3 className="font-bold text-lg mb-3">Equipamentos e Opcionais:</h3>
                              <div className="flex flex-wrap gap-2">
                                {vehicle.features.map((feature, i) => (
                                  <span key={i} className="bg-yellow-400 text-black px-3 py-1 rounded-full text-sm font-semibold">
                                    ✓ {feature}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <a
                            href={`https://wa.me/5521983101476?text=Olá! Vi os detalhes do ${vehicle.name} de ${vehicle.price} e tenho interesse!`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-green-500 text-white py-4 rounded-lg font-bold hover:bg-green-600 transition flex items-center justify-center gap-2 text-lg"
                          >
                            <Phone size={24} />
                            Falar no WhatsApp
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Por que <span className="text-yellow-400">Escolher</span> a Benças Car?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="text-6xl mb-4">✅</div>
              <h3 className="text-2xl font-bold mb-4">Confiança</h3>
              <p className="text-gray-600">Mais de 20 anos no mercado de Nova Iguaçu com credibilidade</p>
            </div>
            <div className="text-center p-8">
              <div className="text-6xl mb-4">💰</div>
              <h3 className="text-2xl font-bold mb-4">Melhor Preço</h3>
              <p className="text-gray-600">Avaliação justa e preços competitivos</p>
            </div>
            <div className="text-center p-8">
              <div className="text-6xl mb-4">🤝</div>
              <h3 className="text-2xl font-bold mb-4">Atendimento</h3>
              <p className="text-gray-600">Equipe especializada pronta para te atender</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 bg-gradient-to-br from-yellow-400 to-yellow-600">
        <div className="max-w-4xl mx-auto px-4 text-center text-black">
          <h2 className="text-5xl font-bold mb-8">Entre em <span className="text-white">Contato</span></h2>
          <p className="text-2xl mb-12">Venha nos visitar ou fale conosco!</p>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-2xl">
              <Phone size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Telefones</h3>
              <p className="text-lg">(21) 98310-1476</p>
              <p className="text-lg">(21) 97985-4774</p>
            </div>
            <div className="bg-white p-8 rounded-2xl">
              <MapPin size={48} className="mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Endereço</h3>
              <p className="text-lg">Nova Iguaçu - RJ</p>
              <p className="text-gray-600">Venha nos visitar!</p>
            </div>
          </div>

          <div className="flex justify-center gap-4 flex-wrap">
            <a
              href="https://wa.me/5521983101476"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-900 transition inline-flex items-center gap-3"
            >
              <Phone size={24} />
              WhatsApp
            </a>
            <a
              href="https://instagram.com/bencascar"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-black text-white px-10 py-5 rounded-full font-bold text-xl hover:bg-gray-900 transition inline-flex items-center gap-3"
            >
              <Instagram size={24} />
              Instagram
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-3xl font-bold mb-4">
                <span className="text-yellow-400">BENÇAS</span> CAR
              </div>
              <p className="text-gray-400">Compra, venda, troca e financiamento de veículos em Nova Iguaçu.</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4 text-yellow-400">Horário</h4>
              <p className="text-gray-400">Segunda a Sexta: 9h - 18h</p>
              <p className="text-gray-400">Sábado: 9h - 13h</p>
              <p className="text-gray-400">Domingo: Fechado</p>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4 text-yellow-400">Redes Sociais</h4>
              <div className="flex gap-4">
                <a href="https://wa.me/5521983101476" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 transition">
                  <Phone className="text-black" />
                </a>
                <a href="https://instagram.com/bencascar" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center hover:bg-yellow-500 transition">
                  <Instagram className="text-black" />
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Benças Car. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
