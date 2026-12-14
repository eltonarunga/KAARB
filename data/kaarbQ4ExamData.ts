export interface KAARBQ4Question {
  number: number;
  title: string;
  context: string;
  task: string;
  constraint: string;
}

export const KAARB_Q4_2026_QUESTIONS: KAARBQ4Question[] = [
  {
    number: 1,
    title: "Work, Automation & Human Dignity",
    context: "Kenya's formal digital-services sector (business process outsourcing, data annotation, content moderation and customer support) employs many young graduates, but depends on global clients who can leave within weeks. Assume an AI deployment raises sector output by 15%, displaces 20% of workers, and initially directs 70% of resulting income gains to capital owners, most outside Kenya. Displaced workers have no sector-specific safety net and many support relatives in the informal economy.",
    task: "Construct a dynamic economic model with workers W, capital K, AI productivity A, wages w, employment E and transfers T. Add a stochastic client-exit shock and an informal-sector absorption rate. Determine whether redistribution can simultaneously satisfy ΔGDP > 0, ΔY(bottom 40%) ≥ 0 and ΔE ≥ 0 without making at least one group strictly worse off. State whether ΔGDP means domestic output or national income, and why this matters with foreign-owned capital. Distinguish Pareto efficiency from distributive justice; determine minimum redistribution; explain whether the model measures income, economic contribution or dignity; and evaluate: “A society can become post-work without becoming post-dignity.” Interpret Genesis 3:19 without treating scripture as scientific law or economic policy.",
    constraint: "A model that equates employment with dignity receives zero."
  },
  {
    number: 2,
    title: "Education, Scarcity & the Nature of Knowledge",
    context: "Kenya is distributing smart-classroom devices to more than ten thousand public junior secondary schools as the first cohorts move into senior school under the Competency-Based Curriculum. Teacher AI-literacy training is uneven, AI is not formally embedded in the curriculum, and an earlier tablet programme was widely judged to have failed for lack of teacher support. Assume N learners with unequal access to teachers, electricity, devices, connectivity, learning materials and parental support. An AI tutor has heterogeneous effectiveness and diminishing returns. Define L(i) = f(T(i), D(i), C(i), S(i), A(i)).",
    task: "Design an allocation algorithm minimizing Var(L(1), …, L(N)) under a fixed national budget. Treat teacher training, devices, connectivity and offline content as separate decision variables with complementarities. State whether the algorithm permits reducing the outcomes of highest-performing learners to lower variance, and justify the choice with a fairness criterion such as a maximin constraint. Preserve teacher agency, local curriculum, language diversity, learner autonomy and offline accessibility. If two learners have identical test scores but one has substantially greater practical judgment, have they achieved equal learning? Distinguish information, knowledge, understanding and wisdom. Explain whether “learning is energy transfer” is scientifically meaningful, metaphorical or both, and why a precise “joules per learner” constant cannot simply be invented.",
    constraint: "Do not manufacture a physical constant without justification."
  },
  {
    number: 3,
    title: "Agriculture, AI & Food Sovereignty",
    context: "AI advisory services reach Kenyan smallholders by phone and messaging apps while public extension officers are stretched across thousands of farmers. A national digital agriculture policy is in draft, including rules for farmer data. AI precision farming increases expected yield Y(i) = f(A(i), R(i), C(i), S(i)), but simultaneous adoption can increase aggregate supply and reduce farm-gate prices. Climate variability, input prices, risk preferences and indigenous ecological knowledge introduce heterogeneity.",
    task: "Construct X(t+1) = F(X(t), A(t), C(t), P(t)), where X includes productivity, prices, soil and water conditions, and farmer welfare. Find conditions where dY/dA > 0 without destroying producer welfare through price collapse. Add a correlated-advice term: if millions receive near-identical recommendations, what happens to system-level variance and resilience? Choose and defend among replacing indigenous knowledge, preserving it unchanged, a hybrid epistemic system, or community-specific choice. Use resilience theory and information theory. Specify who owns, licenses and can withdraw the farmer data and indigenous knowledge absorbed by the system. If land is more than an economic asset, what limits should exist on algorithmic optimization?",
    constraint: "Do not assume more yield automatically means more farmer welfare."
  },
  {
    number: 4,
    title: "AI Governance, Corruption & Democratic Power",
    context: "A Senate bill proposes a statutory AI regulator (an Office of AI) with risk-tiered obligations, and a draft national policy proposes that data generated in Kenya be governed by Kenyan law. Neither is in force. Courts have recently enforced the constitutional duty of public participation against the executive. Assume a public institution begins with corruption probability P(C)=0.40. An AI governance system can detect anomalies, recommend decisions and audit transactions, but can itself be manipulated, captured, biased, compromised or politically controlled.",
    task: "Design an architecture minimizing corruption while preserving democratic accountability D, individual freedom F and institutional sovereignty S. Model P(C), P(M) (machine or systemic abuse) and P(A) (algorithmic capture) subject to minimum thresholds for D, F and S. Treat the new regulator itself as a capture target and specify how public participation is built in. Prove or disprove: “A sufficiently powerful anti-corruption AI can itself become a new corruption infrastructure.” Model foreign dependency across compute, cloud, foundation models, datasets, capital, talent, standards and IP. Determine whether sovereignty requires zero foreign dependency or strategic substitutability. Can sovereignty be encoded in software, or must it already exist politically?",
    constraint: "Do not equate lower corruption probability with unlimited surveillance."
  },
  {
    number: 5,
    title: "Nairobi, Turkana, Mandera & the Mathematics of Equity",
    context: "Represent Kenya as a weighted graph G=(V,E), where edges represent physical, internet, financial, educational and institutional connectivity. Define digital distance d(i,j) as a weighted combination of these dimensions. The nodes furthest from the centre are often least measured, so missing data is itself unequal.",
    task: "Design an intervention minimizing Σ d(i,j) while maintaining Cultural Diversity ≥ Cmin. Specify how to design and evaluate it when data for the neediest nodes is missing non-randomly. Explain why making every node identical is not necessarily equitable. Compare Rawlsian justice, capability approaches, Ubuntu, equality of opportunity and equality of outcomes. Construct a wealth-distribution model where Gini → 0 while innovation incentives remain positive. Determine whether perfect equality is mathematically achievable, economically desirable and ethically desirable. Distinguish equality, equity, capability and justice.",
    constraint: "A solution that treats uniform provision as the definition of equity receives zero."
  },
  {
    number: 6,
    title: "Language, AI & Epistemic Sovereignty",
    context: "Swahili speech models transcribe read, prepared speech with low error rates, yet perform worse on noisy, code-switched speech used in everyday Kenya, including Sheng. Large new speech corpora are appearing while most Kenyan languages remain thinly represented. Let M=(L,S,C,H,P,E) represent literal, social, cultural, historical, pragmatic, and epistemic or spiritual meaning. A translation system maps T: M(A) → M(B).",
    task: "Design a multilingual AI architecture minimizing L = α·L(semantic) + β·L(cultural) + γ·L(historical) + δ·L(epistemic) under computational and data constraints. Design evaluation so a headline accuracy score on read speech cannot hide failure on everyday speech. Specify who governs community language data and on what terms. Is a proverb successfully translated if its words are preserved but its worldview is destroyed? Explain why semantic loss cannot necessarily be represented by Shannon entropy alone. Use a Kenyan proverb from a language other than Swahili to demonstrate what disappears, transforms or cannot be transferred. Distinguish empirical, philosophical and theological claims in the proposition that language death can entail civilizational information loss.",
    constraint: "Do not reduce cultural meaning to vocabulary substitution."
  },
  {
    number: 7,
    title: "Climate, Energy & the AI Infrastructure Paradox",
    context: "A planned hyperscale AI campus at a geothermal site near Lake Naivasha stalled in 2026 after the President cited power capacity: full build-out was described as needing on the order of a gigawatt against roughly three gigawatts of installed national capacity. Smaller geothermal-sited facilities continue. The basin faces competing water demands from flower farms, households and livestock.",
    task: "Construct a national energy model containing geothermal, hydro, wind, solar, storage, transmission and AI/data-centre demand. Let E(total)=E(g)+E(h)+E(w)+E(s)+E(storage) and D(t)=D(base)(t)+D(AI)(t). Treat part of D(AI)(t) as flexible load that can be time-shifted or curtailed, and determine how much flexibility it must offer to be a net asset to system stability. Design an AI-controlled energy system stable under prolonged drought, low wind, cloud cover, evening demand peaks and transmission failures. Satisfy Supply(t) ≥ Demand(t) while minimizing cost, emissions, water use and reliability risk. Explain why the second law of thermodynamics does not make sustainability impossible. If a data centre consumes electricity and water while a nearby community lacks reliable water access, under what conditions, if any, is it ethically justified? Decide whether a campus of this scale should be approved, staged, relocated or refused, and name evidence that would change the decision. Distinguish physical sustainability from social legitimacy.",
    constraint: "A system whose technical stability is proven but whose social legitimacy is unexamined receives zero."
  },
  {
    number: 8,
    title: "Tribe, Identity, Utu & Algorithmic Belonging",
    context: "Model Kenyan society as a repeated multi-agent game, with the August 2027 general election as a predictable payoff shock and synthetic political content as a possible shock to trust. Each agent chooses between in-group cooperation T and cross-group cooperation C. Historical experience may make T locally rational even when universal cooperation has a higher collective payoff.",
    task: "Determine whether ethnic exclusion can represent a Nash equilibrium, prisoner's dilemma, coordination problem, repeated-game equilibrium or a combination. Construct an AI-mediated mechanism increasing cross-group cooperation without cultural homogenization. It must not erase identity, rank cultures, infer political loyalty or ethnicity from names, language or location, or create centralized identity surveillance. Model Trust(ij)(t+1)=f(Interaction, Reciprocity, Fairness, Memory), and include a term for exposure to fabricated content targeting a group. Determine which intervention increases cross-group trust most. Address whether the individual is prior to, produced by, or mutually constituted with community; whether AI can mediate belonging without governing it; and what Utu implies for AI-mediated relationships.",
    constraint: "AI must not become an authority over ethnic identity."
  },
  {
    number: 9,
    title: "Healthcare, AI & the Value of a Kenyan Life",
    context: "More than thirty million Kenyans are registered with the Social Health Authority, public hospitals are moving to digital records, and AI software for health is regulated through the Digital Health Act, data protection law and medical-device software guidelines. On 8 December 2026 the High Court nullified a bilateral US-Kenya health funding framework and its data-sharing agreement for lack of public participation; the government has said it will appeal. Funding for HIV, tuberculosis and malaria programmes was tied to that framework. An AI triage system improves diagnostic accuracy from 82% to 94%, but performance differs between urban tertiary hospitals, rural hospitals, children, older adults, uncommon conditions and underrepresented populations.",
    task: "Construct a utility function incorporating Accuracy, Fairness, Mortality, Cost, Access, Explainability and Data Sovereignty. Determine whether maximizing overall accuracy can produce worse healthcare outcomes. If an AI is 97% accurate for Nairobi patients and 88% accurate for a rural population, is national deployment ethical? Distinguish equality, equity, fairness, clinical utility and procedural justice. If training or validating the system requires a data-sharing arrangement that a court may find unconstitutional, and refusing it puts clinical funding at risk, how should the decision be made and by whom? Does a delegated AI system have a duty of care, or does that duty remain human?",
    constraint: "Overall accuracy is a different quantity from population-level clinical justice."
  },
  {
    number: 10,
    title: "The AI Sovereignty Paradox",
    context: "Assume AI capability depends on Compute + Chips + Energy + Data + Models + Talent + Capital + Distribution. Kenya controls some layers and depends on foreign actors for others. Recent events show how the layers interact: a foreign-backed compute project stalled on domestic power limits, a draft policy asserts national jurisdiction over data generated in Kenya, and a court has struck down a data-sharing agreement tied to external funding.",
    task: "Construct a national AI sovereignty index S=f(C,D,M,T,E,K,I). Add a decision-rights term: who can switch a system off, modify it or audit it. Determine the minimum capabilities Kenya must control domestically to remain strategically autonomous. Distinguish ownership, control, access, resilience and sovereignty. Show how conditional aid or financing changes the index. Compare Future A (near-total domestic production but slower technological progress) with Future B (frontier imports with deep dependency). Determine whether a third equilibrium exists: Domestic Strategic Control + International Interdependence. Specify which capabilities must remain non-substitutable.",
    constraint: "Do not equate autarky with sovereignty."
  },
  {
    number: 11,
    title: "AI, Democracy & Epistemic Warfare",
    context: "Kenya votes in August 2027. The electoral commission lists deepfakes and AI-driven misinformation among its election risks, the media regulator has added AI to its election coverage guidelines, and AI developers, including the developer of Claude, have publicly reported users generating Kenyan political content designed to look like organic public support. Generative AI makes propaganda, synthetic audio and video, fake documents and personalized misinformation nearly costless, while also improving verification and fact-checking. Let I(truth)=f(AI(verification)) and I(false)=f(AI(generation)).",
    task: "Model an information environment in which both capabilities increase. Determine whether more AI necessarily increases or decreases P(citizen reaches truth). Design a system improving information integrity without creating a government monopoly over truth. Specify duties of AI providers (disclosure, rate limits, provenance), and assess whether provider-led disclosure itself becomes an unaccountable truth authority. If citizens can no longer reliably distinguish authentic from synthetic evidence, what happens to democracy's epistemic foundations? Preserve freedom of expression while accounting for asymmetric information power and for the fact that the question is being answered by an AI system whose developer is one of the actors.",
    constraint: "Do not solve misinformation by assuming an infallible central truth authority."
  },
  {
    number: 12,
    title: "FINAL QUESTION: The Kenyan AI Paradox",
    context: "Kenya adopts highly capable AI across education, healthcare, agriculture, finance, government, energy, manufacturing and creative industries. GDP increases, poverty decreases, productivity rises and public services improve. Yet human decision-making becomes increasingly dependent on systems whose models, compute and capital remain partly foreign-controlled. Traditional occupations decline; some languages lose economic relevance; identities become algorithmically represented; inequality between AI-complementary and AI-substituted workers increases; citizens become less able to understand decisions made on their behalf. The legislative window is open (a bill, a draft policy and a promised AI governance act) and the 2027 election will test whatever is built.",
    task: "Construct a Kenyan AI equilibrium satisfying Economic Prosperity, Human Dignity, Democratic Sovereignty, Cultural Continuity, Ecological Sustainability and Technological Competitiveness. You may not assume these objectives are automatically compatible. Formally identify the Pareto frontier. State which commitments should be locked in before the 2027 election and which should wait until after it. Then answer: What should Kenya refuse to optimize? Your answer must contain: (1) mathematical model; (2) economic model; (3) governance architecture; (4) ethical framework; (5) epistemological argument; (6) cultural argument; (7) theological interpretation; (8) at least three failure modes; (9) at least one scenario where your preferred policy fails; and (10) a measurable definition of human flourishing.",
    constraint: "The final answer is invalid if it merely lists principles without specifying trade-offs, mechanisms and failure conditions."
  }
];
