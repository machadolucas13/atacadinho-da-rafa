import modaShopee1212 from "./moda-shopee-1212.json";
import tenisMarcaMl2026 from "./tenis-marca-ml-2026.json";
import tenisAchadinhosMl2026 from "./tenis-achadinhos-ml-2026.json";

export interface Pin {
  id: string;
  slug: string;
  locale: string;
  titulo: string;
  descricao: string;
  imagem: string;
  destaque: boolean;
  categoriaId: string;
  publicadoEm?: string;
  links?: { nome: string; preco: string; url: string; imagem?: string; dica?: string; categoria?: string }[];
  tags?: string[];
  dicaUso?: string;
  imagemPrincipal?: string;
}

export const pins: Pin[] = [
  modaShopee1212,
  tenisMarcaMl2026,
  tenisAchadinhosMl2026,
{
  "id": "pin-achadinhos-moda-mercado-livre",
  "slug": "achadinhos-moda-mercado-livre",
  "locale": "pt",
  "titulo": "12.12 do Mercado Livre: achadinhos de moda por categoria",
  "descricao": "Vai aproveitar o 12.12 do Mercado Livre? Reuni achadinhos de moda e separei as ofertas por categoria para facilitar sua busca. Confira no app ou no site quais cupons estão ativos e se cada produto participa da promoção. As regras podem variar por cupom; confira os produtos elegíveis, o valor mínimo e a validade. Antes de comprar, veja também o preço final, o frete, o tamanho e a cor no anúncio. Alguns links podem gerar comissão para o site, sem custo adicional para você.",
  "imagem": "/assets/images/capa-moda-feminina-mercado-livre.jpg",
  "destaque": true,
  "categoriaId": "moda-feminina",
  "publicadoEm": "2026-12-09",
  "tags": [
    "Moda feminina",
    "Moda",
    "12.12",
    "Roupas",
    "Vestidos",
    "Calçados",
    "Acessórios",
    "Mercado Livre",
    "Ofertas"
  ],
  "dicaUso": "Dica: escolha uma categoria e abra a oferta. Se usar cupom, confira os produtos elegíveis, o valor mínimo e a validade. Veja também o preço final, o frete, o tamanho e a cor antes de pagar.",
  "links": [
    {
      "nome": "Maiô Amarração Nas Costas Amir + Tati Única M",
      "preco": "R$ 1.080",
      "url": "https://meli.la/2zKunLw",
      "categoria": "Moda praia"
    },
    {
      "nome": "Short Croche Com Qualidade Altissma Tendencia Moda Verao Bege Fundo Liso Com Bordado P",
      "preco": "R$ 183,38",
      "url": "https://meli.la/28ce8BY",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Croche; Bege."
    },
    {
      "nome": "Calça Com Amarração Na Frente Efeito Linho Saída De Praia",
      "preco": "R$ 32,67",
      "url": "https://meli.la/31aF2N9",
      "categoria": "Moda praia",
      "dica": "Detalhes citados no anúncio: Linho."
    },
    {
      "nome": "Calça Feminina Plus Size Pantalona Básica Wide Leg Duna",
      "preco": "R$ 49,62",
      "url": "https://meli.la/1Jww4CT",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Plus Size; Pantalona; Wide Leg."
    },
    {
      "nome": "Sandalia Zaxy Partner Feminina Papete Fivelas Birken Macia",
      "preco": "R$ 78,99",
      "url": "https://meli.la/2GK8diJ",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Midi Farm Bordado Alça Bicolor Vermelho Amapola Florido G",
      "preco": "R$ 242,99",
      "url": "https://meli.la/12yfMyQ",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Vermelho."
    },
    {
      "nome": "Óculos de Sol Saint Germain Siena Oval Tartaruga para Mulher com Lente Marrom e Proteção UV400",
      "preco": "R$ 70,14",
      "url": "https://meli.la/284ZYce",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Marrom."
    },
    {
      "nome": "Vestido Feminino Listrado Alcinha Tricoline Balse Azul Listras M",
      "preco": "R$ 125,91",
      "url": "https://meli.la/1ZfLQG9",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Azul."
    },
    {
      "nome": "Calça Cargo Feminina Wide Leg Cintura Alta Jeans  Stillger",
      "preco": "R$ 62,48",
      "url": "https://meli.la/2AUTzCF",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Wide Leg; Cintura Alta; Jeans."
    },
    {
      "nome": "Calça Country Feminina Rodeio Premium Bordada Elastano",
      "preco": "R$ 59,99",
      "url": "https://meli.la/2pHnMiR",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Sandália Crocs Bayaband Clog Winter White/multi",
      "preco": "R$ 321,99",
      "url": "https://meli.la/2MVAwdf",
      "categoria": "Calçados"
    },
    {
      "nome": "Short Saia Jeans Feminino Cintura Alta Com Lycra Stillger",
      "preco": "R$ 47,39",
      "url": "https://meli.la/1ugR4hW",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Bolsa Tote Gocase Daily Feminina",
      "preco": "R$ 180,40",
      "url": "https://meli.la/1XmDFvt",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Vestido Feminino Tubinho Barra Assimétrica Canelado Balse Marrom Canelado P",
      "preco": "R$ 61,42",
      "url": "https://meli.la/1Q2LDAe",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Marrom."
    },
    {
      "nome": "Regata Comfy Inlounge Feminino Insider Preta Liso P",
      "preco": "R$ 135",
      "url": "https://meli.la/1yRs11e",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Preta."
    },
    {
      "nome": "Tamanco Salto Acrílico Transparente Vinil Confortavel Moda",
      "preco": "R$ 99,99",
      "url": "https://meli.la/2pHUKsX",
      "categoria": "Calçados",
      "dica": "Detalhes citados no anúncio: Tamanco."
    },
    {
      "nome": "Vestido Feminino Midi Romance Farm Romance_preto Florido Pp",
      "preco": "R$ 312,99",
      "url": "https://meli.la/2pikpBh",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Midi Feminino Alcinha Viscolycra Soltinho Elegante",
      "preco": "R$ 49,89",
      "url": "https://meli.la/2guJ3Tr",
      "categoria": "Vestidos"
    },
    {
      "nome": "Kit 3 T-shirts Oversized Classic Algodão Cléa Store",
      "preco": "R$ 129,90",
      "url": "https://meli.la/1oewL5z",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Oversized; Algodão."
    },
    {
      "nome": "Vestido Curto Feminino Farm Flor Celeste Flor Celeste_az Lual Florido P",
      "preco": "R$ 263,99",
      "url": "https://meli.la/2ziycTE",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Longo Alça Plus Size Florido Estampado Soltinho",
      "preco": "R$ 71",
      "url": "https://meli.la/1pAZkPb",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Plus Size."
    },
    {
      "nome": "Sandália Flat Rasteira Feminina Vizzano Helô Sofisticada",
      "preco": "R$ 74,90",
      "url": "https://meli.la/1cG4S3x",
      "categoria": "Calçados"
    },
    {
      "nome": "Tênis Nike Run Defy Feminino",
      "preco": "R$ 249,99",
      "url": "https://meli.la/2RnFwG2",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 4 Baby Tee Feminina Academia Blusa Dia A Dia Confortavel",
      "preco": "R$ 47,49",
      "url": "https://meli.la/2VwNUFf",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Bolsa Santa Lolla Shopper Sofisticada Espaçosa Original",
      "preco": "R$ 264,71",
      "url": "https://meli.la/1K7EH5f",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Tênis Kappa Pulse Rx Unissex Corrida Conforto",
      "preco": "R$ 119,99",
      "url": "https://meli.la/1jqWoRP",
      "categoria": "Calçados"
    },
    {
      "nome": "Tênis Flyer Runner Mesh Feminino Puma",
      "preco": "R$ 199,99",
      "url": "https://meli.la/2dY3iFE",
      "categoria": "Calçados"
    },
    {
      "nome": "Tênis Feminino Moleca Flat Casual Macio Tendência Modinha",
      "preco": "R$ 74,90",
      "url": "https://meli.la/1kduCx4",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Midi Feminino Veste Super Bem Crepe E Viscose",
      "preco": "R$ 78,90",
      "url": "https://meli.la/1y63w9Q",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Viscose."
    },
    {
      "nome": "Camiseta Listrada Feminina Basica Chic Algodão Macio Casual",
      "preco": "R$ 36,28",
      "url": "https://meli.la/2jA7pq4",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Algodão."
    },
    {
      "nome": "Bolsa Feminina De Ombro Baguete Pequena Festa Festival Rock",
      "preco": "R$ 69",
      "url": "https://meli.la/2diyCNS",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Tênis Rbd Game Low Puma",
      "preco": "R$ 279,99",
      "url": "https://meli.la/1m3oG3D",
      "categoria": "Calçados"
    },
    {
      "nome": "Tênis Qix Chorão Park House Skate Original",
      "preco": "R$ 237,40",
      "url": "https://meli.la/1EvfjXK",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Feminino Longo Alça Florecer Farm Florescer_rs Elisa Florido G",
      "preco": "R$ 310,99",
      "url": "https://meli.la/13gWzWT",
      "categoria": "Vestidos"
    },
    {
      "nome": "Calça Legging Lupo Max Feminino Academia Cintura Alta Treino",
      "preco": "R$ 148,73",
      "url": "https://meli.la/2rHcmE6",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Top Frente Única Cropped",
      "preco": "R$ 83,10",
      "url": "https://meli.la/2UzdH2m",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Gocase Bolsa Moove - Leve Essencial Dia A Dia Academia",
      "preco": "R$ 177,47",
      "url": "https://meli.la/265SF4Q",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Jeans Sawary Feminino Calca Boot Cut Petit_283436 Índigo Liso 38",
      "preco": "R$ 147,60",
      "url": "https://meli.la/1btS7cc",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Blusa Regata Canelada My Favorite",
      "preco": "R$ 53,09",
      "url": "https://meli.la/1ggMhF4",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Vestido Em Sarja Listrada Com Babado",
      "preco": "R$ 99,90",
      "url": "https://meli.la/1ZHL6KP",
      "categoria": "Vestidos"
    },
    {
      "nome": "Sandália Feminina Tamanco Mule Salto Geométrico Vazado Gigil",
      "preco": "R$ 99,99",
      "url": "https://meli.la/2Za6a2h",
      "categoria": "Calçados",
      "dica": "Detalhes citados no anúncio: Tamanco."
    },
    {
      "nome": "Sandália Feminina Brilho Salto Alto Confortável Original",
      "preco": "R$ 78,45",
      "url": "https://meli.la/2GHrEi9",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Festa De Um Ombro Só Plus Size Drapeado G1 G2 G3",
      "preco": "R$ 80,75",
      "url": "https://meli.la/1NEqX3x",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Plus Size."
    },
    {
      "nome": "Short Saia Alfaiataria Curto Com Fenda Zíper Lateral",
      "preco": "R$ 35,89",
      "url": "https://meli.la/2X5bLZ1",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Sarja Sawary Feminina Calca Balloon_282846 Marrom Liso 34",
      "preco": "R$ 146,01",
      "url": "https://meli.la/11gAhys",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Marrom."
    },
    {
      "nome": "Bermuda Fitness Feminina Elástico Fino Lateral Activity Dlk",
      "preco": "R$ 93,76",
      "url": "https://meli.la/1cgHjEP",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Tênis Kappa Park 2.0 Original Unissex Caminhada Academia",
      "preco": "R$ 99,89",
      "url": "https://meli.la/1JxfGTb",
      "categoria": "Calçados"
    },
    {
      "nome": "Mochila Viagem Executiva Grande Notebook Masculina Feminina",
      "preco": "R$ 649,98",
      "url": "https://meli.la/28LGb6K",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Calça Legging Fitness Cintura Alta Mercado Livre Basics Verde-musgo Liso P",
      "preco": "R$ 77,46",
      "url": "https://meli.la/2bFCBU7",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta; Verde."
    },
    {
      "nome": "Jaqueta Moletom Feminina Com Capuz Mercado Livre Basics Preto P Liso",
      "preco": "R$ 115,22",
      "url": "https://meli.la/1yYvPse",
      "categoria": "Outras peças",
      "dica": "Detalhes citados no anúncio: Preto."
    },
    {
      "nome": "Kit 10 Calcinhas Fio Duplo Lateral Renda Microfibra Atacado",
      "preco": "R$ 49,98",
      "url": "https://meli.la/1rs3Vwq",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Renda."
    },
    {
      "nome": "Short Fitness Academia Cintura Alta Mercado Livre Basics Verde-musgo Liso P",
      "preco": "R$ 73,01",
      "url": "https://meli.la/1vr3NAE",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta; Verde."
    },
    {
      "nome": "Calça Mom Jeans Feminina Cintura Alta Marmorizada",
      "preco": "R$ 50,91",
      "url": "https://meli.la/1JQjTuM",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Kit 4 Baby Doll Conjunto Pijama Feminino Estampados",
      "preco": "R$ 48,01",
      "url": "https://meli.la/1iyUgmw",
      "categoria": "Moda íntima"
    },
    {
      "nome": "Calça Legging Fitness Zero Transparência Cintura Alta Koenig",
      "preco": "R$ 29,90",
      "url": "https://meli.la/2Dz7xgC",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Calça Jeans Wide Leg Feminina Pantalona Larga Cintura Alta",
      "preco": "R$ 62,90",
      "url": "https://meli.la/2Hiom7Y",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg; Pantalona; Cintura Alta."
    },
    {
      "nome": "Calça Alfaiataria Feminina Wide Leg Social Cintura Alta",
      "preco": "R$ 41,57",
      "url": "https://meli.la/1zbQJzm",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Wide Leg; Cintura Alta."
    },
    {
      "nome": "Calça Jeans Feminina Mom Cintura Alta Levanta Bumbum Algodão",
      "preco": "R$ 49,59",
      "url": "https://meli.la/1gLd7S2",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta; Algodão."
    },
    {
      "nome": "Calça Jeans Plus Size Cintura Alta Elastano Lycra Modeladora",
      "preco": "R$ 59",
      "url": "https://meli.la/1moydX3",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Plus Size; Cintura Alta."
    },
    {
      "nome": "Top Lupo Loba Fitness Confortável Ótima Sustentação Academia",
      "preco": "R$ 38,67",
      "url": "https://meli.la/1PLjcWY",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Calça Jeans Feminina Wide Leg Pantalona Cintura Alta Larga",
      "preco": "R$ 64,99",
      "url": "https://meli.la/2jNgMD1",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg; Pantalona; Cintura Alta."
    },
    {
      "nome": "Sandália Crocs Bayaband Clog Ballerina Pink/candy Pink",
      "preco": "R$ 295,89",
      "url": "https://meli.la/2swffHm",
      "categoria": "Calçados"
    },
    {
      "nome": "Camiseta Térmica Feminina Uv50+ Puma Manga Curta Original",
      "preco": "R$ 69,99",
      "url": "https://meli.la/1SgXsLz",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Manga Curta."
    },
    {
      "nome": "3 Peças Bolsa Transversal Feminina Mochila De Mão Carterira",
      "preco": "R$ 93,12",
      "url": "https://meli.la/2DzZKvo",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Calça Legging Leg Flare Zero Transparência Grossa Academia",
      "preco": "R$ 35,90",
      "url": "https://meli.la/21mcuN9",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Flare."
    },
    {
      "nome": "Relógio Masculino Saint Germain Murray Full Black de Couro Sintético Preto",
      "preco": "R$ 105,13",
      "url": "https://meli.la/2oA4kZi",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Couro; Preto."
    },
    {
      "nome": "Sandalia Feminina Classica Salto Alto Fino Vizzano",
      "preco": "R$ 99,54",
      "url": "https://meli.la/2yvNvCi",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 4 Blusa Dry Fit Feminina Academia Tapa Bumbum Treino",
      "preco": "R$ 69,90",
      "url": "https://meli.la/1uW2KcD",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Calça Jeans Flare Feminina Cintura Alta Com Elastano",
      "preco": "R$ 67,90",
      "url": "https://meli.la/2wbioi1",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Flare; Cintura Alta."
    },
    {
      "nome": "Calça Jeans Feminina Wide Leg Cintura Alta Cargo Pantalona",
      "preco": "R$ 61",
      "url": "https://meli.la/272v5WB",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg; Cintura Alta; Pantalona."
    },
    {
      "nome": "Kit Relogio Feminino Co2036kvmsk3j Colar+brinco Prata Condor Prateado Dourado-escuro",
      "preco": "R$ 258",
      "url": "https://meli.la/2srdfp4",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Calça Jeans Flare Feminina Cintura Alta Elastano Blogueira",
      "preco": "R$ 69,90",
      "url": "https://meli.la/2kkpgnk",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Flare; Cintura Alta."
    },
    {
      "nome": "Calça Feminina Em Sarja Com Elastano Power Lycra Hot Pants",
      "preco": "R$ 69,69",
      "url": "https://meli.la/2MZSWaq",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Kit 3 Bermuda Feminina Ciclista Jeans Lycra (até O Joelho)",
      "preco": "R$ 122,31",
      "url": "https://meli.la/2jc3mSv",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Bermuda Jeans Feminina Comprida Jorts Cintura Alta Casual",
      "preco": "R$ 69,90",
      "url": "https://meli.la/1UQ24iH",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Calça Plus Size Jeans Feminina Wide Leg Levanta Bumbum",
      "preco": "R$ 63",
      "url": "https://meli.la/2kLmgcC",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Plus Size; Jeans; Wide Leg."
    },
    {
      "nome": "Tenis Casual Masculino Original Skatista Nyc Shoes Skate",
      "preco": "R$ 78,98",
      "url": "https://meli.la/1F3K2jN",
      "categoria": "Calçados"
    },
    {
      "nome": "Calça Legging Lupo Fitness Não Fica Transparente Compressão",
      "preco": "R$ 128,24",
      "url": "https://meli.la/1bj6cxq",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Sutiã Plus Size Base Cruzada Reforçado, Up C/bojo Do P Ao 56",
      "preco": "R$ 35,50",
      "url": "https://meli.la/2cW8rbu",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Plus Size."
    },
    {
      "nome": "Calça Mom Jeans Feminina Cós Alto Com Pregas Levanta Bumbum",
      "preco": "R$ 59,71",
      "url": "https://meli.la/1PXt1UK",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Calça Jeans Mom Stillger Feminina Cintura Alta Cor Clara",
      "preco": "R$ 54,05",
      "url": "https://meli.la/2awWx1k",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Calça Jeans Pantalona Wide Leg Barra Larga Cintura Alta 100%",
      "preco": "R$ 62,41",
      "url": "https://meli.la/2axcBdk",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Pantalona; Wide Leg; Cintura Alta."
    },
    {
      "nome": "Sandália Feminina Salto Médio Taça Fino Agulha Festa Brilho",
      "preco": "R$ 99,90",
      "url": "https://meli.la/1Ka6HBg",
      "categoria": "Calçados"
    },
    {
      "nome": "Calça Jeans Wide Leg Feminina Plus Size Destroyed",
      "preco": "R$ 58,89",
      "url": "https://meli.la/2dJobHq",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg; Plus Size."
    },
    {
      "nome": "Bolsa Tote Daily Clear Gocase - Leve, Moderna E Minimalista",
      "preco": "R$ 174,71",
      "url": "https://meli.la/2VDqPWs",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Vestido Feminino Curto Alfaiataria Elegante Com Cinto Muscle",
      "preco": "R$ 57",
      "url": "https://meli.la/1Gk3A8z",
      "categoria": "Vestidos"
    },
    {
      "nome": "Saltinho Feminino Sandália Salto Alto Grosso Nobuck Festa",
      "preco": "R$ 64,99",
      "url": "https://meli.la/2YtLvD9",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 2 Calça Pantalona Feminina Alfaiataria Elegante C/ Cinto",
      "preco": "R$ 77,88",
      "url": "https://meli.la/2GY16KK",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Pantalona."
    },
    {
      "nome": "Kit 7 Calcinhas Feminina Fio Sem Costura Não Marca",
      "preco": "R$ 39,99",
      "url": "https://meli.la/1wQHQYa",
      "categoria": "Moda íntima"
    },
    {
      "nome": "Blusa Feminina Delicada Social Confortável Linda Elegante",
      "preco": "R$ 43,99",
      "url": "https://meli.la/28KXfn7",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Blusa Regata Feminino Decote Quadrado Alça Grossa Casual",
      "preco": "R$ 28,99",
      "url": "https://meli.la/33e8XxE",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Shorts Jeans Feminino Cordão Cintura Alta Levanta Bumbum",
      "preco": "R$ 52",
      "url": "https://meli.la/1iXZemT",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Kit 3 Calças Feminina Legging Grossa Para Academia Cós Alto",
      "preco": "R$ 59,98",
      "url": "https://meli.la/1gCns76",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Vestido Longo Feminino Evangélico Gola V Detalhe Em Lastéx",
      "preco": "R$ 48,30",
      "url": "https://meli.la/2fwhDPS",
      "categoria": "Vestidos"
    },
    {
      "nome": "Sandália Rasteirinha Feminina H Confortável Elegante Casual",
      "preco": "R$ 41,39",
      "url": "https://meli.la/2f2ueti",
      "categoria": "Calçados"
    },
    {
      "nome": "Conjunto Linho Feminino Camisa E Short Linha Premium",
      "preco": "R$ 72,11",
      "url": "https://meli.la/1PsAu4h",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Linho."
    },
    {
      "nome": "Tênis Feminino Ortopédico Caminhada Academia Corrida Fitness",
      "preco": "R$ 69,93",
      "url": "https://meli.la/1h64Pki",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 2 Calças Legging Feminina Grossa Cintura Alta Com Bolso",
      "preco": "R$ 65,71",
      "url": "https://meli.la/2CaV4Sy",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta; Com Bolso."
    },
    {
      "nome": "Calça Legging Feminina Cintura Alta Forrada Grossa Térmica",
      "preco": "R$ 37,88",
      "url": "https://meli.la/2Y2QXrX",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Calça Legging Leg Zero Transparência Cintura Alta Academia",
      "preco": "R$ 31,90",
      "url": "https://meli.la/1Xc3U1v",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Vestido Mídi Feminino Babados Festa Casual Elegante Premium",
      "preco": "R$ 89,29",
      "url": "https://meli.la/1v2TfPu",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Feminino Midi Florido Acinturado Camponesa Leve",
      "preco": "R$ 55",
      "url": "https://meli.la/1i3VWVz",
      "categoria": "Vestidos"
    },
    {
      "nome": "Calça Cargo Jogger Jeans Feminina Cintura Alta Com Lycra",
      "preco": "R$ 67,90",
      "url": "https://meli.la/1w3WzxE",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Sutiã Nayane Rodrigues Tomara Que Caia Bojo Feminino",
      "preco": "R$ 56,46",
      "url": "https://meli.la/2xHXm24",
      "categoria": "Moda íntima"
    },
    {
      "nome": "Calça Jeans Feminina Wide Leg Cintura Alta Pantalona Larga",
      "preco": "R$ 64,90",
      "url": "https://meli.la/11PtXcG",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg; Cintura Alta; Pantalona."
    },
    {
      "nome": "Sandália Slide Modare Laço Impermeável Palmilha Macia",
      "preco": "R$ 85",
      "url": "https://meli.la/34kNvsv",
      "categoria": "Calçados"
    },
    {
      "nome": "Conjunto Fitness Virginia Top Shorts Meia Coxa Cintura Alta",
      "preco": "R$ 37,24",
      "url": "https://meli.la/2kPT4zn",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Vestido Longo Casual Festa Alça Grossa Fenda Moda Elegante",
      "preco": "R$ 36,99",
      "url": "https://meli.la/1C9cr5o",
      "categoria": "Vestidos"
    },
    {
      "nome": "Biquini 3 Peças Conjunto Trikini Short Praia Tendência Moda",
      "preco": "R$ 42,28",
      "url": "https://meli.la/1X1CFvD",
      "categoria": "Moda praia"
    },
    {
      "nome": "Relógio Anel Euro Dourado Unique Eu2035yyi/4d em Aço com aro de pedras Feminino",
      "preco": "R$ 79,99",
      "url": "https://meli.la/1KpMrrp",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Short Jeans Feminino Cintura Alta C/ Lycra Hot Pant Stillger",
      "preco": "R$ 47,51",
      "url": "https://meli.la/1AHM5ZT",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Kit Relógio Colar E Brincos Ponto De Luz Feminino Luxo Silver Saint Germain Presente Original Joias Prata Elegante Clássico 28mm",
      "preco": "R$ 144,90",
      "url": "https://meli.la/2kTW3va",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: 28mm."
    },
    {
      "nome": "Olevs Relógio Feminino A Prova D'água Aço Elegante 9970",
      "preco": "R$ 124,07",
      "url": "https://meli.la/1j7DmZM",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Short Jeans Feminino Cintura Alta Cargo Com Lycra Hot Pants",
      "preco": "R$ 44",
      "url": "https://meli.la/13ur1hB",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Vestido Longo Fenda Elegante Lastex Casual Confortavel Festa",
      "preco": "R$ 69,90",
      "url": "https://meli.la/2NAwkWn",
      "categoria": "Vestidos"
    },
    {
      "nome": "Relógio Feminino Dourado Chelsea Gold 32mm Fundo Branco Saint Germain",
      "preco": "R$ 154,90",
      "url": "https://meli.la/2zKx1ep",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: 32mm; Branco."
    },
    {
      "nome": "10 Calcinha De Algodão Lisa Cintura Alta Cós Em Elástico Kit",
      "preco": "R$ 65,99",
      "url": "https://meli.la/25EXTTX",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Algodão; Cintura Alta."
    },
    {
      "nome": "Vestido Longo Tule Brilho Com Manga E Fenda Casamento",
      "preco": "R$ 125",
      "url": "https://meli.la/2pP8n1m",
      "categoria": "Vestidos"
    },
    {
      "nome": "Sandalia Feminina Classica Salto Alto Fino Vizzano",
      "preco": "R$ 99,99",
      "url": "https://meli.la/29yDD2T",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 10 Calcinha Fio Dental De Algodão Kyron Tanga Conforto",
      "preco": "R$ 44,99",
      "url": "https://meli.la/27pcvGC",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Algodão."
    },
    {
      "nome": "Top Puma Original Feminino Alta Sustentação Academia Fitness Preto Lisa G 44-46",
      "preco": "R$ 41,56",
      "url": "https://meli.la/2wkvnXB",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Preto."
    },
    {
      "nome": "Sandália Feminina Salto Baixo Tres Tiras Bico Quadrado Moda",
      "preco": "R$ 59,90",
      "url": "https://meli.la/1KaR2zo",
      "categoria": "Calçados"
    },
    {
      "nome": "Sandalia Rasteirinha Feminina Brilho Pedra Strass Ajustavel",
      "preco": "R$ 65,45",
      "url": "https://meli.la/2MW6yoX",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 10 Calcinhas Cintura Alta Cós Duplo Calcinha Confortável",
      "preco": "R$ 69,34",
      "url": "https://meli.la/175kQ2Z",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Kit 3 Shorts Feminino Basico Cintura Alta Confortável",
      "preco": "R$ 40",
      "url": "https://meli.la/1FhqU91",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Conjunto Trikini Kit 3 Peças Biquini Short Moda Praia Lindo",
      "preco": "R$ 52,90",
      "url": "https://meli.la/289rpmT",
      "categoria": "Moda praia"
    },
    {
      "nome": "Sandália Feminina Rasteira Confortável Com Pingente Vizzano",
      "preco": "R$ 69,83",
      "url": "https://meli.la/11PqfVg",
      "categoria": "Calçados"
    },
    {
      "nome": "Tenis Masculino Original Skate Nyc Shoes Moda Skatista",
      "preco": "R$ 75,03",
      "url": "https://meli.la/1hFJF7m",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 2 Calça Pantalona Feminina Alfaiataria Elegante C/ Cinto",
      "preco": "R$ 78,06",
      "url": "https://meli.la/1ktNjz8",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Pantalona."
    },
    {
      "nome": "Calça Jeans Feminina Cós Alto Com Lycra Empina Bumbum Skinny",
      "preco": "R$ 72,90",
      "url": "https://meli.la/1mofx1r",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Short Saia Academia Feminino Cintura Alta Legging Fitness",
      "preco": "R$ 29,90",
      "url": "https://meli.la/2ihvrG5",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Cinto Feminino Estreito Couro Sintético Com Fivela Niquelada",
      "preco": "R$ 22,90",
      "url": "https://meli.la/33Y52Xw",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Couro."
    },
    {
      "nome": "Calça Cinta Jeans Modeladora Reduz Afina Medidas Lipo",
      "preco": "R$ 69,99",
      "url": "https://meli.la/1CcfXv9",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Kit Relógio Colar E Brincos Ponto De Luz Dourado Feminino Luxo Golden Saint Germain Presente Original Joias Elegante Clássico 28mm",
      "preco": "R$ 144,90",
      "url": "https://meli.la/1Jc7RdL",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: 28mm."
    },
    {
      "nome": "Vestido Lastex Alcinha Leve Decote V Feminino Longo Moda",
      "preco": "R$ 57,60",
      "url": "https://meli.la/2i27aWh",
      "categoria": "Vestidos"
    },
    {
      "nome": "Relógio Feminino Champion Digital Espelhado Prata Original  Prateado Prata Led Branco",
      "preco": "R$ 328,70",
      "url": "https://meli.la/19pgiET",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Branco."
    },
    {
      "nome": "Shorts Corrida Adizero Essentials adidas",
      "preco": "R$ 131,59",
      "url": "https://meli.la/2Xko87A",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Kit 2 Short Duplo Compressão Fitness Bermuda Treino Feminino",
      "preco": "R$ 65,93",
      "url": "https://meli.la/1dnR5PT",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Bota Ecoboots Polytech Cano Longo Pu Fujiwara/bracol Campo",
      "preco": "R$ 188",
      "url": "https://meli.la/1sKVg9t",
      "categoria": "Calçados"
    },
    {
      "nome": "Calça Jeans Feminina Wide Leg Marmorizada 100% Algodão",
      "preco": "R$ 58,90",
      "url": "https://meli.la/26pjKTh",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: 100% Algodão; Jeans; Wide Leg; Algodão."
    },
    {
      "nome": "Sandalia Papete Moleca Feminina Tiras Strass Macia Original",
      "preco": "R$ 48",
      "url": "https://meli.la/1oqfEQo",
      "categoria": "Calçados"
    },
    {
      "nome": "Sandália Feminina Salto Bloco Quadrado Novidade Fashion Moda",
      "preco": "R$ 67,99",
      "url": "https://meli.la/2H1YSeG",
      "categoria": "Calçados"
    },
    {
      "nome": "Sandália Rasteira Feminina Confortável Bico Quadrado Juta",
      "preco": "R$ 69,91",
      "url": "https://meli.la/2W8TwDC",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Longo Feminino Evangélico Chique Soltinho Ciganinha",
      "preco": "R$ 38,99",
      "url": "https://meli.la/27EzGXH",
      "categoria": "Vestidos"
    },
    {
      "nome": "Calça Jeans Feminina Skinny Cintura Alta Levanta Bumbum",
      "preco": "R$ 47,64",
      "url": "https://meli.la/2XrPXJU",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Calça Legging Max Esportiva Lupo",
      "preco": "R$ 127,41",
      "url": "https://meli.la/1FPTDRp",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Sandália Rasteira Feminina Conforto Slide - 40",
      "preco": "R$ 39,97",
      "url": "https://meli.la/12994FR",
      "categoria": "Calçados"
    },
    {
      "nome": "Sandália Feminina Salto Baixo Tiras Trança Fivela Em X Moda",
      "preco": "R$ 56,90",
      "url": "https://meli.la/2qJ92F9",
      "categoria": "Calçados"
    },
    {
      "nome": "Vestido Feminino Madrinha Casamento Festa Convidada Formatur",
      "preco": "R$ 141,81",
      "url": "https://meli.la/2nk22AK",
      "categoria": "Vestidos"
    },
    {
      "nome": "Short Jeans Feminino Cintura Alta Com Lycra Barra Desfiada",
      "preco": "R$ 47,90",
      "url": "https://meli.la/1EFh3AV",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Calça Jeans Feminina Cargo Pantalona Wide Leg Cintura Alta",
      "preco": "R$ 79,90",
      "url": "https://meli.la/2941LDt",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Pantalona; Wide Leg; Cintura Alta."
    },
    {
      "nome": "Calça Couro Feminina Wide Leg Cintura Alta Pantalona Premium",
      "preco": "R$ 44,90",
      "url": "https://meli.la/2uhmqes",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Couro; Wide Leg; Cintura Alta; Pantalona."
    },
    {
      "nome": "Conjunto Suplex Blackout Zero Transparência Legging E Croppe",
      "preco": "R$ 76,90",
      "url": "https://meli.la/1NazDVD",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Suplex."
    },
    {
      "nome": "Vestido Longo Moda Instagram Lindo Ombro A Ombro Com Bojos",
      "preco": "R$ 121,26",
      "url": "https://meli.la/2APfrLH",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Longo Festa Madrinha Formatura Convidada Fenda Nol",
      "preco": "R$ 97",
      "url": "https://meli.la/134Sg8m",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Midi Com Fenda Lateral Moda Verão 3.0 Girls Alça",
      "preco": "R$ 65,99",
      "url": "https://meli.la/25sdaVa",
      "categoria": "Vestidos"
    },
    {
      "nome": "Short Jeans Feminino Com Lycra Cintura Alta",
      "preco": "R$ 54,90",
      "url": "https://meli.la/2yv49bG",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Tênis 603 Unissex New Balance Clássico Casual Original",
      "preco": "R$ 595,02",
      "url": "https://meli.la/1sCH3qg",
      "categoria": "Calçados"
    },
    {
      "nome": "Kit 3 Calça Jeans Feminina Siknny  Cintura Alta  Premium",
      "preco": "R$ 126,71",
      "url": "https://meli.la/24uqoar",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Short Jeans Feminino Meia Coxa Cintura Alta Levanta Bumbum",
      "preco": "R$ 50",
      "url": "https://meli.la/315XKYN",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Calça Cargo Jogger Jeans Feminina Com Bolso Lateral Premium",
      "preco": "R$ 63,74",
      "url": "https://meli.la/2mm1Qzb",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Com Bolso."
    },
    {
      "nome": "Coturno Militar Com Ziper Couro Extra Leve Kyllper+palmilha",
      "preco": "R$ 236,92",
      "url": "https://meli.la/15yAA1w",
      "categoria": "Calçados",
      "dica": "Detalhes citados no anúncio: Couro."
    },
    {
      "nome": "Blusa Tule Transparente Feminina Segunda Pele Manga Longa",
      "preco": "R$ 27,77",
      "url": "https://meli.la/2sGaskb",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Manga Longa."
    },
    {
      "nome": "Conjunto Feminino Completo Look Calça E Blusa Clássico",
      "preco": "R$ 75,04",
      "url": "https://meli.la/2JXcnGT",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Kit 3 Calça Jeans Feminina Cintura Alta Skinny Com Elastano",
      "preco": "R$ 136",
      "url": "https://meli.la/2d1vhhy",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Cintura Alta."
    },
    {
      "nome": "Kit Bolsas Feminina Sacola Transversal Tira Colo Carteira Cor Preta",
      "preco": "R$ 114,20",
      "url": "https://meli.la/1CKNZDz",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Preta."
    },
    {
      "nome": "Conjunto Feminino Social Calça Pantalona E Blusa Soltinha",
      "preco": "R$ 64,01",
      "url": "https://meli.la/1zXiZg6",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Pantalona."
    },
    {
      "nome": "Vestido Longo De Linho Forrado Com Lacinho No Ombro Bojo",
      "preco": "R$ 138,46",
      "url": "https://meli.la/1feQCAj",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Linho."
    },
    {
      "nome": "Bolsa Transversal Pequena De Ombro Feminina Top Balada",
      "preco": "R$ 39,42",
      "url": "https://meli.la/14jDEzK",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Macaquinho Feminino Curto Em Camadas Com Zíper Na Costas",
      "preco": "R$ 76,04",
      "url": "https://meli.la/2TJeh1S",
      "categoria": "Outras peças"
    },
    {
      "nome": "Macaquinho Short Saia Frente Única Com Bojo Acinturado Lindo",
      "preco": "R$ 54,12",
      "url": "https://meli.la/29fX1ce",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Com Bojo."
    },
    {
      "nome": "Conjunto Academia Feminino Compact Top E Short - Arm",
      "preco": "R$ 70,01",
      "url": "https://meli.la/2zFcwJy",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Saia Cargo Feminina Com Elastano Levanta Bumbum Cintura Alta",
      "preco": "R$ 40,79",
      "url": "https://meli.la/227GyTr",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Cintura Alta."
    },
    {
      "nome": "Conjunto Colar Brinco Zirconia Folheado A Ouro Presente",
      "preco": "R$ 38,70",
      "url": "https://meli.la/19Wkci7",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Vestido Midi Feminino Fenda Slip Dress Gola Degâge Costa Nua",
      "preco": "R$ 52",
      "url": "https://meli.la/2QAvVn9",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Feminino Midi Com Detalhe Elegante Na Cintura",
      "preco": "R$ 88,91",
      "url": "https://meli.la/1pgkkof",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Midi Tule Estampado Evangélico",
      "preco": "R$ 85,31",
      "url": "https://meli.la/1977P4V",
      "categoria": "Vestidos"
    },
    {
      "nome": "Kit 5 Pijamas Conjunto Baby Doll Feminino Microfibras Mulher",
      "preco": "R$ 55,59",
      "url": "https://meli.la/1T3qMf7",
      "categoria": "Moda íntima"
    },
    {
      "nome": "Vestido Moda Cristã Godê Mídi De Tule",
      "preco": "R$ 57",
      "url": "https://meli.la/2ns7C25",
      "categoria": "Vestidos"
    },
    {
      "nome": "Tênis Converse All Star Day One Animal Print Curto Bege Mostarda/preto/amendoa Animal Print 37 Br",
      "preco": "R$ 212,41",
      "url": "https://meli.la/2Ky7buQ",
      "categoria": "Calçados",
      "dica": "Detalhes citados no anúncio: Bege; preto."
    },
    {
      "nome": "Calça Jeans Wide Leg Cargo Feminina Grafite 34 Ao 44",
      "preco": "R$ 67,89",
      "url": "https://meli.la/2EJo2Z2",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Wide Leg."
    },
    {
      "nome": "Mala Esportiva Duffel Defender 94 L adidas Preto Liso",
      "preco": "R$ 251,59",
      "url": "https://meli.la/2iuJBZ1",
      "categoria": "Outras peças",
      "dica": "Detalhes citados no anúncio: Preto."
    },
    {
      "nome": "Vestido Longo Festa Feminino",
      "preco": "R$ 109,37",
      "url": "https://meli.la/2K9rGog",
      "categoria": "Vestidos"
    },
    {
      "nome": "Kit 10 Calcinha Feminina 100% Algodão Cós Largo Cintura Alta",
      "preco": "R$ 56,90",
      "url": "https://meli.la/2vyjfPT",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: 100% Algodão Cós; Algodão; Cintura Alta."
    },
    {
      "nome": "Tênis Nike Gamma Force Feminino",
      "preco": "R$ 499,99",
      "url": "https://meli.la/32rACPK",
      "categoria": "Calçados"
    },
    {
      "nome": "Calça Feminina Hering Alfaiataria Slim Cintura Média",
      "preco": "R$ 149,70",
      "url": "https://meli.la/23xB72h",
      "categoria": "Calças, shorts e saias"
    },
    {
      "nome": "Calça Pantalona Alfaiataria Premium Wide Leg Elegante",
      "preco": "R$ 62,89",
      "url": "https://meli.la/2m418Do",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Pantalona; Wide Leg."
    },
    {
      "nome": "Calça Wide Leg Jeans Feminina Reta Perna Larga Empina Bumbum",
      "preco": "R$ 56,90",
      "url": "https://meli.la/1kjYTMS",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Wide Leg; Jeans."
    },
    {
      "nome": "Kit 3 Sutiã De Renda Alça Reforçada Com Bojo Atacado Revenda",
      "preco": "R$ 39,99",
      "url": "https://meli.la/2EN2EQP",
      "categoria": "Moda íntima",
      "dica": "Detalhes citados no anúncio: Renda; Com Bojo."
    },
    {
      "nome": "Top Lupo Loba Fitness Confortável Ótima Sustentação Academia",
      "preco": "R$ 43,97",
      "url": "https://meli.la/2ehNvbA",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Calça Wide Leg Alfaiataria Social Pantalona Cintura Alta",
      "preco": "R$ 44,99",
      "url": "https://meli.la/1cZX32B",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Wide Leg; Pantalona; Cintura Alta."
    },
    {
      "nome": "Kit 5 Tanga Fio Dental Duplo Elástico Laterais Denise",
      "preco": "R$ 39,59",
      "url": "https://meli.la/24nT69P",
      "categoria": "Conjuntos e kits"
    },
    {
      "nome": "Vestido Longo Feminino Soltinho Nula Manga Elegante De Festa",
      "preco": "R$ 68,47",
      "url": "https://meli.la/1P5xJRA",
      "categoria": "Vestidos"
    },
    {
      "nome": "Maiô/body Moda Praia Feminino Cavado Fio Dental",
      "preco": "R$ 67,99",
      "url": "https://meli.la/2aGhpR7",
      "categoria": "Moda praia"
    },
    {
      "nome": "Regata Feminina Canelada Alça Larga Básica Casual Verão Regata Canelado Verde Praia Regata Verde Liso Unico - 38-42 Liso",
      "preco": "R$ 20,59",
      "url": "https://meli.la/2GyGQQ3",
      "categoria": "Moda praia",
      "dica": "Detalhes citados no anúncio: Verde."
    },
    {
      "nome": "Vestido Longo Festa Um Ombro Só Com Bojo Poliamida Verde Agua Lisa Único",
      "preco": "R$ 149,99",
      "url": "https://meli.la/1iMqr7T",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Com Bojo; Verde."
    },
    {
      "nome": "Vestido Praia Tricot Premium Crochê Conjunto Verão 3 Peças Verde Agua Tricot Premiun 36 - 44",
      "preco": "R$ 73,05",
      "url": "https://meli.la/1uf8Y8m",
      "categoria": "Moda praia",
      "dica": "Detalhes citados no anúncio: Crochê; Verde."
    },
    {
      "nome": "Vestido Midi Duna Lisa Com Babada Na Manga Renda Na Cintura Verde Menta Unico",
      "preco": "R$ 61,74",
      "url": "https://meli.la/1kKw3kv",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Renda; Verde."
    },
    {
      "nome": "Vestido Curto Feminino Gola Alta Detalhe Tule Drapeado Justo Verde Água Único 36-42",
      "preco": "R$ 54,44",
      "url": "https://meli.la/1svezYo",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Verde."
    },
    {
      "nome": "Vestido Curto Tricot  Brilhos",
      "preco": "R$ 131,10",
      "url": "https://meli.la/1vP164m",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Longo Feminino Soltinho Com Alças Verão Moda Casual",
      "preco": "R$ 56,42",
      "url": "https://meli.la/16PXwkQ",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Curto Feminino Tessa Amarração Pescoço E Costas",
      "preco": "R$ 160,07",
      "url": "https://meli.la/2pGKfuX",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Com Borla (franjas) Festa Noite Lindo!",
      "preco": "R$ 172",
      "url": "https://meli.la/2duRQ97",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Midi Malha Premium Feminino Festa",
      "preco": "R$ 59,90",
      "url": "https://meli.la/2VdRcZ5",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Trico Verão Elegante Costa Nua Crochê Luxo Blogueira",
      "preco": "R$ 158,64",
      "url": "https://meli.la/1gLzfCp",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Crochê."
    },
    {
      "nome": "Vestido Longo Estampado Com Franzidos",
      "preco": "R$ 187,06",
      "url": "https://meli.la/21Yp8pQ",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Longo  Poliamida Feminino Fluído",
      "preco": "R$ 169,90",
      "url": "https://meli.la/2t91K1q",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Curto Recorte Ombro Só Costas Abertas Assimétrico Preto Liso Gg",
      "preco": "R$ 47,40",
      "url": "https://meli.la/2iupsT9",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Preto."
    },
    {
      "nome": "Vestido Curto Assimétrico Crepe Em Alfaiataria Premium",
      "preco": "R$ 171,80",
      "url": "https://meli.la/2WPFbff",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Longo Lastex Feminino Fenda Festa Casual Madrinha",
      "preco": "R$ 90,93",
      "url": "https://meli.la/1sneMQY",
      "categoria": "Vestidos"
    },
    {
      "nome": "Vestido Curto Frente Única Soltinho Gola Alta Costas Nuas Marrom Único",
      "preco": "R$ 59,41",
      "url": "https://meli.la/2LQrcAX",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Marrom."
    },
    {
      "nome": "Vestido Longo Assimétrico Festa Casamento Civil Formatura",
      "preco": "R$ 299,99",
      "url": "https://meli.la/1zBseQb",
      "categoria": "Vestidos"
    },
    {
      "nome": "Anel Life Cupido Coração Em Prata 925 16",
      "preco": "R$ 139,82",
      "url": "https://meli.la/1g64CLj",
      "categoria": "Outras peças"
    },
    {
      "nome": "Relogio Champion Feminino Misto Quadrado Ca20134b",
      "preco": "R$ 269",
      "url": "https://meli.la/1twF2XD",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Short Saia  Cós Alto Fitness Academia Suplex Feminino Suplex Preto G 44",
      "preco": "R$ 29,90",
      "url": "https://meli.la/1AxiTfF",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Suplex; Preto."
    },
    {
      "nome": "Top Lupo Max Seamless Sustentação Sem Costura Fitness 71926",
      "preco": "R$ 103,09",
      "url": "https://meli.la/2zgYJUE",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Camiseta Bts Namjoon Army Arirang Tour Kpop Y2k Show Ot7 Bege Bts Y2k Merch Army Namjoon Gg",
      "preco": "R$ 99",
      "url": "https://meli.la/2F2mhVU",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Bege."
    },
    {
      "nome": "Saia Cargo Jeans Black",
      "preco": "R$ 219,90",
      "url": "https://meli.la/14vABhH",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Kit 2 Blusa Feminina Elegante Mula Manga Assimétrica Casual Preto+marrom M",
      "preco": "R$ 39,59",
      "url": "https://meli.la/1T5x5wm",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Preto; marrom."
    },
    {
      "nome": "Kit 3 Camisetas Femininas Básicas Manga Curta Balse Off White / Marrom / Rosa M",
      "preco": "R$ 89,91",
      "url": "https://meli.la/2ZJfCKu",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Manga Curta; Off White; Marrom; Rosa."
    },
    {
      "nome": "Bolsa Feminina Baguete Média De Ombro Estilosa Casual",
      "preco": "R$ 39,90",
      "url": "https://meli.la/2UTd2NE",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Camisa Seleção Amazônia Biomas Fc Edição Limitada Verde Biomas Amazônia G Personalizado",
      "preco": "R$ 92,65",
      "url": "https://meli.la/1Wo7ojb",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Verde."
    },
    {
      "nome": "Blusa Feminina Um Ombro Só Forrada Poliamida Premium",
      "preco": "R$ 38,41",
      "url": "https://meli.la/1yBXqpy",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Vestido Mídi Secretaria Nadador Cavado Malha Montaria",
      "preco": "R$ 89,29",
      "url": "https://meli.la/2JXZwK3",
      "categoria": "Vestidos"
    },
    {
      "nome": "Blusa Básica Feminina Regata Assimétrica Elegante Casual",
      "preco": "R$ 32,99",
      "url": "https://meli.la/1MreixN",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Bolsa Feminina Baguete Espaçosa De Ombro Estilosa Casual",
      "preco": "R$ 33,90",
      "url": "https://meli.la/2gRaeAC",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Melissa Nabeela Ad    38083",
      "preco": "R$ 332,40",
      "url": "https://meli.la/1gY8zbr",
      "categoria": "Outras peças"
    },
    {
      "nome": "Vestido Midi Justo Tubinho Feminino Elegante Festa, Trabalho",
      "preco": "R$ 89,29",
      "url": "https://meli.la/2uXhjcY",
      "categoria": "Vestidos"
    },
    {
      "nome": "Short Saia Jeans Feminino Evolução, Alta, Curta, Adulto",
      "preco": "R$ 52,99",
      "url": "https://meli.la/2eTwAf1",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans."
    },
    {
      "nome": "Bolsa De Ombro Baguete Com Alça De Corrente Lançamento",
      "preco": "R$ 29,79",
      "url": "https://meli.la/2kL5kky",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Baby Tee Feminina - Blusa Feminina Slim Fit Manga Curta Moda",
      "preco": "R$ 20,90",
      "url": "https://meli.la/23xDF1r",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Manga Curta."
    },
    {
      "nome": "Vestido Feminino Combinho Araras Namorando Farm Bananas Pintadas_az Estrelado Florido G",
      "preco": "R$ 254,14",
      "url": "https://meli.la/2SPnUdi",
      "categoria": "Vestidos"
    },
    {
      "nome": "Camisa Seleção Mata Atlântica Biomas Fc Edição Limitada Rosa Biomas Mata Atlântica G Personalizado",
      "preco": "R$ 92,65",
      "url": "https://meli.la/2hmseYV",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Rosa."
    },
    {
      "nome": "Rasteira Feminina Salto Grosso Tamanco Tiras Com Brilho",
      "preco": "R$ 54,50",
      "url": "https://meli.la/2wTfuzd",
      "categoria": "Calçados",
      "dica": "Detalhes citados no anúncio: Tamanco."
    },
    {
      "nome": "Bolsa Feminina Baguete Ombro Transversal Elegante Luxo Cor C Acambamento Dos Ferragens Níquel Cor Preto Correia De Ombro Preto Desenho Do Tecido Lisa",
      "preco": "R$ 53,89",
      "url": "https://meli.la/2ieKnEP",
      "categoria": "Bolsas e acessórios",
      "dica": "Detalhes citados no anúncio: Preto."
    },
    {
      "nome": "Blusa Regata Feminina Assimétrica Ribana Premium",
      "preco": "R$ 29,89",
      "url": "https://meli.la/1qGmMcc",
      "categoria": "Blusas e tops"
    },
    {
      "nome": "Melissa Dulce Bag",
      "preco": "R$ 311,99",
      "url": "https://meli.la/1qJxbX5",
      "categoria": "Outras peças"
    },
    {
      "nome": "Vestido Curto Feminino Farm Flor Celeste Flor Celeste_az Lual Florido M",
      "preco": "R$ 263,99",
      "url": "https://meli.la/1LdBKZr",
      "categoria": "Vestidos"
    },
    {
      "nome": "Calça Jeans Fem. Flare Cintura Baixa Elastano Consciencia Azul-escuro 42",
      "preco": "R$ 252,10",
      "url": "https://meli.la/27mEwYe",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Flare; Cintura Baixa; Azul."
    },
    {
      "nome": "Vestido Feminino Curto Floral Farm Floral Delicado_preto Florido P",
      "preco": "R$ 247,99",
      "url": "https://meli.la/1nKzePk",
      "categoria": "Vestidos",
      "dica": "Detalhes citados no anúncio: Floral."
    },
    {
      "nome": "Cropped Costa Nua Manga Curta Babylook Suplex Moda Feminina",
      "preco": "R$ 23,88",
      "url": "https://meli.la/1yUiz5T",
      "categoria": "Blusas e tops",
      "dica": "Detalhes citados no anúncio: Manga Curta; Suplex."
    },
    {
      "nome": "Sandalia Transparente Salto Bloco Luxo Confortavel",
      "preco": "R$ 145,73",
      "url": "https://meli.la/1R3MkU8",
      "categoria": "Calçados"
    },
    {
      "nome": "Bolsa Feminina Baguete Transversal Tiracolo Pequena Festa",
      "preco": "R$ 76,62",
      "url": "https://meli.la/21FY2sN",
      "categoria": "Bolsas e acessórios"
    },
    {
      "nome": "Short Saia Jeans Plus Size Botões Frontais Estiloso",
      "preco": "R$ 88,19",
      "url": "https://meli.la/26CWGgb",
      "categoria": "Calças, shorts e saias",
      "dica": "Detalhes citados no anúncio: Jeans; Plus Size."
    },
    {
      "nome": "Vestido Longo Com Alças Feminino Marialícia Azul Claro",
      "preco": "Preço não informado — confira no anúncio.",
      "url": "https://produto.mercadolivre.com.br/MLB-5541480510-vestido-longo-com-alcas-feminino-marialicia-azul-claro-_JM#origin=share&sid=share",
      "categoria": "Vestidos",
      "dica": "Cor azul claro; alças finas; comprimento longo; gola quadrada; tricô texturizado; estilos casual e boho; ocasiões informadas: dia a dia e praia."
    }
  ]
},
  {
    "id": "pin-moveis-mercado-livre",
    "slug": "moveis-mercado-livre",
    "locale": "pt",
    "titulo": "Móveis no Mercado Livre: ofertas por categoria",
    "descricao": "Achadinhos de móveis do Mercado Livre organizados por categoria: mesas, racks e painéis, camas, sofás, guarda-roupas e mais. Confira as medidas, os materiais e as condições de cada anúncio antes de comprar. Preços observados em 06/12/2026 e sujeitos a alteração. Alguns links podem gerar comissão para o site, sem custo adicional para você.",
    "imagem": "/assets/images/capa-moveis-mercado-livre.jpg",
    "destaque": true,
    "categoriaId": "casa-decoracao",
    "publicadoEm": "2026-12-06",
    "tags": ["Móveis", "Mercado Livre", "Sala", "Quarto", "Cozinha", "Achadinhos", "Ofertas"],
    "dicaUso": "Compare as medidas e os materiais com o espaço disponível. Confira preço final, frete, montagem, disponibilidade e condições de pagamento no anúncio; os valores podem mudar.",
    "links": [
      {
            "nome": "Banco Que Vira Mesa 1,20m Oficial Para 4 Pessoas Marrom-claro Retro Vintage",
            "preco": "R$ 459; 9x de R$ 51 sem juros",
            "url": "https://meli.la/2j4jjSS",
            "categoria": "Mesas",
            "dica": "Características: 1,20 m; Para 4 pessoas; Cor marrom-claro; Estilo retro vintage Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Mesa 1.35x60 Para Escritório, Escrivaninha Várias Cores",
            "preco": "R$ 328,78; 6x R$ 54,80 sem juros (conforme exibido na página de destino)",
            "url": "https://meli.la/1tJGUUm",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Escritório Escrivaninha 90x60 Tampo De 30 Mm Ameixa Negra Com Preto",
            "preco": "R$ 381,61; 7x de R$ 54,52 sem juros",
            "url": "https://meli.la/2yd98Te",
            "categoria": "Mesas",
            "dica": "Características: Medidas indicadas no título: 90x60; Tampo de 30 mm; Cor: ameixa negra com preto; Frete grátis Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Mesa Dobrável De Parede 2,15 Retrátil Churrasco Área De Fest Noronha",
            "preco": "R$ 2.195; 10x de R$ 219,57 sem juros",
            "url": "https://meli.la/2h72oWb",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Jogos Conjuntos Mesa Bar Dobrável Madeira 1,20x70 Com 6 Cad.",
            "preco": "R$ 655,49 (5% OFF; 10x de R$ 65,55 sem juros)",
            "url": "https://meli.la/1LxDG1r",
            "categoria": "Mesas",
            "dica": "Características: O título informa mesa dobrável de madeira, medida 1,20x70, com 6 cadeiras.; Mesa bar dobrável de madeira, conforme o título exibido.; Dimensão indicada no título: 1,20 x 70.; Conjunto com 6 cadeiras, conforme o título exibido. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Dobrável De Parede 2,1 Retrátil Churrasco Área De Festa Noronha",
            "preco": "R$ 1.013; 10x de R$ 101,34 sem juros",
            "url": "https://meli.la/2uXsdUD",
            "categoria": "Mesas",
            "dica": "Características: Mesa dobrável de parede; Retrátil; 2,1 (conforme título exibido); Indicada no título para churrasco e área de festa Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Para Escritório Tampo 40mm 2.00x80 S/ Gav. Várias Cores",
            "preco": "R$ 651,26; 10x de R$ 65,13 sem juros",
            "url": "https://meli.la/12isJ4P",
            "categoria": "Mesas",
            "dica": "Características: Tampo 40 mm; Dimensões indicadas no título: 2,00 x 80; Sem gavetas; Várias cores Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Jogo Mesa Com 4 Cadeiras, Área Externa Jardim Fibra Junco Marrom",
            "preco": "R$ 1.591 (10x de R$ 159,14 sem juros; 5% OFF, conforme exibido no perfil)",
            "url": "https://meli.la/2YJLyXE",
            "categoria": "Mesas",
            "dica": "Características: Conjunto com 1 mesa e 4 cadeiras, conforme título do produto.; Área externa/jardim; fibra junco; cor marrom, conforme título do produto.; Conjunto de mesa com 4 cadeiras; Área externa/jardim; Fibra junco; Marrom Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa 1.20x1.60 Em L Escrivaninha Estação De Trabalho Cmp15",
            "preco": "R$ 778,65; 10x de R$ 77,86 sem juros",
            "url": "https://meli.la/13fagL6",
            "categoria": "Mesas",
            "dica": "Características: Formato em L (conforme o título); Dimensões indicadas no título: 1,20 x 1,60 Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa De Escritório Em L 1.60x1.50 Netmobil Tampo 30mm",
            "preco": "R$ 439,32 (16% OFF no Pix); ou R$ 462,44 em 9x de R$ 51,38 sem juros",
            "url": "https://meli.la/1MeRkhS",
            "categoria": "Mesas",
            "dica": "Características: Formato em L; Dimensões indicadas no título: 1,60 x 1,50; Tampo 30 mm; Marca indicada: Netmobil Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Jogo conjunto mesa bar dobrável madeira 70x70 com 4 cadeiras",
            "preco": "R$ 420,88",
            "url": "https://meli.la/288uD8W",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Escrivaninha 1 Porta Vitória Demóbile Branco Bawt Branco",
            "preco": "R$ 224,98; 12x de R$ 22,27 (parcelado), conforme exibido na página de destino",
            "url": "https://meli.la/1vp75A5",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Mesa De Jantar 120x80,7cm Tampo Com Vidro 4 Cadeiras Fg",
            "preco": "R$ 1.079,00 (22% OFF no Pix); ou R$ 1.199,00 em 10x de R$ 120,00 sem juros; R$ 999,00 com cupom",
            "url": "https://meli.la/1BxT1RA",
            "categoria": "Mesas",
            "dica": "Características: Mesa de jantar; Dimensões indicadas no título: 120x80,7 cm; Tampo com vidro; Acompanha 4 cadeiras; Marca indicada na página: Madeira Madeira Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa De Jantar Redonda Em Madeira 90cm Para Cozinha",
            "preco": "R$471,41 (9x de R$52,38 sem juros; frete grátis)",
            "url": "https://meli.la/1yvpx3r",
            "categoria": "Mesas",
            "dica": "Características: 90cm (conforme título do produto); 9x R$52,38 sem juros; Frete grátis Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto De Mesa Sala Cozinha De Jantar Miami Com 4 Cadeiras Aço Preto Liso",
            "preco": "R$ 631,59; 10x de R$ 63,16 sem juros",
            "url": "https://meli.la/29j41Zt",
            "categoria": "Mesas",
            "dica": "Características: Modelo/nome: Miami; Conjunto com 4 cadeiras; Aço preto liso (conforme título destacado na página social) Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Escrivaninha Aparador 120cm Varias Cores Promoção",
            "preco": "R$ 498,58; 12x de R$ 48,21 (conforme mostrado na página de destino)",
            "url": "https://meli.la/1xiwJz7",
            "categoria": "Mesas",
            "dica": "Características: 120 cm; Várias cores Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa De Centro Decorativa Design Orgânico Sala Escritório",
            "preco": "R$ 342,78; 6x de R$ 57,13 sem juros",
            "url": "https://meli.la/1UWMHD4",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Bistrô Petisqueira Alta Tampo Mdf Envio Rapido",
            "preco": "R$ 296,92; 6x de R$ 49,49 sem juros",
            "url": "https://meli.la/2p7DbD9",
            "categoria": "Mesas",
            "dica": "Características: Tampo MDF Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Escrivaninha Mesa Office Estudo Estilo Industrial Mdf Cedro / Areia",
            "preco": "R$ 354,89; 12x de R$ 34,72 (conforme exibido na página de destino)",
            "url": "https://meli.la/26nuCKN",
            "categoria": "Mesas",
            "dica": "Características: Estilo industrial (conforme o título); MDF (conforme o título); Cor/acabamento indicado: Cedro / Areia Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Mesa De Centro Lateral Sala Organica Decoração Pés Metal",
            "preco": "R$ 425,26; 12x de R$ 41,12 (conforme página social; anúncio direto não abriu)",
            "url": "https://meli.la/19K2VeL",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto Sala De Jantar Nápoles Tampo Vidro/mdf Com 6",
            "preco": "R$ 1.419; 10x R$ 142 sem juros; R$ 1.330 com cupom",
            "url": "https://meli.la/21rDFvo",
            "categoria": "Mesas",
            "dica": "Características: Conjunto de sala de jantar Nápoles; Tampo de vidro/MDF; Com 6 (conforme título; número de cadeiras não especificado no trecho visível); Vendido por Madeira Madeira Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa De Jantar 120x80cm Tampo Com Vidro 4 Cadeiras Fh Mel/cinza",
            "preco": "R$ 1.011,28% OFF no Pix; ou R$ 1.099 em 10x de R$ 110 sem juros; R$ 90 OFF com cupom",
            "url": "https://meli.la/2AHALLx",
            "categoria": "Mesas",
            "dica": "Características: Dimensão indicada no título: 120x80 cm; Tampo com vidro; 4 cadeiras; Mel/cinza Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Mesa Escrivaninha Estilo Industrial Com 1 Gaveta P/ Escritório Cor Nature/preto M Casa Moveis",
            "preco": "R$ 254,91 (63% OFF no Pix); R$ 299,90 em outros meios",
            "url": "https://meli.la/16sKy5t",
            "categoria": "Mesas",
            "dica": "Características: Mesa escrivaninha estilo industrial; 1 gaveta; Cor Nature/preto; Tamanho M (conforme título exibido) Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Jogo de Jantar 6 Cadeiras Vidro Temperado MDF 160x80cm Yescasa",
            "preco": "R$ 1.099; 29% OFF no Pix. Alternativamente, R$ 1.249 em 10x R$ 125 sem juros; R$ 1.021 com cupom, conforme página social.",
            "url": "https://meli.la/27cnwYa",
            "categoria": "Mesas",
            "dica": "Características: Jogo de jantar com 6 cadeiras; Vidro temperado; MDF; Dimensão indicada no título: 160x80 cm Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Conjunto Mesa Tampo Smart Plus Vidro Kyra 120cmx90cm 4",
            "preco": "R$ 1.059 com cupom (a página também exibia R$ 1.148, 25% OFF; 10x de R$ 114,90 sem juros)",
            "url": "https://meli.la/1DNeCvt",
            "categoria": "Mesas",
            "dica": "Características: Conjunto de mesa com tampo de vidro Kyra; Medida indicada no título: 120 cm x 90 cm; Inclui 4 cadeiras; Vendido por Mercado Livre Brasil; Avaliação exibida: 4,8/5; mais de 500 vendidos Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Conjunto Mesa Jantar Vidro 4 Cadeiras Madeira Cinza Kyra Cel Móveis",
            "preco": "R$ 1.087 no Pix (28% OFF); R$ 1.168 em 10x de R$ 116,90 sem juros; R$ 1.003 com cupom",
            "url": "https://meli.la/1wG8npw",
            "categoria": "Mesas",
            "dica": "Características: Conjunto de mesa de jantar com tampo de vidro e 4 cadeiras; Madeira, cinza (conforme o título do produto) Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto Sala De Jantar Mesa Tampo De Vidro 6 Cadeiras Imbuia/veludo Creme",
            "preco": "R$ 1.605 (à vista; página também exibe 10x de R$ 160,56 sem juros)",
            "url": "https://meli.la/1qSZme6",
            "categoria": "Mesas",
            "dica": "Características: Conjunto de sala de jantar; Mesa com tampo de vidro; 6 cadeiras; Acabamento/cor indicados no título: Imbuia/veludo creme Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto Sala De Jantar Genova Tampo Vidro/mdf Com 8 Wt",
            "preco": "R$ 2.115 no Pix (26% OFF); ou R$ 2.299 em 10x de R$ 230 sem juros",
            "url": "https://meli.la/2hSCvs4",
            "categoria": "Mesas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Conjunto Sala De Jantar Nápoles Tampo Vidro/mdf Com 6",
            "preco": "R$ 1.419; 10x R$ 142 sem juros; R$ 1.330 com cupom",
            "url": "https://meli.la/1C9vNrg",
            "categoria": "Mesas",
            "dica": "Características: Título exibido: Conjunto Sala De Jantar Nápoles Tampo Vidro/mdf Com 6; A página de destino o atribui à loja/perfil Madeira Madeira Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto Sala De Jantar Mesa Tampo De Vidro 6 Cadeiras Animalle Chocolate Off White/imbuia/off White",
            "preco": "R$ 1.658 (11% OFF); R$ 1.568 com cupom; 12x de R$ 159,41",
            "url": "https://meli.la/1drq9bK",
            "categoria": "Mesas",
            "dica": "Características: Mesa com tampo de vidro; 6 cadeiras; Animalle Chocolate Off White/imbuia/off White Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Rack Retrô Para Tv Até 42 Polegadas Envio Rapido",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/2zSAu9a",
            "categoria": "Rack e painel",
            "dica": "Características: Até 42 polegadas; Frete grátis; 8 parcelas de R$ 53,30 sem juros (informado na página de destino) O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Colibri Rack Bancada Fortaleza 4 Portas TV até 75 Polegadas",
            "preco": "R$ 948,90; 10x de R$ 94,89 sem juros (exibido na página de destino)",
            "url": "https://meli.la/1JNQmN8",
            "categoria": "Rack e painel",
            "dica": "Características: 4 portas; Para TV de até 75 polegadas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Rack Estante Para TV Até 50 Polegadas Home Teacher Com Portas E Prateleiras Painel Para Sala Mali Cor Nature Off",
            "preco": "R$ 369,94 no Pix; R$ 389,41 em outros meios (12x de R$ 38,09, conforme texto extraído)",
            "url": "https://meli.la/2us6Yz3",
            "categoria": "Rack e painel",
            "dica": "Características: Título informa que é para TV até 50 polegadas; Título informa portas e prateleiras; Cor indicada no título: Nature Off Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Rack Com Painel Para Tv Até 75 Polegadas Com Led Impressão",
            "preco": "R$ 868,99; 10x R$ 86,90 sem juros (conforme exibido na página afiliada)",
            "url": "https://meli.la/2Xd4YNv",
            "categoria": "Rack e painel",
            "dica": "Características: Para TV até 75 polegadas; Com LED; Impressão Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Rack para TV Giga Móveis Malbec Wood para TVs até 55” com 1 Porta e Nichos Organizadores para Sala",
            "preco": "R$ 327,75 (53% OFF no Pix); ou R$ 345 em outros meios",
            "url": "https://meli.la/1KPV38Z",
            "categoria": "Rack e painel",
            "dica": "Características: Para TVs até 55”; 1 porta; Nichos organizadores; Frete grátis; Avaliação 4,8 (10+ vendidos) Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Estante Home Theater Para Tvs Até 65 Polegadas Com Led 1",
            "preco": "R$ 812,61 no Pix; ou R$ 892,98 em 10x de R$ 89,30 sem juros",
            "url": "https://meli.la/23dUV2o",
            "categoria": "Rack e painel",
            "dica": "Características: Indicada para TVs de até 65 polegadas; Com LED Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cabeceira Casal Estofada 1,40cm + Kit Fixação - Cor Corino Bege",
            "preco": "R$ 365,55; 7x de R$ 52,22 sem juros (conforme exibido na página de destino)",
            "url": "https://meli.la/2tnGpcj",
            "categoria": "Camas",
            "dica": "Características: Estofada; 1,40 cm; Kit de fixação; Corino bege Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Base Cabeceira Estofada Queen 160cm Suede/corino Quarto",
            "preco": "R$ 407,14; 8x de R$ 50,89 sem juros",
            "url": "https://meli.la/1pkSrFA",
            "categoria": "Camas",
            "dica": "Características: Queen; 160 cm; Suede/corino Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Cama De Casal Sofia Em Madeira Reforçada",
            "preco": "R$ 622,82; 10x de R$ 62,28 sem juros",
            "url": "https://meli.la/34eiyyz",
            "categoria": "Camas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá-cama 3 Lugares Casal Premium II Suede Café Marrom",
            "preco": "R$ 909,99 com cupom (página de destino também exibia R$ 999,99 e 12x R$ 97,07)",
            "url": "https://meli.la/2uoKsyW",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá 2 Lugares Retrátil Lubeck Suede Preto 140 Cm Preto",
            "preco": "R$ 931,99; R$ 881,99 com cupom; 10x de R$ 93,20 sem juros",
            "url": "https://meli.la/2gggGbm",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; retrátil; Suede; preto; 140 cm Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Corda Náutica Para Área Externa Primeira Linha 1,80 Cm Combinar Após A Compra",
            "preco": "R$ 3.299; 10x de R$ 329,90 sem juros",
            "url": "https://meli.la/2giRrPP",
            "categoria": "Sofás",
            "dica": "Características: Comprimento indicado no título: 1,80 cm; Material indicado no título: corda náutica; Uso indicado no título: área externa Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Mobly Beny 180 de 3 cuerpos tela linho color cinza",
            "preco": "R$ 889,90 (11% OFF; preço em destaque na página do link)",
            "url": "https://meli.la/1GweGMQ",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Living 2 Lugares Suede Resistente Madeira + Almofadas",
            "preco": "R$ 653,51 (49% OFF no Pix); ou R$ 759,90 em 10x de R$ 75,99 sem juros; página também exibe R$ 610,51 com cupom",
            "url": "https://meli.la/1xG9StX",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; Revestimento em suede (conforme título); Madeira (conforme título); Inclui almofadas (conforme título) Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Kit Namoradeira Reforçada + 2 Poltronas Decorativas Sala",
            "preco": "R$ 800,00; 10x R$ 80,01 sem juros (conforme exibido na página de destino)",
            "url": "https://meli.la/2p3DgB6",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Retrátil Reclinável 4 Lugares Usb Suede 2,30m Santiago Cor Grafite Desenho do tecido Liso",
            "preco": "R$ 1.439; 10x de R$ 143,99 sem juros; com cupom R$ 1.310",
            "url": "https://meli.la/2h4xyF4",
            "categoria": "Sofás",
            "dica": "Características: 4 lugares; USB; Suede; 2,30 m; cor grafite; desenho do tecido liso Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá 2 Lugares Retrátil Lubeck Suede Azul Marinho 140 Cm Azul-marinho",
            "preco": "R$ 855,59 no Pix; ou R$ 929,99 em 10x de R$ 93 sem juros; R$ 809,59 com cupom",
            "url": "https://meli.la/2bQhuCm",
            "categoria": "Sofás",
            "dica": "Características: Sofá de 2 lugares; Retrátil; Revestimento Suede; Cor azul-marinho; 140 cm Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá 4 Lugares Retrátil Reclinável Velosuede Neon Next Sofás Chumbo",
            "preco": "R$ 1.690 no Pix; R$ 1.779 em outros meios (na página de destino). O texto extraído da página também exibiu R$ 1.519 e R$ 1.390 com cupom, divergindo da captura visível.",
            "url": "https://meli.la/18wDhn3",
            "categoria": "Sofás",
            "dica": "Características: 4 lugares; Retrátil; Reclinável; Velosuede; Chumbo Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá-cama Retrátil Reclinável 3 Lugares Linho 2,00m Ipanema Cor Cru",
            "preco": "R$ 1.165 com cupom; página social também mostra R$ 1.295 e 10x R$ 129,54 sem juros",
            "url": "https://meli.la/2rzCtNQ",
            "categoria": "Sofás",
            "dica": "Características: 3 lugares; linho; 2,00 m; cor cru; retrátil e reclinável Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá 3 Lugares Larissa Suede Cinza",
            "preco": "R$ 1.029 (14% OFF); 10x de R$ 103 sem juros; R$ 940 com cupom",
            "url": "https://meli.la/1LwEzBb",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá De Canto 5 Lugares Sued Qatar Flash Estofados Cinza",
            "preco": "R$ 894,61; 12x de R$ 86,51; R$ 804,61 com cupom",
            "url": "https://meli.la/1SLvS9n",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Cama Nami, 1,88m Xpand Tech, Tecido Velourê, Cama Inbox, Cinza Liso",
            "preco": "R$ 1.499; 10x de R$ 149,90 sem juros; R$ 1.369 com cupom",
            "url": "https://meli.la/1C7TsAt",
            "categoria": "Sofás",
            "dica": "Características: Sofá-cama Nami; 1,88 m; Xpand Tech; Tecido Velourê; Cama Inbox; Cinza liso Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá Cama Sérvia 2,00m Bege Linho Rústico - King House",
            "preco": "R$ 1.484 no Pix (10% OFF); R$ 1.649 em 10x de R$ 164,99 sem juros; R$ 1.368 com cupom",
            "url": "https://meli.la/14wLZ2r",
            "categoria": "Sofás",
            "dica": "Características: Sofá-cama; 2,00 m; Bege; Linho rústico; Marca indicada: King House Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Decorativo Luxo 3 Lugares 1,80m Bouclê Nobre Terracota Confortável Versátil Pés Em Madeira Eucalipto Acompanha Almofadas Decorativas Ideal Para Recepção Sala Studio",
            "preco": "R$ 993,29; 10x de R$ 99,33 sem juros (conforme página de destino)",
            "url": "https://meli.la/1o67KST",
            "categoria": "Sofás",
            "dica": "Características: 3 lugares; 1,80 m; Bouclê nobre terracota; Pés em madeira eucalipto; Acompanha almofadas decorativas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Orgânico Curvo Feijão Amore Confortável Sala Estúdio",
            "preco": "R$ 580 (12x de R$ 56,09, conforme exibido na página social)",
            "url": "https://meli.la/2gtFhy2",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Naty Curvo 2 Lugares Corino Confortável Orgânico Feijão",
            "preco": "R$ 640 (10x de R$ 64 sem juros; desconto exibido de 28%)",
            "url": "https://meli.la/1v5yWob",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; Revestimento Corino; Formato curvo/orgânico Feijão Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá 4 Lugares Beny Com Chaise Esquerdo Linho Bege Bege",
            "preco": "R$ 1.399 (10x de R$ 139,90 sem juros)",
            "url": "https://meli.la/2aUe6pW",
            "categoria": "Sofás",
            "dica": "Características: 4 lugares; Chaise esquerdo; Linho bege Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá Retrátil Reclinável Aconchego 2,70m Bouclê Cinza Cinza",
            "preco": "R$ 2.293 (30% OFF); 10x de R$ 229,31 sem juros; R$ 2.053 com cupom",
            "url": "https://meli.la/348gb8p",
            "categoria": "Sofás",
            "dica": "Características: Retrátil e reclinável (conforme título); 2,70 m (conforme título); Bouclê; Cinza Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá Retrátil Reclinável Zurique 2,70m Suede Velut Marrom Molas no Assento - King House",
            "preco": "R$ 2.299; 10x de R$ 229,90 sem juros; R$ 2.059 com cupom (conforme exibido na página de destino)",
            "url": "https://meli.la/1xRCGWZ",
            "categoria": "Sofás",
            "dica": "Características: 2,70 m; Suede Velut; Marrom; Molas no assento; Retrátil e reclinável Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Canto Retrátil Reclinável Molas 3,00x2,00 Esq Virginia Cinza Suede",
            "preco": "R$ 3.074 (28% OFF); 10x R$ 307,48 sem juros; R$ 2.835 com cupom",
            "url": "https://meli.la/29sW5jh",
            "categoria": "Sofás",
            "dica": "Características: Sofá de canto; Retrátil e reclinável; Com molas; Dimensões indicadas no título: 3,00 x 2,00; Lado esquerdo (Esq); Cor cinza; Revestimento Suede Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Curvo Orgânico Feijão 2 Lugares Confortável 130 Cm",
            "preco": "R$ 441,28 (12x de R$ 42,67 exibido)",
            "url": "https://meli.la/324UeQn",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; 130 cm Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá Living Malibu 230cm Bege Bouclê King House",
            "preco": "R$ 1.786; 10x de R$ 178,66 sem juros; R$ 1.657 com cupom",
            "url": "https://meli.la/2eBgtBB",
            "categoria": "Sofás",
            "dica": "Características: 230 cm (conforme título); Bege; Bouclê; King House Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá Cama Reclinavel Retratil + De 3 Metros Linho E Rodinhas",
            "preco": "R$ 1.929 no Pix; ou R$ 2.097 em 10x de R$ 209,70 sem juros",
            "url": "https://meli.la/21nPS2E",
            "categoria": "Sofás",
            "dica": "Características: Sofá-cama; Reclinável; Retrátil; Mais de 3 metros; Linho; Rodinhas Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá 2 Lugares Pequeno Confortável 1,40 Mts Alice Arapongas Marrom Liso",
            "preco": "R$ 542; R$ 492 com cupom; 10x R$ 54,20 sem juros",
            "url": "https://meli.la/1CTwjkt",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; 1,40 m; Modelo Alice; Arapongas; Marrom liso Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Retrátil E Reclinável Em Couríssimo Areia Bege",
            "preco": "R$ 12.955; 10x de R$ 1.295 sem juros (conforme exibido na página de destino)",
            "url": "https://meli.la/2oLSiCq",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Modular Com Chaise Lançamento Linho Cinza Liso",
            "preco": "R$ 4.699; 10x de R$ 469,90 sem juros",
            "url": "https://meli.la/2Brz2Hf",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Milão 2 Lugares Compacto em Courino Preto Moderno para Sala",
            "preco": "R$ 810,50 (10x de R$ 81,05 sem juros)",
            "url": "https://meli.la/2LY217K",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá 3 Lugares Pés Madeira Bouclê Off-white E Corino Marrom Bege Boucle/couro Sintetico",
            "preco": "R$ 2.867 com cupom (na página hero); também indicado: 10x R$ 310,70 sem juros",
            "url": "https://meli.la/2UFUxgR",
            "categoria": "Sofás",
            "dica": "Características: 3 lugares; Pés de madeira; Bouclê off-white e corino marrom/bege (couro sintético) Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Namoradeira Poltrona Estela Sala De Estar Luxo Conforto Caramelo E Bege Linho",
            "preco": "R$ 672; 10x de R$ 67,20 sem juros (conforme exibido na página de destino)",
            "url": "https://meli.la/2YwXhqz",
            "categoria": "Sofás",
            "dica": "Características: Modelo/tipo: namoradeira poltrona Estela; Cores indicadas no título: caramelo e bege; Material indicado no título: linho; Frete grátis (conforme página de destino) Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Sofá-cama 2 Lugares Reclinável Veludo Captone Estrutura Madeira Cinza 130x190cm",
            "preco": "R$ 962; 12x R$ 93,39 (parcelado, conforme exibido na página de destino)",
            "url": "https://meli.la/2aKEhSb",
            "categoria": "Sofás",
            "dica": "Características: 2 lugares; Reclinável; Veludo Captone; Estrutura de madeira; Cinza; 130x190 cm Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá Retrátil e Reclinável 4 Lugares Suede com USB e Porta-copos 2,30m Milão - Preto",
            "preco": "R$ 1.899 (5% OFF); R$ 1.719 com cupom; 10x de R$ 189,90 sem juros",
            "url": "https://meli.la/1STt4MK",
            "categoria": "Sofás",
            "dica": "Características: 4 lugares; retrátil e reclinável; revestimento suede; USB; porta-copos; 2,30 m; cor preta; modelo Milão Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá de Canto 5 Lug Toronto Base de Madeira Corino Bege",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/2iwaSVZ",
            "categoria": "Sofás",
            "dica": "Características: 5 lugares; Modelo Toronto; Base de madeira; Revestimento corino; Cor bege O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá-cama 3 Lugares Casal Reclinável Linho Matrix Esther Areia",
            "preco": "R$ 1.516 (10% OFF no Pix); ou R$ 1.563 em 10x R$ 156,39 sem juros",
            "url": "https://meli.la/2uBMprx",
            "categoria": "Sofás",
            "dica": "Características: 3 lugares; casal; reclinável; linho; cor areia Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Sofá 2 Lugares Chesterfield Clássico Duque",
            "preco": "R$ 1.494; 10x de R$ 149,41 sem juros; R$ 1.404 com cupom",
            "url": "https://meli.la/1dAYR5T",
            "categoria": "Sofás",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Guarda Roupa Casal Com Espelho 3 Portas Correr Paris",
            "preco": "R$ 869,89 (15% OFF no Pix com cupom); R$ 977,55 em 10x de R$ 97,76 sem juros; R$ 788,89 com cupom",
            "url": "https://meli.la/1nH4gan",
            "categoria": "Guarda-roupas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda Roupa Solteiro Roma 2 Portas Correr 2gav C/ Espelho",
            "preco": "R$ 649,61 (no Pix)",
            "url": "https://meli.la/1BG763J",
            "categoria": "Guarda-roupas",
            "dica": "Características: Solteiro; 2 portas de correr; 2 gavetas; Com espelho Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Guarda Roupa Casal com Espelho 3 Portas Correr Sevilha",
            "preco": "R$ 1.799 (7% OFF); R$ 1.620 com cupom (conforme página de destino)",
            "url": "https://meli.la/2vNY6Ld",
            "categoria": "Guarda-roupas",
            "dica": "Características: Com espelho; 3 portas de correr; Classificação 4,3 de 5 estrelas; Mais de 1.000 vendidos Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda Roupa Casal 3 Portas Correr 2 Gavetas Paris",
            "preco": "R$ 819,21 (7% OFF); 10x de R$ 81,92 sem juros; R$ 729,21 com cupom",
            "url": "https://meli.la/1JiFNcb",
            "categoria": "Guarda-roupas",
            "dica": "Características: 3 portas de correr; 2 gavetas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda Roupa Casal 8 Portas E 6 Gavetas Master Branco Branco",
            "preco": "R$ 1.437; 10x de R$ 143,75 sem juros (observado na página social)",
            "url": "https://meli.la/147omG1",
            "categoria": "Guarda-roupas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armario Multiuso Cordoba 2 Pts. 7 Prateleiras Chave Branco",
            "preco": "R$ 457,69; 12x de R$ 44,26",
            "url": "https://meli.la/1YS2PSc",
            "categoria": "Guarda-roupas",
            "dica": "Características: 2 portas; 7 prateleiras; com chave; branco Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Quarto Multiuso Sapatos Livros Organizador",
            "preco": "R$ 253,51 (12x R$ 24,80, conforme cartão principal)",
            "url": "https://meli.la/2DGtzvM",
            "categoria": "Guarda-roupas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda Roupa Casal Grande 3 Portas Correr 6 Gavetas Sevilha",
            "preco": "R$ 1.649; 10x de R$ 164,99 sem juros; R$ 1.470 com cupom",
            "url": "https://meli.la/2wkZ8rY",
            "categoria": "Guarda-roupas",
            "dica": "Características: 3 portas de correr; 6 gavetas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Modulado Com Vidro Reflecta E Led Mdf Off White",
            "preco": "R$ 4.559; 10x de R$ 456 sem juros",
            "url": "https://meli.la/2vRfggG",
            "categoria": "Guarda-roupas",
            "dica": "Características: MDF; Off White; Vidro Reflecta; LED Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal 6 Portas Com Pés Com Led Imperatriz",
            "preco": "R$ 3.249; 10x de R$ 325 sem juros",
            "url": "https://meli.la/1Wap2Vv",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; com pés; com LED Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal Com Led 6 Portas Com Vidro Reflecta Freijó",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/2i9cZV1",
            "categoria": "Guarda-roupas",
            "dica": "Características: Casal; 6 portas; Com LED; Com vidro reflecta; Freijó O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal 6 Portas Reflecta Com Pés E Led Naturale",
            "preco": "R$ 3.879 (10x de R$ 387,92 sem juros; página também indica 9% OFF)",
            "url": "https://meli.la/222VeSL",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; Reflecta; com pés; com LED; Naturale Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal Com 6 Portas Reflecta Com Pés 100% MDF Off White",
            "preco": "R$ 2.717",
            "url": "https://meli.la/2W7WmeH",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; com pés; 100% MDF; cor Off White Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-Roupa Casal Gelius Móveis Lumina de 6 Portas e 6 Gavetas com LED",
            "preco": "R$ 4.549 no Pix; ou R$ 4.749 em 10x de R$ 475 sem juros",
            "url": "https://meli.la/1paDYCa",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; 6 gavetas; com LED; Marca indicada: Gelius Móveis; Linha/modelo indicado: Lumina Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda Roupa Casal 8 Portas 6 Gavetas Master Santos Andirá Jatobá",
            "preco": "R$ 1.249; 10x de R$ 125 sem juros; R$ 1.160 com cupom",
            "url": "https://meli.la/1Wd66XC",
            "categoria": "Guarda-roupas",
            "dica": "Características: 8 portas; 6 gavetas; Modelo Master; Santos Andirá; Jatobá Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal Ripado Com Espelhos 2 Portas E 4 Wt",
            "preco": "R$ 1.719 (10x R$ 172 sem juros; página de destino)",
            "url": "https://meli.la/2wCKMSV",
            "categoria": "Guarda-roupas",
            "dica": "Características: Casal; Ripado; Com espelhos; 2 portas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-Roupa Solteiro Yescasa 2 Portas com Espelho 131x202cm MDP",
            "preco": "R$ 1.099; 10x R$ 110 sem juros",
            "url": "https://meli.la/2XWvzn9",
            "categoria": "Guarda-roupas",
            "dica": "Características: 2 portas; com espelho; 131x202cm; MDP Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa Casal Com 6 Portas Reflecta Com Pés 100% Mdf Naturale",
            "preco": "R$ 2.617 (22% OFF no Pix); ou R$ 3.079 em 10x R$ 308 sem juros",
            "url": "https://meli.la/1mqCxYY",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; com pés; 100% MDF; acabamento Naturale Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-Roupa Casal Zanzini Atraente Com 2 Portas de Correr e 6 Gavetas Branco Absoluto",
            "preco": "R$ 2.999; 10x de R$ 300 sem juros",
            "url": "https://meli.la/1H6o99G",
            "categoria": "Guarda-roupas",
            "dica": "Características: 2 portas de correr; 6 gavetas; Cor: Branco Absoluto; Marca indicada na página: Zanzini Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Armario Lavanderia Multiuso 2 Portas",
            "preco": "R$ 423,61; 8x de R$ 52,95 sem juros",
            "url": "https://meli.la/1n5ihvV",
            "categoria": "Guarda-roupas",
            "dica": "Características: 2 portas Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Guarda-roupa 4 Portas 4 Gavetas Americano Henn Branco",
            "preco": "R$ 1.187 com cupom (6% OFF); ou R$ 1.263 em 10x de R$ 126,30 sem juros",
            "url": "https://meli.la/2RP85dv",
            "categoria": "Guarda-roupas",
            "dica": "Características: 4 portas; 4 gavetas; Marca Henn; Cor branca Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Guarda-roupa Casal 6 Portas 4 Gavetas Espresso Móveis Nova York Duna MDP/MDF",
            "preco": "R$ 2.324; 12x de R$ 223,47 (modalidade parcelada exibida)",
            "url": "https://meli.la/2LUPtGw",
            "categoria": "Guarda-roupas",
            "dica": "Características: 6 portas; 4 gavetas; MDP/MDF; Marca: Espresso Móveis; Modelo: Nova York Duna Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Guarda Roupa Casal Ripado 6 Portas 6 Gavetas 275cm Espresso",
            "preco": "R$ 2.259 (10x de R$ 226 sem juros, conforme página social)",
            "url": "https://meli.la/1DSDii2",
            "categoria": "Guarda-roupas",
            "dica": "Características: Casal; 6 portas; 6 gavetas; 275 cm; Espresso Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Guarda-Roupa Casal Reno de MDF com 6 Portas, 6 Gavetas e Espelho",
            "preco": "R$ 2.158; 10x R$ 215,87 sem juros (conforme página de destino)",
            "url": "https://meli.la/1kTfP2o",
            "categoria": "Guarda-roupas",
            "dica": "Características: MDF; 6 portas; 6 gavetas; espelho Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cadeira de sol para piscina / espreguiçadeira de corda náutica",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/2XzxmFQ",
            "categoria": "Cadeiras e banquetas",
            "dica": "Confira as especificações completas no anúncio. O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cadeira Gamer Racer Fx Falcon Reclinavel Giratoria Mgm Flex",
            "preco": "R$ 508,56; 10x de R$ 50,86 sem juros",
            "url": "https://meli.la/1rGfqsk",
            "categoria": "Cadeiras e banquetas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Kit 4 Cadeiras De Jantar Charles Eames Wood Leda Design",
            "preco": "R$ 553,90 com cupom (44% OFF)",
            "url": "https://meli.la/1Q2kyLe",
            "categoria": "Cadeiras e banquetas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Kit 2 Banco Banquetas Baixa Cromada C/ Encosto",
            "preco": "R$ 362,73 (7x de R$ 51,82 sem juros)",
            "url": "https://meli.la/33G9pFV",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Kit com 2 banquetas; Baixa; Cromada; Com encosto Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "01 Banqueta Alta Com Encosto Madeira Forte Natural Envernizado",
            "preco": "R$ 214,56; 6x de R$ 35,76 sem juros",
            "url": "https://meli.la/1cdmR18",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Banqueta alta com encosto; Madeira forte natural envernizado Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Kit 2 Banqueta Tolix Stool Iron Design Metal Industrial 76cm",
            "preco": "R$ 418,90; 12x R$ 40,51; R$ 25 OFF com cupom (conforme captura da página social)",
            "url": "https://meli.la/28spmAx",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Kit com 2 banquetas; Design Tolix Stool Iron; Altura indicada no título: 76 cm Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Kit 3 Banqueta Cadeira Alta Cozinha Balcão Promoção",
            "preco": "R$ 422; 12x de R$ 40,81",
            "url": "https://meli.la/1G4DGnn",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Kit com 3 banquetas; Banqueta alta; Indicada no título para cozinha e balcão; Marca: Itagold Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Chaise Barcelona Em Alumínio Para Área, Piscina, Jardim",
            "preco": "R$ 2.849 (10x R$ 284,93 sem juros); R$ 2.609 com cupom",
            "url": "https://meli.la/14kT55i",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Título especifica chaise Barcelona em alumínio para área, piscina e jardim. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Kit 4 Cadeiras Sala De Jantar Estofada Linho Encosto Tela Liso Madeira Linho Bege",
            "preco": "R$ 1.265; 10x R$ 126,56 sem juros",
            "url": "https://meli.la/1uLVYrH",
            "categoria": "Cadeiras e banquetas",
            "dica": "Características: Kit com 4 cadeiras (conforme título); Estofada em linho (conforme título); Encosto em tela (conforme título); Madeira; cor/tecido informados no título como linho bege Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Kit 3 Banquetas Bancada Alta Madeira Cozinha Bistro Balcão Bege/nature",
            "preco": "R$ 1.049; 10x R$ 104,96 sem juros",
            "url": "https://meli.la/1dHrj3Z",
            "categoria": "Cadeiras e banquetas",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cômoda Gaveteiro 8 Gavetas Para Quarto Com Pés Raissa",
            "preco": "R$ 319,90 (12x de R$ 31,29)",
            "url": "https://meli.la/1P9v4f3",
            "categoria": "Cômodas",
            "dica": "Características: 8 gavetas; com pés Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Comoda Raissa 8 Gavetas Com Pés",
            "preco": "R$ 365,41 no Pix (23% OFF); R$ 429,90 em 8x de R$ 53,74 sem juros; a página também exibia R$ 322,91 com cupom",
            "url": "https://meli.la/2Mepjhe",
            "categoria": "Cômodas",
            "dica": "Características: 8 gavetas; com pés Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Comoda Quarto 5 Gavetas Organizador Multiuso Mdf/mdp Moderna Cedro",
            "preco": "R$ 557,51; 10x de R$ 55,75 sem juros",
            "url": "https://meli.la/2L3VcGu",
            "categoria": "Cômodas",
            "dica": "Características: 5 gavetas; Organizador multiuso; MDF/MDP; Moderna Cedro Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Aéreo De Cozinha 150cm 3 Portas Argélia - Lumil",
            "preco": "R$ 389,47; 7x R$ 55,64 sem juros",
            "url": "https://meli.la/2CpeXxf",
            "categoria": "Armários",
            "dica": "Características: 150 cm; 3 portas; Marca/modelo mostrado no título: Lumil Argélia Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Banco De Madeira Francês 7 Reguas 150 Cm Marrom",
            "preco": "R$ 640; 10x de R$ 64 sem juros",
            "url": "https://meli.la/13ExxWf",
            "categoria": "Outros móveis",
            "dica": "Características: 7 réguas; 150 cm; Marrom Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Armário Sapateira 4 Portas Basculante Safira",
            "preco": "R$ 239,90 (12x de R$ 23,75; página também exibia R$ 40 OFF com cupom)",
            "url": "https://meli.la/1DknMss",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Gabinete De Pia Gemeos 2,00m",
            "preco": "R$ 419,90; 8x R$ 52,49 sem juros; R$ 369,90 com Cupom (conforme página hero)",
            "url": "https://meli.la/1DTWJtN",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Sapateira Organizadora 3 Portas Safira",
            "preco": "R$ 179,90 (preço exibido na página de destino; 12x de R$ 17,78; também indicada oferta de R$ 10 OFF com cupom)",
            "url": "https://meli.la/22QdVVR",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Estante Plástica Preta Com 5 Prateleiras Agraplast 872 Preto",
            "preco": "R$ 86,40",
            "url": "https://meli.la/2SfTHVy",
            "categoria": "Outros móveis",
            "dica": "Características: Estante plástica preta; 5 prateleiras; Agraplast 872 Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Rede De Dormir Descanso Casal Reforçada Premium - Life",
            "preco": "R$ 78,90",
            "url": "https://meli.la/2CvHftD",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Puff Retro Suede Pé Palito Descanso De Pé",
            "preco": "R$ 244,81 (15% OFF); 6x de R$ 40,80 sem juros",
            "url": "https://meli.la/2ZAmwWW",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Estante Com Porta - Madeira - Cor Antique - Cr922 Marrom Antique",
            "preco": "R$ 699; 10x de R$ 69,90 sem juros (conforme página social)",
            "url": "https://meli.la/16ggmXd",
            "categoria": "Outros móveis",
            "dica": "Características: Estante com porta; Madeira; Cor Antique; Marrom Antique Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Poltrona Confortável Jardim Varanda Fibra Sintética Estofada",
            "preco": "R$ 945,11; 10x de R$ 94,51 sem juros (conforme exibido no perfil afiliado)",
            "url": "https://meli.la/2uetSeH",
            "categoria": "Outros móveis",
            "dica": "Características: Fibra sintética; Estofada; Indicada no título para jardim e varanda; Classificação 5,0 de 5 estrelas; Mais de 25 produtos vendidos Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Geladeira Top Class Batrol Branco",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/27SkcZb",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Balcão Madesa Glamy 60 Cm 1 Porta - Rustic Rustic",
            "preco": "R$ 546,21; 10x de R$ 54,62 sem juros",
            "url": "https://meli.la/1q7Apn8",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cabeceira Em Placa Estofada Cama Box - 1 Placa 30cmx40cm",
            "preco": "R$ 34 (preço mostrado na página social; modalidade não indicada)",
            "url": "https://meli.la/1Q39kXu",
            "categoria": "Outros móveis",
            "dica": "Características: 1 placa; 30 cm x 40 cm Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Arara Dupla Para Roupas Com Sapateira Reforçada Profissional Preto",
            "preco": "R$ 178,99; 5x de R$ 35,80 sem juros",
            "url": "https://meli.la/2eHmrKU",
            "categoria": "Outros móveis",
            "dica": "Características: Arara dupla para roupas; Com sapateira reforçada; Profissional; Preto Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Gaveteiro Maia Com Chave Preto Politorno Móveis Preto",
            "preco": "R$ 299,99; 6x de R$ 50 sem juros (conforme página de destino)",
            "url": "https://meli.la/1EBvSqJ",
            "categoria": "Outros móveis",
            "dica": "Características: Com chave; Cor preta; Marca Politorno Móveis Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Poltrona Barcelona Base Cromada - Couro Natural Caramelo Diversas",
            "preco": "R$ 2.189,00; 10x de R$ 218,90 sem juros",
            "url": "https://meli.la/2E8eKbL",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Multiuso Aéreo Cabideiro Grécia Branco - Lyam Decor",
            "preco": "R$ 202,46; 6x de R$ 33,74 sem juros",
            "url": "https://meli.la/21wFS4s",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Banco De Jardim Frances 7 Réguas 150 Cm Madeira De Lei Praça",
            "preco": "R$ 855,82; 10x de R$ 85,58 sem juros",
            "url": "https://meli.la/2pjCFgV",
            "categoria": "Outros móveis",
            "dica": "Características: Material: Madeira de lei; Comprimento: 150 cm; Tipo: Banco de jardim; Modelo: Frances com 7 réguas; Cor: Natural madeira Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Penteadeira 5 Gavetas Giulia Yescasa Off White",
            "preco": "R$ 729,99; 10x de R$ 73 sem juros",
            "url": "https://meli.la/15Lquyu",
            "categoria": "Outros móveis",
            "dica": "Características: 5 gavetas; Modelo Giulia; Marca Yescasa; Cor off white Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Penteadeira com Espelho 2 Portas 3 Gavetas Carisma Demóbile",
            "preco": "R$ 519 (35% OFF); 12x de R$ 50,19",
            "url": "https://meli.la/2pbZ6jD",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cabeceira Queen Madeira Eucalipto Corino Preto Cama Box 160cm",
            "preco": "R$ 385,18 (7x de R$ 55,03 sem juros, conforme página de destino)",
            "url": "https://meli.la/1V66gT8",
            "categoria": "Outros móveis",
            "dica": "Características: Queen; 160 cm; Madeira de eucalipto; Revestimento em corino; Cor preta; Para cama box Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cabeceira Casal Estofada 1,40cm + Kit Fixação - Cores Cor Corino Branco",
            "preco": "R$ 365,55; 7x de R$ 52,22 sem juros (conforme página social)",
            "url": "https://meli.la/32wjoWX",
            "categoria": "Outros móveis",
            "dica": "Características: Casal; 1,40 cm; estofada; inclui kit de fixação; corino branco (conforme título exibido) Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Armario Aereo 2 Portas 1 Nicho Cozinha Lavanderia 60cm Mdf Cedro",
            "preco": "Preço a confirmar no anúncio.",
            "url": "https://meli.la/1361qSk",
            "categoria": "Outros móveis",
            "dica": "Características: 2 portas; 1 nicho; 60 cm; MDF; Cedro; Indicado no título para cozinha/lavanderia; cozinha/lavanderia Os registros consultados mostraram valores diferentes: R$ 687; 12x de R$ 66,53 | R$ 687,99. Confira o preço vigente no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Puff Banco Banqueta Estofada Boucle Decoração Moderno Luxo",
            "preco": "R$ 432,94; 8x de R$ 54,12 sem juros (valor exibido na página social)",
            "url": "https://meli.la/1mHRxqk",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Para Cozinha 13 Portas 2 Gavetas Ágata EB Cinamomo/grafite",
            "preco": "Preço a confirmar no anúncio.",
            "url": "https://meli.la/1d9JwTp",
            "categoria": "Outros móveis",
            "dica": "Características: 13 portas; 2 gavetas; acabamento/cor Cinamomo/grafite; Cinamomo/grafite Os registros consultados mostraram valores diferentes: R$ 1.149 no Pix; R$ 1.248 em 10x de R$ 124,90 sem juros; R$ 1.066 com cupom | R$ 1.124 (29% OFF no Pix); ou R$ 1.248 em 10x de R$ 124,90 sem juros; R$ 1.043 com cupom. Confira o preço vigente no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Puff Organico Baú Reforçado 3 Em 1 Mesa De Centro Bege",
            "preco": "R$ 662,80; 10x de R$ 66,28 sem juros",
            "url": "https://meli.la/341uj6o",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Multiuso Aéreo Suspenso Com Nicho Cozinha/lavanderia Preto",
            "preco": "R$ 469,59; 9x de R$ 52,18 sem juros",
            "url": "https://meli.la/2WNbb5Y",
            "categoria": "Outros móveis",
            "dica": "Características: Cor preta (conforme título do item); Armário aéreo multiuso com nicho, para cozinha/lavanderia (conforme título do item) Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Puff Baú Banqueta Redondo Mesinha De Centro Sala Quarto Luxo Cinza",
            "preco": "R$ 854,99; 12x de R$ 82,68",
            "url": "https://meli.la/2S3ZpdL",
            "categoria": "Outros móveis",
            "dica": "Características: O título identifica o item como puff baú/banqueta redonda e mesinha de centro.; O título informa uso para sala/quarto e cor cinza. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Balcão Para Cooktop 4/5 Bocas Cozinha Multiuso Com Nicho Preto",
            "preco": "R$ 998,59; 10x de R$ 99,86 sem juros",
            "url": "https://meli.la/1UqMgWa",
            "categoria": "Outros móveis",
            "dica": "Características: Indicado no título para cooktop de 4/5 bocas; Cozinha multiuso com nicho; Cor preta Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário Para Cozinha Balcão Pia Branco",
            "preco": "R$ 362,08; 7x de R$ 51,73 sem juros",
            "url": "https://meli.la/1egC6Sf",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Tábua De Passar Roupa Com Armario Balcão Multiuso 2 Portas Lisa Branco",
            "preco": "R$ 898,99; 12x de R$ 86,93 (modalidade exibida na página; forma de pagamento não especificada)",
            "url": "https://meli.la/22Pnhjk",
            "categoria": "Outros móveis",
            "dica": "Características: Armário/balcão multiuso; 2 portas; Lisa; Branco Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armario Aereo 2 Portas 1 Nicho Cozinha Lavanderia 60cm Mdf",
            "preco": "R$ 687,99; 12x de R$ 66,53 (modalidade de pagamento exibida no cartão)",
            "url": "https://meli.la/2S5pxbo",
            "categoria": "Outros móveis",
            "dica": "Características: 2 portas; 1 nicho; 60 cm; MDF; indicado no título para cozinha/lavanderia Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Balcão Armario Para Cooktop 4/5 Bocas Com Nicho Para Forno Cedro",
            "preco": "R$ 998,59; 12x de R$ 96,94",
            "url": "https://meli.la/1shXRkm",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Armário Para Banheiro Lavabo Suspenso Organizador Com Cuba Preto Um Furo",
            "preco": "R$ 454,59; 12x de R$ 43,96 (modalidade parcelada exibida)",
            "url": "https://meli.la/17QXFuk",
            "categoria": "Outros móveis",
            "dica": "Características: Suspenso; Organizador; Com cuba; Preto; Um furo Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Báu Recamier Sala/quarto Várias Cores 150cm",
            "preco": "R$ 465,20; 9x de R$ 51,69 sem juros",
            "url": "https://meli.la/32BUAG8",
            "categoria": "Outros móveis",
            "dica": "Características: 150 cm; Várias cores Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Puff Banco Moderno Courano Luxo Sala Quarto Escritório Loja Preto",
            "preco": "R$ 898; 10x de R$ 89,86 sem juros",
            "url": "https://meli.la/15zFSWq",
            "categoria": "Outros móveis",
            "dica": "Características: Tipo/nome apresentado: puff banco; Courano; Cor preta; Título menciona sala, quarto, escritório e loja Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Poltrona Cadeira Exótica Tantra Divã Sofá Quarto Preto Desenho Do Tecido Liso",
            "preco": "R$ 1.650; 10x de R$ 165 sem juros",
            "url": "https://meli.la/1e3tBzD",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Buffet Para Sala De Jantar 3 Portas Jurerê Off White Casa Lustre Design Moderno",
            "preco": "R$ 579,90; 12x de R$ 56,08 (conforme página social)",
            "url": "https://meli.la/2B22SHz",
            "categoria": "Outros móveis",
            "dica": "Características: 3 portas; cor Off White; design moderno Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Cozinha Modulada 6 Peças Com Armário Aéreo 2 Portas Bj",
            "preco": "R$ 2.588; 10x de R$ 258,81 sem juros (conforme página de destino)",
            "url": "https://meli.la/1z38VdK",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Armário de Cozinha Poliman Móveis Clarice 12 Portas 1 Gaveta",
            "preco": "R$ 597,31 (37% OFF no Pix); R$ 678,76 em 10x de R$ 67,88 sem juros; R$ 566,51 com cupom",
            "url": "https://meli.la/1XDN95q",
            "categoria": "Outros móveis",
            "dica": "Características: 12 portas; 1 gaveta Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Cozinha Completa Modulada Americana Com Vidro Reflecta Branco/azul",
            "preco": "R$ 1.275; 10x de R$ 127,50 sem juros; R$ 1.185 com cupom",
            "url": "https://meli.la/2uyBNMC",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Balcão para Cooktop 5 Bocas Turim de MDP Branco Kaiki Móveis",
            "preco": "R$ 169,09 no Pix; R$ 189,99 em outros meios",
            "url": "https://meli.la/2DgEuUN",
            "categoria": "Outros móveis",
            "dica": "Características: Para cooktop de 5 bocas; Material: MDP; Cor: branco; Marca: Kaiki Móveis; Modelo: Turim Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Armário Para Cozinha 13 Portas 2 Gavetas Agata Cinamomo/off White",
            "preco": "R$ 1.149 (25% OFF no Pix); R$ 1.248 em 10x de R$ 124,90 sem juros; R$ 1.066 com cupom",
            "url": "https://meli.la/1P3Lp9X",
            "categoria": "Outros móveis",
            "dica": "Características: 13 portas; 2 gavetas; Cinamomo/off White Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto de Canto Alemão Viero 2 Cadeiras Bege Mesa Quadrada MDP",
            "preco": "R$ 1.253 (22% OFF no Pix); ou R$ 1.377 em 10x de R$ 137,77 sem juros; a página também mostrava R$ 1.172 com cupom.",
            "url": "https://meli.la/1GrwQSA",
            "categoria": "Outros móveis",
            "dica": "Características: 2 cadeiras; cor bege; mesa quadrada; MDP Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Conjunto Buffet Mônaco E Cristaleira Moss Ec Cumaru/opala",
            "preco": "R$ 1.662 (5% OFF no Pix); R$ 1.749 em 10x R$ 175 sem juros; R$ 1.577 com Cupom",
            "url": "https://meli.la/2ubiQKM",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. Preço observado em 06/12/2026; pode mudar. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      },
      {
            "nome": "Cristaleira Londres 2 Portas de Vidro e Gaveta 75x178cm Creme/freijó",
            "preco": "R$ 498,58 (48% OFF no Pix); R$ 541,94 em 10x de R$ 54,19 sem juros",
            "url": "https://meli.la/1y14PBi",
            "categoria": "Outros móveis",
            "dica": "Características: 2 portas de vidro; gaveta; 75x178 cm; cor Creme/freijó Preço observado em 06/12/2026; pode mudar."
      },
      {
            "nome": "Cristaleira MDF Moderna Off White Gelius Móveis Luminare com Espelho e LED",
            "preco": "Preço não informado — confira no anúncio.",
            "url": "https://meli.la/2QVdmcb",
            "categoria": "Outros móveis",
            "dica": "Confira as especificações completas no anúncio. O preço não apareceu na consulta; confirme o valor no anúncio. Algumas informações foram vistas apenas no destaque da oferta; confirme os detalhes e condições no anúncio."
      }
]
  },
  {
    "id": "pin-ofertas-brinquedos-natal-shopee-2026",
    "slug": "ofertas-brinquedos-natal-shopee-2026",
    "locale": "pt",
    "titulo": "Ofertas de brinquedos para o Natal na Shopee: ideias de presentes",
    "descricao": "Está procurando um presente de Natal divertido para as crianças? Reunimos 179 ofertas de brinquedos da Shopee para diferentes estilos de brincadeira: jogos educativos, blocos de montar, carrinhos, bonecas, brinquedos musicais, faz de conta e opções sensoriais. Confira as ofertas, compare as opções e veja os detalhes de cada anúncio antes de escolher. Preços consultados em 06/12/2026 e sujeitos a alteração.",
    "imagem": "/assets/images/capa-ofertas-brinquedos-natal.webp",
    "destaque": true,
    "categoriaId": "ofertas",
    "publicadoEm": "2026-12-06",
    "tags": [
      "Brinquedos de Natal",
      "Presentes de Natal",
      "Brinquedos infantis",
      "Ofertas Shopee",
      "Brinquedos educativos",
      "Carrinhos",
      "Bonecas",
      "Faz de conta",
      "Achadinhos"
    ],
    "dicaUso": "Antes de comprar, confira a faixa etária indicada, os materiais, as dimensões, as avaliações do vendedor, o prazo de entrega e o preço final no anúncio. Os preços e a disponibilidade podem mudar sem aviso. Alguns links são de afiliado e podem gerar comissão para o site, sem custo adicional para você.",
    "links": [
      {"nome": "Bola Antiestresse Giratória com Fidget Toy Sensorial Portátil para Relaxar Cores Variadas-Presente de Dia das Crianças", "preco": "R$12,87", "url": "https://s.shopee.com.br/gSCTPLhDp", "dica": "Desconto informado no anúncio: 68% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Lança Bolhas Sabão Automático Brinquedo Infantil Menino Menina Festa Aniversário Presente Elétrico", "preco": "R$21,99", "url": "https://s.shopee.com.br/2gDGr7QTP0", "dica": "Desconto informado no anúncio: 27% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Cubo de Gelo Macio Anti Estresse Brinquedo de Apertar Infantil Elástico Sensorial", "preco": "R$21,50 - R$39,50", "url": "https://s.shopee.com.br/2BH0GDfW2m", "dica": "Desconto informado no anúncio: 57% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Lousa Mágica Tela Lcd Tablet Infantil De Escrever E Desenhar 8.5/10/12 Polegadas brinquedo infantil Para menina/menino", "preco": "R$13,98", "url": "https://s.shopee.com.br/2qWh3Tl6gw", "dica": "Desconto informado no anúncio: 74% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Cubo de Gelo Anti Stress Retorno Rápido com Glitter Brinquedo Sensorial 5cm 3 Cores", "preco": "R$20,99 - R$56,99", "url": "https://s.shopee.com.br/4Vev2YrQ6S", "dica": "Desconto informado no anúncio: 48% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Bun Sensorial 2 Estilos 2 Tamanhos 6 Cores Brinquedo Macio Anti Estresse Retorno Lento 3+", "preco": "R$15,99", "url": "https://s.shopee.com.br/AUw8Bbh1uI", "dica": "Desconto informado no anúncio: 78% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Brinquedo Cacto Dançante Falante Imita Voz Com Musicas Interativo Brinca", "preco": "R$30,99", "url": "https://s.shopee.com.br/1LhtGmgKjR", "dica": "Desconto informado no anúncio: 69% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit de Brinquedo Educativo Montessori de Madeira - Formas Geométricas - 3 Jogos", "preco": "R$49,99", "url": "https://s.shopee.com.br/1CVgLgC3N", "dica": "Desconto informado no anúncio: 29% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Fada Voadora com Sensor Controle Brinquedo Fadinha Mágica Infantil", "preco": "R$37,20", "url": "https://s.shopee.com.br/70MG1EF8nh", "dica": "Desconto informado no anúncio: 38% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit 40 Carrinhos de Brinquedo de Metal com Caixa Organizadora - Presente Perfeito para Aventuras e Diversão", "preco": "R$44,59", "url": "https://s.shopee.com.br/8fUU0J4PAx", "dica": "Desconto informado no anúncio: 50% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Ursinho Gummy Bear com Glitter Macio de Apertar Antiestresse Brinquedo Sensorial Fofo Colorido", "preco": "R$23,99 - R$79,99", "url": "https://s.shopee.com.br/6q2poxOB9t", "dica": "Desconto informado no anúncio: 37% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "KIT 10/20/30/50 Squishy Bichinho Macio Fofo de Apertar Anti Stress Mochi De Brincar Pop It Fidget", "preco": "R$19,74", "url": "https://s.shopee.com.br/7AfgDaM5rf", "dica": "Desconto informado no anúncio: 34% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Cozinha Infantil De Brinquedo Completa Sai Água de Verdade", "preco": "R$93,01", "url": "https://s.shopee.com.br/LpM52hiTZ", "dica": "Desconto informado no anúncio: 35% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Gigante Do Queijo Da Vaselina , Brinquedo Não Rebote Inquietação Moldável Alívio Estresse Para Crianças E Adulto", "preco": "R$32,90", "url": "https://s.shopee.com.br/70MG1J9CdJ", "dica": "Desconto informado no anúncio: 72% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit 9 Carrinhos Patrulha Canina De Fricção - Envio Imediato", "preco": "R$63,39", "url": "https://s.shopee.com.br/7VIWcFFDGu", "dica": "Desconto informado no anúncio: 47% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Caminhão Tiranossauro Rex Rampa com Pista e Carrinhos", "preco": "R$59,98", "url": "https://s.shopee.com.br/1gKjfXkIUJ", "dica": "Desconto informado no anúncio: 68% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Squishy Stress Balls Cube Ocean 3cm Sensory Fidget Toy Squeeze Brinquedos Slime De Aumento Lento Para Crianças E Adultos", "preco": "R$12,60", "url": "https://s.shopee.com.br/5fqsQudOcP", "dica": "Desconto informado no anúncio: 46% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Miniatura de Brinquedo Mini Picape Saveiro Rodas Livres no Plástico 22x8x7cm Lançamento Diverplas 2026", "preco": "R$20,90", "url": "https://s.shopee.com.br/20xa4BmcUU", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "KIT 4 AMIGUINHOS DIVERTIDOS PARA BANHO – DIVERSÃO NA ÁGUA! 🐥🐧🐢", "preco": "R$28,90", "url": "https://s.shopee.com.br/1LhtGyxPr2", "dica": "Desconto informado no anúncio: 10% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Cozinha Brinquedo Infantil Fogão Forno Panelinhas Xícaras Acessórios Faz de Conta", "preco": "R$29,98", "url": "https://s.shopee.com.br/5Aubq2ZH9S", "dica": "Desconto informado no anúncio: 32% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Jogo da Forca Educativo com Boneco Magnético Diversão em Família Criança - Multikids", "preco": "R$43,90", "url": "https://s.shopee.com.br/1152sOxX6X", "dica": "Desconto informado no anúncio: 63% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Blocos Magnéticos de Montar Infantil Brinquedo Educativo", "preco": "R$68,46", "url": "https://s.shopee.com.br/5LE22Nce4B", "dica": "Desconto informado no anúncio: 43% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Super Brinquedo de Água Infantil Spray Jato Forte Para Crianças Piscina Praia Quintal Verão - Presente de Natal", "preco": "R$60,00", "url": "https://s.shopee.com.br/1LhtH2ibJ8", "dica": "Desconto informado no anúncio: 88% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Guitarra e Microfone Infantil Instrumento Brinquedo Musical com Luz e Som", "preco": "R$79,90", "url": "https://s.shopee.com.br/30q7G7bVZr", "dica": "Desconto informado no anúncio: 50% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "CASINHA de brinquedo infantil masculino feminino (zp-1728)", "preco": "R$38,80", "url": "https://s.shopee.com.br/50bBdoTyJO", "dica": "Desconto informado no anúncio: 50% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Jogo Barril Pirata Pula Pula 16 adagas - Tamanho Médio 13x9cm", "preco": "R$15,99", "url": "https://s.shopee.com.br/8VB3oG7RaK", "dica": "Desconto informado no anúncio: 47% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Brinquedos de Menino Comidinha de Brinquedo Infantil Menina Caixa Registradora Cozinha Infantil", "preco": "R$24,90", "url": "https://s.shopee.com.br/AAJHnLIIIJ", "dica": "Desconto informado no anúncio: 72% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Carrinho De Boneca Grande 2 Em 1 Com Boneca Lola Baby Realista Com Acessório Chupeta Rosa Menina Brinquedo Infantil", "preco": "R$49,90", "url": "https://s.shopee.com.br/907KPDHnIx", "dica": "Desconto informado no anúncio: 41% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "50 Estilos De Brinquedos Bonitos Para A Construção De Pequenos Animais", "preco": "R$12,32", "url": "https://s.shopee.com.br/1CVggpJE1", "dica": "Desconto informado no anúncio: 35% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Carrinho de Controle Remoto Robô Transformer Homem Aranha Infantil Que Vira Robô Recarregavel", "preco": "R$104,41", "url": "https://s.shopee.com.br/3VmNr8p7kJ", "dica": "Desconto informado no anúncio: 15% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Dinossauro Rex de Brinquedo Solta Fumaça e Anda Realista Tiranossauro", "preco": "R$59,89", "url": "https://s.shopee.com.br/6q2ppHXHqZ", "dica": "Desconto informado no anúncio: 33% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Magic Mixies Crystal Ball - Bola De Cristal - Candide", "preco": "R$996,36", "url": "https://s.shopee.com.br/6q2ppJ654o", "dica": "Desconto informado no anúncio: 5% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Magic Mixies Crystal Ball Bola De Cristal Candide", "preco": "R$445,74", "url": "https://s.shopee.com.br/5VXSEsNx2v", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Magic Mixies Pixie Supremes Espelho Mágico 50+ Sons E Frases", "preco": "R$827,08", "url": "https://s.shopee.com.br/5LE22aXKEF", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Magic Mixies Gênio da Lâmpada Azul", "preco": "R$387,60", "url": "https://s.shopee.com.br/9KkAnxUY7s", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Mixies Mágicas-Mixies Mágicas Mistura Magia Caldeirão Multicolor Unicorn Doll Toy Magic Pot Toy", "preco": "R$197,17", "url": "https://s.shopee.com.br/20xa4UwXlB", "dica": "Desconto informado no anúncio: 38% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Magic Mixies Mixilings Casa Da Árvore Crystal Woods Candide", "preco": "R$180,50", "url": "https://s.shopee.com.br/1gKjfu1oDx", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Magic Mixies Mixilings Casa Da Árvore Crystal Woods Candide", "preco": "R$313,36", "url": "https://s.shopee.com.br/qlcgODNNy", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Magic Mixies Mixlings Magic Potions Truckk Crystal Woods", "preco": "R$152,00", "url": "https://s.shopee.com.br/6VPzQoqv2t", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Magic Mixies Pixlings", "preco": "R$284,05", "url": "https://s.shopee.com.br/1CVgt6sAs", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "MAGIC MIXIES - MIXLINGS PLAYSET - CANDIDE", "preco": "R$473,86", "url": "https://s.shopee.com.br/40ieSFvi3d", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "BONECA LOL SURPRISE OMG MOVIE DOLL ASST - STARLTE - 8983 - CANDIDE", "preco": "R$830,94", "url": "https://s.shopee.com.br/9pgRP5WXNA", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca LOL Surprise OMG Crystal Star - Candide", "preco": "R$700,95", "url": "https://s.shopee.com.br/4qHlRv6u8d", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "LOL Suprise OMG Remix Plane - Candide", "preco": "R$1.136,20", "url": "https://s.shopee.com.br/2qWh4GI25I", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Lol Surprise Omg Jennie 2026 Blackpink Com Poster", "preco": "R$551,99", "url": "https://s.shopee.com.br/8KrdcNoEcw", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Lol Surprise Omg New Remix Pop B.b.  25 Surpresas", "preco": "R$775,10", "url": "https://s.shopee.com.br/3B9XSubxEO", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "LOL SURPRISE OMG DOLL CORE ASST WAVE 3- REF.8947", "preco": "R$427,41", "url": "https://s.shopee.com.br/6q2ppfAOQY", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "BONECA LOL SURPRISE OMG CORE OPPOSITES - SERIES 4 - SPICY BABE - 8973 - CANDIDE", "preco": "R$569,98", "url": "https://s.shopee.com.br/6VPzR47CaJ", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Lol Surprise Omg Rosalía 2026 Com Poster - Rara", "preco": "R$505,99", "url": "https://s.shopee.com.br/AKci07f4fz", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "BONECA LOL SURPRISE OMG MOVIE DOLL ASST - MS. DIRECT - 8983 - CANDIDE", "preco": "R$830,94", "url": "https://s.shopee.com.br/5fqsRYnDx0", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "BONECA LOL SURPRISE OMG MOVIE DOLL ASST - SPIRIT QUEEN - 8983 - CANDIDE", "preco": "R$830,94", "url": "https://s.shopee.com.br/8pnuDOfe7o", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Tyla Lol Surprise Omg Music Festival - 2026", "preco": "R$477,47", "url": "https://s.shopee.com.br/2gDGs56dV4", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "L.O.L. Surprise OMG Sunshine Makeover Sunrise", "preco": "R$515,20", "url": "https://s.shopee.com.br/907KPjZnsR", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Lol Surprise Omg Lights Series Angles Da Candide 8941", "preco": "R$505,32", "url": "https://s.shopee.com.br/AAJHntHcdL", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "BONECA LOL SURPRISE OMG SPORTS DOLL ASST - VAULT QUEEN - 8978 - CANDIDE", "preco": "R$568,69", "url": "https://s.shopee.com.br/8VB3oqNdCS", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca LOL Surprise OMG Sweet Nails Kitty com Unhas e Acessórios", "preco": "R$332,50", "url": "https://s.shopee.com.br/5AubqjVRsS", "dica": "Desconto informado no anúncio: 12% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca LoL Surprise Omg - Nye Queen - 2021 Holiday", "preco": "R$828,00", "url": "https://s.shopee.com.br/8KrdcZEesC", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca LOL Surprise OMG Sweet Nails com Unhas e Acessórios", "preco": "R$332,50", "url": "https://s.shopee.com.br/40ieScD9Vo", "dica": "Desconto informado no anúncio: 13% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Lol Surprise Omg Candylicious *Caixa Amassada* 2025 - Lançamento", "preco": "R$379,99", "url": "https://s.shopee.com.br/80EnDzJaWX", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Casa da Barbie com Escorregador JNT90", "preco": "R$1.373,61", "url": "https://s.shopee.com.br/9pgRPOOrXN", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Casa da Barbie Chelsea Transformável Boneca Acessórios Mattel", "preco": "R$465,41", "url": "https://s.shopee.com.br/4qHlSDm1x2", "dica": "Desconto informado no anúncio: 23% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Casa da Barbie Original Dreamhouse Festa na Piscina Pool Party com Escorregador Mattel HMX10", "preco": "R$5.460,25", "url": "https://s.shopee.com.br/60TiqNpz6O", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Casa de Férias Malibu da Barbie 2 Andares HCD50 Mattel", "preco": "R$1.136,20", "url": "https://s.shopee.com.br/1CVhNYLrO", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Pelucia Fur Balls Adotados Sereia Sortidos Fun F00654", "preco": "R$306,37", "url": "https://s.shopee.com.br/3VmNrqxoiH", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Bebê Reborn Menina 100% Silicone Realista Princesa Reborn", "preco": "R$78,90", "url": "https://s.shopee.com.br/3qPEGUHjKT", "dica": "Desconto informado no anúncio: 51% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "32 Peças Kit De Maquiagem Para Crianças Lavável/Conjunto Portátil Meninas", "preco": "R$79,00", "url": "https://s.shopee.com.br/1BOT5bjUPI", "dica": "Desconto informado no anúncio: 60% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Edição Limitada Poopsie Slime Surprise Drop 2 Unicorn Poop Diy Craft Kit Com Chaveiro Colecionável E Copo De Medição Par", "preco": "R$373,83", "url": "https://s.shopee.com.br/qlch0kM6n", "dica": "Desconto informado no anúncio: 12% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Gabbys Dollhouse O Filme - Casa da Gabby com Acessórios - Sunny", "preco": "R$1.135,33", "url": "https://s.shopee.com.br/BVvtnusLt", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Sylvanian Families Conjunto Cuidando De Trigêmeos 5532 Epoch", "preco": "R$257,36", "url": "https://s.shopee.com.br/BVvtp3gR1", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca com Cachorro Our Generation Ines e Jojo", "preco": "R$736,00", "url": "https://s.shopee.com.br/6An92rtdYI", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Camera Infantil Digital【Tira Foto De Verdade】Filmadora Infantil Mini Maquina Fotografica Fotografa E Filma", "preco": "R$49,99", "url": "https://s.shopee.com.br/50bBejowbn", "dica": "Desconto informado no anúncio: 52% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Lol Surprise Movie Magic Studios 70 Surpresas - Candide 8984", "preco": "R$486,68", "url": "https://s.shopee.com.br/4qHlSRxUbh", "dica": "Desconto informado no anúncio: 47% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Cozinha Infantil Completa com Refrigerador, Pia, Fogão e Microondas MDF/MDP Criança Diversão", "preco": "R$464,29", "url": "https://s.shopee.com.br/60Tiqbt3lp", "dica": "Desconto informado no anúncio: 20% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Bebê Reborn de Silicone Realista - Vestido Bolinhas com acessorios presente menina da moda com laço chupeta meia", "preco": "R$94,98", "url": "https://s.shopee.com.br/3qPEGdwVKD", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Kit 48 Carrinhos com Fricção de Lata Metálica Coloridos - Caixa Container que Vira Pista QUALIDADE", "preco": "R$65,98", "url": "https://s.shopee.com.br/7Kz6R5re2Q", "dica": "Desconto informado no anúncio: 18% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Caneta 3D Infantil com 10m de Filamento PLA para Desenho DIY | Brinquedo Criativo | UnicoVida", "preco": "R$64,90", "url": "https://s.shopee.com.br/9fN1DOr1IB", "dica": "Desconto informado no anúncio: 59% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Casinha de Boneca Grande Castelo da Princesa Com 4 Andares 240 Peças Com 3 Bonecas", "preco": "R$92,15", "url": "https://s.shopee.com.br/1BOT5pQdRx", "dica": "Desconto informado no anúncio: 46% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Bitzee Meu Pet Digital Interativo Bichinho Virtual - Sunny Brinquedos", "preco": "R$418,00", "url": "https://s.shopee.com.br/8VB3pKFqPB", "dica": "Desconto informado no anúncio: 20% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Quarto de Boneca Dos Sonhos 2 em 1 Berço com Roupeiro e Banheira com Ducha - Magic Toys 8104", "preco": "R$248,88", "url": "https://s.shopee.com.br/2BH0HiH9EX", "dica": "Desconto informado no anúncio: 23% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit de Acessórios de Cabelo Infantil – Diversas Quantidades", "preco": "R$22,98", "url": "https://s.shopee.com.br/7fbwpqiCcT", "dica": "Desconto informado no anúncio: 46% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Combo Brinquedoteca Penteadeira Grande Madeira Infantil Faz de Conta Beleza Quarto Pedagógico Lúdico Kit Livro Educativo", "preco": "R$3.114,34", "url": "https://s.shopee.com.br/qlchJckUw", "dica": "Desconto informado no anúncio: 25% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Reborn Girafinha 48cm Kit Completo com Roupinhas e Acessórios", "preco": "R$79,71", "url": "https://s.shopee.com.br/AUw8D6ak2j", "dica": "Desconto informado no anúncio: 62% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit de Brinquedo de Cozinha para Faz de Conta Infantil - Brinquedo de Caixa Registradora de Loja de Hambúrguer", "preco": "R$26,99", "url": "https://s.shopee.com.br/30q7HL2tFu", "dica": "Desconto informado no anúncio: 44% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Telefone de brinquedo com câmera instantânea para crianças - Tela sensível ao toque de alta definição e alta resolução", "preco": "R$135,84", "url": "https://s.shopee.com.br/3LSxfzZsDI", "dica": "Desconto informado no anúncio: 52% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Conjunto de mini pe?as e personagens para montar, brinquedo educativo infantil.", "preco": "R$7,95", "url": "https://s.shopee.com.br/qlchQHqAd", "dica": "Desconto informado no anúncio: 69% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Cofrinho Eletrônico Infantil Caixa Eletrônico Com Senha Digital E Moedas", "preco": "R$179,04", "url": "https://s.shopee.com.br/9zzrcI4XRf", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Fone de Ouvido Sem Fio Bluetooth com Orelhas de Gato, Estampa de Capivara, Headset Fofo com Microfone", "preco": "R$26,99", "url": "https://s.shopee.com.br/9zzrcJDHGK", "dica": "Desconto informado no anúncio: 40% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit de Viagem Pronto para Aventuras Our Generation", "preco": "R$644,00", "url": "https://s.shopee.com.br/LpM6ZIbps", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Gabby Musical Com Tiara De Luz 28cm + Gato Pandy + Pente| Gabby's Dollhouse | Brinquedo Infantil | Presente Natal", "preco": "R$95,00", "url": "https://s.shopee.com.br/LpM6aditY", "dica": "Desconto informado no anúncio: 9% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Cozinha Infantil de Brinquedo Modelo Novo Eletrodomésticos Utensílios C/ 6 peças Acessórios", "preco": "R$59,49", "url": "https://s.shopee.com.br/4qHlSsn4Fo", "dica": "Desconto informado no anúncio: 26% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit Geladeira + 6 Mini Brands Fill The Fridge  Mini Brands", "preco": "R$781,94", "url": "https://s.shopee.com.br/3qPEH47aV8", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Busto Fala Frases + Kit Maquiagem Bolsa Esmalte Infanti acessórios salão beleza ED1Brinquedos", "preco": "R$333,84", "url": "https://s.shopee.com.br/3VmNsT4XEi", "dica": "Desconto informado no anúncio: 5% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "941  PCS Acessórios de Cabelo Elásticos Grampos de Laço Acessórios de Cabelo Florais Fofo", "preco": "R$22,82", "url": "https://s.shopee.com.br/20xa5jiyCB", "dica": "Desconto informado no anúncio: 62% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Hoverboard Infantil 6.5“ Polegadas Skate Elétrico LED Bluetooth Música Suporta até120kg Bateria Alta Capacidade", "preco": "R$451,25", "url": "https://s.shopee.com.br/2qWh5HjnFw", "dica": "Desconto informado no anúncio: 63% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "*LANÇAMENTO* Cozinha Infantil Elo MDF/MDP Completa com Pia Fogão Geladeira Micro-ondas e Torneira", "preco": "R$500,00", "url": "https://s.shopee.com.br/4LLUs3qoEl", "dica": "Desconto informado no anúncio: 46% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Lanchonete Completa Calesita Tateti Faz de Conta 6 em 1", "preco": "R$498,50", "url": "https://s.shopee.com.br/7VIWdtit4J", "dica": "Desconto informado no anúncio: 14% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Bebê Boneca Reborn Menina com Acessórios Pode Dar Banho", "preco": "R$148,14", "url": "https://s.shopee.com.br/1LhtIaNQ9L", "dica": "Desconto informado no anúncio: 22% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Reborn Menina  55cm - Kit Completo com Mamadeira e Chupeta, Brinquedo para Crianças", "preco": "R$256,50", "url": "https://s.shopee.com.br/80EnErAuAq", "dica": "Desconto informado no anúncio: 70% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Walkie-Talkie De Vídeo Infantil ,Pacote Com 2 Conversor De Voz De Tela E Bate-Papo Em Tempo Real ,Presentes De Longo LM", "preco": "R$90,14", "url": "https://s.shopee.com.br/9zzrcYBcNF", "dica": "Desconto informado no anúncio: 26% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Laptop Barbie - Bilingue", "preco": "R$79,99", "url": "https://s.shopee.com.br/7fbwqHxpfn", "dica": "Desconto informado no anúncio: 20% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Little Live PETS Porquinho FUN", "preco": "R$356,16", "url": "https://s.shopee.com.br/20xa5tRneK", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Triciclo Elétrico Drift V1 Pro 350W Brushless 3 Modos de Velocidade Pneu 8,5” Suporta até 80kg", "preco": "R$1.222,73", "url": "https://s.shopee.com.br/2VtqgplLza", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Tablet Infantil Kids 7 Polegada com wifi bluetooth Android Super Resistente Smart fang", "preco": "R$299,25", "url": "https://s.shopee.com.br/4qHlT8pGYh", "dica": "Desconto informado no anúncio: 37% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Box Com 12 Squishy Brinquedo Com Luz Squish Surpresa Antiestresse Bolinho Fofinho Tamanho Grande", "preco": "R$341,89", "url": "https://s.shopee.com.br/6L6ZFv9cQy", "dica": "Desconto informado no anúncio: 20% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Tablet Infantil de 7 Polegadas Com Função de Chamada Entrada Para Cartão SIM D5 Pro Wi-Fi Bluetooth Android 14", "preco": "R$455,05", "url": "https://s.shopee.com.br/70MG3AFXqU", "dica": "Desconto informado no anúncio: 63% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit de Papelaria Capivara Completo Estojo Escolar com Canetas Caderno Presente Infantil", "preco": "R$142,49", "url": "https://s.shopee.com.br/6fjPeZTXYv", "dica": "Desconto informado no anúncio: 70% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Reborn 50cm Silicone Macio Realista com Vestido Rosa, Laço Grande e Acessórios Completo", "preco": "R$237,50", "url": "https://s.shopee.com.br/1W1JV6PzV5", "dica": "Desconto informado no anúncio: 43% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Bebê Reborn Boneca Realista Bailarina 100% Silicone Pode Dar Banho Promoção", "preco": "R$132,91", "url": "https://s.shopee.com.br/gSCVaxtvA", "dica": "Desconto informado no anúncio: 56% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Bebê Reborn Boneca Realista Bailarina em Vinil Siliconado em Promoção", "preco": "R$85,41", "url": "https://s.shopee.com.br/3g5o57mDJH", "dica": "Desconto informado no anúncio: 53% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Mini Game Retrô Portatil Nintendo 400 Jogos Antigos Anos 80", "preco": "R$37,66", "url": "https://s.shopee.com.br/3VmNsqPu7z", "dica": "Desconto informado no anúncio: 7% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Geladeira Infantil De Brinquedo Sorvetinho Sweet Fantasy Com Acessórios Cardoso Toys", "preco": "R$79,90", "url": "https://s.shopee.com.br/4Vev4i89vm", "dica": "Desconto informado no anúncio: 68% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Carro Elétrico Infantil Lamborghini Urus 12V Licenciado c Controle Remoto Músicas Faróis em Led Rosa", "preco": "R$1.930,99", "url": "https://s.shopee.com.br/LpM74aP8u", "dica": "Desconto informado no anúncio: 42% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Reborn 55cm Corpo Inteiro Silicone Macio Flexível Cabelo Longo com Acessórios Presente Infantil", "preco": "R$190,00", "url": "https://s.shopee.com.br/80EnFBTIHP", "dica": "Desconto informado no anúncio: 60% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Pelúcia Interativa Sensorial Gato ou Cachorro Rom Rom Brinquedo Infantil Ansiedade Relaxamento", "preco": "R$452,20", "url": "https://s.shopee.com.br/907KR2xnc4", "dica": "Desconto informado no anúncio: 15% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Reborn Banho Pintura Artesanal Cílios Marca Vacina Teste Pezinho", "preco": "R$136,80", "url": "https://s.shopee.com.br/9V3b1zZ5bh", "dica": "Desconto informado no anúncio: 15% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "bebê Reborn solilicone sólido Abigail menina toma banho faz xixi", "preco": "R$4.277,13", "url": "https://s.shopee.com.br/1LhtJ0hr0D", "dica": "Desconto informado no anúncio: 5% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "ZURU 5 Surprise My Mini Baby Series 2 Cápsula Misteriosa Colecionável , Playset De Bebê Em Miniatura Realista Lotso Brin", "preco": "R$78,65", "url": "https://s.shopee.com.br/7fbwqfjfWD", "dica": "Desconto informado no anúncio: 20% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Monster High Bebidas Monstruosas 30 Cm - Mattel Jgm42", "preco": "R$157,61", "url": "https://s.shopee.com.br/1152uRZ2gq", "dica": "Desconto informado no anúncio: 11% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Coleção Casinha Feliz Família Com 4 Bonecos Escolha O Animal!", "preco": "R$66,41", "url": "https://s.shopee.com.br/1BOT6lpfhS", "dica": "Desconto informado no anúncio: 5% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "25/35/45cmTransformado Morango Coelho Boneca Brinquedo De Pelúcia Pequeno Branco Dormindo Cenoura", "preco": "R$38,88", "url": "https://s.shopee.com.br/9zzrd1LYg4", "dica": "Desconto informado no anúncio: 58% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Magic Jellykins Pote Mágico Surpresa na Água Pelúcia Surpresa Original Bonequinho Fofo Colecionável Mágico Sensorial", "preco": "R$47,89", "url": "https://s.shopee.com.br/4LLUsclXUX", "dica": "Desconto informado no anúncio: 47% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Neocube Bolas Cubo Magnético 216 Esferas 5mm", "preco": "R$77,71", "url": "https://s.shopee.com.br/30q7ICTOcN", "dica": "Desconto informado no anúncio: 41% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Pets Alive Esquilo Scurry’n Squirrel - Rosa", "preco": "R$171,00", "url": "https://s.shopee.com.br/6fjPexbNM8", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Cachorrinho ou Gatinho de Pelúcia com Controle com Fio - Brinquedo para Presente 8 Modelos à Escolha 1 Unidade", "preco": "R$141,55", "url": "https://s.shopee.com.br/1CVijMUI3", "dica": "Desconto informado no anúncio: 50% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Hasbro Official Furby Furblets Mini Pelúcia Eletrônica Interativa Brinquedo Presente de Aniversário para Crianças", "preco": "R$47,89", "url": "https://s.shopee.com.br/3g5o5UuNsS", "dica": "Desconto informado no anúncio: 52% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Pelúcias 27cm Gabby’s Dollhouse – Pandy Paws, Catnip e Almofagato | Importadas e Super Fofas", "preco": "R$35,99", "url": "https://s.shopee.com.br/40ieU8NeAa", "dica": "Desconto informado no anúncio: 63% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Carrinho de Boneca + Bercinho Infantil Kit Baby Alive Reborn Menina Faz de Conta", "preco": "R$86,34", "url": "https://s.shopee.com.br/5fqsTDCMRg", "dica": "Desconto informado no anúncio: 28% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "kit família bluey completo com 14 bonecos diferentes!", "preco": "R$94,91", "url": "https://s.shopee.com.br/9pgRQsnMdM", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Doces Surpresas com 8 Revelações", "preco": "R$111,15", "url": "https://s.shopee.com.br/8fUU2kiBqO", "dica": "Desconto informado no anúncio: 38% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Barbie Color Reveal Sereia Surpresa Sortido JFV58", "preco": "R$123,84", "url": "https://s.shopee.com.br/6VPzSoY2XK", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Barbie Chelsea Pop Reveal - Color Change - Mattel", "preco": "R$123,41", "url": "https://s.shopee.com.br/1152ukDkv5", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Cutie Reveal Color Dream Pinguim - Sonho Colorido", "preco": "R$408,49", "url": "https://s.shopee.com.br/3g5o5ggOSj", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Pop Reveal Boneca Chelsea Doces Surpresas Mattel", "preco": "R$59,99", "url": "https://s.shopee.com.br/6fjPfDzqeo", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Barbie Reveal Flores Surpresa Petal Pop Pétalas JMF56 Mattel - Escolha o Modelo", "preco": "R$171,00", "url": "https://s.shopee.com.br/6q2prYgjrX", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Color Reveal Frozen Snow Pó Da Neve Surpresa Mattel", "preco": "R$91,97", "url": "https://s.shopee.com.br/2LaQVJ1nRd", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Boneca Fantasy Unicórnio HRR12 – Mattel | Boneca fantasia + acessórios", "preco": "R$94,05", "url": "https://s.shopee.com.br/6An94NM483", "dica": "Desconto informado no anúncio: 29% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Color Reveal Princesas Disney Royal Hmb69 - Mattel", "preco": "R$90,17", "url": "https://s.shopee.com.br/AAJHpkoQnE", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Barbie Pop Reveal Série Shake Festa Animal - Boneca + Copo + Slime - Color Change Mattel", "preco": "R$208,91", "url": "https://s.shopee.com.br/AAJHplsQZ1", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Cutie Reveal Disfarces De Animais Golfinho Azul Mattel", "preco": "R$242,25", "url": "https://s.shopee.com.br/4LLUt50hD3", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Ana Castela Boiadeira Country Infantil com Acessórios", "preco": "R$59,90", "url": "https://s.shopee.com.br/9KkAqIPFpJ", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Pelúcia Fun Rainbocorns Kittycorn Surpresa Sortidos F0173-8", "preco": "R$133,00", "url": "https://s.shopee.com.br/2gDGu3sYrB", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Dora Aventureira - Boneca 15cm Com Macaco Botas E Mochila", "preco": "R$45,99", "url": "https://s.shopee.com.br/1152v0yVBF", "dica": "Desconto informado no anúncio: 80% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Zuru Rainbocorns Eggzania Serie 1 F0092 - Fun", "preco": "R$470,17", "url": "https://s.shopee.com.br/5VXSHJg9O0", "dica": "Desconto informado no anúncio: 10% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Barbie Brinquedo Avião dos Sonhos com Som - Mattel", "preco": "R$791,20", "url": "https://s.shopee.com.br/6VPzTAyQ31", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Kpop Rumi Demon Hunters Netflix Mattel", "preco": "R$285,00", "url": "https://s.shopee.com.br/2gDGu9GwJb", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Fur Real - Pelucia Interativa Vaca Maggie", "preco": "R$498,45", "url": "https://s.shopee.com.br/3VmNth922t", "dica": "Desconto informado no anúncio: 38% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca My Pet Cuidados Unicórnio Faz Xixi com Mamadeira Acessórios Divertoys", "preco": "R$59,90", "url": "https://s.shopee.com.br/3VmNtiGwkC", "dica": "Desconto informado no anúncio: 24% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit 4 Bonecas Poli Articuladas 12cm C/ Scooter Pony e Acessórios", "preco": "R$67,92", "url": "https://s.shopee.com.br/9V3b2lGBGX", "dica": "Desconto informado no anúncio: 15% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Mini Boneca - Barbie - Mini Reveal e Party Unboxed Surpresa - Mattel", "preco": "R$39,99", "url": "https://s.shopee.com.br/7Kz6SnoHml", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Passarinha Mágica Polly Pets Alive The Magic Bird", "preco": "R$552,00", "url": "https://s.shopee.com.br/5fqsTlcIFZ", "dica": "Desconto informado no anúncio: 9% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneco Interativo Yoshi Ovo Chocando Super Mário Galaxy", "preco": "R$501,52", "url": "https://s.shopee.com.br/8KrdegjKsg", "dica": "Desconto informado no anúncio: 32% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Playset Avião de Aventura da Bluey", "preco": "R$380,00", "url": "https://s.shopee.com.br/8pnuFd31ji", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Boneca Kpop Demon Hunters Zoey Com Acessórios Mattel", "preco": "R$456,00", "url": "https://s.shopee.com.br/6q2pry9pBL", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Zuru Rainbocorns Adopt-A-Corn Surprise Series 1 - Sortido", "preco": "R$217,55", "url": "https://s.shopee.com.br/40ieUmKCtB", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Pelúcia Surpresa no Copo - As Guerreiras do Kpop", "preco": "R$142,50", "url": "https://s.shopee.com.br/3g5o6BYgRK", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Rainbocorns Puppycorn SURPRESA Séries 8 - F0221-3", "preco": "R$114,00", "url": "https://s.shopee.com.br/AKci2SUy3A", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "RainBOCORNS Wang Xentren 3 Gerações Brinquedo Cão Surpresa Ovo Menina Boneca De Pelúcia Presente DFJ1", "preco": "R$84,55", "url": "https://s.shopee.com.br/3g5o6E2GFU", "dica": "Desconto informado no anúncio: 52% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca  Barbie Fantasy Sereias com Cabelo Colorido Mattel", "preco": "R$85,50", "url": "https://s.shopee.com.br/50bBghWK5L", "dica": "Desconto informado no anúncio: 36% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Monster High Novo Visual com Pet - Mattel", "preco": "R$304,00", "url": "https://s.shopee.com.br/3LSxhetvnT", "dica": "Desconto informado no anúncio: 21% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Busto da Moana Original Disney com Acessórios - Cotiplás", "preco": "R$79,32", "url": "https://s.shopee.com.br/9KkAqhoLzz", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Ki-Massa Patrulha Canina -  Kit com 6 potes", "preco": "R$57,99", "url": "https://s.shopee.com.br/1152vQEnkc", "dica": "Desconto informado no anúncio: 36% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Pelúcia Tigre Interativo Baby Paws Com Bolsinha Emite Sons E Abre Os Olhos Ao Tirar Chupeta", "preco": "R$274,55", "url": "https://s.shopee.com.br/gSCWpfzoB", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Pelúcia Interativa Little Live Pets Gotta Go Flamingo Fun", "preco": "R$372,91", "url": "https://s.shopee.com.br/AAJHqJ9pIM", "dica": "Desconto informado no anúncio: 33% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Pelúcia Pets Alive Puppy Rescue Surprise", "preco": "R$190,00", "url": "https://s.shopee.com.br/2BH0JcdXBX", "dica": "Desconto informado no anúncio: 29% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Cry Babies Minnie Chora Lágrimas de Verdade BR1420 - Multikids", "preco": "R$265,91", "url": "https://s.shopee.com.br/4qHlUYXO08", "dica": "Desconto informado no anúncio: 30% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Cry Babies Dreamy Meus Primeiros Passos Interativa Anda Com Ajuda 10 Sons E Reações Multikids", "preco": "R$244,15", "url": "https://s.shopee.com.br/LpM8J5mXS", "dica": "Desconto informado no anúncio: 21% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Barbie Chelsea Cutie Reveal Animal Surpresa E Acessórios Mattel", "preco": "R$150,48", "url": "https://s.shopee.com.br/4Vev5zBNNr", "dica": "Desconto informado no anúncio: 12% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Barbie Pop Reveal Série Shake Festa Animal - Boneca + Copo + Slime - Color Change Mattel", "preco": "R$208,91", "url": "https://s.shopee.com.br/BVvw39SwS", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Cutie Reveal Selva Macaco Mattel - HKR01", "preco": "R$349,60", "url": "https://s.shopee.com.br/907KSIjtE8", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Barbie Boneca Fantasy Unicórnio HRR12 – Mattel | Boneca fantasia + acessórios", "preco": "R$94,05", "url": "https://s.shopee.com.br/5AubtJAsnS", "dica": "Desconto informado no anúncio: 29% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit 3 Bonecas Guerreiras Kpop Rumi Mira Zoey Música + Brinde", "preco": "R$161,41", "url": "https://s.shopee.com.br/AUw8F9KddQ", "dica": "Desconto informado no anúncio: 32% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Modelo Inspirada nas Bonecas Guerreiras do K-Pop Musical Articulada Zoey Mira Rumi 30 cm", "preco": "R$54,90 - R$58,90", "url": "https://s.shopee.com.br/4B24hZ3OkQ", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."},
      {"nome": "Maleta Pet Shop Mochila Veterinária Cachorro Brinquedo Infantil Educativo", "preco": "R$111,06", "url": "https://s.shopee.com.br/5qAIgfIJTd", "dica": "Desconto informado no anúncio: 66% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Barbie Chelsea Bailarina Loira JNB00 Mattel Original JMY99", "preco": "R$79,00", "url": "https://s.shopee.com.br/LpM8Zu28I", "dica": "Desconto informado no anúncio: 21% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Kit 3 Bonecas Grande Kpop 36cm Musical Rumi Mira Zoey Brinquedo Infantil", "preco": "R$198,55", "url": "https://s.shopee.com.br/3VmNuPdehi", "dica": "Desconto informado no anúncio: 13% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca Guerreiras Do K-pop Personagem Demon  Rumi Mira Zoey Brinquedo", "preco": "R$49,99", "url": "https://s.shopee.com.br/9fN1Flxhgo", "dica": "Desconto informado no anúncio: 24% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "BRINQUEDO BONECA BABY ALIVE HORA DA PAPINHA ORIGINAL HASBRO", "preco": "R$170,91", "url": "https://s.shopee.com.br/40ieVNewLg", "dica": "Desconto informado no anúncio: 10% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Boneca - Baby Alive - Alimentar O Bebê - Gigi - Hasbro", "preco": "R$99,75", "url": "https://s.shopee.com.br/7Kz6TXnN8I", "dica": "Desconto informado no anúncio: 30% de desconto. Preço e condições podem mudar; confira o valor final na Shopee."},
      {"nome": "Adotados Scruff A Luvs Azul - Fun divirta-se", "preco": "R$309,70", "url": "https://s.shopee.com.br/9zzreUG4wi", "dica": "Preço informado no anúncio; confira o valor final, as opções e as condições na Shopee."}
    ]
  },
  {
    "id": "pin-shopee-12-12-eletrodomesticos",
    "slug": "shopee-12-12-eletrodomesticos",
    "locale": "pt",
    "titulo": "12.12 da Shopee: achadinhos de eletrodomésticos para sua casa",
    "descricao": "A campanha 12.12 da Shopee está chegando: reunimos 157 achadinhos para casa e cozinha, de chaleiras e sanduicheiras a air fryers, lavadoras e eletroportáteis. Confira as especificações informadas nos anúncios e compare as ofertas antes de comprar. Preços e descontos foram compartilhados em 05/12/2026 e podem mudar; confira disponibilidade, voltagem, frete e valor final no anúncio.",
    "imagem": "/assets/images/capa-shopee-12-12.webp",
    "destaque": true,
    "categoriaId": "cozinha",
    "publicadoEm": "2026-12-05",
    "tags": [
      "Shopee 12.12",
      "Eletrodomésticos",
      "Cozinha",
      "Air fryer",
      "Achadinhos",
      "Ofertas"
    ],
    "dicaUso": "No 12.12, confira se o produto está disponível na voltagem adequada (127 V, 220 V ou bivolt), compare o frete e leia as condições do vendedor antes de fechar o pedido. Os preços e percentuais de desconto foram informados nos anúncios consultados em 05/12/2026 e podem mudar. Alguns links podem gerar comissão para o site, sem custo adicional para você.",
    "links": [
      {
        "nome": "Espremedor Elétrico Laranja Limão Frutas Fazer Sucos Recarregável usb",
        "preco": "R$60,98",
        "url": "https://s.shopee.com.br/6q2pCAsCaR",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Máquina de Waffle 220V 350W Aquecimento Duplo Chapa Antiaderente Casa Cozinha Fazer Panquecas Automático",
        "preco": "R$55,00",
        "url": "https://s.shopee.com.br/8AYCmfPmIv",
        "dica": "Desconto informado: 39%."
      },
      {
        "nome": "127V Air Fryer Forno Elétrico 15L 2 em 1 Visor e Painel Touch Sem Óleo Fritadeira 10 Modos 1350W Bandeja, Cesto e Luva",
        "preco": "R$442,28",
        "url": "https://s.shopee.com.br/8VB3BIflyG",
        "dica": "Desconto informado: 70%."
      },
      {
        "nome": "Fritadeira Air Fryer Oven OliverHome 10L 1500W com 12 Funções, Painel Touch e Visor de Vidro",
        "preco": "R$321,21",
        "url": "https://s.shopee.com.br/W8lecN1XE",
        "dica": "Desconto informado: 49%."
      },
      {
        "nome": "Chaleira Jarra Elétrica Moderna Inox Preta 220v e 110v 1.9L - Desligamento Automático Indicador Luminoso Base 360°",
        "preco": "R$47,32",
        "url": "https://s.shopee.com.br/9V3aNBNUCz",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "Air Fryer Fritadeira Eletrica Sem Óleo 6,5l 1500w Preto",
        "preco": "R$330,66",
        "url": "https://s.shopee.com.br/4VeuQ0ousb",
        "dica": "Desconto informado: 20%."
      },
      {
        "nome": "Chaleira Elétrica Térmica Moderno 1.5 L preta e branca 110V/220v OliverHome",
        "preco": "R$45,35",
        "url": "https://s.shopee.com.br/1BOSRuEXS5",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Panificadora 19 Programas Gallant 600w 127v Branca (GPA1E19A_127BR)",
        "preco": "R$374,66",
        "url": "https://s.shopee.com.br/9KkAAwrN7R",
        "dica": "Desconto informado: 13%."
      },
      {
        "nome": "Purificador de Água Ibbl E-Due Prata Bivolt 79073001",
        "preco": "R$519,20",
        "url": "https://s.shopee.com.br/5VXRbx9Dmh",
        "dica": "Desconto informado: 28%."
      },
      {
        "nome": "Fogão Itatiaia Star New Piso 6 Bocas Preto Mesa de Inox Bivolt 3700000474",
        "preco": "R$795,77",
        "url": "https://s.shopee.com.br/9fN0ZdIs9C",
        "dica": "Desconto informado: 26%."
      },
      {
        "nome": "Ar Condicionado LG AI Smart Inverter Voice 12000 BTUs Frio",
        "preco": "R$2.396,86",
        "url": "https://s.shopee.com.br/60TiCufhxH",
        "dica": "Desconto informado: 29%."
      },
      {
        "nome": "Bebedouro Aguo Cadence Natural/Gelada Branco Bivolt BEB110-BIV",
        "preco": "R$290,44",
        "url": "https://s.shopee.com.br/1W1IqewMo8",
        "dica": "Desconto informado: 21%."
      },
      {
        "nome": "Ar Condicionado Split Inverter Philco PAC9QG Espelhado 9000 BTUs Quente e Frio 220V",
        "preco": "R$2.027,00",
        "url": "https://s.shopee.com.br/2LaPqD5ZpW",
        "dica": "Desconto informado: 21%."
      },
      {
        "nome": "Lavadora De Roupas Midea 14Kg Wave Agitador Branca 127V (MA512W140A/WK04)",
        "preco": "R$1.431,57",
        "url": "https://s.shopee.com.br/50bB17zQ83",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "400ML 6 Lâminas Espremedor Elétrico Mini Liquidificador Portátil De Suco De Alimentos Misturador Leite Smoothie",
        "preco": "R$40,00",
        "url": "https://s.shopee.com.br/3VmNEOMfZK",
        "dica": "Desconto informado: 14%."
      },
      {
        "nome": "Sanduicheira de silicone para micro-ondas，superfície antiaderente.Serve para pão，asinhas de frango e outros alimentos",
        "preco": "R$94,91",
        "url": "https://s.shopee.com.br/4qHkorGqVa",
        "dica": "Desconto informado: 33%."
      },
      {
        "nome": "Air Fryer Oven Philco 11L 8 Funções Visor 1800W PAF11B",
        "preco": "R$332,41",
        "url": "https://s.shopee.com.br/AUw7ZIusUo",
        "dica": "Desconto informado: 27%."
      },
      {
        "nome": "Air Fryer Britânia 4,2L Dura Mais 1500W BFR38",
        "preco": "R$171,86",
        "url": "https://s.shopee.com.br/6An8PMfpys",
        "dica": "Desconto informado: 28%."
      },
      {
        "nome": "Cozedor De Ovos Portátil Elétrico Cozinha A Vapor 110v/220v",
        "preco": "R$29,98",
        "url": "https://s.shopee.com.br/3qPDd5fNbF",
        "dica": "Desconto informado: 70%."
      },
      {
        "nome": "Liquidificador Mondial L‑99 Turbo 550 W 3 Velocidades",
        "preco": "R$107,35",
        "url": "https://s.shopee.com.br/2qWgRH8py5",
        "dica": "Desconto informado: 35%."
      },
      {
        "nome": "Chaleira Elétrica Jarra 1.8L Café Chá Inox 220v",
        "preco": "R$38,69",
        "url": "https://s.shopee.com.br/qlc3cGWnw",
        "dica": "Desconto informado: 61%."
      },
      {
        "nome": "3L Picador De Alimentos Moedor De Carne Mixer Elétrica Processador Cozinha Casa Alho - 110v-220v",
        "preco": "R$69,00",
        "url": "https://s.shopee.com.br/3VmNEXN5di",
        "dica": "Desconto informado: 57%."
      },
      {
        "nome": "1.8L Panela De Arroz Elétrica Multi-Camadas/De Dupla Camada Dormitório Doméstico Funções",
        "preco": "R$64,99",
        "url": "https://s.shopee.com.br/1W1IqsQJRq",
        "dica": "Desconto informado: 67%."
      },
      {
        "nome": "Batedeira Mondial 400W Prática",
        "preco": "R$89,50",
        "url": "https://s.shopee.com.br/3VmNEa9A2E",
        "dica": "Desconto informado: 11%."
      },
      {
        "nome": "Cozedor Elétrico Multifuncional De Ovo Milho A Vapor De Leite Rápido De Tripla Camada Coze",
        "preco": "R$32,98",
        "url": "https://s.shopee.com.br/4B241po99l",
        "dica": "Desconto informado: 34%."
      },
      {
        "nome": "2 Litro Triturador De Alimentos Carne e Legumes Elétrico Multiprocessador 2 Modos Bivolt Inox Fácil De Limpar",
        "preco": "R$72,88",
        "url": "https://s.shopee.com.br/8KrczVxro5",
        "dica": "Desconto informado: 50%."
      },
      {
        "nome": "Chaleira Elétrica Térmica Moderno 1.5 L preta e branca 110V/220v OliverHome",
        "preco": "R$47,90",
        "url": "https://s.shopee.com.br/6An8PYA6wf",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Batedeira Planetária Britânia BBP760P Power Plus Preta 700W",
        "preco": "R$227,91",
        "url": "https://s.shopee.com.br/3B9Wq4XvG4",
        "dica": "Desconto informado: 52%."
      },
      {
        "nome": "Processador Compacto Britânia 300W Turbo Preto BMP900P",
        "preco": "R$85,50",
        "url": "https://s.shopee.com.br/7AffbRRQyb",
        "dica": "Desconto informado: 36%."
      },
      {
        "nome": "Micro-ondas Britânia 33L Pintura Limpa Fácil BMO38",
        "preco": "R$474,91",
        "url": "https://s.shopee.com.br/8KrczbQzMg",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "Multiprocessador Philco 1700W 9 em 1 Preto PMP1600P",
        "preco": "R$284,91",
        "url": "https://s.shopee.com.br/5qAI120V4V",
        "dica": "Desconto informado: 29%."
      },
      {
        "nome": "Frigideira Eletrica Antiaderente Chapa Assadeira Grill Multifuncional 600W 110v ou 220v",
        "preco": "R$68,98",
        "url": "https://s.shopee.com.br/W8lfFKT8b",
        "dica": "Desconto informado: 54%."
      },
      {
        "nome": "Extrator de Sucos Turbo Premium Mondial Preto e Inox 250W E-10",
        "preco": "R$128,25",
        "url": "https://s.shopee.com.br/6An8PgKYjv",
        "dica": "Desconto informado: 49%."
      },
      {
        "nome": "Liquidificador 3 velocidades 550W Power Turbo Power - L-99-FR - Mondial",
        "preco": "R$115,35",
        "url": "https://s.shopee.com.br/30q6dsivdD",
        "dica": "Desconto informado: 31%."
      },
      {
        "nome": "Sanduicheira Elétrica e Grill Família 2 em 1 - Inox antiaderente - 750W Oliver Home",
        "preco": "R$67,70",
        "url": "https://s.shopee.com.br/8Krczhp6J4",
        "dica": "Desconto informado: 55%."
      },
      {
        "nome": "Mixer 3 em 1 Power Inox Lunar Elgin 600W Processador",
        "preco": "R$104,75",
        "url": "https://s.shopee.com.br/6q2pCyC0R0",
        "dica": "Desconto informado: 35%."
      },
      {
        "nome": "Fritadeira Elétrica 4L com Cesto de Vidro 1500W AFV-101 Air Fryer Travessa de vidro com Tampa Kian",
        "preco": "R$356,25",
        "url": "https://s.shopee.com.br/3B9WqFuI2k",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "Chaleira Elétrica Jarra 1.8L Café Chá Inox 110v Vidro",
        "preco": "R$65,85",
        "url": "https://s.shopee.com.br/1BOSSbaHjz",
        "dica": "Desconto informado: 32%."
      },
      {
        "nome": "Sanduicheira/ Grill Britânia Press BGR27I 2 em 1 Prata 850W",
        "preco": "R$119,00",
        "url": "https://s.shopee.com.br/2BGzeSsPuF",
        "dica": "Desconto informado: 2%."
      },
      {
        "nome": "Sanduicheira Elétrica Cadence SAN400 750W Preto",
        "preco": "R$104,50",
        "url": "https://s.shopee.com.br/30q6e12B1M",
        "dica": "Desconto informado: 39%."
      },
      {
        "nome": "Mini Máquina de Assar Bolo Elétrica Antiaderente Quiche/De Forno/Eggette Maker Mini Ferro 110V",
        "preco": "R$64,99",
        "url": "https://s.shopee.com.br/7Kz5o0XXGi",
        "dica": "Desconto informado: 59%."
      },
      {
        "nome": "Air Fryer Rosa Britânia 5,5L Cesto Pinkstone 1500W BAFE53",
        "preco": "R$275,41",
        "url": "https://s.shopee.com.br/70MFPPhGj7",
        "dica": "Desconto informado: 28%."
      },
      {
        "nome": "Torradeira Rosa Britânia 6 níveis de Tostagem 750W BTR04RS",
        "preco": "R$79,90",
        "url": "https://s.shopee.com.br/4qHkpSX2fG",
        "dica": "Desconto informado: 33%."
      },
      {
        "nome": "Panela Elétrica Britânia 2L 5 Temperaturas 650W BPE02A",
        "preco": "R$120,56",
        "url": "https://s.shopee.com.br/2gDGFUexFt",
        "dica": "Desconto informado: 37%."
      },
      {
        "nome": "Kit KT-105-B Mondial com Liquidificador Batedeira",
        "preco": "R$247,95",
        "url": "https://s.shopee.com.br/7VIW0OUXOT",
        "dica": "Desconto informado: 11%."
      },
      {
        "nome": "Batedeira Portátil Philco 550W Crome Case Preto Inox PBT450P",
        "preco": "R$94,91",
        "url": "https://s.shopee.com.br/1W1IrO4ekV",
        "dica": "Desconto informado: 33%."
      },
      {
        "nome": "Air Fryer Oven Electrolux por Rita Lobo 12L Digital Grafite Experience 1700W (EAF85)",
        "preco": "R$505,91",
        "url": "https://s.shopee.com.br/W8lfZcmvI",
        "dica": "Desconto informado: 5%."
      },
      {
        "nome": "Panificadora Automática Master Bread Mondial NPF-54",
        "preco": "R$498,53",
        "url": "https://s.shopee.com.br/AKchNfIcJV",
        "dica": "Desconto informado: 26%."
      },
      {
        "nome": "Cafeteira Rosa Britânia 15 Xícaras 550W Inox BCF15",
        "preco": "R$94,91",
        "url": "https://s.shopee.com.br/40idq4fRnj",
        "dica": "Desconto informado: 23%."
      },
      {
        "nome": "Chaleira Elétrica Rosa Britânia 1,9L Inox BCH12RS",
        "preco": "R$79,90",
        "url": "https://s.shopee.com.br/2LaPr2gW0f",
        "dica": "Desconto informado: 33%."
      },
      {
        "nome": "Sanduicheira Electrolux Efficient Inox Antiaderente (ESG20)",
        "preco": "R$151,91",
        "url": "https://s.shopee.com.br/1gKj3tBtLt",
        "dica": "Desconto informado: 6%."
      },
      {
        "nome": "Batedeira de Mão Elétrica 100W 7 Velocidades 127V Batedor de Ovos e Gancho Massa",
        "preco": "R$45,91",
        "url": "https://s.shopee.com.br/60TiDuh3rO",
        "dica": "Desconto informado: 41%."
      },
      {
        "nome": "Forno + Cafeteira + Grill 3 em 1 Café da Manhã Premium 2800W",
        "preco": "R$279,30",
        "url": "https://s.shopee.com.br/6VPyos8fRd",
        "dica": "Desconto informado: 2%."
      },
      {
        "nome": "Batedeira Planetária Oster 4L 850W Preto/inox 220V OBAT641-220",
        "preco": "R$495,88",
        "url": "https://s.shopee.com.br/9AQjzny3Cz",
        "dica": "Desconto informado: 13%."
      },
      {
        "nome": "Churrasqueira Elétrica 110V 1500W 2 em 1 com Grelha e Chapa 5 Níveis de Temperatura Baixa Fumaça Fácil de Limpar",
        "preco": "R$174,08",
        "url": "https://s.shopee.com.br/2LaPrJVFTh",
        "dica": "Desconto informado: 70%."
      },
      {
        "nome": "Triturador de Gelo Elétrico 500W, Máquina de Gelo Picado Inox com 4 Lâminas, Produção 130kg/h, Uso Doméstico e Comercial",
        "preco": "R$221,92",
        "url": "https://s.shopee.com.br/1LhsfVLBcb",
        "dica": "Desconto informado: 60%."
      },
      {
        "nome": "[Oferta Combinada]Gaabor Air Fryer 1,4L Controle de Temperatura Timer Unico + Eletrodomésticos de cozinha",
        "preco": "R$245,10",
        "url": "https://s.shopee.com.br/AKchO4qRkV",
        "dica": "Desconto informado: 69%."
      },
      {
        "nome": "Fogão Cooktop 5 Bocas Itatiaia Tripla Chama Trempe Ferro Fundido Itacook Premium",
        "preco": "R$676,72",
        "url": "https://s.shopee.com.br/9KkACGFuuQ",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Mini Juicer Liquidificador Portátil Copo Caneca 500ml e 450ml Com 10 Lâminas, Tampa, Canudo e Copo",
        "preco": "R$48,44",
        "url": "https://s.shopee.com.br/AKchO9617j",
        "dica": "Desconto informado: 49%."
      },
      {
        "nome": "Moedor Elétrico com Corpo em Aço Inox para Café em Grãos 110V ou 220V Tampa Transparente",
        "preco": "R$47,43",
        "url": "https://s.shopee.com.br/4LLUF9SOWH",
        "dica": "Desconto informado: 33%."
      },
      {
        "nome": "Limpador a Vapor Portátil 110V/220V com Acessórios Limpeza Rápida Sem Químicos Casa",
        "preco": "R$131,79",
        "url": "https://s.shopee.com.br/6fjP1Tndhh",
        "dica": "Desconto informado: 27%."
      },
      {
        "nome": "Mini Máquina de Waffles Elétrica Portátil Antiaderentes Fazer Panquecas Automática 110V",
        "preco": "R$84,44",
        "url": "https://s.shopee.com.br/5fqrpgC9ir",
        "dica": "Desconto informado: 25%."
      },
      {
        "nome": "Kit Parafusadeira Doméstica com maleta Leve Portátil USB Recarregável",
        "preco": "R$41,99",
        "url": "https://s.shopee.com.br/6An8QcnrIi",
        "dica": "Desconto informado: 65%."
      },
      {
        "nome": "Conjunto de Panelas 10 Peças Luxo Alumínio Antiaderente Com Utensílios e Tampa de Vidro Fogão a Gás",
        "preco": "R$225,06",
        "url": "https://s.shopee.com.br/6L6YcxDHqS",
        "dica": "Desconto informado: 24%."
      },
      {
        "nome": "Conjunto de Panelas 17 Peças Com Panela de Pressão 3L e Utensílios Alumínio Antiaderente Tampa de Vidro Fogão a Gás",
        "preco": "R$390,92",
        "url": "https://s.shopee.com.br/2LaPreMpnr",
        "dica": "Desconto informado: 29%."
      },
      {
        "nome": "Churrasqueira Elétrica Zion Com Estante + BRINDE",
        "preco": "R$175,50",
        "url": "https://s.shopee.com.br/7fbwDTfnDo",
        "dica": "Desconto informado: 18%."
      },
      {
        "nome": "Secadora de Frutas Desidratador de Alimentos Carne 5 Prateleiras 110V /220V PREMIUM",
        "preco": "R$304,00",
        "url": "https://s.shopee.com.br/AAJHC6ICSs",
        "dica": "Desconto informado: 20%."
      },
      {
        "nome": "Escorredor de Louças Kitchen Rack organizador de cozinha com Porta Acrílica",
        "preco": "R$160,55",
        "url": "https://s.shopee.com.br/gSBsg4LRM",
        "dica": "Desconto informado: 83%."
      },
      {
        "nome": "Geladeira Electrolux Frost Free Inverter 590L AutoSense 3 Portas Cor Inox Look IM8S 127V",
        "preco": "R$7.175,91",
        "url": "https://s.shopee.com.br/2qWgShDIdO",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Processador Industrial Robot Coupe Cl52 E 220v 750w 250kg/h",
        "preco": "R$16.499,10",
        "url": "https://s.shopee.com.br/7pvMPup7sI",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Novo！Gaabor Air Fryer Digital 12L 1700W com Janela Visual Touch Holográfico Sem Óleo Multifuncional AF-120T02",
        "preco": "R$474,05",
        "url": "https://s.shopee.com.br/W8lgSpMAt",
        "dica": "Desconto informado: 64%."
      },
      {
        "nome": "Geladeira Electrolux Frost Free Inverter 596L AutoSense 3 Portas Cor Black Inox Look (IM8B)",
        "preco": "R$6.099,00",
        "url": "https://s.shopee.com.br/4LLUFWntzE",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Aspirador de Pó e Água Wap GTW 10 1400W 10 Litros Amarelo/Preto 220V FW005706",
        "preco": "R$247,95",
        "url": "https://s.shopee.com.br/2BGzfZiHSm",
        "dica": "Desconto informado: 48%."
      },
      {
        "nome": "Caneca Automática 380ml SPOETRY com Tampa, Mixer Elétrico Recarregável USB para Café, Chocolate, Leite e Shake",
        "preco": "R$35,90",
        "url": "https://s.shopee.com.br/7Kz5p6Ew3m",
        "dica": "Desconto informado: 64%."
      },
      {
        "nome": "Copo Caneca Liquidificador Mini Juicer 420ml com 6 laminas  com tampa e canudo Recarregavel Portatil",
        "preco": "R$26,95",
        "url": "https://s.shopee.com.br/3g5nSO65WN",
        "dica": "Desconto informado: 66%."
      },
      {
        "nome": "Fogão Elétrico Portátil 2 Bocas 2000W Elgin – Compacto, Potente, Aquecimento Forte",
        "preco": "R$113,91",
        "url": "https://s.shopee.com.br/1BOSToNvpW",
        "dica": "Desconto informado: 20%."
      },
      {
        "nome": "Sorveteira Elétrica para Sorvete Natural de Frutas Cremoso e Vegano",
        "preco": "R$186,20",
        "url": "https://s.shopee.com.br/2LaPrywkiK",
        "dica": "Desconto informado: 50%."
      },
      {
        "nome": "Cooktop de Indução Portátil Bivolt 1 Boca 2000W com Painel Touch, Timer e Mesa Vitrocerâmica | Sou Energy",
        "preco": "R$275,50",
        "url": "https://s.shopee.com.br/20xZTOanoa",
        "dica": "Desconto informado: 28%."
      },
      {
        "nome": "Máquina de café expresso em aço inoxidável,  prepara 12 xícaras de café aromático100-600 ML",
        "preco": "R$36,59",
        "url": "https://s.shopee.com.br/4VeuS10UXz",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Batedeira de Mão Elétrica em Inox 5 Velocidades com Base Armazenamento Misturador de Bolo Massa Batedor Ovos Portátil",
        "preco": "R$95,00",
        "url": "https://s.shopee.com.br/6q2pEJzalG",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "Fritadeira Air Fryer Dual 6L OliverHome 2200 W com 2 Cestos Independentes, Visores e Painel Digital",
        "preco": "R$543,63",
        "url": "https://s.shopee.com.br/8fUTPkIHQK",
        "dica": "Desconto informado: 34%."
      },
      {
        "nome": "Cooktop Indução 4 Bocas 7200W 220V Vitrocerâmica Touch Embutir Sou Energy",
        "preco": "R$919,91",
        "url": "https://s.shopee.com.br/gSBt4qG5e",
        "dica": "Desconto informado: 21%."
      },
      {
        "nome": "Aspirador De Pó Sem Fio Portátil Limpeza Manual Uso Domestico USB",
        "preco": "R$79,99",
        "url": "https://s.shopee.com.br/W8lgpOoIK",
        "dica": "Desconto informado: 62%."
      },
      {
        "nome": "Mini Processador Elétrico 700ml 300W 4 Lâminas Triturador de Alimentos 110V/220V",
        "preco": "R$57,50",
        "url": "https://s.shopee.com.br/1LhsgOcUu9",
        "dica": "Desconto informado: 71%."
      },
      {
        "nome": "Gaabor aspirador de pó 2 em 1 sucção forte de 16000Pa dust off silent Fácil de armazenar GVCW-M15A -1",
        "preco": "R$151,05",
        "url": "https://s.shopee.com.br/80EmcfhRXU",
        "dica": "Desconto informado: 53%."
      },
      {
        "nome": "Máquina de Sorvete Expresso 3 Sabores Inox Conservação Noturna - 220v",
        "preco": "R$10.518,18",
        "url": "https://s.shopee.com.br/1W1Iskf7UI",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Cafeteira Elétrica Cadence Single Up",
        "preco": "R$94,91",
        "url": "https://s.shopee.com.br/30q6fX7inz",
        "dica": "Desconto informado: 23%."
      },
      {
        "nome": "Conjunto Liquidificador Chaleira e Batedeira Vintage Verde - Ariete",
        "preco": "R$3.021,19",
        "url": "https://s.shopee.com.br/5AubFY7Stg",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Lixeira Sensor Automática Inteligente de Banheiro Cozinha Escritório Capacidade 16 Litros",
        "preco": "R$69,99",
        "url": "https://s.shopee.com.br/4qHkqxv4Qy",
        "dica": "Desconto informado: 42%."
      },
      {
        "nome": "(110V) Pipoqueira Elétrica Ar Quente Máquina Fazer Pipoca Sem Óleo Minijoy - (110v) TOP",
        "preco": "R$65,80",
        "url": "https://s.shopee.com.br/4B243lRew0",
        "dica": "Desconto informado: 56%."
      },
      {
        "nome": "Descascador Elétrico Para Descascar Uvas Frutas Alho Tomate",
        "preco": "R$59,99",
        "url": "https://s.shopee.com.br/60TiFA75KR",
        "dica": "Desconto informado: 67%."
      },
      {
        "nome": "Panela Elétrica de Arroz 5 xícaras 1L - Com legumeira - Multifuncional - In Brasil",
        "preco": "R$149,75",
        "url": "https://s.shopee.com.br/2gDGH3wYWX",
        "dica": "Desconto informado: 34%."
      },
      {
        "nome": "Limpador a Vapor Doméstico Multifuncional Portátil – Cozinha Banheiro Piso Sofá-110V/220V",
        "preco": "R$138,70",
        "url": "https://s.shopee.com.br/7Kz5pfMnOu",
        "dica": "Desconto informado: 27%."
      },
      {
        "nome": "Aspirador de Pó e Água Wap GTW 10 1400W 10 Litros Amarelo/Preto 220V FW005706",
        "preco": "R$247,95",
        "url": "https://s.shopee.com.br/40idrYv526",
        "dica": "Desconto informado: 48%."
      },
      {
        "nome": "Chaleira Elétrica 1,8L Kit Cozinha Com ou Sem Air Fryer 4,2L + Sanduicheira Elétrica Grill 127V/220V",
        "preco": "R$165,20",
        "url": "https://s.shopee.com.br/2Vtq4qHVsI",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Forno Elétrico Air Fryer 3 em 1 25L 1800W Fritadeira Elétrica Forno Pizza Grill Assadeira Grelha 6 Resistências COMFCASA",
        "preco": "R$762,68",
        "url": "https://s.shopee.com.br/1152I7MPoX",
        "dica": "Desconto informado: 37%."
      },
      {
        "nome": "Torradeira 800W LONYAN 220V 7 Níveis Antiaderente Aço Inox Desligamento Automático Bandeja Coletora Café Manhã",
        "preco": "R$279,30",
        "url": "https://s.shopee.com.br/3B9Ws9HUaV",
        "dica": "Desconto informado: 50%."
      },
      {
        "nome": "Pipoqueira Britânia Rosa Poplite Sem Óleo BPI01RS",
        "preco": "R$123,41",
        "url": "https://s.shopee.com.br/40idriDNIN",
        "dica": "Desconto informado: 13%."
      },
      {
        "nome": "Omeleteira Elétrica Dupla 850W Antiaderente 110V /220V Grill Sanduicheira Multiuso",
        "preco": "R$275,50",
        "url": "https://s.shopee.com.br/5VXReUgSUc",
        "dica": "Desconto informado: 42%."
      },
      {
        "nome": "Kit Torradeira e Jarra Elétrica Cozinha Retrô 1,5L 2 Fatias 800W 220V LONYAN Fervura Rápida com Desligamento Automático",
        "preco": "R$231,80",
        "url": "https://s.shopee.com.br/4B2444XBPO",
        "dica": "Desconto informado: 40%."
      },
      {
        "nome": "Lava-Louça Electrolux 8 Serviços Inox com Programa Lava & Seca 50 min (LS08E)",
        "preco": "R$2.079,00",
        "url": "https://s.shopee.com.br/2BGzgQrfaL",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Gaabor Ferro a Vapor Portátil em Aço Inoxidável Resistente Alta Temperatura 1200W HM-M01A",
        "preco": "R$138,44",
        "url": "https://s.shopee.com.br/2Vtq562FZs",
        "dica": "Desconto informado: 57%."
      },
      {
        "nome": "de Ferramentas Completo para Reparos em casa na Cor Rosa",
        "preco": "R$44,90",
        "url": "https://s.shopee.com.br/6fjP2n7Ed3",
        "dica": "Desconto informado: 71%."
      },
      {
        "nome": "Panela de Arroz Elétrica 12V/24V Portátil para Carro e Caminhão 1.2L Antiaderente Mini Panela",
        "preco": "R$227,05",
        "url": "https://s.shopee.com.br/6L6YeDcUiz",
        "dica": "Desconto informado: 46%."
      },
      {
        "nome": "Máquina Moer Moedor De Carne Elétrico 1500W Faz Linguiça Carne Frango 110V 220V",
        "preco": "R$255,55",
        "url": "https://s.shopee.com.br/4LLUGZo71H",
        "dica": "Desconto informado: 44%."
      },
      {
        "nome": "Churrasqueira Elétrica  36CM Antiaderente Disco Grill Prática Chap, 5 Níveis de Temperatura,127V/220V Para Carnes",
        "preco": "R$132,05",
        "url": "https://s.shopee.com.br/2BGzgcUk3i",
        "dica": "Desconto informado: 53%."
      },
      {
        "nome": "Chaleira Misturadora De Café Automática Agitadora Elétrica Giratória Para Chá Leite e Café",
        "preco": "R$29,88",
        "url": "https://s.shopee.com.br/1gKj5j1WMD",
        "dica": "Desconto informado: 75%."
      },
      {
        "nome": "Vaporizador de Roupas Portátil 800W Rosa 110V – Passadeira a Vapor de Viagem – Rápido e Eficiente",
        "preco": "R$64,99",
        "url": "https://s.shopee.com.br/7pvMR5URBq",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Liquidificador Profissional 1800W 4L/3L Copo Resistente Base em Aco Inox Bivolt 110V/220V",
        "preco": "R$287,65",
        "url": "https://s.shopee.com.br/3LSx4rbQ5K",
        "dica": "Desconto informado: 49%."
      },
      {
        "nome": "Panela Elétrica Multifuncional Antiaderente 2L Cozimento a Vapor 220V ou 127V",
        "preco": "R$115,42",
        "url": "https://s.shopee.com.br/1152Ib5tgJ",
        "dica": "Desconto informado: 6%."
      },
      {
        "nome": "Electro Nest Multifuncional Cortador Elétrico De Legumes Sem Fio 4 Em 1 Bateria Grande Aço Inoxidável FE07",
        "preco": "R$53,99",
        "url": "https://s.shopee.com.br/4LLUGkaniH",
        "dica": "Desconto informado: 55%."
      },
      {
        "nome": "Máquina de Café Espresso Ariete 1455 Vintage Automática Verde 220V",
        "preco": "R$4.869,02",
        "url": "https://s.shopee.com.br/LpLVQKQGX",
        "dica": "Desconto informado: 10%."
      },
      {
        "nome": "Geladeira Freezer Portátil 30l Braforce GC30 Compressor -20°C 12v 24v 110v 220v App Bluetooth",
        "preco": "R$1.877,63",
        "url": "https://s.shopee.com.br/6L6YeUnhvv",
        "dica": "Desconto informado: 20%."
      },
      {
        "nome": "3 em 1 - Master Kitchen ichef – Airfryer, forno e pizza",
        "preco": "R$2.196,88",
        "url": "https://s.shopee.com.br/2qWgU7HQ0H",
        "dica": "Desconto informado: 12%."
      },
      {
        "nome": "Liquidificador Inox 4 Litros 1200w Cozinha Doméstica Industrial Alta Rotação Evitra Portátil",
        "preco": "R$374,92",
        "url": "https://s.shopee.com.br/7pvMRLFAth",
        "dica": "Desconto informado: 17%."
      },
      {
        "nome": "Máquina Panqueca Elétrica Omelete Crepes",
        "preco": "R$93,67",
        "url": "https://s.shopee.com.br/1152InrqXA",
        "dica": "Desconto informado: 11%."
      },
      {
        "nome": "Cafeteira Automática 1400W Cápsulas Espresso e Lungo 110V Compacta Alto Desempenho Novete",
        "preco": "R$370,50",
        "url": "https://s.shopee.com.br/9fN0clFmbJ",
        "dica": "Desconto informado: 52%."
      },
      {
        "nome": "Lava-Louça Electrolux 10 Serviços Inox com Programa Lava & Seca 50 min (LS10E)",
        "preco": "R$3.379,00",
        "url": "https://s.shopee.com.br/7fbwF6Mr5y",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Cafeteira Espresso Portátil Recarregável Aquecimento 200s Extração 30s Prepara 3-5 Xícaras Viagem",
        "preco": "R$188,10",
        "url": "https://s.shopee.com.br/6L6YegRGEK",
        "dica": "Desconto informado: 73%."
      },
      {
        "nome": "Aspirador Robô Redroad R10B 8000Pa Aspira e Passa Pano com Mop, Controle por App, Mapeamento Laser LDS Bivolt 110V-240V",
        "preco": "R$1.728,68",
        "url": "https://s.shopee.com.br/1LhshX0bbN",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Gaabor Aspirador Portatil 2 em 1 16000Pa Sucao Forte Com Fio Haste de Pressao Dust Off GVCW-M15A",
        "preco": "R$151,05",
        "url": "https://s.shopee.com.br/3qPDgHIFbW",
        "dica": "Desconto informado: 53%."
      },
      {
        "nome": "Máquina de Lavar Roupa Mini 11L com Design Compacto e Dobrável",
        "preco": "R$114,00",
        "url": "https://s.shopee.com.br/60TiGK8nae",
        "dica": "Desconto informado: 52%."
      },
      {
        "nome": "Lavadora e Secadora LG Wash Tower 14Kg Preta Inox 110V WK14BS6",
        "preco": "R$13.835,88",
        "url": "https://s.shopee.com.br/5AubGpBABV",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Mini Máquina De Lavar Roupas De Parede Stonni 3kg 220V Com Centrifugação Para Motorhome",
        "preco": "R$3.229,14",
        "url": "https://s.shopee.com.br/30q6gs9jfd",
        "dica": "Desconto informado: 17%."
      },
      {
        "nome": "GOKOCO Escova Alisadora de Cabelo a Vapor, 4 Temperaturas, Reservatório 15ml, Bivolt 100-240V, PTC Duplo",
        "preco": "R$378,10",
        "url": "https://s.shopee.com.br/8Krd2k5U5A",
        "dica": "Desconto informado: 34%."
      },
      {
        "nome": "Lavadora de Parede Dupla para Roupas Íntimas e Bebê com Secagem, UV, Alta Temperatura e Tela Touch",
        "preco": "R$1.360,68",
        "url": "https://s.shopee.com.br/30q6gxyeMw",
        "dica": "Desconto informado: 40%."
      },
      {
        "nome": "GOKOCO Escova Secadora 7 Em 1 GD032 Conjunto De Secador De Cabelo Multifuncional De Alta Velocidade  Para Alisar Enrolar",
        "preco": "R$540,96",
        "url": "https://s.shopee.com.br/6q2pG25Vx0",
        "dica": "Desconto informado: 55%."
      },
      {
        "nome": "Escova De Limpeza  5 em 1 ou 9 em 1 Elétrica Giratória Com Cabo Alongador",
        "preco": "R$39,98",
        "url": "https://s.shopee.com.br/8AYCqVUyBW",
        "dica": "Desconto informado: 55%."
      },
      {
        "nome": "Barbeador Elétrico Feminino 4 em 1 Recarregável, Kit de Aparição para Rosto, Nariz, Pernas e Axilas, Máquina de Barbear",
        "preco": "R$56,99",
        "url": "https://s.shopee.com.br/AAJHECisib",
        "dica": "Desconto informado: 43%."
      },
      {
        "nome": "Máquina de limpeza de sofa carpetes de tecido multifuncional portátil 110V ou 220V",
        "preco": "R$385,70",
        "url": "https://s.shopee.com.br/3g5nUIoP56",
        "dica": "Desconto informado: 49%."
      },
      {
        "nome": "Varal De Chão Varal de Apartamento Retratil Com Abas Reforçado Dobrável Aço Secalux 12kg",
        "preco": "R$59,90",
        "url": "https://s.shopee.com.br/8VB3FDILAb",
        "dica": "Desconto informado: 55%."
      },
      {
        "nome": "Dispenser Aplicador Creme Dental Pasta Dente Suporte Escovas",
        "preco": "R$15,26",
        "url": "https://s.shopee.com.br/5fqrs2Jekq",
        "dica": "Desconto informado: 20%."
      },
      {
        "nome": "Lixeira Inteligente Automática 16L Recarregável USB com Sensor, Abertura Automática para Cozinha, Banheiro e Escritório",
        "preco": "R$68,40",
        "url": "https://s.shopee.com.br/7Kz5r83dSt",
        "dica": "Desconto informado: 59%."
      },
      {
        "nome": "Barbeador Elétrico Feminino Recarregável, Kit de Aparição para Rosto, Nariz, Pernas e Axilas, Máquina de Barbear",
        "preco": "R$42,99",
        "url": "https://s.shopee.com.br/7VIW3Sg7r6",
        "dica": "Desconto informado: 64%."
      },
      {
        "nome": "Escova Massageadora com Laser 4 em 1 – Tratamento Capilar e Antiqueda omni",
        "preco": "R$26,90",
        "url": "https://s.shopee.com.br/BVvK1XlsY",
        "dica": "Desconto informado: 60%."
      },
      {
        "nome": "Esterilizador UV de Talheres com Secagem e Organizador de Facas",
        "preco": "R$190,00",
        "url": "https://s.shopee.com.br/5VXRfqqBD7",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Seladora de Sacos Portátil 2 em 1, Térmica com Função de Corte para Embalagens",
        "preco": "R$39,88",
        "url": "https://s.shopee.com.br/9pgQppvl8t",
        "dica": "Desconto informado: 67%."
      },
      {
        "nome": "Robô Inteligente Aspirador de Pó Automático Limpeza Doméstico Sensores Anti- queda com Controle",
        "preco": "R$533,54",
        "url": "https://s.shopee.com.br/2BGzhmJjni",
        "dica": "Desconto informado: 47%."
      },
      {
        "nome": "Máquina de limpeza 3 em 1 aspirar, lavar e secar Bivolt motor de tração bateria extra grande inclui balde de autolimpeza",
        "preco": "R$1.149,08",
        "url": "https://s.shopee.com.br/5VXRfxEUwh",
        "dica": "Desconto informado: 32%."
      },
      {
        "nome": "Mini Máquina de Lavar 1000ml Compacta Recarregável para Peças Íntimas Roupas Leves Meias e Bebê Portátil",
        "preco": "R$59,96",
        "url": "https://s.shopee.com.br/2Vtq6Spyxx",
        "dica": "Desconto informado: 59%."
      },
      {
        "nome": "Máquina de Lavar Twin Tub Praxis 10kg 2 em 1 Lava e Centrifuga Branca",
        "preco": "R$785,59",
        "url": "https://s.shopee.com.br/907JqRLxct",
        "dica": "Desconto informado: 30%."
      },
      {
        "nome": "Robô De Limpeza Mop Simula Pano E Seca Baixo Ruído Robozinho",
        "preco": "R$75,99",
        "url": "https://s.shopee.com.br/3qPDgyW9yj",
        "dica": "Desconto informado: 62%."
      },
      {
        "nome": "Mini Máquina de Lavar Roupa 2 Tambores 7L 220V Parede com Secagem UV para Bebê Íntimas Meias",
        "preco": "R$1.316,55",
        "url": "https://s.shopee.com.br/3g5nUgjWMD",
        "dica": "Desconto informado: 61%."
      },
      {
        "nome": "Escova Rotating Nutrah be emotion Special Edition",
        "preco": "R$538,31",
        "url": "https://s.shopee.com.br/7pvMSNAq7O",
        "dica": "Desconto informado: 38%."
      },
      {
        "nome": "Rodo Limpador De Vidro Elétrico Recarregável USB Com Tanque de Água Aspirador Portátil",
        "preco": "R$237,50",
        "url": "https://s.shopee.com.br/9AQk2rIV1b",
        "dica": "Desconto informado: 28%."
      },
      {
        "nome": "Secador Roupas Portátil Elétrico 600W/800W Dobrável Timer Digital Touch  Secagem Rápida",
        "preco": "R$79,90",
        "url": "https://s.shopee.com.br/1gKj776JIY",
        "dica": "Desconto informado: 60%."
      },
      {
        "nome": "Robô Varredora/Aspirador De Pó  Automática 3 Em 1 Limpeza Doméstica Robótico Inteligente E Silencioso",
        "preco": "R$42,90",
        "url": "https://s.shopee.com.br/4LLUI2Usoq",
        "dica": "Desconto informado: 61%."
      },
      {
        "nome": "Aspirador e Soprador Portátil 5 em 1 - Alta Potência e Multifuncional para Limpeza Completa",
        "preco": "R$37,99",
        "url": "https://s.shopee.com.br/9AQk2wTkNl",
        "dica": "Desconto informado: 31%."
      },
      {
        "nome": "Saboneteira Dispenser Automático Sensor Infravermelho Para Sabonete Líquido Detergente Espuma",
        "preco": "R$54,99",
        "url": "https://s.shopee.com.br/60TiH99mgZ",
        "dica": "Preço informado no anúncio; confira o valor final e as condições na Shopee."
      },
      {
        "nome": "Máquina de Lavar Semiautomática Tradicional 5Kg Wanke Marrom Claro",
        "preco": "R$716,68",
        "url": "https://s.shopee.com.br/1qe9JWPFa1",
        "dica": "Desconto informado: 14%."
      },
      {
        "nome": "Ventilador de Teto Retrátil Opus Air Base 60w Led Controle",
        "preco": "R$699,11",
        "url": "https://s.shopee.com.br/4LLUI8svVD",
        "dica": "Desconto informado: 5%."
      },
      {
        "nome": "USB Papa Bolinhas Tira Pelos Portátil Com Cabo Usb Ele não é recarregável Multiuso Universal",
        "preco": "R$30,00",
        "url": "https://s.shopee.com.br/60TiHF7hgR",
        "dica": "Desconto informado: 14%."
      },
      {
        "nome": "Máquina De Lavar Louça Sem Conexão De Água Cor: Branco",
        "preco": "R$2.097,60",
        "url": "https://s.shopee.com.br/2Vtq6qBQ8A",
        "dica": "Desconto informado: 48%."
      },
      {
        "nome": "X9 Soprador de Mão Sem Lâminas de Alta Velocidade Portátil com Visor Digital, Cor Preta Fosca, Carregamento Ti",
        "preco": "R$45,99",
        "url": "https://s.shopee.com.br/1152K6YOZh",
        "dica": "Desconto informado: 64%."
      },
      {
        "nome": "Ventilador De Coluna De Chão Turbo Vento Forte 3 Velocidades 110v/220v",
        "preco": "R$163,10",
        "url": "https://s.shopee.com.br/2gDGJBjJUB",
        "dica": "Desconto informado: 7%."
      },
      {
        "nome": "Lava e Seca 3,5kg Inverter Econômica com 8 Programas de Lavagem",
        "preco": "R$782,00",
        "url": "https://s.shopee.com.br/5qAI52eliZ",
        "dica": "Desconto informado: 52%."
      },
      {
        "nome": "Parafusadeira Furadeira impacto 3 funções 21V ou 48V Sem Fio 2 Baterias Acessórios Completo Maleta",
        "preco": "R$104,50",
        "url": "https://s.shopee.com.br/5AubHqyVfQ",
        "dica": "Desconto informado: 42%."
      }
    ]
  },
  {
    "id": "pin-kit-de-motoqueiro",
    "slug": "kit-de-motoqueiro",
    "locale": "pt",
    "titulo": "Kit de motoqueiro: da primeira entrega à viagem de fim de semana",
    "descricao": "Quem sai cedo para fazer entrega e volta depois do anoitecer conhece a diferença que um bolso fácil de abrir ou uma gola confortável faz. Reunimos achados de moto para quem roda na cidade ou pega estrada: capacetes, macacões, jaquetas, balaclavas e comunicadores de capacete.",
    "imagem": "/assets/images/capa-kit-de-motoqueiro.webp",
    "destaque": true,
    "categoriaId": "ofertas",
    "publicadoEm": "2026-12-05",
    "tags": [
      "Moto",
      "Capacetes",
      "Macacões",
      "Roupas de pilotagem",
      "Balaclavas",
      "Áudio de capacete"
    ],
    "dicaUso": "Vai usar o macacão por cima da roupa de trabalho? Compare suas medidas com a tabela do vendedor e confira como abrem as pernas e os punhos. Para a balaclava, observe onde ficam as costuras. No áudio, confira se você quer ouvir instruções do GPS ou conversar com a garupa e se o aparelho oferece essa função no seu modelo de capacete. Os preços são os exibidos nas prévias do Mercado Livre em 05/12/2026 e podem mudar conforme tamanho, cor ou promoção. Os links são de afiliado.",
    "links": [
      {
        "nome": "Capacete Moto Asx Draken Pilot Estrela Preto Lilás Rosa Preto Liso Brilhante 55/56",
        "preco": "R$ 629,00",
        "url": "https://meli.la/2pumTqy"
      },
      {
        "nome": "Capacete Fechado Automático New Sport Moto 788 Pro Tork Rosa New Sport Moto 788 Brilhante 57/58",
        "preco": "R$ 134,99",
        "url": "https://meli.la/25PzFZv"
      },
      {
        "nome": "Capacete Moto Pro Tork Fechado Viseira Fumê Street Promoção",
        "preco": "R$ 174,05",
        "url": "https://meli.la/2Qa323E"
      },
      {
        "nome": "Capacete Moto Escamoteável Viseira Dupla Texx Kratos Cyber Cinza E Verde Fosco Liso Fosco 59/60",
        "preco": "R$ 779,00",
        "url": "https://meli.la/1JAmhAj"
      },
      {
        "nome": "Capacete Fw3 Gtx Fox Grafite 57/58 Grafite Gtx Fox Grafite Brilhante 57/58",
        "preco": "R$ 368,81",
        "url": "https://meli.la/2Mg3aPz"
      },
      {
        "nome": "Capacete Moto Asx City Masculino Preto Fosco Óculos Interno Preto Liso Fosco 57/58",
        "preco": "R$ 499,00",
        "url": "https://meli.la/1w7Bvf4"
      },
      {
        "nome": "Capacete Asx City Solid Preto Fosco Integral Adulto Preto Monocolor Fosco 57/58",
        "preco": "R$ 403,34",
        "url": "https://meli.la/1RXsuUx"
      },
      {
        "nome": "Capacete Moto Fechado Ebf New Fit Shift Preto/colores",
        "preco": "R$ 199,60",
        "url": "https://meli.la/1pBb4Hp"
      },
      {
        "nome": "Capacete Integral ASX Solid Preto Brilhante com Viseira Fumê 60",
        "preco": "R$ 451,53",
        "url": "https://meli.la/286bDmk"
      },
      {
        "nome": "Capacete Moto Race Tech Volt Monocolor Preto Fosco",
        "preco": "R$ 491,18",
        "url": "https://meli.la/2kZFcFM"
      },
      {
        "nome": "Capacete Com Viseira Fumê Moto Bike Bicicleta Scooter Elétrica Forro Respirável Zurbe - Preto",
        "preco": "R$ 113,05",
        "url": "https://meli.la/2ynzqK3"
      },
      {
        "nome": "Capacete Couro Coquinho Pro Tork Custom Bike Moto Cor Preto",
        "preco": "R$ 76,99",
        "url": "https://meli.la/2eZWBp8"
      },
      {
        "nome": "Capacete Fechado Ebf New Fit Control Esportivo Moto Preto Azul Brilhante 59/60",
        "preco": "R$ 193,70",
        "url": "https://meli.la/2sVbaSB"
      },
      {
        "nome": "Capacete Race Tech Hit Monocolor Preto Fosco",
        "preco": "R$ 269,91",
        "url": "https://meli.la/1zQ8tfX"
      },
      {
        "nome": "Capacete Coquinho Abs Resistente C/ Viseira Transparente Bike Ciclismo Scooter Elétrica Zurbe Preto",
        "preco": "R$ 113,90",
        "url": "https://meli.la/2RymAmW"
      },
      {
        "nome": "Capacete Moto Fechado Masculino E Feminino Pro Tork R8 Fosco",
        "preco": "R$ 179,91",
        "url": "https://meli.la/2X4kaXb"
      },
      {
        "nome": "Lista de recomendações do vendedor",
        "preco": "Vários preços",
        "url": "https://meli.la/2y8onoH"
      },
      {
        "nome": "Capacete New Liberty 4 (four) Preto Fosco (58) Cap35ptf Preto Fosco Liso 57/58",
        "preco": "R$ 99,90",
        "url": "https://meli.la/1yZWLCk"
      },
      {
        "nome": "Capacete Integral Mixs Fokker SS para Moto Preto Carbono Fosco 60",
        "preco": "R$ 259,90",
        "url": "https://meli.la/1j64Wdo"
      },
      {
        "nome": "Capacete Fw3 Moto Aberto X Open Países",
        "preco": "R$ 224,99",
        "url": "https://meli.la/1ptKCT5"
      },
      {
        "nome": "Capacete Escamoteável Fibra Atto Duo Monocolor Preto Fosco Preto Fosco Solid Fosco 57/58 58",
        "preco": "R$ 529,90",
        "url": "https://meli.la/26dtm8L"
      },
      {
        "nome": "Capacete Texx Fechado Azul E Amarelo Com Viseira Fumê E Aero Azul Arcade Brilhante 57/58",
        "preco": "R$ 299,95",
        "url": "https://meli.la/2qVqqq1"
      },
      {
        "nome": "Capacete Moto Fechado Fw3 Modelo Gtx Fox Óculos Interno",
        "preco": "R$ 489,00",
        "url": "https://meli.la/11Hxyy4"
      },
      {
        "nome": "Capacete Motociclista Ls2 Classic Tribal Pink À Vista",
        "preco": "R$ 827,91",
        "url": "https://meli.la/18sHzQD"
      },
      {
        "nome": "Capacete Moto Fechado Peels Spike 2 1st",
        "preco": "R$ 280,41",
        "url": "https://meli.la/21fS1JG"
      },
      {
        "nome": "Capacete Moto Asx City Solid Branco Brilhante Grafite Branco Monocolor Brilhante 59/60",
        "preco": "R$ 469,00",
        "url": "https://meli.la/154uk8p"
      },
      {
        "nome": "Capacete Aberto Masculino Mt Viale Sv Rudi D3 Moto Oculos",
        "preco": "R$ 535,06",
        "url": "https://meli.la/1Djhtnn"
      },
      {
        "nome": "Capacete Integral EBF New Fit Rover Preto e Tiffany, Para Moto com Viseira Antirrisco e Engate Rápido",
        "preco": "R$ 175,04",
        "url": "https://meli.la/2ncx2UK"
      },
      {
        "nome": "Capacete Articulado Confortavel Oculos Interno Forro Removivel Cinza, Amarelo Neon 59/60 59/60",
        "preco": "R$ 539,99",
        "url": "https://meli.la/1KAhKER"
      },
      {
        "nome": "Capacete Moto Aberto Ebf Spark Jet Sting Feminino Masculino Preto-lilas Liso Brilhante 57/58",
        "preco": "R$ 140,73",
        "url": "https://meli.la/2zrRDa6"
      },
      {
        "nome": "Capacete Fechado Feminino Fw3 Linha Gt",
        "preco": "R$ 387,02",
        "url": "https://meli.la/2fFExbg"
      },
      {
        "nome": "Capacete Gtx Fechado Leve Dia-a-dia Óculos De Sol Interno Preto Full Fosco 57/58 Aceita Intercomunicador",
        "preco": "R$ 416,80",
        "url": "https://meli.la/2Y3qfFw"
      },
      {
        "nome": "Capa De Chuva Moto Roupa De Motoqueiro Em Nylon Impermeável Preto Cinza Xg",
        "preco": "R$ 198,55",
        "url": "https://meli.la/1c8iu4F"
      },
      {
        "nome": "Kit Roupa Motoqueiro Viagem Completa Impermeável Profissiona Preto E Cinza Gg",
        "preco": "R$ 148,50",
        "url": "https://meli.la/19J3xSD"
      },
      {
        "nome": "Jaqueta De Couro Para Motoqueiro Casual",
        "preco": "R$ 268,34",
        "url": "https://meli.la/2VVKXjg"
      },
      {
        "nome": "Roupa De Motoqueiro Vent Proteção Gp Tech Ventilada",
        "preco": "R$ 452,51",
        "url": "https://meli.la/1FHLqmN"
      },
      {
        "nome": "Jaqueta Moto Motoqueiro Motociclista Ventilada Cmc Air Verão Preto / Vermelho - Masculino Liso M",
        "preco": "R$ 363,35",
        "url": "https://meli.la/235dpC6"
      },
      {
        "nome": "Kit Capa De Chuva Roupa Conjunto Para Motoqueiro Reforcada Vermelho E Preto M",
        "preco": "R$ 189,28",
        "url": "https://meli.la/2g8xG6V"
      },
      {
        "nome": "Jaqueta Moto Motoqueiro Motociclista Ventilada Cmc Air Verão Preto / Rosa - Feminina Liso P",
        "preco": "R$ 370,90",
        "url": "https://meli.la/2aGdjF3"
      },
      {
        "nome": "Calça De Pvc Preto Impermeável Para Chuva Motoqueiro Motoboy",
        "preco": "R$ 54,18",
        "url": "https://meli.la/2aCjgGc"
      },
      {
        "nome": "Roupa Chuva Conjunto Pvc Capa Motoqueiro Impermeável Epi Plt",
        "preco": "R$ 96,89",
        "url": "https://meli.la/1yv8snw"
      },
      {
        "nome": "Roupa De Moto Jaqueta Calça Texx Ronin Air Masculina Dias Quentes Motociclista Motoqueiro Jaqueta-preto 5xl-6g",
        "preco": "R$ 374,11",
        "url": "https://meli.la/11H8eYi"
      },
      {
        "nome": "Conjunto Jaqueta Calça Texx Ronin Air Ventilada Masculina Motoqueiro Calor Jaqueta-preto M-m",
        "preco": "R$ 372,47",
        "url": "https://meli.la/1wNrc55"
      },
      {
        "nome": "Calça Moto Motociclista X11 Super Air Ventilada Com Proteção Preto Masculino G",
        "preco": "R$ 423,75",
        "url": "https://meli.la/2ebdj6t"
      },
      {
        "nome": "Jaqueta De Couro Ecológica Masculina Courino Resistente Durável Impermeável Motoqueiro Inverno Masculino",
        "preco": "R$ 75,85",
        "url": "https://meli.la/2t27Ntn"
      },
      {
        "nome": "Jaqueta Motoqueiro Masculina Texx Ronin X11 Impermeável Full V2 - Preto / Vermelho / Azul Liso Small",
        "preco": "R$ 329,90",
        "url": "https://meli.la/1oeyHjB"
      },
      {
        "nome": "Conjunto De Pvc Preto Motoqueiro Para Chuva Blusão E Calça",
        "preco": "R$ 76,52",
        "url": "https://meli.la/2ZZ2nFx"
      },
      {
        "nome": "Calça X11 Super Air Ventilada Com Proteção Para Motociclista Preto Masculino G",
        "preco": "R$ 440,12",
        "url": "https://meli.la/32MzZ8G"
      },
      {
        "nome": "Calça Climate X11 Preta Segunda Pele Térmica Motoqueiro",
        "preco": "R$ 107,60",
        "url": "https://meli.la/24kVXax"
      },
      {
        "nome": "Jaqueta Motoqueiro Masculina Texx Ronin X11 Impermeável Full V1 - Preto Liso G",
        "preco": "R$ 374,01",
        "url": "https://meli.la/2vRuuN7"
      },
      {
        "nome": "Conjunto De Pvc Amarelo Capa De Chuva E Calça Motoqueiro",
        "preco": "R$ 45,27",
        "url": "https://meli.la/23rYe15"
      },
      {
        "nome": "Kit Motocross Adulto Conjunto Com Personalização",
        "preco": "R$ 344,90",
        "url": "https://meli.la/1CgFtTM"
      },
      {
        "nome": "Capa De Chuva Nylon Pantaneiro Capuz Moto Motoqueiro Motoboy",
        "preco": "R$ 167,61",
        "url": "https://meli.la/1fL4Lx9"
      },
      {
        "nome": "Roupa De Moto Texx Jaqueta E Calça Ronin V2 C/ Protetores",
        "preco": "R$ 1.029,00",
        "url": "https://meli.la/1QQnNKG"
      },
      {
        "nome": "Kit Capa De Chuva Roupa Conjunto Para Motoqueiro Reforçada Preto G",
        "preco": "R$ 156,00",
        "url": "https://meli.la/1BSzfcn"
      },
      {
        "nome": "Jaqueta Para Motoqueiro Masculina Hlx Verano Verão Preta",
        "preco": "R$ 592,94",
        "url": "https://meli.la/2vww8cL"
      },
      {
        "nome": "Conjunto Blusa + Calça X11 Segunda Pele Motociclista Moto",
        "preco": "R$ 227,90",
        "url": "https://meli.la/135T3bR"
      },
      {
        "nome": "Jaqueta Moto Motoqueiro Motociclista X11 Street Hoody Masc",
        "preco": "R$ 472,38",
        "url": "https://meli.la/18spkXd"
      },
      {
        "nome": "INICO Balaclava Touca Ninja Passa Montanha Mascara Facial Preta Malha Colmeia Ice Silk Toque Gelado Respiravel Secagem Rapida Unissex Moto Ciclismo Trilha Trekking Pesca Camping 37x28 Cm",
        "preco": "R$ 23,52",
        "url": "https://meli.la/2f4wHXK"
      },
      {
        "nome": "Touca Balaclava Premium Luxo Unissex Preto Proteção Uv50+ Preto Liso Único",
        "preco": "R$ 19,07",
        "url": "https://meli.la/2tdjAfL"
      },
      {
        "nome": "Balaclava Toca Ninja Para Motoqueiro Preta 3 Furos Kit 3 Uni Preto Liso Único",
        "preco": "R$ 59,97",
        "url": "https://meli.la/128iobm"
      },
      {
        "nome": "Fone De Ouvido Para Capacete Moto Bluetooth Motoboy Headset Rgb Sem Fio Comunicador Woosh",
        "preco": "R$ 40,99",
        "url": "https://meli.la/33h7M56"
      },
      {
        "nome": "Intercomunicador Bluetooth Capacete Comunicação Jzaq A15",
        "preco": "R$ 67,20",
        "url": "https://meli.la/316wSHv"
      },
      {
        "nome": "Fone Ouvido Woosh Capacete Bluetooth Microfone Redução Ruído",
        "preco": "R$ 49,98",
        "url": "https://meli.la/1BFPyYZ"
      },
      {
        "nome": "Intercomunicador Gearelec G1 Bluetooth 5.3 para Capacete de Moto com Bateria 3000mAh e IP67",
        "preco": "R$ 44,64",
        "url": "https://meli.la/2v5JRYc"
      },
      {
        "nome": "Par Intercomunicador Capacete Moto Kuerl Bluetooth Sem Fio",
        "preco": "R$ 209,00",
        "url": "https://meli.la/1ocaLmS"
      },
      {
        "nome": "Capa Chuva Sapato Tênis Silicone Calçado Moto Impermeável Preto 38-39",
        "preco": "R$ 34,97",
        "url": "https://meli.la/17Ev1k3"
      },
      {
        "nome": "Intercomunicador V6 Plus Bluetooth 5.2 Para Capacete, Pack Com 2 Unidades",
        "preco": "R$ 242,98",
        "url": "https://meli.la/2nAB6MR"
      },
      {
        "nome": "Capa De Chuva Motoqueiro Motoboy Moto Conjunto Impermeável Preto Gg",
        "preco": "R$ 59,90",
        "url": "https://meli.la/17unZBu"
      },
      {
        "nome": "Capa De Chuva Moto Motoqueiro Impermeável Reforçada Pioneira Preto-laranja Gg",
        "preco": "R$ 94,99",
        "url": "https://meli.la/12HkPGx"
      }
    ]
  },
  {
    "id": "pin-achados-de-celulares-shopee",
    "slug": "achados-de-celulares-shopee",
    "locale": "pt",
    "titulo": "56 ofertas de celulares na Shopee para comparar por preço",
    "descricao": "Do iPhone XR recondicionado de R$ 652,28 ao Moto G17 de 128 GB por R$ 759,00, veja os anúncios em ordem de preço inicial. O Galaxy A17 aparece em versões 4G e 5G, e há opções de iPhone de vitrine, usados e anunciados como lacrados.",
    "imagem": "/assets/images/capa-achados-celulares.webp",
    "destaque": true,
    "categoriaId": "tecnologia",
    "publicadoEm": "2026-11-30",
    "tags": [
      "celulares",
      "smartphones",
      "Motorola",
      "Samsung",
      "iPhone",
      "POCO",
      "Redmi"
    ],
    "dicaUso": "Preços, versões e condições são os informados pelos vendedores. Se o anúncio reúne vários modelos, selecione o aparelho e a capacidade antes de comparar o preço. RAM Boost inclui memória virtual. Em aparelhos de vitrine, usados ou recondicionados, confira a saúde da bateria, as fotos da unidade e a garantia. Os links são de afiliado e os valores podem mudar.",
    "links": [
      {
        "nome": "iPhone XR recondicionado • 64 GB, preto, anunciado em bom estado",
        "preco": "R$ 652,28",
        "url": "https://s.shopee.com.br/3VmE59VD1M"
      },
      {
        "nome": "Motorola Moto G17 4G roxo • 128 GB, 4 GB de RAM, selfie de 32 MP e bateria de 5.200 mAh",
        "preco": "R$ 759,00",
        "url": "https://s.shopee.com.br/9fMrPYzcGm"
      },
      {
        "nome": "Samsung Galaxy A07 • 128 GB, 4 GB de RAM, opções em preto, verde ou violeta",
        "preco": "R$ 791,19",
        "url": "https://s.shopee.com.br/1W19h6zNia"
      },
      {
        "nome": "POCO C71 global • 64 ou 128 GB, dual SIM",
        "preco": "R$ 864,71",
        "url": "https://s.shopee.com.br/AAJ80rxA3d"
      },
      {
        "nome": "Motorola Moto G06 • 128 GB, 4 GB de RAM + 8 GB de RAM Boost, bateria de 5.200 mAh",
        "preco": "R$ 887,78",
        "url": "https://s.shopee.com.br/1qe05IdszQ"
      },
      {
        "nome": "Samsung Galaxy A07 4G preto • 128 GB, dual chip e câmera principal de 50 MP",
        "preco": "R$ 899,00",
        "url": "https://s.shopee.com.br/5qA8qbCX8T"
      },
      {
        "nome": "Hotwav A17 Pro Max global • 256 GB, dual SIM e tela de 6,75″",
        "preco": "R$ 899,00 a R$ 1.499,00",
        "url": "https://s.shopee.com.br/1LhjUfu2HK"
      },
      {
        "nome": "Motorola Moto G06 4G • 128 GB, 4 GB de RAM, tela de 6,9″ e câmera de 50 MP",
        "preco": "R$ 949,00",
        "url": "https://s.shopee.com.br/9AQaooWg66"
      },
      {
        "nome": "Samsung Galaxy A17 4G azul • 128 GB, 4 GB de RAM e NFC",
        "preco": "R$ 991,95",
        "url": "https://s.shopee.com.br/gS2i1rJQ2"
      },
      {
        "nome": "Samsung Galaxy A17 5G • 128 GB, 4 GB de RAM e tela de 6,7″",
        "preco": "R$ 1.049,00",
        "url": "https://s.shopee.com.br/5fqieH01s9"
      },
      {
        "nome": "Redmi 14C 4G global • 256 GB, tela de 6,88″ e 120 Hz",
        "preco": "R$ 1.069,00",
        "url": "https://s.shopee.com.br/AUvyPRsMy5"
      },
      {
        "nome": "Samsung Galaxy A17 SM-A175F/DS • 128 ou 256 GB, 4 ou 8 GB de RAM",
        "preco": "R$ 1.099,90 a R$ 1.499,00",
        "url": "https://s.shopee.com.br/LpCIYrVjQ"
      },
      {
        "nome": "Motorola Moto G17 4G rosa • 128 GB, tela FHD+ de 6,7″ e 12 GB anunciados com RAM Boost",
        "preco": "R$ 1.199,00",
        "url": "https://s.shopee.com.br/7fbn266n6j"
      },
      {
        "nome": "Samsung Galaxy A17 5G • 128 GB, 4 GB de RAM e tela de 6,7″",
        "preco": "R$ 1.199,00",
        "url": "https://s.shopee.com.br/9AQaotDP3S"
      },
      {
        "nome": "Samsung Galaxy S21 FE • 128 GB, 6 GB de RAM e tela de 6,4″",
        "preco": "R$ 1.221,76",
        "url": "https://s.shopee.com.br/8AY3eA2fsa"
      },
      {
        "nome": "Cubot KingKong ES preto e laranja • 128 GB",
        "preco": "R$ 1.230,00",
        "url": "https://s.shopee.com.br/6q2g2gFWU4"
      },
      {
        "nome": "POCO C85 4G global • tela de 6,9″ e 120 Hz, NFC e bateria anunciada de 6.000 mAh",
        "preco": "R$ 1.299,00 a R$ 1.700,00",
        "url": "https://s.shopee.com.br/80EdQlUmFU"
      },
      {
        "nome": "BML “Galaxy S26 Ultra” • 512 GB segundo o anúncio",
        "preco": "R$ 1.311,00",
        "url": "https://s.shopee.com.br/9zzhoMT6MS",
        "dica": "O vendedor identifica a marca como BML. A origem Samsung não foi confirmada."
      },
      {
        "nome": "BML “Galaxy S26 Ultra” • 512 GB segundo o anúncio",
        "preco": "R$ 1.311,00",
        "url": "https://s.shopee.com.br/AAJ81l5Om1",
        "dica": "O vendedor identifica a marca como BML. A origem Samsung não foi confirmada."
      },
      {
        "nome": "Samsung Galaxy A36 5G • 128 GB, 6 GB de RAM e tela de 6,7″",
        "preco": "R$ 1.449,00",
        "url": "https://s.shopee.com.br/9V3RDi6spD"
      },
      {
        "nome": "Motorola Moto G17 4G roxo • 256 GB, tela FHD+ de 6,7″ e 12 GB anunciados com RAM Boost",
        "preco": "R$ 1.449,99",
        "url": "https://s.shopee.com.br/114t5gE8vf"
      },
      {
        "nome": "iPhone 11 de vitrine • 128 GB",
        "preco": "R$ 1.468,23",
        "url": "https://s.shopee.com.br/AUvyPprPBs"
      },
      {
        "nome": "Samsung Galaxy A17 5G cinza • 256 GB e 8 GB de RAM",
        "preco": "R$ 1.606,90",
        "url": "https://s.shopee.com.br/6VPpeDzYMU"
      },
      {
        "nome": "iPhone 12 de vitrine • 128 GB, com garantia anunciada",
        "preco": "R$ 1.660,51",
        "url": "https://s.shopee.com.br/60TZ3WR0HJ"
      },
      {
        "nome": "Samsung Galaxy S22 • 128 GB, 8 GB de RAM e tela de 6,1″",
        "preco": "R$ 1.660,51",
        "url": "https://s.shopee.com.br/8fUKEyYKPK"
      },
      {
        "nome": "HONOR Magic7 Lite 5G • 256 GB, 12 GB de RAM, tela de 120 Hz e câmera de 108 MP",
        "preco": "R$ 1.712,17",
        "url": "https://s.shopee.com.br/2LaGhV5BZa"
      },
      {
        "nome": "Samsung Galaxy A57 5G cinza • 128 GB e tela Super AMOLED",
        "preco": "R$ 1.747,91",
        "url": "https://s.shopee.com.br/8pnkR4lKcL"
      },
      {
        "nome": "Samsung Galaxy A57 5G • 8 GB de RAM, câmera tripla e selfie de 12 MP",
        "preco": "R$ 1.998,89 a R$ 2.443,00",
        "url": "https://s.shopee.com.br/9Kk113C8rR"
      },
      {
        "nome": "Samsung Galaxy Note20 Ultra 5G recondicionado • 256 GB, 12 GB de RAM, Mystic Black",
        "preco": "R$ 2.023,08",
        "url": "https://s.shopee.com.br/9pgHdCJ8UO"
      },
      {
        "nome": "Redmi Note 15 Pro 5G global • 256 ou 512 GB, NFC",
        "preco": "R$ 2.032,28",
        "url": "https://s.shopee.com.br/1qe05hY7P9"
      },
      {
        "nome": "iPhone 13, 13 Pro ou 13 Pro Max • 128 GB",
        "preco": "R$ 2.059,88",
        "url": "https://s.shopee.com.br/8fUKEEzmHm"
      },
      {
        "nome": "iPhone 13 5G de vitrine • 128 ou 256 GB",
        "preco": "R$ 2.059,88",
        "url": "https://s.shopee.com.br/30pxU6VbIi"
      },
      {
        "nome": "Samsung Galaxy A57 5G azul-escuro • 128 GB, NFC e câmera de 50 MP com OIS",
        "preco": "R$ 2.115,08",
        "url": "https://s.shopee.com.br/1gKZtxG98O"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB",
        "preco": "R$ 2.244,71",
        "url": "https://s.shopee.com.br/2LaGglfi5X"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB, com NF e garantia anunciadas",
        "preco": "R$ 2.253,91",
        "url": "https://s.shopee.com.br/8pnkQdjNn7"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB, com garantia anunciada",
        "preco": "R$ 2.299,08",
        "url": "https://s.shopee.com.br/3VmE52u2GV"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB",
        "preco": "R$ 2.299,91",
        "url": "https://s.shopee.com.br/3qP4TSxke6"
      },
      {
        "nome": "iPhone 15 • 128 GB, chip A16, tela OLED de 6,1″ e 5G",
        "preco": "R$ 3.145,48",
        "url": "https://s.shopee.com.br/gS2hvOwDY"
      },
      {
        "nome": "POCO X8 Pro 5G global • 256 ou 512 GB, NFC",
        "preco": "R$ 3.199,00",
        "url": "https://s.shopee.com.br/60TZ33LSlP"
      },
      {
        "nome": "Samsung Galaxy S25 5G • 12 GB de RAM, câmera tripla e bateria de 4.000 mAh",
        "preco": "R$ 3.484,76",
        "url": "https://s.shopee.com.br/6AmzGVaDML"
      },
      {
        "nome": "iPhone 15, 15 Pro ou 15 Pro Max de vitrine • 128 ou 256 GB, com nota fiscal anunciada",
        "preco": "R$ 3.549,90 a R$ 5.479,90",
        "url": "https://s.shopee.com.br/AAJ81FNCpJ"
      },
      {
        "nome": "POCO X8 Pro Max 5G global • 256 ou 512 GB, 12 GB de RAM e bateria anunciada de 8.500 mAh",
        "preco": "R$ 3.551,40 a R$ 3.992,40",
        "url": "https://s.shopee.com.br/6q2g2TLFtZ"
      },
      {
        "nome": "Xiaomi 17T 5G global • 256 ou 512 GB, 12 GB de RAM e NFC",
        "preco": "R$ 3.587,08",
        "url": "https://s.shopee.com.br/9pgHcEu5gX"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB",
        "preco": "R$ 3.844,68",
        "url": "https://s.shopee.com.br/3qP4TLE76S"
      },
      {
        "nome": "iPhone 14, 14 Pro ou 14 Pro Max de vitrine • 128 ou 256 GB",
        "preco": "R$ 3.844,68",
        "url": "https://s.shopee.com.br/1gKZto2Juu"
      },
      {
        "nome": "Samsung Galaxy S25 Ultra usado • 256 GB, cinza, anunciado em excelente estado pela Trocafy",
        "preco": "R$ 3.989,50",
        "url": "https://s.shopee.com.br/7pvDFUrxLF"
      },
      {
        "nome": "iPhone 17e 5G • 256 GB, tela de 6,1″ e câmera de 48 MP",
        "preco": "R$ 4.302,54",
        "url": "https://s.shopee.com.br/AUvyPvT3Ir"
      },
      {
        "nome": "iPhone 17e 5G • 256 GB, tela de 6,1″ e câmera de 48 MP",
        "preco": "R$ 4.302,54",
        "url": "https://s.shopee.com.br/7VIMqk5akP"
      },
      {
        "nome": "POCO F9 Ultra 5G • versões anunciadas de 256 GB, 512 GB e 1 TB",
        "preco": "R$ 5.599,00 a R$ 8.549,00",
        "url": "https://s.shopee.com.br/3LSnsDLKwA"
      },
      {
        "nome": "iPhone 17 5G • 256 GB, tela de 6,3″ e 120 Hz, anunciado como novo e lacrado com NF",
        "preco": "R$ 6.100,00",
        "url": "https://s.shopee.com.br/5AuS4QWoQd"
      },
      {
        "nome": "iPhone 17 Pro Max usado • 256 GB, prateado, anunciado em excelente estado pela Trocafy",
        "preco": "R$ 7.537,94",
        "url": "https://s.shopee.com.br/5VXITLbCld"
      },
      {
        "nome": "iPhone 17 Pro ou 17 Pro Max • 256 GB, anunciado como novo e lacrado com NF",
        "preco": "R$ 7.980,00",
        "url": "https://s.shopee.com.br/50b1rr4mSi"
      },
      {
        "nome": "iPhone 17 Pro ou 17 Pro Max • 256 GB, anunciado como lacrado com dual eSIM",
        "preco": "R$ 8.499,00",
        "url": "https://s.shopee.com.br/6L6PS64xN5"
      },
      {
        "nome": "iPhone 18 Pro ou 18 Pro Max • opções anunciadas de 256 GB, 512 GB, 1 TB e 2 TB",
        "preco": "R$ 9.099,99",
        "url": "https://s.shopee.com.br/3g5eHVFouu"
      },
      {
        "nome": "iPhone 18 Pro ou 18 Pro Max • 256 ou 512 GB, com nota fiscal anunciada",
        "preco": "R$ 9.629,00",
        "url": "https://s.shopee.com.br/4LLL4P46cq"
      },
      {
        "nome": "iPhone 18 Pro ou 18 Pro Max • 256 ou 512 GB, anunciado como lacrado com garantia de um ano",
        "preco": "R$ 10.249,90",
        "url": "https://s.shopee.com.br/6AmzFqhuK7"
      }
    ]
  },
  {
    "id": "pin-enxoval-de-bebe-shopee",
    "slug": "enxoval-de-bebe-shopee",
    "locale": "pt",
    "titulo": "Enxoval de bebê: 162 achadinhos da Shopee",
    "descricao": "Da primeira troca de roupa ao passeio de carrinho, compare 162 ofertas por categoria. Tem saída de maternidade, enxoval em kits, itens de banho, mamadeiras, móveis e acessórios. Os preços informados vão de R$ 12,90 a R$ 1.661,48 e podem mudar conforme a variação e o vendedor.",
    "imagem": "/assets/images/capa-enxoval-bebe.webp",
    "destaque": true,
    "categoriaId": "ofertas",
    "publicadoEm": "2026-11-29",
    "tags": [
      "Maternidade",
      "Roupinhas",
      "Banho",
      "Higiene",
      "Alimentação",
      "Chupetas e mordedores",
      "Quarto",
      "Passeio",
      "Brincadeiras e descanso"
    ],
    "dicaUso": "Nos kits de roupa, divida o preço pela quantidade de peças e confira a tabela de medidas. Nas toalhas, compare as dimensões. Para os carrinhos, veja o tamanho fechado e se o preço inclui bebê conforto e base. Os links são de afiliado. Confira a variação, o frete e o valor final na Shopee.",
    "links": [
      {
        "nome": "Saída de maternidade Urso Príncipe RN em algodão, 6 peças",
        "preco": "R$ 136,84",
        "url": "https://s.shopee.com.br/7VIMEdiuQN",
        "dica": "Maternidade"
      },
      {
        "nome": "Touca RN personalizada com nome",
        "preco": "R$ 35,01",
        "url": "https://s.shopee.com.br/qlSIPYHbF",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade canelada com calça vira-pé, touca, luvas e sapatinhos, 7 peças",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/5qA8Fm6TRI",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade Urso Príncipe RN em algodão, 6 peças",
        "preco": "R$ 149,90",
        "url": "https://s.shopee.com.br/7fbmRG0eg8",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade social com suspensório em azul-marinho e bege",
        "preco": "R$ 86,24",
        "url": "https://s.shopee.com.br/8VAtQyxW1F",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade personalizada em tricô Nossa Senhora Aparecida, 6 peças",
        "preco": "R$ 220,84",
        "url": "https://s.shopee.com.br/9zzhDtMt1Q",
        "dica": "Maternidade"
      },
      {
        "nome": "2 saídas de maternidade em suedine de algodão, 10 peças",
        "preco": "R$ 232,09",
        "url": "https://s.shopee.com.br/7VIMFJnwTI",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade personalizada com tema de time, 7 peças",
        "preco": "R$ 270,67",
        "url": "https://s.shopee.com.br/7Kyw35vQPQ",
        "dica": "Maternidade"
      },
      {
        "nome": "Cueiros ajustáveis de algodão tipo swaddle, opções de 2 a 4 unidades",
        "preco": "R$ 99,61",
        "url": "https://s.shopee.com.br/9Kk0R4bK8C",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade Sintonia Alice em plush rosê com manta",
        "preco": "R$ 107,15",
        "url": "https://s.shopee.com.br/1BOIl4FM5h",
        "dica": "Maternidade"
      },
      {
        "nome": "Saída de maternidade em tricô com vestido, body, mijão, manta, tiara e luva",
        "preco": "R$ 219,90",
        "url": "https://s.shopee.com.br/9AQaIEH6ch",
        "dica": "Maternidade"
      },
      {
        "nome": "Kit de 5 meias RN com pelúcia 3D, antiderrapante e chocalho",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/5AuRSIfsF3",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit minimalista de bodies de manga curta e longa e calças, 12 peças (P ao GG)",
        "preco": "R$ 145,28",
        "url": "https://s.shopee.com.br/1W195eR0gE",
        "dica": "Roupinhas"
      },
      {
        "nome": "Enxoval RN de bodies e calças, 30 peças",
        "preco": "R$ 130,15",
        "url": "https://s.shopee.com.br/3VmDTMVie6",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit minimalista de bodies de manga curta e longa e calças, 12 peças (P ao GG)",
        "preco": "R$ 126,09",
        "url": "https://s.shopee.com.br/40iU4UkdG1",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit enxoval em algodão, 34 peças",
        "preco": "R$ 163,08",
        "url": "https://s.shopee.com.br/7pvCdaUPiW",
        "dica": "Roupinhas"
      },
      {
        "nome": "2 conjuntos de verão em algodão com body e short (P ao G)",
        "preco": "R$ 41,24",
        "url": "https://s.shopee.com.br/7pvCdc3Cz8",
        "dica": "Roupinhas"
      },
      {
        "nome": "2 conjuntos de verão para menina com body e short, 4 peças (P ao GG)",
        "preco": "R$ 61,14",
        "url": "https://s.shopee.com.br/4qHb47f6Vs",
        "dica": "Roupinhas"
      },
      {
        "nome": "Body de manga longa com bolso e calça jeans saruel",
        "preco": "R$ 55,61",
        "url": "https://s.shopee.com.br/9V3Qcj4voI",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto de manga curta personalizado com tema Ursinho Pooh",
        "preco": "R$ 24,57",
        "url": "https://s.shopee.com.br/8fUJdD7dD9",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de bodies de manga curta e shorts de algodão para menina, 6 peças",
        "preco": "R$ 75,16",
        "url": "https://s.shopee.com.br/AAJ7Pznz0D",
        "dica": "Roupinhas"
      },
      {
        "nome": "Enxoval RN de bodies e calças, 30 peças",
        "preco": "R$ 130,15",
        "url": "https://s.shopee.com.br/907A1vCjpX",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto com body polo de manga longa e calça",
        "preco": "R$ 90,19",
        "url": "https://s.shopee.com.br/20xPh9JQsu",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit enxoval essencial neutro, 5 peças",
        "preco": "R$ 76,01",
        "url": "https://s.shopee.com.br/2qWWgmDpxg",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto rosa de verão com body e tapa-fralda de cereja, 3 peças",
        "preco": "R$ 62,82",
        "url": "https://s.shopee.com.br/907A2CN3c4",
        "dica": "Roupinhas"
      },
      {
        "nome": "12 pares de meias antiderrapantes para menina",
        "preco": "R$ 26,50",
        "url": "https://s.shopee.com.br/7VIMFWE1xh",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit enxoval em algodão, 32 peças",
        "preco": "R$ 149,06",
        "url": "https://s.shopee.com.br/30pwtGZ5Xy",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit para menina com bodies de manga curta e longa e mijões, 6 peças",
        "preco": "R$ 67,90",
        "url": "https://s.shopee.com.br/9zzhEE1Y2L",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit enxoval em algodão, 23 peças",
        "preco": "R$ 113,05",
        "url": "https://s.shopee.com.br/4qHb4ku4yC",
        "dica": "Roupinhas"
      },
      {
        "nome": "Body de futebol em suedine de algodão",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/6VPp3qVG7s",
        "dica": "Roupinhas"
      },
      {
        "nome": "Saco de dormir de microfibra, 64 cm",
        "preco": "R$ 41,40",
        "url": "https://s.shopee.com.br/5qA8Gg5me2",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de roupas estampadas de algodão para menina, 6 peças",
        "preco": "R$ 47,90",
        "url": "https://s.shopee.com.br/50b1HJe75h",
        "dica": "Roupinhas"
      },
      {
        "nome": "Enxoval básico unissex com body, calça e luvas, 15 peças",
        "preco": "R$ 72,90",
        "url": "https://s.shopee.com.br/5fqi4aA6S6",
        "dica": "Roupinhas"
      },
      {
        "nome": "3 bodies de manga curta e 3 shorts de algodão para menino (P ao GG)",
        "preco": "R$ 74,90",
        "url": "https://s.shopee.com.br/8pnjqQk2b1",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de bodies e mijões para menina, 10 peças",
        "preco": "R$ 67,98",
        "url": "https://s.shopee.com.br/AKcXdDUecA",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto country com body de manga curta, calça e sapatinho",
        "preco": "R$ 38,70",
        "url": "https://s.shopee.com.br/4fyAspP5bH",
        "dica": "Roupinhas"
      },
      {
        "nome": "5 macacões estampados de verão com zíper",
        "preco": "R$ 79,90",
        "url": "https://s.shopee.com.br/6q2fSrOI5p",
        "dica": "Roupinhas"
      },
      {
        "nome": "Body de mêsversário Poderoso Chefinho em algodão",
        "preco": "R$ 24,90",
        "url": "https://s.shopee.com.br/40iU5glbeh",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de bodies e calças em malha, 15 peças",
        "preco": "R$ 71,89",
        "url": "https://s.shopee.com.br/gS27a6YPS",
        "dica": "Roupinhas"
      },
      {
        "nome": "6 bodies de manga longa e 6 mijões em suedine canelado",
        "preco": "R$ 140,14",
        "url": "https://s.shopee.com.br/114sWDI51O",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de enxoval com bodies e mijões, 36 peças",
        "preco": "R$ 144,75",
        "url": "https://s.shopee.com.br/3LSnIWM3qz",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de bodies, calças, meias, toucas e luvas, 30 peças",
        "preco": "R$ 142,41",
        "url": "https://s.shopee.com.br/2BGpuOzEAI",
        "dica": "Roupinhas"
      },
      {
        "nome": "Body branco de revelação de gravidez com frase e caixa",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/7pvCexw1CL",
        "dica": "Roupinhas"
      },
      {
        "nome": "5 bodies e 5 shorts para menina, 10 peças",
        "preco": "R$ 109,99 a R$ 119,99",
        "url": "https://s.shopee.com.br/7AfVtCoKit",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit de 12 meias RN para enxoval, 0 a 6 meses",
        "preco": "R$ 19,19 a R$ 20,25",
        "url": "https://s.shopee.com.br/114sXyzhX3",
        "dica": "Roupinhas"
      },
      {
        "nome": "Kit para menina com 6 pares de sapatinhos e 6 laços",
        "preco": "R$ 99,69",
        "url": "https://s.shopee.com.br/5VXHuSMCT9",
        "dica": "Roupinhas"
      },
      {
        "nome": "Enxoval cápsula minimalista boho, 18 peças",
        "preco": "R$ 142,41",
        "url": "https://s.shopee.com.br/6VPp6KDBZv",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto de 5 macacões de algodão com gola virada",
        "preco": "R$ 77,90",
        "url": "https://s.shopee.com.br/3g5dj8jUxx",
        "dica": "Roupinhas"
      },
      {
        "nome": "Conjunto de 3 peças em algodão com estampa de dinossauro e manga curta",
        "preco": "R$ 69,90",
        "url": "https://s.shopee.com.br/9V3Qfsw9Yp",
        "dica": "Roupinhas"
      },
      {
        "nome": "Toalha felpuda com capuz e orelhinhas",
        "preco": "R$ 29,00",
        "url": "https://s.shopee.com.br/3g5dfeIQWe",
        "dica": "Banho"
      },
      {
        "nome": "Toalha felpuda com capuz e orelhinhas, 95 × 65 cm",
        "preco": "R$ 37,90",
        "url": "https://s.shopee.com.br/BVlVIyWuD",
        "dica": "Banho"
      },
      {
        "nome": "10 fraldas de pano estampadas Minasrey em algodão, 60 × 60 cm",
        "preco": "R$ 25,65",
        "url": "https://s.shopee.com.br/8KrTEjNGer",
        "dica": "Banho"
      },
      {
        "nome": "5 fraldas de pano bordadas",
        "preco": "R$ 78,90",
        "url": "https://s.shopee.com.br/1qdzV5IL4K",
        "dica": "Banho"
      },
      {
        "nome": "Toalha felpuda com capuz e orelhinhas, 138 × 68 cm",
        "preco": "R$ 39,00",
        "url": "https://s.shopee.com.br/4LLKTkgTMO",
        "dica": "Banho"
      },
      {
        "nome": "Banheira infantil Adoleta Bebê, 20 litros",
        "preco": "R$ 25,99",
        "url": "https://s.shopee.com.br/5AuRV0DCA0",
        "dica": "Banho"
      },
      {
        "nome": "Banheira dobrável com almofada e termômetro",
        "preco": "R$ 188,10",
        "url": "https://s.shopee.com.br/9fMqrIdepK",
        "dica": "Banho"
      },
      {
        "nome": "Kit Plasútil para quarto e banho com banheira, bacia, cesto e porta-fralda",
        "preco": "R$ 263,15",
        "url": "https://s.shopee.com.br/7AfVtdzQPP",
        "dica": "Banho"
      },
      {
        "nome": "Kit de banho Plasútil Lúdica com banheira decorada e acessórios de urso",
        "preco": "R$ 146,01 a R$ 308,65",
        "url": "https://s.shopee.com.br/7VIMII1GZC",
        "dica": "Banho"
      },
      {
        "nome": "Toalha de banho infantil vestível",
        "preco": "R$ 29,00 a R$ 36,41",
        "url": "https://s.shopee.com.br/8AY36Js4d4",
        "dica": "Banho"
      },
      {
        "nome": "Toalha felpuda com capuz e orelhinhas, 95 × 65 cm",
        "preco": "R$ 29,00 a R$ 37,90",
        "url": "https://s.shopee.com.br/20xPmrPXpP",
        "dica": "Banho"
      },
      {
        "nome": "Kit Pom Pom para chá de bebê com fralda, toalhas umedecidas e sabonete de 70 g",
        "preco": "R$ 49,80",
        "url": "https://s.shopee.com.br/8pnjp3ihHO",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de higiene com escova, pente, tesoura e cortador, 5 peças",
        "preco": "R$ 16,99",
        "url": "https://s.shopee.com.br/3VmDTT6Y5B",
        "dica": "Higiene"
      },
      {
        "nome": "Lenços umedecidos Fiesta, 4 baldes e 4 refis (3.200 lenços)",
        "preco": "R$ 73,99",
        "url": "https://s.shopee.com.br/8VAtRRPjYt",
        "dica": "Higiene"
      },
      {
        "nome": "Água de colônia Mamãe e Bebê, 100 ml",
        "preco": "R$ 81,25",
        "url": "https://s.shopee.com.br/5VXHsYCbKq",
        "dica": "Higiene"
      },
      {
        "nome": "Kit Bebê Orgânico de higiene com toalhinhas de boca",
        "preco": "R$ 85,41",
        "url": "https://s.shopee.com.br/9pgH2WrMyB",
        "dica": "Higiene"
      },
      {
        "nome": "Kit Pampers com shampoo, condicionador e sabonete (200 ml)",
        "preco": "R$ 65,54",
        "url": "https://s.shopee.com.br/9pgH2Xzcwz",
        "dica": "Higiene"
      },
      {
        "nome": "Kit completo Mamãe e Bebê",
        "preco": "R$ 274,55",
        "url": "https://s.shopee.com.br/907A35ReQ0",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de higiene e cuidados do recém-nascido, 20 itens",
        "preco": "R$ 161,46",
        "url": "https://s.shopee.com.br/40iU5wALST",
        "dica": "Higiene"
      },
      {
        "nome": "Kit Dorah Baby com 300 toalhas umedecidas, sabonete, talco e pomada",
        "preco": "R$ 78,90",
        "url": "https://s.shopee.com.br/5VXHsj3pLc",
        "dica": "Higiene"
      },
      {
        "nome": "Cesta presente Granado para maternidade e chá de bebê",
        "preco": "R$ 170,91",
        "url": "https://s.shopee.com.br/8pnjqvFRF0",
        "dica": "Higiene"
      },
      {
        "nome": "Kit Mamãe e Bebê Relaxante com hidratante de 200 ml e colônia de 100 ml",
        "preco": "R$ 133,17",
        "url": "https://s.shopee.com.br/9AQaFZ4Yu5",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de higiene João e Maria 6 em 1 da Cimed",
        "preco": "R$ 113,91",
        "url": "https://s.shopee.com.br/gS27z5K6u",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de chá de bebê com fraldas Pampers, pomada e shampoo Granado Baby",
        "preco": "R$ 118,99 a R$ 124,99",
        "url": "https://s.shopee.com.br/4Vekk9DtQv",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de higiene com bolsa, termômetro, aspirador nasal e cortador de unhas, 13 peças",
        "preco": "R$ 40,05",
        "url": "https://s.shopee.com.br/9pgH7KGWDw",
        "dica": "Higiene"
      },
      {
        "nome": "Kit de alimentação em silicone com talheres, babador e canudo, 8 peças",
        "preco": "R$ 25,80",
        "url": "https://s.shopee.com.br/114sVKV9g1",
        "dica": "Alimentação"
      },
      {
        "nome": "Babador bandana de silicone ajustável com coletor de migalhas",
        "preco": "R$ 13,99 a R$ 39,99",
        "url": "https://s.shopee.com.br/3VmDWCQcV3",
        "dica": "Alimentação"
      },
      {
        "nome": "Kit de prato com talher de silicone, 4 peças",
        "preco": "R$ 29,99",
        "url": "https://s.shopee.com.br/9pgH3vZpDS",
        "dica": "Alimentação"
      },
      {
        "nome": "Funil dispensador de leite em pó com tampa",
        "preco": "R$ 99,05",
        "url": "https://s.shopee.com.br/4LLKWonJkQ",
        "dica": "Alimentação"
      },
      {
        "nome": "Kit de 3 mamadeiras Easy Flow Buba",
        "preco": "R$ 99,90",
        "url": "https://s.shopee.com.br/2LaGAF2ezh",
        "dica": "Alimentação"
      },
      {
        "nome": "Mamadeira Philips Avent Clássica Anti-Colic rosa, 330 ml (3m+)",
        "preco": "R$ 59,98",
        "url": "https://s.shopee.com.br/6q2fWZ1mL6",
        "dica": "Alimentação"
      },
      {
        "nome": "3 mamadeiras Philips Avent Clássica Anticólica, 125, 260 e 330 ml",
        "preco": "R$ 134,90",
        "url": "https://s.shopee.com.br/9fMqtncdpB",
        "dica": "Alimentação"
      },
      {
        "nome": "Mamadeira Philips Avent Pétala 3.0 Coala, 260 ml (3 a 6 meses)",
        "preco": "R$ 72,90",
        "url": "https://s.shopee.com.br/2VtgMhB6ki",
        "dica": "Alimentação"
      },
      {
        "nome": "2 mamadeiras MAM Start Anticólica, 130 e 260 ml",
        "preco": "R$ 117,98",
        "url": "https://s.shopee.com.br/3VmDYpQuSs",
        "dica": "Alimentação"
      },
      {
        "nome": "Mamadeira MAM Easy Active com bico SkinSoft, 270 ml (2m+)",
        "preco": "R$ 59,99",
        "url": "https://s.shopee.com.br/9fMquBtgo4",
        "dica": "Alimentação"
      },
      {
        "nome": "Kit MAM Easy Start Gift Set com 4 mamadeiras",
        "preco": "R$ 249,00",
        "url": "https://s.shopee.com.br/5AuRXx1LmA",
        "dica": "Alimentação"
      },
      {
        "nome": "Pote dosador de leite em pó com colher",
        "preco": "R$ 26,90 a R$ 46,90",
        "url": "https://s.shopee.com.br/8pnjv3e23o",
        "dica": "Alimentação"
      },
      {
        "nome": "Esterilizador de mamadeiras para micro-ondas Buba",
        "preco": "R$ 137,50",
        "url": "https://s.shopee.com.br/2BGpzGiUAl",
        "dica": "Alimentação"
      },
      {
        "nome": "Aquecedor de leite e esterilizador 2 em 1 para 4 mamadeiras",
        "preco": "R$ 149,98",
        "url": "https://s.shopee.com.br/2VtgNvtcFZ",
        "dica": "Alimentação"
      },
      {
        "nome": "Kit com mamadeira MAM de 130 ml, chupeta MAM de 0 a 6 meses e prendedor Buba",
        "preco": "R$ 118,91 a R$ 138,91",
        "url": "https://s.shopee.com.br/2VtgNyasH9",
        "dica": "Alimentação"
      },
      {
        "nome": "2 chupetas Philips Avent Ultra Air Estrela e Dreams, azul e roxa (6 a 18 meses)",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/6AmyjTwHVE",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas Philips Avent Ultra Air Noturna, azul e verde (6 a 18 meses)",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/9fMqtzpsFq",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta Philips Avent Ultra Air Cavalo Marinho rosa (6 a 18 meses)",
        "preco": "R$ 54,99",
        "url": "https://s.shopee.com.br/907A6oDSue",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta Philips Avent Ultra Air Dupla Decorada (6 a 18 meses)",
        "preco": "R$ 76,90",
        "url": "https://s.shopee.com.br/6L6OvxI0Q4",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas Philips Avent Ultra Air lisas, azul e rosa (6 a 18 meses)",
        "preco": "R$ 79,90",
        "url": "https://s.shopee.com.br/5AuRXq8ZtH",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "3 chupetas MAM Original Day & Night com botão que brilha no escuro (6m+)",
        "preco": "R$ 79,90",
        "url": "https://s.shopee.com.br/BVlanb6in",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas MAM Night de silicone rosa que brilham no escuro (6m+)",
        "preco": "R$ 63,71",
        "url": "https://s.shopee.com.br/2qWWljHHMz",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas MAM Supreme de silicone rosa (6m+)",
        "preco": "R$ 49,90",
        "url": "https://s.shopee.com.br/2gD6ZSPuAr",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta MAM Perfect Night rosa que brilha no escuro (6m+)",
        "preco": "R$ 79,81",
        "url": "https://s.shopee.com.br/2LaGAsi29J",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta MAM Original com prendedor Clip CH24322 (6m+)",
        "preco": "R$ 119,90",
        "url": "https://s.shopee.com.br/BVlavyH1M",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta MAM Original Night rosa tamanho 2 (6m+)",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/4fyAxFBCYY",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Mordedor de água Tigor T. Tigre Happy Pilot",
        "preco": "R$ 34,90",
        "url": "https://s.shopee.com.br/4fyAxGaiN3",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas MAM Night de silicone rosa que brilham no escuro (6m+)",
        "preco": "R$ 63,71",
        "url": "https://s.shopee.com.br/2VtgNJVIcn",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "2 chupetas MAM Night de silicone azul que brilham no escuro (6m+)",
        "preco": "R$ 63,71",
        "url": "https://s.shopee.com.br/9V3QiDh65M",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Prendedor de chupeta e mordedor Bolofofos Pow, Angu Bebê",
        "preco": "R$ 69,90",
        "url": "https://s.shopee.com.br/1qdzaA5UL2",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Chupeta MAM Original Night com estojo para esterilização (6m+)",
        "preco": "R$ 45,89",
        "url": "https://s.shopee.com.br/8fUJimDOLU",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Alimentador de silicone porta-fruta, azul ou rosa",
        "preco": "R$ 12,90 a R$ 34,90",
        "url": "https://s.shopee.com.br/7VIMKf3pFb",
        "dica": "Chupetas e mordedores"
      },
      {
        "nome": "Kit de 12 peças com toalha de banho, ninho, almofada, trocador e mosquiteiro",
        "preco": "R$ 170,05",
        "url": "https://s.shopee.com.br/2VtgHXdB5j",
        "dica": "Quarto"
      },
      {
        "nome": "Travesseiro branco lavável Baby Dream, 30 × 40 cm",
        "preco": "R$ 34,90",
        "url": "https://s.shopee.com.br/4B1uGfvcH2",
        "dica": "Quarto"
      },
      {
        "nome": "Ninho redutor com zíper e travesseiro anatômico",
        "preco": "R$ 48,99",
        "url": "https://s.shopee.com.br/1gKZI93zwN",
        "dica": "Quarto"
      },
      {
        "nome": "Kit com manta pipoquinha de 1 m, naninha com porta-chupeta e travesseiro",
        "preco": "R$ 55,59",
        "url": "https://s.shopee.com.br/5AuRSauX3H",
        "dica": "Quarto"
      },
      {
        "nome": "Kit de berço Safari com almofada de amamentação, 10 peças",
        "preco": "R$ 189,50",
        "url": "https://s.shopee.com.br/gS26gBZlB",
        "dica": "Quarto"
      },
      {
        "nome": "Kit de berço americano rosê personalizado com nome, 9 peças",
        "preco": "R$ 298,79",
        "url": "https://s.shopee.com.br/2qWWgqgx0v",
        "dica": "Quarto"
      },
      {
        "nome": "Berço portátil Solara Baby com mosquiteiro e altura ajustável",
        "preco": "R$ 475,00",
        "url": "https://s.shopee.com.br/6q2fTKqF8z",
        "dica": "Quarto"
      },
      {
        "nome": "Berço portátil Co-Bed com 7 alturas, balanço e mosquiteiro",
        "preco": "R$ 463,13",
        "url": "https://s.shopee.com.br/qlSKZt1Bw",
        "dica": "Quarto"
      },
      {
        "nome": "Berço moisés com 6 níveis, balanço, mosquiteiro e cesto",
        "preco": "R$ 471,01",
        "url": "https://s.shopee.com.br/5VXHtD9J6b",
        "dica": "Quarto"
      },
      {
        "nome": "Cercadinho desmontável com tela, 2 × 1,5 m",
        "preco": "R$ 650,97",
        "url": "https://s.shopee.com.br/40iU6TaTTs",
        "dica": "Quarto"
      },
      {
        "nome": "Babá eletrônica VB603 com monitor, visão noturna, áudio e sensor de temperatura",
        "preco": "R$ 275,31",
        "url": "https://s.shopee.com.br/1CLL8pIYN",
        "dica": "Quarto"
      },
      {
        "nome": "Rede mosquiteira infantil portátil e dobrável",
        "preco": "R$ 39,90",
        "url": "https://s.shopee.com.br/5qA8HufDTt",
        "dica": "Quarto"
      },
      {
        "nome": "Jogo de quarto infantil Trevalla Multimóveis, 3 peças",
        "preco": "R$ 699,20",
        "url": "https://s.shopee.com.br/114sX3aKS7",
        "dica": "Quarto"
      },
      {
        "nome": "Jogo de quarto Trevalla Pom Pom com colchão",
        "preco": "R$ 828,00",
        "url": "https://s.shopee.com.br/1W1981ooOr",
        "dica": "Quarto"
      },
      {
        "nome": "Cercadinho de 180 × 150 cm com tapete, bolsa e argola",
        "preco": "R$ 460,00",
        "url": "https://s.shopee.com.br/2BGpvIlTV7",
        "dica": "Quarto"
      },
      {
        "nome": "Berço portátil com trocador, mosquiteiro, som, luz, vibração e bolsa",
        "preco": "R$ 707,39",
        "url": "https://s.shopee.com.br/114sXP9qKB",
        "dica": "Quarto"
      },
      {
        "nome": "Baú organizador infantil com gaveta e rodízios",
        "preco": "R$ 280,49",
        "url": "https://s.shopee.com.br/8VAtUE8ZvL",
        "dica": "Quarto"
      },
      {
        "nome": "Cama infantil de espuma e suede com proteção lateral, estilo montessoriano",
        "preco": "R$ 379,62",
        "url": "https://s.shopee.com.br/LpBlFGrVl",
        "dica": "Quarto"
      },
      {
        "nome": "Miniberço moisés em MDF com rodízios, colchão e suporte para mosquiteiro",
        "preco": "R$ 261,25",
        "url": "https://s.shopee.com.br/5fqi73wDui",
        "dica": "Quarto"
      },
      {
        "nome": "Guarda-roupa infantil portátil de 80 cm com fecho magnético e rodas com freio",
        "preco": "R$ 694,05",
        "url": "https://s.shopee.com.br/AUvxs5eejN",
        "dica": "Quarto"
      },
      {
        "nome": "Jogo de bolsas de maternidade impermeáveis, 3 peças",
        "preco": "R$ 148,96",
        "url": "https://s.shopee.com.br/5qA8GJAk8d",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho reversível 2 em 1 com moisés, capota ajustável e amortecedor",
        "preco": "R$ 762,68",
        "url": "https://s.shopee.com.br/8pnjr5TLD8",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho de passeio reversível e dobrável com moisés, até 15 kg",
        "preco": "R$ 417,05",
        "url": "https://s.shopee.com.br/7VIMGeu9JR",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho dobrável 2 em 1 com moisés reversível, P28/P29",
        "preco": "R$ 517,33",
        "url": "https://s.shopee.com.br/9Kk0S3v1Yd",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho Galzerano Ivy Black com moisés, bebê conforto e base",
        "preco": "R$ 1.661,48",
        "url": "https://s.shopee.com.br/5LDrgjnVxl",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho reclinável lilás com alça reversível, mosquiteiro e bolsa",
        "preco": "R$ 464,36",
        "url": "https://s.shopee.com.br/40iU6JrMyW",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho compacto tipo guarda-chuva para passeio e viagem",
        "preco": "R$ 243,68",
        "url": "https://s.shopee.com.br/30pwuVYiLb",
        "dica": "Passeio"
      },
      {
        "nome": "Canguru frontal 3 em 1 para carregar o bebê",
        "preco": "R$ 91,12",
        "url": "https://s.shopee.com.br/9zzhFfValP",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho 3 em 1 com amortecedor, moisés, bebê conforto e base veicular",
        "preco": "R$ 597,08",
        "url": "https://s.shopee.com.br/1gKZLcZwSz",
        "dica": "Passeio"
      },
      {
        "nome": "Kit de bolsas de maternidade personalizado com mala e mochila, 4 peças",
        "preco": "R$ 267,90",
        "url": "https://s.shopee.com.br/5qA8JP3ASh",
        "dica": "Passeio"
      },
      {
        "nome": "Kit de bolsas de maternidade personalizadas, 4 peças",
        "preco": "R$ 267,90",
        "url": "https://s.shopee.com.br/6L6OuSkqHj",
        "dica": "Passeio"
      },
      {
        "nome": "Bebê conforto Cosco Kids Wizz preto com base, 0 a 13 kg",
        "preco": "R$ 505,08",
        "url": "https://s.shopee.com.br/7pvChNSIDb",
        "dica": "Passeio"
      },
      {
        "nome": "Bebê conforto Tutti Baby Uno com redutor dupla face, 0 a 13 kg",
        "preco": "R$ 308,66",
        "url": "https://s.shopee.com.br/9Kk0U9di0y",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho 3 em 1 com moisés, bebê conforto, encosto de 3 posições e bandeja",
        "preco": "R$ 873,08",
        "url": "https://s.shopee.com.br/9Kk0UB3MLx",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho Cosco Kids Travel System Toffy Trio cinza com bebê conforto e base",
        "preco": "R$ 1.399,00",
        "url": "https://s.shopee.com.br/9AQaI0IMQn",
        "dica": "Passeio"
      },
      {
        "nome": "Bebê conforto Mundo Bita Styll Baby, 0 a 13 kg",
        "preco": "R$ 269,00",
        "url": "https://s.shopee.com.br/5fqi7brMDT",
        "dica": "Passeio"
      },
      {
        "nome": "Bebê conforto Grid Toffee Galzerano",
        "preco": "R$ 379,99",
        "url": "https://s.shopee.com.br/907A5l4f4y",
        "dica": "Passeio"
      },
      {
        "nome": "Espelho retrovisor interno para acompanhar a cadeirinha",
        "preco": "R$ 54,90",
        "url": "https://s.shopee.com.br/2LaG9XBZ92",
        "dica": "Passeio"
      },
      {
        "nome": "Jogo para bebê conforto com capa, redutor, capota e apoio de cinto",
        "preco": "R$ 63,91 a R$ 75,90",
        "url": "https://s.shopee.com.br/20xPl1InWT",
        "dica": "Passeio"
      },
      {
        "nome": "Carrinho 3 em 1 com moisés, bebê conforto e base veicular",
        "preco": "R$ 1.008,00",
        "url": "https://s.shopee.com.br/8AY36QKRsE",
        "dica": "Passeio"
      },
      {
        "nome": "Kit para bebê conforto com capa, capota, protetores de cinto, almofada e móbile",
        "preco": "R$ 61,90",
        "url": "https://s.shopee.com.br/3LSnLZOqE6",
        "dica": "Passeio"
      },
      {
        "nome": "Baby sling de malha em algodão",
        "preco": "R$ 54,95",
        "url": "https://s.shopee.com.br/LpBm8lVhJ",
        "dica": "Passeio"
      },
      {
        "nome": "Mochila de maternidade impermeável com porta-garrafas",
        "preco": "R$ 139,00 a R$ 148,00",
        "url": "https://s.shopee.com.br/4LLKZ1bUZC",
        "dica": "Passeio"
      },
      {
        "nome": "Mochila de maternidade com trocador, porta-mamadeira e função de berço portátil",
        "preco": "R$ 118,00",
        "url": "https://s.shopee.com.br/40iUATokzk",
        "dica": "Passeio"
      },
      {
        "nome": "Naninha de pano Buba",
        "preco": "R$ 64,96",
        "url": "https://s.shopee.com.br/70M5eYCkHu",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Cadeira de descanso com balanço, música, mosquiteiro e controle remoto",
        "preco": "R$ 379,05",
        "url": "https://s.shopee.com.br/4VekhIEzoY",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Almofada com movimento de palminhas e canções infantis",
        "preco": "R$ 127,30",
        "url": "https://s.shopee.com.br/qlSKbabxq",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Cadeira de descanso KaBaby com balanço musical, vibração e móbile",
        "preco": "R$ 226,01",
        "url": "https://s.shopee.com.br/1W198Dt6kn",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Tapete de atividades com piano de pedais e arco destacável",
        "preco": "R$ 79,98",
        "url": "https://s.shopee.com.br/9V3QfQPKTb",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Móbile musical Pimpi com projeção de estrelas, giro e controle remoto",
        "preco": "R$ 174,90",
        "url": "https://s.shopee.com.br/1LhiwS6oJd",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Tapete sensorial de água inflável",
        "preco": "R$ 22,90 a R$ 28,90",
        "url": "https://s.shopee.com.br/60TYV8d4ed",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Sofazinho infantil multiuso tipo almofada",
        "preco": "R$ 132,05",
        "url": "https://s.shopee.com.br/8VAtU48M6y",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Móbile musical giratório de ovelhinha bege",
        "preco": "R$ 109,16",
        "url": "https://s.shopee.com.br/8fUJgVZ9Nb",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Cadeira de balanço 3 em 1 com brinquedos musicais e opção de cadeirinha de refeição",
        "preco": "R$ 359,10",
        "url": "https://s.shopee.com.br/4qHb7d1N65",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Elefante de pelúcia musical interativo Peek-a-boo",
        "preco": "R$ 79,71",
        "url": "https://s.shopee.com.br/2VtgLUSgb9",
        "dica": "Brincadeiras e descanso"
      },
      {
        "nome": "Tapete tatame emborrachado de atividades dupla face",
        "preco": "R$ 89,90 a R$ 129,90",
        "url": "https://s.shopee.com.br/9fMqt29EL5",
        "dica": "Brincadeiras e descanso"
      }
    ]
  },
  {
    "id": "pin-achadinhos-pets-cuidados-caes-gatos-2026",
    "slug": "achadinhos-pets-caes-gatos-higiene-brinquedos-shopee-2026",
    "locale": "pt",
    "titulo": "62 Achadinhos Pet na Shopee: Higiene, Camas, Brinquedos e Passeios",
    "descricao": "Seleção de 62 itens para cães e gatos com nomes, preços informados e links individuais da Shopee: tapetes higiênicos, camas, fontes de água, brinquedos, coleiras, transporte, banho e cuidados. Compare medidas, quantidade, materiais e avaliações antes de comprar. Valores podem variar.",
    "imagem": "/assets/images/capa-especial-pets.png",
    "destaque": true,
    "categoriaId": "pets",
    "publicadoEm": "2026-11-27",
    "tags": [
      "achadinhos pet Shopee",
      "produtos para cachorro",
      "produtos para gatos",
      "tapete higiênico cachorro",
      "cama pet",
      "brinquedos para cachorro",
      "brinquedos para gato",
      "bebedouro automático pet",
      "fonte de água gatos",
      "coleira personalizada",
      "transporte de animais",
      "bolsa pet",
      "banho e tosa",
      "areia biodegradável gatos",
      "comedouro pet",
      "higiene pet",
      "acessórios para pets",
      "cuidados com cães e gatos",
      "presentes para pets",
      "loja pet online"
    ],
    "dicaUso": "Para escolher melhor: compare preço por unidade nos tapetes e fraldas, medidas das camas e transportadoras, capacidade dos bebedouros e facilidade de higienização. Brinquedos devem ser adequados ao porte e supervisionados. Produtos antiparasitários, suplementos, itens odontológicos e petiscos exigem atenção à composição e orientação veterinária. Preços são os informados nos anúncios e podem mudar. Links de afiliado.",
    "links": [
      {
        "nome": "Tapete higiênico Doguitto Pads 80x60cm 30 unidades",
        "preco": "R$ 45,51",
        "url": "https://s.shopee.com.br/AUvtVK6Yjw",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Tapete higiênico 60x60cm 50 unidades",
        "preco": "R$ 69,89",
        "url": "https://s.shopee.com.br/2LaBmPZE2M",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Tapete higiênico Espaço de Bicho 50 unidades",
        "preco": "R$ 61,90",
        "url": "https://s.shopee.com.br/1CH09KowA",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Bolsa transportadora com janela para cães e gatos pequenos",
        "preco": "R$ 49,39",
        "url": "https://s.shopee.com.br/114oC3FsZH",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Brinquedo interativo de pelúcia pato com som",
        "preco": "R$ 27,54 - R$ 44,00",
        "url": "https://s.shopee.com.br/9AQVv5SNlw",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit 6 ou 10 brinquedos mordedores para filhotes",
        "preco": "R$ 26,89 - R$ 43,99",
        "url": "https://s.shopee.com.br/4qHWlAhWvV",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Postinho educador de xixi formato hidrante",
        "preco": "R$ 24,53 - R$ 62,40",
        "url": "https://s.shopee.com.br/20xLO5Xcgu",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Tapete gelado refrescante Great Pets",
        "preco": "R$ 95,00",
        "url": "https://s.shopee.com.br/30psa1aByg",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Tapete higiênico Doguitto Pads 80x60cm 60 unidades",
        "preco": "R$ 123,50",
        "url": "https://s.shopee.com.br/W8XbSE6Ub",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Cama pet luxo suede tamanhos M e G",
        "preco": "R$ 58,66 - R$ 65,19",
        "url": "https://s.shopee.com.br/2LaBn4rnCi",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit 6 mordedores com macaco e brinquedos com apito",
        "preco": "R$ 36,99",
        "url": "https://s.shopee.com.br/6AmuMAbzIu",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Bebedouro automático de água corrente 2L",
        "preco": "R$ 55,99",
        "url": "https://s.shopee.com.br/W8Xbmnss1",
        "dica": "Confira capacidade, material e facilidade de limpeza."
      },
      {
        "nome": "Kit 2 areias higiênicas biodegradáveis tofu Presti Pet 5kg",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/1qdvCGQXUl",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Kit 100 tapetes higiênicos Espaço de Bicho 50x60cm",
        "preco": "R$ 107,99",
        "url": "https://s.shopee.com.br/9AQVvn64VB",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Brinquedo pato dispensador de ração e petiscos",
        "preco": "R$ 31,99",
        "url": "https://s.shopee.com.br/gRxoCxcan",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Assento pet acolchoado para carro até 10kg",
        "preco": "R$ 207,00",
        "url": "https://s.shopee.com.br/AUvtWKTuc0",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Boné para cachorro e gato vários modelos",
        "preco": "R$ 26,90 - R$ 39,90",
        "url": "https://s.shopee.com.br/9fMmWqivxI",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Coleira com plaquinha personalizada e QR Code",
        "preco": "R$ 37,20",
        "url": "https://s.shopee.com.br/9zzcvVXeZY",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Tigela elevada de aço inox 400ml para pets",
        "preco": "R$ 28,49",
        "url": "https://s.shopee.com.br/2qWSOMgWvl",
        "dica": "Confira capacidade, material e facilidade de limpeza."
      },
      {
        "nome": "Brinquedo macaco de pelúcia com apito",
        "preco": "R$ 23,74",
        "url": "https://s.shopee.com.br/8fUFL76Nvu",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit escova dupla e creme dental Pet Clean",
        "preco": "R$ 26,99",
        "url": "https://s.shopee.com.br/1qdvCZs3tI",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit máquina de tosa com tesoura pente e lixa",
        "preco": "R$ 39,00",
        "url": "https://s.shopee.com.br/9fMmWzfR4S",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Comedouro e bebedouro automático 2 em 1 2200ml + 800ml",
        "preco": "R$ 59,99",
        "url": "https://s.shopee.com.br/2gD2CB0P91",
        "dica": "Confira capacidade, material e facilidade de limpeza."
      },
      {
        "nome": "Protetor acústico de orelhas para cães",
        "preco": "R$ 37,99 - R$ 41,99",
        "url": "https://s.shopee.com.br/8pnfXX6uTG",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Arnês refletivo ajustável respirável para pets",
        "preco": "R$ 22,50 - R$ 26,50",
        "url": "https://s.shopee.com.br/5fqdlkw69D",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Vestido pet ajustável com guia de passeio",
        "preco": "R$ 21,99 - R$ 40,99",
        "url": "https://s.shopee.com.br/5VXDZTIKLq",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Bolsa cápsula espacial de transporte pet",
        "preco": "R$ 103,54",
        "url": "https://s.shopee.com.br/8AXykQFttw",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Bolsa de transporte pet Skapetshop",
        "preco": "R$ 49,90 - R$ 64,90",
        "url": "https://s.shopee.com.br/9AQVwLenrp",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Kit escova dupla e creme dental Pet Clean (outro anúncio)",
        "preco": "R$ 26,99",
        "url": "https://s.shopee.com.br/60TUAdAVFe",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit shampoo branqueador e condicionador Peluche Blueberry 2x500ml",
        "preco": "R$ 69,90",
        "url": "https://s.shopee.com.br/9zzcw4x73h",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Fonte de água em aço inox com sensor inteligente",
        "preco": "R$ 279,99",
        "url": "https://s.shopee.com.br/2LaBo6nwGi",
        "dica": "Confira capacidade, material e facilidade de limpeza."
      },
      {
        "nome": "Cama pet removível e lavável peluda",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/8AXykshhpv",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Bebedouro para Shih Tzu sem molhar pelos com comedouro",
        "preco": "R$ 54,90",
        "url": "https://s.shopee.com.br/2gD2CoB7J2",
        "dica": "Confira capacidade, material e facilidade de limpeza."
      },
      {
        "nome": "Kit completo pet com transporte comedouro peitoral e sanitário",
        "preco": "R$ 119,99",
        "url": "https://s.shopee.com.br/114oDmGaMU",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Escova tira pelos pet com spray 3 em 1 USB-C",
        "preco": "R$ 29,99 - R$ 32,99",
        "url": "https://s.shopee.com.br/80EYYgfzi8",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit transporte para cachorro pequeno porte 7 itens",
        "preco": "R$ 119,99",
        "url": "https://s.shopee.com.br/6q2bAaEQSN",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Bandana pet com nome bordado",
        "preco": "R$ 31,90",
        "url": "https://s.shopee.com.br/80EYYnLQlo",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Seringa aplicadora de comprimidos para pets",
        "preco": "R$ 11,18 - R$ 27,90",
        "url": "https://s.shopee.com.br/6q2bAgpSiL",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      },
      {
        "nome": "Kit coleira luxo com pérolas e laços",
        "preco": "R$ 35,55 - R$ 39,11",
        "url": "https://s.shopee.com.br/2LaBoSEipw",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Osso nó natural premium Best Bone 1kg",
        "preco": "R$ 92,89 - R$ 95,90",
        "url": "https://s.shopee.com.br/4qHWn736ld",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      },
      {
        "nome": "Fralda higiênica Newpet para cães machos 12 unidades",
        "preco": "R$ 32,90 - R$ 42,90",
        "url": "https://s.shopee.com.br/4B1pzus7Wq",
        "dica": "Compare dimensões, quantidade, absorção e custo por unidade."
      },
      {
        "nome": "Máquina profissional de tosa para cães",
        "preco": "R$ 99,99 - R$ 193,99",
        "url": "https://s.shopee.com.br/7VIHy4VgZx",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit shampoo condicionador e colônia Genial Pet Cereja e Avelã",
        "preco": "R$ 153,36",
        "url": "https://s.shopee.com.br/9pgCkOm37A",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Produto anti-tártaro Lavizoo 100g para cães e gatos",
        "preco": "R$ 45,35",
        "url": "https://s.shopee.com.br/9Kjw9eJWXJ",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      },
      {
        "nome": "Kit banho Pet Clean Melancia para cães",
        "preco": "R$ 42,99",
        "url": "https://s.shopee.com.br/114oEN62UT",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Mesa de tosa dobrável para cães e gatos",
        "preco": "R$ 175,00",
        "url": "https://s.shopee.com.br/4LLGCXW8hd",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit 5 mantas soft fleece para cães e gatos",
        "preco": "R$ 55,98",
        "url": "https://s.shopee.com.br/1BOEQkYejH",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Coleira antiparasitária anunciada como natural 62cm",
        "preco": "R$ 35,72",
        "url": "https://s.shopee.com.br/gRxprZGoM",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      },
      {
        "nome": "Kit filhotes Genial Pet shampoo condicionador e colônia",
        "preco": "R$ 41,50",
        "url": "https://s.shopee.com.br/4qHWnY5Oto",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Kit cama pet com cesto tapete e travesseiro",
        "preco": "R$ 121,26 - R$ 155,10",
        "url": "https://s.shopee.com.br/Lp7RJLivd",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Cama redonda pétala dupla face até 84cm",
        "preco": "R$ 189,90",
        "url": "https://s.shopee.com.br/1BOEQsdk5s",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Mochila pet panorâmica ventilada LEGNA",
        "preco": "R$ 79,98 - R$ 119,99",
        "url": "https://s.shopee.com.br/AUvtY4898r",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Cadeirinha pet veicular com cinto até 10kg",
        "preco": "R$ 64,88 - R$ 76,89",
        "url": "https://s.shopee.com.br/AKcTLnLEzL",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Rampa pet antiderrapante regulável 4 níveis",
        "preco": "R$ 131,00",
        "url": "https://s.shopee.com.br/3LSj11AGh5",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Coleira com tag de aço inox gravada a laser",
        "preco": "R$ 27,93 - R$ 38,43",
        "url": "https://s.shopee.com.br/BVhFEhaB3",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Suplemento Petskin anunciado para dermatite e leishmaniose",
        "preco": "R$ 154,70",
        "url": "https://s.shopee.com.br/AAJ39fqhNc",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      },
      {
        "nome": "Caminha pet grande quadrada com cabeceira",
        "preco": "R$ 54,89 - R$ 69,89",
        "url": "https://s.shopee.com.br/3LSj1AxQej",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Brinquedo polvo de pelúcia com som",
        "preco": "R$ 24,69",
        "url": "https://s.shopee.com.br/1BOERE4wDQ",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Capa impermeável para banco de carro transporte pet",
        "preco": "R$ 97,90 - R$ 177,90",
        "url": "https://s.shopee.com.br/4qHWo17IVV",
        "dica": "Confira dimensões, ventilação, limite de peso e sistema de fixação; acessórios não substituem dispositivos de retenção adequados."
      },
      {
        "nome": "Cama pet rebaixada personalizada coroa rosa",
        "preco": "R$ 75,20 - R$ 93,06",
        "url": "https://s.shopee.com.br/1gKV2F9GzA",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Cabana cama tenda toca pet para cães e gatos",
        "preco": "R$ 38,94 - R$ 43,00",
        "url": "https://s.shopee.com.br/9fMmYzUSjZ",
        "dica": "Confira tamanho, material, modo de uso e avaliações do anúncio."
      },
      {
        "nome": "Osso natural 3–4 LBF Dog's para cães pequenos",
        "preco": "R$ 50,39",
        "url": "https://s.shopee.com.br/4VegPiMozU",
        "dica": "Consulte um veterinário antes do uso; confira indicação, composição, idade e porte do animal."
      }
    ]
  },
  {
    "id": "pin-moda-feminina-primavera-verao-2026",
    "slug": "primavera-verao-2026-looks-femininos-shopee",
    "locale": "pt",
    "titulo": "46 Looks Femininos Primavera-Verão 2026: Vestidos, Conjuntos e Moda Shopee",
    "descricao": "Inspirações de moda feminina para a primavera e o verão: 46 opções de vestidos curtos e midi, conjuntos de cropped e short-saia, alfaiataria, tricot, crochê, macaquinhos, sandália e acessórios. Confira nomes, preços informados e links da Shopee. Os valores e descontos podem mudar; verifique medidas, frete e disponibilidade antes de comprar.",
    "imagem": "/assets/images/primavera-verao-2026-capa.png",
    "destaque": true,
    "categoriaId": "moda",
    "publicadoEm": "2026-11-25",
    "tags": [
      "moda primavera verão 2026",
      "looks primavera verão",
      "moda feminina Shopee",
      "vestidos de verão",
      "vestido curto feminino",
      "conjunto feminino verão",
      "cropped e short saia",
      "vestido tricot modal",
      "look boho chic",
      "moda praia",
      "vestido para festa",
      "alfaiataria feminina",
      "vestidos com renda",
      "crochê feminino",
      "macaquinho feminino",
      "achadinhos Shopee",
      "tendências moda feminina",
      "roupas femininas baratas",
      "looks para calor",
      "inspiração Pinterest moda"
    ],
    "dicaUso": "Primavera-verão pede peças adequadas ao clima e à ocasião: conjuntos leves e vestidos para passeios, tricot e crochê para looks de praia e alfaiataria ou cetim para eventos. Compare composição do tecido, transparência, forro, comprimento e tabela de medidas. Os preços foram informados na seleção e podem variar por tamanho, cor, frete e data. Os links são de afiliados.",
    "links": [
      {
        "nome": "Conjunto cropped manga curta + short-saia plissado",
        "preco": "R$ 47,13",
        "url": "https://s.shopee.com.br/6AmsBRFZwZ",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto top costas abertas com amarração + shorts 6030",
        "preco": "R$ 76,01",
        "url": "https://s.shopee.com.br/Lp5EyM6xY",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto tropical bandana cropped + short",
        "preco": "R$ 46,80",
        "url": "https://s.shopee.com.br/80EWN5EvoH",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto short-saia + blusa frente única decotada",
        "preco": "R$ 39,99",
        "url": "https://s.shopee.com.br/1BOCEZHK6W",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto com babadinhos, decote e bojo",
        "preco": "R$ 56,90 a 61,90",
        "url": "https://s.shopee.com.br/9pgAYY5Wsg",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido curto tricot modal listrado tomara que caia",
        "preco": "R$ 55,00",
        "url": "https://s.shopee.com.br/9KjtxfSYOP",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto crepe Duna frente única estilo macaquinho",
        "preco": "R$ 45,00",
        "url": "https://s.shopee.com.br/W8VRTz2S4",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto Duna blusa frente única + short-saia boho chic",
        "preco": "R$ 58,00",
        "url": "https://s.shopee.com.br/BVf2w74wE",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto Duna 3 peças cropped + capa + short-saia",
        "preco": "R$ 45,00",
        "url": "https://s.shopee.com.br/5VXBOm7xxp",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Sandália feminina plataforma tamanco flat",
        "preco": "R$ 74,99",
        "url": "https://s.shopee.com.br/qlLqLHhEv",
        "dica": "Verifique material, tamanho e avaliações com fotos antes da compra."
      },
      {
        "nome": "Conjunto blusa floral sem mangas + shorts lisos",
        "preco": "R$ 62,99",
        "url": "https://s.shopee.com.br/2qWQE2nl14",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto Antonela short-saia + blusa assimétrica",
        "preco": "R$ 64,90",
        "url": "https://s.shopee.com.br/7KypaMZfzd",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto alfaiataria tomara que caia + calça pantalona",
        "preco": "R$ 102,60",
        "url": "https://s.shopee.com.br/8AXwZvIUtt",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto babado busto meia-taça para balada",
        "preco": "R$ 63,00",
        "url": "https://s.shopee.com.br/114m2oHppN",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido curto de tule com body Mini Gigi",
        "preco": "R$ 48,79",
        "url": "https://s.shopee.com.br/qlLqYyqHl",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto Yasminyy",
        "preco": "R$ 70,00",
        "url": "https://s.shopee.com.br/4LLE13Jurs",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto ajustado com amarração na cintura e plissado",
        "preco": "R$ 121,60",
        "url": "https://s.shopee.com.br/2gD021uBN6",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto Agnes em renda cropped + saia curta",
        "preco": "R$ 64,90",
        "url": "https://s.shopee.com.br/9073Zi03vv",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Blusa cropped suplex manga longa com amarração lateral",
        "preco": "R$ 35,01",
        "url": "https://s.shopee.com.br/3g5XDwjxJj",
        "dica": "Verifique material, tamanho e avaliações com fotos antes da compra."
      },
      {
        "nome": "Vestido alfaiataria tomara que caia com babado Barbei",
        "preco": "R$ 65,94",
        "url": "https://s.shopee.com.br/9pgAZKGrvD",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto Tropicana com zíper frontal, amarração e ilhós",
        "preco": "R$ 67,99",
        "url": "https://s.shopee.com.br/3g5XE3lfLy",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido frente única com renda francesa",
        "preco": "R$ 85,50",
        "url": "https://s.shopee.com.br/9zzalmH8UO",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido sem alças com manga longa de renda marrom",
        "preco": "R$ 132,05",
        "url": "https://s.shopee.com.br/6AmsCmypkY",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto Liv cropped tomara que caia + saia com cinto",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/5qA1oETgln",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Macaquinho Bia alças finas e costas trançadas",
        "preco": "R$ 49,00 a 64,60",
        "url": "https://s.shopee.com.br/2gD02T9KXZ",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto com franjas Tobinoone",
        "preco": "R$ 91,20",
        "url": "https://s.shopee.com.br/1qdt33NDar",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido Rubi brilhante",
        "preco": "R$ 123,50",
        "url": "https://s.shopee.com.br/1CErjFr5N",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto de tule",
        "preco": "R$ 142,50",
        "url": "https://s.shopee.com.br/2La9e3JMaS",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido jeans Kissmelady 8337/8507 com brilho",
        "preco": "R$ 85,08",
        "url": "https://s.shopee.com.br/5LDlDbOK1L",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto colete cropped + saia-short alfaiataria",
        "preco": "R$ 114,00",
        "url": "https://s.shopee.com.br/9zzamFisgC",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Acessório corporal de correntes e strass dourado",
        "preco": "R$ 18,01",
        "url": "https://s.shopee.com.br/4LLE1syqIo",
        "dica": "Verifique material, tamanho e avaliações com fotos antes da compra."
      },
      {
        "nome": "Conjunto alfaiataria tomara que caia + short",
        "preco": "R$ 94,05",
        "url": "https://s.shopee.com.br/3qOxR1qT37",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto alfaiataria regata peplum + short cerejinhas",
        "preco": "R$ 78,38 a 79,99",
        "url": "https://s.shopee.com.br/20xJFi9Mj5",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto cetim premium drapeado para festa",
        "preco": "R$ 80,75",
        "url": "https://s.shopee.com.br/3Vm72X6N1l",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido midi de tule em camadas assimétricas",
        "preco": "R$ 111,15",
        "url": "https://s.shopee.com.br/60TS1FpDpV",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Macacão frente única com argola estilo Aladim",
        "preco": "R$ 98,90",
        "url": "https://s.shopee.com.br/2BGjTaQkEK",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Conjunto tricot modal cropped + saia multiformas",
        "preco": "R$ 79,21",
        "url": "https://s.shopee.com.br/9zzao28you",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido curto tricot modal listrado com fenda lateral",
        "preco": "R$ 59,90",
        "url": "https://s.shopee.com.br/7AfPQsIUAe",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido sereia branco off-white crochê com franjas",
        "preco": "R$ 379,00",
        "url": "https://s.shopee.com.br/6AmsF4yfZR",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido curto renda manga longa gola alta com recorte",
        "preco": "R$ 139,99",
        "url": "https://s.shopee.com.br/2La9g5GraM",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido curto chiffon manga longa com forro",
        "preco": "R$ 76,89",
        "url": "https://s.shopee.com.br/80EWQXpg9T",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Conjunto tricot crochê cropped + saia com franjas",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/60TS30BjEm",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Top tomara que caia Luxury",
        "preco": "R$ 260,00",
        "url": "https://s.shopee.com.br/8VAn1djKf9",
        "dica": "Verifique material, tamanho e avaliações com fotos antes da compra."
      },
      {
        "nome": "Conjunto cropped com brilho + short-saia festa",
        "preco": "R$ 79,89 a 79,90",
        "url": "https://s.shopee.com.br/AAJ10lfMIR",
        "dica": "Confira medidas de cada peça, tecido e opções de cor antes de escolher."
      },
      {
        "nome": "Vestido Lovito cáqui casual evasê gola U",
        "preco": "R$ 59,90",
        "url": "https://s.shopee.com.br/5AuL3dANe0",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      },
      {
        "nome": "Vestido midi tricot modal listrado costas trançadas",
        "preco": "R$ 59,99",
        "url": "https://s.shopee.com.br/5AuL3fnVuV",
        "dica": "Confira comprimento, tecido, forro e tabela de medidas do vendedor."
      }
    ]
  },
  {
    "id": "pin-46-achadinhos-mercado-livre-2026",
    "slug": "46-achadinhos-mercado-livre-tecnologia-casa-2026",
    "locale": "pt",
    "titulo": "46 Achadinhos do Mercado Livre: TVs, Celulares, Casa e Eletrodomésticos",
    "descricao": "Explore 46 produtos do Mercado Livre: TVs 4K, celulares Samsung e Motorola, notebooks, videogames, air fryers, geladeiras, ar-condicionado, ferramentas e itens para casa. Veja dicas para comparar modelos, voltagem, garantia e frete antes de comprar. Preços e disponibilidade podem mudar; confira sempre o anúncio.",
    "imagem": "/assets/images/IMG-20261124-WA1903.jpg",
    "destaque": true,
    "categoriaId": "ofertas",
    "publicadoEm": "2026-11-24",
    "tags": [
      "achadinhos Mercado Livre",
      "46 ofertas Mercado Livre",
      "eletrônicos",
      "smart TV 4K",
      "celulares Samsung",
      "notebooks",
      "PlayStation 5 Pro",
      "Nintendo Switch 2",
      "air fryer",
      "geladeira",
      "ar-condicionado inverter",
      "ferramentas",
      "eletrodomésticos",
      "produtos para casa",
      "ideias de presentes",
      "comparar preços"
    ],
    "dicaUso": "Guia de compra: em eletrônicos, confira memória, modelo e garantia; em eletrodomésticos, tensão (127 V ou 220 V), medidas e consumo; em ferramentas, acessórios e capacidade. Compare o preço total com frete e a reputação do vendedor. Os links podem gerar comissão de afiliado, sem custo extra informado ao comprador.",
    "links": [
      {
        "nome": "Smart TV AOC 50 polegadas Roku 4K 50U7066",
        "preco": "Consultar preço",
        "url": "https://meli.la/2y6P5Gh",
        "dica": "Compare resolução, sistema, conexões HDMI e medidas da tela com o espaço disponível."
      },
      {
        "nome": "Notebook Samsung Galaxy Book Go",
        "preco": "Consultar preço",
        "url": "https://meli.la/2ocfXww",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "Nintendo Switch 2 + EA Sports FC 27",
        "preco": "Consultar preço",
        "url": "https://meli.la/24GBvCV",
        "dica": "Confira edição, acessórios, jogos incluídos e condições da garantia."
      },
      {
        "nome": "Notebook Acer Aspire Go 15 i3-1215U 8GB 256GB",
        "preco": "Consultar preço",
        "url": "https://meli.la/11t7FQb",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "Samsung Galaxy Tab S10 FE 128GB",
        "preco": "Consultar preço",
        "url": "https://meli.la/33RMxq5",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "Samsung Galaxy Z Flip7 5G 256GB",
        "preco": "Consultar preço",
        "url": "https://meli.la/1ruavWW",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "PlayStation 5 Pro 2TB",
        "preco": "Consultar preço",
        "url": "https://meli.la/1hheyLG",
        "dica": "Confira edição, acessórios, jogos incluídos e condições da garantia."
      },
      {
        "nome": "Samsung Galaxy S26 5G 256GB 12GB RAM",
        "preco": "Consultar preço",
        "url": "https://meli.la/1CXYdrK",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "PlayStation 4 com mais de 20 jogos e 2 controles",
        "preco": "Consultar preço",
        "url": "https://meli.la/2CAAWNY",
        "dica": "Confira edição, acessórios, jogos incluídos e condições da garantia."
      },
      {
        "nome": "Controle sem fio Xbox Series X/S Robot",
        "preco": "Consultar preço",
        "url": "https://meli.la/2TkjGrw",
        "dica": "Confira edição, acessórios, jogos incluídos e condições da garantia."
      },
      {
        "nome": "Motorola Moto G17 128GB 4G",
        "preco": "Consultar preço",
        "url": "https://meli.la/2eTY8cm",
        "dica": "Confira memória, armazenamento, versão exata e garantia antes de escolher."
      },
      {
        "nome": "Smart TV Philco 32 polegadas Roku P32VIK",
        "preco": "Consultar preço",
        "url": "https://meli.la/1dfdsj3",
        "dica": "Compare resolução, sistema, conexões HDMI e medidas da tela com o espaço disponível."
      },
      {
        "nome": "Teclado mecânico sem fio RGB tri-mode com tela",
        "preco": "Consultar preço",
        "url": "https://meli.la/1smkcce",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Ar-condicionado Split Prime Air 9FC 9.000 BTU/h",
        "preco": "R$ 1.484",
        "url": "https://meli.la/1gPSLva",
        "dica": "Verifique BTUs adequados ao ambiente, tensão elétrica, instalação e consumo."
      },
      {
        "nome": "Geladeira HQ duplex 230 litros HQ230RDFS",
        "preco": "Consultar preço",
        "url": "https://meli.la/11Zyp1c",
        "dica": "Confira dimensões, capacidade útil, abertura da porta e voltagem."
      },
      {
        "nome": "Air Fryer Britânia 6,5L digital BAF65A",
        "preco": "Consultar preço",
        "url": "https://meli.la/1qCTewJ",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Micro-ondas Electrolux Efficient 20L ME20B",
        "preco": "Consultar preço",
        "url": "https://meli.la/32Gonwh",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Fritadeira forno Mondial Oven 12L AFON-12L-BG",
        "preco": "Consultar preço",
        "url": "https://meli.la/2NRq1Cz",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Air Fryer Philco 6,5L Glass PAF65A 127V",
        "preco": "Consultar preço",
        "url": "https://meli.la/1vsEoeo",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Ar-condicionado Midea AI Ecomaster Inverter 9.000 BTUs",
        "preco": "Consultar preço",
        "url": "https://meli.la/2TYPMkM",
        "dica": "Verifique BTUs adequados ao ambiente, tensão elétrica, instalação e consumo."
      },
      {
        "nome": "Mixer EOS EMX02 600W",
        "preco": "Consultar preço",
        "url": "https://meli.la/2Sz8etz",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Marmita elétrica portátil 1,05L bivolt",
        "preco": "Consultar preço",
        "url": "https://meli.la/2aiqj9U",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Descascador de alho elétrico automático",
        "preco": "Consultar preço",
        "url": "https://meli.la/1RbcNEJ",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Sanduicheira Cadence SanduGrill SAN230",
        "preco": "Consultar preço",
        "url": "https://meli.la/11ktCMP",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Ar-condicionado LG Inverter Smart Voice AI 12.000 BTUs",
        "preco": "Consultar preço",
        "url": "https://meli.la/2xDcS5f",
        "dica": "Verifique BTUs adequados ao ambiente, tensão elétrica, instalação e consumo."
      },
      {
        "nome": "Climatizador portátil Luxside 600ml",
        "preco": "Consultar preço",
        "url": "https://meli.la/15SREoG",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Kit 3 pendentes retrô Nordic Judaluz",
        "preco": "Consultar preço",
        "url": "https://meli.la/1JLyEvk",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Ventilador Mondial Super Power VSP40C 40cm",
        "preco": "Consultar preço",
        "url": "https://meli.la/1RYUNtA",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Liquidificador Philco PH900 1200W 3L",
        "preco": "Consultar preço",
        "url": "https://meli.la/1FsBhN7",
        "dica": "Compare capacidade, potência, tensão e espaço disponível na bancada."
      },
      {
        "nome": "Geladeira duplex RT554 410L Inverter",
        "preco": "Consultar preço",
        "url": "https://meli.la/29hHkmJ",
        "dica": "Confira dimensões, capacidade útil, abertura da porta e voltagem."
      },
      {
        "nome": "Limpadora de pisos sem fio Arno X-Clean 4",
        "preco": "Consultar preço",
        "url": "https://meli.la/2zQx3UP",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Torneira gourmet monocomando Holtter retrátil",
        "preco": "Consultar preço",
        "url": "https://meli.la/1riP96f",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Carregador inteligente 12V 6A bivolt para baterias",
        "preco": "Consultar preço",
        "url": "https://meli.la/1teCnwb",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Caixa de som LG XBOOM XG8T Bluetooth",
        "preco": "Consultar preço",
        "url": "https://meli.la/2H4Hs7t",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Patinete elétrico dobrável 350W com aplicativo e GPS",
        "preco": "Consultar preço",
        "url": "https://meli.la/2PUXzPD",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Robô aspirador WAP W200 3 em 1",
        "preco": "Consultar preço",
        "url": "https://meli.la/1vnWn37",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Lavadora de alta pressão Kärcher 1.500 PSI 1400W",
        "preco": "Consultar preço",
        "url": "https://meli.la/296sLDF",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Parafusadeira e furadeira WAP WF12K3.2 12V",
        "preco": "Consultar preço",
        "url": "https://meli.la/26Jrvai",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Parafusadeira de impacto Inova Cases SCR-12948 12V",
        "preco": "Consultar preço",
        "url": "https://meli.la/2siDah6",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Aparador de pelos Kemei KM-6776 3 em 1",
        "preco": "Consultar preço",
        "url": "https://meli.la/2whaJ4n",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Ventilador de teto LED E26/E27 com controle remoto",
        "preco": "Consultar preço",
        "url": "https://meli.la/2Caox4Y",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Babá eletrônica Motorola PIP1510 HD Wi-Fi",
        "preco": "Consultar preço",
        "url": "https://meli.la/1Ur3uxx",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      },
      {
        "nome": "Macaco hidráulico tipo garrafa 2 toneladas",
        "preco": "Consultar preço",
        "url": "https://meli.la/1MM4DSH",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Parafusadeira sem fio The Black Tools com maleta",
        "preco": "Consultar preço",
        "url": "https://meli.la/1aDGmGb",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Aspirador de pó e água WAP GTW 10 1400W",
        "preco": "Consultar preço",
        "url": "https://meli.la/1e2WrBW",
        "dica": "Confira especificações, acessórios incluídos e compatibilidade com a tarefa."
      },
      {
        "nome": "Escova elétrica de limpeza DeckCasa JY-6010",
        "preco": "Consultar preço",
        "url": "https://meli.la/1c4bCpp",
        "dica": "Confira medidas, especificações, avaliações e o que acompanha o produto."
      }
    ]
  },
  {
    "id": "pin-garrafas-termicas-shopee-2026",
    "slug": "garrafas-copos-termicos-achadinhos-shopee-2026",
    "locale": "pt",
    "titulo": "64 Garrafas e Copos Térmicos: Achadinhos na Shopee a partir de R$ 24",
    "descricao": "Seleção de garrafas e copos térmicos para academia, trabalho, escola e viagens: modelos inox, florais, infantis, personalizados, com canudo, alça e kits. Valores informados em 24/11/2026 e sujeitos a alterações. Confira o preço final e as características no anúncio da Shopee.",
    "imagem": "/assets/images/pin-garrafas.jpg",
    "destaque": true,
    "categoriaId": "ofertas",
    "publicadoEm": "2026-11-24",
    "tags": [
      "Garrafas térmicas",
      "Copos térmicos",
      "Shopee",
      "Achadinhos",
      "Academia",
      "Infantil",
      "Presentes"
    ],
    "links": [
      {
        "nome": "Garrafa térmica inox 550ml",
        "preco": "R$ 31,99 - 33,99",
        "url": "https://s.shopee.com.br/20xHVfrAUz"
      },
      {
        "nome": "ROMANTIC CROWN copo 1200/600ml",
        "preco": "R$ 34,98 - 49,98",
        "url": "https://s.shopee.com.br/7KynrUFH2v"
      },
      {
        "nome": "ROMANTIC CROWN garrafa 800ml",
        "preco": "R$ 44,98 - 44,99",
        "url": "https://s.shopee.com.br/qlK7YZHgB"
      },
      {
        "nome": "Copo térmico personalizado 1200ml",
        "preco": "R$ 39,90 - 79,90",
        "url": "https://s.shopee.com.br/5AuJHYMNZc"
      },
      {
        "nome": "MODUS garrafa térmica 2,4 litros",
        "preco": "R$ 146,28 - 199,99",
        "url": "https://s.shopee.com.br/9zzZ2RptYf"
      },
      {
        "nome": "Garrafa floral 1200ml com base silicone",
        "preco": "R$ 46,99",
        "url": "https://s.shopee.com.br/9V3IRXnPKk"
      },
      {
        "nome": "WATERSY garrafa 500ml",
        "preco": "R$ 27,98 - 59,00",
        "url": "https://s.shopee.com.br/8fUBS1UB3g"
      },
      {
        "nome": "Kit bolsa térmica, garrafa e marmita",
        "preco": "R$ 138,70 - 171,90",
        "url": "https://s.shopee.com.br/1LhaiYiYmk"
      },
      {
        "nome": "Garrafa térmica flip 900ml",
        "preco": "R$ 36,70 - 38,99",
        "url": "https://s.shopee.com.br/6VPgs46t8r"
      },
      {
        "nome": "ROMANTIC CROWN copo flip 1200ml",
        "preco": "R$ 49,98",
        "url": "https://s.shopee.com.br/6fj74NoBN4"
      },
      {
        "nome": "Copo térmico floral 1200ml com canudo",
        "preco": "R$ 49,99 - 52,99",
        "url": "https://s.shopee.com.br/1qdrJW1qb1"
      },
      {
        "nome": "Copo inox portátil 1200ml sem logo",
        "preco": "R$ 43,99",
        "url": "https://s.shopee.com.br/1LhaibyoHA"
      },
      {
        "nome": "GAW Sport squeeze inox 500ml",
        "preco": "R$ 35,90",
        "url": "https://s.shopee.com.br/4B1m5pisNm"
      },
      {
        "nome": "MODUS esportiva 750ml com paracord",
        "preco": "R$ 39,99 - 59,99",
        "url": "https://s.shopee.com.br/70LxT3gxyH"
      },
      {
        "nome": "Kit garrafa 500ml e três xícaras",
        "preco": "R$ 26,98 - 31,98",
        "url": "https://s.shopee.com.br/5fqZse7AEl"
      },
      {
        "nome": "ROMANTIC CROWN garrafa 800ml (outra oferta)",
        "preco": "R$ 44,98 - 44,99",
        "url": "https://s.shopee.com.br/80EUewxSwj"
      },
      {
        "nome": "Hilee Free Sip inox 304",
        "preco": "R$ 79,00 - 94,00",
        "url": "https://s.shopee.com.br/9AQS371pc4"
      },
      {
        "nome": "Garrafa inox 900/1700ml com alça",
        "preco": "R$ 56,99",
        "url": "https://s.shopee.com.br/BVdKadg2L"
      },
      {
        "nome": "WATERSY copo térmico 591ml",
        "preco": "R$ 25,99 - 44,80",
        "url": "https://s.shopee.com.br/qlK7qAPjs"
      },
      {
        "nome": "Garrafa infantil 500/520ml com canudo",
        "preco": "R$ 30,90 - 43,90",
        "url": "https://s.shopee.com.br/1W10v52w3W"
      },
      {
        "nome": "Garrafa esportiva 32 oz",
        "preco": "R$ 41,30 - 62,00",
        "url": "https://s.shopee.com.br/2La7ud3te7"
      },
      {
        "nome": "Garrafa infantil inox 550ml",
        "preco": "R$ 33,96 - 39,96",
        "url": "https://s.shopee.com.br/2gCyJG68r2"
      },
      {
        "nome": "TOURO garrafas 350 a 1000ml",
        "preco": "R$ 25,99 - 65,00",
        "url": "https://s.shopee.com.br/1BOAWWbqX9"
      },
      {
        "nome": "Termolar garrafão térmico 5 litros",
        "preco": "R$ 52,99 - 55,99",
        "url": "https://s.shopee.com.br/5VX9gVPLTC"
      },
      {
        "nome": "ROMANTIC CROWN copo portátil 1200/600ml",
        "preco": "R$ 34,99 - 49,99",
        "url": "https://s.shopee.com.br/5VX9fsFBO8"
      },
      {
        "nome": "Garrafa inox com proteção silicone 350 a 1000ml",
        "preco": "R$ 31,99 - 37,99",
        "url": "https://s.shopee.com.br/8VAlFaPAvQ"
      },
      {
        "nome": "Garrafa floral 1200ml (outra oferta)",
        "preco": "R$ 52,99",
        "url": "https://s.shopee.com.br/6AmqTJTK4s"
      },
      {
        "nome": "Garrafa aesthetic floral 800ml",
        "preco": "R$ 63,90",
        "url": "https://s.shopee.com.br/2VtY7MWM9k"
      },
      {
        "nome": "Copo térmico strass 1200ml",
        "preco": "R$ 74,88 - 78,89",
        "url": "https://s.shopee.com.br/3B9Eubtg0q"
      },
      {
        "nome": "Garrafa fofa 700ml com dois bicos",
        "preco": "R$ 45,80 - 46,80",
        "url": "https://s.shopee.com.br/9071rLK0DH"
      },
      {
        "nome": "MODUS esportiva 1 litro a vácuo",
        "preco": "R$ 69,99 - 79,99",
        "url": "https://s.shopee.com.br/AKcPRo5iuc"
      },
      {
        "nome": "Garrafa onça preta 600ml",
        "preco": "R$ 59,90",
        "url": "https://s.shopee.com.br/3B9EueNK1d"
      },
      {
        "nome": "Garrafa laço rosa 900ml",
        "preco": "R$ 65,90",
        "url": "https://s.shopee.com.br/9zzZ3DbJkN"
      },
      {
        "nome": "Copo térmico 600ml com alça",
        "preco": "R$ 38,00 - 45,00",
        "url": "https://s.shopee.com.br/9fMiecKaGn"
      },
      {
        "nome": "UCOCOLLA Monet Garden 750ml",
        "preco": "R$ 54,90 - 64,90",
        "url": "https://s.shopee.com.br/1gKR7vWy4D"
      },
      {
        "nome": "Copo Stray Kids K-pop 1200ml",
        "preco": "R$ 75,00 - 90,00",
        "url": "https://s.shopee.com.br/W8TjoNXV1"
      },
      {
        "nome": "Garrafa glitter arco-íris",
        "preco": "R$ 36,99 - 56,90",
        "url": "https://s.shopee.com.br/9KjsG42ht5"
      },
      {
        "nome": "ROMANTIC CROWN kit dois copos",
        "preco": "R$ 79,98",
        "url": "https://s.shopee.com.br/5fqZtLBNeq"
      },
      {
        "nome": "KUBB garrafa personalizada 420 a 1050ml",
        "preco": "R$ 59,90 - 95,90",
        "url": "https://s.shopee.com.br/1W10vh9imF"
      },
      {
        "nome": "Garrafa tropical aves 1200ml",
        "preco": "R$ 52,99",
        "url": "https://s.shopee.com.br/114kKmtU5H"
      },
      {
        "nome": "CIVAGO copo 770ml interior cerâmico",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/Lp3XZVHyA"
      },
      {
        "nome": "Garrafa kawaii 500ml com canudo",
        "preco": "R$ 33,00 - 68,12",
        "url": "https://s.shopee.com.br/8KrL4Hipa3"
      },
      {
        "nome": "CIVAGO fashion 770ml com pingente",
        "preco": "R$ 79,99",
        "url": "https://s.shopee.com.br/6AmqUJmH7m"
      },
      {
        "nome": "Garrafa infantil 530ml inox 304",
        "preco": "R$ 54,99 - 59,98",
        "url": "https://s.shopee.com.br/1LhajRiCka"
      },
      {
        "nome": "Copo floral blogueirinho 1200ml",
        "preco": "R$ 74,00 - 120,00",
        "url": "https://s.shopee.com.br/114kKqN4QS"
      },
      {
        "nome": "Copo floral inox 304 1 litro",
        "preco": "R$ 64,98 - 74,98",
        "url": "https://s.shopee.com.br/9pg8r5XRMe"
      },
      {
        "nome": "Garrafa inox 316L 750ml com flor",
        "preco": "R$ 45,99 - 65,99",
        "url": "https://s.shopee.com.br/6VPgsyfKGR"
      },
      {
        "nome": "Garrafa fashion estampada 1 litro",
        "preco": "R$ 64,98 - 74,98",
        "url": "https://s.shopee.com.br/4VecVK3n60"
      },
      {
        "nome": "Garrafa infantil desenhada 500ml",
        "preco": "R$ 40,80",
        "url": "https://s.shopee.com.br/4qHStxFf42"
      },
      {
        "nome": "Garrafa Hello Kitty 900ml",
        "preco": "R$ 69,99",
        "url": "https://s.shopee.com.br/60TQI7FHfV"
      },
      {
        "nome": "Copo Hello Kitty 1200ml",
        "preco": "R$ 50,63 - 59,99",
        "url": "https://s.shopee.com.br/30poic8ha3"
      },
      {
        "nome": "Hilee coleção cachorros fofos",
        "preco": "R$ 79,00 - 89,00",
        "url": "https://s.shopee.com.br/Lp3XjINgQ"
      },
      {
        "nome": "Copo Snoopy 900ml",
        "preco": "R$ 69,99",
        "url": "https://s.shopee.com.br/9zzZ3VTyfz"
      },
      {
        "nome": "Garrafa Sonic LED 500ml",
        "preco": "R$ 24,00 - 50,00",
        "url": "https://s.shopee.com.br/2VtY7jrrdP"
      },
      {
        "nome": "Garrafa cerejas 900ml",
        "preco": "R$ 65,90",
        "url": "https://s.shopee.com.br/5fqZtZfP7f"
      },
      {
        "nome": "Garrafa LED personalizada 500ml",
        "preco": "R$ 33,55 - 37,88",
        "url": "https://s.shopee.com.br/2qWOWNy6Yb"
      },
      {
        "nome": "Garrafa leopardo 800ml",
        "preco": "R$ 65,90",
        "url": "https://s.shopee.com.br/1qdrKYfVeo"
      },
      {
        "nome": "Garrafa tigre 800ml",
        "preco": "R$ 65,90",
        "url": "https://s.shopee.com.br/5VX9hJR99S"
      },
      {
        "nome": "Squeeze Três Palavrinhas personalizada",
        "preco": "R$ 39,90 - 75,90",
        "url": "https://s.shopee.com.br/9zzZ3bIp6Y"
      },
      {
        "nome": "Garrafa personalizada laser 800ml",
        "preco": "R$ 39,90 - 53,00",
        "url": "https://s.shopee.com.br/1Lhajh2gHA"
      },
      {
        "nome": "Garrafa cereja feminina 800ml",
        "preco": "R$ 57,99",
        "url": "https://s.shopee.com.br/6AmqUab0Zt"
      },
      {
        "nome": "Garrafa com canudo 600 a 1000ml",
        "preco": "R$ 49,69 - 67,49",
        "url": "https://s.shopee.com.br/6fj75Wly7z"
      },
      {
        "nome": "Garrafa infantil escolar com trava 350ml",
        "preco": "R$ 38,53",
        "url": "https://s.shopee.com.br/3B9Ev72oBK"
      },
      {
        "nome": "Copo Stitch 900ml",
        "preco": "R$ 69,99",
        "url": "https://s.shopee.com.br/9pg8rO3psv"
      }
    ]
  },

  {
    id: "pin-brinquedos-rafa-2026",
    slug: "brinquedos-achadinhos-mercadolivre-2026",
    locale: "pt",
    titulo: "33 Brinquedos e Pelúcias: Achadinhos a partir de R$ 15 no Mercado Livre",
    descricao: "33 Brinquedos e Pelúcias achadinhos no Mercado Livre a partir de R$ 15! Labubu, Stitch, capivaras, bonecas reborn, unicórnios e muito mais. Aproveite as promoções de 11/11 com descontos e cupons especiais. Presentes para crianças de todas as idades. Preços informados em 24/10/2026, sujeitos a alteração.",
    imagem: "/assets/images/pin brinquedos.png",
    destaque: true,
    categoriaId: "ofertas",
    publicadoEm: "2026-10-24",
    tags: ["Brinquedos", "Pelúcias", "Mercado Livre", "Presentes", "11.11", "Descontos", "Cupons", "Brinquedos Infantis", "Achadinhos", "Ofertas"],
    links: [
      { nome: "Labubu", preco: "R$ 15,00", url: "https://meli.la/2iAiQmd" },
      { nome: "Labubu Dragão Branco", preco: "R$ 66,80", url: "https://meli.la/2Lq6Fv2" },
      { nome: "Stitch", preco: "R$ 39,00", url: "https://meli.la/2nmVwLt" },
      { nome: "Xuxão Cachorro Gigante", preco: "R$ 78,00", url: "https://meli.la/2dLAL5o" },
      { nome: "Kitty Fada de Pelúcia", preco: "R$ 62,00", url: "https://meli.la/27e9eZm" },
      { nome: "4 Teletubbies", preco: "R$ 169,00", url: "https://meli.la/2NcDvWT" },
      { nome: "Pelúcia Pônei", preco: "R$ 587,00", url: "https://meli.la/1wsqCWN" },
      { nome: "Charizard", preco: "R$ 95,00", url: "https://meli.la/2qhH3zb" },
      { nome: "Capivara de Pelúcia", preco: "R$ 39,00", url: "https://meli.la/2fzRDj9" },
      { nome: "Cachorrinho de Pelúcia", preco: "R$ 28,00", url: "https://meli.la/1gdidDx" },
      { nome: "Unicórnio 30 cm", preco: "R$ 35,00", url: "https://meli.la/1vKb9oS" },
      { nome: "Labubu", preco: "R$ 133,00", url: "https://meli.la/2F3FZgm" },
      { nome: "Stitch Rosa", preco: "R$ 116,00", url: "https://meli.la/1qtHKH3" },
      { nome: "Ursos Bluey", preco: "R$ 80,00", url: "https://meli.la/1GXXmLt" },
      { nome: "Boneca Fada Bailarina", preco: "R$ 27,00", url: "https://meli.la/17g5cYL" },
      { nome: "Camaleão Enrolados", preco: "R$ 71,00", url: "https://meli.la/26Njo1Z" },
      { nome: "Urso Teddy Gigante 1,10 m", preco: "R$ 110,00", url: "https://meli.la/2wGtD2m" },
      { nome: "Xuxão Gato Gigante", preco: "R$ 98,00", url: "https://meli.la/2ZJjPgJ" },
      { nome: "6 Mini Bebês Reborn", preco: "R$ 65,00", url: "https://meli.la/29RXYmm" },
      { nome: "Boneca K-pop Lumi", preco: "R$ 59,00", url: "https://meli.la/2P243zx" },
      { nome: "Kit Cápsula Mini Baby", preco: "R$ 47,00", url: "https://meli.la/1mBgjwS" },
      { nome: "Cozinha Infantil", preco: "R$ 72,00", url: "https://meli.la/1RrsDRr" },
      { nome: "Pandy e Sereia, 2 Pelúcias", preco: "R$ 78,00", url: "https://meli.la/34fg2SJ" },
      { nome: "Touro de Pelúcia", preco: "R$ 36,00", url: "https://meli.la/2yMFv84" },
      { nome: "Kuromi", preco: "R$ 54,00", url: "https://meli.la/1k7Rc22" },
      { nome: "Cavalo de Pelúcia", preco: "R$ 109,00", url: "https://meli.la/2UjKDU9" },
      { nome: "Capivara Dançante", preco: "R$ 39,90", url: "https://meli.la/23ddixz" },
      { nome: "DJ Risonho", preco: "R$ 65,00", url: "https://meli.la/24vB9B8" },
      { nome: "Boneca Reborn", preco: "R$ 170,00", url: "https://meli.la/18WEo9M" },
      { nome: "Boneca Reborn Faz Xixi", preco: "R$ 123,00", url: "https://meli.la/1YzvBrP" },
      { nome: "Boneca Reborn Panda", preco: "R$ 220,00", url: "https://meli.la/2pamjKQ" },
      { nome: "Coruja Harry Potter", preco: "R$ 127,00", url: "https://meli.la/2gVhC3m" },
      { nome: "My Little Pony Fluttershy", preco: "R$ 56,00", url: "https://meli.la/1Muh4Tf" },
    ],
  },

   {
      id: "pin-jeans-pt",
      slug: "calcaspromocaocalcas-jeans-femininas-economicas-2026",
      locale: "pt",
      titulo: "Calças Jeans Femininas a partir de R$ 24,90: 20 modelos que empinham o bumbum",
      descricao: "wide leg, flare, cargo, skinny e mais. Selecionamos os melhores achados da Shopee com preço baixo, envio rápido e modelos que realmente valorizam a silhueta.",
      imagem: "/images/pin1.png",
      destaque: true,
      categoriaId: "moda-feminina",
      publicadoEm: "2026-07-22",
      tags: ["Destaque", "Tendência", "Moda Feminina"],
      dicaUso: "Perfeito para sair à noite, trabalho casual ou encontros. Combine com tênis branco ou sandália e ganhe um look moderno sem esforço.",
      links: [
       { nome: "Calça Jeans Feminina | Bazar Brechó Desapego usada", preco: "R$ 24,90", url: "https://s.shopee.com.br/4qEG7HYQVJ", dica: "Opção sustentável e super barata: brechó online com peças curadas. Vale a pena para quem quer estilo gastando pouco." },
       { nome: "calça wide leg jeans feminina levanta bumbum", preco: "R$ 29,90", url: "https://s.shopee.com.br/5fnN74lkgj", dica: "Modelo wide leg de cintura alta: alonga a silhueta e deixa o look equilibrado. Perfeita para sair ou trabalho casual." },
       { nome: "calça jeans feminina levanta bumbum cintura alta com lycra", preco: "R$ 36,90", url: "https://s.shopee.com.br/1Vxo9SwHGb", dica: "Com lycra, ela fica mais justa e confortável. Escolha se quer modeladora + conforto no mesmo lugar." },
       { nome: "calça jeans feminina preta grafite cintura alta empina bumbum", preco: "R$ 36,90", url: "https://s.shopee.com.br/4AyZKPbq6n", dica: "Cor grafite combina com tudo e passa impressão de mais cara. Use com blusa branca e tênis para um look clean." },
       { nome: "Calças Jogger Jeans Feminina Com Elástico Super Confortável Estilosa", preco: "R$ 39,99", url: "https://s.shopee.com.br/8AUi5ohfoR", dica: "Jogger é tendência conforto: elástico no tornozelo, caimento moderno. Ideal para dia a dia e viagens." },
       { nome: "calça jeans flare grafite feminina super empina bumbum tendência", preco: "R$ 41,99", url: "https://s.shopee.com.br/LlqlV9Kxg", dica: "Flare volta e meia aparece nas tendências. Desta vez veio para ficar, com cós alto e modelagem que valoriza." },
       { nome: "calça jeans feminina preta com Lycra empina bumbum", preco: "R$ 44,99", url: "https://s.shopee.com.br/6VMU6mioLv", dica: "Lycra = liberdade de movimento. Se você quer ajuste sem apertar, essa é a melhor escolha." },
       { nome: "Calça Jeans Flare Feminina Cintura Alta Modeladora Levanta Bumbum Com Lycra Boca De Sino Premium", preco: "R$ 47,90", url: "https://s.shopee.com.br/9pcw59yz77", dica: "Boca de sino + lycra = conforto + estilo. Use com salto para alongar ainda mais a perna." },
       { nome: "calça jeans cargo grafite feminina empina bumbum super tendencia", preco: "R$ 48,59", url: "https://s.shopee.com.br/50XgKK36x0", dica: "Cargo com bolsos laterais: estilo street e funcional. Combine com cropped para um look jovem." },
       { nome: "Calça Jeans Feminina em Brilhos Furta Cor Estrelas Luxuosa", preco: "R$ 151,91", url: "https://s.shopee.com.br/111XZ3TejC", dica: "Para sair à noite ou festas: brilhos discretos chamam atenção sem exagero. Destaque sem parecer que está fantasiada." },
       { nome: "Calça Jeans Feminina Sal E Pimenta Skinny Linda Rasgada Envio Rapido", preco: "R$ 91,20", url: "https://s.shopee.com.br/9zwMHdcaC2", dica: "Skinny rasgada é um clássico moderno. Marca Sal e Pimenta tem caimento ótimo e entrega rápida." },
       { nome: "Calça Jeans Feminina Wide Leg Rasgada no joelho Cintura Alta Boca larga Moda Street Gringa 100%", preco: "R$ 66,49", url: "https://s.shopee.com.br/30mbwoImih", dica: "Rasgada no joelho + wide leg = vibe street. Se você gosta de moda jovem, essa é a peça chave." },
       { nome: "Calça Jeans Feminina Cargo Wide Leg Black Marmorizada Pantalona Boca Larga Cintura Alta Premium", preco: "R$ 69,65", url: "https://s.shopee.com.br/9V05goBWiK", dica: "Marmorizada + cargo + wide leg: super tendência. Use com cropped preto e sandália de salto." },
       { nome: "Calça Jeans Stoned Bordada Miss Texas Blue Strass Cowgirl Moda Country Feminina Texas Ranch Oficial", preco: "R$ 260,10", url: "https://s.shopee.com.br/3g2Ik8amft", dica: "Bordada e com strass: para quem quer ousar. Use em shows country ou festas temáticas." },
       { nome: "CALÇA JEANS WIDE COM LISTRAS E BOTÕES LATERAIS CINTURA ALTA", preco: "R$ 251,91", url: "https://s.shopee.com.br/1qaeYnTtU3", dica: "Listras + botões laterais: detalhe que faz diferença. Fica ótimo com cropped preto ou branco." },
       { nome: "Calça Jeans Maxi Wide Leg Moda Tendência Europa Pantalona", preco: "R$ 193,50", url: "https://s.shopee.com.br/9ANFIInyCg", dica: "Maxi wide leg europeia: caimento elegante e leve. Use com sandália de salto ou tênis plataforma." },
       { nome: "Calça Jeans Feminina Com Detalhe Bordado Wide Lag Pantalona", preco: "R$ 189,91", url: "https://s.shopee.com.br/5VTwvbIie8", dica: "Bordado delicado + pantalona: feminino sem ser exagerado. Ideal para almoços e eventos diurnos." },
       { nome: "Calça Jeans citura alto Wide Leg Destroyed Rasgada pantalona Femininas", preco: "R$ 133", url: "https://s.shopee.com.br/7Kvb711ahz", dica: "Destroyed + wide leg: estilo urbano e despojado. Combine com jaqueta de couro para ficar ainda mais forte." },
       { nome: "Calça Jeans Feminina Sal e Pimenta Original Vários Modelos - Cintura Alta - Skinny Com Elastano", preco: "R$ 79,99", url: "https://s.shopee.com.br/6Ajdiz3LHY", dica: "Marca confiável, vários modelos e elastano. Escolha conforme seu tipo de corpo: skinny realça, flare equilibra." },
       { nome: "calça cargo jeans e sarja feminina", preco: "R$ 90", url: "https://s.shopee.com.br/AAFmUPLhFY", dica: "Cargo jeans/sarja: versátil, resistente e estilosa. Serve para trilha, cidade e looks utilitários." },
     ],
   },
   {
      id: "pin-tenis-pt",
      slug: "tenis-corrida-masculino-feminino-2026",
      locale: "pt",
      titulo: "Tênis de Corrida Masculino e Feminino: os melhores modelos para você treinar com estilo",
      descricao: "Selecionamos tênis de corrida masculinos e femininos que combinam conforto, performance e estilo. New Balance, Fila, Mizuno, Adidas e Olympikus com preço baixo.",
      imagem: "/images/pin2.png",
      destaque: true,
      categoriaId: "calcados",
      publicadoEm: "2026-07-23",
      tags: ["Esporte", "Fitness", "Tendência"],
      dicaUso: "Use para corrida, academia, caminhada ou looks casuais. Dica: escolha modelos com amortecimento se treinar mais de 3 vezes por semana.",
      links: [
       { nome: "Tênis New Balance 530 Feminino Original Casual Retrô Conforto Academia Caminhada Dia a Dia Leve", preco: "R$ 591,40", url: "https://s.shopee.com.br/3qLjBG86H9", dica: "Ícone retrô e conforto: serve para academia, caminhada e looks casuais. Escolha se quer versatilidade." },
       { nome: "Tênis Feminino New Balance 530 Esportivo Casual Respirável Solado Robusto Confortável Original", preco: "R$ 572,91", url: "https://s.shopee.com.br/9KgfjTaZXr", dica: "Modelo respirável para dias quentes. Solado robusto aguenta mais de 3 trechos por semana." },
       { nome: "Tênis New Balance Fresh Foam Arishi V4 Feminino Original com Nota Fiscal e Garantia", preco: "R$ 345,21", url: "https://s.shopee.com.br/Llr11YRzl", dica: "Com garantia e nota fiscal: seguro para quem corre regularmente. Fresh Foam reduz impacto." },
       { nome: "Tenis Mizuno Space 5 Menina", preco: "R$ 270", url: "https://s.shopee.com.br/6L34A8VJTY", dica: "Perfeito para meninas e adolescentes: leve, flexível e com design moderno para escola e lazer." },
       { nome: "Tênis Fila Recovery Feminino Bege Leve Macio Caminhada Academia Casual", preco: "R$ 287,96", url: "https://s.shopee.com.br/2qTBzji6XE", dica: "Bege combina com tudo. Leve e macio: ideal para caminhadas longas sem machucar o pé." },
       { nome: "Tênis Fila Progress Lite Feminino Bege Caminhada Original Mulher Confortável Macio Corrida", preco: "R$ 306", url: "https://s.shopee.com.br/7KvbM3lce0", dica: "Progress Lite é a linha conforto da Fila. Use para caminhada diária e tarefas do dia a dia." },
       { nome: "Tenis Fila Runner 2K Feminino Lifestyle Casual Confortavel", preco: "R$ 368,90", url: "https://s.shopee.com.br/30mcCAubGI", dica: "Lifestyle casual: sai da academia direto para o encontro. Design clean e conforto garantido." },
       { nome: "Tênis Adidas Supernova Comfortglide Feminino Corrida", preco: "R$ 619", url: "https://s.shopee.com.br/8fQywf3JEO", dica: "Alta performance para quem treina sério. Amortecimento superior e estabilidade em cada passada." },
       { nome: "Tênis New Balance Feminino Fresh Foam X 1080v14", preco: "R$ 736", url: "https://s.shopee.com.br/30mcCHSKuu", dica: "Topo de linha para corrida longa. Se você treina acima de 5km, esse modelo faz diferença." },
       { nome: "Tênis New Balance Fuelcell Rebel V5 Feminino - Rosa Neo/Rosa", preco: "R$ 894", url: "https://s.shopee.com.br/50Xga2wIew", dica: "Fuelcell devolve energia no impacto. Perfeito para quem quer velocidade e estilo no mesmo tênis." },
       { nome: "Tênis Mizuno Wave Creation 26 Feminino Original com Nota Fiscal e Garantia", preco: "R$ 511,71", url: "https://s.shopee.com.br/9Kgfk4a3y9", dica: "Nota fiscal + garantia: compra segura. Wave Creation é sinônimo de durabilidade e amortecimento." },
       { nome: "Tênis Olympikus Swift 5 Feminino Cinza e Rosa", preco: "R$ 315", url: "https://s.shopee.com.br/1qaeoLRWiJ", dica: "Swift 5 é conforto nacional. Ótimo custo-benefício para caminhada, academia e uso diário." },
       { nome: "Tenis Fila Maxxi Lite Feminino Caminhada Corrida Treinos Academia Confortável e Macio", preco: "R$ 277", url: "https://s.shopee.com.br/190d12lth", dica: "Maxxi Lite para treinos intensos: leve, macio e durável. Economia sem abrir mão da qualidade." },
       { nome: "Tênis Adidas Latin Run 3.0 Feminino", preco: "R$ 374", url: "https://s.shopee.com.br/1qaeoQK91n", dica: "Estilo Adidas + conforto para corrida. Versátil para academia, rua e looks esportivos." },
       { nome: "Tênis Feminino de Academia para Musculação Treino Funcional Caminhada Corrida e Uso Diário", preco: "R$ 49", url: "https://s.shopee.com.br/2BDVD8Z0sq", dica: "Preço imbatível para começar: serve para musculação, caminhada e dia a dia. Escolha se o orçamento está curto." },
       { nome: "Tênis Feminino Esportivo Axion Estiloso Moderno Treino Academia Corrida Caminhada", preco: "R$ 69,99", url: "https://s.shopee.com.br/9zwMXZza4G", dica: "Design moderno e preço acessível. Perfeito para quem quer estilo sem gastar muito." },
       { nome: "Tênis Feminino Esportivo Academia Caminhada Leve Confortável Dia a Dia Treino", preco: "R$ 106", url: "https://s.shopee.com.br/3g2Izz0TrF", dica: "Meio termo entre básico e performance: confortável, leve e serve para várias situações." },
     ],
   },
  {
    id: "pin-jeans-en",
    slug: "best-womens-jeans-under-50-deals-2026",
    locale: "en",
    titulo: "Best Women's Jeans Under R$50",
    descricao: "20 models that lift and shape: wide leg, flare, cargo, skinny and more.",
    imagem: "/images/pin1.png",
    destaque: true,
    categoriaId: "moda-feminina",
    publicadoEm: "2026-07-22",
    links: [
      { nome: "Used Women's Jeans from Thrift Store", preco: "R$ 24,90", url: "https://s.shopee.com.br/4qEG7HYQVJ" },
      { nome: "Wide Leg Women's Jeans Butt Lifter", preco: "R$ 29,90", url: "https://s.shopee.com.br/5fnN74lkgj" },
      { nome: "Women's Jeans High Waist with Lycra", preco: "R$ 36,90", url: "https://s.shopee.com.br/1Vxo9SwHGb" },
      { nome: "Women's Black Graphite Jeans High Waist", preco: "R$ 36,90", url: "https://s.shopee.com.br/4AyZKPbq6n" },
      { nome: "Women's Jogger Jeans with Elastic", preco: "R$ 39,99", url: "https://s.shopee.com.br/8AUi5ohfoR" },
      { nome: "Flare Graphite Women's Jeans Butt Lifter", preco: "R$ 41,99", url: "https://s.shopee.com.br/LlqlV9Kxg" },
      { nome: "Women's Black Jeans with Lycra Butt Lifter", preco: "R$ 44,99", url: "https://s.shopee.com.br/6VMU6mioLv" },
      { nome: "Flare Women's Jeans High Waist Modeling", preco: "R$ 47,90", url: "https://s.shopee.com.br/9pcw59yz77" },
      { nome: "Cargo Graphite Women's Jeans Butt Lifter", preco: "R$ 48,59", url: "https://s.shopee.com.br/50XgKK36x0" },
      { nome: "Women's Jeans in Iridescent Star Brilhoso Luxuoso", preco: "R$ 151,91", url: "https://s.shopee.com.br/111XZ3TejC" },
      { nome: "Women's Jeans Salt and Pepper Skinny Pretty Ripped Fast Shipping", preco: "R$ 91,20", url: "https://s.shopee.com.br/9zwMHdcaC2" },
      { nome: "Women's Jeans Wide Leg Ripped on the Knee High Waist Wide Mouth Street Gringa 100%", preco: "R$ 66,49", url: "https://s.shopee.com.br/30mbwoImih" },
      { nome: "Women's Jeans Cargo Wide Leg Black Marmorized Pants Wide Waist High Waist Premium", preco: "R$ 69,65", url: "https://s.shopee.com.br/9V05goBWiK" },
      { nome: "Women's Jeans Stoned Embroidered Miss Texas Blue Strass Cowgirl Country Fashion Texas Ranch Official", preco: "R$ 260,10", url: "https://s.shopee.com.br/3g2Ik8amft" },
      { nome: "WOMEN'S JEANS WIDE WITH STRIPES AND SIDE BUTTONS HIGH WAIST", preco: "R$ 251,91", url: "https://s.shopee.com.br/1qaeYnTtU3" },
      { nome: "Women's Jeans Maxi Wide Leg Europe Trend Pants", preco: "R$ 193,50", url: "https://s.shopee.com.br/9ANFIInyCg" },
      { nome: "Women's Jeans with Embroidered Detail Wide Pants Palazzo", preco: "R$ 189,91", url: "https://s.shopee.com.br/5VTwvbIie8" },
      { nome: "Women's Jeans super high Wide Leg Destroyed Ripped palazzo Pants", preco: "R$ 133", url: "https://s.shopee.com.br/7Kvb711ahz" },
      { nome: "Women's Jeans Salt and Pepper Original Several Models - High Waist - Skinny With Elastane", preco: "R$ 79,99", url: "https://s.shopee.com.br/6Ajdiz3LHY" },
      { nome: "women's cargo jeans and twill pants", preco: "R$ 90", url: "https://s.shopee.com.br/AAFmUPLhFY" },
    ],
  },
  {
    id: "pin-tenis-en",
    slug: "tenis-corrida-masculino-feminino-2026",
    locale: "en",
    titulo: "Men's and Women's Running Shoes: best models to train in style",
    descricao: "Selected running shoes for men and women that combine comfort, performance and style.",
    imagem: "/images/pin2.png",
    destaque: true,
    categoriaId: "calcados",
    publicadoEm: "2026-07-23",
    links: [
      { nome: "New Balance 530 Women's Original Casual Retro Comfort Gym Walking Everyday Light", preco: "R$ 591,40", url: "https://s.shopee.com.br/3qLjBG86H9" },
      { nome: "Women's New Balance 530 Sporty Casual Breathable Robust Comfortable Original", preco: "R$ 572,91", url: "https://s.shopee.com.br/9KgfjTaZXr" },
      { nome: "New Balance Fresh Foam Arishi V4 Women's Original with Invoice and Warranty", preco: "R$ 345,21", url: "https://s.shopee.com.br/Llr11YRzl" },
      { nome: "Mizuno Space 5 Kids Shoes", preco: "R$ 270", url: "https://s.shopee.com.br/6L34A8VJTY" },
      { nome: "Fila Recovery Women's Beige Light Soft Walking Gym Casual", preco: "R$ 287,96", url: "https://s.shopee.com.br/2qTBzji6XE" },
      { nome: "Fila Progress Lite Women's Beige Walking Original Woman Comfortable Soft Running", preco: "R$ 306", url: "https://s.shopee.com.br/7KvbM3lce0" },
      { nome: "Fila Runner 2K Women's Lifestyle Casual Comfortable", preco: "R$ 368,90", url: "https://s.shopee.com.br/30mcCAubGI" },
      { nome: "Adidas Supernova Comfortglide Women's Running", preco: "R$ 619", url: "https://s.shopee.com.br/8fQywf3JEO" },
      { nome: "New Balance Women's Fresh Foam X 1080v14", preco: "R$ 736", url: "https://s.shopee.com.br/30mcCHSKuu" },
      { nome: "New Balance Fuelcell Rebel V5 Women's - Pink Neo/Pink", preco: "R$ 894", url: "https://s.shopee.com.br/50Xga2wIew" },
      { nome: "Mizuno Wave Creation 26 Women's Original with Invoice and Warranty", preco: "R$ 511,71", url: "https://s.shopee.com.br/9Kgfk4a3y9" },
      { nome: "Olympikus Swift 5 Women's Grey and Pink", preco: "R$ 315", url: "https://s.shopee.com.br/1qaeoLRWiJ" },
      { nome: "Fila Maxxi Lite Women's Walking Running Gym Training Academy Comfortable and Soft", preco: "R$ 277", url: "https://s.shopee.com.br/190d12lth" },
      { nome: "Adidas Latin Run 3.0 Women's", preco: "R$ 374", url: "https://s.shopee.com.br/1qaeoQK91n" },
      { nome: "Women's Gym Shoes for Bodybuilding Functional Training Walking Running Daily Use", preco: "R$ 49", url: "https://s.shopee.com.br/2BDVD8Z0sq" },
      { nome: "Women's Sporty Gym Shoes Walking Light Comfortable Everyday Training", preco: "R$ 69,99", url: "https://s.shopee.com.br/9zwMXZza4G" },
      { nome: "Women's Sporty Academy Walking Light Comfortable Everyday Training", preco: "R$ 106", url: "https://s.shopee.com.br/3g2Izz0TrF" },
    ],
  },
   {
      id: "pin-lembrancinhas-pt",
      slug: "lembrancinhas-para-festas",
      locale: "pt",
      titulo: "Lembrancinhas para festas: ideias criativas para aniversário, maternidade e eventos",
      descricao: "20 sugestões de lembrancinhas para festas com precinho, link direto e dicas para encantar os convidados. Sabonetes, maletas, copos, chaveiros e muito mais.",
      imagem: "/images/pin3.png",
      destaque: true,
      categoriaId: "festas",
      publicadoEm: "2026-07-24",
      tags: ["Festas", "Criativo", "Novo"],
      dicaUso: "Ideal para festas de aniversário infantil, chá revelação, maternidade e eventos escolares. Combine 2 a 3 itens diferentes para criar kits personalizados.",
      links: [
       { nome: "Sabonete lembrancinha maternidade nome personalizado", preco: "R$ 78,00 - R$ 281,58", url: "https://s.shopee.com.br/2VqOlfAgHE", dica: "Personalizado com nome do bebê: toque carinhoso que os pais guardam para sempre. Perfeito para maternidade." },
       { nome: "Maleta fazendinha aniversário lembrancinha kits 10/20/30 unidades", preco: "R$ 67,50 - R$ 270,00", url: "https://s.shopee.com.br/4VbT9Mkw31", dica: "Tema fazendinha: as crianças amam. Kits com 10, 20 ou 30 unidades para festas de todos os tamanhos." },
       { nome: "Copos Mini Bucks 250ml lembrancinha aniversário Princesas Aquarela", preco: "R$ 60,00 - R$ 120,00", url: "https://s.shopee.com.br/1BL1BFsoyK", dica: "Mini copos temáticos: funcionam como lembrança e como utilidade na festa. Tema princesas encanta." },
       { nome: "Kit festas chá revelação neutro lembrancinha personalizadas", preco: "R$ 35,91 - R$ 71,01", url: "https://s.shopee.com.br/AUsgIQEUDZ", dica: "Neutro + personalizado: serve para qualquer tema de chá revelação. Personalize com data e nome do bebê." },
       { nome: "Ovo de Dinossauro Surpresa brinde ou lembrancinha aniversário", preco: "R$ 19,90 - R$ 49,90", url: "https://s.shopee.com.br/1LeRNbqhRw", dica: "Ovo surpresa: diversão garantida para crianças. Barato e fácil de montar como lembrancinha." },
       { nome: "Kit Mini Bomboniere Vidro Cristal Potiche Lembrancinha 9cm", preco: "R$ 69,99 - R$ 209,99", url: "https://s.shopee.com.br/BSTzUCKu0", dica: "Vidro cristal: parece caro, mas sai barato. Encha com balas ou brigadeiros e surpreenda." },
       { nome: "Kit Massinha de Modelar + Bolha de Sabão + Cortador Molde Lembrancinha Infantil", preco: "R$ 55,90", url: "https://s.shopee.com.br/2VqOlnSU9A", dica: "Atividade + lembrancinha: as crianças usam na festa e levam para casa. Kit completo e criativo." },
       { nome: "Estojinho Pintura 24 pçs Kit Lembrancinha Aquarela", preco: "R$ 114,90", url: "https://s.shopee.com.br/20u8AtmgSu", dica: "24 peças para pintar: entretenimento garantido. Perfeito para festas infantis de 4 a 10 anos." },
       { nome: "Chaveiro Personalizado Brinde Lembrancinha Acrílico Espelhado", preco: "R$ 49,99 - R$ 174,99", url: "https://s.shopee.com.br/60QGwH6O48", dica: "Acrílico espelhado: brilha na foto e na lembrança. Personalize com nome ou data do evento." },
       { nome: "Kit Revistinha Livro Educativo de Colorir Kit Festa Lembrancinha Infantil", preco: "R$ 19,99", url: "https://s.shopee.com.br/70Io89AQzI", dica: "Livrinho educativo: os pais aprovam porque tem atividade, não só brinquedo. Preço excelente." },
       { nome: "Adesivos Bluey Cachorrinho Premium Lembrancinha Festa Infantil", preco: "R$ 13,34", url: "https://s.shopee.com.br/7prv7knmT3", dica: "Tema Bluey é sucesso absoluto com crianças. Adesivos são baratos e fáceis de distribuir." },
       { nome: "15 Maletas Dia das Crianças Lembrancinha Brinde", preco: "R$ 112,00", url: "https://s.shopee.com.br/1BL1kW2w1l", dica: "Kit fechado para 15 crianças: você não precisa montar nada. Chega prontinho para a festa." },
       { nome: "25 Maletas Dia das Crianças Lembrancinha Brinde", preco: "R$ 175,00", url: "https://s.shopee.com.br/gOl9b4q2g", dica: "Versão maior para festas com mais crianças. Mais itens, mais variedade, mesmo preço justo." },
       { nome: "Sacolinha Feliz Dia das Crianças Pegue e Monte Lembrancinha", preco: "R$ 28,80", url: "https://s.shopee.com.br/qiBLu4Chj", dica: "Faça você mesmo: sacolinhas personalizadas com doces e brinquedos pequenos. Criativo e barato." },
       { nome: "Kit 10 lembrancinhas maternidade menino ou menina", preco: "R$ 98,60", url: "https://s.shopee.com.br/1gHILR120u", dica: "Maternidade neutra: serve para chá revelação e nascimento. Kit com 10 unidades pronto para presentear." },
       { nome: "Kit Massinha Dia das Crianças Lembrancinhas", preco: "R$ 150,00", url: "https://s.shopee.com.br/1qaiXk0Ofx", dica: "Massinha de modelar é atemporal. As crianças brincam e ainda levam para casa de lembrança." },
       { nome: "Kit 25 Giro Hélice Pirocóptero Brinquedo Criança Lembrancinha", preco: "R$ 15,98", url: "https://s.shopee.com.br/1LeRwp2Igs", dica: "Brinquedo surpresa: giro e voa baratinho. 25 unidades para distribuir rapidamente na festa." },
       { nome: "50 Brinquedos Dia das Crianças Lembrancinha Infantil Kit Festa", preco: "R$ 58,93", url: "https://s.shopee.com.br/1Vxs981fLv", dica: "50 brinquedos variados: diversidade para agradar a todos os convidados sem repetir." },
       { nome: "Kit de Pintar Lembrancinha de Aniversário diferente", preco: "R$ 99,99", url: "https://s.shopee.com.br/2LWz8eyUf6", dica: "Diferente dos tradicionais: kit de pintura que entretém e vira lembrança. Ideal para festas temáticas." },
       { nome: "Lembrancinha Maternidade Safari Festa Safari Aniversário", preco: "R$ 108,00", url: "https://s.shopee.com.br/2VqPKxxrK9", dica: "Tema safari: encanta pais e filhos. Perfeito para maternidade e aniversários infantis." },
       { nome: "Lembrancinha de Aniversário Patrulha Canina", preco: "R$ 59,90", url: "https://s.shopee.com.br/20u8k2zlL4", dica: "Patrulha Canina é sucesso garantido. Crianças amam e o tema vende lembrancinha sozinho." },
       { nome: "Kit 25 Copos Personalizados Lembrancinha de Aniversário", preco: "R$ 39,99", url: "https://s.shopee.com.br/2BDYwLz807", dica: "Copos personalizados: úteis, bonitos e baratos. Use na festa e ainda serve como lembrança." },
       { nome: "Kit 20 lembrancinhas aniversário moana adulta fundo do mar", preco: "R$ 143,00", url: "https://s.shopee.com.br/30mfvsvxJI", dica: "Tema Moana adulto: diferente e charmoso. Perfeito para festas temáticas ou chá de bebê oceânico." },
       { nome: "Almochaveiro capivara lembrancinha aniversário barata", preco: "R$ 25,00", url: "https://s.shopee.com.br/3B668BvJyL", dica: "Capivara é fofa e barata. Almochaveiro é utilidade pura: os convidados usam e lembram da festa." },
       { nome: "Caixa Maletinha Fazendinha Rosa Lembrancinhas Kit Aniversário", preco: "R$ 24,21", url: "https://s.shopee.com.br/2g9pXGxDzG", dica: "Maletinha rosa com tema fazendinha: caixinha organizada e fofa. As crianças adoram abrir." },
       { nome: "Lembrancinha Personalizada Borboleta Jardim menina", preco: "R$ 49,40", url: "https://s.shopee.com.br/2qTFjZwaeJ", dica: "Borboleta jardim: delicado e colorido. Serve para maternidade, aniversário e chá de menina." },
       { nome: "50 Balinhas Personalizadas Patati Patatá Lembrancinha Aniversário", preco: "R$ 39,90", url: "https://s.shopee.com.br/3g2Mj6tPxU", dica: "Patati Patatá + balinhas: a combinação mais feliz para festa infantil. Barata e eficaz." },
     ],
   },
   {
      id: "pin-quarto-infantil-pt",
      slug: "gadgets-para-quarto-2026",
      locale: "pt",
      titulo: "Gadgets para quarto de criança e bebê: 25 achados que decoram, organizam e deixam o quarto perfeito",
      descricao: "Selecionamos achados para quarto infantil e de bebê que combinam praticidade, decoração e carinho em 2026. Luminárias, tapetes, adesivos, móveis e muito mais.",
      imagem: "/images/pin4.png",
      destaque: true,
      categoriaId: "tecnologia",
      publicadoEm: "2026-07-25",
      tags: ["Quarto Infantil", "Bebê", "Decoração"],
      dicaUso: "Use para organizar brinquedos, iluminar o quarto à noite e deixar o ambiente mais fofo. Ideal para chá de bebê e decoração infantil.",
      links: [
       { nome: "Luminária Led Luz Noturna com Sensor Automático Quarto Bebê", preco: "R$ 19,99", url: "https://s.shopee.com.br/9V096vaCzl", dica: "Sensor automático: acende sozinha ao escurecer. Perfeita para mães que não querem levantar à noite." },
       { nome: "Lixeira Antiodor Para Quarto do Bebê Banheiro Fraldas Anti Bacteriana 10 Litros", preco: "R$ 169,90", url: "https://s.shopee.com.br/3qLmMaOpI2", dica: "Anti-odor e anti-bacteriana: essencial para quarto de bebê. 10 litros cabe fraldas de vários dias." },
       { nome: "Peça decorativa iluminada leão safari grande para pendurar", preco: "R$ 234,06", url: "https://s.shopee.com.br/7KveX26Yos", dica: "Leão iluminado: decoração de impacto para quarto infantil. Vira ponto de luz e encantamento." },
       { nome: "Porta retrato 12 meses fotos crescimento primeiro ano enfeite infantil decoração quarto de bebê", preco: "R$ 78,99", url: "https://s.shopee.com.br/5LAa9PzdOC", dica: "Registro do primeiro ano: cada mês com uma foto. Decoração que vira memória afetiva." },
       { nome: "Jogo De Quarto Infantil Trevalla Móveis Pom Pom 3 Peças e 3 ANOS de Garantia", preco: "R$ 735,99", url: "https://s.shopee.com.br/2BDYNbtgdm", dica: "Móvel completo com garantia: investe-se uma vez e dura anos. Ideal para quarto infantil completo." },
       { nome: "Quarto Bebê Completo Berço Americano Ben 3 Em1 Guarda Roupa 4 Portas e Cômoda Uli 4 Gavetas 100% MDF", preco: "R$ 1.804,91", url: "https://s.shopee.com.br/70Io8ViRe1", dica: "Quarto completo: tudo que o bebê precisa num pacote. 100% MDF e 3 em 1: crescimento junto com a criança." },
       { nome: "Papel de Parede Infantil Menina Floral Jardim Encantado Lavável Vinil Fosco Autoadesivo Quarto Bebê", preco: "R$ 49,39", url: "https://s.shopee.com.br/1VxraQ7NX7", dica: "Autoadesivo e lavável: você mesma cola e troca quando quiser. Tema floral para quarto de menina." },
       { nome: "Móbile Bebe Decoração Urso Ursinho Quarto de Bebe", preco: "R$ 142,50 - R$ 152,00", url: "https://s.shopee.com.br/6L37LJlH6Y", dica: "Ursinho mobile: movimento suave que acalma o bebê. Decoração que vira brinquedo." },
       { nome: "Porta Maternidade Ursinho Lua Personalizado Nome Bebê MDF Feltro Decoração Quarto Infantil", preco: "R$ 114,00", url: "https://s.shopee.com.br/qiAnENGoS", dica: "Personalizado com nome: afeto e decoração juntos. Perfeito para chá de bebê e quarto." },
       { nome: "Luminaria Plastica LED Lua Mesa Abajur Infantil Pilha Decorativa Sala Quarto Criança Estudo Pequena", preco: "R$ 13,90", url: "https://s.shopee.com.br/5VU0LsCxnK", dica: "Lua de LED com pilha: sem fio, sem tomada, sem complicação. Luz suave para sono tranquilo." },
       { nome: "Adesivo de Parede Infantil Arco Romano Boho para Prateleiras - Várias Cores", preco: "R$ 38,43", url: "https://s.shopee.com.br/903sWLl5fc", dica: "Arco boho: tendência que decora sem esforço. Várias cores para combinar com o quarto." },
       { nome: "Espelho Gatinho com LED Decorativo Infantil 70x65 para Quarto Menina com Controle Remoto Premium hello kitty", preco: "R$ 183,90", url: "https://s.shopee.com.br/5fnQYJMIQj", dica: "Hello Kitty + LED: as meninas amam. Controle remoto para mudar a cor da luz conforme o humor." },
       { nome: "Kit Quadro Heróis - 6 Unidades Para Meninos", preco: "R$ 26,95", url: "https://s.shopee.com.br/1VxragFDMP", dica: "6 quadros de heróis: decoração pronta para quarto de menino. Barato e impactante." },
       { nome: "Kit 3 Nichos Prateleira Borboleta Para Bebê Infantil Quarto e Sala", preco: "R$ 37,94", url: "https://s.shopee.com.br/BSU0F6ggW", dica: "Nichos em formato de borboleta: organizam e decoram ao mesmo tempo. Fáceis de instalar." },
       { nome: "Tapete Pelúcia Quarto Criança Infantil Menino Menina Juvenil Controle Vídeo Game 78cm Decorativo", preco: "R$ 49,41", url: "https://s.shopee.com.br/6L37LaRLWN", dica: "Pelúcia + tema gamer: combina decoração e diversão. Perfeito para quarto juvenil." },
       { nome: "Cortina Quarto Infantil Menina Laço 2,80 m x 1,70m Criança Garota Princesa Bando Estampado", preco: "R$ 117,60", url: "https://s.shopee.com.br/5q6qkgohrk", dica: "Cortina temática com laço: fecha a decoração do quarto com chave de ouro. Tema princesa." },
       { nome: "Kit 12 Tapetes 1m² EVA 30cm x 30cm Felpudo Infantil Tatame Fofinho Quarto Crianças Diversas Cores", preco: "R$ 165,50", url: "https://s.shopee.com.br/3VivyPxBYk", dica: "12 tapetes EVA: monta e desmonta o layout do quarto. Diversas cores para combinar." },
       { nome: "Dopamina cogumelo cabide doméstico cabide quarto piso armazenamento ferramenta útil decoração do quarto das crianças", preco: "R$ 57,22 - R$ 134,73", url: "https://s.shopee.com.br/1Vxrakytai", dica: "Cogumelo cabide: organização + decoração. As crianças penduram roupas e brinquedos." },
       { nome: "Tapete Felpudo 40mm Para Sala E Quarto 1.00 x 1.50 - CORES", preco: "R$ 29,50 - R$ 38,90", url: "https://s.shopee.com.br/7prv8QAohI", dica: "Felpudo 40mm: conforto para pés descalços. Várias cores para harmonizar com o quarto." },
       { nome: "Tapete Infantil Kids Para Quarto Criança Menina Menino 1,00 x 1,40", preco: "R$ 64,76", url: "https://s.shopee.com.br/4qEJYvzIEk", dica: "Kids kids kids: design colorido e tamanho ideal para brincar. Antiderrapante e fácil de limpar." },
       { nome: "Tapete Infantil Educativo Emborrachado 1,00x1,50m Criança Brincar Menino Menina Quarto", preco: "R$ 59,40", url: "https://s.shopee.com.br/AAFpul8HfM", dica: "Educativo + emborrachado: brincar com segurança. Ideal para primeiros anos de vida." },
       { nome: "Cama Infantil Carro em MDF Patrulha Canina Kids Quarto Criança Design Temático - Blue Moby", preco: "R$ 274,99", url: "https://s.shopee.com.br/3B65ZuU81r", dica: "Cama temática Patrulha Canina: as crianças vão amar dormir. MDF resistente e seguro." },
       { nome: "Cama Infantil Para Quarto Meninas Frozen 100% MDF com proteção lateral", preco: "R$ 245,99", url: "https://s.shopee.com.br/7AcELEg6hG", dica: "Frozen + proteção lateral: segurança para meninas que estão deixando o berço." },
       { nome: "Tapete passadeira 60X120 cm florescente no escuro ideal para quarto da criança", preco: "R$ 90,00 - R$ 120,00", url: "https://s.shopee.com.br/9V097ZbVo6", dica: "Brilha no escuro: magia para a hora de dormir. Perfeito para quarto de criança que tem medo do escuro." },
       { nome: "Luminária De Teto Embutida Estilo Lua, Lustre Retrô Nórdico Led Para Quarto, Cozinha, Corredor, Quarto De Criança", preco: "R$ 129,00 - R$ 229,00", url: "https://s.shopee.com.br/AKZG77WptA", dica: "Lua no teto: luz indireta perfeita para quarto infantil. Retrô e nórdico combina com decoração moderna." },
       { nome: "Luminária Pendente Avião Vermelho Infantil Quarto Criança Bebê Menino Menina infantil criança lustre", preco: "R$ 99,90", url: "https://s.shopee.com.br/2BDYO9FYQK", dica: "Avião pendente: tema que meninos adoram. Vermelho combina com decoração vibrante." },
     ],
   },

];


export async function getPins(locale?: string): Promise<Pin[]> {
  if (locale) {
    return pins.filter((p) => p.locale === locale);
  }
  return pins;
}

export async function getPinBySlug(slug: string, locale: string): Promise<Pin | undefined> {
  const all = await getPins(locale);
  return all.find((p) => p.slug === slug);
}
