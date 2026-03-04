import { useState, useEffect, useRef } from 'react';
import { motion, type Variants } from 'framer-motion';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import {
  Refrigerator,
  Bike,
  Cpu,
  Smartphone,
  Watch,
  Headphones,
  Camera,
  Speaker,
  ChevronRight,
  TrendingUp,
  Users,
  Package,
  Globe,
  Shield,
  Zap,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';

// ==================== DATA ====================

const breakevenData = [
  { membros: 0, opex: 80000, mrr: 0 },
  { membros: 50, opex: 80000, mrr: 20000 },
  { membros: 100, opex: 80000, mrr: 40000 },
  { membros: 150, opex: 80000, mrr: 60000 },
  { membros: 200, opex: 80000, mrr: 80000 },
  { membros: 250, opex: 80000, mrr: 100000 },
  { membros: 300, opex: 80000, mrr: 120000 },
  { membros: 400, opex: 80000, mrr: 160000 },
  { membros: 500, opex: 80000, mrr: 200000 },
];

const visionData = [
  { ano: 'Ano 1', receita: 2.5, label: 'R$ 2.5M' },
  { ano: 'Ano 2', receita: 15, label: 'R$ 15M' },
  { ano: 'Ano 3', receita: 50, label: 'R$ 50M ARR' },
];

const allocationData = [
  { name: 'Marketing B2B', value: 40, color: '#06b6d4' },
  { name: 'Tech/Plataforma', value: 30, color: '#8b5cf6' },
  { name: 'Operações China', value: 30, color: '#f97316' },
];

const products = [
  {
    icon: Refrigerator,
    name: 'Geladeira Side-by-Side',
    custo: 'R$ 8.000',
    preco: 'R$ 25.000',
    margem: '12%',
  },
  {
    icon: Bike,
    name: 'Moto Elétrica de Luxo',
    custo: 'R$ 15.000',
    preco: 'R$ 45.000',
    margem: '15%',
  },
  {
    icon: Cpu,
    name: 'Smart Gadgets',
    custo: 'R$ 500',
    preco: 'R$ 2.500',
    margem: '18%',
  },
  {
    icon: Smartphone,
    name: 'Smartphones Premium',
    custo: 'R$ 3.000',
    preco: 'R$ 10.000',
    margem: '10%',
  },
  {
    icon: Watch,
    name: 'Smartwatches',
    custo: 'R$ 800',
    preco: 'R$ 3.500',
    margem: '16%',
  },
  {
    icon: Headphones,
    name: 'Fones High-End',
    custo: 'R$ 600',
    preco: 'R$ 2.800',
    margem: '14%',
  },
  {
    icon: Camera,
    name: 'Câmeras Pro',
    custo: 'R$ 5.000',
    preco: 'R$ 18.000',
    margem: '11%',
  },
  {
    icon: Speaker,
    name: 'Sistemas de Som',
    custo: 'R$ 2.000',
    preco: 'R$ 8.000',
    margem: '13%',
  },
];

// ==================== ANIMATION VARIANTS ====================

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: 'easeOut' } 
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

// ==================== COMPONENTS ====================

function DotNavigation({ activeSlide, totalSlides, onDotClick }: { activeSlide: number; totalSlides: number; onDotClick: (index: number) => void }) {
  return (
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {Array.from({ length: totalSlides }).map((_, index) => (
        <button
          key={index}
          onClick={() => onDotClick(index)}
          className={`w-3 h-3 rounded-full transition-all duration-300 ${
            activeSlide === index
              ? 'bg-cyan-400 scale-125 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
              : 'bg-white/20 hover:bg-white/40'
          }`}
          aria-label={`Ir para slide ${index + 1}`}
        />
      ))}
    </div>
  );
}

function GlassCard({ children, className = '', hoverEffect = true }: { children: React.ReactNode; className?: string; hoverEffect?: boolean }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl ${
        hoverEffect ? 'transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]' : ''
      } ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent pointer-events-none" />
      {children}
    </div>
  );
}

function MetricCard({ value, label, subtitle }: { value: string; label: string; subtitle?: string }) {
  return (
    <motion.div variants={fadeInUp}>
      <GlassCard className="p-8 text-center h-full">
        <div className="text-sm uppercase tracking-widest text-cyan-400 font-medium mb-2">{label}</div>
        <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
          {value}
        </div>
        {subtitle && <div className="text-gray-400 text-xs leading-relaxed">{subtitle}</div>}
      </GlassCard>
    </motion.div>
  );
}

function ProductCard({ product }: { product: typeof products[0] }) {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = product.icon;

  return (
    <motion.div
      variants={fadeInUp}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative"
    >
      <GlassCard className="h-full p-6 flex flex-col items-center justify-center min-h-[200px]">
        <Icon className="w-16 h-16 text-cyan-400 mb-4" strokeWidth={1.5} />
        <h4 className="text-white font-medium text-center">{product.name}</h4>
        
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="absolute inset-0 bg-gradient-to-br from-gray-900/95 to-black/95 backdrop-blur-xl rounded-2xl p-4 flex flex-col justify-center items-center"
          >
            <div className="text-center space-y-2">
              <div className="text-xs text-gray-400">Custo China</div>
              <div className="text-lg font-semibold text-white">{product.custo}</div>
              <div className="text-xs text-gray-400 mt-2">Preço Brasil</div>
              <div className="text-lg font-semibold text-cyan-400">{product.preco}</div>
              <div className="pt-2 border-t border-white/10 mt-2">
                <div className="text-xs text-gray-400">Margem Prime Gate</div>
                <div className="text-xl font-bold text-green-400">{product.margem}</div>
              </div>
            </div>
          </motion.div>
        )}
      </GlassCard>
    </motion.div>
  );
}

// ==================== SLIDES ====================

function Slide1Hero() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 text-center px-6 max-w-5xl mx-auto"
      >
        <motion.div variants={fadeInUp} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-cyan-400">
            <Zap className="w-4 h-4" />
            Seed Round 2025
          </span>
        </motion.div>
        
        <motion.h1
          variants={fadeInUp}
          className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight"
        >
          Prime Gate
          <span className="block bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            Imports
          </span>
        </motion.h1>
        
        <motion.p
          variants={fadeInUp}
          className="text-xl md:text-2xl text-gray-300 mb-4 font-light"
        >
          O Clube da Importação Premium.
        </motion.p>
        
        <motion.p
          variants={fadeInUp}
          className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          O que o varejo tradicional ainda não descobriu, nós já embarcamos.
        </motion.p>
        
        <motion.div variants={fadeInUp} className="mt-12 flex justify-center">
          <div className="flex items-center gap-2 text-gray-500 text-sm">
            <span>Role para explorar</span>
            <ChevronRight className="w-4 h-4 animate-bounce" />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide2Market() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-900/10 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">O Mercado</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            O Vazio no Atacado Premium B2B
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A falta de curadoria e a exigência de volumes absurdos travam o crescimento de grandes empreendedores.
          </p>
        </motion.div>
        
        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <MetricCard
            value="Sem Oferta"
            label="Demanda Latente"
            subtitle="O mercado premium fracionado não existe no Brasil por falta de acesso direto, não por falta de compradores."
          />
          <MetricCard
            value="Milhões de CNPJs"
            label="Público-Alvo"
            subtitle="Foco em empresas que buscam importar para consumo próprio de alto padrão ou revenda com alta margem."
          />
          <MetricCard
            value="R$ 15 Milhões"
            label="Nossa Meta (Ano 1)"
            subtitle="Volume Bruto (GMV) movimentado apenas conectando essa demanda reprimida à fonte."
          />
        </motion.div>
        
        <motion.div variants={fadeInUp} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <GlassCard className="p-6" hoverEffect={false}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-red-500/20 flex items-center justify-center flex-shrink-0">
                <TrendingUp className="w-6 h-6 text-red-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2">A Barreira do Volume</h4>
                <p className="text-gray-400 text-sm">
                  Plataformas de atacado asiático exigem containers fechados (FCL) e não oferecem curadoria. 
                  Isso inviabiliza a importação direta para quem quer equipar redes de hotéis, dezenas de 
                  Airbnbs ou clínicas de alto padrão.
                </p>
              </div>
            </div>
          </GlassCard>
          
          <GlassCard className="p-6" hoverEffect={false}>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-green-400" />
              </div>
              <div>
                <h4 className="text-white font-semibold mb-3">O Nosso Oceano Azul</h4>
                <div className="space-y-3">
                  <p className="text-gray-400 text-sm">
                    Qualquer <span className="text-cyan-400 font-semibold">CNPJ é um cliente em potencial</span>. Nosso foco vai muito além de nichos. Atendemos desde o empresário que deseja importar eletroeletrônicos e gadgets exclusivos para suas casas de alto padrão.
                  </p>
                  <p className="text-gray-400 text-sm">
                    Até o empreendedor que importa 7 adegas de luxo (uma para uso próprio e 6 para revenda com <span className="text-cyan-400 font-semibold">margem máxima</span>). Nós suprimos a falta de oferta premium.
                  </p>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide3Solution() {
  const pillars = [
    {
      icon: Package,
      title: 'Container Compartilhado',
      subtitle: 'a partir de 1m³',
      description:
        'Um modelo inovador e raro no Brasil. Você compra apenas o espaço que precisa, dividindo custos de frete internacional com outros membros do clube.',
      features: ['Mínimo de 1m³', 'Custo proporcional', 'Rastreamento em tempo real'],
    },
    {
      icon: Globe,
      title: 'Curadoria Premium',
      subtitle: 'Rigorosa',
      description:
        'Longe dos marketplaces genéricos asiáticos, selecionamos apenas produtos de design e tecnologia de alto padrão, com garantia de autenticidade.',
      features: ['Produtos verificados', 'Marcas premium', 'Garantia de autenticidade'],
    },
  ];

  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-cyan-900/20 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">A Solução</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Dois Pilares Inovadores
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Nossa proposta de valor única no mercado brasileiro.
          </p>
        </motion.div>
        
        <motion.div variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <GlassCard className="h-full p-8">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                  <pillar.icon className="w-8 h-8 text-cyan-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">{pillar.title}</h3>
                <span className="text-cyan-400 text-lg font-medium block mb-4">{pillar.subtitle}</span>
                <p className="text-gray-400 mb-6 leading-relaxed">{pillar.description}</p>
                <ul className="space-y-3">
                  {pillar.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3 text-gray-300">
                      <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide4Products() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">Universo de Produtos</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Curadoria Premium
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Passe o mouse para revelar as margens. Custo China vs Preço Brasil.
          </p>
        </motion.div>
        
        <motion.div variants={staggerContainer} className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} />
          ))}
        </motion.div>
        
        <motion.div variants={fadeInUp} className="mt-8 text-center">
          <GlassCard className="inline-flex items-center gap-4 px-6 py-4" hoverEffect={false}>
            <div className="text-gray-400">Margem Prime Gate:</div>
            <div className="text-2xl font-bold text-green-400">10% a 18% livre</div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide5Moat() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/15 via-transparent to-transparent" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-12">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">Vantagem Competitiva</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            A Vantagem Injusta
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto italic">
            (The Moat)
          </p>
        </motion.div>

        <motion.div variants={fadeInUp} className="flex justify-center">
          <GlassCard className="p-8 md:p-10 max-w-2xl" hoverEffect={false}>
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-cyan-500/20 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-8 h-8 text-amber-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  China Connect: 15 Anos Direto da Fonte
                </h3>
                <p className="text-gray-300 leading-relaxed mb-3">
                  Não somos uma ideia no papel. O projeto é idealizado por Thiago, líder da Trade China Connect, com mais de 15 anos de expertise e 50 viagens à China.
                </p>
                <p className="text-gray-300 leading-relaxed">
                  Possuímos <span className="text-cyan-400 font-semibold">escritório e equipe local na Ásia</span> que executa de ponta a ponta: busca de fornecedores de produtos exclusivos, verificação de materiais, certificação de qualidade rigorosa e acompanhamento presencial até o embarque do container.
                </p>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide6Breakeven() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-green-900/10 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">Unit Economics</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ponto de Equilíbrio
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            MRR cresce e cruza OPEX em 200 membros.
          </p>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6 md:p-8" hoverEffect={false}>
            <div className="h-[350px] md:h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={breakevenData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis
                    dataKey="membros"
                    stroke="#6b7280"
                    tickFormatter={(value) => `${value}`}
                    label={{ value: 'Membros', position: 'insideBottom', offset: -10, fill: '#6b7280' }}
                  />
                  <YAxis
                    stroke="#6b7280"
                    tickFormatter={(value) => `R$ ${value / 1000}k`}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1f2937',
                      color: '#f3f4f6',
                      border: '1px solid #374151',
                      borderRadius: '8px',
                    }}
                    itemStyle={{ color: '#f3f4f6' }}
                    formatter={(value: number) => [`R$ ${value.toLocaleString()}`, '']}
                  />
                  <Line
                    type="monotone"
                    dataKey="opex"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={false}
                    name="OPEX"
                  />
                  <Line
                    type="monotone"
                    dataKey="mrr"
                    stroke="#22d3ee"
                    strokeWidth={3}
                    dot={{ fill: '#22d3ee', strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 8, fill: '#22d3ee' }}
                    name="MRR"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 flex items-center justify-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-red-500 rounded" />
                <span className="text-gray-400 text-sm">OPEX (Fixo)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-1 bg-cyan-400 rounded" />
                <span className="text-gray-400 text-sm">MRR (Crescimento)</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/20">
                <Users className="w-4 h-4 text-green-400" />
                <span className="text-green-400 text-sm font-medium">Breakeven: 200 membros</span>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide7Vision() {
  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">Visão de Longo Prazo</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Capturando 1% do SAM
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            O impacto de conquistar apenas 1% do nosso mercado acessível.
          </p>
        </motion.div>
        
        <motion.div variants={fadeInUp}>
          <GlassCard className="p-6 md:p-8" hoverEffect={false}>
            <div className="h-[350px] md:h-[400px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={visionData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                  <XAxis dataKey="ano" stroke="#6b7280" />
                  <YAxis
                    stroke="#6b7280"
                    tickFormatter={(value) => `R$ ${value}M`}
                  />
                  <Tooltip
                    cursor={{ fill: 'rgba(255,255,255,0.1)' }}
                    contentStyle={{ 
                      backgroundColor: '#1f2937', 
                      color: '#f3f4f6', 
                      border: 'none', 
                      borderRadius: '8px' 
                    }}
                    itemStyle={{ color: '#f3f4f6' }}
                  />
                  <Bar dataKey="receita" radius={[8, 8, 0, 0]}>
                    {visionData.map((_entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={index === 0 ? '#06b6d4' : index === 1 ? '#8b5cf6' : '#f97316'}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 grid grid-cols-3 gap-4">
              {visionData.map((item, index) => (
                <div key={index} className="text-center">
                  <div className={`text-2xl md:text-3xl font-bold ${
                    index === 0 ? 'text-cyan-400' : index === 1 ? 'text-purple-400' : 'text-orange-400'
                  }`}>
                    {item.label}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">{item.ano}</div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>
        
        <motion.div variants={fadeInUp} className="mt-8 text-center">
          <p className="text-gray-400">
            De <span className="text-cyan-400 font-semibold">R$ 2.5M</span> no primeiro ano para{' '}
            <span className="text-orange-400 font-semibold">R$ 50M ARR</span> no terceiro ano.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Slide8Final() {
  const [activeSegment, setActiveSegment] = useState<number | null>(null);

  return (
    <section className="min-h-screen w-full snap-start flex flex-col justify-center items-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-black" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/30 via-purple-900/20 to-transparent" />
      
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="relative z-10 px-6 max-w-6xl mx-auto w-full"
      >
        <motion.div variants={fadeInUp} className="text-center mb-8">
          <span className="text-cyan-400 text-sm uppercase tracking-widest mb-4 block">A Proposta</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Rodada Seed
          </h2>
          <div className="text-5xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-cyan-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">
            R$ 2.000.000
          </div>
        </motion.div>
        
        <motion.div variants={staggerContainer} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <motion.div variants={fadeInUp}>
            <GlassCard className="p-6 md:p-8" hoverEffect={false}>
              <div className="h-[300px] md:h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={allocationData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={4}
                      dataKey="value"
                      onMouseEnter={(_, index) => setActiveSegment(index)}
                      onMouseLeave={() => setActiveSegment(null)}
                    >
                      {allocationData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          stroke="rgba(0,0,0,0.5)"
                          strokeWidth={2}
                          style={{
                            filter: activeSegment === index ? 'brightness(1.2)' : 'none',
                            transform: activeSegment === index ? 'scale(1.05)' : 'scale(1)',
                            transformOrigin: 'center',
                            transition: 'all 0.3s ease',
                          }}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#1f2937',
                        color: '#f3f4f6',
                        border: '1px solid #374151',
                        borderRadius: '8px',
                      }}
                      itemStyle={{ color: '#f3f4f6' }}
                      formatter={(value: number, name: string) => [`${value}%`, name]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              
              <div className="flex justify-center gap-6 mt-4">
                {allocationData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-gray-400 text-sm">{item.name}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
          
          <motion.div variants={staggerContainer} className="space-y-4">
            {allocationData.map((item, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <GlassCard className="p-5" hoverEffect={false}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${item.color}20` }}
                      >
                        <span className="text-xl font-bold" style={{ color: item.color }}>
                          {item.value}%
                        </span>
                      </div>
                      <div>
                        <h4 className="text-white font-semibold">{item.name}</h4>
                        <p className="text-gray-400 text-sm">
                          {index === 0 && 'Aquisição de clientes B2B e expansão de marca'}
                          {index === 1 && 'Desenvolvimento da plataforma e automação'}
                          {index === 2 && 'Infraestrutura logística e parcerias na China'}
                        </p>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
        
        <motion.div variants={fadeInUp} className="mt-10 text-center">
          <a
            href="https://primegate.estudiocircle.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold text-lg transition-all duration-300 hover:shadow-[0_0_40px_rgba(34,211,238,0.5)] hover:scale-105 animate-pulse"
          >
            Acesse a Plataforma
            <ArrowRight className="w-5 h-5" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

// ==================== MAIN APP ====================

function App() {
  const [activeSlide, setActiveSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const totalSlides = 8;

  const handleDotClick = (index: number) => {
    if (containerRef.current) {
      const slides = containerRef.current.querySelectorAll('section');
      if (slides[index]) {
        slides[index].scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const slides = container.querySelectorAll('section');
      const scrollPosition = container.scrollTop;
      const windowHeight = window.innerHeight;

      slides.forEach((slide, index) => {
        const slideTop = slide.offsetTop;
        const slideHeight = slide.offsetHeight;
        const slideMiddle = slideTop + slideHeight / 2;

        if (scrollPosition + windowHeight / 2 >= slideMiddle && scrollPosition + windowHeight / 2 < slideMiddle + slideHeight) {
          setActiveSlide(index);
        }
      });
    };

    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-gray-950">
      <DotNavigation activeSlide={activeSlide} totalSlides={totalSlides} onDotClick={handleDotClick} />
      
      <div
        ref={containerRef}
        className="h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth"
        style={{ scrollBehavior: 'smooth' }}
      >
        <Slide1Hero />
        <Slide2Market />
        <Slide3Solution />
        <Slide4Products />
        <Slide5Moat />
        <Slide6Breakeven />
        <Slide7Vision />
        <Slide8Final />
      </div>
    </div>
  );
}

export default App;
