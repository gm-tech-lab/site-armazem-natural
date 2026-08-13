import type { Product } from "@/features/catalog/domain/entities/product";

/**
 * Catálogo de produtos.
 *
 * Sete produtos abaixo (imagem, preço, unidade e descrição) foram
 * recuperados do site anterior do cliente, já em produção — são dados
 * reais, não inventados. Os demais completam as categorias do briefing
 * (vitaminas, fitness) para as quais o cliente ainda não enviou fotos/
 * preços reais: usam descrição ilustrativa, sem preço e sem foto (ver
 * `OptimizedImage`). Confirme com o cliente se os preços recuperados ainda
 * estão corretos antes de publicar — produtos de mercado mudam de preço.
 * Substitua por dados reais assim que possível, ou troque
 * `LocalProductRepository` por uma implementação ligada a uma API/CMS.
 */
export const PRODUCTS: readonly Product[] = [
  {
    slug: "mix-castanhas-selecionadas",
    name: "Mix de Castanhas Premium",
    categorySlug: "a-granel",
    shortDescription: "Castanha de caju, castanha do Pará, nozes, amêndoas chilenas e avelãs selecionadas.",
    description:
      "Um mix equilibrado de castanhas selecionadas, vendido a granel para você levar exatamente a quantidade que precisa. Castanha de caju, castanha do Pará, nozes, amêndoas chilenas e avelãs de alta qualidade — ótimo para lanches da tarde, pré-treino ou para complementar receitas.",
    highlights: ["Venda a granel, sem desperdício", "Fonte de gorduras boas", "Sem adição de açúcar"],
    priceInBRL: 9.9,
    priceUnit: "100g",
    badge: "Mais Pedido",
    imageUrl: "/images/product_nuts.png",
    relatedSlugs: ["farinha-aveia-em-flocos", "mix-energetico-pre-treino", "cha-calmante-hibisco-flores"],
  },
  {
    slug: "farinha-aveia-em-flocos",
    name: "Farinha de Aveia em Flocos",
    categorySlug: "a-granel",
    shortDescription: "Aveia em flocos finos ou grossos, ideal para mingaus, vitaminas e receitas fit.",
    description:
      "Aveia selecionada, disponível a granel nas versões em flocos finos e grossos. Boa fonte de fibras para começar o dia ou incrementar receitas de confeitaria natural.",
    highlights: ["Fonte de fibras", "Versão fina ou grossa", "Ideal para receitas fit"],
    relatedSlugs: ["mix-castanhas-selecionadas", "bolo-integral-cenoura"],
  },
  {
    slug: "whey-protein-isolado",
    name: "Whey Protein Isolado 900g",
    categorySlug: "suplementos-e-proteinas",
    shortDescription: "Proteína isolada e ultrafiltrada sabor baunilha, 26g de proteína por dose.",
    description:
      "Whey protein isolado e ultrafiltrado sabor baunilha, com 26g de proteína por dose, zero glúten e baixíssimo carboidrato. Indicado para quem treina e busca complementar a ingestão diária de proteína — consulte nossa equipe para indicação de sabor e melhor opção para seu objetivo.",
    highlights: ["26g de proteína por dose", "Zero glúten, baixo carboidrato", "Orientação na loja sobre o uso"],
    priceInBRL: 189.9,
    priceUnit: "900g",
    badge: "Destaque",
    imageUrl: "/images/product_whey.png",
    relatedSlugs: ["proteina-vegetal-ervilha", "barra-proteina-artesanal"],
  },
  {
    slug: "proteina-vegetal-ervilha",
    name: "Proteína Vegetal de Ervilha",
    categorySlug: "suplementos-e-proteinas",
    shortDescription: "Opção 100% vegetal de proteína, indicada para dietas à base de plantas.",
    description:
      "Proteína isolada de ervilha, uma alternativa vegetal ao whey tradicional. Boa opção para quem tem restrição a lactose ou segue uma alimentação à base de plantas.",
    highlights: ["100% vegetal", "Sem lactose", "Boa digestibilidade"],
    relatedSlugs: ["whey-protein-isolado", "multivitaminico-diario"],
  },
  {
    slug: "multivitaminico-diario",
    name: "Multivitamínico Diário",
    categorySlug: "vitaminas",
    shortDescription: "Combinação de vitaminas e minerais para complementar a rotina alimentar.",
    description:
      "Suplemento multivitamínico formulado para complementar a alimentação do dia a dia. Fale com nossa equipe sobre a melhor opção para sua rotina antes de iniciar o uso.",
    highlights: ["Vitaminas e minerais essenciais", "Uso diário", "Consulte contraindicações com um profissional"],
    relatedSlugs: ["vitamina-c-capsulas", "proteina-vegetal-ervilha"],
  },
  {
    slug: "vitamina-c-capsulas",
    name: "Vitamina C em Cápsulas",
    categorySlug: "vitaminas",
    shortDescription: "Suplementação de vitamina C para apoiar a imunidade.",
    description:
      "Vitamina C em cápsulas, uma forma prática de complementar a ingestão diária desse nutriente. Disponível em diferentes concentrações — nossa equipe ajuda a escolher a ideal.",
    highlights: ["Apoio à imunidade", "Fácil de incluir na rotina", "Diferentes concentrações disponíveis"],
    relatedSlugs: ["multivitaminico-diario", "cha-calmante-hibisco-flores"],
  },
  {
    slug: "barra-proteina-artesanal",
    name: "Barra de Proteína Artesanal",
    categorySlug: "fitness",
    shortDescription: "Barrinha proteica para levar na bolsa e comer entre uma refeição e outra.",
    description:
      "Barra de proteína de preparo artesanal, prática para o pós-treino ou para matar a fome entre as refeições sem abrir mão de uma opção mais natural.",
    highlights: ["Prática para o dia a dia", "Boa fonte de proteína", "Feita com ingredientes naturais"],
    relatedSlugs: ["whey-protein-isolado", "mix-energetico-pre-treino"],
  },
  {
    slug: "mix-energetico-pre-treino",
    name: "Mix Energético Pré-Treino Natural",
    categorySlug: "fitness",
    shortDescription: "Mix de frutas secas e castanhas pensado para dar energia antes do treino.",
    description:
      "Combinação de frutas secas, castanhas e sementes, pensada como uma opção natural de energia antes da atividade física. Vendido a granel na quantidade que você preferir.",
    highlights: ["Energia de fontes naturais", "Vendido a granel", "Sem conservantes artificiais"],
    relatedSlugs: ["barra-proteina-artesanal", "mix-castanhas-selecionadas"],
  },
  {
    slug: "bolo-low-carb-maracuja",
    name: "Bolo Low Carb de Maracujá",
    categorySlug: "padaria-e-confeitaria",
    shortDescription: "Bolo caseiro adoçado com xilitol e calda de polpa de maracujá natural.",
    description:
      "Bolo caseiro low carb adoçado com xilitol, com calda de polpa de maracujá natural, farinha de amêndoas e coco. Fresquinho, feito na nossa padaria própria — disponível para encomenda nas lojas.",
    highlights: ["Adoçado com xilitol", "Farinha de amêndoas e coco", "Sem glúten"],
    priceInBRL: 22.0,
    priceUnit: "unidade",
    badge: "Fresco",
    availability: "sob-encomenda",
    imageUrl: "/images/product_cake_maracuja.png",
    relatedSlugs: ["brownie-fit-sem-acucar", "bolo-integral-cenoura"],
  },
  {
    slug: "bolo-integral-cenoura",
    name: "Bolo Integral de Cenoura",
    categorySlug: "padaria-e-confeitaria",
    shortDescription: "Bolo de cenoura feito com farinha integral e cobertura de chocolate meio amargo.",
    description:
      "Bolo de cenoura preparado com farinha integral e cobertura de chocolate meio amargo, uma versão mais equilibrada do clássico bolo de cenoura brasileiro. Disponível para encomenda nas lojas.",
    highlights: ["Farinha integral", "Cobertura de chocolate meio amargo", "Sob encomenda"],
    availability: "sob-encomenda",
    imageUrl: "/images/healthy_bakery.png",
    relatedSlugs: ["bolo-low-carb-maracuja", "brownie-fit-sem-acucar", "farinha-aveia-em-flocos"],
  },
  {
    slug: "brownie-fit-sem-acucar",
    name: "Brownie Fit sem Açúcar Refinado",
    categorySlug: "padaria-e-confeitaria",
    shortDescription: "Brownie de chocolate adoçado sem açúcar refinado.",
    description:
      "Brownie denso de chocolate, feito sem açúcar refinado para quem quer matar a vontade de doce com uma opção mais equilibrada. Disponível nas lojas físicas.",
    highlights: ["Sem açúcar refinado", "Textura densa e úmida", "Ótimo com um café"],
    relatedSlugs: ["bolo-low-carb-maracuja", "bolo-integral-cenoura"],
  },
  {
    slug: "pasta-de-amendoim-integral",
    name: "Pasta de Amendoim Integral 1kg",
    categorySlug: "naturais-e-oleos",
    shortDescription: "Pasta integral cremosa sem conservantes e zero açúcar.",
    description:
      "Pasta de amendoim integral cremosa, sem conservantes e zero açúcar. Excelente fonte de gorduras boas e proteínas — ótima no pão, na vitamina ou pura, de colher.",
    highlights: ["Sem conservantes", "Zero açúcar", "Fonte de gorduras boas"],
    priceInBRL: 28.9,
    priceUnit: "1kg",
    imageUrl: "/images/product_peanut_butter.png",
    relatedSlugs: ["oleo-de-coco-extra-virgem", "mix-castanhas-selecionadas"],
  },
  {
    slug: "oleo-de-coco-extra-virgem",
    name: "Óleo de Coco Extra Virgem",
    categorySlug: "naturais-e-oleos",
    shortDescription: "Óleo prensado a frio extraído de polpa fresca de coco orgânico.",
    description:
      "Óleo de coco extra virgem, prensado a frio a partir de polpa fresca de coco orgânico. Ideal para cozinhar em altas temperaturas e para uso na pele e cabelo.",
    highlights: ["Prensado a frio", "Coco orgânico", "Uso culinário e cosmético"],
    priceInBRL: 39.9,
    imageUrl: "/images/product_coconut_oil.png",
    relatedSlugs: ["pasta-de-amendoim-integral", "bolo-integral-cenoura"],
  },
  {
    slug: "cha-calmante-hibisco-flores",
    name: "Chá Calmante Hibisco e Flores",
    categorySlug: "fitoterapicos",
    shortDescription: "Blend de flores de hibisco, camomila orgânica e erva-cidreira.",
    description:
      "Blend de flores de hibisco desidratadas, camomila orgânica e erva-cidreira, pensado para um momento de pausa no fim do dia. Vendido a granel na quantidade que você preferir.",
    highlights: ["Blend de ervas selecionadas", "Camomila orgânica", "Vendido a granel"],
    priceInBRL: 8.5,
    priceUnit: "100g",
    imageUrl: "/images/product_herbal_tea.png",
    relatedSlugs: ["mix-castanhas-selecionadas", "vitamina-c-capsulas"],
  },
];
