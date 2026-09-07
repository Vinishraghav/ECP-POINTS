export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: string;
  points: number;
  image: string;
  category: 'beginner' | 'intermediate' | 'advanced';
  content: {
    sections: {
      title: string;
      paragraphs: string[];
    }[];
    tips: string[];
    didYouKnow?: string;
  };
}

export const ECO_LESSONS: Lesson[] = [
  {
    id: '1',
    title: 'Introduction to Sustainability',
    description: 'Learn the basics of sustainable living and its importance',
    duration: '10 min',
    points: 10,
    image: 'sustainability',
    category: 'beginner',
    content: {
      sections: [
        {
          title: 'What is Sustainability?',
          paragraphs: [
            'Sustainability means meeting our own needs without compromising the ability of future generations to meet their own needs. It encompasses three main pillars: environmental protection, social development, and economic growth.',
            'The concept originated from the 1987 Brundtland Report, which highlighted the importance of balancing current needs with those of the future.'
          ]
        },
        {
          title: 'Why It Matters',
          paragraphs: [
            'Our current consumption patterns are depleting natural resources faster than they can be replenished. By adopting sustainable practices, we can reduce our ecological footprint and ensure resources are available for future generations.',
            'Sustainability also helps combat climate change, preserve biodiversity, and create more equitable societies.'
          ]
        }
      ],
      tips: [
        'Start with small changes like using reusable bags and water bottles',
        'Be mindful of your energy and water consumption',
        'Support businesses that prioritize sustainability'
      ],
      didYouKnow: 'If everyone lived like the average American, we would need 5 Earths to sustain our current consumption patterns.'
    }
  },
  {
    id: '2',
    title: 'Waste Management Mastery',
    description: 'Master the art of reducing, reusing, and recycling',
    duration: '15 min',
    points: 15,
    image: 'waste',
    category: 'intermediate',
    content: {
      sections: [
        {
          title: 'The 5 R\'s of Waste Management',
          paragraphs: [
            '1. Refuse: Say no to unnecessary items like plastic straws and single-use plastics.',
            '2. Reduce: Minimize your consumption and only buy what you need.',
            '3. Reuse: Find new purposes for items instead of throwing them away.',
            '4. Repurpose: Get creative with items that can serve multiple functions.',
            '5. Recycle: Properly sort and recycle materials according to local guidelines.'
          ]
        },
        {
          title: 'Composting Basics',
          paragraphs: [
            'Composting organic waste can reduce household waste by up to 30%. It creates nutrient-rich soil and reduces methane emissions from landfills.',
            'You can compost fruit and vegetable scraps, coffee grounds, eggshells, and yard waste.'
          ]
        }
      ],
      tips: [
        'Start a small compost bin in your backyard or use a countertop composter',
        'Learn your local recycling guidelines - they vary by location',
        'Bring your own containers to restaurants for leftovers'
      ]
    }
  },
  {
    id: '3',
    title: 'Energy Conservation',
    description: 'Discover ways to save energy at home and work',
    duration: '12 min',
    points: 12,
    image: 'energy',
    category: 'beginner',
    content: {
      sections: [
        {
          title: 'Home Energy Efficiency',
          paragraphs: [
            'Heating and cooling account for nearly 50% of home energy use. Simple changes like proper insulation and using a programmable thermostat can make a big difference.',
            'LED bulbs use up to 90% less energy than traditional incandescent bulbs and last 25 times longer.'
          ]
        },
        {
          title: 'Smart Power Usage',
          paragraphs: [
            'Many electronics consume energy even when turned off. Use power strips to completely cut power to devices when not in use.',
            'Energy Star certified appliances can reduce energy use by 10-50% compared to standard models.'
          ]
        }
      ],
      tips: [
        'Wash clothes in cold water - 90% of energy used by washing machines goes to heating water',
        'Seal air leaks around windows and doors to prevent energy loss',
        'Use natural light during the day instead of artificial lighting'
      ]
    }
  },
  {
    id: '4',
    title: 'Sustainable Transportation',
    description: 'Learn eco-friendly ways to get around',
    duration: '14 min',
    points: 14,
    image: 'transportation',
    category: 'intermediate',
    content: {
      sections: [
        {
          title: 'Green Commuting Options',
          paragraphs: [
            'Transportation accounts for about 29% of greenhouse gas emissions. Choosing alternatives to single-occupancy vehicles can significantly reduce your carbon footprint.',
            'Walking, biking, carpooling, and using public transportation are all excellent alternatives.'
          ]
        },
        {
          title: 'Eco-Driving Tips',
          paragraphs: [
            'If you must drive, practice eco-driving techniques: maintain steady speeds, avoid rapid acceleration and braking, and keep your tires properly inflated.',
            'Regular vehicle maintenance can improve fuel efficiency by 4-40%.'
          ]
        }
      ],
      tips: [
        'Try "bike to work" days once or twice a week',
        'Combine errands into one trip to reduce total miles driven',
        'Consider electric or hybrid vehicles for your next car purchase'
      ]
    }
  },
  {
    id: '5',
    title: 'Sustainable Eating',
    description: 'How your food choices impact the planet',
    duration: '18 min',
    points: 18,
    image: 'food',
    category: 'intermediate',
    content: {
      sections: [
        {
          title: 'The Impact of Food Choices',
          paragraphs: [
            'Food production accounts for about 26% of global greenhouse gas emissions. Animal-based foods generally have a higher carbon footprint than plant-based foods.',
            'Beef production emits about 60 kg of greenhouse gases per kg of meat, while plant-based proteins like lentils emit just 0.9 kg.'
          ]
        },
        {
          title: 'Sustainable Food Practices',
          paragraphs: [
            'Eating locally and seasonally reduces the carbon footprint of your food by minimizing transportation distances.',
            'Reducing food waste is another critical aspect of sustainable eating - about one-third of all food produced is wasted.'
          ]
        }
      ],
      tips: [
        'Try "Meatless Mondays" to reduce your meat consumption',
        'Plan meals to avoid food waste',
        'Start a small herb or vegetable garden at home'
      ]
    }
  },
  {
    id: '6',
    title: 'Water Conservation',
    description: 'Learn to use water more efficiently',
    duration: '12 min',
    points: 12,
    image: 'water',
    category: 'beginner',
    content: {
      sections: [
        {
          title: 'The Global Water Crisis',
          paragraphs: [
            'While 70% of the Earth\'s surface is covered by water, only 2.5% is freshwater, and less than 1% is accessible for human use.',
            'Many regions around the world face water scarcity, and climate change is expected to exacerbate this issue.'
          ]
        },
        {
          title: 'Water-Saving Tips',
          paragraphs: [
            'Fixing a single dripping faucet can save up to 3,000 gallons of water per year.',
            'Taking shorter showers and turning off the tap while brushing your teeth can save thousands of gallons of water annually.'
          ]
        }
      ],
      tips: [
        'Install low-flow showerheads and faucet aerators',
        'Collect rainwater for watering plants',
        'Only run dishwashers and washing machines with full loads'
      ]
    }
  },
  {
    id: '7',
    title: 'Sustainable Fashion',
    description: 'The impact of clothing choices on the environment',
    duration: '16 min',
    points: 16,
    image: 'fashion',
    category: 'intermediate',
    content: {
      sections: [
        {
          title: 'The True Cost of Fashion',
          paragraphs: [
            'The fashion industry is responsible for 10% of annual global carbon emissions - more than all international flights and maritime shipping combined.',
            'It takes about 2,700 liters of water to produce one cotton shirt - enough for one person to drink for 2.5 years.'
          ]
        },
        {
          title: 'Building a Sustainable Wardrobe',
          paragraphs: [
            'Buying second-hand, choosing quality over quantity, and supporting ethical brands are key to sustainable fashion.',
            'Proper care of clothing - washing in cold water, air drying, and repairing items - can significantly extend their lifespan.'
          ]
        }
      ],
      tips: [
        'Follow the 30-wear rule: only buy items you\'ll wear at least 30 times',
        'Organize clothing swaps with friends',
        'Learn basic sewing skills to repair and alter clothing'
      ]
    }
  },
  {
    id: '8',
    title: 'Zero Waste Living',
    description: 'Reducing your waste to virtually nothing',
    duration: '20 min',
    points: 20,
    image: 'zerowaste',
    category: 'advanced',
    content: {
      sections: [
        {
          title: 'The Zero Waste Philosophy',
          paragraphs: [
            'Zero waste is a set of principles focused on waste prevention that encourages the redesign of resource life cycles so that all products are reused.',
            'The goal is for no trash to be sent to landfills, incinerators, or the ocean.'
          ]
        },
        {
          title: 'Getting Started',
          paragraphs: [
            'Start by conducting a trash audit to understand what you\'re throwing away, then find alternatives for those items.',
            'Focus on the 5 R\'s: Refuse, Reduce, Reuse, Recycle, and Rot (compost).'
          ]
        }
      ],
      tips: [
        'Carry a zero-waste kit (reusable bag, water bottle, utensils, straw, and container)',
        'Shop at bulk food stores using your own containers',
        'Make your own cleaning and personal care products'
      ],
      didYouKnow: 'The average person generates about 4.4 pounds of trash per day, which adds up to about 1,600 pounds per year.'
    }
  }
];

// Helper function to get lessons by category
export const getLessonsByCategory = (category: string) => {
  return ECO_LESSONS.filter(lesson => lesson.category === category);
};

// Helper function to get a single lesson by ID
export const getLessonById = (id: string) => {
  return ECO_LESSONS.find(lesson => lesson.id === id);
};
