import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Calculator, Target } from 'lucide-react';

const App = () => {
  const [foods, setFoods] = useState([]);
  const [newFood, setNewFood] = useState({
    name: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    quantity: 1
  });
  const [dailyGoals, setDailyGoals] = useState({
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 67
  });

  const commonFoods = [
    { name: 'Chicken Breast (100g)', calories: 165, protein: 31, carbs: 0, fat: 3.6 },
    { name: 'Brown Rice (100g)', calories: 111, protein: 2.6, carbs: 23, fat: 0.9 },
    { name: 'Banana (1 medium)', calories: 105, protein: 1.3, carbs: 27, fat: 0.3 },
    { name: 'Egg (1 large)', calories: 70, protein: 6, carbs: 0.6, fat: 5 },
    { name: 'Oats (100g)', calories: 389, protein: 16.9, carbs: 66, fat: 6.9 },
    { name: 'Salmon (100g)', calories: 208, protein: 25, carbs: 0, fat: 12 },
    { name: 'Broccoli (100g)', calories: 34, protein: 2.8, carbs: 7, fat: 0.4 },
    { name: 'Greek Yogurt (100g)', calories: 59, protein: 10, carbs: 3.6, fat: 0.4 },
    { name: 'Almonds (28g)', calories: 161, protein: 6, carbs: 6, fat: 14 },
    { name: 'Sweet Potato (100g)', calories: 86, protein: 1.6, carbs: 20, fat: 0.1 }
  ];

  const addFood = () => {
    if (newFood.name && newFood.calories) {
      const foodToAdd = {
        id: Date.now(),
        name: newFood.name,
        calories: parseFloat(newFood.calories) * newFood.quantity,
        protein: parseFloat(newFood.protein || 0) * newFood.quantity,
        carbs: parseFloat(newFood.carbs || 0) * newFood.quantity,
        fat: parseFloat(newFood.fat || 0) * newFood.quantity,
        quantity: newFood.quantity
      };
      setFoods([...foods, foodToAdd]);
      setNewFood({
        name: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        quantity: 1
      });
    }
  };

  const removeFood = (id) => {
    setFoods(foods.filter(food => food.id !== id));
  };

  const addCommonFood = (food) => {
    const foodToAdd = {
      id: Date.now(),
      ...food,
      calories: food.calories,
      protein: food.protein,
      carbs: food.carbs,
      fat: food.fat,
      quantity: 1
    };
    setFoods([...foods, foodToAdd]);
  };


  const totals = foods.reduce((acc, food) => ({
    calories: acc.calories + food.calories,
    protein: acc.protein + food.protein,
    carbs: acc.carbs + food.carbs,
    fat: acc.fat + food.fat
  }), { calories: 0, protein: 0, carbs: 0, fat: 0 });


  const getPercentage = (current, goal) => Math.min((current / goal) * 100, 100);

  const CircularProgress = ({ current, goal, label, color }) => {
    const percentage = getPercentage(current, goal);
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-24 h-24 mb-2">
          <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
          
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke="#e5e7eb"
              strokeWidth="8"
              fill="none"
            />
          
            <circle
              cx="50"
              cy="50"
              r={radius}
              stroke={color}
              strokeWidth="8"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-all duration-500 ease-out"
            />
          </svg>
       
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-lg font-bold text-gray-800">{Math.round(current)}</span>
            <span className="text-xs text-gray-500">/{goal}</span>
          </div>
        </div>
        <span className="text-sm font-medium text-gray-700 text-center">{label}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-50 p-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-3">
            <Calculator className="text-blue-600" />
            Nutrition Calculator
          </h1>
          <p className="text-gray-600">Track your daily nutrition intake and reach your goals</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
  
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Target className="text-green-600" />
                Daily Progress
              </h2>
              
             
              <div className="grid grid-cols-2 gap-6 mb-6">
                <CircularProgress 
                  current={totals.calories} 
                  goal={dailyGoals.calories} 
                  label="Calories" 
                  color="#ef4444"
                />
                <CircularProgress 
                  current={totals.protein} 
                  goal={dailyGoals.protein} 
                  label="Protein" 
                  color="#3b82f6"
                />
                <CircularProgress 
                  current={totals.carbs} 
                  goal={dailyGoals.carbs} 
                  label="Carbs" 
                  color="#eab308"
                />
                <CircularProgress 
                  current={totals.fat} 
                  goal={dailyGoals.fat} 
                  label="Fat" 
                  color="#8b5cf6"
                />
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-700 mb-3">Daily Goals</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Calories</label>
                    <input
                      type="number"
                      value={dailyGoals.calories}
                      onChange={(e) => setDailyGoals({...dailyGoals, calories: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Protein (g)</label>
                    <input
                      type="number"
                      value={dailyGoals.protein}
                      onChange={(e) => setDailyGoals({...dailyGoals, protein: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Carbs (g)</label>
                    <input
                      type="number"
                      value={dailyGoals.carbs}
                      onChange={(e) => setDailyGoals({...dailyGoals, carbs: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-600 mb-1">Fat (g)</label>
                    <input
                      type="number"
                      value={dailyGoals.fat}
                      onChange={(e) => setDailyGoals({...dailyGoals, fat: parseInt(e.target.value) || 0})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Add Food</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="md:col-span-1">
                  <label className="block text-sm text-gray-600 mb-1">Food Name</label>
                  <input
                    type="text"
                    value={newFood.name}
                    onChange={(e) => setNewFood({...newFood, name: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter food name"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Calories</label>
                  <input
                    type="number"
                    value={newFood.calories}
                    onChange={(e) => setNewFood({...newFood, calories: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Quantity</label>
                  <input
                    type="number"
                    value={newFood.quantity}
                    onChange={(e) => setNewFood({...newFood, quantity: parseFloat(e.target.value) || 1})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    min="0.1"
                    step="0.1"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Protein (g)</label>
                  <input
                    type="number"
                    value={newFood.protein}
                    onChange={(e) => setNewFood({...newFood, protein: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    value={newFood.carbs}
                    onChange={(e) => setNewFood({...newFood, carbs: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-600 mb-1">Fat (g)</label>
                  <input
                    type="number"
                    value={newFood.fat}
                    onChange={(e) => setNewFood({...newFood, fat: e.target.value})}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="0"
                  />
                </div>
              </div>

              <button
                onClick={addFood}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white py-3 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
              >
                <Plus size={20} />
                Add Food
              </button>
            </div>

         
            <div className="bg-white rounded-xl shadow-lg p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Quick Add Common Foods</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {commonFoods.map((food, index) => (
                  <button
                    key={index}
                    onClick={() => addCommonFood(food)}
                    className="p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-all duration-200 text-left"
                  >
                    <div className="font-medium text-gray-800">{food.name}</div>
                    <div className="text-sm text-gray-600">
                      {food.calories} cal | P: {food.protein}g | C: {food.carbs}g | F: {food.fat}g
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Today's Foods</h2>
              
              {foods.length === 0 ? (
                <p className="text-gray-500 text-center py-8">No foods added yet. Start by adding some foods above!</p>
              ) : (
                <div className="space-y-3">
                  {foods.map((food) => (
                    <div key={food.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">{food.name}</h3>
                        <div className="text-sm text-gray-600 mt-1">
                          {food.calories.toFixed(1)} calories | 
                          Protein: {food.protein.toFixed(1)}g | 
                          Carbs: {food.carbs.toFixed(1)}g | 
                          Fat: {food.fat.toFixed(1)}g
                        </div>
                      </div>
                      <button
                        onClick={() => removeFood(food.id)}
                        className="ml-4 p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;