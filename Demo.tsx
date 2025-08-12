import React, { useState } from 'react';
import { ThumbsUp, ThumbsDown, Clock, Flame, Leaf } from 'lucide-react';

interface FoodItem {
  id: number;
  name: string;
  image: string;
  ingredients: string[];
  calories: number;
  description: string;
  healthyAddOns: string[];
  prepTime: string;
  rating: number;
}

const Demo: React.FC = () => {
  const [selectedMood, setSelectedMood] = useState('');
  const [preferences, setPreferences] = useState<string[]>([]);
  const [suggestions, setSuggestions] = useState<FoodItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState<{[key: number]: 'like' | 'dislike' | null}>({});

  const moods = [
    { emoji: '😊', label: 'Happy', value: 'happy' },
    { emoji: '😴', label: 'Tired', value: 'tired' },
    { emoji: '💕', label: 'Romantic', value: 'romantic' },
    { emoji: '😰', label: 'Stressed', value: 'stressed' },
    { emoji: '🎉', label: 'Celebratory', value: 'celebratory' },
    { emoji: '🧘', label: 'Calm', value: 'calm' },
    { emoji: '💪', label: 'Energetic', value: 'energetic' },
    { emoji: '🤔', label: 'Thoughtful', value: 'thoughtful' }
  ];

  const preferenceOptions = [
    'Vegetarian', 'Vegan', 'Gluten-Free', 'Low-Carb', 'High-Protein', 
    'Spicy', 'Mild', 'Dairy-Free', 'Nut-Free', 'Organic'
  ];

 const mockSuggestions: { [key: string]: FoodItem[] } = {
  happy: [
    {
      id: 1,
      name: "Rainbow Buddha Bowl",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Quinoa", "Avocado", "Cherry tomatoes", "Purple cabbage", "Chickpeas", "Tahini"],
      calories: 420,
      description: "A vibrant, colorful bowl that matches your happy mood with fresh, energizing ingredients.",
      healthyAddOns: ["Extra avocado", "Hemp seeds", "Lemon dressing"],
      prepTime: "15 min",
      rating: 4.8
    },
    {
      id: 2,
      name: "Tropical Smoothie Bowl",
      image: "https://images.pexels.com/photos/4050332/pexels-photo-4050332.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Banana", "Mango", "Pineapple", "Coconut milk", "Granola"],
      calories: 360,
      description: "Sweet, tropical flavors to complement your cheerful vibe.",
      healthyAddOns: ["Chia seeds", "Flax", "Protein powder"],
      prepTime: "7 min",
      rating: 4.7
    }
  ],
  tired: [
    {
      id: 101,
      name: "Protein Power Salad",
      image: "https://images.pexels.com/photos/1640770/pexels-photo-1640770.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Grilled chicken", "Spinach", "Boiled eggs", "Quinoa", "Olive oil", "Pumpkin seeds"],
      calories: 480,
      description: "A revitalizing salad packed with proteins and healthy fats to boost your energy.",
      healthyAddOns: ["Extra egg", "Sunflower seeds", "Greek yogurt dressing"],
      prepTime: "12 min",
      rating: 4.7
    }
  ],
  romantic: [
    {
      id: 102,
      name: "Strawberry Ricotta Toast",
      image: "https://images.pexels.com/photos/4113835/pexels-photo-4113835.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Whole grain bread", "Ricotta cheese", "Strawberries", "Honey", "Basil"],
      calories: 350,
      description: "A sweet and elegant toast perfect for romantic moments.",
      healthyAddOns: ["Chia seeds", "Dark chocolate drizzle", "Almond flakes"],
      prepTime: "10 min",
      rating: 4.9
    }
  ],
  stressed: [
    {
      id: 103,
      name: "Creamy Mushroom Soup",
      image: "https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Mushrooms", "Cream", "Onion", "Garlic", "Vegetable broth", "Parsley"],
      calories: 290,
      description: "A warm, soothing soup to calm your mind and comfort your mood.",
      healthyAddOns: ["Whole grain croutons", "Tofu cubes", "Low-fat cream"],
      prepTime: "15 min",
      rating: 4.6
    }
  ],
  energetic: [
    {
      id: 104,
      name: "Banana Peanut Butter Wrap",
      image: "https://images.pexels.com/photos/376464/pexels-photo-376464.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Whole wheat wrap", "Banana", "Peanut butter", "Honey", "Oats"],
      calories: 430,
      description: "A high-energy snack perfect for powering your day.",
      healthyAddOns: ["Flaxseeds", "Protein powder", "Almond butter"],
      prepTime: "5 min",
      rating: 4.5
    }
  ],
  calm: [
    {
      id: 105,
      name: "Herbal Green Tea & Bites",
      image: "https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Green tea", "Mint", "Ginger", "Oats biscuits", "Honey"],
      calories: 120,
      description: "A calming tea paired with light oat bites to help you relax.",
      healthyAddOns: ["Lemon", "Tulsi leaves", "Jaggery"],
      prepTime: "8 min",
      rating: 4.4
    }
  ],
  thoughtful: [
    {
      id: 106,
      name: "Avocado Toast with Poached Egg",
      image: "https://images.pexels.com/photos/5665665/pexels-photo-5665665.jpeg?auto=compress&cs=tinysrgb&w=800",
      ingredients: ["Whole grain bread", "Avocado", "Egg", "Chili flakes", "Lemon"],
      calories: 370,
      description: "A balanced and brain-boosting meal for when you're in deep thought.",
      healthyAddOns: ["Microgreens", "Feta cheese", "Pumpkin seeds"],
      prepTime: "10 min",
      rating: 4.8
    }
  ]
};


  const handleMoodSelect = (mood: string) => {
    setSelectedMood(mood);
    setSuggestions([]);
  };

  const handlePreferenceToggle = (preference: string) => {
    setPreferences(prev => 
      prev.includes(preference) 
        ? prev.filter(p => p !== preference)
        : [...prev, preference]
    );
  };

  const handleGetSuggestions = async () => {
    if (!selectedMood) return;
    
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const moodSuggestions = mockSuggestions[selectedMood] || mockSuggestions.happy;
    setSuggestions(moodSuggestions);
    setIsLoading(false);
  };

  const handleFeedback = (itemId: number, type: 'like' | 'dislike') => {
    setFeedback(prev => ({
      ...prev,
      [itemId]: prev[itemId] === type ? null : type
    }));
  };

  const getMoodQuote = (mood: string) => {
    const quotes: {[key: string]: string} = {
      happy: "Happiness is homemade! 🌟",
      tired: "Food is the best medicine for tiredness 💤",
      stressed: "Let food be your stress relief 🧘‍♀️",
      romantic: "Love is in the air... and on your plate 💕",
      celebratory: "Every meal is a celebration! 🎉",
      calm: "Find peace in every bite 🕊️",
      energetic: "Fuel your energy with great food! ⚡",
      thoughtful: "Food for thought, literally 🤔"
    };
    return quotes[mood] || "Great food for great moods! 🍽️";
  };

  return (
    <div className="bg-white dark:bg-gray-900 transition-colors duration-300 min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-gray-800 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Try MoodFood AI Demo
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Experience personalized food recommendations based on your mood and preferences
          </p>
          {selectedMood && (
            <div className="bg-white dark:bg-gray-800 rounded-full px-6 py-3 inline-block shadow-lg">
              <p className="text-lg font-medium text-gray-800 dark:text-gray-200">
                {getMoodQuote(selectedMood)}
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Step 1: Mood Selection */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Step 1: How are you feeling today?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {moods.map((mood) => (
              <button
                key={mood.value}
                onClick={() => handleMoodSelect(mood.value)}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 transform hover:scale-105 ${
                  selectedMood === mood.value
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20 shadow-lg'
                    : 'border-gray-200 dark:border-gray-700 hover:border-orange-300 bg-white dark:bg-gray-800'
                }`}
              >
                <div className="text-4xl mb-2">{mood.emoji}</div>
                <div className="font-medium text-gray-900 dark:text-white">{mood.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Preferences */}
        {selectedMood && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Step 2: Select your preferences (optional)
            </h2>
            <div className="flex flex-wrap gap-3">
              {preferenceOptions.map((preference) => (
                <button
                  key={preference}
                  onClick={() => handlePreferenceToggle(preference)}
                  className={`px-4 py-2 rounded-full border transition-all duration-300 ${
                    preferences.includes(preference)
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-orange-300'
                  }`}
                >
                  {preference}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 3: Get Suggestions */}
        {selectedMood && (
          <div className="mb-12">
            <button
              onClick={handleGetSuggestions}
              disabled={isLoading}
              className="bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isLoading ? 'Finding perfect matches...' : 'Get My Food Suggestions ✨'}
            </button>
          </div>
        )}

        {/* Loading State */}
        {isLoading && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              Our AI is analyzing your mood and preferences...
            </p>
          </div>
        )}

        {/* Results */}
        {suggestions.length > 0 && !isLoading && (
          <div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
              Perfect matches for your {selectedMood} mood:
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {suggestions.map((item) => (
                <div
                  key={item.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white dark:bg-gray-800 rounded-full px-3 py-1 flex items-center">
                      <Flame className="h-4 w-4 text-orange-500 mr-1" />
                      <span className="text-sm font-medium text-gray-900 dark:text-white">
                        {item.calories} cal
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {item.name}
                      </h3>
                      <div className="flex items-center">
                        <span className="text-yellow-400 mr-1">⭐</span>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {item.rating}
                        </span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {item.description}
                    </p>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2 flex items-center">
                        <Leaf className="h-4 w-4 text-green-500 mr-2" />
                        Ingredients:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.ingredients.map((ingredient, index) => (
                          <span
                            key={index}
                            className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-full text-xs"
                          >
                            {ingredient}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        💚 Healthy Add-ons:
                      </h4>
                      <ul className="text-sm text-gray-600 dark:text-gray-300">
                        {item.healthyAddOns.map((addon, index) => (
                          <li key={index} className="flex items-center">
                            <span className="w-1 h-1 bg-green-500 rounded-full mr-2"></span>
                            {addon}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <Clock className="h-4 w-4 mr-1" />
                        {item.prepTime}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleFeedback(item.id, 'like')}
                          className={`p-2 rounded-full transition-colors ${
                            feedback[item.id] === 'like'
                              ? 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400'
                              : 'text-gray-400 hover:text-green-600 hover:bg-green-50 dark:hover:bg-green-900/30'
                          }`}
                        >
                          <ThumbsUp className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleFeedback(item.id, 'dislike')}
                          className={`p-2 rounded-full transition-colors ${
                            feedback[item.id] === 'dislike'
                              ? 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400'
                              : 'text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/30'
                          }`}
                        >
                          <ThumbsDown className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="text-center mt-12">
              <button
                onClick={() => {
                  setSelectedMood('');
                  setPreferences([]);
                  setSuggestions([]);
                  setFeedback({});
                }}
                className="bg-gray-500 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-full transition-all duration-300"
              >
                Try Another Mood 🔄
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Demo;