const molecules = [
    {
        id: 'water',
        name: 'Water',
        formula: 'H₂O',
        category: 'inorganic',
        type: 'Polar Inorganic Molecule',
        desc: 'Essential for all known forms of life. Acts as a universal solvent due to its polarity.',
        molarMass: '18.015 g/mol',
        bondAngle: '104.5°',
        composition: [
            { name: 'Hydrogen', count: 2, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Oxygen Atom',
            role: 'Central Atom',
            type: 'Non-metal',
            mass: '15.999 u',
            en: '3.44 (Pauling)'
        },
        knowledge: 'Water is a polar inorganic compound that is at room temperature a tasteless and odorless liquid, nearly colorless with a hint of blue. The hydrogen bonds between molecules give it unique properties like high surface tension, high heat capacity, and the ability to dissolve many substances.',
        facts: ['Covers 71% of Earth\'s surface', 'Expands when frozen (anomalous)', 'High heat capacity', 'Universal solvent', 'Exists in three states at Earth temperatures'],
        atoms: [
            { element: 'O', x: 0, y: 0, z: 0, color: 0xff0d0d, radius: 1.5 },
            { element: 'H', x: 1.5, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 },
            { from: 0, to: 2 }
        ]
    },
    {
        id: 'methane',
        name: 'Methane',
        formula: 'CH₄',
        category: 'organic',
        type: 'Simple Hydrocarbon',
        desc: 'The primary component of natural gas. It is a potent greenhouse gas and is used as a fuel.',
        molarMass: '16.04 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 1, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 4, color: 'bg-gray-100 text-gray-800 border-gray-200' }
        ],
        details: {
            name: 'Carbon Atom',
            role: 'Central Atom',
            type: 'Non-metal',
            mass: '12.011 u',
            en: '2.55 (Pauling)'
        },
        knowledge: 'Methane is a tetrahedral molecule. It is the simplest hydrocarbon, consisting of one carbon atom and four hydrogen atoms. It is the main component of natural gas and is produced by anaerobic decomposition of organic matter.',
        facts: ['Major greenhouse gas', 'Produced by ruminants', 'Odorless and colorless', 'Highly flammable', 'Simplest alkane'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'H', x: 1.5, y: 1.5, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: -1.5, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 1.5, z: -1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: -1.5, z: -1.5, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 }
        ]
    },
    {
        id: 'co2',
        name: 'Carbon Dioxide',
        formula: 'CO₂',
        category: 'inorganic',
        type: 'Linear Molecule',
        desc: 'A colorless gas with a density about 53% higher than that of dry air. Vital for photosynthesis.',
        molarMass: '44.01 g/mol',
        bondAngle: '180°',
        composition: [
            { name: 'Carbon', count: 1, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Oxygen', count: 2, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carbon Atom',
            role: 'Central Atom',
            type: 'Non-metal',
            mass: '12.011 u',
            en: '2.55 (Pauling)'
        },
        knowledge: 'Carbon dioxide consists of a carbon atom covalently double bonded to two oxygen atoms. It is a linear molecule with zero dipole moment and is denser than air.',
        facts: ['Essential for photosynthesis', 'Greenhouse gas', 'Used in fire extinguishers', 'Produced by respiration', 'Sublimes at -78°C'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.5 },
            { element: 'O', x: 2.2, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -2.2, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }
        ]
    },
    {
        id: 'ammonia',
        name: 'Ammonia',
        formula: 'NH₃',
        category: 'inorganic',
        type: 'Trigonal Pyramidal',
        desc: 'A compound of nitrogen and hydrogen. A colorless gas with a characteristic pungent smell.',
        molarMass: '17.031 g/mol',
        bondAngle: '107°',
        composition: [
            { name: 'Nitrogen', count: 1, color: 'bg-blue-50 text-blue-700 border-blue-100' },
            { name: 'Hydrogen', count: 3, color: 'bg-gray-100 text-gray-800 border-gray-200' }
        ],
        details: {
            name: 'Nitrogen Atom',
            role: 'Central Atom',
            type: 'Non-metal',
            mass: '14.007 u',
            en: '3.04 (Pauling)'
        },
        knowledge: 'Ammonia has a trigonal pyramidal shape. The lone pair on the nitrogen atom repels the bonding pairs, compressing the bond angle.',
        facts: ['Used in fertilizers', 'Household cleaner', 'Refrigerant'],
        atoms: [
            { element: 'N', x: 0, y: 0.5, z: 0, color: 0x3050f8, radius: 1.6 },
            { element: 'H', x: 0, y: -1.0, z: 1.2, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.1, y: -1.0, z: -0.6, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.1, y: -1.0, z: -0.6, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }
        ]
    },
    {
        id: 'ethanol',
        name: 'Ethanol',
        formula: 'C₂H₅OH',
        category: 'organic',
        type: 'Alcohol',
        desc: 'A volatile, flammable, colorless liquid with a characteristic wine-like odor and pungent taste.',
        molarMass: '46.07 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 2, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 6, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Hydroxyl Group',
            role: 'Functional Group',
            type: 'Polar Group',
            mass: '17.007 u',
            en: '3.44 (Pauling)'
        },
        knowledge: 'Ethanol is a 2-carbon alcohol. The hydroxyl group (-OH) makes it polar and able to form hydrogen bonds with water.',
        facts: ['Active ingredient in alcohol', 'Used as fuel', 'Antiseptic'],
        atoms: [
            { element: 'C', x: -1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: 3.5, y: 1.0, z: 0, color: 0xff0d0d, radius: 1.5 },
            { element: 'H', x: 4.5, y: 0.5, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.0, y: 1.0, z: 1.0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.0, y: -1.0, z: 1.0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.0, y: 0, z: -1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.0, y: 1.0, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.0, y: -1.0, z: 1.5, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
            { from: 0, to: 4 }, { from: 0, to: 5 }, { from: 0, to: 6 },
            { from: 1, to: 7 }, { from: 1, to: 8 }
        ]
    },
    {
        id: 'glucose',
        name: 'Glucose',
        formula: 'C₆H₁₂O₆',
        category: 'biochem',
        type: 'Monosaccharide',
        desc: 'A simple sugar with the molecular formula C6H12O6. It is the most abundant monosaccharide.',
        molarMass: '180.16 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 6, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 12, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 6, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Ring Structure',
            role: 'Backbone',
            type: 'Cyclic',
            mass: '180.16 u',
            en: 'Varied'
        },
        knowledge: 'Glucose is stored mainly in the liver and muscles as glycogen. It is the main source of energy for cells.',
        facts: ['Blood sugar', 'Ring structure', 'Fuel for brain'],
        atoms: [
            { element: 'C', x: 0, y: 2, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 1.8, y: 1, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 1.8, y: -1, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 0, y: -2, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: -1.8, y: -1, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'O', x: -1.8, y: 1, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'C', x: 0, y: 4, z: 0, color: 0x333333, radius: 1.4 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 },
            { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 0, to: 6 }
        ]
    },
    {
        id: 'benzene',
        name: 'Benzene',
        formula: 'C₆H₆',
        category: 'organic',
        type: 'Aromatic Ring',
        desc: 'A planar cyclic hydrocarbon with resonance stabilization and equalized carbon-carbon bonds.',
        molarMass: '78.11 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 6, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 6, color: 'bg-gray-100 text-gray-800 border-gray-200' }
        ],
        details: {
            name: 'Aromatic Ring',
            role: 'Core Structure',
            type: 'Conjugated Hydrocarbon',
            mass: '78.11 u',
            en: 'Varied'
        },
        knowledge: 'Benzene is a classic aromatic compound with a ring of six carbon atoms and delocalized π electrons, making it unusually stable and unreactive compared to alkenes.',
        facts: ['Aromatic compound', 'Resonance-stabilized', 'Found in many plastics', 'Carcinogenic', 'Used in gasoline'],
        atoms: [
            { element: 'C', x: 0, y: 2.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 1.7, y: 1.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 1.7, y: -1.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: 0, y: -2.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: -1.7, y: -1.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'C', x: -1.7, y: 1.0, z: 0, color: 0x333333, radius: 1.4 },
            { element: 'H', x: 0, y: 3.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 2.9, y: 1.7, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 2.9, y: -1.7, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 0, y: -3.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.9, y: -1.7, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.9, y: 1.7, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 0, to: 6 }, { from: 1, to: 7 }, { from: 2, to: 8 }, { from: 3, to: 9 }, { from: 4, to: 10 }, { from: 5, to: 11 }
        ]
    },
    {
        id: 'nacl',
        name: 'Sodium Chloride',
        formula: 'NaCl',
        category: 'inorganic',
        type: 'Ionic Compound',
        desc: 'A common ionic salt formed from sodium and chlorine, widely used both as seasoning and in industrial chemistry.',
        molarMass: '58.44 g/mol',
        bondAngle: '180°',
        composition: [
            { name: 'Sodium', count: 1, color: 'bg-yellow-200 text-yellow-800 border-yellow-300' },
            { name: 'Chlorine', count: 1, color: 'bg-green-100 text-green-800 border-green-200' }
        ],
        details: {
            name: 'Ionic Pair',
            role: 'Crystal Building Block',
            type: 'Salt',
            mass: '58.44 u',
            en: 'Varied'
        },
        knowledge: 'Sodium chloride is an ionic compound made of alternating sodium and chloride ions. It forms cubic crystals and dissolves readily in water.',
        facts: ['Common salt', 'Ionic lattice', 'Used in food and de-icing'],
        atoms: [
            { element: 'Na', x: -1.5, y: 0, z: 0, color: 0xf4d03f, radius: 1.5 },
            { element: 'Cl', x: 1.5, y: 0, z: 0, color: 0x1ff01f, radius: 1.8 }
        ],
        bonds: [
            { from: 0, to: 1 }
        ]
    },
    {
        id: 'acetic-acid',
        name: 'Acetic Acid',
        formula: 'CH₃COOH',
        category: 'organic',
        type: 'Carboxylic Acid',
        desc: 'A simple organic acid with a carboxyl functional group, common in vinegar and biochemical pathways.',
        molarMass: '60.05 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 2, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 4, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 2, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carboxyl Group',
            role: 'Functional Group',
            type: 'Organic Acid',
            mass: '60.05 u',
            en: '3.44 (Pauling)'
        },
        knowledge: 'Acetic acid contains a methyl group attached to a carboxyl group. It is sour tasting and commonly found in vinegar.',
        facts: ['Vinegar component', 'Organic acid', 'Used in synthesis'],
        atoms: [
            { element: 'C', x: -1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 0.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: 1.9, y: 0.8, z: 0, color: 0xff0d0d, radius: 1.5 },
            { element: 'O', x: 1.9, y: -0.8, z: 0, color: 0xff0d0d, radius: 1.5 },
            { element: 'H', x: -2.4, y: 0.9, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.4, y: -0.9, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 0, z: 1.2, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 2.7, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 },
            { from: 1, to: 2 },
            { from: 1, to: 3 },
            { from: 0, to: 4 },
            { from: 0, to: 5 },
            { from: 0, to: 6 },
            { from: 2, to: 7 }
        ]
    },
    {
        id: 'so2',
        name: 'Sulfur Dioxide',
        formula: 'SO₂',
        category: 'inorganic',
        type: 'Bent Molecule',
        desc: 'A toxic gas with a bent molecular geometry, produced by combustion of sulfur-containing fuels.',
        molarMass: '64.07 g/mol',
        bondAngle: '119°',
        composition: [
            { name: 'Sulfur', count: 1, color: 'bg-yellow-200 text-yellow-800 border-yellow-300' },
            { name: 'Oxygen', count: 2, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Sulfur Atom',
            role: 'Central Atom',
            type: 'Non-metal',
            mass: '32.06 u',
            en: '2.58 (Pauling)'
        },
        knowledge: 'Sulfur dioxide is a bent molecule with polar bonds. It is a common air pollutant and industrial precursor to sulfuric acid.',
        facts: ['Acid rain precursor', 'Toxic gas', 'Bent geometry'],
        atoms: [
            { element: 'S', x: 0, y: 0, z: 0, color: 0xffff30, radius: 1.8 },
            { element: 'O', x: 1.8, y: 0.8, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 1.8, y: -0.8, z: 0, color: 0xff0d0d, radius: 1.4 }
        ],
        bonds: [
            { from: 0, to: 1 },
            { from: 0, to: 2 }
        ]
    },
    {
        id: 'glucose',
        name: 'Glucose',
        formula: 'C₆H₁₂O₆',
        category: 'organic',
        type: 'Carbohydrate',
        desc: 'A simple sugar that serves as an energy source in living organisms. Essential for cellular respiration.',
        molarMass: '180.16 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 6, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 12, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 6, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carbon Chain',
            role: 'Backbone',
            type: 'Organic Compound',
            mass: '180.16 u',
            en: 'N/A'
        },
        knowledge: 'Glucose is a monosaccharide with a six-carbon ring structure. It is the primary energy source for cells and is stored as glycogen in animals.',
        facts: ['Energy source', 'Blood sugar', 'Photosynthesis product'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 2.25, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 0, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: -0.75, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: -1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 0.75, y: -1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 3, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 3.4, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: 3.4, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 5, to: 6 }, { from: 0, to: 7 }, { from: 1, to: 8 }, { from: 2, to: 9 }, { from: 3, to: 10 }, { from: 4, to: 11 }, { from: 5, to: 12 }
        ]
    },
    {
        id: 'ethanol',
        name: 'Ethanol',
        formula: 'C₂H₅OH',
        category: 'organic',
        type: 'Alcohol',
        desc: 'A volatile, flammable liquid used as a solvent, fuel, and in beverages. Produced by fermentation.',
        molarMass: '46.07 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 2, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 6, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carbon Chain',
            role: 'Hydroxyl Group',
            type: 'Organic Alcohol',
            mass: '46.07 u',
            en: 'N/A'
        },
        knowledge: 'Ethanol is a two-carbon alcohol with a hydroxyl group. It is miscible with water and is used in alcoholic beverages and as a biofuel.',
        facts: ['Fermentation product', 'Biofuel', 'Solvent'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: 2.25, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: -0.75, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 0, y: 0, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 3, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 }, { from: 0, to: 5 }, { from: 1, to: 6 }, { from: 1, to: 7 }, { from: 2, to: 8 }
        ]
    },
    {
        id: 'caffeine',
        name: 'Caffeine',
        formula: 'C₈H₁₀N₄O₂',
        category: 'organic',
        type: 'Alkaloid',
        desc: 'A central nervous system stimulant found in coffee, tea, and cocoa. Increases alertness and reduces fatigue.',
        molarMass: '194.19 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 8, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 10, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Nitrogen', count: 4, color: 'bg-blue-50 text-blue-700 border-blue-100' },
            { name: 'Oxygen', count: 2, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Purine Ring',
            role: 'Stimulant',
            type: 'Alkaloid',
            mass: '194.19 u',
            en: 'N/A'
        },
        knowledge: 'Caffeine is a xanthine alkaloid with a fused ring structure. It acts as an adenosine receptor antagonist, promoting wakefulness.',
        facts: ['Stimulant', 'Coffee component', 'Adenosine blocker'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 2.25, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 0, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: -0.75, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'N', x: -1.5, y: 0, z: 0, color: 0x3050f8, radius: 1.5 },
            { element: 'N', x: 0.75, y: -1.3, z: 0, color: 0x3050f8, radius: 1.5 },
            { element: 'O', x: 3, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: 3.4, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 3.4, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 5, to: 6 }, { from: 0, to: 7 }, { from: 2, to: 8 }, { from: 4, to: 9 }, { from: 1, to: 10 }, { from: 3, to: 11 }, { from: 6, to: 12 }
        ]
    },
    {
        id: 'aspirin',
        name: 'Aspirin',
        formula: 'C₉H₈O₄',
        category: 'organic',
        type: 'NSAID',
        desc: 'A salicylate drug used for pain relief, fever reduction, and anti-inflammatory effects.',
        molarMass: '180.16 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 9, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 8, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 4, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Salicylic Acid',
            role: 'Pain Reliever',
            type: 'Organic Acid',
            mass: '180.16 u',
            en: 'N/A'
        },
        knowledge: 'Aspirin is acetylsalicylic acid, derived from willow bark. It inhibits cyclooxygenase enzymes, reducing prostaglandin production.',
        facts: ['Pain reliever', 'Anti-inflammatory', 'Blood thinner'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 2.25, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 0, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: -0.75, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: -1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 0.75, y: -1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 3, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 3.4, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: 3.4, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 5, to: 6 }, { from: 0, to: 7 }, { from: 2, to: 8 }, { from: 1, to: 9 }, { from: 3, to: 10 }, { from: 4, to: 11 }, { from: 6, to: 12 }
        ]
    },
    {
        id: 'hydrogen-peroxide',
        name: 'Hydrogen Peroxide',
        formula: 'H₂O₂',
        category: 'inorganic',
        type: 'Peroxide',
        desc: 'A strong oxidizer used as a disinfectant and bleaching agent. Decomposes to water and oxygen.',
        molarMass: '34.01 g/mol',
        bondAngle: '94.8°',
        composition: [
            { name: 'Hydrogen', count: 2, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 2, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Oxygen Atoms',
            role: 'Oxidizer',
            type: 'Peroxide',
            mass: '34.01 u',
            en: 'N/A'
        },
        knowledge: 'Hydrogen peroxide has a non-planar structure with a dihedral angle. It is unstable and decomposes exothermically.',
        facts: ['Disinfectant', 'Bleaching agent', 'Unstable compound'],
        atoms: [
            { element: 'O', x: 0, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: -0.75, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 2.25, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 1, to: 3 }
        ]
    },
    {
        id: 'acetone',
        name: 'Acetone',
        formula: 'C₃H₆O',
        category: 'organic',
        type: 'Ketone',
        desc: 'A colorless, volatile liquid used as a solvent and in nail polish remover. Produced by fermentation.',
        molarMass: '58.08 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 3, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 6, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carbonyl Group',
            role: 'Ketone',
            type: 'Organic Solvent',
            mass: '58.08 u',
            en: 'N/A'
        },
        knowledge: 'Acetone is the simplest ketone with a carbonyl group between two methyl groups. It is highly flammable and miscible with water.',
        facts: ['Solvent', 'Nail polish remover', 'Highly flammable'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: -1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: 0, y: 1.5, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.25, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 0, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.25, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 0, z: 1.5, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 1, to: 4 }, { from: 1, to: 5 }, { from: 1, to: 6 }, { from: 2, to: 7 }, { from: 2, to: 8 }, { from: 2, to: 9 }
        ]
    },
    {
        id: 'formaldehyde',
        name: 'Formaldehyde',
        formula: 'CH₂O',
        category: 'organic',
        type: 'Aldehyde',
        desc: 'A colorless gas used in resins and as a disinfectant. Highly reactive and toxic.',
        molarMass: '30.03 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Carbon', count: 1, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 2, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Carbonyl Group',
            role: 'Aldehyde',
            type: 'Organic Gas',
            mass: '30.03 u',
            en: 'N/A'
        },
        knowledge: 'Formaldehyde is the simplest aldehyde with a carbonyl group attached to hydrogen. It is used in embalming and as a preservative.',
        facts: ['Disinfectant', 'Toxic gas', 'Used in resins'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: 1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: -0.75, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }
        ]
    },
    {
        id: 'nitric-acid',
        name: 'Nitric Acid',
        formula: 'HNO₃',
        category: 'inorganic',
        type: 'Strong Acid',
        desc: 'A strong mineral acid used in fertilizers and explosives. Highly corrosive.',
        molarMass: '63.01 g/mol',
        bondAngle: '120°',
        composition: [
            { name: 'Hydrogen', count: 1, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Nitrogen', count: 1, color: 'bg-blue-50 text-blue-700 border-blue-100' },
            { name: 'Oxygen', count: 3, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Nitrate Ion',
            role: 'Acid',
            type: 'Mineral Acid',
            mass: '63.01 u',
            en: 'N/A'
        },
        knowledge: 'Nitric acid is a strong acid that dissociates completely in water. It is used in the production of ammonium nitrate fertilizers.',
        facts: ['Strong acid', 'Corrosive', 'Used in fertilizers'],
        atoms: [
            { element: 'N', x: 0, y: 0, z: 0, color: 0x3050f8, radius: 1.5 },
            { element: 'O', x: 1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: -1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: -1.5, y: -1.3, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 3, to: 4 }
        ]
    },
    {
        id: 'sulfuric-acid',
        name: 'Sulfuric Acid',
        formula: 'H₂SO₄',
        category: 'inorganic',
        type: 'Strong Acid',
        desc: 'A highly corrosive strong acid used in batteries, detergents, and fertilizers.',
        molarMass: '98.08 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Hydrogen', count: 2, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Sulfur', count: 1, color: 'bg-yellow-200 text-yellow-800 border-yellow-300' },
            { name: 'Oxygen', count: 4, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Sulfate Ion',
            role: 'Acid',
            type: 'Mineral Acid',
            mass: '98.08 u',
            en: 'N/A'
        },
        knowledge: 'Sulfuric acid is the strongest acid and is produced in large quantities. It is used in car batteries and the production of fertilizers.',
        facts: ['Strongest acid', 'Used in batteries', 'Industrial chemical'],
        atoms: [
            { element: 'S', x: 0, y: 0, z: 0, color: 0xffff30, radius: 1.8 },
            { element: 'O', x: 1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: -1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 0, y: -1.5, z: 1.5, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: -1.5, y: -1.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 0, y: -2.25, z: 1.5, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 0, to: 2 }, { from: 0, to: 3 }, { from: 0, to: 4 }, { from: 3, to: 5 }, { from: 4, to: 6 }
        ]
    },
    {
        id: 'sodium-hydroxide',
        name: 'Sodium Hydroxide',
        formula: 'NaOH',
        category: 'inorganic',
        type: 'Strong Base',
        desc: 'A caustic base used in soap making, paper production, and drain cleaners.',
        molarMass: '40.00 g/mol',
        bondAngle: '180°',
        composition: [
            { name: 'Sodium', count: 1, color: 'bg-purple-50 text-purple-700 border-purple-100' },
            { name: 'Oxygen', count: 1, color: 'bg-red-50 text-red-700 border-red-100' },
            { name: 'Hydrogen', count: 1, color: 'bg-gray-100 text-gray-800 border-gray-200' }
        ],
        details: {
            name: 'Hydroxide Ion',
            role: 'Base',
            type: 'Alkali',
            mass: '40.00 u',
            en: 'N/A'
        },
        knowledge: 'Sodium hydroxide is a strong base that dissociates completely in water. It is highly corrosive and used in many industrial processes.',
        facts: ['Strong base', 'Caustic', 'Used in soap'],
        atoms: [
            { element: 'Na', x: 0, y: 0, z: 0, color: 0x8a2be2, radius: 1.8 },
            { element: 'O', x: 2, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.75, y: 0.8, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 1, to: 2 }
        ]
    },
    {
        id: 'potassium-chloride',
        name: 'Potassium Chloride',
        formula: 'KCl',
        category: 'inorganic',
        type: 'Salt',
        desc: 'A salt used as a fertilizer and in medical treatments for potassium deficiency.',
        molarMass: '74.55 g/mol',
        bondAngle: 'N/A',
        composition: [
            { name: 'Potassium', count: 1, color: 'bg-purple-50 text-purple-700 border-purple-100' },
            { name: 'Chlorine', count: 1, color: 'bg-green-50 text-green-700 border-green-100' }
        ],
        details: {
            name: 'Ionic Bond',
            role: 'Electrolyte',
            type: 'Salt',
            mass: '74.55 u',
            en: 'N/A'
        },
        knowledge: 'Potassium chloride is an ionic compound with a crystal lattice structure. It is essential for nerve function and is used as a salt substitute.',
        facts: ['Fertilizer', 'Salt substitute', 'Medical use'],
        atoms: [
            { element: 'K', x: 0, y: 0, z: 0, color: 0x8a2be2, radius: 2.0 },
            { element: 'Cl', x: 3, y: 0, z: 0, color: 0x1ff01f, radius: 1.7 }
        ],
        bonds: [
            { from: 0, to: 1 }
        ]
    },
    {
        id: 'vitamin-c',
        name: 'Vitamin C',
        formula: 'C₆H₈O₆',
        category: 'biochem',
        type: 'Vitamin',
        desc: 'An essential vitamin for immune function, collagen synthesis, and antioxidant activity.',
        molarMass: '176.12 g/mol',
        bondAngle: '109.5°',
        composition: [
            { name: 'Carbon', count: 6, color: 'bg-gray-800 text-white border-gray-900' },
            { name: 'Hydrogen', count: 8, color: 'bg-gray-100 text-gray-800 border-gray-200' },
            { name: 'Oxygen', count: 6, color: 'bg-red-50 text-red-700 border-red-100' }
        ],
        details: {
            name: 'Ascorbic Acid',
            role: 'Antioxidant',
            type: 'Vitamin',
            mass: '176.12 u',
            en: 'N/A'
        },
        knowledge: 'Vitamin C is ascorbic acid, essential for humans as they cannot synthesize it. It prevents scurvy and supports immune function.',
        facts: ['Antioxidant', 'Immune booster', 'Prevents scurvy'],
        atoms: [
            { element: 'C', x: 0, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 0, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 2.25, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 1.5, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: 0, y: 2.6, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'C', x: -0.75, y: 1.3, z: 0, color: 0x333333, radius: 1.6 },
            { element: 'O', x: -1.5, y: 0, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 0.75, y: -1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 3, y: 1.3, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: -0.75, y: 3.4, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'O', x: 1.5, y: 3.4, z: 0, color: 0xff0d0d, radius: 1.4 },
            { element: 'H', x: 2.25, y: -0.8, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -1.5, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: 0.5, z: 1.5, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 0.75, y: -2.1, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 3.75, y: 1.3, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: -0.75, y: 4.2, z: 0, color: 0xffffff, radius: 1.0 },
            { element: 'H', x: 1.5, y: 4.2, z: 0, color: 0xffffff, radius: 1.0 }
        ],
        bonds: [
            { from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 4 }, { from: 4, to: 5 }, { from: 5, to: 0 },
            { from: 5, to: 6 }, { from: 0, to: 7 }, { from: 2, to: 8 }, { from: 4, to: 9 }, { from: 3, to: 10 }, { from: 1, to: 11 }, { from: 6, to: 12 }, { from: 6, to: 13 }, { from: 7, to: 14 }, { from: 8, to: 15 }, { from: 9, to: 16 }, { from: 10, to: 17 }
        ]
    }
];

let currentMolecule = molecules[0];
let currentFeature = null;
let scene, camera, renderer, controls;
let moleculeGroup;
let isAutoRotating = false;

function initTheme() {
    const savedTheme = localStorage.getItem('site-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    document.documentElement.classList.toggle('dark', theme === 'dark');
    updateThemeButton();
}

function toggleTheme() {
    const html = document.documentElement;
    const nextDark = !html.classList.contains('dark');
    html.classList.toggle('dark', nextDark);
    localStorage.setItem('site-theme', nextDark ? 'dark' : 'light');
    updateThemeButton();
}

function updateThemeButton() {
    const btn = document.getElementById('themeToggleBtn');
    if (!btn) return;
    btn.innerHTML = `<i class="fa-solid ${document.documentElement.classList.contains('dark') ? 'fa-sun' : 'fa-moon'}"></i>`;
    btn.title = document.documentElement.classList.contains('dark') ? 'Switch to light mode' : 'Switch to dark mode';
}

function init() {
    initTheme();
    renderList(molecules);
    initThreeJS();
    selectMolecule(currentMolecule);
    document.getElementById('moleculeCount').textContent = `${molecules.length} molecules`;

    document.getElementById('searchInput').addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = molecules.filter(m =>
            m.name.toLowerCase().includes(term) ||
            m.formula.toLowerCase().includes(term)
        );
        renderList(filtered);
    });
}

function filterByElement(element) {
    const filtered = molecules.filter(m => m.composition.some(c => c.name === element));
    renderList(filtered);
    const searchInput = document.getElementById('searchInput');
    if (searchInput) searchInput.value = '';
}

function renderList(data) {
    const list = document.getElementById('moleculeList');
    list.innerHTML = '';

    if (data.length === 0) {
        list.innerHTML = '<div class="text-center text-gray-400 py-4 text-sm">No molecules found</div>';
        const countEl = document.getElementById('moleculeCount');
        if (countEl) countEl.textContent = '0 molecules';
        return;
    }

    const countEl = document.getElementById('moleculeCount');
    if (countEl) countEl.textContent = `${data.length} molecules`;

    data.forEach(m => {
        const isFavorite = getFavorites().includes(m.id);
        const item = document.createElement('div');
        item.className = `nav-item p-3 rounded-lg cursor-pointer flex items-center justify-between group ${currentMolecule.id === m.id ? 'active' : ''}`;
        item.onclick = () => selectMolecule(m);
        item.innerHTML = `
            <div class="flex items-center gap-3">
                <div class="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 group-hover:text-green-600 transition">
                    <i class="fa-solid fa-cube"></i>
                </div>
                <div>
                    <h4 class="text-sm font-medium text-gray-800">${m.name}</h4>
                    <p class="text-xs text-gray-500">${m.category}</p>
                </div>
            </div>
            <div class="flex items-center gap-2">
                <button onclick="event.stopPropagation(); toggleFavorite('${m.id}')" class="text-gray-400 hover:text-yellow-500 transition ${isFavorite ? 'text-yellow-500' : ''}">
                    <i class="fa-solid fa-star"></i>
                </button>
                <i class="fa-solid fa-chevron-right text-xs text-gray-300 group-hover:text-green-600"></i>
            </div>
        `;
        list.appendChild(item);
    });
}

function filterCategory(cat) {
    document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.textContent.toLowerCase() === cat || (cat === 'all' && btn.textContent === 'All')) {
            btn.classList.remove('bg-white', 'text-gray-600', 'border', 'border-gray-200');
            btn.classList.add('bg-green-600', 'text-white');
        } else {
            btn.classList.add('bg-white', 'text-gray-600', 'border', 'border-gray-200');
            btn.classList.remove('bg-green-600', 'text-white');
        }
    });

    if (cat === 'all') {
        renderList(molecules);
        document.getElementById('moleculeCount').textContent = `${molecules.length} molecules`;
    } else {
        const filtered = molecules.filter(m => m.category === cat);
        renderList(filtered);
        document.getElementById('moleculeCount').textContent = `${filtered.length} molecules`;
    }
}

function openFeature(feature) {
    currentFeature = feature;
    updateTopNavButtons();
    document.getElementById('defaultRightSidebar').classList.add('hidden');
    const panel = document.getElementById('featurePanel');
    panel.classList.remove('hidden');
    renderFeature(feature);
}

function closeFeature() {
    currentFeature = null;
    updateTopNavButtons();
    document.getElementById('featurePanel').classList.add('hidden');
    document.getElementById('defaultRightSidebar').classList.remove('hidden');
}

function updateTopNavButtons() {
    document.querySelectorAll('.top-nav-item').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.feature === currentFeature);
    });
}

function renderFeature(feature) {
    const title = document.getElementById('featureTitle');
    const subtitle = document.getElementById('featureSubtitle');
    const content = document.getElementById('featureContent');
    if (!title || !subtitle || !content) return;

    if (feature === 'gallery') {
        title.innerText = 'Molecule Gallery';
        subtitle.innerText = 'Browse animated cards and preview all available structures.';
        content.innerHTML = renderGalleryContent();
    } else if (feature === 'library') {
        title.innerText = 'Molecule Library';
        subtitle.innerText = 'Search by name, category, and molecular type.';
        content.innerHTML = renderLibraryContent();
    } else if (feature === 'notebook') {
        title.innerText = 'Chemistry Notebook';
        subtitle.innerText = `Notes for ${currentMolecule.name}`;
        content.innerHTML = renderNotebookContent();
        renderNotes();
    }
}

function selectMoleculeById(id) {
    const molecule = molecules.find(item => item.id === id);
    if (!molecule) return;
    selectMolecule(molecule);
}

function renderGalleryContent() {
    return `
        <div class="grid grid-cols-1 gap-3">
            ${molecules.map(m => `
                <div onclick="selectMoleculeById('${m.id}'); openFeature('gallery');" class="cursor-pointer rounded-2xl border border-gray-200 p-4 bg-gray-50 hover:border-green-400 transition">
                    <div class="flex items-center justify-between mb-3">
                        <span class="text-xs uppercase tracking-[0.2em] text-gray-400">${m.category}</span>
                        <span class="text-xs text-gray-500">${m.type}</span>
                    </div>
                    <h4 class="text-lg font-semibold text-gray-900 mb-2">${m.name}</h4>
                    <p class="text-sm text-gray-600 leading-relaxed">${m.desc}</p>
                    <div class="mt-3 flex flex-wrap gap-2 text-xs">
                        ${m.composition.map(c => `<span class="px-2 py-1 rounded-full bg-white border text-gray-500">${c.count}x ${c.name}</span>`).join('')}
                    </div>
                </div>`).join('')}
        </div>`;
}

function renderLibraryContent() {
    return `
        <div class="space-y-3">
            ${molecules.map(m => `
                <div class="rounded-2xl border border-gray-200 p-4 bg-white shadow-sm">
                    <div class="flex items-start justify-between gap-3">
                        <div>
                            <p class="text-xs uppercase tracking-[0.2em] text-gray-400 mb-1">${m.category}</p>
                            <h4 class="font-semibold text-gray-900">${m.name}</h4>
                            <p class="text-sm text-gray-500">${m.formula}</p>
                        </div>
                        <button onclick="selectMoleculeById('${m.id}')" class="text-green-600 text-sm font-semibold hover:text-green-700">View</button>
                    </div>
                    <div class="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-500">
                        <div class="rounded-lg bg-gray-50 p-2">Molar mass: ${m.molarMass}</div>
                        <div class="rounded-lg bg-gray-50 p-2">Bond angle: ${m.bondAngle}</div>
                    </div>
                </div>`).join('')}
        </div>`;
}

function renderNotebookContent() {
    return `
        <div class="space-y-6">
            <div>
                <label class="block text-xs text-gray-500 uppercase tracking-[0.2em] mb-2">Current Molecule</label>
                <div class="rounded-2xl border border-gray-200 bg-gradient-to-r from-green-50 to-blue-50 p-4 shadow-sm">
                    <h4 class="font-bold text-gray-900 text-lg">${currentMolecule.name}</h4>
                    <p class="text-sm text-gray-600 mt-1">${currentMolecule.formula} • ${currentMolecule.type}</p>
                    <div class="mt-2 flex items-center gap-2">
                        <span class="px-2 py-1 bg-white rounded-full text-xs font-medium text-gray-700">${currentMolecule.category}</span>
                        <span class="text-xs text-gray-500">Molar Mass: ${currentMolecule.molarMass}</span>
                    </div>
                </div>
            </div>

            <div>
                <label class="block text-xs text-gray-500 uppercase tracking-[0.2em] mb-3">Create Note</label>

                <div class="mb-3">
                    <select id="noteCategory" class="w-full rounded-xl border border-gray-200 p-3 text-sm focus:ring-2 focus:ring-green-200 bg-white">
                        <option value="observation">🔍 Observation</option>
                        <option value="reaction">⚗️ Chemical Reaction</option>
                        <option value="property">📊 Property Analysis</option>
                        <option value="study">📚 Study Notes</option>
                        <option value="experiment">🧪 Experiment</option>
                        <option value="other">📝 Other</option>
                    </select>
                </div>

                <div class="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
                    <div class="flex flex-wrap gap-2 mb-3 pb-3 border-b border-gray-100">
                        <button onclick="formatText('bold')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Bold"><i class="fa-solid fa-bold"></i></button>
                        <button onclick="formatText('italic')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Italic"><i class="fa-solid fa-italic"></i></button>
                        <button onclick="formatText('underline')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Underline"><i class="fa-solid fa-underline"></i></button>
                        <div class="w-px h-8 bg-gray-200 mx-1"></div>
                        <button onclick="insertSymbol('→')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Arrow">→</button>
                        <button onclick="insertSymbol('Δ')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Delta">Δ</button>
                        <button onclick="insertSymbol('≈')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Approximately">≈</button>
                        <button onclick="insertSymbol('°')" class="p-2 rounded-lg hover:bg-gray-100 transition text-gray-600" title="Degree">°</button>
                    </div>

                    <textarea id="noteInput" rows="6" class="w-full border-0 resize-none text-sm text-gray-800 focus:ring-0 placeholder-gray-400" placeholder="Write your detailed observations, reactions, calculations, or study notes here... Use the toolbar above for formatting!"></textarea>
                </div>

                <div class="flex gap-3 mt-3">
                    <button onclick="saveNote()" class="flex-1 rounded-xl bg-gradient-to-r from-green-500 to-green-600 text-white py-3 font-semibold hover:from-green-600 hover:to-green-700 transition shadow-lg hover:shadow-xl transform hover:-translate-y-0.5">
                        <i class="fa-solid fa-save mr-2"></i>Save Note
                    </button>
                    <button onclick="clearNote()" class="px-4 rounded-xl border border-gray-200 text-gray-600 py-3 font-semibold hover:bg-gray-50 transition">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>

            <div>
                <div class="flex items-center justify-between mb-4">
                    <h4 class="text-lg font-bold text-gray-900">Research Notes</h4>
                    <div class="flex gap-2">
                        <input type="text" id="noteSearch" placeholder="Search notes..." class="px-3 py-2 rounded-lg border border-gray-200 text-sm focus:ring-2 focus:ring-green-200" oninput="searchNotes()">
                        <button onclick="exportNotes()" class="px-3 py-2 rounded-lg bg-blue-500 text-white text-sm font-medium hover:bg-blue-600 transition">
                            <i class="fa-solid fa-download"></i>
                        </button>
                    </div>
                </div>

                <div id="notesList" class="space-y-4 max-h-96 overflow-y-auto"></div>
            </div>
        </div>`;
}

function getNoteStorageKey() {
    return `chemistry-notes-${currentMolecule.id}`;
}

function saveNote() {
    const noteInput = document.getElementById('noteInput');
    const categorySelect = document.getElementById('noteCategory');
    if (!noteInput || !categorySelect) return;
    const text = noteInput.value.trim();
    if (!text) return;
    const category = categorySelect.value;
    const key = getNoteStorageKey();
    const notes = JSON.parse(localStorage.getItem(key) || '[]');
    notes.unshift({
        text,
        category,
        date: new Date().toLocaleString(),
        id: Date.now()
    });
    localStorage.setItem(key, JSON.stringify(notes));
    noteInput.value = '';
    // Force re-render after a short delay to ensure DOM updates
    setTimeout(() => renderNotes(), 50);
}

function renderNotes(notesToShow = null) {
    const notesList = document.getElementById('notesList');
    if (!notesList) return;
    const key = getNoteStorageKey();
    const allNotes = JSON.parse(localStorage.getItem(key) || '[]');
    const notes = notesToShow || allNotes;

    if (notes.length === 0) {
        notesList.innerHTML = '<div class="text-center py-8"><i class="fa-solid fa-sticky-note text-4xl text-gray-300 mb-3"></i><p class="text-sm text-gray-500">No notes found. Start documenting your research!</p></div>';
        return;
    }

    const categoryIcons = {
        observation: '🔍',
        reaction: '⚗️',
        property: '📊',
        study: '📚',
        experiment: '🧪',
        other: '📝'
    };

    notesList.innerHTML = notes.map(note => `
        <div class="note-card group rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-300 animate-fade-in">
            <div class="flex items-start justify-between mb-3">
                <div class="flex items-center gap-2">
                    <span class="text-lg">${categoryIcons[note.category] || '📝'}</span>
                    <span class="px-2 py-1 bg-gray-100 rounded-full text-xs font-medium text-gray-600 capitalize">${note.category}</span>
                </div>
                <button onclick="deleteNote(${note.id})" class="text-gray-400 hover:text-red-500 transition opacity-0 group-hover:opacity-100">
                    <i class="fa-solid fa-trash text-xs"></i>
                </button>
            </div>
            <p class="text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">${note.text}</p>
            <div class="mt-3 flex items-center justify-between">
                <p class="text-xs text-gray-400">${note.date}</p>
                <button onclick="editNote(${note.id})" class="text-xs text-blue-500 hover:text-blue-700 transition">Edit</button>
            </div>
        </div>
    `).join('');
}

function formatText(command) {
    const textarea = document.getElementById('noteInput');
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = textarea.value.substring(start, end);

    let formattedText = selectedText;
    switch (command) {
        case 'bold':
            formattedText = `**${selectedText}**`;
            break;
        case 'italic':
            formattedText = `*${selectedText}*`;
            break;
        case 'underline':
            formattedText = `__${selectedText}__`;
            break;
    }

    textarea.value = textarea.value.substring(0, start) + formattedText + textarea.value.substring(end);
    textarea.focus();
    textarea.setSelectionRange(start + formattedText.length, start + formattedText.length);
}

function insertSymbol(symbol) {
    const textarea = document.getElementById('noteInput');
    if (!textarea) return;

    const start = textarea.selectionStart;
    textarea.value = textarea.value.substring(0, start) + symbol + textarea.value.substring(start);
    textarea.focus();
    textarea.setSelectionRange(start + symbol.length, start + symbol.length);
}

function clearNote() {
    const noteInput = document.getElementById('noteInput');
    if (noteInput) noteInput.value = '';
}

function searchNotes() {
    const searchInput = document.getElementById('noteSearch');
    if (!searchInput) return;

    const query = searchInput.value.toLowerCase();
    const key = getNoteStorageKey();
    const allNotes = JSON.parse(localStorage.getItem(key) || '[]');

    if (!query) {
        renderNotes();
        return;
    }

    const filteredNotes = allNotes.filter(note =>
        note.text.toLowerCase().includes(query) ||
        note.category.toLowerCase().includes(query)
    );
    renderNotes(filteredNotes);
}

function exportNotes() {
    const key = getNoteStorageKey();
    const notes = JSON.parse(localStorage.getItem(key) || '[]');

    if (notes.length === 0) {
        alert('No notes to export!');
        return;
    }

    const exportText = notes.map(note =>
        `[${note.category.toUpperCase()}] ${note.date}\n${note.text}\n\n`
    ).join('---\n\n');

    const blob = new Blob([exportText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${currentMolecule.name}-notes.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function deleteNote(noteId) {
    if (!confirm('Delete this note?')) return;

    const key = getNoteStorageKey();
    const notes = JSON.parse(localStorage.getItem(key) || '[]');
    const filteredNotes = notes.filter(note => note.id !== noteId);
    localStorage.setItem(key, JSON.stringify(filteredNotes));
    renderNotes();
}

function editNote(noteId) {
    const key = getNoteStorageKey();
    const notes = JSON.parse(localStorage.getItem(key) || '[]');
    const note = notes.find(n => n.id === noteId);
    if (!note) return;

    const noteInput = document.getElementById('noteInput');
    const categorySelect = document.getElementById('noteCategory');

    if (noteInput) noteInput.value = note.text;
    if (categorySelect) categorySelect.value = note.category;

    // Remove the note so it can be saved as edited
    const filteredNotes = notes.filter(n => n.id !== noteId);
    localStorage.setItem(key, JSON.stringify(filteredNotes));
    renderNotes();
}

function selectMolecule(m) {
    currentMolecule = m;
    document.getElementById('mainTitle').innerText = m.name;
    document.getElementById('mainSubtitle').innerText = `${m.formula} / ${m.type}`;
    document.getElementById('funcDesc').innerText = m.desc;
    document.getElementById('molarMass').innerText = m.molarMass;
    document.getElementById('bondAngle').innerText = m.bondAngle;

    const compContainer = document.getElementById('compositionTags');
    compContainer.innerHTML = m.composition.map(c =>
        `<button type="button" onclick="filterByElement('${c.name}')" class="px-2 py-1 ${c.color} text-xs rounded-full border border-gray-200 hover:bg-green-100 transition">${c.count}× ${c.name}</button>`
    ).join('');
    const hint = document.getElementById('compositionHint');
    if (hint) hint.textContent = 'Click an element to filter the molecule list by composition.';

    document.getElementById('detailName').innerText = m.details.name;
    document.getElementById('detailType').innerText = m.details.type;
    document.getElementById('detailMass').innerText = m.details.mass;
    document.getElementById('detailEN').innerText = m.details.en;
    document.getElementById('knowledgeBase').innerText = m.knowledge;

    ['mainTitle', 'mainSubtitle', 'funcDesc', 'compositionTags', 'knowledgeBase'].forEach(applyFadeIn);
    renderList(molecules);
    loadMolecule(m);
    if (currentFeature) {
        renderFeature(currentFeature);
    }
}

function applyFadeIn(id) {
    const element = document.getElementById(id);
    if (!element) return;
    element.classList.remove('fade-in');
    void element.offsetWidth;
    element.classList.add('fade-in');
}

function initThreeJS() {
    const container = document.getElementById('canvas-container');
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xeef2f3);
    scene.fog = new THREE.Fog(0xeef2f3, 10, 50);

    camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    camera.position.z = 15;
    camera.position.y = 5;

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 30;

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
    dirLight.position.set(10, 20, 10);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    scene.add(dirLight);

    const pointLight = new THREE.PointLight(0xffffff, 0.5);
    pointLight.position.set(-10, 10, -10);
    scene.add(pointLight);

    window.addEventListener('resize', () => {
        const width = container.clientWidth;
        const height = container.clientHeight;
        renderer.setSize(width, height);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    });

    animate();
}

function loadMolecule(m) {
    const spinner = document.getElementById('loading-spinner');
    spinner.classList.remove('hidden');

    setTimeout(() => {
        if (moleculeGroup) {
            scene.remove(moleculeGroup);
        }

        moleculeGroup = new THREE.Group();

        m.atoms.forEach(atom => {
            const geometry = new THREE.SphereGeometry(atom.radius, 32, 32);
            const material = new THREE.MeshPhysicalMaterial({
                color: atom.color,
                metalness: 0.1,
                roughness: 0.3,
                clearcoat: 0.8,
                clearcoatRoughness: 0.1
            });
            const sphere = new THREE.Mesh(geometry, material);
            sphere.position.set(atom.x, atom.y, atom.z);
            sphere.castShadow = true;
            sphere.receiveShadow = true;
            moleculeGroup.add(sphere);
        });

        const bondMaterial = new THREE.MeshStandardMaterial({ color: 0x888888, roughness: 0.4 });

        m.bonds.forEach(bond => {
            const start = new THREE.Vector3(m.atoms[bond.from].x, m.atoms[bond.from].y, m.atoms[bond.from].z);
            const end = new THREE.Vector3(m.atoms[bond.to].x, m.atoms[bond.to].y, m.atoms[bond.to].z);
            const distance = start.distanceTo(end);
            const cylinderGeometry = new THREE.CylinderGeometry(0.3, 0.3, distance, 16);
            const cylinder = new THREE.Mesh(cylinderGeometry, bondMaterial);
            const midpoint = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
            cylinder.position.copy(midpoint);
            cylinder.lookAt(end);
            cylinder.rotateX(Math.PI / 2);
            cylinder.castShadow = true;
            moleculeGroup.add(cylinder);
        });

        const box = new THREE.Box3().setFromObject(moleculeGroup);
        const center = box.getCenter(new THREE.Vector3());
        moleculeGroup.position.sub(center);

        scene.add(moleculeGroup);

        spinner.classList.add('hidden');
    }, 300);
}

function animate() {
    requestAnimationFrame(animate);

    if (isAutoRotating && moleculeGroup) {
        moleculeGroup.rotation.y += 0.005;
        moleculeGroup.rotation.x += 0.002;
    }

    controls.update();
    renderer.render(scene, camera);
}

function toggleAutoRotate() {
    isAutoRotating = !isAutoRotating;
    const btn = document.getElementById('autoRotateBtn');
    if (isAutoRotating) {
        btn.classList.add('text-green-600', 'bg-green-50');
    } else {
        btn.classList.remove('text-green-600', 'bg-green-50');
    }
}

function resetView() {
    if (!moleculeGroup) return;
    moleculeGroup.rotation.set(0, 0, 0);
    camera.position.set(0, 5, 15);
    camera.lookAt(0, 0, 0);
    controls.reset();
}

function takeScreenshot() {
    const canvas = renderer.domElement;
    const link = document.createElement('a');
    link.download = `${currentMolecule.name}_3d.png`;
    link.href = canvas.toDataURL();
    link.click();
}

function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
}

function toggleFavorite(id) {
    const favs = getFavorites();
    const index = favs.indexOf(id);
    if (index > -1) {
        favs.splice(index, 1);
    } else {
        favs.push(id);
    }
    localStorage.setItem('favorites', JSON.stringify(favs));
    renderList(molecules); // Refresh to update star colors
}

function showFavorites() {
    const favs = getFavorites();
    const filtered = molecules.filter(m => favs.includes(m.id));
    renderList(filtered);
}

let appInitialized = false;

function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen();
    } else {
        document.exitFullscreen();
    }
}

function initializeApp() {
    if (appInitialized) return;
    appInitialized = true;
    init();
}

if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initializeApp();
}

document.addEventListener('DOMContentLoaded', initializeApp);
window.addEventListener('load', initializeApp);
