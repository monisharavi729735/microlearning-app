// Card Sets Data Storage

export const CARD_SETS = {
  "software-engineering": {
    id: "software-engineering",
    title: "Software Engineering",
    description: "Best practices for modern software development",
    icon: "💻",
    color: ["#667eea", "#764ba2"],
    cards: [
      {
        hook: "🚀 The 2-Minute Rule That Doubles Productivity",
        insight: "If a task takes less than 2 minutes, do it immediately. This prevents small tasks from piling up and blocking your flow state.",
        question: "What's the maximum time for a task to qualify for immediate action?",
        options: ["1 minute", "2 minutes", "5 minutes", "10 minutes"],
        correctAnswer: 1
      },
      {
        hook: "💡 The Power of Async Communication",
        insight: "Teams that master async work see 40% fewer meetings. Write clear updates, document decisions, and respect deep work time.",
        question: "What's a key benefit of async communication?",
        options: ["More meetings", "Fewer interruptions", "Faster decisions", "Less documentation"],
        correctAnswer: 1
      },
      {
        hook: "🎯 Code Review Best Practice",
        insight: "Reviews under 400 lines of code catch 70% more bugs. Keep PRs small, focused, and reviewable in under 30 minutes.",
        question: "What's the ideal code review size?",
        options: ["Under 200 lines", "Under 400 lines", "Under 1000 lines", "No limit"],
        correctAnswer: 1
      },
      {
        hook: "⚡ The 10x Engineer Myth Debunked",
        insight: "Research shows 10x engineers don't work harder—they eliminate blockers, automate repetitive tasks, and help teammates succeed.",
        question: "What makes a truly exceptional engineer?",
        options: ["Working longer hours", "Writing more code", "Helping the team succeed", "Working alone"],
        correctAnswer: 2
      },
      {
        hook: "🧠 Cognitive Load in Software Design",
        insight: "Humans can hold 7±2 items in working memory. Great code minimizes mental overhead by using clear names and simple abstractions.",
        question: "How many items can humans typically hold in working memory?",
        options: ["3-5 items", "5-9 items", "10-15 items", "Unlimited"],
        correctAnswer: 1
      }
    ]
  },
  "product-management": {
    id: "product-management",
    title: "Product Management",
    description: "Build products users love",
    icon: "📊",
    color: ["#f093fb", "#f5576c"],
    cards: [
      {
        hook: "🎯 The One Metric That Matters",
        insight: "Focus on a single north star metric that truly reflects customer value. Everything else is vanity metrics.",
        question: "What should drive your product decisions?",
        options: ["Total users", "Revenue", "Customer value metric", "Feature count"],
        correctAnswer: 2
      },
      {
        hook: "💬 Listen to User Problems, Not Solutions",
        insight: "Users are great at identifying problems but terrible at designing solutions. Focus on understanding the 'why' behind requests.",
        question: "What should you focus on during user research?",
        options: ["Feature requests", "UI feedback", "Underlying problems", "Competitor features"],
        correctAnswer: 2
      },
      {
        hook: "📈 The Build-Measure-Learn Loop",
        insight: "Ship fast, measure impact, learn from data. Each iteration should take weeks, not months.",
        question: "What's the key to effective product iteration?",
        options: ["Perfect first launch", "Fast feedback loops", "More features", "Longer planning"],
        correctAnswer: 1
      },
      {
        hook: "🚫 The Art of Saying No",
        insight: "A great PM says no to 95% of ideas. Every yes is a no to something else. Protect your roadmap ruthlessly.",
        question: "What percentage of ideas should a good PM say no to?",
        options: ["50%", "70%", "95%", "100%"],
        correctAnswer: 2
      },
      {
        hook: "🔍 Jobs to Be Done Framework",
        insight: "People don't buy products, they hire them to do a job. Understand the job, not just the demographics.",
        question: "What does the Jobs to Be Done framework focus on?",
        options: ["User demographics", "Feature lists", "Problems users solve", "Market size"],
        correctAnswer: 2
      }
    ]
  },
  "marketing": {
    id: "marketing",
    title: "Marketing Essentials",
    description: "Growth strategies that work",
    icon: "📣",
    color: ["#fa709a", "#fee140"],
    cards: [
      {
        hook: "🎣 Content is the Hook, Not the Product",
        insight: "Create content that provides value first. 80% helpful content, 20% promotion. Trust comes before transactions.",
        question: "What's the ideal content-to-promotion ratio?",
        options: ["50/50", "80/20", "90/10", "100/0"],
        correctAnswer: 1
      },
      {
        hook: "📊 Data-Driven Storytelling Wins",
        insight: "Stories move hearts, data moves minds. Combine both for maximum impact. Use numbers to validate emotional narratives.",
        question: "What creates the most impactful marketing?",
        options: ["Pure emotion", "Pure data", "Stories + data", "Celebrity endorsements"],
        correctAnswer: 2
      },
      {
        hook: "🔁 The Compounding Effect of Consistency",
        insight: "Posting once a week for a year beats posting daily for a month. Consistency builds trust and audience.",
        question: "What's more valuable in content marketing?",
        options: ["Viral posts", "Daily posting", "Weekly consistency", "Perfect content"],
        correctAnswer: 2
      },
      {
        hook: "🎯 Niche Down to Stand Out",
        insight: "Riches in niches. A message for everyone is a message for no one. Dominate a small pond first.",
        question: "Why is niching down important?",
        options: ["Limits growth", "Easier targeting", "Less competition", "Both B and C"],
        correctAnswer: 3
      },
      {
        hook: "💰 Customer Lifetime Value > Acquisition Cost",
        insight: "It costs 5x more to acquire new customers than retain existing ones. Focus on LTV, not just CAC.",
        question: "What should marketing primarily optimize for?",
        options: ["New customers", "Viral growth", "Customer lifetime value", "Social followers"],
        correctAnswer: 2
      }
    ]
  },
  "leadership": {
    id: "leadership",
    title: "Leadership Skills",
    description: "Become a better leader",
    icon: "👑",
    color: ["#4facfe", "#00f2fe"],
    cards: [
      {
        hook: "🎯 Clarity is Kindness",
        insight: "Vague feedback helps no one. Being direct and specific is the most compassionate thing you can do for your team.",
        question: "What makes feedback most effective?",
        options: ["Being nice", "Being vague", "Being direct", "Being indirect"],
        correctAnswer: 2
      },
      {
        hook: "🌱 Grow People, Not Just Results",
        insight: "Great leaders create more leaders, not followers. Invest 20% of your time developing your team's skills.",
        question: "What should leaders invest 20% of time in?",
        options: ["Strategy", "Meetings", "Team development", "Reports"],
        correctAnswer: 2
      },
      {
        hook: "🔥 Lead by Example, Not Authority",
        insight: "Your team watches what you do, not what you say. Model the behavior you want to see.",
        question: "What influences team behavior most?",
        options: ["Policies", "Leader's words", "Leader's actions", "Incentives"],
        correctAnswer: 2
      },
      {
        hook: "💬 Listen First, Talk Second",
        insight: "The best leaders ask questions and listen 80% of the time. Curiosity builds trust faster than expertise.",
        question: "What ratio should leaders aim for listening vs. talking?",
        options: ["50/50", "80/20", "60/40", "90/10"],
        correctAnswer: 1
      },
      {
        hook: "🎪 Celebrate Wins, Learn from Losses",
        insight: "Public praise, private criticism. Celebrate small wins loudly. Treat failures as learning opportunities.",
        question: "How should leaders handle team failures?",
        options: ["Public criticism", "Ignore them", "Learning opportunities", "Punish mistakes"],
        correctAnswer: 2
      }
    ]
  }
};

// Storage key for custom sets
export const CUSTOM_SETS_KEY = '@custom_card_sets';

// Get all sets (built-in + custom)
export const getAllSets = async () => {
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  
  try {
    const customSetsJson = await AsyncStorage.getItem(CUSTOM_SETS_KEY);
    const customSets = customSetsJson ? JSON.parse(customSetsJson) : {};
    
    return { ...CARD_SETS, ...customSets };
  } catch (error) {
    console.error('Error loading custom sets:', error);
    return CARD_SETS;
  }
};

// Save a custom set
export const saveCustomSet = async (setId, setData) => {
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  
  try {
    const customSetsJson = await AsyncStorage.getItem(CUSTOM_SETS_KEY);
    const customSets = customSetsJson ? JSON.parse(customSetsJson) : {};
    
    customSets[setId] = setData;
    
    await AsyncStorage.setItem(CUSTOM_SETS_KEY, JSON.stringify(customSets));
    return true;
  } catch (error) {
    console.error('Error saving custom set:', error);
    return false;
  }
};

// Delete a custom set
export const deleteCustomSet = async (setId) => {
  const AsyncStorage = require('@react-native-async-storage/async-storage').default;
  
  try {
    const customSetsJson = await AsyncStorage.getItem(CUSTOM_SETS_KEY);
    const customSets = customSetsJson ? JSON.parse(customSetsJson) : {};
    
    delete customSets[setId];
    
    await AsyncStorage.setItem(CUSTOM_SETS_KEY, JSON.stringify(customSets));
    return true;
  } catch (error) {
    console.error('Error deleting custom set:', error);
    return false;
  }
};
