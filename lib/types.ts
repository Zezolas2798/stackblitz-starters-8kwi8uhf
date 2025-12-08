// lib/types.ts

// ========= 1. ENTIDADES DO BANCO DE DADOS =========

export interface Cliente {
  id: string;
  nome_cliente: string;
}

export interface TipoReceita {
  id: string;
  nome: string;
}

export interface AnvisaAlergenico {
  id: number;
  nome: string;
}

export interface IngredienteAlergenico {
  id?: string;
  ingrediente_id: string;
  alergenico_id: number;
  contem: boolean;
  contem_derivado: boolean;
  anvisa_alergenicos?: { nome: string };
}

export type TipoIngrediente = 'SIMPLES' | 'COMPOSTO' | 'ADITIVO';

export interface AnvisaFuncaoAditivo {
  id: number;
  nome: string;
}

export interface Ingrediente {
  id: string;
  cliente_id: string | null;
  created_at?: string;
  nome: string;
  tipo_ingrediente: TipoIngrediente;
  declaracao_ingredientes_fornecedor: string | null;
  funcao_aditivo: string | null;
  ins_code: string | null;
  
  // Campos de Medida
  peso_unitario_g: number | null; // USADO PARA O CÁLCULO DE UNIDADES
  fonte: string | null;
  
  // Nutrientes
  contem_gluten: boolean;
  energia_kcal: number | null;
  carboidrato_g: number | null;
  acucar_total_g: number | null;
  acucar_adicionado_g: number | null;
  proteina_g: number | null;
  lipideos_g: number | null;
  gordura_saturada_g: number | null;
  gordura_trans_g: number | null;
  fibra_alimentar_g: number | null;
  sodio_mg: number | null;
  gordura_mono_g: number | null;
  gordura_poli_g: number | null;
  colesterol_mg: number | null;
  poliois_totais_g: number | null;
  amido_g: number | null;
  lactose_g: number | null;
  galactose_g: number | null;
  eritritol_g: number | null;
  manitol_g: number | null;
  sorbitol_g: number | null;
  xilitol_g: number | null;
  maltitol_g: number | null;
  vitamina_a_mcg: number | null;
  vitamina_d_mcg: number | null;
  vitamina_e_mg: number | null;
  vitamina_k_mcg: number | null;
  vitamina_c_mg: number | null;
  vitamina_b1_mg: number | null;
  vitamina_b2_mg: number | null;
  vitamina_b3_mg: number | null;
  vitamina_b5_mg: number | null;
  vitamina_b6_mg: number | null;
  vitamina_b7_mcg: number | null;
  vitamina_b9_mcg: number | null;
  vitamina_b12_mcg: number | null;
  calcio_mg: number | null;
  cloreto_mg: number | null;
  cobre_mcg: number | null;
  cromo_mcg: number | null;
  ferro_mg: number | null;
  fluor_mg: number | null;
  fosforo_mg: number | null;
  iodo_mcg: number | null;
  magnesio_mg: number | null;
  manganes_mg: number | null;
  molibdenio_mcg: number | null;
  potassio_mg: number | null;
  selenio_mcg: number | null;
  zinco_mg: number | null;
}

export interface AnvisaCategoria {
  id: number;
  grupo_anvisa: string;
  nome_produto: string;
  porcao_referencia_g_ml: number;
  medida_caseira_sugerida: string;
  tipo_calculo: 'TAL_COMO_EXPOSTO' | 'PRONTO_PARA_CONSUMO';
}

export interface AnvisaGrupoPopulacional {
  id: string;
  nome: string;
  descricao: string | null;
  base_legal: string | null;
}

export interface PreparoProntoConsumo {
  adicionar: {
    ingrediente_id: string;
    quantidade_g: number;
  }[];
}

export interface Receita {
  id: string;
  cliente_id: string;
  anvisa_categoria_id: number | null;
  grupo_populacional_id: string | null;
  tipo_receita_id: string | null; // NOVO CAMPO
  nome: string;
  rendimento_total_g: number;
  peso_embalagem_g: number;
  modo_preparo: string | null;
  foto_url: string | null;
  porcao_final_g_ml: number;
  medida_caseira_nome: string | null; 
  medida_caseira_peso_g: number | null; 
  instrucoes_preparo_tabela: PreparoProntoConsumo | null;
  estado_alimento: 'solido' | 'liquido';
  risco_contaminacao_cruzada_ids: number[] | null; 
  area_painel_principal_cm2: number | null; 
  anvisa_categorias?: AnvisaCategoria;
  tipos_receita?: TipoReceita; // Join opcional
}

export interface ComposicaoReceita {
  id: string;
  receita_id: string;
  item_id: string; 
  item_type: 'ingrediente' | 'receita';
  peso_bruto_g: number;
  peso_liquido_g: number;
}

// ========= 3. TIPOS DE CÁLCULO =========

export interface DeclaracoesObrigatorias {
  lista_ingredientes: string | null; 
  alergenicos: string | null;
  contem_gluten: boolean;
  contem_lactose: boolean;
}

export interface InfoPorcao {
  porcao_g_ml: number; 
  medida_caseira_nome: string | null; 
  medida_caseira_quantidade: number | null; 
  total_porcoes_embalagem: string;
}

export type NutrientesFormatados = Record<string, string | null>;
export type PercentuaisVD = Record<string, string | null>;

export interface LupasFrontais {
  alto_em_acucar_adicionado: boolean;
  alto_em_gordura_saturada: boolean;
  alto_em_sodio: boolean;
}

export interface ResultadoCalculo {
  infoPorcao: InfoPorcao;
  por100g: NutrientesFormatados;
  porPorcao: NutrientesFormatados;
  percentualVD: PercentuaisVD;
  lupas: LupasFrontais;
  nutrientesCondicionais: string[];
  declaracoes: DeclaracoesObrigatorias; 
  alegacoes: string[]; 
}