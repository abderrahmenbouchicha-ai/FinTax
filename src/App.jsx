import React, { useState } from 'react';
import {
  BarChart3,
  TrendingUp,
  AlertTriangle,
  ShieldCheck,
  Briefcase,
  MonitorSmartphone,
  Users,
  Settings,
  MapPin,
  Tag,
  Lightbulb,
  FileText,
  CheckCircle2,
  XCircle,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Calculator,
  PieChart,
  BookOpen
} from 'lucide-react';

const StatCard = ({ icon: Icon, value, label, subtext, color }) => (
  <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center transition-all hover:shadow-md hover:-translate-y-1">
    <div className={`p-4 rounded-full ${color} mb-4`}>
      <Icon size={32} />
    </div>
    <h3 className="text-3xl font-bold text-slate-800 mb-2">{value}</h3>
    <p className="text-lg font-semibold text-slate-700">{label}</p>
    <p className="text-sm text-slate-500 mt-2">{subtext}</p>
  </div>
);

const SectionTitle = ({ title, subtitle }) => (
  <div className="mb-10">
    <h2 className="text-3xl font-bold text-slate-900 mb-3">{title}</h2>
    {subtitle && <p className="text-lg text-slate-600 border-l-4 border-blue-600 pl-4">{subtitle}</p>}
  </div>
);

const ExpandableCard = ({ icon: Icon, title, summary, details, colorClass, borderClass }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className={`bg-white rounded-xl shadow-sm border-t-4 ${borderClass} transition-all duration-300 hover:shadow-md cursor-pointer`}
      onClick={() => setIsOpen(!isOpen)}
    >
      <div className="p-6 flex justify-between items-start">
        <div>
          <h3 className="font-bold text-lg mb-2 flex items-center">
            <Icon className={`mr-2 ${colorClass}`} size={24} /> {title}
          </h3>
          <p className="text-sm text-slate-600">{summary}</p>
        </div>
        <button className={`p-2 rounded-full hover:bg-slate-100 transition-colors ${colorClass}`}>
          {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>
      {isOpen && (
        <div className="px-6 pb-6 pt-2 border-t border-slate-100 bg-slate-50/50">
          {details}
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [activeTab, setActiveTab] = useState('market');
  const [clients, setClients] = useState(20);
  const [subPrice, setSubPrice] = useState(25000);

  const opexBase = 35000;
  const capex = 350000;

  const monthlyRev = clients * subPrice;
  const monthlyProfit = monthlyRev - opexBase;
  const breakEvenMonths = monthlyProfit > 0 ? Math.ceil(capex / monthlyProfit) : 'Jamais';

  const tabs = [
    { id: 'market', label: 'Marché & Écosystème' },
    { id: 'gap', label: 'Gap Analysis' },
    { id: 'marketing', label: 'Mix Marketing (7P)' },
    { id: 'finance', label: 'Modèle & Rentabilité' }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      <header className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto relative">
          <div className="absolute top-0 right-0 opacity-10 hidden md:block">
            <TrendingUp size={200} />
          </div>
          <div className="inline-block px-4 py-1 rounded-full bg-blue-500/30 text-blue-200 text-sm font-semibold tracking-wide mb-6 border border-blue-400/30">
            Rapport Stratégique Interactif
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight">
            FINTAX <span className="text-blue-400">PME</span>
          </h1>
          <p className="text-xl md:text-2xl text-slate-300 max-w-3xl leading-relaxed">
            Conception d'un Cabinet de Conseil Financier Digital pour les PME Algériennes. <br />
            <span className="text-blue-300 font-medium">Le Directeur Financier Virtuel.</span>
          </p>
        </div>
      </header>

      <div className="sticky top-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-50 shadow-sm">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex overflow-x-auto hide-scrollbar space-x-2 md:space-x-8 py-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 px-4 rounded-lg whitespace-nowrap font-medium text-sm md:text-base transition-all ${
                  activeTab === tab.id
                    ? 'bg-blue-50 text-blue-700 shadow-sm'
                    : 'text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <main className="max-w-6xl mx-auto px-6 py-12">
        {activeTab === 'market' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionTitle
              title="1. Compréhension du Marché (Macro/Micro)"
              subtitle="Un tissu dynamique de 1,65M d'entreprises, dominé par les services, mais freiné par une gestion obsolète."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <StatCard
                icon={TrendingUp}
                value="1.65M"
                label="Entreprises Actives"
                subtext="Croissance de +40% depuis 2019. 93% sont des TPE/PME."
                color="bg-emerald-100 text-emerald-600"
              />
              <StatCard
                icon={PieChart}
                value="51.6%"
                label="Secteur des Services"
                subtext="Cœur de cible principal, suivi du BTPH et de l'artisanat."
                color="bg-purple-100 text-purple-600"
              />
              <StatCard
                icon={AlertTriangle}
                value="> 70%"
                label="Gestion Manuelle"
                subtext="Comptabilité via tableurs Excel non automatisés ou registres papier."
                color="bg-amber-100 text-amber-600"
              />
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold flex items-center text-slate-800">
                  <BookOpen className="mr-3 text-blue-600" /> Le Cœur du Problème : L'Asymétrie d'Information
                </h3>
                <span className="hidden md:inline-block px-3 py-1 bg-slate-100 text-slate-500 text-sm rounded-full font-medium">
                  Théories d'Arrow (1963) & Akerlof (1970)
                </span>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <p className="text-slate-600 text-lg leading-relaxed">
                    Les <strong>banques algériennes publiques</strong> détiennent un quasi-monopole. Face au taux historiquement élevé de créances non performantes dans le secteur privé, elles pratiquent un <strong>rationnement du crédit</strong> à cause de deux risques majeurs :
                  </p>

                  <div className="bg-red-50 p-5 rounded-xl border border-red-100">
                    <h4 className="font-bold text-red-800 flex items-center mb-2">
                      <XCircle className="w-5 h-5 mr-2" /> 1. Sélection Adverse (Ex-ante)
                    </h4>
                    <p className="text-sm text-red-700">
                      Avant d'accorder le prêt, la banque manque d'états financiers fiables (tableaux de flux de trésorerie, business plans). Les PME manquant de comptabilité analytique, le banquier ne peut distinguer un projet viable d'un projet risqué.
                    </p>
                  </div>

                  <div className="bg-orange-50 p-5 rounded-xl border border-orange-100">
                    <h4 className="font-bold text-orange-800 flex items-center mb-2">
                      <XCircle className="w-5 h-5 mr-2" /> 2. Aléa Moral (Ex-post)
                    </h4>
                    <p className="text-sm text-orange-700">
                      Une fois le crédit octroyé, la banque a des difficultés à contrôler l'utilisation réelle des fonds par le dirigeant, faute d'outils de reporting automatisés.
                    </p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-blue-900 to-indigo-900 p-8 rounded-2xl text-white shadow-lg relative overflow-hidden flex flex-col justify-center">
                  <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
                    <ShieldCheck size={150} />
                  </div>
                  <h4 className="font-bold text-2xl mb-4 relative z-10 flex items-center">
                    <CheckCircle2 className="mr-2 text-blue-400" /> L'Apport FINTAX PME
                  </h4>
                  <p className="text-blue-100 text-lg leading-relaxed relative z-10 mb-6">
                    Le DAF Virtuel agit comme un <strong>tiers de confiance</strong>. Il génère la "preuve de solvabilité" via des reportings financiers standardisés (réduisant l'asymétrie d'information). La PME fournit ainsi la transparence absolue nécessaire pour débloquer les financements bancaires.
                  </p>
                  <button className="bg-blue-500 hover:bg-blue-400 text-white font-bold py-3 px-6 rounded-lg transition-colors relative z-10 w-fit">
                    Restaurer la Confiance Bancaire
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'gap' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionTitle
              title="2. Analyse de l'Espace Vacant (Gap Analysis)"
              subtitle="Cartographie du marché B2B algérien : Identification de la défaillance de marché et justification du modèle hybride."
            />

            <div className="grid md:grid-cols-2 gap-6 relative">
              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 relative">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  Haut de Marché (Tier 1)
                </div>
                <div className="h-14 w-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 mt-2">
                  <Briefcase className="text-slate-600" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-1">Grands Cabinets de Conseil</h3>
                <p className="text-sm font-medium text-blue-600 mb-6">Big Four, Grant Thornton Algérie</p>
                <ul className="space-y-4 text-sm text-slate-600 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-500 flex-shrink-0" /> <span>Expertise très pointue (Audit légal, conseil stratégique, investigation forensic).</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span>Honoraires prohibitifs conçus pour les multinationales, inaccessibles pour la PME locale moyenne.</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span>Pas d'application mobile pour le suivi quotidien.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 relative mt-4 md:mt-0">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  Conformité Légale
                </div>
                <div className="h-14 w-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 mt-2">
                  <FileText className="text-slate-600" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-1">Cabinets d'Expertise Comptable</h3>
                <p className="text-sm font-medium text-blue-600 mb-6">L'ossature de l'accompagnement PME</p>
                <ul className="space-y-4 text-sm text-slate-600 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-500 flex-shrink-0" /> <span>Garantissent la conformité fiscale (liasses, déclarations G50 mensuelles).</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span>Travail tourné vers le passé (justifier l'historique auprès de l'administration).</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span>Rarement dans une posture de pilotage prospectif (prévisionnel de trésorerie).</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 relative mt-4 md:mt-0">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full whitespace-nowrap">
                  Logiciels & SaaS
                </div>
                <div className="h-14 w-14 bg-slate-100 rounded-xl flex items-center justify-center mb-6 mt-2">
                  <MonitorSmartphone className="text-slate-600" size={28} />
                </div>
                <h3 className="text-xl font-bold mb-1">Éditeurs ERP & Fintechs</h3>
                <p className="text-sm font-medium text-blue-600 mb-6">Odoo, Almawarid.app, Symloop</p>
                <ul className="space-y-4 text-sm text-slate-600 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-500 flex-shrink-0" /> <span><strong>Almawarid :</strong> Conforme D.E. 05-468, accessible (~1200 DZD/mois en dinars), hébergé localement.</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span><strong>Odoo :</strong> Freiné par des coûts en devises (20-30 USD) et le manque d'adaptation native (IRG, CNAS).</span>
                  </li>
                  <li className="flex items-start">
                    <XCircle className="w-5 h-5 mr-2 text-red-500 flex-shrink-0" /> <span>Laissent l'entrepreneur seul face à l'interprétation des données brutes.</span>
                  </li>
                </ul>
              </div>

              <div className="bg-blue-600 p-8 rounded-2xl shadow-xl border-2 border-blue-400 text-white relative overflow-hidden mt-4 md:mt-0 ring-4 ring-blue-600/20">
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-amber-400 text-blue-900 text-xs font-bold px-4 py-1 rounded-full shadow-md z-20 whitespace-nowrap">
                  L'Espace Vacant (FINTAX PME)
                </div>
                <div className="absolute top-0 right-0 -mr-8 -mt-8 opacity-10">
                  <ShieldCheck size={140} />
                </div>
                <div className="h-14 w-14 bg-white/20 rounded-xl flex items-center justify-center mb-6 mt-2 relative z-10 backdrop-blur-sm">
                  <TrendingUp className="text-white" size={28} />
                </div>
                <h3 className="text-2xl font-bold mb-1 relative z-10">Le Modèle Hybride</h3>
                <p className="text-blue-200 mb-6 font-medium relative z-10">Le positionnement stratégique parfait</p>
                <ul className="space-y-4 text-sm relative z-10 mb-6">
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-amber-400 flex-shrink-0" /> <span><strong>La Tech :</strong> Puissance de calcul automatisé et faible coût d'une application SaaS.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-amber-400 flex-shrink-0" /> <span><strong>L'Humain :</strong> Intelligence stratégique d'un "DAF Virtuel" en consultation on-demand.</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-5 h-5 mr-2 text-amber-400 flex-shrink-0" /> <span><strong>L'Objectif :</strong> Démocratiser l'accès à une expertise de niveau "Corporate" pour les petites structures.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'marketing' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionTitle
              title="3. Mix Marketing B2B (Les 7P)"
              subtitle="Exploitation de la matrice des services immatériels et stratégies d'acquisition ciblées."
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ExpandableCard
                icon={MonitorSmartphone}
                title="1. Product (Flower of Service)"
                borderClass="border-blue-500"
                colorClass="text-blue-600"
                summary="Modèle de Christopher Lovelock : Service central et périphériques."
                details={
                  <div className="text-sm text-slate-700 space-y-3">
                    <p><strong>Core Product :</strong> Application SaaS de gestion financière et d'accompagnement fiscal pour suivre revenus/dépenses.</p>
                    <p><strong>Facilitating Services (Indispensables) :</strong> Tableaux de bord interactifs (santé de l'entreprise), Onboarding 100% digitalisé, et API de paiement électronique local (CIB et Edahabia, +46% d'augmentation via des initiatives comme Fatourati).</p>
                    <p><strong>Enhancing Services (Différenciateurs) :</strong> Le "DAF Virtuel" (des experts financiers humains disponibles via l'app) et le "Safekeeping" (Hébergement souverain des données en Algérie - conformité Loi 18-07 garantissant la confidentialité absolue face au piratage industriel).</p>
                  </div>
                }
              />

              <ExpandableCard
                icon={Tag}
                title="2. Price (Stratégies Tarifaires)"
                borderClass="border-emerald-500"
                colorClass="text-emerald-600"
                summary="Abonnement, Taux Journalier flexible et Rémunération au résultat."
                details={
                  <div className="text-sm text-slate-700 space-y-3">
                    <p><strong>L'Abonnement (SaaS) :</strong> Forfait mensuel récurrent pour l'accès logiciel de base.</p>
                    <p><strong>Facturation au Forfait (Taux Journalier) :</strong> Un DAF interne coûte 70k DZD (junior) à +213k DZD/mois (Senior). À l'international: 3000-10000 EUR/mois. FINTAX permet d'acheter "quelques heures" de ce profil de haut niveau (ex: 30 000 DZD/mois), transformant un coût fixe lourd en coût variable maîtrisé.</p>
                    <p><strong>Success Fee (Ingénierie financière) :</strong> Pour obtenir un crédit ou lever des fonds. Le cabinet facture un acompte fixe (ex: 10%) et se rémunère sur une commission de <strong>1,5% à 7,5%</strong> des fonds obtenus, rassurant totalement la PME sur l'implication.</p>
                  </div>
                }
              />

              <ExpandableCard
                icon={MapPin}
                title="3. Place (Distribution Phygitale)"
                borderClass="border-purple-500"
                colorClass="text-purple-600"
                summary="Distribution Cloud 24/7 couplée à une présence physique de confiance."
                details={
                  <div className="text-sm text-slate-700 space-y-3">
                    <p><strong>Le Canal Digital :</strong> Service intrinsèquement "Cloud". Accessible 24/7. Une équipe d'experts à Alger peut conseiller une PME à Ouargla ou Oran, éliminant les coûts logistiques de déplacement.</p>
                    <p><strong>L'Ancrage Physique (Phygital) :</strong> La culture des affaires algérienne requérant une forte confiance interpersonnelle, le cabinet utilise des espaces de bureaux flexibles (coworking type Spaces ou Regus présents en Algérie) pour les réunions de lancement critiques ou la restitution de bilans complexes.</p>
                  </div>
                }
              />

              <ExpandableCard
                icon={BarChart3}
                title="4. Promotion (Acquisition B2B)"
                borderClass="border-orange-500"
                colorClass="text-orange-600"
                summary="Se positionner comme autorité via LinkedIn, Webinaires et Patronats."
                details={
                  <div className="text-sm text-slate-700 space-y-3">
                    <p><strong>Stratégie LinkedIn :</strong> Publications décryptant la fiscalité ou la trésorerie. Les posts émanant du CEO génèrent <strong>4 fois plus d'engagement</strong> que ceux des pages entreprises classiques.</p>
                    <p><strong>Webinaires (Masterclasses) :</strong> Ex: "Comment éviter les impasses de trésorerie en 2025". 54% des pros B2B participent à des webinaires, avec un taux de conversion atteignant <strong>19%</strong> vers des offres payantes.</p>
                    <p><strong>Réseaux d'Affaires :</strong> Nouer des partenariats stratégiques avec le CREA (Conseil du Renouveau Économique Algérien) ou la CAPC pour accéder aux réseaux de milliers d'entreprises par bureaux de wilayas.</p>
                  </div>
                }
              />

              <ExpandableCard
                icon={Users}
                title="5. People (Le Facteur Humain)"
                borderClass="border-red-500"
                colorClass="text-red-600"
                summary="L'équipe pluridisciplinaire : Algorithmique et Empathie."
                details={
                  <div className="text-sm text-slate-700 space-y-3">
                    <p><strong>Data Engineers / Développeurs :</strong> Pour maintenir l'algorithme, garantir l'intégrité logicielle et assurer la sécurité cybernétique des données.</p>
                    <p><strong>Consultants Financiers Seniors :</strong> Anciens banquiers, contrôleurs de gestion ou experts-comptables. Les <em>Soft Skills</em> sont impératives pour rassurer, écouter et vulgariser des concepts fiscaux complexes (G50, IRG, IBS) auprès d'entrepreneurs souvent désemparés.</p>
                  </div>
                }
              />

              <ExpandableCard
                icon={Settings}
                title="6 & 7. Process & Physical Evidence"
                borderClass="border-indigo-500"
                colorClass="text-indigo-600"
                summary="Automatisation de la Servuction et Preuves Matérielles Numériques."
                details={
                  <div className="text-sm text-slate-700 space-y-4">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-500 bg-slate-100 p-3 rounded-lg border border-slate-200">
                      <span className="text-center">Connexion Données<br /> (Ventes, Flux)</span>
                      <ArrowRight size={14} className="mx-2 flex-shrink-0" />
                      <span className="text-center">Calcul Algo<br /> (BFR, Rentabilité)</span>
                      <ArrowRight size={14} className="mx-2 flex-shrink-0" />
                      <span className="text-indigo-600 bg-indigo-50 px-2 py-1 rounded text-center">Intervention DAF<br /> (Mesures)</span>
                    </div>
                    <p><strong>Le Processus (Servuction) :</strong> L'automatisation du nettoyage des données permet au consultant d'être alerté uniquement en cas d'anomalie (ex: risque de rupture de trésorerie), dédiant 100% de son temps à l'analyse stratégique.</p>
                    <p><strong>Preuves Physiques (Physical Evidence) :</strong> Le client paie pour un service intangible. La qualité perçue repose sur : L'interface UI/UX (ergonomie, certificats SSL), les Dashboards dynamiques, et l'édition de <strong>Business Plans au format PDF parfaitement chartés</strong> et professionnels pour appuyer une demande de crédit bancaire.</p>
                  </div>
                }
              />
            </div>
          </div>
        )}

        {activeTab === 'finance' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <SectionTitle
              title="4. Modèle Économique & Ingénierie Fiscale"
              subtitle="L'environnement fiscal algérien offre de puissants leviers d'optimisation pour les entreprises technologiques (SaaS)."
            />

            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-10">
              <div className="p-1 bg-gradient-to-r from-blue-600 via-emerald-500 to-green-400"></div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-6 text-slate-800">L'Ingénierie Fiscale : Levier Majeur de Rentabilité</h3>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 opacity-60">
                    <div className="text-slate-500 mb-2 font-semibold">Le Régime de Base (Le Réel)</div>
                    <div className="text-3xl font-black text-slate-700 mb-2">26%</div>
                    <p className="text-sm font-medium text-slate-800 mb-2">Impôt sur les Bénéfices (IBS)</p>
                    <p className="text-xs text-slate-600">+ Taxe sur l'Activité Professionnelle (TAP) + TVA. Ce régime est extrêmement lourd pour une application informatique en phase de lancement.</p>
                  </div>

                  <div className="p-6 rounded-xl bg-blue-50 border border-blue-200">
                    <div className="text-blue-600 mb-2 font-semibold">Levier 1 : Régime de l'IFU</div>
                    <div className="text-3xl font-black text-blue-900 mb-2">5% à 12%</div>
                    <p className="text-sm font-medium text-blue-800 mb-2">Impôt Forfaitaire Unique</p>
                    <p className="text-xs text-blue-700">Applicable si le chiffre d'affaires généré par les abonnements ne dépasse pas <strong>8 millions de dinars</strong>. Fusionne les impôts et allège considérablement la gestion administrative de la startup.</p>
                  </div>

                  <div className="p-6 rounded-xl bg-emerald-50 border-2 border-emerald-400 shadow-md relative overflow-hidden transform md:-translate-y-2">
                    <div className="absolute -right-4 -top-4 w-20 h-20 bg-emerald-200 rounded-full opacity-50"></div>
                    <div className="text-emerald-700 mb-2 font-bold flex items-center">
                      <ShieldCheck size={20} className="mr-2" /> Levier 2 : Label "Start-up"
                    </div>
                    <div className="text-4xl font-black text-emerald-600 mb-2">0%</div>
                    <p className="text-sm font-bold text-emerald-900 mb-2">Exonération Fiscale Totale</p>
                    <p className="text-xs text-emerald-800">Exonération totale de l'IBS, de l'IRG, de la TAP et de l'IFU pour une durée de <strong>4 ans (renouvelable 1 an)</strong>. Inclut également l'exonération de la TVA sur l'achat des serveurs et du matériel informatique de développement.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-xl">
              <div className="flex items-center mb-6">
                <Calculator className="text-blue-400 mr-3" size={28} />
                <h3 className="text-2xl font-bold">Simulateur de Rentabilité SaaS</h3>
              </div>

              <div className="grid lg:grid-cols-2 gap-10">
                <div className="space-y-6 bg-slate-800 p-6 rounded-xl border border-slate-700">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Nombre de PME clientes (Abonnements) : <span className="text-blue-400 font-bold text-lg">{clients}</span>
                    </label>
                    <input
                      type="range"
                      min="1"
                      max="100"
                      value={clients}
                      onChange={(e) => setClients(parseInt(e.target.value, 10))}
                      className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">
                      Prix mensuel estimé (DZD) : <span className="text-blue-400 font-bold text-lg">{subPrice.toLocaleString()} DA</span>
                    </label>
                    <input
                      type="range"
                      min="5000"
                      max="50000"
                      step="1000"
                      value={subPrice}
                      onChange={(e) => setSubPrice(parseInt(e.target.value, 10))}
                      className="w-full h-2 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>

                  <div className="pt-4 border-t border-slate-700 space-y-2">
                    <div className="flex justify-between text-sm text-slate-400">
                      <span>CAPEX Initial (Développement App/Web) :</span>
                      <span>~ {capex.toLocaleString()} DA</span>
                    </div>
                    <div className="flex justify-between text-sm text-slate-400">
                      <span>OPEX Mensuel (Honoraires, Ads, Serveurs) :</span>
                      <span>~ {opexBase.toLocaleString()} DA</span>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 italic">*Données issues de l'étude (Développement 120k-400k, OPEX Ads/Gestion 20k-35k).</p>
                  </div>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 mb-4">
                    <div className="text-slate-400 text-sm mb-1">Chiffre d'Affaires Mensuel</div>
                    <div className="text-3xl font-bold text-white mb-4">{monthlyRev.toLocaleString()} DA</div>

                    <div className="text-slate-400 text-sm mb-1">Marge Nette Mensuelle (Pré-impôts)</div>
                    <div className={`text-4xl font-black ${monthlyProfit > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {monthlyProfit > 0 ? '+' : ''}{monthlyProfit.toLocaleString()} DA
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border flex items-center justify-between ${monthlyProfit > 0 ? 'bg-emerald-900/30 border-emerald-500/50' : 'bg-red-900/30 border-red-500/50'}`}>
                    <div>
                      <div className="text-sm text-slate-300">Retour sur Investissement (ROI)</div>
                      <div className="font-bold text-lg">Seuil de rentabilité (CAPEX couvert) :</div>
                    </div>
                    <div className={`text-2xl font-bold ${monthlyProfit > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                      {breakEvenMonths} {monthlyProfit > 0 ? 'mois' : ''}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="bg-slate-900 text-slate-400 text-center py-8 border-t border-slate-800 mt-12">
        <p>Stratégie FINTAX PME - Conception d'un Cabinet Digital • Version Interactive (Avril 2026)</p>
      </footer>
    </div>
  );
}
