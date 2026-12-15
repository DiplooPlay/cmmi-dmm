export interface InstrumentItem {
	code: string;
	text: string;
}

export interface InstrumentDimension {
	id: string;
	shortName: string;
	name: string;
	frameworkRef: string;
	gapDiagnosis: string;
	quickWins: string;
	structuralActions: string;
	deliverable: string;
	kpi: string;
	owner: string;
	items: InstrumentItem[];
}

export interface MaturityLevelInfo {
	level: number;
	min: number;
	max: number;
	shortLabel: string;
	name: string;
	badgeColor: string;
	boxClass: string;
	barColor: string;
}

export interface GapSeverityInfo {
	label: string;
	badgeClass: string;
	borderClass: string;
	horizon: string;
}

export const LIKERT_LABELS = [
	'Inicial',
	'Desarrollo',
	'Definido',
	'Gestionado',
	'Optimizado',
] as const;

export const DIMENSIONS: InstrumentDimension[] = [
	{
		id: 'D1',
		shortName: 'Estrategia',
		name: 'Dimensión 1: Estrategia, Liderazgo y Gobernanza',
		frameworkRef: 'DMM: Data Management Strategy & Governance',
		gapDiagnosis: 'Falta de plan TI y dueños del dato; decisiones reactivas centralizadas en gerencia.',
		quickWins: 'Definir matriz RACI de dueños del dato y políticas operativas escritas.',
		structuralActions: 'Plan Anual de TI con presupuesto y comité mensual de seguimiento.',
		deliverable: 'Política de Gobierno de Datos y Plan TI Anual',
		kpi: '% de cumplimiento del Plan TI',
		owner: 'Gerencia / Administración',
		items: [
			{ code: '1.1', text: 'La empresa cuenta con un plan formal y presupuesto anual destinado a mejorar su tecnología y sistemas de gestión.' },
			{ code: '1.2', text: 'Las decisiones sobre compras de maquinaria, software o cambios operativos se basan en objetivos planificados y reportes históricos, no solo en urgencias diarias.' },
			{ code: '1.3', text: 'Existen políticas y procedimientos claros que permiten que la empresa opere con normalidad si el dueño o administrador se ausenta.' },
			{ code: '1.4', text: 'Se han asignado responsables formales (dueños del dato) encargados de velar por la exactitud de la información de clientes, inventarios y pedidos.' },
			{ code: '1.5', text: 'La gerencia promueve activamente el uso de herramientas digitales para controlar costos, tiempos de entrega y márgenes de ganancia.' },
		],
	},
	{
		id: 'D2',
		shortName: 'Procesos',
		name: 'Dimensión 2: Procesos y Operaciones (Pedidos y Taller)',
		frameworkRef: 'CMMI: Process Mgmt, Configuration Mgmt & PPQA',
		gapDiagnosis: 'Ruptura digital por órdenes en papel y cambios verbales post-pago que generan retrabajos.',
		quickWins: 'Formato único de despiece y control de versiones (OP-v1/v2) que anule planos previos.',
		structuralActions: 'Orden digital automática tras validación en Caja, seguimiento QR y checklist PPQA.',
		deliverable: 'Flujo OP Versionado + Checklist PPQA',
		kpi: 'Tasa de retrabajos por 100 órdenes',
		owner: 'Jefe de Taller / Operaciones',
		items: [
			{ code: '2.1', text: 'La recepción de listas de despiece y medidas (mostrador o WhatsApp) sigue un formato único estandarizado que valida espesores, vetas y tapacantos en origen.' },
			{ code: '2.2', text: 'La confirmación de pago en caja genera automáticamente una orden digital hacia el taller sin depender de avisos verbales o sellos manuales.' },
			{ code: '2.3', text: 'Existe un control de versiones formal cuando un cliente modifica medidas después de pagar, bloqueando automáticamente el plano anterior en el taller.' },
			{ code: '2.4', text: 'El avance del corte, enchapado y empaque se registra en tiempo real en un sistema (pantalla o código QR/barras) en lugar de tachar hojas de papel.' },
			{ code: '2.5', text: 'Se aplica un checklist digital de control de calidad previo al empaque para detectar errores de medida, astillamiento o tapacanto mal adherido antes de entregar.' },
		],
	},
	{
		id: 'D3',
		shortName: 'Tecnología',
		name: 'Dimensión 3: Tecnología, Infraestructura y Ciberseguridad',
		frameworkRef: 'DMM: Platform, Architecture & Security',
		gapDiagnosis: 'PC monopuesto (SQLite local) y herramientas aisladas sin respaldos ni control de accesos.',
		quickWins: 'Backups automáticos diarios (3-2-1), antivirus, control de USB y usuarios por rol.',
		structuralActions: 'Arquitectura cliente-servidor/nube conectando mostrador, almacén, taller y optimizador.',
		deliverable: 'Arquitectura Red/Nube + Política de Backups',
		kpi: 'Disponibilidad (%) y éxito en restauración',
		owner: 'Responsable de TI / Soporte',
		items: [
			{ code: '3.1', text: 'El software de optimización de cortes (ej. CutList Optimizer) está integrado con el sistema de ventas e inventario sin necesidad de re-digitar piezas.' },
			{ code: '3.2', text: 'El taller de producción y el almacén cuentan con dispositivos (PC, tablet o lector) conectados en red para consultar órdenes vigentes y stock.' },
			{ code: '3.3', text: 'La base de datos del negocio se aloja en un servidor seguro o en la nube, evitando depender de una única computadora local.' },
			{ code: '3.4', text: 'Se ejecutan copias de seguridad (backups) automáticas y periódicas de pedidos, planos de corte y registros financieros con pruebas de restauración.' },
			{ code: '3.5', text: 'Cada trabajador accede a los sistemas con su propio usuario y permisos según rol, aplicando medidas básicas de ciberseguridad (antivirus y control de USB en taller).' },
		],
	},
	{
		id: 'D4',
		shortName: 'Personas',
		name: 'Dimensión 4: Personas, Cultura y Gestión del Conocimiento',
		frameworkRef: 'CMMI: Organizational Training & Cultural Readiness',
		gapDiagnosis: 'Conocimiento tácito concentrado en pocos operarios; dependencia crítica ante ausencias.',
		quickWins: 'Guías de ubicación de racks/retazos y talleres prácticos de uso del sistema.',
		structuralActions: 'Programa semestral de capacitación CMMI y metas vinculadas a reducción de mermas.',
		deliverable: 'Manual Operativo + Plan de Capacitación',
		kpi: '% de adopción del sistema',
		owner: 'Administración / Jefatura de Planta',
		items: [
			{ code: '4.1', text: 'Los operarios de seccionadora y enchapadora cuentan con competencias digitales suficientes para operar terminales o pantallas de trabajo.' },
			{ code: '4.2', text: 'El conocimiento sobre ubicación de tableros, manejo de retazos y criterios técnicos de corte está documentado y no depende solo de la memoria de un operario.' },
			{ code: '4.3', text: 'Se brinda capacitación periódica al personal de mostrador, almacén y taller sobre herramientas digitales y estándares de registro de datos.' },
			{ code: '4.4', text: 'El equipo muestra apertura a adoptar nuevos procedimientos digitales sin resistirse ni volver a registros informales en papel o cuadernos.' },
			{ code: '4.5', text: 'Existen metas claras o seguimiento de desempeño del equipo vinculados a la reducción de errores de corte, mermas y tiempos de retrabajo.' },
		],
	},
	{
		id: 'D5',
		shortName: 'Datos',
		name: 'Dimensión 5: Datos, Inventarios y Analítica',
		frameworkRef: 'DMM: Data Quality & Data Operations',
		gapDiagnosis: 'Sin catálogo maestro ni descargo automático; pérdida silenciosa de retazos y mermas ocultas.',
		quickWins: 'Codificar Catálogo Maestro de SKUs, rotular retazos y hacer conciliaciones quincenales.',
		structuralActions: 'Descargo automático por pedido, alertas de stock mínimo y tablero de mermas.',
		deliverable: 'Catálogo Maestro SKU + Tablero KPI',
		kpi: 'Exactitud de inventario (ERI > 98%) y % merma',
		owner: 'Almacén / Analista de Datos',
		items: [
			{ code: '5.1', text: 'Todos los tableros, colores, texturas, espesores y rollos de tapacanto están codificados en un catálogo maestro único y sin duplicidades.' },
			{ code: '5.2', text: 'El sistema descuenta automáticamente el stock de planchas y metros de tapacanto al confirmar o finalizar cada pedido, con alertas de stock mínimo.' },
			{ code: '5.3', text: 'Los retazos útiles se miden, rotulan y registran en un inventario digital para reasignarlos o venderlos en futuros proyectos.' },
			{ code: '5.4', text: 'Se registran las piezas defectuosas y mermas tipificando su causa raíz (falla de máquina, tablero dañado, error humano) para calcular KPIs de desperdicio.' },
			{ code: '5.5', text: 'Se realizan conciliaciones periódicas entre el inventario físico de almacén y los saldos del sistema para asegurar la exactitud e integridad de los datos.' },
		],
	},
	{
		id: 'D6',
		shortName: 'Experiencia',
		name: 'Dimensión 6: Experiencia y Servicios al Cliente',
		frameworkRef: 'Trazabilidad Omnicanal y Postventa',
		gapDiagnosis: 'Sin visibilidad de estado ni conformidad documentada; conciliación manual de pagos digitales.',
		quickWins: 'Catálogo digital, registro de N° operación Yape/Plin y Acta de Conformidad en entrega.',
		structuralActions: 'Notificaciones automáticas por WhatsApp Business y registro digital de reclamos.',
		deliverable: 'Catálogo Digital + Notificaciones + Acta',
		kpi: 'Entregas a tiempo (OTIF %) y tasa de reclamos',
		owner: 'Área Comercial / Atención al Cliente',
		items: [
			{ code: '6.1', text: 'Los clientes (carpinteros y público) pueden consultar un catálogo digital actualizado de colores, texturas y tapacantos antes de cotizar.' },
			{ code: '6.2', text: 'El cliente recibe una cotización formal detallada (plano de aprovechamiento, cantidad de planchas, metros de tapacanto e importe) antes de pagar.' },
			{ code: '6.3', text: 'Los pagos por billeteras digitales (Yape/Plin) o transferencias se concilian con número de operación registrado en sistema y comprobante electrónico formal.' },
			{ code: '6.4', text: 'El cliente recibe notificaciones automáticas (WhatsApp o SMS) sobre el avance de su pedido y la confirmación de que está listo para recojo.' },
			{ code: '6.5', text: 'Los paquetes se entregan rotulados por proyecto con Acta de Conformidad firmada y existe un registro estructurado de reclamos o garantías.' },
		],
	},
];

export const MATURITY_LEVELS: MaturityLevelInfo[] = [
	{
		level: 1,
		min: 1.0,
		max: 1.80,
		shortLabel: 'Nivel 1 · Inicial',
		name: 'Nivel 1: Inicial (Ad-hoc)',
		badgeColor: 'bg-red-50 text-red-800 border-red-200',
		boxClass: 'bg-red-50/50 border-red-200',
		barColor: 'bg-red-500',
	},
	{
		level: 2,
		min: 1.81,
		max: 2.60,
		shortLabel: 'Nivel 2 · Gestionado',
		name: 'Nivel 2: En Desarrollo / Gestionado',
		badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
		boxClass: 'bg-amber-50/50 border-amber-200',
		barColor: 'bg-amber-500',
	},
	{
		level: 3,
		min: 2.61,
		max: 3.40,
		shortLabel: 'Nivel 3 · Definido',
		name: 'Nivel 3: Definido',
		badgeColor: 'bg-yellow-50 text-yellow-800 border-yellow-200',
		boxClass: 'bg-yellow-50/50 border-yellow-200',
		barColor: 'bg-yellow-500',
	},
	{
		level: 4,
		min: 3.41,
		max: 4.20,
		shortLabel: 'Nivel 4 · Cuantitativo',
		name: 'Nivel 4: Cuantitativamente Gestionado',
		badgeColor: 'bg-neutral-100 text-neutral-800 border-neutral-300',
		boxClass: 'bg-neutral-50 border-neutral-300',
		barColor: 'bg-neutral-700',
	},
	{
		level: 5,
		min: 4.21,
		max: 5.00,
		shortLabel: 'Nivel 5 · Optimizado',
		name: 'Nivel 5: Optimizado',
		badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
		boxClass: 'bg-emerald-50/50 border-emerald-200',
		barColor: 'bg-emerald-600',
	},
];

export const FERZUR_AS_IS_SCORES: Record<string, number> = {
	'1.1': 1, '1.2': 1, '1.3': 1, '1.4': 1, '1.5': 1,
	'2.1': 1, '2.2': 1, '2.3': 1, '2.4': 1, '2.5': 1,
	'3.1': 2, '3.2': 2, '3.3': 2, '3.4': 2, '3.5': 2,
	'4.1': 1, '4.2': 1, '4.3': 1, '4.4': 1, '4.5': 1,
	'5.1': 1, '5.2': 1, '5.3': 1, '5.4': 1, '5.5': 1,
	'6.1': 2, '6.2': 2, '6.3': 2, '6.4': 2, '6.5': 2,
};

export const FERZUR_AS_IS_EVIDENCES: Record<string, string> = {
	D1: 'Decisiones centralizadas en gerencia; sin plan anual de TI ni responsables formales de datos.',
	D2: 'Ruptura digital por órdenes en papel; modificaciones post-pago comunicadas verbalmente al taller.',
	D3: 'Uso aislado de CutList Optimizer y base local SQLite monopuesto sin backups automáticos.',
	D4: 'Dependencia de la memoria de operarios clave ("cultura de héroes") para ubicar tableros y retazos.',
	D5: 'Sin catálogo maestro único, sin descargo automático de stock ni registro tipificado de mermas.',
	D6: 'Cotizaciones básicas en mostrador y pagos Yape/Plin sin trazabilidad automática ni notificaciones.',
};

export function getMaturityLevel(score: number): MaturityLevelInfo | null {
	if (!score || score < 1) return null;
	return MATURITY_LEVELS.find((l) => score >= l.min && score <= l.max) || MATURITY_LEVELS[0];
}

export function getGapSeverity(gap: number): GapSeverityInfo {
	if (gap <= 0) {
		return {
			label: 'Meta Alcanzada',
			badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
			borderClass: 'border-l-emerald-600',
			horizon: 'Mejora continua',
		};
	}
	if (gap <= 0.8) {
		return {
			label: 'Brecha Baja',
			badgeClass: 'bg-yellow-50 text-yellow-800 border-yellow-200',
			borderClass: 'border-l-yellow-500',
			horizon: '1 – 3 meses',
		};
	}
	if (gap <= 1.8) {
		return {
			label: 'Brecha Alta',
			badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
			borderClass: 'border-l-amber-500',
			horizon: '3 – 6 meses',
		};
	}
	return {
		label: 'Brecha Crítica',
		badgeClass: 'bg-red-50 text-red-800 border-red-200',
		borderClass: 'border-l-red-600',
		horizon: '6 – 9 meses',
	};
}
