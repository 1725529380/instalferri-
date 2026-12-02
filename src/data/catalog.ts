export type CategoryId =
  | 'all'
  | 'pvc'
  | 'metales'
  | 'electrico-bombeo'
  | 'contraincendios'
  | 'pegamentos';

export interface CatalogLine {
  id: string;
  category: Exclude<CategoryId, 'all'>;
  tag: string;
  title: string;
  checklistLabel: string;
  summary: string;
  specs: string;
  pack: string;
  apps: string;
  image: string;
}

export interface FeaturedProduct {
  id: string;
  lineId: string;
  tabLabel: string;
  tag: string;
  title: string;
  desc: string;
  diameters: string;
  norm: string;
  pack: string;
  image: string;
}

export const WHATSAPP_NUMBER = '593987848653';
export const CONTACT_PHONES_DISPLAY = '098 784 8653 / 095 874 2705';
export const CONTACT_PHONES_DOT = '098 784 8653 · 095 874 2705';
export const CONTACT_EMAIL = 'instalferrisas@gmail.com';

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrD80FtN6pMYGyGuLhE3f9x6yLE9aaylDXoOVxhwPD9o5jPN2feDafgEYqJp7Q1v_oAiNe900xWRvTuhkHMGJNkGmpNVXBk1E3JMcs3p05C-PGEe0FfyURYWZBBB9pyIpI1Q95TE3BIkgXDEM1dyE72B5xBGx2nFZytLkFyg73eNQSK-iw-5uBsJGOu3f_Pz3zToE4cZGNQDU7tW2j7xUJQrjBfxnHKrYQeDzbgJOGSgQPgqpeIu-h2L';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Todas las líneas' },
  { id: 'pvc', label: 'Tubería PVC' },
  { id: 'metales', label: 'Acero, Cobre y Termofusión' },
  { id: 'electrico-bombeo', label: 'Eléctrico y Bombeo' },
  { id: 'contraincendios', label: 'Contra Incendios' },
  { id: 'pegamentos', label: 'Pegamentos y Selladores' },
];

export const CATALOG_LINES: CatalogLine[] = [
  {
    id: 'pvc-sch40',
    category: 'pvc',
    tag: 'PVC · ALTA PRESIÓN',
    title: 'Tubería y Accesorios PVC SCH-40',
    checklistLabel: 'Tubería y Accesorios PVC SCH-40',
    summary:
      'Conducción hidráulica de alta resistencia: codos, tees, neplos, uniones y tubería cédula 40.',
    specs: 'Ø 1/2" hasta 8" · Norma ASTM D-1785',
    pack: 'Tubo 6 m / Cajas por unidad mayorista',
    apps: 'Redes de agua potable a presión, plantas industriales, sistemas de bombeo y acometidas comerciales.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCpYZiXpaYdeEd7lJpb-eZhV-IFawAZVYg_OJ3TpxMvQTDsGSVrG16Q0pBZ9AEqmOTmnlejylCVJi1k2aDATNec9NF3VQKQwC26b7x8HjbtQgrFLpgzsXL2aHl5MW0uu0Hws8DV7qOJr4m6zYvJan6nU8FjRjhzGaExQrxSkFb1G1LplJraNG3br3cI_3prFgUXB-OSJc7qzm6Tab4FX1TjNrVuXZOyq_Ku_cKBCG9QNFg',
  },
  {
    id: 'pvc-milimetros',
    category: 'pvc',
    tag: 'PVC · LÍNEA MÉTRICA',
    title: 'Tubería y Accesorios PVC Milimétricos',
    checklistLabel: 'Tubería y Accesorios PVC Milimétricos',
    summary:
      'Accesorios y válvulas de unión universal en milímetros para conducción agrícola e industrial.',
    specs: 'Ø 20 mm hasta 110 mm · PN10 / PN16',
    pack: 'Atados y cajas surtidas para exhibición',
    apps: 'Sistemas de riego tecnificado, piscinas, tratamiento de agua y conducciones químicas.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCz7y0qjai05_7U8BjGWBWBQQE0PERufkFy4Wec62Q8lFXsJSkY-8clMzydNMeFOI0_6EAkUugpQe-AhEZIEZanZ7x989UNnhXt_ukO27ZBar6mV8G8R84A359-r_fasIpGY2hedqASe5slXprEosadBq-PyVxLu1XXC48tWFiipXy4jvG0hW3mTUg_7-IldYuXkc7DQkgwMOz-038JJoa6JhrOgLUO2BooZTh9sj75vc-qKGyvDQ',
  },
  {
    id: 'pvc-roscados',
    category: 'pvc',
    tag: 'PVC · ROSCADO',
    title: 'Tubería y Accesorios PVC Roscados',
    checklistLabel: 'Tubería y Accesorios PVC Roscados',
    summary:
      'Línea roscada de fácil acople y desmontaje para instalaciones hidráulicas y redes auxiliares.',
    specs: 'Ø 1/2" hasta 4" · Rosca NPT estándar',
    pack: 'Paquetes de 10 y 25 unidades',
    apps: 'Conexiones desmontables, bajantes, sistemas de presión media y mantenimiento rápido.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxW7KrH--0By0kCDux6ro_CIiE3oOQm987Z8NjX_UKpfdV_wcE5F7PiiEJmez_l32fNrrtxPpsWDdadOZsLS77GMktPMUg4o0HD1G1dE-zdzgBUeHDzVubyGAvbQGPAn1KXS68IP6x89ME4j0jp7S2D1p9E2j1gqkhlX-Eodg6hkZJqUbjiQw3B693P-1FOoy6h05wryFNOiuM6erAAcfvI-r5HM6YoZu3LhkNHlBVJVOpo0A',
  },
  {
    id: 'contraincendios',
    category: 'contraincendios',
    tag: 'PROTECCIÓN · CERTIFICADA',
    title: 'Sistemas y Accesorios Contra Incendios',
    checklistLabel: 'Sistemas y Accesorios Contra Incendios',
    summary:
      'Válvulas OS&Y, rociadores, gabinetes, codos ranurados y manómetros para redes contra incendio.',
    specs: 'Ø 1" hasta 8" · Ranurado y bridado UL/FM',
    pack: 'Suministro por proyecto o reposición ferretera',
    apps: 'Edificios comerciales, bodegas industriales, estacionamientos y centros logísticos.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA3gwbjFNIGWLaO_9clCvYvKGy2TWgM3I1szHnYVR1VeBv1C-1-Y9hm_T6UVt1Bu9y75TbR27tHhVPLiSAWTblK7oNdeDiGgMV4iMlgaQhkeQJBqPOGSBOTCvLTewYZ0zftM4JQJOp6Y87HeUqPvedqfgoBOaJZ6ZMQhkjrn816JdKk0DTUleH4gkKt39qquxUs_7fidJiqx67r-Uozz8u4t2m7iL3rxezsXxXA2b9nG2zqzb4YNno',
  },
  {
    id: 'desague-sanitario',
    category: 'pvc',
    tag: 'PVC · SANITARIO Y PLUVIAL',
    title: 'Tubería y Accesorios para Desagüe',
    checklistLabel: 'Tubería y Accesorios para Desagüe',
    summary:
      'Tubería sanitaria, sifones, yees y rejillas de alto flujo con respaldo de marcas líderes.',
    specs: 'Ø 50 mm hasta 160 mm · Serie sanitaria',
    pack: 'Tubos de 3 m y 6 m · Cajas mayoristas',
    apps: 'Evacuación sanitaria residencial y comercial, bajantes pluviales y ventilación.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBsVB9qttRyv24FDcLqyqeqF9FQWWZlVNFezxtMHPsDSZBGAcsWI2Bua1RLZkxmgbfjiXmkUenfeB8llO0Xe6pZtAhX93ikkbpFfdfUrx3zKFounyvKSlkyXzrA8OlZ0mxY2S3RXtFauxE8VSv7uuVJ5h0hCqJvEVd7gyaRRBPxKV-uUxqTl0xaQJlck70vQSRTvo2i8QV_7WZmkSnwjJrqwb6xiMlD52FK4C5MJshf7vr0DBHrSvw3Yw',
  },
  {
    id: 'termofusion',
    category: 'metales',
    tag: 'PPR · AGUA FRÍA Y CALIENTE',
    title: 'Tubería y Accesorios Termofusión',
    checklistLabel: 'Tubería y Accesorios Termofusión',
    summary:
      'Unión molecular hermética en polipropileno PPR con insertos metálicos para cero fugas.',
    specs: 'Ø 20 mm hasta 63 mm · PN20 / PN25',
    pack: 'Tubos de 4 m · Bolsas selladas de accesorios',
    apps: 'Instalaciones de agua caliente sanitaria, climatización y redes hospitalarias o hoteleras.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrA0qTTF_F8iG79emFwWVomMaPzMUCgr5-YxdK8odpbXHvzhlP5j77Kgf6oyQC83RtFyX5xHGFKkN8Mh0gXgi4HPboip1KfXtr-7Wu6SsZFx1_YJxlYwDdElX3LkvWPpirMOxMvh40qHpTMPSZ8qJ8T9Hyc9TC3l5ovO-zbgZd-fr8PmBNSlt1hAASRu1nCxQLfqmtmzKGCVUXjQhJWKXw3qcZlRdLDPlqD6JUKXGybFWPVm',
  },
  {
    id: 'hidrinox',
    category: 'metales',
    tag: 'ACERO INOXIDABLE · PRESS-FIT',
    title: 'Tubería y Accesorios Hidrinox',
    checklistLabel: 'Tubería y Accesorios Hidrinox',
    summary:
      'Acero inoxidable de alta durabilidad con sistema de acople rápido e higiénico.',
    specs: 'Ø 15 mm hasta 54 mm · AISI 304 / 316L',
    pack: 'Barras de 6 m · Empaque unitario protegido',
    apps: 'Industria alimenticia, farmacéutica, agua potable de alta exigencia y líneas visibles.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAmdjSx-EXJpotUOB1GRHQhphWjmNqxtkgiPaMPgv0hYRbhrgonIoNQlueMi8_-E2_0FW3JfxLSSe2tztYeyHx4OBxd_XtE5RwKkaQ6-nCgfzXcHeo5u6c4PcVzUjeARMXCK9gL7p2oiz_6dN8eQ_lrwWKXwwU3Wc7P92gl2eh8VuP5re04lh3ZcCXD1rNmBw56-4NHSm_Sjf-lPtryD4Pvu0qld5SCC34E187SuJs5V40ialf9Ag',
  },
  {
    id: 'cobre',
    category: 'metales',
    tag: 'COBRE · CLIMATIZACIÓN Y GAS',
    title: 'Tubería y Accesorios de Cobre',
    checklistLabel: 'Tubería y Accesorios de Cobre',
    summary:
      'Tubería rígida, rollos flexibles y accesorios soldables de cobre para alta temperatura y gas.',
    specs: 'Ø 1/4" hasta 2 1/8" · Tipo L y K',
    pack: 'Rollos de 15 m y tramos rígidos de 6 m',
    apps: 'Redes de gas GLP/GN, refrigeración comercial, aire acondicionado y agua caliente.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrCe5W5C4qsEoa8PLTXXmFTiSOpE7ps0VLFLn6mx7e6CNAsyl5W1tJrGlGh8tvYmpdI1OchNFD5rBZEUekwYeQ7ZJ-D9qfUTjH3obJlvErq3542mlizM3LvRnK2Gu5WNLDxkcGi-_p9rixKgHfTj3G3_WgPPZYeXoaMP_r3ZQuAWjjsHGG3Unb0bY7HChSk__T29aMn81lxdLvLMHJWKu2e7jLDCrlYk4C4dPK5Zd4ORXrh7SRifdQ',
  },
  {
    id: 'pegamentos-selladores',
    category: 'pegamentos',
    tag: 'QUÍMICOS · ADHESIVOS Y CINTAS',
    title: 'Pegamentos, Selladores y Cintas Técnicas',
    checklistLabel: 'Pegamentos, Selladores y Cintas Técnicas',
    summary:
      'Soldadura líquida para PVC/CPVC (Weld-On, Kalipega, Polipega), formadores de empaque y teflón.',
    specs: 'Presentaciones 1/32 gl hasta 1 gl · Cintas PTFE',
    pack: 'Cajas de 12 y 24 unidades para mostrador',
    apps: 'Unión garantizada de tuberías PVC, sellado de roscas metálicas y mantenimiento automotriz/industrial.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAggaIYSC-sHD7NKNSUy355foVL-DFO16-OytZRc4m4YHrUqi7jqjoZHFm8mgykOK3tT7nm6oQTX-l5d8xGtIIsoQF_0mtIpMpaSGwtYIQHXFOUEwf4CiKYvvMNIAOBBxiFbG2FrLMeLKW4G0T-V76JsaUtaHqF1yKIHjA_vrcmlBtqS_T8EHmx8UC-SZoYPS0yAhdFdozSEoxLw5WXV7JxFxDC5u_PF6CzMgjBll83encN9viUI5-TVvHIoUQ',
  },
  {
    id: 'acero-carbon',
    category: 'metales',
    tag: 'CATÁLOGO · ACERO S/C',
    title: 'Tubería de Acero al Carbón S/C y Soldables',
    checklistLabel: 'Tubería de Acero al Carbón S/C',
    summary:
      'Tubería negra sin costura, codos y reducciones concéntricas para soldar de uso estructural e industrial.',
    specs: 'Ø 1/2" hasta 12" · SCH-40 / SCH-80',
    pack: 'Tramos de 6 m · Despacho por lote o unidad',
    apps: 'Líneas de vapor, aire comprimido, redes contra incendio principales y estructuras.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB4tIYACQu2PMZmaNqgL6pADjfET7bh_I4s0aclIYXH7sy5sP3NjWPT9ln4FVMO3noF2WSnwlHDnyTgcXOfV7eV43odKyclRK-gurpdzaoFxdJes56jblraAbe5UmJE9xUygVaMOP4zIYKpnvnQD5D08Lw5BnoNjuYNfnsjHyMKTsHPDzhEwAnjR7hpmdxp9IZxatSv4lu_96hSX4a1U6VdNRM065sfOHq9Y9LpciXglN-jD5E',
  },
  {
    id: 'conduit-emt',
    category: 'electrico-bombeo',
    tag: 'CATÁLOGO · ELÉCTRICO',
    title: 'Tubería y Accesorios Conduit y EMT',
    checklistLabel: 'Tubería y Accesorios Conduit y EMT',
    summary:
      'Canalización eléctrica galvanizada con conectores, uniones, curvas y cajas de paso.',
    specs: 'Ø 1/2" hasta 4" · Acero galvanizado UL',
    pack: 'Tramos de 3 m · Cajas de conectores x 50 u.',
    apps: 'Instalaciones eléctricas comerciales, naves industriales, tableros y bandejas.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB-CyAMg0ksEaqaRM63ZPs9orzwTMXNvyDquAdXmKIQlrQfF1v8P98UhaK6IgVL4TQ_gEqMzwAeOmQxSvcrbaq8NthjrTPqKcj77N-amvGnniiKhae1ERM_kCHCpSbVMqW2eugLRxfKNrff1E9Y8-lcPgj5spMFJALcX2gNKTmLBQQl6gbEg3zrvNzJfjdZH-wnzLc6S70PkOzNXjhHiqvsCCaaUU7kYP_-rlswpHkMr8fD',
  },
  {
    id: 'bombeo-mangueras',
    category: 'electrico-bombeo',
    tag: 'CATÁLOGO · BOMBEO Y FLEX',
    title: 'Equipos de Bombeo, Mangueras Flex y Abrazaderas',
    checklistLabel: 'Equipos de Bombeo y Mangueras Flex',
    summary:
      'Bombas sumergibles y multietápicas, mangueras flexibles eléctricas/Plastigama y abrazaderas acero inox.',
    specs: '0.5 HP hasta 15 HP · Abrazaderas Titan y A/I',
    pack: 'Equipos por unidad · Rollos de 50 m y 100 m',
    apps: 'Cisternas, edificios, riego agrícola, sujeción industrial y cableado protegido.',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrArt-yNPqqbwcu3fnUrTTq22dWjv5u1OOjMHsUpLiQ1jRGJRhYw-V1TdLXSFYBtzYfN8UsaEyM8a9mLLb2MLA3mrJB3lt3Y_H_s-Lmx3tsRYCk1mGb7aV5Jkc1m9-7A4gv1oX61Uo0mU10VOguSgF71bVuu0tTvy1BYBLIF8sg1KgH-n91DX_UQBLRcKhcorP9bNv9R7vcGUpvknWEk_KrjUwVHxzrh0Pu8jpx8L2puB3K1Q9IaHwpNiA',
  },
];

export const FEATURED_PRODUCTS: FeaturedProduct[] = [
  {
    id: 'featured-pvc-sch40',
    lineId: 'pvc-sch40',
    tabLabel: 'PVC SCH-40',
    tag: 'PVC · ALTA PRESIÓN',
    title: 'Tubería y Accesorios PVC SCH-40',
    desc: 'Línea de alta rotación para ferreterías y contratistas. Incluye tubería cédula 40, codos de 90° y 45°, tees, neplos, uniones universales y tapones de alta resistencia a presión.',
    diameters: 'Ø 1/2" hasta 8"',
    norm: 'ASTM D-1785',
    pack: 'Tubos 6 m / Cajas',
    image: CATALOG_LINES[0].image,
  },
  {
    id: 'featured-contraincendios',
    lineId: 'contraincendios',
    tabLabel: 'Contra Incendios',
    tag: 'PROTECCIÓN · CERTIFICADA',
    title: 'Sistemas y Accesorios Contra Incendios',
    desc: 'Equipos y accesorios certificados para redes húmedas y secas: válvulas OS&Y, gabinetes, rociadores, codos ranurados, manómetros y acoples de alta seguridad.',
    diameters: 'Ø 1" hasta 8"',
    norm: 'Ranurado UL/FM',
    pack: 'Por proyecto o unidad',
    image: CATALOG_LINES[3].image,
  },
  {
    id: 'featured-acero-carbon',
    lineId: 'acero-carbon',
    tabLabel: 'Acero al Carbón S/C',
    tag: 'CATÁLOGO · ACERO S/C',
    title: 'Tubería de Acero al Carbón S/C y Soldables',
    desc: 'Tubería negra sin costura, codos y reducciones concéntricas para soldar, diseñada para redes industriales de vapor, aire comprimido y alta presión.',
    diameters: 'Ø 1/2" hasta 12"',
    norm: 'SCH-40 / SCH-80',
    pack: 'Tramos 6 m / Lote',
    image: CATALOG_LINES[9].image,
  },
];

export const CITIES = [
  'Quito',
  'Guayaquil',
  'Cuenca',
  'Ambato',
  'Santo Domingo',
  'Otra ciudad del país',
] as const;

export const PRIORITY_OPTIONS = [
  { value: 'Despacho inmediato (24h)', label: 'Despacho inmediato' },
  { value: 'Reposición programada', label: 'Reposición semanal' },
  { value: 'Lista de precios distribuidor', label: 'Lista de precios' },
] as const;

export function buildCatalogWhatsAppUrl(storeName: string, lines: CatalogLine[]): string {
  const store = storeName.trim();
  const header = store
    ? `Hola INSTALFERRI S.A.S., soy ${store}. Solicito cotización mayorista para:`
    : 'Hola INSTALFERRI S.A.S., solicito cotización mayorista para:';
  const itemsText = lines.length
    ? lines.map((item, idx) => `${idx + 1}. ${item.title}`).join('\n')
    : 'Catálogo general de distribuidores';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`${header}\n${itemsText}`)}`;
}

export function buildQuickQuoteMessage(params: {
  company: string;
  ruc: string;
  city: string;
  phone: string;
  priority: string;
  selectedLabels: string[];
  notes: string;
}): string {
  const { company, ruc, city, phone, priority, selectedLabels, notes } = params;
  return [
    'Hola INSTALFERRI S.A.S., solicito cotización mayorista:',
    `• Empresa/Ferretería: ${company.trim() || 'No especificada'}`,
    ruc.trim() ? `• RUC: ${ruc.trim()}` : null,
    `• Ciudad: ${city}`,
    phone.trim() ? `• Contacto: ${phone.trim()}` : null,
    `• Modalidad: ${priority}`,
    `• Líneas: ${selectedLabels.length ? selectedLabels.join(', ') : 'Catálogo general'}`,
    notes.trim() ? `• Detalle: ${notes.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');
}
