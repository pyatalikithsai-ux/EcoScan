import { useState, useRef, useEffect } from 'react';
import { MessageCircle, Send, X, Recycle, Trash2, Leaf, AlertCircle } from 'lucide-react';

const WasteSegregationChatbot = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "🌱 Hi! I'm EcoBot, your comprehensive waste management assistant! I can help you with:\n\n🗂️ **Waste Identification** - Where does any item go?\n♻️ **Recycling Guidelines** - Codes, processes, and tips\n🌿 **Composting Help** - Start and maintain your compost\n⚠️ **Hazardous Waste** - Safe disposal methods\n🏠 **Home Organization** - Set up efficient sorting systems\n📊 **Environmental Impact** - Facts, stats, and benefits\n🎯 **Local Resources** - Find guidelines and facilities\n\n💬 Ask me anything about waste management, or try the quick actions below!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Comprehensive waste categories with detailed items
  const wasteCategories = {
    'organic': {
      items: [
        'food scraps', 'fruit peels', 'vegetable waste', 'garden waste', 'paper towels',
        'banana peel', 'apple core', 'potato skins', 'coffee grounds', 'tea bags',
        'eggshells', 'bread', 'rice', 'pasta', 'salad', 'leftover food',
        'leaves', 'grass clippings', 'flowers', 'small branches', 'wood chips'
      ],
      bin: 'Green Bin (Compostable)',
      icon: <Leaf className="w-4 h-4" />,
      description: 'Biodegradable organic materials that can be composted'
    },
    'recyclable': {
      items: [
        'plastic bottles', 'glass containers', 'aluminum cans', 'cardboard', 'paper', 'magazines',
        'newspaper', 'office paper', 'cereal boxes', 'milk cartons', 'juice boxes',
        'plastic containers', 'yogurt cups', 'glass jars', 'wine bottles', 'beer bottles',
        'steel cans', 'tin cans', 'aluminum foil', 'plastic bags', 'shopping bags'
      ],
      bin: 'Blue Bin (Recyclable)',
      icon: <Recycle className="w-4 h-4" />,
      description: 'Clean materials that can be processed into new products'
    },
    'hazardous': {
      items: [
        'batteries', 'electronics', 'paint', 'chemicals', 'light bulbs', 'motor oil',
        'phone', 'laptop', 'tablet', 'computer', 'television', 'microwave',
        'pesticides', 'fertilizers', 'cleaning products', 'bleach', 'ammonia',
        'fluorescent bulbs', 'LED bulbs', 'mercury thermometers', 'car batteries',
        'printer cartridges', 'medical waste', 'sharps', 'needles'
      ],
      bin: 'Special Collection (Hazardous)',
      icon: <AlertCircle className="w-4 h-4" />,
      description: 'Dangerous materials requiring special handling and disposal'
    },
    'general': {
      items: [
        'tissues', 'diapers', 'cigarette butts', 'broken ceramics', 'rubber items',
        'dirty paper', 'wax paper', 'carbon paper', 'photographs', 'stickers',
        'bubble wrap', 'styrofoam', 'broken glass', 'mirrors', 'window glass',
        'disposable utensils', 'straws', 'chip bags', 'candy wrappers'
      ],
      bin: 'Red Bin (General Waste)',
      icon: <Trash2 className="w-4 h-4" />,
      description: 'Non-recyclable items that go to landfill'
    }
  };

  // Comprehensive knowledge base for various topics
  const knowledgeBase = {
    recycling: {
      benefits: "Recycling provides numerous environmental and economic benefits:\n\n🌍 **Environmental Impact:**\n• Reduces landfill waste by up to 75%\n• Saves natural resources and raw materials\n• Reduces energy consumption by 30-50%\n• Prevents pollution in air, water, and soil\n\n💰 **Economic Benefits:**\n• Creates 10x more jobs than landfilling\n• Generates revenue from recycled materials\n• Reduces waste management costs\n• Supports circular economy\n\n🌱 **Climate Impact:**\n• Reduces greenhouse gas emissions\n• Saves energy equivalent to powering millions of homes\n• Helps combat climate change",
      process: "The recycling process involves several key steps:\n\n1️⃣ **Collection & Transportation**\n• Items collected from homes, businesses\n• Transported to recycling facilities\n\n2️⃣ **Sorting & Cleaning**\n• Materials separated by type\n• Contaminants removed\n• Items cleaned and prepared\n\n3️⃣ **Processing**\n• Materials broken down into raw materials\n• Plastic melted, paper pulped, metal smelted\n\n4️⃣ **Manufacturing**\n• Raw materials used to create new products\n• Quality testing ensures standards\n\n5️⃣ **Distribution**\n• New products sold to consumers\n• Cycle begins again",
      tips: "Follow these recycling best practices:\n\n✅ **DO:**\n• Clean containers before recycling\n• Remove caps and labels when required\n• Check local recycling guidelines\n• Separate materials properly\n• Flatten cardboard boxes\n\n❌ **DON'T:**\n• Put dirty items in recycling\n• Mix different material types\n• Include non-recyclable items\n• Put items in plastic bags\n• Ignore local guidelines"
    },
    composting: {
      basics: "Composting is nature's way of recycling organic matter:\n\n🌱 **What is Composting?**\nDecomposition of organic materials by microorganisms, creating nutrient-rich soil amendment\n\n🔄 **The Process:**\n• Microorganisms break down organic matter\n• Heat generated kills pathogens and weed seeds\n• Result is dark, crumbly, earth-smelling humus\n\n⏰ **Timeline:**\n• Hot composting: 2-6 months\n• Cold composting: 6-18 months\n• Vermicomposting: 3-6 months",
      howto: "Start composting with these simple steps:\n\n📦 **Choose Your Method:**\n• Backyard pile or bin\n• Tumbler composter\n• Indoor vermicomposting\n• Bokashi fermentation\n\n🥬 **Green Materials (Nitrogen):**\n• Fresh grass clippings\n• Kitchen scraps\n• Coffee grounds\n• Fresh plant trimmings\n\n🍂 **Brown Materials (Carbon):**\n• Dry leaves\n• Shredded paper\n• Cardboard\n• Wood chips\n\n⚖️ **Maintain Balance:**\n• 3:1 brown to green ratio\n• Keep moist but not soggy\n• Turn regularly for aeration\n• Monitor temperature (130-160°F)",
      troubleshooting: "Common composting problems and solutions:\n\n🦨 **Smelly Compost:**\n• Too much nitrogen (green materials)\n• Add brown materials and turn\n• Ensure proper aeration\n\n🐛 **Pest Problems:**\n• Avoid meat, dairy, oils\n• Bury food scraps in center\n• Use closed bin system\n\n🌡️ **Not Heating Up:**\n• Add more nitrogen materials\n• Check moisture level\n• Make pile larger (3x3x3 feet minimum)\n\n💧 **Too Wet/Dry:**\n• Wet: Add brown materials, turn more\n• Dry: Add water gradually, mix well"
    },
    plastics: {
      types: "Understanding plastic recycling codes:\n\n♻️ **Easily Recyclable:**\n• #1 PET: Water bottles, food containers\n• #2 HDPE: Milk jugs, detergent bottles\n• #5 PP: Yogurt containers, bottle caps\n\n⚠️ **Limited Recycling:**\n• #3 PVC: Pipes, credit cards (rarely recycled)\n• #4 LDPE: Plastic bags, film (special collection)\n• #6 PS: Styrofoam, disposable cups (rarely recycled)\n• #7 Other: Mixed plastics (rarely recycled)\n\n🔍 **How to Identify:**\nLook for recycling symbol with number inside\nUsually found on bottom of containers",
      alternatives: "Reduce plastic use with these alternatives:\n\n🥤 **Beverages:**\n• Reusable water bottles\n• Glass or metal containers\n• Refillable coffee cups\n\n🛍️ **Shopping:**\n• Cloth shopping bags\n• Mesh produce bags\n• Beeswax food wraps\n\n🍽️ **Food Storage:**\n• Glass containers\n• Stainless steel lunch boxes\n• Silicone food covers\n\n🧴 **Personal Care:**\n• Shampoo bars\n• Bamboo toothbrushes\n• Refillable containers"
    },
    ewaste: {
      definition: "Electronic waste (e-waste) includes any electrical device:\n\n📱 **Common E-waste:**\n• Smartphones and tablets\n• Computers and laptops\n• TVs and monitors\n• Gaming consoles\n• Kitchen appliances\n• Power tools\n• Cables and chargers\n\n⚠️ **Why Special Handling?**\n• Contains toxic materials (lead, mercury)\n• Valuable materials can be recovered\n• Data security concerns\n• Rapidly growing waste stream",
      disposal: "Proper e-waste disposal methods:\n\n🏪 **Retail Take-Back:**\n• Best Buy, Staples, Apple stores\n• Manufacturer programs\n• Cell phone carriers\n\n🏛️ **Municipal Programs:**\n• City collection events\n• Permanent drop-off sites\n• Household hazardous waste facilities\n\n💾 **Before Disposal:**\n• Back up important data\n• Factory reset devices\n• Remove batteries if possible\n• Delete personal information\n\n🔒 **Data Security:**\n• Use data destruction services\n• Physically destroy hard drives\n• Remove SIM cards and memory cards"
    },
    general: {
      tips: "General waste management tips:\n\n🔄 **Follow the 5 R's:**\n1. **Refuse** - Say no to unnecessary items\n2. **Reduce** - Buy less, choose durable items\n3. **Reuse** - Find new purposes for items\n4. **Recycle** - Process materials properly\n5. **Rot** - Compost organic materials\n\n📏 **Waste Reduction Strategies:**\n• Buy in bulk to reduce packaging\n• Choose products with minimal packaging\n• Repair instead of replacing\n• Donate items you no longer need\n• Use digital receipts and documents\n\n🏠 **Home Organization:**\n• Set up clearly labeled bins\n• Keep reference guides visible\n• Make it convenient to sort properly\n• Educate all household members",
      mistakes: "Common waste sorting mistakes to avoid:\n\n❌ **Wishful Recycling:**\n• Putting non-recyclables in recycling\n• Assuming all plastics are recyclable\n• Not checking local guidelines\n\n❌ **Contamination:**\n• Food residue on containers\n• Mixing materials in same bin\n• Including non-approved items\n\n❌ **Hazardous Waste:**\n• Putting batteries in regular trash\n• Throwing chemicals down drain\n• Not using proper disposal methods\n\n❌ **Organic Waste:**\n• Throwing food scraps in regular trash\n• Not composting yard waste\n• Missing composting opportunities"
    }
  };

  const getWasteCategory = (item) => {
    const lowerItem = item.toLowerCase();
    for (const [category, data] of Object.entries(wasteCategories)) {
      if (data.items.some(wasteItem => lowerItem.includes(wasteItem) || wasteItem.includes(lowerItem))) {
        return { category, ...data };
      }
    }
    return null;
  };

  // Enhanced bot response generation with comprehensive knowledge
  const generateBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();

    // Check for waste item identification first
    const wasteInfo = getWasteCategory(message);
    if (wasteInfo) {
      return `🎯 **${userMessage.charAt(0).toUpperCase() + userMessage.slice(1)}** should go in the **${wasteInfo.bin}**

📝 **Why?** ${wasteInfo.description}

💡 **Quick Tip:** Remember to clean containers before disposal and check your local guidelines for any specific requirements!`;
    }

    // Recycling-related questions
    if (message.includes('benefit') || message.includes('why recycle') || message.includes('importance of recycling')) {
      return knowledgeBase.recycling.benefits;
    }

    if (message.includes('recycling process') || message.includes('how recycling works') || message.includes('what happens to recycled')) {
      return knowledgeBase.recycling.process;
    }

    if (message.includes('recycling tips') || message.includes('how to recycle better') || message.includes('recycling guidelines')) {
      return knowledgeBase.recycling.tips;
    }

    // Plastic-related questions
    if (message.includes('plastic') && (message.includes('type') || message.includes('number') || message.includes('code'))) {
      return knowledgeBase.plastics.types;
    }

    if (message.includes('plastic alternative') || message.includes('reduce plastic') || message.includes('plastic free')) {
      return knowledgeBase.plastics.alternatives;
    }

    // Composting questions
    if (message.includes('compost') && (message.includes('what') || message.includes('how') || message.includes('start'))) {
      return knowledgeBase.composting.howto;
    }

    if (message.includes('compost') && (message.includes('problem') || message.includes('smell') || message.includes('pest') || message.includes('not working'))) {
      return knowledgeBase.composting.troubleshooting;
    }

    if (message.includes('compost') && (message.includes('benefit') || message.includes('why') || message.includes('what is'))) {
      return knowledgeBase.composting.basics;
    }

    // E-waste questions
    if (message.includes('e-waste') || message.includes('electronic waste') || message.includes('electronics disposal')) {
      if (message.includes('what') || message.includes('definition')) {
        return knowledgeBase.ewaste.definition;
      }
      return knowledgeBase.ewaste.disposal;
    }

    if ((message.includes('battery') || message.includes('phone') || message.includes('computer') || message.includes('electronics')) && 
        (message.includes('dispose') || message.includes('recycle') || message.includes('where'))) {
      return knowledgeBase.ewaste.disposal;
    }

    // Waste segregation questions
    if (message.includes('how') && (message.includes('separate') || message.includes('segregate') || message.includes('sort'))) {
      return "📋 **Complete Waste Segregation Guide:**\n\n🗂️ **4-Bin System:**\n\n🟢 **Green Bin - Organic Waste**\n• Food scraps, fruit peels, vegetable waste\n• Garden waste, leaves, grass clippings\n• Coffee grounds, tea bags, eggshells\n\n🔵 **Blue Bin - Recyclables**\n• Clean plastic containers (check recycling codes)\n• Glass bottles and jars\n• Paper, cardboard, magazines\n• Aluminum and steel cans\n\n🔴 **Red Bin - General Waste**\n• Non-recyclable plastics\n• Contaminated materials\n• Disposable diapers, tissues\n• Broken ceramics\n\n⚠️ **Special Collection - Hazardous**\n• Batteries, electronics\n• Paint, chemicals, motor oil\n• Light bulbs, medical waste\n\n📝 **Remember:** Always clean containers and check local guidelines!";
    }

    // Environmental impact questions
    if (message.includes('environment') || message.includes('climate') || message.includes('pollution')) {
      return "🌍 **Environmental Impact of Proper Waste Management:**\n\n🌳 **Positive Effects:**\n• Reduces landfill methane emissions by 70%\n• Saves 3.3 tons of CO2 per ton recycled\n• Protects groundwater from contamination\n• Preserves natural habitats and biodiversity\n\n📊 **By the Numbers:**\n• Recycling 1 ton of paper saves 17 trees\n• Recycling aluminum cans saves 95% energy\n• Composting reduces methane by 25%\• E-waste recycling recovers precious metals\n\n🎯 **Your Impact:** Every properly sorted item contributes to a healthier planet!";
    }

    // Statistics and facts
    if (message.includes('statistic') || message.includes('fact') || message.includes('data') || message.includes('number')) {
      return "📊 **Waste Management Facts & Statistics:**\n\n🌍 **Global Waste:**\n• 2.01 billion tons of waste generated annually\n• Only 33% is properly managed\n• Waste generation increasing 70% by 2050\n\n♻️ **Recycling Impact:**\n• Recycling creates 10x more jobs than landfilling\n• 75% of waste is recyclable, but only 30% is recycled\n• Americans throw away 40% of food supply\n\n📱 **E-waste Growing:**\n• 54 million tons of e-waste generated globally\n• Only 20% properly recycled\n• Fastest growing waste stream\n\n🌱 **Individual Impact:**\n• Average person generates 4.5 lbs waste daily\n• Proper sorting can reduce this by 60%";
    }

    // Local guidelines and regulations
    if (message.includes('local') || message.includes('guideline') || message.includes('regulation') || message.includes('rule')) {
      return "📍 **Finding Local Waste Guidelines:**\n\n🔍 **Where to Look:**\n• City/municipality website\n• Waste management company site\n• Local environmental department\n• Community recycling centers\n\n📞 **Contact Information:**\n• Call your local waste management office\n• Contact city hall environmental services\n• Ask at local recycling centers\n\n📱 **Apps & Tools:**\n• RecycleCoach app\n• iRecycle locator\n• Earth911 database\n• Local utility apps\n\n⚠️ **Important:** Guidelines vary by location, so always check local requirements!";
    }

    // Business and commercial waste
    if (message.includes('business') || message.includes('commercial') || message.includes('office') || message.includes('workplace')) {
      return "🏢 **Commercial Waste Management:**\n\n📋 **Office Recycling:**\n• Paper, cardboard, magazines\n• Electronics and batteries\n• Break room organics\n• Printer cartridges\n\n📦 **Packaging Materials:**\n• Cardboard boxes\n• Bubble wrap (special collection)\n• Packing peanuts\n• Plastic film\n\n💼 **Implementation Tips:**\n• Set up clearly labeled stations\n• Train all employees\n• Partner with commercial recyclers\n• Track and report progress\n\n💰 **Cost Benefits:**\n• Reduce waste disposal fees\n• Potential revenue from recyclables\n• Tax incentives in some areas\n• Improved company image";
    }

    // Getting started questions
    if (message.includes('start') || message.includes('begin') || message.includes('new') || message.includes('beginner')) {
      return "🌟 **Getting Started with Proper Waste Management:**\n\n📋 **Step 1: Learn Your System**\n• Contact local waste management\n• Get collection schedule\n• Understand what's accepted\n• Download local guidelines\n\n📦 **Step 2: Set Up Your Space**\n• Get appropriate bins/containers\n• Label everything clearly\n• Place in convenient locations\n• Keep reference guides handy\n\n🎯 **Step 3: Start Simple**\n• Focus on obvious categories first\n• Clean containers before sorting\n• When in doubt, research or ask\n• Don't worry about perfection initially\n\n📈 **Step 4: Track Progress**\n• Notice reduction in general waste\n• Celebrate small wins\n• Adjust system as needed\n• Share success with others";
    }

    // General tips and best practices
    if (message.includes('tip') || message.includes('advice') || message.includes('best practice') || message.includes('improve')) {
      return knowledgeBase.general.tips;
    }

    // Common mistakes
    if (message.includes('mistake') || message.includes('wrong') || message.includes('error') || message.includes('avoid')) {
      return knowledgeBase.general.mistakes;
    }

    // Teaching and education
    if (message.includes('teach') || message.includes('educate') || message.includes('children') || message.includes('kids') || message.includes('family')) {
      return "👨‍👩‍👧‍👦 **Teaching Waste Management to Family:**\n\n🎯 **Make it Fun:**\n• Create sorting games for kids\n• Use colorful, labeled bins\n• Reward proper sorting\n• Lead by example\n\n📚 **Educational Activities:**\n• Visit recycling facilities\n• Start a compost bin together\n• Track household waste reduction\n• Read books about environment\n\n🌟 **Age-Appropriate Tasks:**\n• Toddlers: Simple sorting (paper vs. plastic)\n• School age: Understanding categories\n• Teens: Calculate environmental impact\n• Adults: Research local programs\n\n📋 **Resources:**\n• EPA educational materials\n• Local environmental centers\n• School recycling programs\n• Community workshops";
    }

    // Technology and apps
    if (message.includes('app') || message.includes('technology') || message.includes('digital') || message.includes('smart')) {
      return "📱 **Technology for Waste Management:**\n\n🗺️ **Helpful Apps:**\n• **RecycleCoach**: Local pickup schedules\n• **iRecycle**: Find recycling locations\n• **Earth911**: Comprehensive recycling database\n• **HowGood**: Food waste reduction\n\n🤖 **Smart Solutions:**\n• Smart bins with sensors\n• Waste tracking apps\n• QR codes for sorting guidance\n• AI-powered waste identification\n\n📊 **Tracking Tools:**\n• Household waste audits\n• Carbon footprint calculators\n• Recycling impact trackers\n• Community challenges\n\n🔮 **Future Technology:**\n• Robotic sorting systems\n• Chemical recycling advances\n• Blockchain waste tracking\n• Internet of Things integration";
    }

    // Health and safety
    if (message.includes('safety') || message.includes('health') || message.includes('dangerous') || message.includes('toxic')) {
      return "⚠️ **Health & Safety in Waste Management:**\n\n😷 **Personal Protection:**\n• Wear gloves when handling waste\n• Wash hands thoroughly after sorting\n• Avoid touching face while sorting\n• Use masks for dusty materials\n\n☠️ **Hazardous Materials:**\n• Never mix chemicals\n• Keep batteries away from children\n• Ventilate areas when handling chemicals\n• Store hazardous items securely\n\n🏠 **Home Safety:**\n• Keep bins covered to prevent pests\n• Clean bins regularly\n• Store organics in sealed containers\n• Maintain good ventilation\n\n🌡️ **Seasonal Considerations:**\n• Summer: Prevent pest attraction\n• Winter: Prevent freezing in bins\n• Year-round: Regular cleaning schedule";
    }

    // If no specific match found, provide intelligent general response based on keywords
    const generalKeywords = {
      'battery': '• **Batteries** contain toxic materials and should never go in regular trash. Take them to electronics stores, auto parts stores, or special collection events. Many communities have permanent drop-off locations.',
      'paper': '• **Paper** is highly recyclable when clean and dry. Remove staples and clips when possible. Wet, wax-coated, or carbon paper cannot be recycled.',
      'glass': '• **Glass** is 100% recyclable and can be recycled endlessly. Rinse containers and remove lids. Window glass and mirrors require special handling.',
      'metal': '• **Metal** cans are valuable recyclables. Rinse and crush to save space. Steel and aluminum are both recyclable.',
      'food': '• **Food waste** should be composted when possible. If composting isn\'t available, food scraps go in organic waste bins or general trash as a last resort.',
      'chemical': '• **Chemicals** require special handling. Never pour down drains or put in regular trash. Take to household hazardous waste facilities.',
      'clothes': '• **Clothing** should be donated if wearable, or taken to textile recycling programs. Many brands and stores offer take-back programs.'
    };

    // Check for keyword matches
    for (const [keyword, response] of Object.entries(generalKeywords)) {
      if (message.includes(keyword)) {
        return `🔍 **Quick Answer about ${keyword}:**

${response}

💬 **Need more details?** Ask me specific questions like "How do I dispose of ${keyword}?" or "Where can I recycle ${keyword}?"`;
      }
    }

    // Comprehensive fallback responses for unrecognized queries
    const fallbackResponses = [
      "🤔 **I'd love to help you with that!** While I didn't catch exactly what you're asking about, I can help with:\n\n• **Waste identification**: \"Where does [item] go?\"\n• **Recycling info**: \"How do I recycle [material]?\"\n• **Composting help**: \"What can I compost?\"\n• **Local guidelines**: \"How do I find local rules?\"\n• **Environmental impact**: \"Why is recycling important?\"\n\n👍 **Try asking about a specific item or topic!**",
      "🌱 **I'm here to make waste management simple!** I can provide detailed guidance on:\n\n🗺️ **Where to dispose** of virtually any item\n📚 **How recycling works** and why it matters\n🌿 **Composting tips** for beginners and experts\n⚠️ **Hazardous waste** handling and safety\n🏠 **Home organization** for efficient sorting\n\n💬 **Just ask me something like**: \"How do I recycle electronics?\" or \"What goes in the compost bin?\"",
      "🔍 **Not sure what you're looking for?** Here are some popular topics I can help with:\n\n📱 **Electronics & E-waste**: Safe disposal methods\n♻️ **Recycling Guidelines**: What goes where\n🌿 **Composting Basics**: Start your own compost\n🏠 **Home Setup**: Organize your waste sorting\n🌍 **Environmental Impact**: Why it matters\n📊 **Facts & Statistics**: Waste management data\n\n**Try asking**: \"How do I start composting?\" or \"Where do batteries go?\""
    ];
    
    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateBotResponse(inputMessage),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    { text: "How do I segregate waste?", icon: <Recycle className="w-4 h-4" /> },
    { text: "Where do batteries go?", icon: <AlertCircle className="w-4 h-4" /> },
    { text: "Plastic recycling codes", icon: <Trash2 className="w-4 h-4" /> },
    { text: "Start composting guide", icon: <Leaf className="w-4 h-4" /> },
    { text: "E-waste disposal", icon: <AlertCircle className="w-4 h-4" /> },
    { text: "Environmental benefits", icon: <Leaf className="w-4 h-4" /> },
    { text: "Common recycling mistakes", icon: <Trash2 className="w-4 h-4" /> },
    { text: "Local recycling guidelines", icon: <Recycle className="w-4 h-4" /> }
  ];

  if (!isExpanded) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsExpanded(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white p-4 rounded-full shadow-2xl transform transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-green-300 group"
        >
          <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
        </button>
      </div>
    );
  }

  return (
  <div className="fixed inset-0 z-50 bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-4">
    <div className="bg-white rounded-3xl shadow-2xl w-full max-w-4xl h-full max-h-[90vh] flex flex-col overflow-hidden border-2 border-green-200">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white p-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="bg-white/20 p-2 rounded-full">
            <Recycle className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold">EcoBot Assistant</h2>
            <p className="text-green-100 text-sm">Smart Waste Segregation Guide</p>
          </div>
        </div>
        <button
          onClick={() => setIsExpanded(false)}
          className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-green-50/50 to-white">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[70%] p-4 rounded-2xl shadow-lg ${
                message.sender === 'user'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white'
                  : 'bg-white border-2 border-green-200 text-gray-800'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.text}</p>
              <span
                className={`text-xs mt-2 block ${
                  message.sender === 'user' ? 'text-green-100' : 'text-gray-500'
                }`}
              >
                {message.timestamp.toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white border-2 border-green-200 p-4 rounded-2xl shadow-lg">
              <div className="flex space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        {/* Always scroll to bottom */}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-6 py-3 bg-green-50 border-t border-green-200">
        <p className="text-sm text-green-700 mb-3 font-medium">Quick Actions:</p>
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => {
                setInputMessage(action.text);
                handleSendMessage();
              }}
              className="flex items-center space-x-2 bg-white hover:bg-green-100 border-2 border-green-300 text-green-700 px-3 py-2 rounded-full text-sm transition-all duration-200 hover:shadow-md"
            >
              {action.icon}
              <span>{action.text}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white border-t-2 border-green-200">
        <div className="flex space-x-3">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about any waste item, recycling process, composting, local guidelines, or environmental impact..."
            className="flex-1 border-2 border-green-300 rounded-2xl px-4 py-3 focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all bg-green-50/50"
          />
          <button
            onClick={handleSendMessage}
            disabled={!inputMessage.trim() || isTyping}
            className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-2xl transition-all duration-200 hover:shadow-lg transform hover:scale-105"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p className="text-xs text-green-600 mt-2 text-center">
          💡 Try asking: "Environmental benefits of recycling?" or "How to start composting?" or "E-waste disposal guidelines?"
        </p>
      </div>
    </div>
  </div>
);

};

export default WasteSegregationChatbot;